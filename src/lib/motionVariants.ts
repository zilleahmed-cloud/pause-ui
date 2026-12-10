import type { Variants } from "framer-motion";

/**
 * Shell-level entrance for GlassCard: slow, visibly-springy settle, plus the
 * stagger orchestration for its children (each child must use `itemVariants`
 * and nothing else — no own `initial`/`animate` — to inherit "hidden"/"show"
 * from this parent). The glass panel settles in first; its contents only
 * start dropping in afterward (delayChildren), one at a time (staggerChildren).
 */
export function shellVariants(delay = 0, stagger = 0.22): Variants {
  return {
    hidden: { opacity: 0, y: 40, scale: 0.88 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 55,
        damping: 13,
        mass: 1.1,
        delay,
        staggerChildren: stagger,
        delayChildren: delay + 0.35,
      },
    },
  };
}

/** One internal piece of a card (a label row, a number, a chart) — loads in on its own beat. */
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.88 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 110, damping: 12, mass: 0.8 },
  },
};

/**
 * Quiet shell entrance — for every card that isn't the one signature moment
 * on a page (the hero cluster). A short plain fade/rise with next to no
 * child stagger, so the springy, sequential reveal stays reserved for one
 * place instead of repeating identically on every card on every section.
 */
export function quietShellVariants(delay = 0): Variants {
  return {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut", delay, staggerChildren: 0.03, delayChildren: delay },
    },
  };
}
