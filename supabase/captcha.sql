-- Run once in the Supabase SQL Editor.
-- Remembers which captcha solutions were already used, so one solved captcha
-- cannot be replayed by a bot to submit many forms.
CREATE TABLE public.used_captchas (
  id text PRIMARY KEY,
  expires_at timestamptz NOT NULL
);
ALTER TABLE public.used_captchas ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.used_captchas FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.used_captchas TO service_role;

CREATE FUNCTION public.consume_captcha(p_id text) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE n integer;
BEGIN
  IF p_id IS NULL OR char_length(p_id) NOT BETWEEN 10 AND 200 THEN
    RETURN false;
  END IF;
  DELETE FROM used_captchas WHERE expires_at < now();
  INSERT INTO used_captchas (id, expires_at)
    VALUES (p_id, now() + interval '15 minutes')
    ON CONFLICT DO NOTHING;
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n = 1;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.consume_captcha(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_captcha(text) TO service_role;
