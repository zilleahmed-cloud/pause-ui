import { Sparkline1C1 } from "../../components/cards/live/Sparkline1C1";
import { Gauge1C1 } from "../../components/cards/live/Gauge1C1";
import { Feed1C1 } from "../../components/cards/live/Feed1C1";
import { RankedList1C1 } from "../../components/cards/live/RankedList1C1";
import { Heatmap1C1 } from "../../components/cards/live/Heatmap1C1";
import { Queue1C1 } from "../../components/cards/live/Queue1C1";
import { NetworkGraph1C2 } from "../../components/cards/live/NetworkGraph1C2";
import { Timeline1C1 } from "../../components/cards/live/Timeline1C1";
import { Gauge2C3 } from "../../components/cards/live/Gauge2C3";
import { Directory1C1 } from "../../components/cards/Directory1C1/Directory1C1";
import { Directory2C1 } from "../../components/cards/Directory2C1/Directory2C1";
import { Story1C1 } from "../../components/cards/Story1C1/Story1C1";
import { Testimonial1C1 } from "../../components/cards/Testimonial1C1/Testimonial1C1";
import { Stat1C1 } from "../../components/cards/live/Stat1C1";
import { Timeline2C1 } from "../../components/cards/live/Timeline2C1";
import { PricingCard2 } from "../../components/cards/PricingCard/PricingCard2";
import { BarChart2C1 } from "../../components/cards/dashboard/BarChart2C1";
import { BarChart3C1 } from "../../components/cards/dashboard/BarChart3C1";
import { LineChart1C1 } from "../../components/cards/dashboard/LineChart1C1";
import { Donut2C1 } from "../../components/cards/dashboard/Donut2C1";
import { BarChart1C1, Receipt1C1, Donut1C2 } from "../../components/cards/dashboard";
import type { FeedEntry } from "../../components/cards/live/Feed1C1";
import { Card, SectionHeading, LibraryPageShell } from "./shared";

const officeLocations = [
  { id: "ny", name: "New York", country: "USA", address: "88 Spring Street, New York", phone: "+1 212 555 0148", email: "ny@brandmark.co", hours: "Mon–Fri, 9–6", tone: "amber" as const },
  { id: "ldn", name: "London", country: "UK", address: "14 Carnaby Street, London", phone: "+44 20 7946 0958", email: "ldn@brandmark.co", hours: "Mon–Fri, 9–5:30", tone: "coral" as const },
  { id: "tok", name: "Tokyo", country: "Japan", address: "3-1 Marunouchi, Chiyoda", email: "tok@brandmark.co", hours: "Mon–Fri, 9–6", tone: "violet" as const },
];

const chartPoints = [
  { label: "Q1", value: 0.4, color: "var(--color-amber)" },
  { label: "Q2", value: 0.75, color: "var(--color-coral)" },
  { label: "Q3", value: 0.55, color: "var(--color-violet)" },
  { label: "Q4", value: 0.9, color: "var(--color-amber)" },
];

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

const officesStacked = [
  { id: "ldn", city: "London", timezone: "GMT+0", address: "14 Carnaby Street, London", email: "ldn@brandmark.co", isHQ: true, statusLabel: "HQ" },
  { id: "ams", city: "Amsterdam", timezone: "GMT+1", address: "22 Prinsengracht, Amsterdam", email: "ams@brandmark.co" },
  { id: "nyc", city: "New York", timezone: "GMT-5", address: "88 Spring Street, New York", email: "nyc@brandmark.co" },
];

const yearTimeline = [
  { year: "2019", title: "Founded in a spare room", description: "Three people, one laptop, and a shared belief that the tooling could be simpler." },
  { year: "2022", title: "First outside customers", description: "What started as an internal tool found its first paying teams." },
  { year: "2026", title: "Where we are now", description: "A small, deliberate team shipping at a pace we're proud of.", current: true },
];

export function CardsPage() {
  return (
    <LibraryPageShell>
      <SectionHeading
        title="Cards"
        description="Every data-bound card in the kit, named Function + Variant + Connector count. All shown static. Cards are static previews here — wiring one to a live source is a one-line change inside the card itself."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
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

        <Card name="Story1C1" description="Photo → headline → body → divider → caption → &quot;Read the story →&quot;. One repeating use-case card.">
          <Story1C1
            title="The Kitchen Counter"
            body="How one team replaced a spreadsheet with a five-minute morning check-in."
            caption="Case Study · 4 min read"
            tone="amber"
          />
        </Card>

        <Card name="Stat1C1" description="Label row, odometer count-up, description, footer row with sample size + status.">
          <Stat1C1 label="Early Signups" value={12480} description="People who've joined the waitlist so far." sampleSize="n = 12,480" status="Live" />
        </Card>

        <Card name="Testimonial1C1" description="Star rating + score, quote, divider, avatar + status pill, name/location.">
          <Testimonial1C1
            rating={5}
            score="4.9"
            quote="Rolled this out to the whole team in an afternoon."
            name="Priya Shah"
            location="London, UK"
          />
        </Card>

        <Card name="Timeline2C1" description="Vertical timeline — dot + oversized year + title + description, latest entry marked current." className="md:col-span-2">
          <Timeline2C1 entries={yearTimeline} />
        </Card>

        <Card name="Directory2C1" description="Stacked location cards, HQ styled dark/inverted to stand out from the rest.">
          <Directory2C1 offices={officesStacked} />
        </Card>

        <Card name="PricingCard2" description="Pricing tier with a circular photo, a badge, and a pill CTA — sibling to PricingCard, different composition.">
          <PricingCard2
            tier="Professional"
            price="$5"
            badge="MOST POPULAR"
            featured
            features={["4% cash back rewards", "Same-day ACH transfers", "Unlimited virtual cards"]}
          />
        </Card>
      </div>
    </LibraryPageShell>
  );
}
