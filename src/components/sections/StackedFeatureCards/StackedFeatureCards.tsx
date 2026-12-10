import type { ReactNode } from "react";
import { PillButton } from "../../primitives/PillButton/PillButton";
import { cn } from "../../../lib/cn";

export interface StackedFeatureCard {
  title: ReactNode;
  description: string;
  ctaLabel?: string;
  media: ReactNode;
  decoration?: ReactNode;
}

export interface StackedFeatureCardsProps {
  cards: StackedFeatureCard[];
  className?: string;
}

/**
 * Pure-CSS "sticky stack": each card pins near the top of the viewport and the
 * next one slides up to cover it as the user keeps scrolling, re-creating the
 * reference site's scroll-stacking feature section without any scroll JS.
 */
export function StackedFeatureCards({ cards, className }: StackedFeatureCardsProps) {
  return (
    <div className={cn("relative", className)}>
      {cards.map((card, i) => (
        <div
          key={i}
          className="sticky mx-auto max-w-5xl px-4 pb-6"
          style={{ top: `${80 + i * 16}px`, zIndex: i + 1 }}
        >
          <div className="grid items-center gap-8 rounded-[32px] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-[var(--shadow-card)] md:grid-cols-2 md:p-12">
            <div className="text-left">
              <h3 className="text-2xl font-light text-white light:text-[#15140f] md:text-3xl">{card.title}</h3>
              <p className="mt-3 max-w-sm text-sm text-white/60 light:text-black/55">{card.description}</p>
              <PillButton variant="light" className="mt-6">
                {card.ctaLabel ?? "Learn More"}
              </PillButton>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              {card.media}
              {card.decoration && (
                <div className="absolute bottom-4 left-4">{card.decoration}</div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
