import { Link } from "react-router-dom";
import { ThemeProvider } from "../../components/theme/ThemeProvider";
import { Navbar } from "../../components/layout/Navbar/Navbar";

const categories = [
  { label: "Cards", to: "/library/cards", description: "Every data-bound card in the kit — the display units and boxes." },
  { label: "Navigation", to: "/library/navigation", description: "Navbars, pill nav, mega menus — every wayfinding pattern." },
  { label: "Buttons", to: "/library/buttons", description: "Every button and hover-state treatment." },
  { label: "Primitives", to: "/library/primitives", description: "Interactive pieces that aren't cards and aren't navigation." },
  { label: "Sections", to: "/library/sections", description: "Full-bleed, scroll-pinned carousels and page-spanning mechanics." },
  { label: "Grids", to: "/library/grids", description: "Named column-count layouts with their own responsive side-margin rules." },
];

export function LibraryIndex() {
  return (
    <ThemeProvider>
      <Navbar />
      <div className="w-full py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="text-left">
            <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">Component Library</h1>
            <p className="mt-2 max-w-2xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">
              Everything absorbed into the kit so far, organized by category.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {categories.map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="flex flex-col gap-2 rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-left transition-colors hover:border-[var(--color-amber)]"
              >
                <h2 className="text-xl font-light text-white light:text-black">{c.label}</h2>
                <p className="text-sm text-white/55 light:text-black/55">{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
