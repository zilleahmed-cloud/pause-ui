import type { HTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

export type SurfaceLevel = 1 | 2;

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  level?: SurfaceLevel;
}

/** A plain themed background block — no border/padding opinions like `Card`, just the surface-1/2 token, for building other layout pieces on. */
export function Surface({ level = 1, className, ...props }: SurfaceProps) {
  return <div className={cn(level === 1 ? "bg-[var(--color-surface)]" : "bg-[var(--color-surface-2)]", className)} {...props} />;
}
