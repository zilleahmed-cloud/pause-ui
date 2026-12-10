import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type PillButtonVariant = "light" | "dark" | "outline";

export interface PillButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PillButtonVariant;
  children: ReactNode;
}

const variantClasses: Record<PillButtonVariant, string> = {
  light:
    "bg-gradient-to-b from-white to-[#d5d5d5] text-[#0c0c0c] shadow-[var(--shadow-raised)] hover:brightness-105 light:border light:border-black/10",
  dark: "bg-white/5 text-white border border-[var(--color-line)] hover:bg-white/10 light:bg-black/5 light:text-black light:hover:bg-black/10",
  outline:
    "bg-transparent text-white border border-[var(--color-line-strong)] hover:border-white/40 light:text-black light:hover:border-black/30",
};

export function PillButton({
  variant = "light",
  className,
  children,
  ...props
}: PillButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full px-7 py-4 text-[15px] font-medium transition-all duration-200 active:scale-[0.97]",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
