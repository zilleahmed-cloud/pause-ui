import type { ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface ChipProps {
  children: ReactNode;
  startContent?: ReactNode;
  onRemove?: () => void;
  variant?: "solid" | "outline";
  className?: string;
}

/** A standalone, optionally-removable chip — distinct from `Badge` (a static status label) and `TagGroup` (a managed set of them). */
export function Chip({ children, startContent, onRemove, variant = "outline", className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        variant === "solid" ? "bg-[var(--color-amber)] text-black" : "border border-[var(--color-line-strong)] text-[var(--color-paper)]",
        className
      )}
    >
      {startContent}
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label="Remove"
          onClick={onRemove}
          className={cn("pui-focus-ring -mr-1 flex h-4 w-4 items-center justify-center rounded-full", variant === "solid" ? "hover:bg-black/10" : "hover:bg-[var(--color-amber-subtle)]")}
        >
          ×
        </button>
      )}
    </span>
  );
}
