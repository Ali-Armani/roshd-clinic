import { getCaptchaChallenge } from "@/lib/clinic.functions";

export const captchaFailedMessage =
  "بررسی امنیتی انجام نشد. صفحه را تازه کنید و دوباره تلاش کنید.";

type Challenge = {
  algorithm: string;
  challenge: string;
  salt: string;
  signature: string;
  maxnumber: number;
};

// Runs in a Web Worker so the page stays responsive while it works.
const workerSource = `
self.onmessage = async (e) => {
  const { salt, challenge, start, end } = e.data;
  const enc = new TextEncoder();
  const target = new Uint8Array(challenge.match(/../g).map((h) => parseInt(h, 16)));
  for (let n = start; n < end; n++) {
    const d = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(salt + n)));
    let same = d.length === target.length;
    for (let i = 0; same && i < d.length; i++) if (d[i] !== target[i]) same = false;
    if (same) { self.postMessage({ number: n }); return; }
  }
  self.postMessage({ number: null });
};
`;

function solve(c: Challenge): Promise<number> {
  return new Promise((resolve, reject) => {
    const total = c.maxnumber + 1;
    const count = Math.max(1, Math.min(4, navigator.hardwareConcurrency || 2));
    const size = Math.ceil(total / count);
    const url = URL.createObjectURL(
      new Blob([workerSource], { type: "text/javascript" }),
    );
    const workers: Worker[] = [];
    let finished = 0;
    let settled = false;
    const end = (fail?: Error, number?: number) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      workers.forEach((w) => w.terminate());
      URL.revokeObjectURL(url);
      if (fail) reject(fail);
      else resolve(number as number);
    };
    const timer = setTimeout(() => end(new Error("timeout")), 60_000);
    for (let i = 0; i < count; i++) {
      const w = new Worker(url);
      workers.push(w);
      w.onmessage = (e: MessageEvent<{ number: number | null }>) => {
        if (typeof e.data.number === "number") end(undefined, e.data.number);
        else if (++finished === count) end(new Error("no solution"));
      };
      w.onerror = () => end(new Error("worker failed"));
      w.postMessage({
        salt: c.salt,
        challenge: c.challenge,
        start: i * size,
        end: Math.min(total, (i + 1) * size),
      });
    }
  });
}

// Returns the proof to send along with the form (verified again on the server).
export async function solveCaptcha(): Promise<string> {
  const c = (await getCaptchaChallenge()) as Challenge;
  if (c.algorithm !== "SHA-256") throw new Error("unsupported algorithm");
  const started = Date.now();
  const number = await solve(c);
  return btoa(
    JSON.stringify({
      algorithm: c.algorithm,
      challenge: c.challenge,
      number,
      salt: c.salt,
      signature: c.signature,
      took: Date.now() - started,
    }),
  );
}
