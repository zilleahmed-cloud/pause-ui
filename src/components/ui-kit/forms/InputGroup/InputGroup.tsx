import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface InputGroupProps {
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Wraps an `Input` with a leading/trailing adornment (icon, unit, prefix) inside the same field border. */
export function InputGroup({ startAdornment, endAdornment, children, className }: InputGroupProps) {
  return (
    <div
      className={cn(
        "pui-field flex items-center gap-2 p-0 pl-3 pr-3 [&_input]:flex-1 [&_input]:border-0 [&_input]:bg-transparent [&_input]:p-0 [&_input]:shadow-none [&_input]:outline-none",
        className
      )}
    >
      {startAdornment && <span className="shrink-0 text-[var(--color-muted)]">{startAdornment}</span>}
      {children}
      {endAdornment && <span className="shrink-0 text-[var(--color-muted)]">{endAdornment}</span>}
    </div>
  );
}
