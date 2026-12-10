import { useState, type FormEvent } from "react";
import { cn } from "../../../lib/cn";

export interface EmailCaptureFormProps {
  placeholder?: string;
  buttonLabel?: string;
  onSubmit?: (email: string) => void;
  className?: string;
}

/** Pill-shaped email input + submit button, reused across hero, CTA banner and footer. */
export function EmailCaptureForm({
  placeholder = "Enter Your Email",
  buttonLabel = "Send Code",
  onSubmit,
  className,
}: EmailCaptureFormProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit?.(value);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex w-full max-w-[491px] items-center gap-2 rounded-full border border-[var(--color-line)] bg-white/[0.04] p-2 pl-6 backdrop-blur-md light:bg-black/[0.03]",
        className,
      )}
    >
      <label className="flex-1 text-left">
        <span className="sr-only">Email</span>
        <input
          type="email"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-[16px] text-white placeholder:text-white/50 focus:outline-none light:text-black light:placeholder:text-black/40"
        />
      </label>
      <button
        type="submit"
        className="shrink-0 rounded-full bg-gradient-to-b from-white to-[#d5d5d5] px-7 py-4 text-[15px] font-medium text-[#0c0c0c] shadow-[var(--shadow-raised)] transition-transform active:scale-[0.97]"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
