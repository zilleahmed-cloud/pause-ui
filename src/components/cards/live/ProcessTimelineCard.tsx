import { StaggerItem } from "./StaggerItem";
import { LiveBadge } from "./LiveBadge";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface TimelineMilestone {
  label: string;
  /** Elapsed time or timestamp shown under the label, e.g. "00:04:12" or "2m ago". */
  time?: string;
  done?: boolean;
}

export interface ProcessTimelineCardProps {
  label: string;
  milestones: TimelineMilestone[];
  color?: string;
  live?: boolean;
  delay?: number;
  className?: string;
}

/**
 * Wide, single-row card: a horizontal milestone track — "stage to stage"
 * pattern (detection to containment, order to delivery, application to
 * approval). Spans roughly 2–3 standard card widths at one card's height.
 *
 * INPUT  — `milestones: TimelineMilestone[]` (required): the sole attach
 *          point. This component never simulates its own stages — whatever
 *          list you pass in, in order, is what's drawn.
 * OUTPUT — an animated glass timeline card; it renders only, no emitted events.
 */
export function ProcessTimelineCard({
  label,
  milestones,
  color = "var(--color-amber)",
  live = true,
  delay = 0,
  className,
}: ProcessTimelineCardProps) {
  const doneCount = milestones.filter((m) => m.done).length;
  const progressPct = milestones.length > 1 ? (doneCount - 1) / (milestones.length - 1) : 0;

  return (
    <GlassCard delay={delay} className={cn("w-[620px] max-w-full", className)}>
      <div className="p-6">
        <StaggerItem className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
          {live && <LiveBadge />}
        </StaggerItem>
        <StaggerItem>
          <div className="relative mt-8 flex items-start justify-between px-1">
            <div className="absolute left-0 right-0 top-[5px] h-px bg-white/10 light:bg-black/10" />
            <div
              className="absolute left-0 top-[5px] h-px transition-all"
              style={{ width: `${Math.max(0, progressPct) * 100}%`, backgroundColor: color }}
            />
            {milestones.map((m, i) => (
              <div key={i} className="relative z-10 flex flex-1 flex-col items-center text-center">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: m.done ? color : "var(--color-line-strong)" }}
                />
                <p className="mt-2 text-[11px] text-white light:text-black">{m.label}</p>
                {m.time && <p className="mt-0.5 text-[10px] text-white/40 light:text-black/45">{m.time}</p>}
              </div>
            ))}
          </div>
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
