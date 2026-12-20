import { createChallenge, verifySolution } from "altcha-lib";
import { consumeCaptcha } from "@/lib/clinic-db.server";

// Proof-of-work captcha (ALTCHA). Difficulty: the browser tries up to
// MAX_NUMBER values, which takes a moment on a phone and costs a bot CPU time.
const MAX_NUMBER = 100_000;
const LIFETIME_MS = 5 * 60 * 1000;

function hmacKey(): string | null {
  const key = process.env["ALTCHA_HMAC_KEY"];
  if (!key || key.length < 32) {
    console.error(
      "[captcha] ALTCHA_HMAC_KEY is missing or shorter than 32 characters",
    );
    return null;
  }
  return key;
}

export async function newChallenge() {
  const key = hmacKey();
  if (!key) throw new Error("Captcha is not configured");
  // Both spellings are passed because the option name differs between
  // altcha-lib releases; the unused one is ignored.
  const options = {
    hmacKey: key,
    expires: new Date(Date.now() + LIFETIME_MS),
    maxNumber: MAX_NUMBER,
    maxnumber: MAX_NUMBER,
  };
  const challenge = await createChallenge(options);
  if (challenge.maxnumber && challenge.maxnumber > MAX_NUMBER * 2)
    console.error(
      "[captcha] difficulty option was ignored:",
      challenge.maxnumber,
    );
  return challenge;
}

// Fails closed: any problem (missing key, bad signature, expired, reused,
// database error) means the request is rejected.
export async function verifyCaptcha(payload: string): Promise<boolean> {
  const key = hmacKey();
  if (!key) return false;
  try {
    if (!(await verifySolution(payload, key, true))) return false;
    const { signature } = JSON.parse(atob(payload)) as { signature?: string };
    if (!signature) return false;
    return await consumeCaptcha(signature);
  } catch {
    return false;
  }
}
