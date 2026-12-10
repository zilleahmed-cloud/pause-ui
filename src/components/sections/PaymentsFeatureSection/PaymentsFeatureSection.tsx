import { FeatureGridCard } from "../../cards/FeatureGridCard/FeatureGridCard";
import { MediaPlaceholder } from "../MediaPlaceholder/MediaPlaceholder";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";

/** Payments feature grid (two FeatureGridCards) plus the "Unlock Cards Earlier" callout. */
export function PaymentsFeatureSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-24">
      <div className="grid gap-6 md:grid-cols-2">
        <FeatureGridCard
          title="Send & Receive Payments Seamlessly"
          description="Set auto-transfer rules and send free USD wires."
          media={<MediaPlaceholder tone="neutral" />}
        />
        <FeatureGridCard
          title="Organize Your Payment"
          description="Immediately group your transactions to make it easy."
          media={<MediaPlaceholder tone="amber" />}
          delay={0.1}
        />
      </div>

      <RevealOnScroll delay={0.2} className="relative mt-6 overflow-hidden rounded-[32px] border border-[var(--color-line)] bg-[var(--color-surface)] p-10 text-center">
        <h3 className="text-2xl font-light text-white light:text-[#15140f]">Unlock Cards Earlier with Low Deposit Minimums</h3>
        <p className="mt-2 text-sm text-white/55 light:text-black/55">Unlock credit cards earlier with industry-low deposit minimums</p>
      </RevealOnScroll>
    </section>
  );
}
