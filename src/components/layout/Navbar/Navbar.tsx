import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "../../theme/ThemeToggle";
import { cn } from "../../../lib/cn";

export interface NavLink {
  label: string;
  href: string;
}

export interface PageLink {
  label: string;
  to: string;
}

export interface NavbarProps {
  className?: string;
}

const pageLinks: PageLink[] = [
  { label: "Library", to: "/library" },
  { label: "Buttons", to: "/buttons" },
  { label: "Forms", to: "/forms" },
  { label: "Date & Time", to: "/date-time" },
  { label: "Navigation", to: "/navigation" },
  { label: "Overlays", to: "/overlays" },
  { label: "Collections", to: "/collections" },
  { label: "Controls", to: "/controls" },
  { label: "Feedback", to: "/feedback" },
  { label: "Layout", to: "/layout" },
  { label: "Media", to: "/media" },
  { label: "Pickers", to: "/pickers" },
  { label: "Data Display", to: "/data-display" },
  { label: "Utilities", to: "/utilities" },
  { label: "Colors", to: "/colors" },
  { label: "Typography", to: "/typography" },
  { label: "History", to: "/history" },
];

const linkClass =
  "text-xs font-medium text-white/70 transition-colors hover:text-white light:text-black/60 light:hover:text-black";
const activeLinkClass = "text-xs font-medium text-white light:text-[#15140f]";

/** Sticky top navigation, shared across every page: page-to-page links, theme toggle, and a slide-down mobile menu. */
export function Navbar({ className }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className={cn("relative z-30", className)}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-8 py-6">
        <div className="hidden items-center gap-6 lg:flex">
          <nav className="flex max-w-[820px] flex-wrap items-center gap-x-5 gap-y-2.5">
            {pageLinks.map((l) => (
              <Link key={l.to} to={l.to} className={pathname.startsWith(l.to) ? activeLinkClass : linkClass}>
                {l.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] text-white light:text-black"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute left-0 right-0 top-full overflow-hidden bg-[var(--color-surface)] lg:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {pageLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/5 light:text-black/70 light:hover:bg-black/5"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
