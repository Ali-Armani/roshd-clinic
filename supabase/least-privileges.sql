begin;
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
alter default privileges in schema public revoke truncate, references, trigger on tables from anon, authenticated;
revoke select on public.therapists from anon;
grant select (id, full_name, title, biography, qualifications, image_url, active) on public.therapists to anon;
commit;
