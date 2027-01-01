import type { ReactNode } from "react";
import { CloseButton } from "../../buttons/CloseButton/CloseButton";
import { cn } from "../../../../lib/cn";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const toneClass: Record<AlertTone, string> = {
  info: "border-[var(--color-line-strong)] text-[var(--color-paper)]",
  success: "border-[var(--color-amber)] text-[var(--color-paper)]",
  warning: "border-[var(--color-coral)] text-[var(--color-paper)]",
  danger: "border-[var(--color-coral)] bg-[var(--color-coral-subtle)] text-[var(--color-paper)]",
};

/** An inline, persistent banner (unlike `Toast`, which is transient) — `role="alert"` so assistive tech announces it. */
export function Alert({ tone = "info", title, children, onDismiss, className }: AlertProps) {
  return (
    <div role="alert" className={cn("flex items-start gap-3 rounded-2xl border bg-[var(--color-surface)] p-4", toneClass[tone], className)}>
      <div className="flex-1 text-sm">
        {title && <p className="font-medium">{title}</p>}
        <div className="mt-0.5 text-[var(--color-muted)]">{children}</div>
      </div>
      {onDismiss && <CloseButton onClick={onDismiss} />}
    </div>
  );
}
