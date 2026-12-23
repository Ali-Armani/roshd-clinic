-- supabase/admin-closures.sql
-- Admin panel: closures (closing a whole day, several days, or some hours).
-- Run once in the Supabase SQL Editor. Safe to run again.
--
-- A closure is a row in public.blocked_times. therapist_id empty = the whole clinic.
-- available_slots() already skips blocked times, so a closed time disappears from
-- both the admin booking calendar and the patients' booking page.
-- These functions are called ONLY by our server (service_role key).
-- A closure does NOT cancel appointments that already exist; the panel warns about them.

-- who created it and when (shown only to staff)
alter table public.blocked_times
  add column if not exists created_by uuid references auth.users (id) on delete set null,
  add column if not exists created_at timestamptz not null default now();

create or replace function public.admin_create_closure(
  p_actor     uuid,
  p_therapist uuid,
  p_starts_at timestamptz,
  p_ends_at   timestamptz,
  p_reason    text default ''
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
begin
  if p_actor is null or not exists (
    select 1 from user_roles
    where user_id = p_actor and role in ('owner', 'admin', 'reception')
  ) then
    raise exception 'دسترسی مجاز نیست.';
  end if;

  if p_starts_at is null or p_ends_at is null
     or p_ends_at <= p_starts_at
     or p_ends_at - p_starts_at > interval '367 days'
     or p_ends_at <= now()
     or char_length(coalesce(p_reason, '')) > 200 then
    raise exception 'اطلاعات تعطیلی معتبر نیست.';
  end if;

  if p_therapist is not null
     and not exists (select 1 from therapists where id = p_therapist) then
    raise exception 'درمانگر پیدا نشد.';
  end if;

  insert into blocked_times (therapist_id, starts_at, ends_at, reason, created_by)
  values (p_therapist, p_starts_at, p_ends_at, trim(coalesce(p_reason, '')), p_actor)
  returning id into v_id;

  insert into audit_logs (actor_id, action, entity_id)
  values (p_actor, 'admin_create_closure', v_id);

  return v_id;
end;
$$;

create or replace function public.admin_delete_closure(p_actor uuid, p_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_actor is null or not exists (
    select 1 from user_roles
    where user_id = p_actor and role in ('owner', 'admin', 'reception')
  ) then
    raise exception 'دسترسی مجاز نیست.';
  end if;

  delete from blocked_times where id = p_id;
  if not found then
    raise exception 'این تعطیلی پیدا نشد.';
  end if;

  insert into audit_logs (actor_id, action, entity_id)
  values (p_actor, 'admin_delete_closure', p_id);
end;
$$;

revoke all on function public.admin_create_closure(uuid, uuid, timestamptz, timestamptz, text)
  from public, anon, authenticated;
grant execute on function public.admin_create_closure(uuid, uuid, timestamptz, timestamptz, text)
  to service_role;

revoke all on function public.admin_delete_closure(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.admin_delete_closure(uuid, uuid)
  to service_role;
