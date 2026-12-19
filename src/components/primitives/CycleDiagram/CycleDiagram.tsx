import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface CycleDiagramStep {
  id: string;
  title: string;
  description: string;
  color?: string;
}

export interface CycleDiagramProps {
  /** One bundled ordered list of steps — the attach point. Positions/angles are derived, never stored. */
  steps: CycleDiagramStep[];
  size?: number;
  direction?: "clockwise" | "counterclockwise";
  className?: string;
}

/**
 * Flywheel/loop diagram: N steps placed evenly around a circle (position
 * computed from index/count, nothing hand-placed). Hovering or focusing a
 * step fades the rest back and opens its description in the center.
 *
 * INPUT  — `steps: {id,title,description,color?}[]`, one bundled ordered
 *          list. OUTPUT — none; renders only (no onSelect — this reads as a
 *          pure explainer, not a control, matching every other card today).
 */
export function CycleDiagram({ steps, size = 320, direction = "clockwise", className }: CycleDiagramProps) {
  const [active, setActive] = useState<number | null>(null);
  const radius = size * 0.38;
  const center = size / 2;
  const sign = direction === "clockwise" ? 1 : -1;

  const activeStep = active !== null ? steps[active] : null;

  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute inset-0">
        <circle cx={center} cy={center} r={radius} fill="none" stroke="var(--color-line)" strokeWidth={1.5} />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center px-10 text-center">
        {activeStep ? (
          <motion.div
            key={activeStep.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-3xl font-thin text-white/20 light:text-black/15">{String(active! + 1).padStart(2, "0")}</p>
            <p className="mt-1 text-sm font-medium text-white light:text-black">{activeStep.title}</p>
            <p className="mt-1 text-xs text-white/50 light:text-black/50">{activeStep.description}</p>
          </motion.div>
        ) : (
          <p className="text-xs text-white/35 light:text-black/35">Hover a step</p>
        )}
      </div>

      {steps.map((step, i) => {
        const angle = sign * ((2 * Math.PI * i) / steps.length) - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        const isActive = active === i;
        return (
          <button
            key={step.id}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onMouseLeave={() => setActive((a) => (a === i ? null : a))}
            onBlur={() => setActive((a) => (a === i ? null : a))}
            aria-label={step.title}
            className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-medium transition-opacity"
            style={{
              left: x,
              top: y,
              background: step.color ?? "var(--color-amber)",
              borderColor: "transparent",
              opacity: active === null || isActive ? 1 : 0.3,
              color: "#15140f",
            }}
          >
            {i + 1}
          </button>
        );
      })}
    </div>
  );
}
