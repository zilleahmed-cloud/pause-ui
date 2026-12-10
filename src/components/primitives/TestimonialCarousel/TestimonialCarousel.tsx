import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface Testimonial {
  name: string;
  quote: string;
}

export interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  className?: string;
}

/** Two-up quote carousel with prev/next controls and an "n / total" counter. */
export function TestimonialCarousel({ testimonials, className }: TestimonialCarouselProps) {
  const [index, setIndex] = useState(0);
  const pairSize = 2;
  const pageCount = Math.ceil(testimonials.length / pairSize);
  const page = testimonials.slice(index * pairSize, index * pairSize + pairSize);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + pageCount) % pageCount);

  return (
    <div className={cn("mx-auto max-w-5xl px-4", className)}>
      <div className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {page.map((t) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-left"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-sm font-medium text-white light:bg-black/10 light:text-black">
                {t.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </div>
              <h4 className="mt-5 text-lg font-light text-white light:text-[#15140f]">Smart Insights, Real Results</h4>
              <p className="mt-3 text-sm text-white/60 light:text-black/55">{t.quote}</p>
              <p className="mt-6 text-sm text-white/40 light:text-black/40">{t.name}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-3">
          <button
            onClick={() => go(-1)}
            aria-label="Previous"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-white/70 hover:text-white light:text-black/60 light:hover:text-black"
          >
            ←
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-white/70 hover:text-white light:text-black/60 light:hover:text-black"
          >
            →
          </button>
        </div>
        <span className="text-sm text-white/40 light:text-black/40">
          {index + 1}/{pageCount}
        </span>
      </div>
    </div>
  );
}
