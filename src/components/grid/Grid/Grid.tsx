import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export type GridVariant = "4x4" | "5x5" | "6x4";

export interface GridProps {
  /** Named variant: landscape-columns × portrait-columns, each with its own side-margin rule. */
  variant: GridVariant;
  children: ReactNode;
  className?: string;
}

const variantClass: Record<GridVariant, string> = {
  "4x4": "pui-grid-4x4",
  "5x5": "pui-grid-5x5",
  "6x4": "pui-grid-6x4",
};

/**
 * This kit's own grid system — modeled on Mantine's `Grid`/`SimpleGrid` API
 * (named, versioned column/spacing presets responsive by breakpoint), rebuilt
 * in plain CSS rather than installed as a dependency, per the kit's "study
 * it, rebuild it ourselves" rule.
 *
 * The "4x4"/"5x5"/"6x4" naming is landscape-columns × portrait-columns, per
 * the architecture doc's own naming. Width — not the CSS `orientation`
 * media feature — decides which applies, via a container query on this
 * component's own box, so a narrow window on a wide monitor still gets the
 * "portrait" column count and margin, and each grid reflows independent of
 * the page's viewport. Each variant carries its own side-margin percentage,
 * per the doc's "the grid variant... determines its left/right margin
 * rules."
 *
 * INPUT  — `children`: plain content, one grid cell per direct child.
 * OUTPUT — none; renders only.
 */
export function Grid({ variant, children, className }: GridProps) {
  return (
    <div className="pui-grid-container">
      <div className={cn("pui-grid", variantClass[variant], className)}>{children}</div>
    </div>
  );
}
