import { motion } from "framer-motion";
import type { ReactNode } from "react";

export interface FloatCardProps {
  children: ReactNode;
  delay?: number;
  amplitude?: number;
  duration?: number;
  className?: string;
}

/**
 * Continuous slow vertical float only — the load-in entrance now lives on
 * GlassCard (the content this wraps), so the two don't stack and double up.
 */
export function FloatCard({ children, delay = 0, amplitude = 10, duration = 5, className }: FloatCardProps) {
  return (
    <motion.div
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
