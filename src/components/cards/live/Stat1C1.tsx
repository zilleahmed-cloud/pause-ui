import { AnimatedNumber } from "./AnimatedNumber";
import { LiveBadge } from "./LiveBadge";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface Stat1C1Props {
  label: string;
  value: number;
  format?: (n: number) => string;
  description: string;
  sampleSize: string;
  status?: string;
  live?: boolean;
  delay?: number;
  className?: string;
}

/**
 * Label row, odometer-style count-up number, description, footer row with
 * sample size + status — the "we measured this" stat card.
 *
 * INPUT  — `value: number`: the sole attach point; everything else is
 *          caption copy passed alongside it.
 * OUTPUT — none; renders only.
 */
export function Stat1C1({
  label,
  value,
  format,
  description,
  sampleSize,
  status = "Live",
  live = true,
  delay = 0,
  className,
}: Stat1C1Props) {
  return (
    <GlassCard delay={delay} className={cn("w-[320px] max-w-full", className)}>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-wide text-white/50 light:text-black/50">{label}</p>
          {live && <LiveBadge label={status} />}
        </div>
        <p className="mt-4 text-5xl font-extralight text-white light:text-[#15140f]">
          <AnimatedNumber value={value} format={format} />
        </p>
        <p className="mt-3 text-sm text-white/55 light:text-black/55">{description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-[var(--color-line)] pt-4 text-xs text-white/40 light:text-black/40">
          <span>{sampleSize}</span>
          {!live && <span>{status}</span>}
        </div>
      </div>
    </GlassCard>
  );
}
