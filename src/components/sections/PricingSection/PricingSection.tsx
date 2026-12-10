import { SectionHeading } from "../SectionHeading/SectionHeading";
import { PricingCard, type PricingCardProps } from "../../cards/PricingCard/PricingCard";

const defaultTiers: PricingCardProps[] = [
  {
    tier: "Starter",
    description: "Full-featured banking essentials with no strings attached.",
    price: "$2",
    features: [
      "1.5% cash back rewards",
      "Hundreds of millions protected by FDIC insurance",
      "Instant ACH transfers for just $1",
      "Domestic wire transfers available for $6",
      "Unlimited virtual card options",
    ],
  },
  {
    tier: "Professional",
    description: "Scale your business with advanced industry-specific capabilities.",
    price: "$5",
    featured: true,
    features: [
      "4% cash back rewards",
      "Hundreds of millions protected by FDIC insurance",
      "Same-day ACH transfers for only $0.5",
      "Domestic wire transfers for a fee of $3",
      "Unlimited access to virtual cards",
      "International wire transfers for $20",
    ],
  },
];

export interface PricingSectionProps {
  tiers?: PricingCardProps[];
}

/** Two (or more) PricingCards laid out side by side under a SectionHeading. */
export function PricingSection({ tiers = defaultTiers }: PricingSectionProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-24">
      <SectionHeading
        title="Simple, Transparent Pricing"
        description="Access robust banking services for free, with advanced financial workflows starting at just $5/month."
      />
      <div className="mt-12 flex flex-col gap-6 md:flex-row">
        {tiers.map((t, i) => (
          <PricingCard key={t.tier} {...t} delay={i * 0.1} />
        ))}
      </div>
    </div>
  );
}
