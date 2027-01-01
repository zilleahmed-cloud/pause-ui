import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/cn";

const categories = [
  { label: "Cards", to: "/library/cards" },
  { label: "Navigation", to: "/library/navigation" },
  { label: "Buttons", to: "/library/buttons" },
  { label: "Primitives", to: "/library/primitives" },
  { label: "Sections", to: "/library/sections" },
  { label: "Grids", to: "/library/grids" },
];

/** Tab strip shown on every /library/* page, one entry per absorbed component category. */
export function LibrarySubNav() {
  const { pathname } = useLocation();

  return (
    <nav className="flex flex-wrap items-center gap-2 border-b border-[var(--color-line)] pb-4">
      {categories.map((c) => {
        const active = pathname === c.to;
        return (
          <Link
            key={c.to}
            to={c.to}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-[var(--color-amber)] text-black"
                : "text-white/60 hover:text-white light:text-black/55 light:hover:text-black"
            )}
          >
            {c.label}
          </Link>
        );
      })}
    </nav>
  );
}
