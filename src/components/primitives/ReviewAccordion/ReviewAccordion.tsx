import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface Review {
  name: string;
  rating: number;
  quote: string;
}

export interface ReviewAccordionProps {
  /** One bundled array of reviews — the attach point. */
  reviews: Review[];
  className?: string;
}

/**
 * One-open-at-a-time testimonial accordion — same disclosure mechanic as
 * `FAQAccordion` (kept as its own small file rather than a shared base: the
 * row content/shape differs enough, and the pattern is short).
 *
 * INPUT  — `reviews: {name,rating,quote}[]`. OUTPUT — none; renders only.
 */
export function ReviewAccordion({ reviews, className }: ReviewAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={cn("divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]", className)}>
      {reviews.map((review, i) => {
        const isOpen = open === i;
        return (
          <div key={review.name}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="flex items-center gap-3">
                <span className="text-base text-white light:text-[#15140f]">{review.name}</span>
                <span aria-hidden className="text-xs text-[var(--color-amber)]">{"★".repeat(review.rating)}</span>
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                className="flex h-7 w-7 shrink-0 items-center justify-center text-xl text-white/60 light:text-black/50"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-sm text-white/55 light:text-black/55">{review.quote}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
