import { LiveBadge } from "./LiveBadge";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export type QueueStatus = "pending" | "approved" | "flagged";

export interface QueueItem {
  title: string;
  subtitle?: string;
  status: QueueStatus;
}

export interface StatusQueueCardProps {
  label: string;
  items: QueueItem[];
  delay?: number;
  tier?: "signature" | "quiet";
  /** Shows the pulsing "Live" badge. Default true. */
  live?: boolean;
  className?: string;
}

const statusStyle: Record<QueueStatus, string> = {
  pending: "bg-[var(--color-amber)]/15 text-[var(--color-amber)]",
  approved: "bg-emerald-400/15 text-emerald-300",
  flagged: "bg-rose-400/15 text-rose-300",
};

/**
 * Ranked queue of named items, each tagged with a status chip — "needs a
 * decision" pattern (approval queue, review queue, dispute queue).
 *
 * INPUT  — `items: QueueItem[]` (required): the sole attach point. This
 *          component never simulates its own data — whatever list you pass
 *          in is what's shown, in the order given.
 * OUTPUT — an animated glass queue card; it renders only, no emitted events.
 */
export function StatusQueueCard({ label, items, delay = 0, tier, live = true, className }: StatusQueueCardProps) {
  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[280px]", className)}>
      <StaggerItem className="flex items-center justify-between px-5 pt-5">
        <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
        {live && <LiveBadge />}
      </StaggerItem>
      <StaggerItem className="mt-3 divide-y divide-white/10 light:divide-black/10">
        {items.map((item, i) => (
          <div key={item.title} className="flex items-center justify-between gap-3 px-5 py-3">
            <div className="flex items-center gap-3 text-left">
              <span className="text-[10px] text-white/30 light:text-black/35">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="text-xs text-white light:text-black">{item.title}</p>
                {item.subtitle && <p className="text-[10px] text-white/40 light:text-black/45">{item.subtitle}</p>}
              </div>
            </div>
            <span className={cn("shrink-0 rounded-full px-2 py-1 text-[10px] uppercase tracking-wide", statusStyle[item.status])}>
              {item.status}
            </span>
          </div>
        ))}
      </StaggerItem>
    </GlassCard>
  );
}
