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
  /** "sliding": a shared-layout pill glides between items, text inverts over it. "gooey": adds a cursor-tracked blur halo (a CSS-filter approximation of the original's true SVG fillet-path joins — see note below). "island": collapses to a compact dot on scroll-down, expands on scroll-up. "morph": the pill itself grows in place into a tall panel. */
  variant?: "sliding" | "gooey" | "island" | "morph";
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
 * - Morph Nav: a centered pill grows in place into a tall panel — same
 *   horizontal midpoint and top edge throughout, so it reads as the pill
 *   itself expanding rather than a menu appearing over content. Driven by
 *   Framer Motion's `layout` prop rather than `layoutId`, since this is one
 *   element resizing, not an indicator moving between several.
 *
 * INPUT  — `items: {id,label,href?}[]`, one bundled list. OUTPUT — none;
 * items are plain links, nothing emitted upward.
 */
export function PillNav({ items, defaultActiveId, variant = "sliding", className }: PillNavProps) {
  const [activeId, setActiveId] = useState(defaultActiveId ?? items[0]?.id);
  const [hoverX, setHoverX] = useState<number | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [morphOpen, setMorphOpen] = useState(false);
  const [seconds, setSeconds] = useState(42);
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

  useEffect(() => {
    if (variant !== "morph" || !morphOpen) return;
    const id = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 59)), 1000);
    return () => clearInterval(id);
  }, [variant, morphOpen]);

  if (variant === "morph") {
    return (
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className={cn(
          "relative mx-auto overflow-hidden rounded-[28px] border border-white/10 bg-[#0e0e0e] light:border-black/10 light:bg-white",
          morphOpen ? "h-[420px] w-[280px] p-6" : "h-[52px] w-[190px] px-5",
          className,
        )}
      >
        {morphOpen ? (
          <motion.div layout="position" className="flex h-full flex-col">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-white light:text-black">{items[0]?.label ?? "Menu"}</span>
              <button
                onClick={() => setMorphOpen(false)}
                aria-label="Close menu"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 hover:text-white light:text-black/60 light:hover:text-black"
              >
                ✕
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-3">
              {items.map((item) => (
                <a key={item.id} href={item.href} className="text-xl font-light text-white light:text-[#15140f]">
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="my-5 h-px bg-white/10 light:bg-black/10" />
            <p className="text-[11px] uppercase tracking-wide text-white/40 light:text-black/40">Next drop in</p>
            <p className="mt-1 font-mono text-lg text-white light:text-black">00:{String(seconds).padStart(2, "0")}</p>
            <p className="mt-auto text-[11px] text-white/30 light:text-black/35">Made with care, somewhere quiet.</p>
          </motion.div>
        ) : (
          <motion.button
            layout="position"
            onClick={() => setMorphOpen(true)}
            className="flex h-full w-full items-center justify-center gap-2 text-sm font-medium text-white light:text-black"
          >
            {items[0]?.label ?? "Menu"} ☰
          </motion.button>
        )}
      </motion.div>
    );
  }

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
