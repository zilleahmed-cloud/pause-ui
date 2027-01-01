import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  pressed: boolean;
  onChange: (pressed: boolean) => void;
  children: ReactNode;
}

/** A button with on/off state (`aria-pressed`) — e.g. bold/italic toggles, a single filter chip. */
export function ToggleButton({ pressed, onChange, className, children, ...props }: ToggleButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onChange(!pressed)}
      className={cn(
        "pui-focus-ring inline-flex h-9 items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors",
        pressed
          ? "border-[var(--color-amber)] bg-[var(--color-amber-subtle)] text-[var(--color-paper)]"
          : "border-[var(--color-line)] text-[var(--color-muted)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-paper)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
