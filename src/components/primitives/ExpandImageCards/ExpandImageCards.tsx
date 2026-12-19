import { useState } from "react";
import { motion } from "framer-motion";
import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface ExpandImageCardItem {
  id: string;
  title: string;
  description: string;
  ctaLabel?: string;
  href?: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
}

export interface ExpandImageCardsProps {
  /** One bundled row of options — the attach point. */
  items: ExpandImageCardItem[];
  className?: string;
}

/**
 * Horizontal row of narrow image cards; the selected one grows to reveal its
 * title/description/CTA while the rest narrow back down. Below `md`, the row
 * becomes a vertical accordion instead — the same selection state, laid out
 * differently, rather than a second implementation.
 *
 * INPUT  — `items: {id,title,description,ctaLabel?,href?,tone?}[]`.
 * OUTPUT — none; renders only (CTAs are plain links).
 */
export function ExpandImageCards({ items, className }: ExpandImageCardsProps) {
  const [active, setActive] = useState(0);

  return (
    <div className={cn("flex h-[320px] w-full gap-3 md:h-[380px]", "flex-col md:flex-row", className)}>
      {items.map((item, i) => {
        const isActive = active === i;
        return (
          <motion.div
            key={item.id}
            layout
            onClick={() => setActive(i)}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className={cn(
              "relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 light:border-black/10",
              isActive ? "flex-[4] basis-0" : "flex-[1] basis-0",
            )}
            style={{ minHeight: isActive ? undefined : 48 }}
          >
            <div className="absolute inset-0">
              <MediaPlaceholder tone={item.tone} />
            </div>
            <div
              className={cn(
                "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-left transition-opacity",
                isActive ? "opacity-100" : "opacity-0",
              )}
            >
              <h4 className="text-lg font-light text-white">{item.title}</h4>
              <p className="mt-1 text-sm text-white/70">{item.description}</p>
              {item.ctaLabel && (
                <a href={item.href} className="mt-3 inline-block text-sm font-medium text-[var(--color-amber)]">
                  {item.ctaLabel} →
                </a>
              )}
            </div>
            {!isActive && (
              <span className="absolute inset-x-0 bottom-3 text-center text-xs text-white/80 [writing-mode:horizontal-tb] md:[writing-mode:vertical-rl]">
                {item.title}
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
