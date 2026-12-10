import { cn } from "../../../lib/cn";

export interface CircuitLinesProps {
  side?: "left" | "right";
  className?: string;
}

/** Decorative PCB-trace style line art used on hero / CTA edges. */
export function CircuitLines({ side = "left", className }: CircuitLinesProps) {
  const paths = [
    "M0 40 H70 L90 60 H220",
    "M0 80 H40 L60 100 H220",
    "M0 120 H100 L120 140 H220",
    "M0 160 H60 L80 180 H220",
  ];

  return (
    <svg
      aria-hidden
      viewBox="0 0 220 220"
      className={cn(
        "pointer-events-none absolute top-1/2 h-[220px] w-[220px] -translate-y-1/2 opacity-30",
        side === "left" ? "left-0 -translate-x-1/4" : "right-0 translate-x-1/4 scale-x-[-1]",
        className,
      )}
      fill="none"
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          stroke={i % 2 === 0 ? "var(--color-amber)" : "var(--color-paper)"}
          strokeOpacity={i % 2 === 0 ? 0.6 : 0.25}
          strokeWidth={1.5}
        />
      ))}
      {paths.map((d, i) => {
        const endX = 90 + i * 20;
        return (
          <circle
            key={`dot-${d}`}
            cx={endX}
            cy={40 + i * 40}
            r={3}
            fill={i % 2 === 0 ? "var(--color-amber)" : "var(--color-paper)"}
            fillOpacity={0.5}
          />
        );
      })}
    </svg>
  );
}
