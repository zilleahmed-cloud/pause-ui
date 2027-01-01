import type { HTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

/** Helper text under a field, distinct from `ErrorMessage` — neutral tone, shown whether or not the field is valid. */
export function Description({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("mt-1.5 text-xs text-[var(--color-muted)]", className)} {...props} />;
}
