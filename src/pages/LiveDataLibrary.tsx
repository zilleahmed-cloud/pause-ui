import { ThemeProvider } from "../components/theme/ThemeProvider";
import { Navbar } from "../components/layout/Navbar/Navbar";
import { useLiveSeries, useLiveValue } from "../lib/useLiveValue";
import { Sparkline1C1 } from "../components/cards/live/Sparkline1C1";
import { Gauge1C1 } from "../components/cards/live/Gauge1C1";
import { Feed1C1, type FeedEntry } from "../components/cards/live/Feed1C1";
import { LiveDonut } from "../components/cards/live/LiveDonut";
import { LiveBadge } from "../components/cards/live/LiveBadge";
import { AnimatedNumber } from "../components/cards/live/AnimatedNumber";
import { RankedList1C1 } from "../components/cards/live/RankedList1C1";
import { Heatmap1C1 } from "../components/cards/live/Heatmap1C1";
import { Queue1C1 } from "../components/cards/live/Queue1C1";
import { NetworkGraph1C2 } from "../components/cards/live/NetworkGraph1C2";
import { Timeline1C1 } from "../components/cards/live/Timeline1C1";
import { Gauge2C3 } from "../components/cards/live/Gauge2C3";
import { GlassCard } from "../components/cards/GlassCard/GlassCard";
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
import { generateTransactionEntry, seedTransactions, investmentSeedAmount, investmentSeriesOptions } from "../lib/demoPresets";

const officeLocations = [
  { id: "ny", name: "New York", country: "USA", address: "88 Spring Street, New York", phone: "+1 212 555 0148", email: "ny@brandmark.co", hours: "Mon–Fri, 9–6", tone: "amber" as const },
  { id: "ldn", name: "London", country: "UK", address: "14 Carnaby Street, London", phone: "+44 20 7946 0958", email: "ldn@brandmark.co", hours: "Mon–Fri, 9–5:30", tone: "coral" as const },
  { id: "tok", name: "Tokyo", country: "Japan", address: "3-1 Marunouchi, Chiyoda", email: "tok@brandmark.co", hours: "Mon–Fri, 9–6", tone: "violet" as const },
];

const fanItems = [
  { id: "1", label: "Interior 01", tone: "amber" as const },
  { id: "2", label: "Interior 02", tone: "coral" as const },
  { id: "3", label: "Interior 03", tone: "violet" as const },
  { id: "4", label: "Interior 04", tone: "neutral" as const },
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

const alertNames = ["Priya Shah", "Sam Okafor", "Jordan Lee", "Mia Chen"];

function generateAlert(): FeedEntry {
  const name = alertNames[Math.floor(Math.random() * alertNames.length)];
  const positive = Math.random() > 0.4;
  return {
    id: `alert-${Date.now()}-${Math.random()}`,
    primary: positive ? "Payment received" : "Card charge flagged",
    secondary: name,
    amount: `${positive ? "+" : "-"}$${Math.round(10 + Math.random() * 300)}`,
    positive,
  };
}


export function LiveDataLibrary() {
  const revenue = useLiveSeries(42_000, { length: 14, min: 30_000, max: 55_000, volatility: 1500 });
  const activeUsers = useLiveSeries(8_400, { length: 14, min: 6_000, max: 11_000, volatility: 400, intervalMs: 1800 });
  const utilization = useLiveValue(0.62, { min: 0.1, max: 0.95, volatility: 0.03 });
  const savingsGoal = useLiveValue(0.41, { min: 0.1, max: 0.98, volatility: 0.015, intervalMs: 2600 });
  const investment = useLiveSeries(investmentSeedAmount, investmentSeriesOptions);

  return (
    <ThemeProvider>
      <Navbar brand="Brandmark" />
      <div className="w-full py-16">
      <div className="mx-auto max-w-[1280px] px-6">
      <div className="text-left">
        <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">Live Data Card Library</h1>
        <p className="mt-2 max-w-xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">
          Every animated "data representation" from the fintech component kit, in one place — each
          one wired to simulated live data via <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm light:bg-black/10">useLiveValue</code> /{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm light:bg-black/10">useLiveSeries</code>. Swap the hook for a real
          subscription and the visuals keep working unchanged.
        </p>
      </div>

      <h2 className="mt-16 text-left text-xl font-light text-white light:text-black">Primitives</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <Card name="Sparkline1C1" description="Label + live number + delta + sparkline. The most common fintech stat pattern.">
          <Sparkline1C1 label="Monthly Revenue" series={revenue} width={240} delay={0} />
        </Card>

        <Card name="Sparkline1C1" description="Same card, different tone and series — pure configuration, not a new component.">
          <Sparkline1C1 label="Active Users" series={activeUsers} tone="coral" width={240} delay={0.08} format={(n) => n.toLocaleString(undefined, { maximumFractionDigits: 0 })} />
        </Card>

        <Card name="Gauge1C1" description="Semi-circle arc gauge for a bounded 0–1 metric, e.g. utilization or budget used.">
          <Gauge1C1 label="Credit Utilization" value={utilization.value} valueLabel="of limit" delay={0.16} />
        </Card>

        <Card name="Gauge1C1" description="Same gauge, different color token and value — a savings-goal reading.">
          <Gauge1C1 label="Savings Goal" value={savingsGoal.value} valueLabel="reached" color="var(--color-coral)" delay={0.24} />
        </Card>

        <Card name="LiveDonut" description="Stacked-circle donut; segments animate via stroke-dash, not a conic-gradient.">
          <GlassCard className="w-[220px]">
            <div className="flex items-center gap-4 p-5">
              <LiveDonut
                segments={[
                  { label: "Spend", value: 54, color: "#e76624" },
                  { label: "Save", value: 28, color: "#9887ef" },
                  { label: "Invest", value: 18, color: "rgba(255,255,255,0.15)" },
                ]}
              />
              <div className="text-left text-xs text-white/50 light:text-black/50">
                <p className="flex items-center gap-1.5"><span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: "#e76624" }} />Spend 54%</p>
                <p className="flex items-center gap-1.5"><span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: "#9887ef" }} />Save 28%</p>
                <p className="flex items-center gap-1.5"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-white/15 light:bg-black/15" />Invest 18%</p>
              </div>
            </div>
          </GlassCard>
        </Card>

        <Card name="AnimatedNumber + LiveBadge" description="The base signal: a spring-tweened number plus a pulsing status dot.">
          <GlassCard className="w-[220px]">
            <div className="p-5 text-center">
              <AnimatedNumber value={activeUsers[activeUsers.length - 1]} className="block text-[24px] font-extralight text-white light:text-black" />
              <LiveBadge className="mt-2 justify-center" />
            </div>
          </GlassCard>
        </Card>

        <Card name="RankedList1C1" description="Ranked horizontal bars — biggest contributors at a glance (top spending categories, top merchants).">
          <RankedList1C1 label="Top Spending Categories" items={spendCategories} delay={0.3} />
        </Card>

        <Card name="Heatmap1C1" description="Intensity grid over time — spend density, login frequency, usage patterns.">
          <Heatmap1C1 label="Spending Intensity" caption="Last 4 weeks" values={spendHeatmap} rowLabels={["W1", "W2", "W3", "W4"]} delay={0.36} />
        </Card>

        <Card name="Queue1C1" description="Ranked items that need a decision, each tagged with a status chip.">
          <Queue1C1 label="Approval Queue" items={approvalQueue} delay={0.42} />
        </Card>

        <Card name="NetworkGraph1C2" description="Connected nodes with activity traveling the edges — linked accounts, active integrations, a service map.">
          <NetworkGraph1C2 label="Connected Services" nodes={networkNodes} edges={networkEdges} delay={0.48} />
        </Card>

        <Card
          name="Gauge2C3"
          description="Speedometer dial + verdict + ranked driver bars — one dial, one headline, what's pushing it."
          className="md:col-span-2"
        >
          <Gauge2C3
            eyebrow="Risk Level"
            label="Composite Risk, Now"
            seed={0.7}
            status="High"
            statusTone="amber"
            drivers={riskDrivers}
            delay={0.54}
          />
        </Card>

        <Card
          name="Timeline1C1"
          description="Wide, single-row milestone track — stage to stage (report to resolution, order to delivery)."
          className="md:col-span-3"
        >
          <Timeline1C1 label="Dispute Resolution Timeline" milestones={disputeTimeline} delay={0.6} />
        </Card>
      </div>

      <h2 className="mt-16 text-left text-xl font-light text-white light:text-black">Composed dashboard cards</h2>
      <p className="mt-2 text-left text-sm text-white/50 light:text-black/50">
        The five cards used across the hero and CTA sections — each is one of the primitives above, skinned.
      </p>
      <div className="relative mt-6 flex flex-wrap items-start gap-8 py-6">
        <Card name="BarChart1C1" description="LiveBars + AnimatedNumber.">
          <BarChart1C1 delay={0} />
        </Card>
        <Card name="Sparkline1C1" description="Same card as the Primitives section above, configured as a growth readout.">
          <Sparkline1C1 label="Investment Growth" series={investment} format={(n) => `$${(n / 1000).toFixed(0)}K`} width={280} delay={0.08} />
        </Card>
        <Card name="Donut1C2" description="LiveDonut + AnimatedNumber, three independently live segments.">
          <Donut1C2 delay={0.16} />
        </Card>
        <Card name="Receipt1C1" description="A single settled payment — static by design, with an entrance pulse.">
          <Receipt1C1 delay={0.24} />
        </Card>
        <Card name="Feed1C1" description="Same card as the generic feed below, configured with a transaction preset: a new row streams in every ~3.4s.">
          <Feed1C1 title="Recent Transactions" initialEntries={seedTransactions} generateEntry={generateTransactionEntry} intervalMs={3400} maxItems={2} delay={0.32} />
        </Card>
      </div>

      <h2 className="mt-16 text-left text-xl font-light text-white light:text-black">Generic live feed</h2>
      <div className="mt-6">
        <Card name="Feed1C1" description="Fully generic — pass any entry generator. This one streams fraud/payment alerts.">
          <Feed1C1 title="Account Alerts" initialEntries={[generateAlert(), generateAlert()]} generateEntry={generateAlert} intervalMs={2600} maxItems={4} />
        </Card>
      </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6">
        <h2 className="mt-16 text-left text-xl font-light text-white light:text-black">Sections</h2>
        <p className="mt-2 text-left text-sm text-white/50 light:text-black/50">
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm light:bg-black/10">ScrollOrbitGallery</code>,{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm light:bg-black/10">StickyCardStack</code>,{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm light:bg-black/10">MegaMenuNav</code> — all scroll-pinned or full-bleed, keep scrolling through them.
        </p>
      </div>
      <ScrollOrbitGallery />
      <StickyCardStack />
      <MegaMenuNav columns={megaColumns} simpleLinks={[{ label: "Pricing" }, { label: "Login" }]} />

      <div className="mx-auto max-w-[1280px] px-6">
        <h2 className="mt-16 text-left text-xl font-light text-white light:text-black">Framer-inspired primitives</h2>
        <p className="mt-2 max-w-xl text-left text-sm text-white/50 light:text-black/50">
          Studied from Framer marketplace listings, then rebuilt from scratch per the project's own
          rule — see <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm light:bg-black/10">docs/component-architecture.md</code> for what each one was built from and any scope calls made along the way.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card name="Directory1C1" description="Office Location Card — tabbed location switcher with cross-fading detail panel.">
            <Directory1C1 locations={officeLocations} />
          </Card>

          <Card name="Deck1C1 (cover)" description="Milk Glass Folder — frosted front; click to fan the deck open.">
            <Deck1C1 items={fanItems} variant="cover" coverLabel="Interiors" />
          </Card>

          <Card name="Deck1C1 (deck)" description="Card Stacker — hover to fan the deck directly.">
            <Deck1C1 items={fanItems} variant="deck" />
          </Card>

          <Card name="BarChart2C1" description="Bar Graph — bars rise into place on scroll-into-view.">
            <BarChart2C1 />
          </Card>

          <Card name="BarChart3C1" description="Chart Visual, bar mode — split 2026-12-19 from the old three-way switchable card into its own named card (one dataset, three sibling cards).">
            <BarChart3C1 points={chartPoints} label="Bar" />
          </Card>

          <Card name="LineChart1C1" description="Chart Visual, line mode — same dataset, its own card now.">
            <LineChart1C1 points={chartPoints} label="Line" />
          </Card>

          <Card name="Donut2C1" description="Chart Visual, donut mode — same dataset, its own card now (reuses LiveDonut, same as Donut1C2 above but a different connector shape).">
            <Donut2C1 points={chartPoints} label="Donut" />
          </Card>

          <Card name="Cycle1C1" description="12 Cycle Diagram — steps placed evenly around a circle; hover to open a step." className="md:col-span-2">
            <Cycle1C1 steps={cycleSteps} size={280} />
          </Card>

          <Card name="ThemeSwitcher (segmented / switch / button)" description="Dark Mode Toggle — behavior-only rebuild (source was locked); sits on the kit's existing theme context.">
            <div className="flex flex-col items-center gap-4">
              <ThemeSwitcher variant="segmented" />
              <div className="flex items-center gap-4">
                <ThemeSwitcher variant="switch" />
                <ThemeSwitcher variant="button" />
              </div>
            </div>
          </Card>

          <Card name="PillNav (sliding)" description="Sliding Pill Navbars — shared-layout pill, text inverts via mix-blend-mode.">
            <PillNav items={pillNavItems} variant="sliding" defaultActiveId="work" />
          </Card>

          <Card name="PillNav (gooey)" description="Gooey Navbar — CSS blur-halo approximation of the original's true SVG fillet-path joins.">
            <PillNav items={pillNavItems} variant="gooey" defaultActiveId="studio" />
          </Card>

          <Card name="PillNav (island)" description="Dynamic Island Nav — scroll down to collapse it, scroll up to expand.">
            <PillNav items={pillNavItems} variant="island" defaultActiveId="index" />
          </Card>

          <Card name="LiquidGlassMenu" description="Liquid Glass Menu — frosted dropdown, sliding row highlight.">
            <LiquidGlassMenu items={glassMenuItems} />
          </Card>

          <Card name="Hover buttons" description="Arrow Fill, Dot, Underline, Glass Back — one hover micro-interaction each.">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ArrowFillButton>Get started</ArrowFillButton>
              <DotButton>Learn more</DotButton>
              <UnderlineButton>View case study</UnderlineButton>
              <GlassBackButton />
            </div>
          </Card>

          <Card name="Contact1C1" description="Contact Button — morphs into a contact card on click.">
            <Contact1C1 name="Priya Shah" role="Studio Lead" email="priya@brandmark.co" ctaLabel="Hire me" />
          </Card>

          <Card name="ShaderButton" description="Shader Button — CSS gradient-band approximation of the original's live GPU shader.">
            <ShaderButton>Launch</ShaderButton>
          </Card>

          <Card name="Tiles1C1" description="Expand Image Cards — click a card to grow it, others narrow." className="md:col-span-3">
            <Tiles1C1 items={expandCards} />
          </Card>

          <Card name="Accordion2C1" description="Review Accordion — one-open-at-a-time testimonial disclosure." className="md:col-span-2">
            <Accordion2C1 reviews={reviewList} className="w-full" />
          </Card>

          <Card name="Badge1C1 (pulse / shake / glow)" description="Activity Badge — status dot, three motion styles, all pure CSS.">
            <div className="flex items-center gap-6">
              <Badge1C1 status="good" motion="pulse" />
              <Badge1C1 status="warning" motion="shake" />
              <Badge1C1 status="critical" motion="glow" />
            </div>
          </Card>
        </div>
      </div>
      </div>
    </ThemeProvider>
  );
}
