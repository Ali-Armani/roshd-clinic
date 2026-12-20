import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// Password field with a show/hide button.
// Pasting is allowed on purpose, so password managers work (long random passwords).
export function PasswordInput({
  name,
  autoComplete,
}: {
  name: string;
  autoComplete: "current-password" | "new-password";
}) {
  const [show, setShow] = useState(false);
  return (
    <span className="flex items-center gap-2">
      <input
        name={name}
        type={show ? "text" : "password"}
        dir="ltr"
        autoComplete={autoComplete}
        autoCapitalize="none"
        spellCheck={false}
        required
        className="flex-1"
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? "پنهان کردن رمز" : "نمایش رمز"}
        aria-pressed={show}
        className="p-2"
      >
        {show ? (
          <EyeOff className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Eye className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </span>
  );
}
