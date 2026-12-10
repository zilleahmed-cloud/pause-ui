import { motion } from "framer-motion";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface HeatmapCardProps {
  label: string;
  caption?: string;
  /** Rows of cell intensities, 0–1 — e.g. one row per weekday, one column per week. */
  values: number[][];
  rowLabels?: string[];
  color?: string;
  delay?: number;
  className?: string;
}

/**
 * Label + intensity grid — "activity over time" pattern (spend intensity by
 * day, login frequency, usage density).
 *
 * INPUT  — `values: number[][]` (required, 0–1 per cell): the sole attach
 *          point. This component never simulates its own data — whatever
 *          grid you pass in is what's shown.
 * OUTPUT — an animated glass heatmap card; it renders only, no emitted events.
 */
export function HeatmapCard({
  label,
  caption,
  values,
  rowLabels,
  color = "var(--color-amber)",
  delay = 0,
  className,
}: HeatmapCardProps) {
  return (
    <GlassCard delay={delay} className={cn("w-[280px]", className)}>
      <div className="p-5">
        <StaggerItem className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
          {caption && <p className="text-[10px] text-white/30 light:text-black/35">{caption}</p>}
        </StaggerItem>
        <StaggerItem className="mt-4 flex flex-col gap-1.5">
          {values.map((row, r) => (
            <div key={r} className="flex items-center gap-1.5">
              {rowLabels && <span className="w-6 shrink-0 text-[9px] text-white/30 light:text-black/35">{rowLabels[r]}</span>}
              <div className="flex flex-1 gap-1.5">
                {row.map((v, c) => (
                  <motion.div
                    key={c}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (r * row.length + c) * 0.015 }}
                    className="h-4 flex-1 rounded-sm"
                    style={{ backgroundColor: color, opacity: 0.12 + v * 0.8 }}
                  />
                ))}
              </div>
            </div>
          ))}
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
