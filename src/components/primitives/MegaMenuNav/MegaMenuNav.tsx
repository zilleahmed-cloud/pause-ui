import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface MegaMenuColumn {
  heading: string;
  links: { label: string; href?: string }[];
}

export interface MegaMenuNavProps {
  brand?: string;
  /** One bundled set of link groups for the mega panel — the attach point. */
  columns: MegaMenuColumn[];
  simpleLinks?: { label: string; href?: string }[];
  className?: string;
}

/**
 * Warm, cream-toned header with one multi-column mega dropdown (scoped down
 * from the original's mega menu + two smaller dropdowns, to one mega panel —
 * the extra dropdowns are the same disclosure mechanic repeated, not a new
 * one) plus a mobile drawer, reusing `AnimatePresence` height-collapse the
 * same way `Accordion1C1` does.
 *
 * INPUT  — `columns: {heading, links:{label,href?}[]}[]`, one bundled set of
 *          link groups. OUTPUT — none; links are plain anchors.
 */
export function MegaMenuNav({ brand = "Brandmark", columns, simpleLinks = [], className }: MegaMenuNavProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className={cn("relative w-full border-b border-black/10 bg-[#f4f1ea] text-[#15140f]", className)}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-sm font-medium">{brand}</span>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          <button onClick={() => setMegaOpen((o) => !o)} className="flex items-center gap-1">
            Explore <span aria-hidden className={cn("transition-transform", megaOpen && "rotate-180")}>▾</span>
          </button>
          {simpleLinks.map((link) => (
            <a key={link.label} href={link.href} className="text-black/70 hover:text-black">
              {link.label}
            </a>
          ))}
        </nav>

        <button className="md:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle menu">
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="hidden overflow-hidden border-t border-black/10 md:block"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-3 gap-8 px-6 py-10">
              {columns.map((col) => (
                <div key={col.heading}>
                  <p className="text-xs uppercase tracking-wide text-black/40">{col.heading}</p>
                  <ul className="mt-3 space-y-2">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a href={link.href} className="text-sm text-black/75 hover:text-black">
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="h-28 w-full">
              <MediaPlaceholder tone="amber" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-black/10 md:hidden"
          >
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 px-6 py-6 text-sm">
              {columns.flatMap((c) => c.links).concat(simpleLinks).map((link, i) => (
                <a key={`${link.label}-${i}`} href={link.href} className="text-black/75">
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
