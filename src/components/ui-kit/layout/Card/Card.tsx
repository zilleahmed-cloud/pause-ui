import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  footer?: ReactNode;
}

/** A generic bordered surface container — the app-UI counterpart to the library's demo `Card` wrapper. */
export function Card({ header, footer, className, children, ...props }: CardProps) {
  return (
    <div className={cn("rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5", className)} {...props}>
      {header && <div className="mb-3 border-b border-[var(--color-line)] pb-3">{header}</div>}
      {children}
      {footer && <div className="mt-3 border-t border-[var(--color-line)] pt-3">{footer}</div>}
    </div>
  );
}
