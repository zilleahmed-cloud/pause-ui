import { motion } from "framer-motion";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface BarChart3C1Point {
  label: string;
  value: number;
  color?: string;
}

export interface BarChart3C1Props {
  label?: string;
  /** One bundled dataset — the attach point. */
  points?: BarChart3C1Point[];
  delay?: number;
  tier?: "signature" | "quiet";
  className?: string;
}

const defaultPoints: BarChart3C1Point[] = [
  { label: "A", value: 0.3, color: "var(--color-amber)" },
  { label: "B", value: 0.6, color: "var(--color-coral)" },
  { label: "C", value: 0.9, color: "var(--color-violet)" },
  { label: "D", value: 0.45, color: "var(--color-amber)" },
];

/**
 * Bar renderer, split 2026-12-19 from the three-way switchable `ChartVisualCard`
 * (bar/line/donut sharing one dataset) into its own card, per the locked
 * naming model's one-name-per-thing rule. See `LineChart1C1` and `Donut2C1`
 * for the other two.
 *
 * INPUT  — `points: {label,value,color?}[]`, one bundled dataset (same type
 *          repeated per category) — 1 connector.
 * OUTPUT — none; renders only.
 */
export function BarChart3C1({ label = "Chart", points = defaultPoints, delay = 0, tier, className }: BarChart3C1Props) {
  const max = Math.max(...points.map((p) => p.value), 0.001);

  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[260px]", className)}>
      <div className="p-5">
        <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>

        <div className="mt-4 flex h-[100px] items-end gap-2">
          {points.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ height: 0 }}
              whileInView={{ height: Math.max((p.value / max) * 100, 2) }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: delay + i * 0.05 }}
              className="flex-1 rounded-t-md"
              style={{ background: p.color ?? "var(--color-amber)" }}
            />
          ))}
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
