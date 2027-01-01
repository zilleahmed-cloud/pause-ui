import { cn } from "../../../../lib/cn";

export interface ColorSwatchProps {
  color: string;
  size?: number;
  className?: string;
  "aria-label"?: string;
}

/** A plain color display square — checkerboard behind it so alpha is visible. */
export function ColorSwatch({ color, size = 28, className, "aria-label": ariaLabel }: ColorSwatchProps) {
  return (
    <span
      role="img"
      aria-label={ariaLabel ?? color}
      className={cn("inline-block shrink-0 rounded-md border border-[var(--color-line-strong)] bg-[conic-gradient(#8884_25%,#0000_0_50%,#8884_0_75%,#0000_0)] bg-[length:10px_10px]", className)}
      style={{ width: size, height: size }}
    >
      <span className="block h-full w-full rounded-md" style={{ background: color }} />
    </span>
  );
}
