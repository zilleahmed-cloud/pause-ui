import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { PillButton } from "../../primitives/PillButton/PillButton";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface PricingCard2Props {
  tier: string;
  price: string;
  period?: string;
  badge?: string;
  features: string[];
  ctaLabel?: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  featured?: boolean;
  delay?: number;
  className?: string;
}

/** Pricing tier with a small circular photo, a "MOST POPULAR"-style badge, and a pill CTA. Sibling to `PricingCard`, not a variant of it — different composition (photo, badge, centered layout). */
export function PricingCard2({
  tier,
  price,
  period = "/mo",
  badge,
  features,
  ctaLabel = "CHOOSE PLAN",
  tone = "neutral",
  featured = false,
  delay = 0,
  className,
}: PricingCard2Props) {
  return (
    <RevealOnScroll
      delay={delay}
      className={cn(
        "relative flex flex-1 flex-col items-center rounded-[28px] border p-8 text-center",
        featured ? "border-[var(--color-line-strong)] bg-[var(--color-surface-2)]" : "border-[var(--color-line)] bg-[var(--color-surface)]",
        className,
      )}
    >
      {badge && (
        <span className="absolute -top-3 rounded-full bg-[var(--color-amber)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-black">
          {badge}
        </span>
      )}
      <div className="h-14 w-14 overflow-hidden rounded-full">
        <MediaPlaceholder tone={tone} />
      </div>
      <h3 className="mt-4 text-xl font-light text-white light:text-[#15140f]">{tier}</h3>
      <p className="mt-3 text-4xl font-extralight text-white light:text-[#15140f]">
        {price}
        <span className="text-sm text-white/50 light:text-black/45">{period}</span>
      </p>
      <ul className="mt-6 w-full space-y-3 border-t border-[var(--color-line)] pt-5 text-left">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm text-white/75 light:text-black/70">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[10px] text-white light:bg-black/10 light:text-black">
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>
      <PillButton variant={featured ? "light" : "dark"} className="mt-6 w-full">
        {ctaLabel}
      </PillButton>
    </RevealOnScroll>
  );
}
