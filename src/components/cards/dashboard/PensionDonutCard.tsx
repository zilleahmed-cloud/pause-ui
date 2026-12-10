import { useLiveValue } from "../../../lib/useLiveValue";
import { AnimatedNumber } from "../live/AnimatedNumber";
import { LiveBadge } from "../live/LiveBadge";
import { LiveDonut } from "../live/LiveDonut";
import { StaggerItem } from "../live/StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface PensionDonutSegment {
  label: string;
  value: number;
  color: string;
}

export interface PensionDonutCardProps {
  label?: string;
  /** Live donut slices (label/value/color, already computed). Pass this to attach real data. */
  segments?: PensionDonutSegment[];
  /** Live balance readout. Pass this to attach real data. */
  balance?: number;
  /** Simulation seed, used only when `balance` is omitted (self-simulating demo mode). */
  amount?: number;
  delay?: number;
  tier?: "signature" | "quiet";
  /** Shows the pulsing "Live" badge. Default true. */
  live?: boolean;
  className?: string;
}

/**
 * Donut-chart summary card (e.g. pension fund breakdown) with live segment values.
 *
 * INPUT  — `segments?: {label,value,color}[]` and `balance?: number`: the attach
 *          points. Supply either (or both) to drive the card from a real source;
 *          omit them and the card self-simulates three slice weights plus a
 *          balance from `amount`, for drop-in demo/marketing use.
 * OUTPUT — an animated glass donut card; it renders only, no emitted events.
 */
export function PensionDonutCard({
  label = "Pension Fund",
  segments: segmentsProp,
  balance: balanceProp,
  amount = 91_762,
  delay = 0,
  tier,
  live = true,
  className,
}: PensionDonutCardProps) {
  const a = useLiveValue(47, { min: 20, max: 60, volatility: 2, intervalMs: 2600 });
  const b = useLiveValue(13, { min: 5, max: 25, volatility: 1.5, intervalMs: 3100 });
  const c = useLiveValue(40, { min: 20, max: 55, volatility: 2, intervalMs: 2900 });
  const simulatedBalance = useLiveValue(amount, { min: amount * 0.9, max: amount * 1.1, volatility: amount * 0.01 });
  const balance = balanceProp ?? simulatedBalance.value;

  // Dark-mode-stepped amber/violet, not the brand's lighter --color-amber/--color-coral:
  // those two sit only ΔE 8.6 apart under normal color vision (dataviz skill's
  // validator), below its 15 floor — indistinguishable even without colorblindness.
  // This pair validates at ΔE 27.6.
  const segments = segmentsProp ?? [
    { label: `${a.value.toFixed(0)}%`, value: a.value, color: "#e76624" },
    { label: `${b.value.toFixed(0)}%`, value: b.value, color: "#9887ef" },
    { label: `${c.value.toFixed(0)}%`, value: c.value, color: "rgba(255,255,255,0.15)" },
  ];

  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[220px]", className)}>
      <div className="p-5">
        <StaggerItem className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
          {live && <LiveBadge />}
        </StaggerItem>
        <StaggerItem>
          <div className="mt-3 flex items-center gap-4">
            <LiveDonut segments={segments} size={80} strokeWidth={10} />
            <div className="text-left">
              <p className="text-[10px] text-white/40 light:text-black/40">Balance</p>
              <AnimatedNumber
                value={balance}
                format={(n) => `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                className="text-lg font-light text-white light:text-[#15140f]"
              />
            </div>
          </div>
        </StaggerItem>
        <StaggerItem>
          <div className="mt-3 flex justify-between text-[10px] text-white/40 light:text-black/40">
            {segments.map((s, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
                {s.label}
              </span>
            ))}
          </div>
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
