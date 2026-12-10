import { useMemo } from "react";
import { cn } from "../../../lib/cn";

export interface LiveSparklineProps {
  series: number[];
  width?: number;
  height?: number;
  stroke?: string;
  fill?: boolean;
  className?: string;
}

function buildPath(series: number[], width: number, height: number, pad = 4) {
  const min = Math.min(...series);
  const max = Math.max(...series);
  const range = max - min || 1;
  const stepX = (width - pad * 2) / (series.length - 1 || 1);

  const points = series.map((v, i) => {
    const x = pad + i * stepX;
    const y = pad + (1 - (v - min) / range) * (height - pad * 2);
    return [x, y] as const;
  });

  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${points[points.length - 1][0].toFixed(1)} ${height} L${points[0][0].toFixed(1)} ${height} Z`;
  return { line, area };
}

/**
 * Minimal inline line chart that quietly redraws as `series` updates —
 * points move gradually tick to tick, so no explicit path-morph animation is
 * needed (and none is attempted, which keeps this immune to the SVG
 * path-interpolation glitches that caused the earlier carousel flicker).
 */
export function LiveSparkline({ series, width = 260, height = 70, stroke = "var(--color-amber)", fill = true, className }: LiveSparklineProps) {
  const { line, area } = useMemo(() => buildPath(series, width, height), [series, width, height]);
  const gradientId = useMemo(() => `spark-${Math.random().toString(36).slice(2)}`, []);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={cn("w-full", className)} fill="none">
      {fill && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity={0.35} />
            <stop offset="100%" stopColor={stroke} stopOpacity={0} />
          </linearGradient>
        </defs>
      )}
      {fill && <path d={area} fill={`url(#${gradientId})`} stroke="none" />}
      <path d={line} stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
