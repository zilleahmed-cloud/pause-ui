import { motion } from "framer-motion";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface BarGraphBar {
  label: string;
  value: number;
  color?: string;
}

export interface BarGraphCardProps {
  label?: string;
  /** One bundled set of bars — the attach point. */
  bars?: BarGraphBar[];
  delay?: number;
  tier?: "signature" | "quiet";
  className?: string;
}

const defaultBars: BarGraphBar[] = [
  { label: "Jan", value: 0.4, color: "var(--color-amber)" },
  { label: "Feb", value: 0.65, color: "var(--color-amber)" },
  { label: "Mar", value: 0.5, color: "var(--color-amber)" },
  { label: "Apr", value: 0.85, color: "var(--color-amber)" },
  { label: "May", value: 0.7, color: "var(--color-amber)" },
];

/**
 * Animated vertical bar graph — bars rise into place once the card scrolls
 * into view, each to its own height.
 *
 * INPUT  — `bars?: {label,value,color?}[]`, one bundled array (`value` is
 *          0–1, normalized against the tallest bar). OUTPUT — none.
 */
export function BarGraphCard({ label = "Monthly Volume", bars = defaultBars, delay = 0, tier, className }: BarGraphCardProps) {
  const max = Math.max(...bars.map((b) => b.value), 0.001);

  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[240px]", className)}>
      <div className="p-5">
        <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
        <div className="mt-4 flex h-[120px] items-end gap-2.5">
          {bars.map((bar, i) => (
            <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: Math.max((bar.value / max) * 100, 2) }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: delay + i * 0.06, ease: "easeOut" }}
                className="w-full rounded-t-md"
                style={{ background: bar.color ?? "var(--color-amber)" }}
              />
              <span className="text-[10px] text-white/40 light:text-black/40">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
