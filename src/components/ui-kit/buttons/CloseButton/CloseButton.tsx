import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

export interface CloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label"?: string;
}

/** Small round icon button for dismissing overlays (Modal, Drawer, Sheet, Toast, Alert). */
export function CloseButton({ className, "aria-label": ariaLabel = "Close", ...props }: CloseButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      className={cn(
        "pui-focus-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] transition-colors hover:bg-[var(--color-amber-subtle)] hover:text-[var(--color-paper)]",
        className
      )}
      {...props}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
      </svg>
    </button>
  );
}
