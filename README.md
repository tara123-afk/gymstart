# GymStart 🏋️

> A beginner-friendly gym planning web app — React frontend + Python (FastAPI) backend + Supabase database.

---

## Project Structure

```
gymstart/
├── frontend/          # React app (deployed to Vercel)
│   ├── public/
│   ├── src/
│   │   ├── screens/   # 6 screen components
│   │   ├── components/# Shared UI components
│   │   ├── api.js     # All backend API calls
│   │   ├── planData.js# 16 workout plan combinations
│   │   └── App.jsx    # Main app & state management
│   ├── vercel.json
│   └── package.json
├── backend/           # FastAPI app (deployed to Render)
│   ├── main.py        # API routes
│   ├── requirements.txt
│   ├── schema.sql     # Supabase table setup
│   ├── Procfile       # Render start command
│   └── .env.example
└── .gitignore
```

---

## Local Development Setup

### 1. Supabase

1. Create a free project at https://supabase.com
2. In the SQL Editor, run the contents of `backend/schema.sql`
3. Copy your **Project URL** and **anon key** from Project Settings → API

### 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Fill in SUPABASE_URL and SUPABASE_KEY in .env

uvicorn main:app --reload
# Runs at http://localhost:8000
```

### 3. Frontend

```bash
cd frontend
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:8000" > .env

npm start
# Runs at http://localhost:3000
```

---

## Deployment

### Backend → Render (free tier)

1. Push repo to GitHub
2. Create new **Web Service** on https://render.com
3. Root directory: `backend`
4. Build command: `pip install -r requirements.txt`
5. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables: `SUPABASE_URL`, `SUPABASE_KEY`

### Frontend → Vercel

1. Go to https://vercel.com → New Project → import GitHub repo
2. Set **Root Directory** to `frontend`
3. Add environment variable: `REACT_APP_API_URL=https://your-render-url.onrender.com`
4. Deploy — Vercel auto-detects Create React App

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/signup` | Register new user |
| POST | `/login` | Authenticate user |
| POST | `/plans` | Save a workout plan |
| GET | `/plans/{user_id}` | Retrieve latest plan |

---

## Security

- Supabase credentials stored as environment variables (never in code)
- Passwords hashed with SHA-256 server-side before storage
- `.env` files excluded via `.gitignore`
- CORS configured on backend
