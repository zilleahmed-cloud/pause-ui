import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const sizeClass: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

const variantClass: Record<ButtonVariant, string> = {
  solid: "bg-[var(--color-amber)] text-black hover:bg-[var(--color-amber-hover)] active:bg-[var(--color-amber-active)]",
  outline:
    "border border-[var(--color-line-strong)] text-[var(--color-paper)] hover:bg-[var(--color-amber-subtle)] active:bg-[var(--color-amber-subtle)]",
  ghost: "text-[var(--color-paper)] hover:bg-[var(--color-amber-subtle)] active:bg-[var(--color-amber-subtle)]",
};

export function Button({ variant = "solid", size = "md", className, disabled, ...props }: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        "pui-focus-ring inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass[size],
        variantClass[variant],
        className
      )}
      {...props}
    />
  );
}
