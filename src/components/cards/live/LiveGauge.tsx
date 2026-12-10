import { motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface LiveGaugeProps {
  /** 0–1 */
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}

/** Semi-circle arc gauge (e.g. "budget used", "credit utilization"), animated via stroke-dash. */
export function LiveGauge({ value, size = 160, strokeWidth = 14, color = "var(--color-amber)", className }: LiveGaugeProps) {
  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2 + 4;
  const arcLength = Math.PI * r;
  const clamped = Math.min(1, Math.max(0, value));

  const d = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

  return (
    <svg width={size} height={size / 2 + strokeWidth} viewBox={`0 0 ${size} ${size / 2 + strokeWidth}`} className={cn(className)}>
      <path d={d} stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} strokeLinecap="round" fill="none" />
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
        animate={{ strokeDasharray: `${clamped * arcLength} ${arcLength}` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </svg>
  );
}
