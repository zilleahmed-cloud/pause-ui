import { useId, type ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({ checked, onChange, children, disabled, className }: CheckboxProps) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn("inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--color-paper)]", disabled && "cursor-not-allowed opacity-50", className)}
    >
      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className="pui-focus-ring peer absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none rounded-[6px] border border-[var(--color-line-strong)] bg-[var(--color-surface)] checked:border-[var(--color-amber)] checked:bg-[var(--color-amber)]"
        />
        <svg viewBox="0 0 16 16" className="pointer-events-none relative h-3 w-3 text-black opacity-0 peer-checked:opacity-100" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M3 8.5l3.2 3.2L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {children}
    </label>
  );
}
