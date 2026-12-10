import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { shellVariants, quietShellVariants } from "../../../lib/motionVariants";
import { cn } from "../../../lib/cn";

export interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Stagger offset for the load-in animation, in seconds. */
  delay?: number;
  /** Gap between each direct StaggerItem child loading in, in seconds. */
  stagger?: number;
  /**
   * "signature" is the slow springy settle + sequential child reveal —
   * reserved for the one hero moment on a page. Every other appearance of
   * this card (a CTA section, a reference showcase) defaults to "quiet": a
   * short plain fade, so that one move doesn't repeat identically on every
   * card on every section.
   */
  tier?: "signature" | "quiet";
  /**
   * Clips the top-right corner diagonally, like the die-cut corner on a
   * physical card — a shape cue reserved for the one card in the library
   * that actually represents a card, so it doesn't become the new "every
   * card looks identical" default.
   */
  cutCorner?: boolean;
  style?: React.CSSProperties;
}

/**
 * Shared surface for every data card in the library: translucent glass
 * panel (backdrop-blur + low-opacity fill + a top specular sheen + a soft
 * corner glow). Its entrance animation depends on `tier` — see above.
 */
export function GlassCard({
  children,
  className,
  delay = 0,
  stagger = 0.16,
  tier = "quiet",
  cutCorner = false,
  style,
}: GlassCardProps) {
  const cutCornerStyle: React.CSSProperties | undefined = cutCorner
    ? {
        WebkitMaskImage: "linear-gradient(135deg, transparent 22px, black 22px)",
        maskImage: "linear-gradient(135deg, transparent 22px, black 22px)",
      }
    : undefined;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      variants={tier === "signature" ? shellVariants(delay, stagger) : quietShellVariants(delay)}
      style={{ ...cutCornerStyle, ...style }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/[0.14] bg-white/[0.07] shadow-[var(--shadow-card)] backdrop-blur-2xl light:border-black/[0.08] light:bg-white/90",
        className,
      )}
    >
      {/* diagonal glass sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 45%)" }}
      />
      {/* specular top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />
      {/* soft corner sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-white/[0.14] blur-3xl"
      />
      {/* faint inner edge to sell the glass thickness */}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}
