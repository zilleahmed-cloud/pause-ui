import { motion } from "framer-motion";
import { GlassCard } from "../GlassCard/GlassCard";
import { LiveDonut } from "../live/LiveDonut";
import { cn } from "../../../lib/cn";

export type ChartVisualType = "bar" | "line" | "donut";

export interface ChartVisualPoint {
  label: string;
  value: number;
  color?: string;
}

export interface ChartVisualCardProps {
  label?: string;
  /** Which of the three supported renderers draws `points`. */
  type?: ChartVisualType;
  /** One bundled dataset — the attach point, shared across all three types. */
  points?: ChartVisualPoint[];
  delay?: number;
  tier?: "signature" | "quiet";
  className?: string;
}

const defaultPoints: ChartVisualPoint[] = [
  { label: "A", value: 0.3, color: "var(--color-amber)" },
  { label: "B", value: 0.6, color: "var(--color-coral)" },
  { label: "C", value: 0.9, color: "var(--color-violet)" },
  { label: "D", value: 0.45, color: "var(--color-amber)" },
];

/**
 * One component, switchable chart type over the same dataset — the original
 * supports six chart kinds (bar/line/pie/doughnut/radar/polar); scoped down
 * here to three (bar/line/donut) to keep this a reasonable rebuild rather
 * than a from-scratch charting library. The donut renderer reuses the
 * existing `LiveDonut` primitive rather than a fourth implementation.
 *
 * INPUT  — `points: {label,value,color?}[]`, one bundled dataset.
 * OUTPUT — none; renders only.
 */
export function ChartVisualCard({ label = "Chart Visual", type = "bar", points = defaultPoints, delay = 0, tier, className }: ChartVisualCardProps) {
  const max = Math.max(...points.map((p) => p.value), 0.001);

  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[260px]", className)}>
      <div className="p-5">
        <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>

        {type === "bar" && (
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
        )}

        {type === "line" && (
          <svg viewBox="0 0 200 100" className="mt-4 h-[100px] w-full overflow-visible">
            <motion.polyline
              fill="none"
              stroke="var(--color-amber)"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points
                .map((p, i) => `${(i / (points.length - 1 || 1)) * 200},${100 - (p.value / max) * 90}`)
                .join(" ")}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            {points.map((p, i) => (
              <circle
                key={p.label}
                cx={(i / (points.length - 1 || 1)) * 200}
                cy={100 - (p.value / max) * 90}
                r={3}
                fill="var(--color-amber)"
              />
            ))}
          </svg>
        )}

        {type === "donut" && (
          <div className="mt-4 flex justify-center">
            <LiveDonut
              segments={points.map((p) => ({ label: p.label, value: p.value, color: p.color ?? "var(--color-amber)" }))}
              size={110}
              strokeWidth={14}
            />
          </div>
        )}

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
