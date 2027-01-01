import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export type TypographyVariant = "h1" | "h2" | "h3" | "body" | "caption";

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  children: ReactNode;
}

const variantTag: Record<TypographyVariant, ElementType> = { h1: "h1", h2: "h2", h3: "h3", body: "p", caption: "span" };
const variantClass: Record<TypographyVariant, string> = {
  h1: "text-3xl font-light text-[var(--color-paper)]",
  h2: "text-xl font-light text-[var(--color-paper)]",
  h3: "text-base font-medium text-[var(--color-paper)]",
  body: "text-sm text-[var(--color-muted)]",
  caption: "text-xs text-[var(--color-faint)]",
};

/** One type-scale component for every text role — swap `variant`, not the element, when the hierarchy changes. */
export function Typography({ variant = "body", className, children, ...props }: TypographyProps) {
  const Tag = variantTag[variant];
  return (
    <Tag className={cn(variantClass[variant], className)} {...props}>
      {children}
    </Tag>
  );
}
