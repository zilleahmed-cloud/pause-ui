import { MediaPlaceholder } from "../MediaPlaceholder/MediaPlaceholder";
import { PillButton } from "../../primitives/PillButton/PillButton";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface CTAFooterBandProps {
  title: string;
  description?: string;
  ctaLabel?: string;
  wordmark: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  className?: string;
}

/**
 * Closing CTA that carries its full-bleed photo straight through into a
 * giant outline wordmark, with no hard break into whatever footer follows —
 * the gradient fades to `--color-ink`, the same token the body sits on.
 */
export function CTAFooterBand({ title, description, ctaLabel = "Get Started", wordmark, tone = "neutral", className }: CTAFooterBandProps) {
  return (
    <section className={cn("relative isolate overflow-hidden", className)}>
      <div className="absolute inset-0 -z-10">
        <MediaPlaceholder tone={tone} className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/50 to-[var(--color-ink)]" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-8 pt-28 text-center">
        <RevealOnScroll>
          <h2 className="text-[length:var(--font-size-subheading)] font-extralight text-white">{title}</h2>
          {description && <p className="mt-4 max-w-md text-[length:var(--font-size-body)] text-white/70">{description}</p>}
          <PillButton variant="light" className="mt-8">
            {ctaLabel}
          </PillButton>
        </RevealOnScroll>
      </div>

      <p
        aria-hidden
        className="select-none pb-4 text-center text-[16vw] font-thin leading-none tracking-tight text-transparent"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}
      >
        {wordmark}
      </p>
    </section>
  );
}
