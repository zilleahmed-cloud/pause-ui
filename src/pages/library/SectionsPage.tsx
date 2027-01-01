import { ThemeProvider } from "../../components/theme/ThemeProvider";
import { Navbar } from "../../components/layout/Navbar/Navbar";
import { ScrollOrbitGallery } from "../../components/sections/ScrollOrbitGallery/ScrollOrbitGallery";
import { StickyCardStack } from "../../components/sections/StickyCardStack/StickyCardStack";
import { Hero2 } from "../../components/sections/Hero2/Hero2";
import { Hero3 } from "../../components/sections/Hero3/Hero3";
import { SpecSection } from "../../components/sections/SpecSection/SpecSection";
import { PricingSection2 } from "../../components/sections/PricingSection2/PricingSection2";
import { CTAFooterBand } from "../../components/sections/CTAFooterBand/CTAFooterBand";
import { LibrarySubNav } from "./LibrarySubNav";
import { SectionHeading } from "./shared";

const specRows = [
  { label: "Fill", value: "100% recycled down-alternative" },
  { label: "Shell", value: "Ripstop nylon, DWR-treated" },
  { label: "Weight", value: "380g" },
  { label: "Care", value: "Machine washable, cold" },
];

const pricingTiers2 = [
  { tier: "Starter", price: "$0", features: ["1 workspace", "Community support", "Basic exports"], tone: "amber" as const },
  { tier: "Studio", price: "$24", badge: "MOST POPULAR", featured: true, features: ["Unlimited workspaces", "Priority support", "Custom exports", "Team roles"], tone: "coral" as const },
  { tier: "Scale", price: "$64", features: ["Everything in Studio", "SSO", "Dedicated onboarding"], tone: "violet" as const },
];

const aboutStats = [
  { label: "Founded", value: "2007" },
  { label: "Team members", value: "48" },
  { label: "Cities", value: "3" },
];

export function SectionsPage() {
  return (
    <ThemeProvider>
      <Navbar />
      <div className="w-full py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          <LibrarySubNav />
          <div className="mt-10">
            <SectionHeading
              title="Sections"
              description="Full-bleed, scroll-pinned sections — carousels and other page-spanning mechanics, not cards, built to span the whole page."
            />
          </div>
        </div>
        <div className="mt-10">
          <ScrollOrbitGallery />
          <StickyCardStack />
          <Hero2 />
          <Hero3 stats={aboutStats} />
          <SpecSection specs={specRows} tone="coral" />
          <PricingSection2 tiers={pricingTiers2} />
          <CTAFooterBand
            title="Ready when you are"
            description="Join the teams already building on this foundation."
            wordmark="PAUSE"
            tone="violet"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
