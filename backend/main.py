from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from supabase import create_client, Client
import os
from dotenv import load_dotenv
from typing import Optional, List
import hashlib

load_dotenv()

SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise RuntimeError("Missing SUPABASE_URL or SUPABASE_KEY environment variables")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

app = FastAPI(title="GymStart API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # tighten to your Vercel URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─────────────────────────────────────────
# Pydantic models
# ─────────────────────────────────────────

class SignupRequest(BaseModel):
    full_name: str
    email: EmailStr
    password: str          # plaintext from client — hashed server-side


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class SavePlanRequest(BaseModel):
    user_id: str
    goal: str
    days_per_week: int
    plan_json: List[dict]  # the workout day objects


class UserResponse(BaseModel):
    id: str
    full_name: str
    email: str


class PlanResponse(BaseModel):
    id: str
    user_id: str
    goal: str
    days_per_week: int
    plan_json: List[dict]
    created_at: str


# ─────────────────────────────────────────
# Helpers
# ─────────────────────────────────────────

def hash_password(pw: str) -> str:
    """SHA-256 hash — use bcrypt in production."""
    return hashlib.sha256(pw.encode()).hexdigest()


# ─────────────────────────────────────────
# Routes
# ─────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "GymStart API is running"}


@app.post("/signup", response_model=UserResponse)
def signup(body: SignupRequest):
    # Check for existing email
    existing = supabase.table("users").select("id").eq("email", body.email).execute()
    if existing.data:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = hash_password(body.password)
    result = supabase.table("users").insert({
        "full_name": body.full_name,
        "email": body.email,
        "password_hash": hashed
    }).execute()

    if not result.data:
        raise HTTPException(status_code=500, detail="Failed to create user")

    user = result.data[0]
    return UserResponse(id=user["id"], full_name=user["full_name"], email=user["email"])


@app.post("/login", response_model=UserResponse)
def login(body: LoginRequest):
    hashed = hash_password(body.password)
    result = supabase.table("users") \
        .select("id, full_name, email") \
        .eq("email", body.email) \
        .eq("password_hash", hashed) \
        .execute()

    if not result.data:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    user = result.data[0]
    return UserResponse(id=user["id"], full_name=user["full_name"], email=user["email"])


@app.post("/plans", response_model=PlanResponse)
def save_plan(body: SavePlanRequest):
    result = supabase.table("plans").insert({
        "user_id": body.user_id,
        "goal": body.goal,
        "days_per_week": body.days_per_week,
        "plan_json": body.plan_json
    }).execute()

    if not result.data:
        raise HTTPException(status_code=500, detail="Failed to save plan")

    p = result.data[0]
    return PlanResponse(
        id=p["id"],
        user_id=p["user_id"],
        goal=p["goal"],
        days_per_week=p["days_per_week"],
        plan_json=p["plan_json"],
        created_at=p["created_at"]
    )


@app.get("/plans/{user_id}", response_model=Optional[PlanResponse])
def get_plan(user_id: str):
    result = supabase.table("plans") \
        .select("*") \
        .eq("user_id", user_id) \
        .order("created_at", desc=True) \
        .limit(1) \
        .execute()

    if not result.data:
        return None

    p = result.data[0]
    return PlanResponse(
        id=p["id"],
        user_id=p["user_id"],
        goal=p["goal"],
        days_per_week=p["days_per_week"],
        plan_json=p["plan_json"],
        created_at=p["created_at"]
    )
