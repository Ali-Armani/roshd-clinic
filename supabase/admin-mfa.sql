-- supabase/admin-mfa.sql
-- Admin panel, step 3 (database): two-factor authentication (TOTP).
-- Run once in the Supabase SQL Editor, AFTER admin-sessions.sql. Safe to run again.
--
-- admin_mfa:            one row per staff user; the TOTP secret is stored ENCRYPTED
--                       (AES-256-GCM, key = ADMIN_TOTP_ENC_KEY on the server).
-- admin_recovery_codes: one-time backup codes; only their SHA-256 hashes are stored.
-- Only our server (service_role) can touch these tables.

alter table public.admin_sessions
  add column if not exists mfa_verified boolean not null default false;

create table if not exists public.admin_mfa (
  user_id         uuid primary key references auth.users (id) on delete cascade,
  secret_enc      text not null,
  enrolled        boolean not null default false,
  last_used_step  bigint not null default 0,
  failed_attempts integer not null default 0,
  locked_until    timestamptz,
  created_at      timestamptz not null default now(),
  enrolled_at     timestamptz
);

create table if not exists public.admin_recovery_codes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  code_hash  text not null,
  used_at    timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, code_hash)
);

create index if not exists admin_recovery_codes_user_idx
  on public.admin_recovery_codes (user_id);

alter table public.admin_mfa enable row level security;
alter table public.admin_recovery_codes enable row level security;

revoke all on table public.admin_mfa from anon, authenticated;
revoke all on table public.admin_recovery_codes from anon, authenticated;
grant all on table public.admin_mfa to service_role;
grant all on table public.admin_recovery_codes to service_role;
