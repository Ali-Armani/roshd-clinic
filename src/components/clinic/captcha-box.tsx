import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { solveCaptcha } from "@/lib/captcha-client";

export const captchaRequiredMessage = "کامل کردن کپچا الزامی است!";

// The proof is only accepted for 5 minutes, so the box resets a bit earlier.
const VALID_MS = 4 * 60 * 1000;

type State = "idle" | "working" | "done" | "error";
const labels: Record<State, string> = {
  idle: "من ربات نیستم",
  working: "در حال بررسی امنیتی...",
  done: "تأیید شد",
  error: "بررسی انجام نشد. دوباره تلاش کنید",
};

export function CaptchaBox({
  onChange,
}: {
  onChange: (token: string | null) => void;
}) {
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const notify = useRef(onChange);
  notify.current = onChange;

  // Leaving the page or step clears the proof, so the form never shows an
  // enabled button next to a captcha box that was reset.
  useEffect(
    () => () => {
      clearTimeout(timer.current);
      notify.current(null);
    },
    [],
  );

  async function start() {
    if (state === "working" || state === "done") return;
    setState("working");
    try {
      const token = await solveCaptcha();
      setState("done");
      notify.current(token);
      timer.current = setTimeout(() => {
        setState("idle");
        notify.current(null);
      }, VALID_MS);
    } catch {
      setState("error");
      notify.current(null);
    }
  }

  return (
    <div
      className="field-full flex items-center gap-3 rounded-md border p-3"
      role="group"
      aria-label="بررسی امنیتی"
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={state === "done"}
        aria-busy={state === "working"}
        disabled={state === "working"}
        onClick={start}
        className="flex items-center gap-3"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded border">
          {state === "working" && <Loader2 className="h-4 w-4 animate-spin" />}
          {state === "done" && (
            <CheckCircle2 className="h-5 w-5 text-primary" />
          )}
        </span>
        <span aria-live="polite">{labels[state]}</span>
      </button>
    </div>
  );
}
