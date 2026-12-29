import { ThemeProvider } from "../components/theme/ThemeProvider";
import { Navbar } from "../components/layout/Navbar/Navbar";
import { Sparkline1C1 } from "../components/cards/live/Sparkline1C1";
import { Gauge1C1 } from "../components/cards/live/Gauge1C1";
import { Feed1C1 } from "../components/cards/live/Feed1C1";
import { RankedList1C1 } from "../components/cards/live/RankedList1C1";
import { Heatmap1C1 } from "../components/cards/live/Heatmap1C1";
import { Queue1C1 } from "../components/cards/live/Queue1C1";
import { NetworkGraph1C2 } from "../components/cards/live/NetworkGraph1C2";
import { Timeline1C1 } from "../components/cards/live/Timeline1C1";
import { Gauge2C3 } from "../components/cards/live/Gauge2C3";
import { ScrollOrbitGallery } from "../components/sections/ScrollOrbitGallery/ScrollOrbitGallery";
import { StickyCardStack } from "../components/sections/StickyCardStack/StickyCardStack";
import { Directory1C1 } from "../components/cards/Directory1C1/Directory1C1";
import { Deck1C1 } from "../components/primitives/Deck1C1/Deck1C1";
import { Cycle1C1 } from "../components/primitives/Cycle1C1/Cycle1C1";
import { MegaMenuNav } from "../components/primitives/MegaMenuNav/MegaMenuNav";
import { PillNav } from "../components/primitives/PillNav/PillNav";
import { LiquidGlassMenu } from "../components/primitives/LiquidGlassMenu/LiquidGlassMenu";
import { ThemeSwitcher } from "../components/primitives/ThemeSwitcher/ThemeSwitcher";
import { ArrowFillButton, DotButton, UnderlineButton, GlassBackButton } from "../components/primitives/HoverButtons/HoverButtons";
import { Contact1C1 } from "../components/primitives/Contact1C1/Contact1C1";
import { ShaderButton } from "../components/primitives/ShaderButton/ShaderButton";
import { Tiles1C1 } from "../components/primitives/Tiles1C1/Tiles1C1";
import { Accordion2C1 } from "../components/primitives/Accordion2C1/Accordion2C1";
import { Badge1C1 } from "../components/primitives/Badge1C1/Badge1C1";
import { BarChart2C1 } from "../components/cards/dashboard/BarChart2C1";
import { BarChart3C1 } from "../components/cards/dashboard/BarChart3C1";
import { LineChart1C1 } from "../components/cards/dashboard/LineChart1C1";
import { Donut2C1 } from "../components/cards/dashboard/Donut2C1";
import {
  BarChart1C1,
  Receipt1C1,
  Donut1C2,
} from "../components/cards/dashboard";
import type { FeedEntry } from "../components/cards/live/Feed1C1";

const officeLocations = [
  { id: "ny", name: "New York", country: "USA", address: "88 Spring Street, New York", phone: "+1 212 555 0148", email: "ny@brandmark.co", hours: "Mon–Fri, 9–6", tone: "amber" as const },
  { id: "ldn", name: "London", country: "UK", address: "14 Carnaby Street, London", phone: "+44 20 7946 0958", email: "ldn@brandmark.co", hours: "Mon–Fri, 9–5:30", tone: "coral" as const },
  { id: "tok", name: "Tokyo", country: "Japan", address: "3-1 Marunouchi, Chiyoda", email: "tok@brandmark.co", hours: "Mon–Fri, 9–6", tone: "violet" as const },
];

const deckItems = [
  { id: "1", label: "Panel 01", tone: "amber" as const },
  { id: "2", label: "Panel 02", tone: "coral" as const },
  { id: "3", label: "Panel 03", tone: "violet" as const },
  { id: "4", label: "Panel 04", tone: "neutral" as const },
];

const cycleSteps = Array.from({ length: 8 }, (_, i) => ({
  id: `step-${i}`,
  title: `Stage ${i + 1}`,
  description: "A short description of what happens at this stage.",
  color: ["var(--color-amber)", "var(--color-coral)", "var(--color-violet)"][i % 3],
}));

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

const expandCards = [
  { id: "a", title: "For Teams", description: "Coordinate work across a growing team.", ctaLabel: "Explore", tone: "amber" as const },
  { id: "b", title: "For Founders", description: "Move fast without losing track of detail.", ctaLabel: "Explore", tone: "coral" as const },
  { id: "c", title: "For Agencies", description: "Run multiple client engagements at once.", ctaLabel: "Explore", tone: "violet" as const },
];

const reviewList = [
  { name: "Priya Shah", rating: 5, quote: "Rolled this out to the whole team in an afternoon." },
  { name: "Jordan Lee", rating: 4, quote: "Exactly the kind of consistency we were missing." },
  { name: "Mia Chen", rating: 5, quote: "Our new hires ramp up noticeably faster now." },
];

const chartPoints = [
  { label: "Q1", value: 0.4, color: "var(--color-amber)" },
  { label: "Q2", value: 0.75, color: "var(--color-coral)" },
  { label: "Q3", value: 0.55, color: "var(--color-violet)" },
  { label: "Q4", value: 0.9, color: "var(--color-amber)" },
];

function Card({ name, description, children, className }: { name: string; description: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-4 rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] p-6 ${className ?? ""}`}>
      <div className="text-left">
        <p className="font-mono text-xs text-[var(--color-amber)]">{`<${name} />`}</p>
        <p className="mt-1 text-sm text-white/50 light:text-black/50">{description}</p>
      </div>
      <div className="flex flex-1 items-center justify-center py-4">{children}</div>
    </div>
  );
}

function NavSample({ name, description, children }: { name: string; description: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 text-left">
      <div>
        <p className="font-mono text-xs text-[var(--color-amber)]">{`<${name} />`}</p>
        <p className="mt-1 text-sm text-white/50 light:text-black/50">{description}</p>
      </div>
      {children}
    </div>
  );
}

function SectionHeading({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mt-28 border-t border-[var(--color-line)] pt-10 text-left first:mt-0 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-light text-white light:text-black">{title}</h2>
      {description && <p className="mt-2 max-w-2xl text-sm text-white/50 light:text-black/50">{description}</p>}
    </div>
  );
}

const revenueSeries = [38500, 39200, 37800, 40100, 41500, 40800, 42300, 43100, 41900, 44200, 45000, 43800, 44600, 46200];
const activeUsersSeries = [7800, 7950, 8100, 7900, 8300, 8450, 8200, 8600, 8750, 8500, 8900, 9100, 8950, 9200];
const investmentSeries = [12000, 12400, 12100, 12800, 13200, 13500, 13100, 13800, 14200, 14000, 14600, 15000];

const spendCategories = [
  { label: "Housing", value: 1, amount: "$1,840" },
  { label: "Food & Dining", value: 0.68, amount: "$1,260" },
  { label: "Transport", value: 0.42, amount: "$780" },
  { label: "Subscriptions", value: 0.19, amount: "$356" },
];

const spendHeatmap = [
  [0.2, 0.6, 0.3, 0.8, 0.4, 0.9, 0.1],
  [0.5, 0.3, 0.7, 0.2, 0.6, 1, 0.2],
  [0.1, 0.4, 0.2, 0.5, 0.3, 0.7, 0.05],
  [0.6, 0.8, 0.4, 0.6, 0.9, 0.5, 0.3],
];

const approvalQueue: { title: string; subtitle: string; status: "pending" | "approved" | "flagged" }[] = [
  { title: "Wire to Horizon Supply Co.", subtitle: "$12,400 · International", status: "pending" },
  { title: "New vendor card — Priya Shah", subtitle: "$500 limit", status: "approved" },
  { title: "Duplicate charge, POS #4471", subtitle: "$89.00 · Flagged by rules engine", status: "flagged" },
];

const networkNodes = [
  { id: "core", label: "Core", x: 0.5, y: 0.5 },
  { id: "auth", label: "Auth", x: 0.15, y: 0.2 },
  { id: "cache", label: "Cache", x: 0.85, y: 0.2 },
  { id: "queue", label: "Queue", x: 0.15, y: 0.85 },
  { id: "search", label: "Search", x: 0.85, y: 0.85 },
];

const networkEdges = [
  { from: "core", to: "auth" },
  { from: "core", to: "cache" },
  { from: "core", to: "queue" },
  { from: "core", to: "search" },
];

const disputeTimeline = [
  { label: "Reported", time: "Day 0", done: true },
  { label: "Evidence Submitted", time: "Day 1", done: true },
  { label: "Under Review", time: "Day 3", done: true },
  { label: "Resolved", time: "Pending", done: false },
];

const riskDrivers = [
  { label: "Card testing, checkout", delta: "+9", value: 1 },
  { label: "Probes on refund endpoint", delta: "+5", value: 0.6 },
  { label: "VPN password spraying", delta: "+3", value: 0.35 },
];

const balanceSeries = [620, 740, 690, 810, 770, 850];

const donutSegments = [
  { label: "47%", value: 47, color: "#e76624" },
  { label: "13%", value: 13, color: "#9887ef" },
  { label: "40%", value: 40, color: "rgba(255,255,255,0.15)" },
];

const feedEntries: FeedEntry[] = [
  { id: "seed-alex", primary: "From Alex Manda", secondary: "Today, 10:36", amount: "-$50", positive: false },
  { id: "seed-laura", primary: "To Laura Santos", secondary: "Today, 09:12", amount: "+$120", positive: true },
  { id: "seed-sam", primary: "From Sam Okafor", secondary: "Yesterday, 17:48", amount: "+$275", positive: true },
];

export function LiveDataLibrary() {
  return (
    <ThemeProvider>
      <Navbar />
      <div className="w-full py-16">
      <div className="mx-auto max-w-[1280px] px-6">
      <div className="text-left">
        <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">Component Library</h1>
        <p className="mt-2 max-w-2xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">
          Every card, navigation pattern, button and primitive in the kit, shown with placeholder data.
          Cards are static previews here — wiring one to a live source is a one-line change inside the
          card itself.
        </p>
      </div>

      <SectionHeading
        title="Cards"
        description="Every data-bound card in the kit, named Function + Variant + Connector count. All shown static."
      />
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <Card name="Sparkline1C1" description="Label + number + delta + sparkline. The most common stat pattern.">
          <Sparkline1C1 label="Monthly Revenue" series={revenueSeries} width={240} delay={0} live={false} />
        </Card>

        <Card name="Sparkline1C1" description="Same card, different tone and series — pure configuration, not a new component.">
          <Sparkline1C1 label="Active Users" series={activeUsersSeries} tone="coral" width={240} delay={0.08} format={(n) => n.toLocaleString(undefined, { maximumFractionDigits: 0 })} live={false} />
        </Card>

        <Card name="Sparkline1C1" description="Same card again, configured as a growth readout.">
          <Sparkline1C1 label="Investment Growth" series={investmentSeries} format={(n) => `$${(n / 1000).toFixed(0)}K`} width={240} delay={0.16} live={false} />
        </Card>

        <Card name="Gauge1C1" description="Semi-circle arc gauge for a bounded 0–1 metric, e.g. utilization or budget used.">
          <Gauge1C1 label="Credit Utilization" value={0.65} valueLabel="of limit" delay={0.24} />
        </Card>

        <Card name="Gauge1C1" description="Same gauge, different color token and value — a savings-goal reading.">
          <Gauge1C1 label="Savings Goal" value={0.41} valueLabel="reached" color="var(--color-coral)" delay={0.32} />
        </Card>

        <Card name="Gauge2C3" description="Speedometer dial + verdict + ranked driver bars — one dial, one headline, what's pushing it." className="md:col-span-2">
          <Gauge2C3
            eyebrow="Risk Level"
            label="Composite Risk, Now"
            seed={0.7}
            status="High"
            statusTone="amber"
            drivers={riskDrivers}
            delay={0.4}
          />
        </Card>

        <Card name="RankedList1C1" description="Ranked horizontal bars — biggest contributors at a glance.">
          <RankedList1C1 label="Top Spending Categories" items={spendCategories} delay={0.48} />
        </Card>

        <Card name="Heatmap1C1" description="Intensity grid over time — activity density, usage patterns.">
          <Heatmap1C1 label="Activity Intensity" caption="Last 4 weeks" values={spendHeatmap} rowLabels={["W1", "W2", "W3", "W4"]} delay={0.56} />
        </Card>

        <Card name="Queue1C1" description="Ranked items that need a decision, each tagged with a status chip.">
          <Queue1C1 label="Approval Queue" items={approvalQueue} delay={0.64} live={false} />
        </Card>

        <Card name="NetworkGraph1C2" description="Connected nodes with activity traveling the edges — linked accounts, active integrations, a service map.">
          <NetworkGraph1C2 label="Connected Services" nodes={networkNodes} edges={networkEdges} delay={0.72} live={false} />
        </Card>

        <Card name="Timeline1C1" description="Wide milestone track — stage to stage (report to resolution, order to delivery)." className="md:col-span-3">
          <Timeline1C1 label="Dispute Resolution Timeline" milestones={disputeTimeline} delay={0.8} live={false} />
        </Card>

        <Card name="Donut1C2" description="Stacked-ring donut, three independently animated segments.">
          <Donut1C2 delay={0.88} live={false} segments={donutSegments} balance={91_762} />
        </Card>

        <Card name="Donut2C1" description="Same donut shape, single dataset — this kit's generic chart dataset.">
          <Donut2C1 points={chartPoints} label="Donut" />
        </Card>

        <Card name="BarChart1C1" description="Bars + a headline number.">
          <BarChart1C1 delay={0.96} live={false} series={balanceSeries} />
        </Card>

        <Card name="BarChart2C1" description="Bars that rise into place on scroll-into-view.">
          <BarChart2C1 />
        </Card>

        <Card name="BarChart3C1" description="Same generic dataset as the two charts above, bar mode.">
          <BarChart3C1 points={chartPoints} label="Bar" />
        </Card>

        <Card name="LineChart1C1" description="Same generic dataset, line mode.">
          <LineChart1C1 points={chartPoints} label="Line" />
        </Card>

        <Card name="Receipt1C1" description="A single settled payment — static by design, with an entrance pulse.">
          <Receipt1C1 delay={1.04} />
        </Card>

        <Card name="Feed1C1" description="A streaming list of entries — pass a fixed list, or a generator to drive it live." className="md:col-span-2">
          <Feed1C1 title="Recent Transactions" entries={feedEntries} maxItems={3} delay={1.12} live={false} />
        </Card>

        <Card name="Directory1C1" description="Tabbed location switcher with a cross-fading detail panel.">
          <Directory1C1 locations={officeLocations} />
        </Card>
      </div>

      <SectionHeading
        title="Navigation"
        description="Every navbar pattern in the kit, full width — these are meant to span the page, not sit in a grid cell."
      />
      <div className="mt-6 flex flex-col gap-12">
        <NavSample name="PillNav (sliding)" description="Sliding pill, text inverts via mix-blend-mode.">
          <PillNav items={pillNavItems} variant="sliding" defaultActiveId="work" />
        </NavSample>
        <NavSample name="PillNav (gooey)" description="CSS blur-halo approximation of a gooey navbar.">
          <PillNav items={pillNavItems} variant="gooey" defaultActiveId="studio" />
        </NavSample>
        <NavSample name="PillNav (island)" description="Scroll down to collapse it, scroll up to expand.">
          <PillNav items={pillNavItems} variant="island" defaultActiveId="index" />
        </NavSample>
        <NavSample name="LiquidGlassMenu" description="Frosted dropdown, sliding row highlight.">
          <LiquidGlassMenu items={glassMenuItems} />
        </NavSample>
        <NavSample name="MegaMenuNav" description="Multi-column dropdown navbar with simple links alongside.">
          <MegaMenuNav columns={megaColumns} simpleLinks={[{ label: "Pricing" }, { label: "Login" }]} />
        </NavSample>
      </div>

      <SectionHeading title="Buttons" />
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Card name="ArrowFillButton" description="Arrow slides in on hover.">
          <ArrowFillButton>Get started</ArrowFillButton>
        </Card>
        <Card name="DotButton" description="A dot marks the hover state.">
          <DotButton>Learn more</DotButton>
        </Card>
        <Card name="UnderlineButton" description="Underline draws in on hover.">
          <UnderlineButton>View case study</UnderlineButton>
        </Card>
        <Card name="GlassBackButton" description="Frosted-glass back control.">
          <GlassBackButton />
        </Card>
        <Card name="ShaderButton" description="CSS gradient-band approximation of a live GPU shader.">
          <ShaderButton>Launch</ShaderButton>
        </Card>
        <Card name="Contact1C1" description="Morphs into a contact card on click.">
          <Contact1C1 name="Priya Shah" role="Studio Lead" email="priya@brandmark.co" ctaLabel="Hire me" />
        </Card>
      </div>

      <SectionHeading title="Display" description="Interactive primitives that aren't cards and aren't navigation." />
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <Card name="ThemeSwitcher" description="Light/dark toggle, three control styles.">
          <div className="flex flex-col items-center gap-4">
            <ThemeSwitcher variant="segmented" />
            <div className="flex items-center gap-4">
              <ThemeSwitcher variant="switch" />
              <ThemeSwitcher variant="button" />
            </div>
          </div>
        </Card>

        <Card name="Deck1C1 — closed" description="Click to open the stack.">
          <Deck1C1 items={deckItems} variant="cover" coverLabel="Preview" />
        </Card>

        <Card name="Deck1C1 — open" description="The same component, already fanned open — hover to fan it live.">
          <Deck1C1 items={deckItems} variant="deck" />
        </Card>

        <Card name="Cycle1C1" description="Steps placed evenly around a circle — hover a step to see its detail." className="md:col-span-2">
          <Cycle1C1 steps={cycleSteps} size={280} />
        </Card>

        <Card name="Badge1C1" description="Status dot, three motion styles.">
          <div className="flex items-center gap-6">
            <Badge1C1 status="good" motion="pulse" />
            <Badge1C1 status="warning" motion="shake" />
            <Badge1C1 status="critical" motion="glow" />
          </div>
        </Card>

        <Card name="Accordion2C1" description="One-open-at-a-time disclosure list." className="md:col-span-2">
          <Accordion2C1 reviews={reviewList} className="w-full" />
        </Card>

        <Card name="Tiles1C1" description="Click a tile to grow it, others narrow." className="md:col-span-3">
          <Tiles1C1 items={expandCards} />
        </Card>
      </div>

      </div>

      <div className="mx-auto max-w-[1280px] px-6">
        <SectionHeading title="Page showcases" description="Full-bleed, scroll-pinned sections — not cards, built to span the whole page." />
      </div>
      <div className="mt-10">
        <ScrollOrbitGallery />
        <StickyCardStack />
      </div>
      </div>
    </ThemeProvider>
  );
}
