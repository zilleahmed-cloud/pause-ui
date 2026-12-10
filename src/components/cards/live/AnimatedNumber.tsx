import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface AnimatedNumberProps {
  value: number;
  format?: (n: number) => string;
  className?: string;
}

const defaultFormat = (n: number) =>
  n.toLocaleString(undefined, { maximumFractionDigits: 0 });

/**
 * Renders a number that smoothly tweens to each new value via a spring,
 * written directly to the DOM through a MotionValue (no React re-render per
 * frame) — the base "this is live" signal used across the whole card library.
 */
export function AnimatedNumber({ value, format = defaultFormat, className }: AnimatedNumberProps) {
  const motionVal = useMotionValue(value);
  const spring = useSpring(motionVal, { stiffness: 80, damping: 20, mass: 0.6 });
  const display = useTransform(spring, (v) => format(v));

  useEffect(() => {
    motionVal.set(value);
  }, [value, motionVal]);

  return <motion.span className={cn("tabular-nums", className)}>{display}</motion.span>;
}
