import { useLiveSeries } from "../../../lib/useLiveValue";
import { AnimatedNumber } from "../live/AnimatedNumber";
import { LiveBadge } from "../live/LiveBadge";
import { LiveBars } from "../live/LiveBars";
import { StaggerItem } from "../live/StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface BalanceCardProps {
  label?: string;
  /** Live balance readings, oldest → newest. Pass this to attach a real feed. */
  series?: number[];
  /** Simulation seed, used only when `series` is omitted (self-simulating demo mode). */
  amount?: number;
  dayLabels?: string[];
  delay?: number;
  tier?: "signature" | "quiet";
  /** Shows the pulsing "Live" badge. Default true. */
  live?: boolean;
  className?: string;
}

/**
 * Small balance summary card with a live-updating bar chart.
 *
 * INPUT  — `series?: number[]`: the attach point. Supply it to drive the card from
 *          a real source; omit it and the card self-simulates a random walk from
 *          `amount`, for drop-in demo/marketing use.
 * OUTPUT — an animated glass balance card; it renders only, no emitted events.
 */
export function BalanceCard({
  label = "Your Balance",
  series,
  amount = 850,
  dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  delay = 0,
  tier,
  live = true,
  className,
}: BalanceCardProps) {
  const simulated = useLiveSeries(amount, { length: 6, min: amount * 0.4, max: amount * 1.6, volatility: amount * 0.12 });
  const resolvedSeries = series ?? simulated;
  const current = resolvedSeries[resolvedSeries.length - 1];

  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[200px]", className)}>
      <div className="p-5">
        <StaggerItem className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
          {live && <LiveBadge tone="amber" />}
        </StaggerItem>
        <StaggerItem>
          <AnimatedNumber
            value={current}
            format={(n) => `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
            className="mt-1 block text-2xl font-light text-white light:text-[#15140f]"
          />
        </StaggerItem>
        <StaggerItem>
          <LiveBars series={resolvedSeries} labels={dayLabels} className="mt-4" />
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
