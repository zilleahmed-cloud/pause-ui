import { AnimatedNumber } from "./AnimatedNumber";
import { LiveGauge } from "./LiveGauge";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface GaugeStatCardProps {
  label: string;
  value: number;
  valueLabel?: string;
  color?: string;
  delay?: number;
  className?: string;
}

/**
 * Label + semicircle gauge + live percentage readout — budget/utilization pattern.
 *
 * INPUT  — `value: number` (required, 0–1): the sole attach point. This component
 *          never simulates its own data — whatever you pass in is what's shown.
 * OUTPUT — an animated glass gauge card; it renders only, no emitted events.
 */
export function GaugeStatCard({
  label,
  value,
  valueLabel,
  color = "var(--color-amber)",
  delay = 0,
  className,
}: GaugeStatCardProps) {
  return (
    <GlassCard delay={delay} className={cn("w-[220px]", className)}>
      <div className="flex flex-col items-center p-5">
        <StaggerItem className="self-start">
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
        </StaggerItem>
        <StaggerItem>
          <LiveGauge value={value} color={color} className="mt-2" />
        </StaggerItem>
        <StaggerItem className="-mt-6 text-center">
          <AnimatedNumber value={value * 100} format={(n) => `${n.toFixed(0)}%`} className="text-2xl font-light text-white light:text-black" />
          {valueLabel && <p className="text-[10px] text-white/40 light:text-black/45">{valueLabel}</p>}
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
