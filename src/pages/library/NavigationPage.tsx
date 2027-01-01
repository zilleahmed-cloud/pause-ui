import { MegaMenuNav } from "../../components/primitives/MegaMenuNav/MegaMenuNav";
import { PillNav } from "../../components/primitives/PillNav/PillNav";
import { LiquidGlassMenu } from "../../components/primitives/LiquidGlassMenu/LiquidGlassMenu";
import { PageTransition1C1 } from "../../components/track/PageTransition1C1/PageTransition1C1";
import { NavSample, SectionHeading, LibraryPageShell } from "./shared";

const megaColumns = [
  { heading: "Product", links: [{ label: "Overview" }, { label: "Pricing" }, { label: "Changelog" }] },
  { heading: "Studio", links: [{ label: "Work" }, { label: "Process" }, { label: "Team" }] },
  { heading: "Resources", links: [{ label: "Guides" }, { label: "Blog" }, { label: "Support" }] },
];

const pillNavItems = [
  { id: "index", label: "Index" },
  { id: "work", label: "Work" },
  { id: "studio", label: "Studio" },
  { id: "contact", label: "Contact" },
];

const glassMenuItems = [
  { id: "guides", label: "Guides" },
  { id: "api", label: "API Reference" },
  { id: "changelog", label: "Changelog" },
  { id: "support", label: "Support" },
];

const morphNavItems = [
  { id: "studio", label: "Studio" },
  { id: "work", label: "Work" },
  { id: "journal", label: "Journal" },
  { id: "contact", label: "Contact" },
];

const transitionPages = [
  {
    id: "overview",
    label: "Overview",
    content: (
      <p className="text-left text-sm text-white/60 light:text-black/55">
        This panel's content is what swaps when you click a page link above — instantly, no reload.
      </p>
    ),
  },
  {
    id: "work",
    label: "Work",
    content: (
      <p className="text-left text-sm text-white/60 light:text-black/55">
        Different content, same chrome. Open "Menu" on the right, then switch pages — it stays open.
      </p>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    content: (
      <p className="text-left text-sm text-white/60 light:text-black/55">
        That's the whole mechanic: the chrome never unmounts, only the content area below it does.
      </p>
    ),
  },
];

export function NavigationPage() {
  return (
    <LibraryPageShell>
      <SectionHeading
        title="Navigation"
        description="Every navbar pattern in the kit, full width — these are meant to span the page, not sit in a grid cell."
      />
      <div className="mt-10 flex flex-col gap-12">
        <NavSample name="PillNav (sliding)" description="Sliding pill, text inverts via mix-blend-mode.">
          <PillNav items={pillNavItems} variant="sliding" defaultActiveId="work" />
        </NavSample>
        <NavSample name="PillNav (gooey)" description="CSS blur-halo approximation of a gooey navbar.">
          <PillNav items={pillNavItems} variant="gooey" defaultActiveId="studio" />
        </NavSample>
        <NavSample name="PillNav (island)" description="Scroll down to collapse it, scroll up to expand.">
          <PillNav items={pillNavItems} variant="island" defaultActiveId="index" />
        </NavSample>
        <NavSample name="PillNav (morph)" description="Click to grow the pill in place into a panel — same center, same top edge, throughout.">
          <PillNav items={morphNavItems} variant="morph" />
        </NavSample>
        <NavSample name="LiquidGlassMenu" description="Frosted dropdown, sliding row highlight.">
          <LiquidGlassMenu items={glassMenuItems} />
        </NavSample>
        <NavSample name="MegaMenuNav" description="Multi-column dropdown navbar with simple links alongside.">
          <MegaMenuNav columns={megaColumns} simpleLinks={[{ label: "Pricing" }, { label: "Login" }]} />
        </NavSample>
      </div>

      <div className="mt-16">
        <SectionHeading
          title="Track components"
          description="A separate category from navigation: how motion happens when moving from one page to another. This is the first one built."
        />
        <div className="mt-6">
          <NavSample name="PageTransition1C1" description="Client-side content swap, no reload — proven by opening Menu, then switching pages while it stays open.">
            <PageTransition1C1 pages={transitionPages} />
          </NavSample>
        </div>
      </div>
    </LibraryPageShell>
  );
}
