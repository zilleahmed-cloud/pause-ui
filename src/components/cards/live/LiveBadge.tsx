import { cn } from "../../../lib/cn";

export interface LiveBadgeProps {
  label?: string;
  tone?: "amber" | "coral" | "neutral";
  className?: string;
}

const toneDot: Record<NonNullable<LiveBadgeProps["tone"]>, string> = {
  amber: "bg-[var(--color-amber)]",
  coral: "bg-[var(--color-coral)]",
  neutral: "bg-emerald-400",
};

/** Small pulsing dot + label, the "this card updates in real time" signal. */
export function LiveBadge({ label = "Live", tone = "neutral", className }: LiveBadgeProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-white/40 light:text-black/40", className)}>
      <span className="relative flex h-1.5 w-1.5">
        <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", toneDot[tone])} />
        <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", toneDot[tone])} />
      </span>
      {label}
    </span>
  );
}
