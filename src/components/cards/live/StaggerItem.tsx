import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { itemVariants } from "../../../lib/motionVariants";
import { cn } from "../../../lib/cn";

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

/**
 * One internal element of a card — a label row, a number, a chart — that
 * loads in on its own beat. Must sit inside a GlassCard (or any ancestor
 * using `shellVariants`): it has no `initial`/`animate` of its own, so it
 * inherits the "hidden" → "show" states, and the ancestor's
 * `staggerChildren` spaces these out instead of everything popping at once.
 */
export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div variants={itemVariants} className={cn(className)}>
      {children}
    </motion.div>
  );
}
