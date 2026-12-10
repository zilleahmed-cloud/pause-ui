import { motion } from "framer-motion";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface BarListItem {
  label: string;
  /** Fill fraction, 0–1. */
  value: number;
  /** Optional trailing value, e.g. "$482". */
  amount?: string;
}

export interface RankedBarListCardProps {
  label: string;
  items: BarListItem[];
  color?: string;
  delay?: number;
  className?: string;
}

/**
 * Label + ranked list of horizontal bars — "biggest contributors" pattern
 * (top spending categories, top merchants, top accounts by volume).
 *
 * INPUT  — `items: BarListItem[]` (required): the sole attach point. This
 *          component never simulates its own data — whatever you pass in is
 *          what's shown, already sorted the way you want it ranked.
 * OUTPUT — an animated glass bar-list card; it renders only, no emitted events.
 */
export function RankedBarListCard({
  label,
  items,
  color = "var(--color-amber)",
  delay = 0,
  className,
}: RankedBarListCardProps) {
  return (
    <GlassCard delay={delay} className={cn("w-[280px]", className)}>
      <div className="p-5">
        <StaggerItem>
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
        </StaggerItem>
        <StaggerItem className="mt-4 flex flex-col gap-3">
          {items.map((item) => (
            <div key={item.label}>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/70 light:text-black/70">{item.label}</span>
                {item.amount && <span className="text-white light:text-black">{item.amount}</span>}
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10 light:bg-black/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.round(item.value * 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>
            </div>
          ))}
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
