import { cn } from "../../../lib/cn";

export type ActivityBadgeStatus = "good" | "warning" | "critical";
export type ActivityBadgeMotion = "pulse" | "shake" | "glow";

const statusColor: Record<ActivityBadgeStatus, string> = {
  good: "#3ddc84",
  warning: "var(--color-amber)",
  critical: "var(--color-coral)",
};

export interface ActivityBadgeProps {
  /** The attach point: what state the dot reports. */
  status?: ActivityBadgeStatus;
  motion?: ActivityBadgeMotion;
  size?: number;
  className?: string;
}

/**
 * Small animated status dot — availability/live-status signal for dashboards
 * and chat-style UI. Three motion styles, all pure CSS (`@keyframes` in
 * index.css), so a busy screen with several badges never stalls the way a
 * framer-motion `Infinity`-repeat animation can on frequent re-renders.
 *
 * INPUT  — `status?`: good/warning/critical, the sole attach point.
 * OUTPUT — none; renders only.
 */
export function ActivityBadge({ status = "good", motion = "pulse", size = 10, className }: ActivityBadgeProps) {
  const color = statusColor[status];
  return (
    <span
      className={cn("relative inline-block", className)}
      style={{ width: size, height: size }}
    >
      {motion === "pulse" && (
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: color }} />
      )}
      {motion === "glow" && (
        <span aria-hidden className="activity-badge-glow absolute inset-0 rounded-full" style={{ background: color, color }} />
      )}
      <span
        aria-hidden
        className={cn("absolute inset-0 rounded-full", motion === "shake" && "activity-badge-shake")}
        style={{ background: color }}
      />
    </span>
  );
}
