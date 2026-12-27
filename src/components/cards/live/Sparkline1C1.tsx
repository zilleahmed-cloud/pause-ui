import { AnimatedNumber } from "./AnimatedNumber";
import { LiveBadge } from "./LiveBadge";
import { LiveSparkline } from "./LiveSparkline";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface Sparkline1C1Props {
  label: string;
  series: number[];
  format?: (n: number) => string;
  tone?: "amber" | "coral";
  width?: number;
  delay?: number;
  /** Shows the pulsing "Live" badge. Default true. */
  live?: boolean;
  className?: string;
}

const defaultFormat = (n: number) => `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

/**
 * Generic "label + big live number + delta + sparkline" card — the most common
 * fintech stat pattern. Merged 2026-12-19 from two near-identical cards
 * (`StatSparkCard` + `InvestmentGrowthCard`) that turned out to be the same
 * mechanic twice — same connector shape, same plumbing, only the content
 * (label/series/format) differed, which the locked naming model says should
 * stay one card, not two.
 *
 * INPUT  — `series: number[]` (required, oldest → newest): the sole attach point.
 *          This component never simulates its own data — whatever array you pass
 *          in is what's shown, so wiring a real source is just computing this array.
 * OUTPUT — an animated glass stat card; it renders only, no emitted events.
 */
export function Sparkline1C1({
  label,
  series,
  format = defaultFormat,
  tone = "amber",
  width = 260,
  delay = 0,
  live = true,
  className,
}: Sparkline1C1Props) {
  const current = series[series.length - 1];
  const prev = series[series.length - 2] ?? current;
  const deltaPct = prev ? ((current - prev) / prev) * 100 : 0;
  const up = deltaPct >= 0;

  return (
    <GlassCard delay={delay} className={cn(className)} style={{ width }}>
      <div className="p-5">
        <StaggerItem className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
          {live && <LiveBadge tone={tone} />}
        </StaggerItem>
        <StaggerItem className="mt-1 flex items-baseline gap-2">
          <AnimatedNumber value={current} format={format} className="text-2xl font-light text-white light:text-black" />
          <span className={cn("text-xs", up ? "text-emerald-400" : "text-rose-400")}>
            {up ? "▲" : "▼"} {Math.abs(deltaPct).toFixed(1)}%
          </span>
        </StaggerItem>
        <StaggerItem>
          <LiveSparkline series={series} stroke={`var(--color-${tone})`} className="mt-3" />
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
