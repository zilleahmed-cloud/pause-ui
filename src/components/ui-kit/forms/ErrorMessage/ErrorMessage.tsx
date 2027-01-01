import type { HTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

/** Validation message under a field — coral tone, `role="alert"` so screen readers announce it when it appears. */
export function ErrorMessage({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p role="alert" className={cn("mt-1.5 text-xs text-[var(--color-coral)]", className)} {...props} />;
}
