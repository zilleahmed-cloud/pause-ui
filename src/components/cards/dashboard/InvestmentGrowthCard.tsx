import { useLiveSeries } from "../../../lib/useLiveValue";
import { AnimatedNumber } from "../live/AnimatedNumber";
import { LiveBadge } from "../live/LiveBadge";
import { LiveSparkline } from "../live/LiveSparkline";
import { StaggerItem } from "../live/StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface InvestmentGrowthCardProps {
  label?: string;
  /** Live investment-value readings, oldest → newest. Pass this to attach a real feed. */
  series?: number[];
  /** Simulation seed, used only when `series` is omitted (self-simulating demo mode). */
  amount?: number;
  delay?: number;
  tier?: "signature" | "quiet";
  /** Shows the pulsing "Live" badge. Default true. */
  live?: boolean;
  className?: string;
}

/**
 * Growth summary card with a live-updating sparkline, used in hero/CTA dashboard clusters.
 *
 * INPUT  — `series?: number[]`: the attach point. Supply it to drive the card from
 *          a real source; omit it and the card self-simulates a random walk from
 *          `amount`, for drop-in demo/marketing use.
 * OUTPUT — an animated glass growth card; it renders only, no emitted events.
 */
export function InvestmentGrowthCard({
  label = "Your investment is growing",
  series,
  amount = 521_000,
  delay = 0,
  tier,
  live = true,
  className,
}: InvestmentGrowthCardProps) {
  const simulated = useLiveSeries(amount, { length: 16, min: amount * 0.85, max: amount * 1.15, volatility: amount * 0.015 });
  const resolvedSeries = series ?? simulated;
  const current = resolvedSeries[resolvedSeries.length - 1];

  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[280px]", className)}>
      <div className="p-5">
        <StaggerItem className="flex items-center justify-between">
          <AnimatedNumber
            value={current}
            format={(n) => `$${(n / 1000).toFixed(0)}K`}
            className="text-2xl font-light text-white light:text-[#15140f]"
          />
          {live && <LiveBadge tone="amber" />}
        </StaggerItem>
        <StaggerItem>
          <p className="mt-1 text-xs font-medium text-white/50 light:text-black/50">{label}</p>
        </StaggerItem>
        <StaggerItem>
          <LiveSparkline series={resolvedSeries} className="mt-3" />
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
