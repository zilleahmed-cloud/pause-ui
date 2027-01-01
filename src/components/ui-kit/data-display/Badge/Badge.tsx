import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface BadgeProps {
  children: ReactNode;
  tone?: "amber" | "coral" | "violet" | "neutral";
  className?: string;
}

const toneClass: Record<NonNullable<BadgeProps["tone"]>, string> = {
  neutral: "bg-[var(--color-surface-2)] text-[var(--color-muted)]",
  amber: "bg-[var(--color-amber-subtle)] text-[var(--color-amber)]",
  coral: "bg-[var(--color-coral-subtle)] text-[var(--color-coral)]",
  violet: "bg-[var(--color-violet-subtle)] text-[var(--color-violet)]",
};

/** A small status label, typically anchored to a corner of another element (an avatar, an icon). */
export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide", toneClass[tone], className)}>{children}</span>;
}
