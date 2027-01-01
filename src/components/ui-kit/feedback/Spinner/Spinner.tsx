import { cn } from "../../../../lib/cn";

export interface SpinnerProps {
  size?: number;
  className?: string;
  "aria-label"?: string;
}

/** A CSS-keyframe spinner (not a framer-motion `animate`+`Infinity` loop), per the kit's infinite-animation convention. */
export function Spinner({ size = 24, className, "aria-label": ariaLabel = "Loading" }: SpinnerProps) {
  return (
    <svg
      role="status"
      aria-label={ariaLabel}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cn("pui-animate-spin text-[var(--color-amber)]", className)}
    >
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="40 56" opacity={0.9} />
    </svg>
  );
}
