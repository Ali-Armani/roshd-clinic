-- supabase/admin-sessions.sql
-- Admin panel, step 2 (database): server-side login sessions.
-- Run once in the Supabase SQL Editor. Safe to run again.
--
-- The browser only holds a random token in an HttpOnly cookie.
-- We store only its SHA-256 hash here, so a leaked table cannot be used to log in.
-- Deleting a row logs that session out immediately.
-- Only our server (service_role) can touch this table.

create table if not exists public.admin_sessions (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  token_hash   text not null unique,
  created_at   timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at   timestamptz not null
);

create index if not exists admin_sessions_user_id_idx
  on public.admin_sessions (user_id);

alter table public.admin_sessions enable row level security;

revoke all on table public.admin_sessions from anon, authenticated;
grant all on table public.admin_sessions to service_role;
