-- Run this in your Supabase SQL Editor
-- Table: users
create table if not exists users (
  id           uuid primary key default gen_random_uuid(),
  full_name    text not null,
  email        text not null unique,
  password_hash text not null,
  created_at   timestamptz default now()
);

-- Table: plans
create table if not exists plans (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references users(id) on delete cascade,
  goal         text not null,
  days_per_week integer not null,
  plan_json    jsonb not null,
  created_at   timestamptz default now()
);

-- Optional: index for fast lookup by user
create index if not exists plans_user_id_idx on plans(user_id);
