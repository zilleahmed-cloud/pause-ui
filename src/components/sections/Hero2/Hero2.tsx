import { MediaPlaceholder } from "../MediaPlaceholder/MediaPlaceholder";
import { LogoStrip } from "../LogoStrip/LogoStrip";
import { PillButton } from "../../primitives/PillButton/PillButton";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface Hero2Props {
  eyebrow?: string;
  titleBefore?: string;
  titleEmphasis?: string;
  titleAfter?: string;
  description?: string;
  primaryCta?: string;
  secondaryCta?: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  className?: string;
}

/**
 * Full-bleed photo hero: eyebrow badge, one-italic-word headline, two CTA
 * pills, client-logo strip — distinct from `Hero` (glow backdrop, email
 * capture) rather than a variant of it, since the whole composition and
 * backdrop differ.
 */
export function Hero2({
  eyebrow = "NEW COLLECTION",
  titleBefore = "Comfort,",
  titleEmphasis = "reimagined",
  titleAfter = "for everyday wear",
  description = "A small catalog of pieces built to disappear into your routine — not to be noticed, just to work.",
  primaryCta = "Shop the Collection",
  secondaryCta = "Our Story",
  tone = "neutral",
  className,
}: Hero2Props) {
  return (
    <section className={cn("relative isolate flex min-h-[760px] flex-col items-center overflow-hidden pb-20 pt-28 text-center", className)}>
      <div className="absolute inset-0 -z-10">
        <MediaPlaceholder tone={tone} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </div>

      <RevealOnScroll>
        <span className="inline-flex items-center rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-white/70">
          {eyebrow}
        </span>
      </RevealOnScroll>

      <RevealOnScroll delay={0.08} className="mt-6 max-w-2xl px-6">
        <h1 className="text-[length:var(--font-size-heading)] font-thin leading-[1.08] tracking-[-0.02em] text-white">
          {titleBefore} <em className="italic">{titleEmphasis}</em> {titleAfter}
        </h1>
      </RevealOnScroll>

      <RevealOnScroll delay={0.16} className="px-6">
        <p className="mt-5 max-w-md text-[length:var(--font-size-body)] text-white/70">{description}</p>
      </RevealOnScroll>

      <RevealOnScroll delay={0.24} className="mt-8 flex items-center gap-3">
        <PillButton variant="light">{primaryCta}</PillButton>
        <PillButton variant="outline" className="border-white/30 text-white hover:border-white/50">
          {secondaryCta}
        </PillButton>
      </RevealOnScroll>

      <RevealOnScroll delay={0.32} className="mt-16 w-full max-w-3xl px-6">
        <LogoStrip />
      </RevealOnScroll>
    </section>
  );
}
