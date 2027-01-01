import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
}

/** Visually joins a row of `Button`s — shared border, no double borders between children. */
export function ButtonGroup({ children, className }: ButtonGroupProps) {
  return (
    <div
      role="group"
      className={cn(
        "inline-flex overflow-hidden rounded-full border border-[var(--color-line-strong)] [&>button]:rounded-none [&>button]:border-0 [&>button:not(:last-child)]:border-r [&>button:not(:last-child)]:border-[var(--color-line-strong)]",
        className
      )}
    >
      {children}
    </div>
  );
}
