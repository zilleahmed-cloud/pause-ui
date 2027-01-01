import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface PageTransitionPage {
  id: string;
  label: string;
  content: ReactNode;
}

export interface PageTransition1C1Props {
  /** One bundled ordered list of mock pages — the attach point. */
  pages: PageTransitionPage[];
  defaultActiveId?: string;
  className?: string;
}

/**
 * The "track" mechanic behind a client-side page swap: content below the
 * chrome bar cross-fades instantly (no reload, no wipe), while the chrome
 * itself never unmounts. Proven here the same way the reference site gave
 * it away — open the menu panel, switch pages, and it's still open.
 *
 * INPUT  — `pages: {id,label,content}[]`, one bundled ordered list.
 * OUTPUT — none; renders only.
 */
export function PageTransition1C1({ pages, defaultActiveId, className }: PageTransition1C1Props) {
  const [activeId, setActiveId] = useState(defaultActiveId ?? pages[0]?.id);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = pages.find((p) => p.id === activeId) ?? pages[0];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-[var(--color-line)] px-6 py-4">
        <nav className="flex items-center gap-5">
          {pages.map((p) => (
            <button
              key={p.id}
              onClick={() => setActiveId(p.id)}
              className={cn(
                "text-sm font-medium transition-colors",
                p.id === active?.id
                  ? "text-white light:text-[#15140f]"
                  : "text-white/45 hover:text-white/80 light:text-black/45 light:hover:text-black/75",
              )}
            >
              {p.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="shrink-0 rounded-full border border-[var(--color-line-strong)] px-4 py-1.5 text-xs font-medium text-white light:text-black"
        >
          Menu {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      <div className="relative min-h-[220px] p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active?.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
          >
            {active?.content}
          </motion.div>
        </AnimatePresence>

        {/* Stays mounted — and open — across every content swap above. That
            persistence, not any wipe/fade, is the actual mechanic. */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-6 top-6 z-10 rounded-2xl border border-[var(--color-line-strong)] bg-[var(--color-surface-2)] p-5 text-left shadow-[var(--shadow-card)]"
            >
              <p className="text-xs uppercase tracking-wide text-white/40 light:text-black/40">Still open</p>
              <p className="mt-1 text-sm text-white/70 light:text-black/65">
                Switch pages above — this panel keeps its state because the chrome never unmounts, only the
                content below it swaps.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
