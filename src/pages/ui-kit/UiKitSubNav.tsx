import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/cn";

export const UI_KIT_CATEGORIES = [
  { slug: "buttons", label: "Buttons" },
  { slug: "forms", label: "Forms" },
  { slug: "date-time", label: "Date & Time" },
  { slug: "navigation", label: "Navigation" },
  { slug: "overlays", label: "Overlays" },
  { slug: "collections", label: "Collections" },
  { slug: "controls", label: "Controls" },
  { slug: "feedback", label: "Feedback" },
  { slug: "layout", label: "Layout" },
  { slug: "media", label: "Media" },
  { slug: "pickers", label: "Pickers" },
  { slug: "typography", label: "Typography" },
  { slug: "data-display", label: "Data Display" },
  { slug: "colors", label: "Colors" },
  { slug: "utilities", label: "Utilities" },
] as const;

/** Tab strip shown on every /ui-kit/* page, one entry per HeroUI-free-tier category absorbed into the kit. */
export function UiKitSubNav() {
  const { pathname } = useLocation();
  return (
    <nav className="flex flex-wrap items-center gap-2 border-b border-[var(--color-line)] pb-4">
      {UI_KIT_CATEGORIES.map((c) => {
        const to = `/ui-kit/${c.slug}`;
        const active = pathname === to;
        return (
          <Link
            key={c.slug}
            to={to}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active ? "bg-[var(--color-amber)] text-black" : "text-white/60 hover:text-white light:text-black/55 light:hover:text-black"
            )}
          >
            {c.label}
          </Link>
        );
      })}
    </nav>
  );
}
