import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface ContactButtonProps {
  name: string;
  role: string;
  email: string;
  /** The attach point: one bundled contact record. */
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

/**
 * A button that morphs into a small contact card on click, instead of
 * opening a separate popover — the card grows out of the button's own box
 * via `layout`, so the expansion reads as one continuous shape change.
 *
 * INPUT  — `name`, `role`, `email` (one bundled contact record), optional
 *          `ctaLabel`/`ctaHref`. OUTPUT — none; the CTA is a plain link.
 */
export function ContactButton({ name, role, email, ctaLabel = "Get in touch", ctaHref, className }: ContactButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      onClick={() => setOpen((o) => !o)}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className={cn(
        "cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xl light:border-black/10 light:bg-black/[0.04]",
        className,
      )}
    >
      <motion.div layout="position" className="flex items-center gap-3 px-5 py-3">
        <span className="h-3 w-3 shrink-0 animate-pulse rounded-full bg-[var(--color-coral)]" aria-hidden />
        <span className="text-sm font-medium text-white light:text-black">{open ? name : "Contact"}</span>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-4 px-5 pb-5"
          >
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full">
              <MediaPlaceholder tone="violet" />
            </div>
            <div className="text-left">
              <p className="text-sm text-white/60 light:text-black/55">{role}</p>
              <p className="text-sm text-white/40 light:text-black/40">{email}</p>
              <a
                href={ctaHref}
                onClick={(e) => e.stopPropagation()}
                className="mt-2 inline-block rounded-full bg-[var(--color-amber)] px-4 py-1.5 text-xs font-medium text-black"
              >
                {ctaLabel}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
