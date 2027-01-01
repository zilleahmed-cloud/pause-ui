import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface ToolbarProps {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}

/** A horizontal row of controls (icon buttons, toggles) with consistent gaps and a bottom border. */
export function Toolbar({ children, className, "aria-label": ariaLabel = "Toolbar" }: ToolbarProps) {
  return (
    <div role="toolbar" aria-label={ariaLabel} className={cn("flex items-center gap-1.5 border-b border-[var(--color-line)] pb-3", className)}>
      {children}
    </div>
  );
}
