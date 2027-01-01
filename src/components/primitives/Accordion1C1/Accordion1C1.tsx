import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Accordion1C1Props {
  items: FAQItem[];
  /** "plus": rotating +/× glyph (default). "dots": a vertical ⋮ that just recolors on open — no rotation, since dots don't suggest one. */
  toggleIcon?: "plus" | "dots";
  className?: string;
}

/** Expand/collapse question list, toggle glyph set by `toggleIcon`. */
export function Accordion1C1({ items, toggleIcon = "plus", className }: Accordion1C1Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className={cn("divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-6 text-left"
            >
              <span className="text-base text-white light:text-[#15140f] md:text-lg">{item.question}</span>
              {toggleIcon === "dots" ? (
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center text-xl",
                    isOpen ? "text-[var(--color-amber)]" : "text-white/60 light:text-black/50",
                  )}
                >
                  ⋮
                </span>
              ) : (
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center text-xl text-white/60 light:text-black/50"
                >
                  +
                </motion.span>
              )}
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 text-sm text-white/55 light:text-black/55">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
