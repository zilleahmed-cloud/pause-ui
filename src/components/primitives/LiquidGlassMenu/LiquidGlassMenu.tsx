import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface LiquidGlassMenuItem {
  id: string;
  label: string;
  href?: string;
}

export interface LiquidGlassMenuProps {
  triggerLabel?: string;
  /** One bundled ordered list of rows — the attach point. */
  items: LiquidGlassMenuItem[];
  className?: string;
}

/**
 * Trigger button opens a frosted-glass dropdown panel (reuses this kit's own
 * glass-surface look rather than `GlassCard` directly, since a dropdown
 * panel needs absolute positioning `GlassCard` doesn't assume); a sliding
 * highlight (the same shared-layout pill technique as `PillNav`) follows
 * whichever row is hovered or focused.
 *
 * INPUT  — `items: {id,label,href?}[]`, one bundled list. OUTPUT — none;
 * rows are plain links, nothing emitted upward.
 */
export function LiquidGlassMenu({ triggerLabel = "Resources", items, className }: LiquidGlassMenuProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const highlightId = useId();

  return (
    <div className={cn("relative inline-block", className)}>
      <button
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        className="rounded-full border border-[var(--color-line-strong)] px-5 py-2.5 text-sm font-medium text-white light:text-black"
      >
        {triggerLabel} {open ? "▴" : "▾"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 top-[calc(100%+8px)] z-20 w-56 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.1] p-1.5 shadow-2xl backdrop-blur-2xl light:border-black/10 light:bg-white/80"
            onMouseLeave={() => setHovered(null)}
          >
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => setHovered(item.id)}
                onFocus={() => setHovered(item.id)}
                className="relative block rounded-xl px-3 py-2.5 text-sm text-white/80 light:text-black/75"
              >
                {hovered === item.id && (
                  <motion.span
                    layoutId={`liquid-glass-row-${highlightId}`}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-white/10 light:bg-black/[0.06]"
                  />
                )}
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
