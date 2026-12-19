import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export interface PillNavItem {
  id: string;
  label: string;
  href?: string;
}

export interface PillNavProps {
  /** One bundled ordered list of links — the attach point. */
  items: PillNavItem[];
  defaultActiveId?: string;
  /** "sliding": a shared-layout pill glides between items, text inverts over it. "gooey": adds a cursor-tracked blur halo (a CSS-filter approximation of the original's true SVG fillet-path joins — see note below). "island": collapses to a compact dot on scroll-down, expands on scroll-up. */
  variant?: "sliding" | "gooey" | "island";
  className?: string;
}

/**
 * Shared mechanic behind three marketplace navs: an active-item indicator
 * that moves between links via Framer Motion's shared-layout animation
 * (`layoutId`), not three separate rebuilds.
 *
 * - Sliding Pill Navbars: the base case — pill slides, label text inverts
 *   right at the pill edge via `mix-blend-mode: difference` (a white pill
 *   blended against black text reads as white text with zero extra markup).
 * - Gooey Navbar: the original renders every pill/joint as one continuous
 *   SVG path built from circle-tangent fillets ("not a CSS blur trick," per
 *   its own listing). That geometry is out of scope here; this approximates
 *   the "stays visually connected" impression with a soft blurred halo that
 *   tracks the cursor across the row — a disclosed simplification, not the
 *   same technique.
 * - Dynamic Island Nav: same sliding pill, plus the whole bar collapses to a
 *   compact dot on scroll-down and expands again on scroll-up.
 *
 * INPUT  — `items: {id,label,href?}[]`, one bundled list. OUTPUT — none;
 * items are plain links, nothing emitted upward.
 */
export function PillNav({ items, defaultActiveId, variant = "sliding", className }: PillNavProps) {
  const [activeId, setActiveId] = useState(defaultActiveId ?? items[0]?.id);
  const [hoverX, setHoverX] = useState<number | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const lastScrollY = useRef(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const pillId = useId();

  useEffect(() => {
    if (variant !== "island") return;
    function onScroll() {
      const y = window.scrollY;
      setCollapsed(y > lastScrollY.current && y > 80);
      lastScrollY.current = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  return (
    <motion.div
      layout
      onMouseMove={(e) => {
        if (variant !== "gooey" || !rowRef.current) return;
        setHoverX(e.clientX - rowRef.current.getBoundingClientRect().left);
      }}
      onMouseLeave={() => setHoverX(null)}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className={cn(
        "relative mx-auto flex items-center rounded-full border border-white/10 bg-[#0e0e0e] p-1.5 light:border-black/10 light:bg-white",
        collapsed && "w-12 justify-center overflow-hidden px-0",
        className,
      )}
    >
      {collapsed ? (
        <span aria-hidden className="h-2 w-2 rounded-full bg-[var(--color-amber)]" />
      ) : (
        <div ref={rowRef} className="relative flex items-center gap-1">
          {variant === "gooey" && hoverX !== null && (
            <motion.span
              aria-hidden
              animate={{ left: hoverX - 40 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="pointer-events-none absolute top-1/2 h-10 w-20 -translate-y-1/2 rounded-full bg-[var(--color-amber)]/40 blur-xl"
            />
          )}
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className="relative z-10 rounded-full px-4 py-2 text-sm font-medium"
              >
                {isActive && (
                  <motion.span
                    layoutId={`pill-nav-${pillId}`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white light:bg-[#15140f]"
                  />
                )}
                {/* White text + difference blend inverts automatically: reads
                    white over the near-black bar, black over the white pill —
                    including mid-slide, for any label the pill passes under. */}
                <span style={{ mixBlendMode: "difference", color: "#fff" }}>{item.label}</span>
              </a>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
