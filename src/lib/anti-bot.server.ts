import { getRequestIP } from "@tanstack/react-start/server";

// In-memory limit: resets on restart and is not shared between server instances.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

export function isBot(
  form: string,
  honeypot: string,
  max = MAX_HITS,
): boolean {
  // Real visitors never see the hidden field, so any value means a bot.
  if (honeypot) return true;
  const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
  const key = `${form}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= max) return true;
  if (hits.size > 5000) hits.clear();
  hits.set(key, [...recent, now]);
  return false;
}
