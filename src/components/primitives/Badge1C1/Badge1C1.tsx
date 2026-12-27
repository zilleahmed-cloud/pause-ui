import { cn } from "../../../lib/cn";

export type Badge1C1Status = "good" | "warning" | "critical";
export type Badge1C1Motion = "pulse" | "shake" | "glow";

const statusColor: Record<Badge1C1Status, string> = {
  good: "#3ddc84",
  warning: "var(--color-amber)",
  critical: "var(--color-coral)",
};

export interface Badge1C1Props {
  /** The attach point: what state the dot reports. */
  status?: Badge1C1Status;
  motion?: Badge1C1Motion;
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
export function Badge1C1({ status = "good", motion = "pulse", size = 10, className }: Badge1C1Props) {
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
