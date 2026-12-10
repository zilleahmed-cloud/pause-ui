import { PillButton } from "../../primitives/PillButton/PillButton";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface PricingCardProps {
  tier: string;
  description: string;
  price: string;
  period?: string;
  features: string[];
  ctaLabel?: string;
  featured?: boolean;
  delay?: number;
  className?: string;
}

/** Single pricing tier card; `featured` swaps in the warm glow + light CTA treatment. */
export function PricingCard({
  tier,
  description,
  price,
  period = "/month",
  features,
  ctaLabel = "Get Started",
  featured = false,
  delay = 0,
  className,
}: PricingCardProps) {
  return (
    <RevealOnScroll
      delay={delay}
      className={cn(
        "relative flex flex-1 flex-col overflow-hidden rounded-[28px] border p-8 text-left",
        featured
          ? "border-[var(--color-line-strong)] bg-[var(--color-surface-2)]"
          : "border-[var(--color-line)] bg-[var(--color-surface)]",
        className,
      )}
    >
      {featured && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(70% 60% at 100% 0%, rgba(245,163,92,0.35) 0%, rgba(242,137,127,0.15) 45%, rgba(0,0,0,0) 75%)",
          }}
        />
      )}
      <div className="relative">
        <h3 className="text-2xl font-light text-white light:text-[#15140f]">{tier}</h3>
        <p className="mt-2 text-sm text-white/55 light:text-black/55">{description}</p>
        <p className="mt-6 text-[49px] font-extralight text-white light:text-[#15140f]">
          {price}
          <span className="text-base font-normal text-white/50 light:text-black/45">{period}</span>
        </p>

        <ul className="mt-8 flex-1 space-y-3 border-t border-[var(--color-line)] pt-6">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-3 text-sm text-white/75 light:text-black/70">
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px]",
                  featured ? "bg-[var(--color-amber)] text-black" : "bg-white/10 text-white light:bg-black/10 light:text-black",
                )}
              >
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>

        <PillButton variant={featured ? "light" : "dark"} className="mt-8 w-full">
          {ctaLabel}
        </PillButton>
      </div>
    </RevealOnScroll>
  );
}
