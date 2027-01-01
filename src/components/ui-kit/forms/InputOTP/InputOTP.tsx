import { useRef, useState } from "react";
import { cn } from "../../../../lib/cn";

export interface InputOTPProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

/** A one-time-passcode field split into `length` single-character boxes — auto-advances, backspaces back, accepts a pasted code. */
export function InputOTP({ length = 6, value, onChange, className }: InputOTPProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [focused, setFocused] = useState<number | null>(null);
  const chars = Array.from({ length }, (_, i) => value[i] ?? "");

  function setChar(i: number, char: string) {
    const next = chars.slice();
    next[i] = char;
    onChange(next.join("").slice(0, length));
    if (char && i < length - 1) refs.current[i + 1]?.focus();
  }

  function onKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !chars[i] && i > 0) refs.current[i - 1]?.focus();
  }

  function onPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\s/g, "").slice(0, length);
    onChange(pasted);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  }

  return (
    <div className={cn("flex gap-2", className)} onPaste={onPaste}>
      {chars.map((char, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={char}
          onChange={(e) => setChar(i, e.target.value.slice(-1))}
          onKeyDown={(e) => onKeyDown(i, e)}
          onFocus={() => setFocused(i)}
          onBlur={() => setFocused(null)}
          inputMode="numeric"
          maxLength={1}
          aria-label={`Digit ${i + 1} of ${length}`}
          className={cn(
            "pui-field h-12 w-10 p-0 text-center text-lg font-medium",
            focused === i && "border-[var(--color-amber)]"
          )}
        />
      ))}
    </div>
  );
}
