-- supabase/admin-appointments.sql
-- Admin panel, step 1 (database only).
-- Run once in the Supabase SQL Editor. Safe to run again.
--
-- These functions are called ONLY by our server, using the service_role key.
-- p_actor is the staff member's user id, taken from the verified server session.
-- (Our server uses the service_role key, so auth.uid() is NULL inside the database;
--  that is why the actor is passed in explicitly and written to audit_logs.)

-- 1) Extra columns on appointments (existing rows become source = 'online').
alter table public.appointments
  add column if not exists source text not null default 'online'
    check (source in ('online', 'walk_in', 'phone')),
  add column if not exists created_by uuid references auth.users (id) on delete set null,
  add column if not exists cancelled_by uuid references auth.users (id) on delete set null,
  add column if not exists cancelled_at timestamptz,
  add column if not exists cancel_reason text not null default ''
    check (char_length(cancel_reason) <= 300);

-- 2) Create a confirmed walk-in or phone appointment.
--    Uses available_slots(), so closed times (blocked_times), breaks, working hours,
--    past times and double booking are all rejected, exactly like online booking.
create or replace function public.admin_create_appointment(
  p_actor      uuid,
  p_service    uuid,
  p_therapist  uuid,
  p_starts_at  timestamptz,
  p_name       text,
  p_phone      text,
  p_visit_type text,
  p_source     text,
  p_note       text default ''
) returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  slot record;
  v_id uuid;
  v_ref text;
begin
  if p_actor is null or not exists (
    select 1 from user_roles
    where user_id = p_actor and role in ('owner', 'admin', 'reception')
  ) then
    raise exception 'دسترسی مجاز نیست.';
  end if;

  if p_service is null or p_therapist is null or p_starts_at is null
     or coalesce(p_source, '') not in ('walk_in', 'phone')
     or char_length(trim(coalesce(p_name, ''))) not between 3 and 100
     or coalesce(p_phone, '') !~ '^09[0-9]{9}$'
     or coalesce(p_visit_type, '') not in ('child', 'adult')
     or char_length(coalesce(p_note, '')) > 500 then
    raise exception 'اطلاعات واردشده معتبر نیست.';
  end if;

  -- same lock key as request_appointment, so online and walk-in bookings never race
  perform pg_advisory_xact_lock(hashtextextended(p_therapist::text, 0));

  select * into slot
  from available_slots(p_service, p_therapist)
  where starts_at = p_starts_at
  limit 1;
  if not found then
    raise exception 'این نوبت دیگر در دسترس نیست. لطفاً زمان دیگری انتخاب کنید.';
  end if;

  insert into appointments (
    patient_name, phone, visit_type, service_id, therapist_id,
    starts_at, ends_at, public_note, status, source, created_by
  ) values (
    trim(p_name), p_phone, p_visit_type, p_service, p_therapist,
    slot.starts_at, slot.ends_at, coalesce(p_note, ''), 'confirmed', p_source, p_actor
  ) returning id, reference into v_id, v_ref;

  insert into audit_logs (actor_id, action, entity_id)
  values (p_actor, 'admin_create_appointment', v_id);

  return v_ref;
exception
  when exclusion_violation then
    raise exception 'این نوبت دیگر در دسترس نیست. لطفاً زمان دیگری انتخاب کنید.';
end;
$$;

-- 3) Confirm a pending (online) appointment. Needed because approval_required is on.
create or replace function public.admin_confirm_appointment(p_actor uuid, p_id uuid)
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

  update appointments
  set status = 'confirmed'
  where id = p_id and status = 'pending' and ends_at > now();
  if not found then
    raise exception 'این نوبت قابل تأیید نیست.';
  end if;

  insert into audit_logs (actor_id, action, entity_id)
  values (p_actor, 'admin_confirm_appointment', p_id);
end;
$$;

-- 4) Cancel an appointment. It is never deleted: status becomes 'cancelled',
--    the time slot is freed automatically, and who/when/why is kept.
create or replace function public.admin_cancel_appointment(
  p_actor  uuid,
  p_id     uuid,
  p_reason text default ''
) returns void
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

  if char_length(trim(coalesce(p_reason, ''))) > 300 then
    raise exception 'اطلاعات واردشده معتبر نیست.';
  end if;

  update appointments
  set status = 'cancelled',
      cancelled_by = p_actor,
      cancelled_at = now(),
      cancel_reason = trim(coalesce(p_reason, ''))
  where id = p_id and status in ('pending', 'confirmed');
  if not found then
    raise exception 'این نوبت قابل لغو نیست یا قبلاً لغو شده است.';
  end if;

  insert into audit_logs (actor_id, action, entity_id)
  values (p_actor, 'admin_cancel_appointment', p_id);
end;
$$;

-- 5) Lock the functions: only the server (service_role) may run them.
revoke all on function public.admin_create_appointment(uuid, uuid, uuid, timestamptz, text, text, text, text, text)
  from public, anon, authenticated;
grant execute on function public.admin_create_appointment(uuid, uuid, uuid, timestamptz, text, text, text, text, text)
  to service_role;

revoke all on function public.admin_confirm_appointment(uuid, uuid)
  from public, anon, authenticated;
grant execute on function public.admin_confirm_appointment(uuid, uuid)
  to service_role;

revoke all on function public.admin_cancel_appointment(uuid, uuid, text)
  from public, anon, authenticated;
grant execute on function public.admin_cancel_appointment(uuid, uuid, text)
  to service_role;
