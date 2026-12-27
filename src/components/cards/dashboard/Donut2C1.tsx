import { GlassCard } from "../GlassCard/GlassCard";
import { LiveDonut } from "../live/LiveDonut";
import { cn } from "../../../lib/cn";

export interface Donut2C1Point {
  label: string;
  value: number;
  color?: string;
}

export interface Donut2C1Props {
  label?: string;
  /** One bundled dataset — the attach point. */
  points?: Donut2C1Point[];
  delay?: number;
  tier?: "signature" | "quiet";
  className?: string;
}

const defaultPoints: Donut2C1Point[] = [
  { label: "A", value: 0.3, color: "var(--color-amber)" },
  { label: "B", value: 0.6, color: "var(--color-coral)" },
  { label: "C", value: 0.9, color: "var(--color-violet)" },
  { label: "D", value: 0.45, color: "var(--color-amber)" },
];

/**
 * Donut renderer, split 2026-12-19 from the three-way switchable `ChartVisualCard`
 * (bar/line/donut sharing one dataset) into its own card, per the locked
 * naming model's one-name-per-thing rule. See `BarChart3C1` and `LineChart1C1`
 * for the other two. Numbered variant 2 — `Donut1C2` (the former
 * `PensionDonutCard`) is variant 1 — reusing the same `LiveDonut` piece, but
 * with a different connector count: this one takes a single bundled `points`
 * array (1 connector), where `Donut1C2` takes the slice array and a separate
 * balance readout as two distinct types (2 connectors).
 *
 * INPUT  — `points: {label,value,color?}[]`, one bundled dataset (same type
 *          repeated per category) — 1 connector.
 * OUTPUT — none; renders only.
 */
export function Donut2C1({ label = "Chart", points = defaultPoints, delay = 0, tier, className }: Donut2C1Props) {
  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[260px]", className)}>
      <div className="p-5">
        <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>

        <div className="mt-4 flex justify-center">
          <LiveDonut
            segments={points.map((p) => ({ label: p.label, value: p.value, color: p.color ?? "var(--color-amber)" }))}
            size={110}
            strokeWidth={14}
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-white/40 light:text-black/40">
          {points.map((p) => (
            <span key={p.label} className="flex items-center gap-1">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: p.color ?? "var(--color-amber)" }} />
              {p.label}
            </span>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
