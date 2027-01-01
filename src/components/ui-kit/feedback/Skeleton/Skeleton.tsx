import { cn } from "../../../../lib/cn";

export interface SkeletonProps {
  className?: string;
  /** Defaults to a text-sized bar; pass explicit sizing classes (h-/w-/rounded-full) for avatars, images, etc. */
}

/** A shimmering placeholder block (CSS-keyframe animation, see `.pui-skeleton` in index.css) shown while content loads. */
export function Skeleton({ className }: SkeletonProps) {
  return <div aria-hidden className={cn("pui-skeleton h-4 w-full rounded-lg", className)} />;
}
