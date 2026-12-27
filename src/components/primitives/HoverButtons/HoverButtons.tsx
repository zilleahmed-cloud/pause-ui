import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../../lib/cn";

interface BaseButtonProps {
  children?: ReactNode;
  href?: string;
  className?: string;
}

/**
 * Four small CTA buttons, each built around one hover micro-interaction.
 * Share a base pill shape and `cn`-composed classes; differ only in the
 * interaction, so each stays a thin export rather than its own full rebuild.
 *
 * INPUT  — each takes `children` (the label) and an optional `href`: the
 *          sole attach point. OUTPUT — none; plain links/buttons, nothing
 *          is emitted upward.
 */

/** Circular fill expands from behind the arrow on hover; the arrow swaps sides. */
export function ArrowFillButton({ children, href, className }: BaseButtonProps) {
  const [hover, setHover] = useState(false);
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={() => setHover(true)}
      onTouchEnd={() => setHover(false)}
      className={cn(
        "relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[var(--color-line-strong)] px-6 py-3 text-sm font-medium text-white light:text-black",
        className,
      )}
    >
      <motion.span
        aria-hidden
        initial={false}
        animate={{ scale: hover ? 2.4 : 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute left-3 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-[var(--color-amber)]"
      />
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 grid h-4 w-4 place-items-center overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={hover ? "in" : "out"}
            initial={{ x: hover ? -12 : 12, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: hover ? 12 : -12, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            →
          </motion.span>
        </AnimatePresence>
      </span>
    </Tag>
  );
}

/** Minimal pill with a small dot accent next to the label. */
export function DotButton({ children, href, className }: BaseButtonProps) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[var(--color-line-strong)] px-5 py-2.5 text-sm font-medium text-white light:text-black",
        className,
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral)]" />
      {children}
    </Tag>
  );
}

/** Underline sweeps in from the left on hover. */
export function UnderlineButton({ children, href, className }: BaseButtonProps) {
  return (
    <a
      href={href}
      className={cn("group relative inline-block pb-1 text-sm font-medium text-white light:text-black", className)}
    >
      {children}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </a>
  );
}

/** Frosted-glass pill, meant for a "back" affordance. */
export function GlassBackButton({ children = "Back", href, className }: BaseButtonProps) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-5 py-2.5 text-sm font-medium text-white backdrop-blur-xl transition-colors hover:bg-white/[0.14] light:border-black/10 light:bg-black/[0.05] light:text-black light:hover:bg-black/[0.09]",
        className,
      )}
    >
      <span aria-hidden>←</span>
      {children}
    </Tag>
  );
}
