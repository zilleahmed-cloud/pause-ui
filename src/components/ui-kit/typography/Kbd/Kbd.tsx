import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex min-w-[1.5em] items-center justify-center rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface-2)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--color-muted)]",
        className
      )}
    >
      {children}
    </kbd>
  );
}
