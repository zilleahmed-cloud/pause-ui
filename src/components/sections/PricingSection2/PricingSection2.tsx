import { SectionHeading } from "../SectionHeading/SectionHeading";
import { Marquee } from "../../primitives/Marquee/Marquee";
import { PricingCard2, type PricingCard2Props } from "../../cards/PricingCard/PricingCard2";

const defaultIntegrations = ["Linear", "Notion", "Figma", "Slack", "Stripe", "Vercel"];

export interface PricingSection2Props {
  tiers: PricingCard2Props[];
  integrations?: string[];
}

/** Integrations logo marquee + 3 pricing tier cards (photo + badge + pill CTA), one of them flagged "featured". */
export function PricingSection2({ tiers, integrations = defaultIntegrations }: PricingSection2Props) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-24">
      <SectionHeading title="Choose Your Plan" description="Every tier includes the integrations below, no extra setup." />
      <div className="mt-10">
        <Marquee
          items={integrations}
          renderItem={(name) => (
            <span className="text-lg font-light text-white/35 grayscale light:text-black/35">{name}</span>
          )}
        />
      </div>
      <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-stretch">
        {tiers.map((t, i) => (
          <PricingCard2 key={t.tier} {...t} delay={i * 0.1} />
        ))}
      </div>
    </section>
  );
}
