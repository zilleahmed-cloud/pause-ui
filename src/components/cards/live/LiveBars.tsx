import { motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface LiveBarsProps {
  series: number[];
  labels?: string[];
  highlightLast?: boolean;
  className?: string;
}

/** Generic animated bar chart: each bar's height tweens as the series updates. */
export function LiveBars({ series, labels, highlightLast = true, className }: LiveBarsProps) {
  const max = Math.max(...series, 1);

  return (
    <div className={className}>
      <div className="flex h-16 items-end gap-2">
        {series.map((v, i) => {
          const pct = Math.max(6, (v / max) * 100);
          const isLast = highlightLast && i === series.length - 1;
          return (
            <motion.div
              key={i}
              animate={{ height: `${pct}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={cn(
                "flex-1 rounded-full",
                isLast ? "bg-gradient-to-t from-[var(--color-coral)] to-[var(--color-amber)]" : "bg-white/10 light:bg-black/10",
              )}
            />
          );
        })}
      </div>
      {labels && (
        <div className="mt-2 flex justify-between text-[10px] text-white/30 light:text-black/35">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}
