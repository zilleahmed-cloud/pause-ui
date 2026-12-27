import { GlowField } from "../../primitives/GlowField/GlowField";
import { CircuitLines } from "../../primitives/CircuitLines/CircuitLines";
import { EmailCaptureForm } from "../../primitives/EmailCaptureForm/EmailCaptureForm";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { FloatCard } from "../../cards/FloatCard/FloatCard";
import { Feed1C1 } from "../../cards/live/Feed1C1";
import { Sparkline1C1 } from "../../cards/live/Sparkline1C1";
import { useLiveSeries } from "../../../lib/useLiveValue";
import { generateTransactionEntry, seedTransactions, investmentSeedAmount, investmentSeriesOptions } from "../../../lib/demoPresets";
import { cn } from "../../../lib/cn";

export interface CTABannerProps {
  title?: string;
  description?: string;
  buttonLabel?: string;
  className?: string;
}

/** Second, lower-key hero-style CTA block reused mid-page to re-prompt sign-up. */
export function CTABanner({
  title = "Who Says a Banking Platform Can't Blow Mind?",
  description = "We care a lot, and you'll feel it in everything we do — across every step of the journey, not just your finances.",
  buttonLabel = "Send Code",
  className,
}: CTABannerProps) {
  const investment = useLiveSeries(investmentSeedAmount, investmentSeriesOptions);

  return (
    <section className={cn("relative isolate overflow-hidden rounded-[40px] py-28 text-center", className)}>
      <div className="absolute inset-0 bg-[var(--color-surface)]" />
      <GlowField tone="amber" />
      <CircuitLines side="left" className="opacity-20" />

      <RevealOnScroll className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6">
        <h2 className="text-[length:var(--font-size-subheading)] font-extralight leading-tight text-white light:text-[#15140f]">{title}</h2>
        <p className="mt-4 text-[length:var(--font-size-body)] text-white/60 light:text-black/55">{description}</p>
        <div className="mt-8 w-full max-w-[420px]">
          <EmailCaptureForm buttonLabel={buttonLabel} />
        </div>
      </RevealOnScroll>

      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <FloatCard delay={0.1} className="absolute bottom-[8%] left-[4%] -rotate-3">
          <Feed1C1 title="Recent Transactions" initialEntries={seedTransactions} generateEntry={generateTransactionEntry} intervalMs={3400} maxItems={2} delay={0} />
        </FloatCard>
        <FloatCard delay={0.3} amplitude={8} className="absolute bottom-[-6%] right-[4%] rotate-2">
          <Sparkline1C1 label="Investment Growth" series={investment} format={(n) => `$${(n / 1000).toFixed(0)}K`} width={280} delay={0.15} />
        </FloatCard>
      </div>
    </section>
  );
}
