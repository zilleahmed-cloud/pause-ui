import { motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface LiveDonutSegment {
  label: string;
  value: number;
  color: string;
}

export interface LiveDonutProps {
  segments: LiveDonutSegment[];
  size?: number;
  strokeWidth?: number;
  className?: string;
}

/**
 * SVG ring built from stacked `circle` strokes (not a conic-gradient), so each
 * segment's `strokeDasharray`/`strokeDashoffset` can be sprung by Framer
 * Motion when the underlying values change — a conic-gradient can't be
 * animated smoothly, a stroke-dash value can.
 */
export function LiveDonut({ segments, size = 80, strokeWidth = 10, className }: LiveDonutProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;

  let cumulative = 0;
  // Surface-color gap between touching segments (dataviz skill's "surface gap"
  // spec) instead of a border — plus rounded ends, since a thin ring reads as
  // a circular segmented bar, which the spec calls for "fully rounded ends".
  const gap = strokeWidth * 0.6;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={cn("-rotate-90", className)}>
      <circle cx={size / 2} cy={size / 2} r={radius} stroke="var(--color-line)" strokeWidth={strokeWidth} fill="none" />
      {segments.map((seg, i) => {
        const fraction = seg.value / total;
        const dash = Math.max(fraction * circumference - gap, 0);
        const offset = -((cumulative / total) * circumference) - gap / 2;
        cumulative += seg.value;
        return (
          <motion.circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            animate={{
              strokeDasharray: `${dash} ${circumference - dash}`,
              strokeDashoffset: offset,
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        );
      })}
    </svg>
  );
}
