import { useState } from "react";
import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { PillButton } from "../PillButton/PillButton";
import { cn } from "../../../lib/cn";

export interface Gallery1C1Item {
  id: string;
  label: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
}

export interface Gallery1C1Props {
  /** One bundled ordered list of images — the attach point. */
  items: Gallery1C1Item[];
  ctaLabels?: [string, string];
  className?: string;
}

/**
 * Large image + thumbnail strip + dot pagination, swatch/spec-sheet pill
 * CTAs underneath — pick a thumbnail or a dot, the large image swaps.
 *
 * INPUT  — `items: {id,label,tone?}[]`, one bundled ordered list.
 * OUTPUT — none; renders only.
 */
export function Gallery1C1({ items, ctaLabels = ["View Swatch", "Spec Sheet"], className }: Gallery1C1Props) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className={cn("mx-auto flex w-full max-w-3xl flex-col items-center", className)}>
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[28px]">
        <MediaPlaceholder key={current.id} tone={current.tone} />
      </div>

      <div className="mt-4 flex gap-2">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActive(i)}
            aria-label={item.label}
            className={cn(
              "h-14 w-14 overflow-hidden rounded-xl border transition-opacity",
              i === active ? "border-white/60 opacity-100 light:border-black/50" : "border-[var(--color-line)] opacity-50",
            )}
          >
            <MediaPlaceholder tone={item.tone} />
          </button>
        ))}
      </div>

      <div className="mt-3 flex gap-1.5">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActive(i)}
            aria-label={`View ${item.label}`}
            className={cn("h-1.5 w-1.5 rounded-full", i === active ? "bg-white light:bg-black" : "bg-white/20 light:bg-black/20")}
          />
        ))}
      </div>

      <div className="mt-6 flex gap-3">
        <PillButton variant="outline">{ctaLabels[0]}</PillButton>
        <PillButton variant="dark">{ctaLabels[1]}</PillButton>
      </div>
    </div>
  );
}
