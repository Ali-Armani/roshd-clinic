-- Run AFTER drizzle/migrations/0000_clinic_core.sql and 0001_clinic_booking_functions.sql.
-- Booking, slots and contact functions may only be called by the website's own
-- server (secret key). Otherwise anyone could call them straight from the
-- browser and skip the honeypot and IP limit.
REVOKE EXECUTE ON FUNCTION public.available_slots(uuid, uuid) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.request_appointment(uuid, uuid, timestamptz, text, text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.submit_contact(text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.available_slots(uuid, uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.request_appointment(uuid, uuid, timestamptz, text, text, text, text) TO service_role;
GRANT EXECUTE ON FUNCTION public.submit_contact(text, text, text, text) TO service_role;

-- Whoever signs up first could otherwise call this and become owner.
-- (The old portal that used it is no longer in use.)
REVOKE EXECUTE ON FUNCTION public.claim_initial_owner() FROM PUBLIC, anon, authenticated;
