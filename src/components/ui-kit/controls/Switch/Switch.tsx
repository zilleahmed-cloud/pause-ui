import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Switch({ checked, onChange, children, disabled, className }: SwitchProps) {
  return (
    <label className={cn("inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--color-paper)]", disabled && "cursor-not-allowed opacity-50", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "pui-focus-ring relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-[var(--color-amber)]" : "bg-[var(--color-line-strong)]"
        )}
      >
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform", checked ? "translate-x-[22px]" : "translate-x-0.5")} />
      </button>
      {children}
    </label>
  );
}
