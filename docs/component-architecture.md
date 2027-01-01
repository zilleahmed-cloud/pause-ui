# Component Architecture — Pause UI

A running log of the architecture discussion for this kit, kept so nothing discussed gets lost
across sessions. This is a living document — append to it as the plan is refined, don't rewrite
history, and flag anything that's still undecided as **Open**.

## What this project actually is

This project (renamed from `fintech-ui-kit` to `pause-ui` on 2026-12-28 — see the dated note at the
end of this doc) is **not a self-running product**. It has no utility on its own — its entire purpose is to be infrastructure that other,
future projects pull from. The fintech/financial-dashboard dressing on everything today is
placeholder demo content, not the point of the kit.

The broader mission: take components freely available around the internet (reference links below)
and run them through a normalization process so they come out consistent with this kit's unit
system, instead of staying a pile of mismatched one-offs.

## The three core component levels

1. **Page component** — a large container. Concretely, each *section* on the Home page is one
   page component (Hero, CTABanner, PricingSection, FAQSection, BankConfidenceSection, etc.). A
   page component holds several card components inside it — no fixed number, as many as suit the
   page (see Open Questions).
2. **Card component** — the individual cards already built and visible on the Library page
   (`/library`). Each one has a graphic plus some legend/data display, but isn't wired to a real
   data source yet (everything currently runs on simulated data via `useLiveValue`/`useLiveSeries`).
3. **Subcomponent** — the piece *inside* a card component responsible for actually presenting the
   data (the chart itself, the number readout, the status badge). Not the card as a whole, just
   its internal data-presentation parts.

**Important nuance — classification is relative, not a fixed label per component type.** The same
kind of component can be a page component in one context and a card component in another, depending
on its role/nesting in a given composition. Example given: a carousel that is the main content of a
section is a page component; if a section instead contains *two* carousels side by side, each one
becomes a card component within that page component (e.g. "carousel card").

**Mapping onto the current folder structure** (`src/components/` in the pause-ui repo):
- `sections/` ≈ page components
- `cards/` (including the actual card-shaped files inside `cards/live/`, e.g. StatSparkCard,
  GaugeStatCard, HeatmapCard) ≈ card components
- The smaller files mixed into `cards/live/` that aren't full cards — AnimatedNumber, LiveBadge,
  LiveBars, LiveDonut, LiveGauge, LiveSparkline, StaggerItem — are actually **subcomponents**, not
  cards. They currently sit in the same flat folder as the cards that use them; splitting them out
  into their own layer is a known follow-up, not yet done.

## Navigation components (separate library)

A distinct category from the three levels above. Covers all wayfinding/chrome:
- Hamburger navigation
- Top bar navigation
- Sidebar navigation
- **Footers are part of navigation components**, not their own category. Footer variants
  discussed: overlapping footer, underlapping footer (plus the plain bottom footer already built).

Current state: only a plain top Navbar and a plain Footer exist (`src/components/layout/`). Sidebar
nav, hamburger-specific variants, and the overlapping/underlapping footer variants are not built yet.

## Track components (transition/animation behavior)

A new category: defines **how animation/motion happens when moving from one page component (or
page) to another**. Examples given:
- Parallax motion on a one-page site (smooth scroll, current Home.tsx behavior)
- Slideshow-style: each page loads on a "next" action, like slides advancing
- A simple load, no special transition

**Open:** exact mechanism/API for a "track component" is not yet designed — this is a concept so far,
not implemented.

## Button components (separate library)

A dedicated library of button shapes/styles — not folded into generic `primitives/`. Variants named
so far: push button, press button, square button, chamfered button, rounded-corner button. The user
will supply reference examples from the internet to copy and normalize into formal components.

**Open:** no reference examples received yet; only `PillButton` exists today.

## Grid components

Named grid variants (4×4, 5×5, 6×4, etc.) — the plan is to adopt existing CSS grid libraries
as-is rather than build a grid system from scratch. The grid variant chosen for a given page
component determines its left/right margin rules.

Margin/gutter behavior must be **responsive by orientation**, not just by breakpoint name:
- A defined side-margin percentage for **portrait** layouts (phone, or a narrow window)
- A different side-margin percentage for **landscape** layouts (laptop, wide window)
- The grid must auto-reflow between portrait and landscape as the viewport changes, without manual
  intervention per page.

This refines something already implemented site-wide: pages are full browser width with centered
content and no visible framing border (done, see `index.css`/page-shell structure). The grid-variant
and orientation-based-margin system is the next layer of detail on top of that, not yet built.

### Built: `Grid` (2027-01-01)

Resolves the "Open" item below. Source picked from the GitHub shortlist earlier in this doc: of
React Bits/Motion-Primitives (not full systems), Mantine, Chakra, Ant Design, shadcn, TailAdmin,
AdminLTE — **Mantine's `Grid`/`SimpleGrid`** has the only genuinely defined, documented, versioned
grid API among them (named column/spacing props, responsive breakpoint object syntax); TailAdmin
is just inline Tailwind grid classes per page, AdminLTE inherits Bootstrap's grid rather than having
its own. Per the kit's standing rule, this was **studied and rebuilt in our own CSS, not installed
as a dependency** — Mantine itself was not added to `package.json`.

- `src/components/grid/Grid/Grid.tsx` — new `grid/` category (sibling to `track/`, added earlier this
  week for the same reason: a concept the doc named before anything existed to put under it).
  `variant: "4x4" | "5x5" | "6x4"` — landscape-columns × portrait-columns. Each variant has its own
  side-margin percentage (tighter on 4x4/5x5, wider on 6x4), resolving the "defined side-margin
  percentage" requirement above.
- Reflow is width-based via a CSS container query (`@container`) on the grid's own wrapper, not the
  `orientation` media feature and not a page-level viewport breakpoint — the doc's own phrasing
  ("portrait... phone, or a narrow window") means window width, not device orientation, and a
  container query means each `Grid` reflows by its own box, correctly even inside a narrower parent
  on an otherwise-wide page.
- One catch worth recording: a size-container's own `@container` rules can't target the *same*
  element that declares `container-type` — the container only queries its descendants. `Grid`
  renders a `.pui-grid-container` wrapper (declares containment) around the actual `.pui-grid`
  (the queried, styled element) for exactly this reason.
- Wired into a new **Grids** library category — `src/pages/library/GridsPage.tsx`, route
  `/library/grids`, added to `LibraryIndex` and `LibrarySubNav` alongside the existing five.
  Verified in-browser at both a wide (1440px) and narrow (600px) emulated width: 6x4 genuinely
  switches column count and margin at its 820px threshold; 4x4/5x5 hold their column count and only
  adjust margin. `tsc --noEmit` clean, no console errors.

**Resolved by the "Built: `Grid`" entry above** (variants, source library, and default margin
percentages all settled there). Still open: whether more variants beyond 4x4/5x5/6x4 get added, and
whether any existing `sections/` page component should be ported to sit inside a `Grid` rather than
its current ad hoc `max-w-*`/`px-*` wrapper.

## Naming convention — name by function, not by fintech content

Current component names (BalanceCard, PaymentCodeCard, PensionDonutCard, InvestmentGrowthCard,
TransactionListCard, CreditCard, etc.) are themed around the fintech demo content. Going forward,
**component names should describe what the component does/how it's shaped**, not the topic of the
demo data inside it.

Example given: a carousel is named "Carousel Component"; a horizontal variant is "Horizontal
Carousel Component"; a vertical variant is "Vertical Carousel Component" — named by behavior/shape,
not by what content happens to be inside it.

**Open:** the existing fintech-named cards have not been renamed yet. This is flagged as known,
necessary future work, not yet executed — a full list of current names needing a function-based
rename should be drawn up before doing this (to avoid renaming twice).

## Other confirmed points

- No fixed limit on how many card components fit inside one page component — "as many as suitable
  for the page size." Exact rule still to be discussed (**Open**).
- Two ways a website can assemble its page components (refines the earlier website-vs-dashboard
  shell split):
  1. Single-page parallax/scroll — one page, nav links scroll to different page-component sections
     (what Home.tsx does today).
  2. Multi-page — nav links load a genuinely different page, each built from its own page
     components (what Library/Colors/Typography do today).
- The dashboard shell (persistent sidebar + topbar, page components arranged as a grid of panels
  instead of a scroll) is still only a plan — not built.

## End goal — how a new project will consume this kit

When starting a new project, declare it page by page: "this page, this page, this page," and for
each page declare which page components go in it, and which card components / subcomponents go
inside those. Assembly from a defined catalog, not improvisation from scratch each time.

## Rule — never copy external code directly; rebuild from scratch

When drawing inspiration from any external repo or library (open source or not), the rule is:
**study it to understand how the effect/behavior works, then rebuild it from scratch in our own
code.** Never copy-paste the original source files, regardless of license.

**Why:** two reasons, both solved by the same discipline. (1) **Data integrity** — a third-party
component can carry hidden "phone home" calls (usage telemetry, analytics, a dependency on the
original author's server for fonts/assets/etc.) that would quietly leak information about how our
clients use the platform. We can't verify or control what happens on the other end of a network
call we didn't write, so nothing borrowed may keep any outside connection, marker, or pointer back
to its origin — only the bare mechanic of how it works survives the rewrite. (2) **Licensing** —
some libraries (e.g. React Bits, MIT + Commons Clause) explicitly forbid redistributing their
components as-is, even for free; rebuilding from scratch sidesteps this entirely since nothing of
theirs is actually being redistributed.

This applies even to fully-permissive (MIT-licensed) repos — not because MIT requires it, but for
consistency and because it's the only way to guarantee point (1) above. For anything with no clear
license at all, the same rule is the safe default: watch how it behaves, recreate it ourselves,
never lift the actual code.

## Data contracts — standardized by signal count, not by signal content (locked)

**This section replaces an earlier draft** that tried to force every card's data into one of a
fixed menu of shapes (value / series / ranked list / feed / status). That draft was corrected after
discussion: forcing a pie chart's data and a customer-feedback feed's data into the same small set
of shapes is "completely difficult and impossible," and the wrong goal besides — their content is
legitimately different, and no shared taxonomy should have to cover both. The corrected model below
is what's actually locked in.

**The container/sub-element split:** every card is a *container* (the outer wrapper — sizing,
border, layout chrome) holding one or more *sub-elements* (a pie chart, a text box, an image, a
repeated list item — whatever actually presents the data). The container is what connects to the
outside world; the sub-elements are an internal decision made per card.

**What gets standardized is the plumbing, not the payload:**

1. **Count the signals, don't classify them.** For each card, count how many separate incoming
   connections it needs (signals in) and how many separate outgoing ones it fires (signals out).
   20 related pieces of information that always arrive together from one source are still *one*
   signal — one input, however much is bundled inside it. A card that genuinely draws from two
   independent sources has two signals in, and should say so plainly rather than hide it.
2. **Cards sort naturally into groups by that count** — "this display takes 5 signals," "this one
   takes 2," "this one takes 1." That grouping is the real standardization target, not a shape
   every card must match regardless of count.
3. **Within a given signal count, the plumbing should look the same.** Two different 2-signal
   cards should declare their 2 signals the same consistent way — same naming pattern, same
   structure — even though what actually travels through each signal is completely different
   content. That consistency is what makes a new card predictable to build: see "2-signal card,"
   already know the shape of the connector, before knowing what's inside it.
4. **The shape of one individual signal is free.** A number, a list, a string, a `{ color, label,
   value }` tuple for one pie-chart slice — whatever that specific signal actually is. Decided per
   signal, per card. No universal content shape is imposed here, by design.
5. **Outputs follow the same discipline, counted separately from inputs.** Count how many distinct
   events a card can fire outward, and name each one for the action it represents (`onSelect`,
   `onDismiss`) rather than routing unrelated events through one generic handler. (Precedent found
   in an unrelated repo, GOAI V7's `RecommendationCard`: its one output is named `onSelect` for
   exactly what it does — a good model to reuse, even though that repo's *inputs* were the
   opposite of this standard: 17 separate flattened props instead of one counted signal.)

**Next step (in progress):** a card-by-card signal-count audit of the existing cards in
`src/components/cards/`, counting actual signals in and out for each one and grouping them by
count. Results will be appended below as their own section once done.

## Reference links collected (not yet reviewed together)

- [Waitlist Form](https://www.framer.com/marketplace/components/waitlist-form/) — Framer
  marketplace component
- [ConsentCookie](https://framer.com/m/ConsentCookie-9lO2jm.js@p0RdisdNAylmJcFZhkyX) — Framer code
  component, looks like a cookie-consent banner
- [Framer](https://www.framer.com/) — the site itself

## Current actual state of the codebase (as of 2026-12-17)

- `src/components/` reorganized into `layout/`, `sections/`, `cards/` (+ `cards/dashboard/`,
  `cards/live/`), `primitives/`; `theme/`, `dev/`, `lib/`, `pages/` unchanged.
- 4 pages exist: Home (single-page scroll site), Library (`/library`, card showcase), Colors
  (`/colors`, live palette editor), Typography (`/typography`, live type-scale editor).
- Dark/light theme + unified Navbar across all 4 pages.
- Git initialized for the project (it had none before); 2 commits so far (baseline, then the
  folder reorg).
- Package itself (`pause-ui` as an installable npm package: `package.json` name, barrel export,
  build step) is **still not scaffolded** — explicitly deferred until more components are supplied.

## Signal count audit (card-by-card)

Read-only audit against the "standardized by signal count" rule above. Every card in
`src/components/cards/dashboard/` and `src/components/cards/live/` was read directly (14 total);
the subcomponents already identified as not-cards (AnimatedNumber, LiveBadge, LiveBars, LiveDonut,
LiveGauge, LiveSparkline, StaggerItem) were excluded, same as `GlassCard` (the generic shell every
card wraps itself in — infrastructure, not a card). No code was changed — props were only counted,
not renamed.

| Card | Signals in | Signals out |
|---|---|---|
| `BalanceCard` | 1 — `series` (falls back to simulating from `amount` when omitted; `dayLabels` is a presentational label, not counted) | 0 |
| `InvestmentGrowthCard` | 1 — `series` (falls back to `amount`) | 0 |
| `PaymentCodeCard` | 1 — bundled payment record (`amount` + `name` + `date`) — **ambiguous**, see below | 0 |
| `PensionDonutCard` | 2 — `segments` (donut slices) and `balance` (readout number); the card's own doc comment already calls these two separate attach points | 0 |
| `TransactionListCard` | 1 — `entries` (falls back to simulating from `transactions`) | 0 |
| `GaugeStatCard` | 1 — `value`, explicitly "the sole attach point" | 0 |
| `HeatmapCard` | 1 — `values` grid (`rowLabels` is a presentational label, not counted) | 0 |
| `LiveFeedCard` | 1 — `entries` (falls back to simulating from `initialEntries`/`generateEntry`) | 0 |
| `NetworkPulseCard` | 1 — `nodes` + `edges` together, one topology signal per the card's own doc comment | 0 |
| `ProcessTimelineCard` | 1 — `milestones` | 0 |
| `RankedBarListCard` | 1 — `items` | 0 |
| `StatSparkCard` | 1 — `series` | 0 |
| `StatusGaugeCard` | 3 — `value` (dial reading), `status` (verdict label), `drivers` (ranked contributing factors) — **ambiguous**, see below | 0 |
| `StatusQueueCard` | 1 — `items` (each item already bundles title/subtitle/status) | 0 |

**Grouped by signals in:**
- **1 signal (12 cards):** BalanceCard, InvestmentGrowthCard, PaymentCodeCard, TransactionListCard,
  GaugeStatCard, HeatmapCard, LiveFeedCard, NetworkPulseCard, ProcessTimelineCard, RankedBarListCard,
  StatSparkCard, StatusQueueCard
- **2 signals (1 card):** PensionDonutCard
- **3 signals (1 card):** StatusGaugeCard

**Grouped by signals out:** all 14 cards — **0 signals out.** Every card today is a pure read-only
display; none reports anything back upward yet. (`StatusQueueCard` is visually an "approval queue,"
which might suggest a future `onDecide`-type output, but nothing like that exists in the code today —
this audit records what is, not what should be.)

**Ambiguous cases flagged for review, not resolved unilaterally:**
- **`PaymentCodeCard`** — `amount`, `name`, `date` are three separate flat props with no bundling
  object, unlike every other card above (which already has one array/object prop as its attach
  point). Counted as 1 signal here because the three fields describe one payment record and would
  realistically always arrive together from one source — but this is a judgment call, not something
  the code itself states explicitly the way the other cards' doc comments do.
- **`StatusGaugeCard`** — the component's own doc comment calls `value` "the attach point" (singular),
  but `status` (required) and `drivers` (optional, a ranked list) are independently suppliable and
  don't derive from `value` — they're genuinely separate signals. Counted as 3 here; flagging because
  the existing code comment undercounts what's actually there.
- **`dayLabels`** (BalanceCard) and **`rowLabels`** (HeatmapCard) — presentational label arrays paired
  with a data array. Treated as part of the same signal as their data (not counted separately), but
  could be argued as a second thin signal if labels and data legitimately come from different places
  (e.g. fixed weekday names vs. a genuinely live series).

## Framer marketplace license — checked, cleared (2026-12-18)

Every free component on Framer's marketplace carries a license labeled "Limited." Read Framer's own
Community Terms (section 7.3.1, "Limited Commercial License (Free Content)") to find out what that
actually restricts:

- **Allowed:** use and modify the free component in your own projects, including commercial ones;
  use it for client work, as long as it's folded into a bigger end product (not handed over on its
  own).
- **Not allowed:** reselling/republishing the component itself as a standalone thing, posting it on
  a competing marketplace, or using it to build your own rival component marketplace; claiming it as
  your own original work.
- It's licensed, not sold — the original creator keeps ownership of it either way.

None of the "not allowed" items describe what this project is doing. We're not reselling Framer's
components or standing up a competing marketplace — we're looking at a handful of them for ideas and
writing our own original code to get a similar visual/interaction result, which this license doesn't
even govern (copyright covers the actual code, not the underlying idea). So there's no license
problem with studying any item on the shortlist below and rebuilding it our own way, per the
existing rebuild-from-scratch rule above.

One separate, per-item issue still stands: **Dark Mode Toggle**'s actual source is locked by its
creator — Framer states outright it "cannot be viewed or edited." That's not a license restriction,
it's the file itself being unreadable. For that one item specifically, there's nothing to read;
the only option is watching how it behaves and reconstructing it from the outside, which is a
different (slower, less certain) process than reading real source. Every other item below is a
normal, readable free component with no such lock.

## Framer shortlist selected for later ingestion (2026-12-18)

User's picks from the curated Cards/Charts/Navigation/Buttons/Accordions/Effects lists, to study and
rebuild (never copy directly — see the rule above) once work on this starts. Not yet touched —
this is a backlog, logged here so it isn't lost.

**Cards**
1. [Orbit Project](https://www.framer.com/marketplace/components/orbit-project/) (Dmytri Ivanov) — smooth 3D project showcase for portfolios — **built, see below**
2. [Office Location Card](https://www.framer.com/marketplace/components/office-location-card/) (felix strobel) — card for showcasing multiple office/business locations — **built, see below**
3. [Milk Glass Folder](https://www.framer.com/marketplace/components/milk-glass-folder/) (KOJA Studios) — frosted-glass "folder" revealing a thumbnail grid — **built, see below**
4. [Sticky Card Stack](https://www.framer.com/marketplace/components/sticky-card-stack/) (Pentaclay) — project cards that stack/stick as you scroll — **built, see below**
5. [Card Stacker](https://www.framer.com/marketplace/components/card-stacker/) (Till Janek) — small deck of photo cards that fans out on hover/scroll — **built, see below**

**Charts**
1. [Bar Graph](https://www.framer.com/marketplace/components/bar-graph/) (Isaac) — animated bar graph built for dashboards — **built, see below**
2. [Chart Visual](https://www.framer.com/marketplace/components/chart-visual/) (Bhargav) — bar/line/pie/doughnut/radar/polar-area, all in one component — **built, see below**
3. [12 Cycle Diagram](https://www.framer.com/marketplace/components/12-cycle-diagram/) (BrandingUp) — auto-layout flywheel/loop diagram — **built, see below**

**Navigation**
1. [Ivory Navigation](https://www.framer.com/marketplace/components/ivory-navigation/) (Design Supply) — warm cream-toned nav bar — **built, see below**
2. [Dynamic Island Nav](https://www.framer.com/marketplace/components/dynamic-island-nav/) (Matt) — floating nav bar that morphs, iPhone-Dynamic-Island style — **built, see below**
3. [Sliding Pill Navbars](https://www.framer.com/marketplace/components/sliding-pill-navbars/) (Menu Only) — pill indicator gliding between links on a dark bar — **built, see below**
4. [Liquid Glass Menu](https://www.framer.com/marketplace/components/liquid-glass-menu/) (Frame Agency) — dropdown nav with a refractive "liquid glass" effect — **built, see below**
5. [Gooey Navbar](https://www.framer.com/marketplace/components/gooey-navbar/) (Can Çevik) — pill nav where the highlight stays visually "connected" between items — **built, see below**

**Buttons**
1. [Dark Mode Toggle](https://www.framer.com/marketplace/components/dark-mode-toggle/) (Joviseo KIM) — light/dark/system switch, 3 styles — **source locked, can't be read; behavior-only rebuild** — **built, see below**
2. [Arrow Fill Button](https://www.framer.com/marketplace/components/arrow-fill-button/) (Hyperiux Vault) — pill CTA with circular hover-fill + swapping arrow — **built, see below**
3. [Dot Button](https://www.framer.com/marketplace/components/dot-button/) (Zelo Studio) — minimal pill button with a dot accent — **built, see below**
4. [Contact Button](https://www.framer.com/marketplace/components/contact-button/) (Yungcultr) — expands into a full contact card on click — **built, see below**
5. [Shader Button](https://www.framer.com/marketplace/components/shader-button/) (Shouvik Biswas) — real-time animated light-band shader effect — **built, see below**
6. [underline button](https://www.framer.com/marketplace/components/underline-button/) (Kimaya M) — animated underline-sweep on hover — **built, see below**
7. [Glass Back Button](https://www.framer.com/marketplace/components/glass-back-button/) (Michał Wnuk) — frosted-glass back-navigation button — **built, see below**

**Accordions**
1. [Expand Image Cards](https://www.framer.com/marketplace/components/expand-image-cards/) (felix strobel) — image-led cards that expand to reveal details + CTA — **built, see below**
2. [Review Accordion](https://www.framer.com/marketplace/components/review-accordion/) (Design Supply) — one-open-at-a-time testimonial accordion — **built, see below**

**Effects**
1. [Activity Badge](https://www.framer.com/marketplace/components/activity-badge/) (Nostromo Studio) — animated status dot (green/orange/red), pulse/shake/glow styles, marketed for dashboards/live-status UI — matches the "status" signal type from the data-contract discussion above. — **built, see below**

### Built: Orbit Project → `ScrollOrbitGallery` (2026-12-18)

First item off the shortlist, built from scratch (never the original source) per the rebuild rule
above. Studied by reading the marketplace listing's own description and watching the live preview
scroll through its full range — not by reading Framer's code, which stays inside the Framer canvas
and wasn't inspected.

- **Mechanic observed:** a section pinned across a few screens of scroll; tiles start scattered at
  different depths/tilts/offsets and converge into a flat row as scroll progresses; a giant
  low-contrast word sits behind them; a short caption fades in and out around the midpoint; on
  small screens the whole scroll-jacked effect is dropped for a plain static grid.
- **Rebuilt as:** [`src/components/sections/ScrollOrbitGallery/ScrollOrbitGallery.tsx`](../src/components/sections/ScrollOrbitGallery/ScrollOrbitGallery.tsx)
  — a **page/section component** (per the three-level model above — this is a whole showcase
  section, not a dashboard-sized card), using `framer-motion`'s `useScroll`/`useTransform` against
  the project's own `GlassCard`-adjacent styling and the existing `MediaPlaceholder` primitive for
  the image slot. No code, assets, or markup were taken from the original — only the technique.
- **Signal count:** 1 signal in — `items?: {id,label,tone?,href?}[]`, one bundled array from one
  source, per the locked signal-counting rule. 0 signals out (renders only, same as every other
  component in the kit today).
- **Extra discipline beyond the original:** respects `prefers-reduced-motion` (falls back to the
  same static grid used on small screens) — the original component doesn't document this, added
  here because it's a cheap, correct default for a scroll-jacking effect.
- **Wired up for viewing** on the Library page (`/library`, new "Sections" heading) so it's visible
  without hunting for it.
- Verified visually at desktop width (scatter → converge works, matches the observed mechanic) and
  at mobile width (falls back to the static 2-column grid, no leftover dead space). Typechecks clean.

### Reuse strategy for the remaining 22 items (2026-12-18)

Per the user's own instruction to minimize rebuild effort without ever reading/copying Framer's
actual source: several shortlist items share one underlying interaction mechanic. Rather than N
separate full rebuilds, those are built once as a parametrized component with thin named variants,
and each marketplace item is still logged individually below, even where it points at a shared file.
Everything below was studied the same way as Orbit Project — marketplace listing description + live
preview behavior only, never Framer's actual source — and typechecks clean (`npx tsc --noEmit -p .`
passes across the whole repo after every item below).

### Built: Office Location Card → `LocationExplorerCard` (2026-12-18)

- **Mechanic observed:** a left-hand list of office locations; selecting one swaps a detail panel
  (address, phone, email, hours) on the right with a cross-fade.
- **Rebuilt as:** [`src/components/cards/LocationExplorerCard/LocationExplorerCard.tsx`](../src/components/cards/LocationExplorerCard/LocationExplorerCard.tsx)
  — a **card** (general-purpose, placed alongside `CreditCard`/`FeatureGridCard`, not under
  `dashboard/`). Tab column stacks horizontally below `md`. Detail panel cross-fades via
  `AnimatePresence mode="wait"`; phone/email render as real `tel:`/`mailto:` links.
- **Signal count:** 1 in — `locations: {id,name,country?,address,phone?,email?,hours?,tone?}[]`, one
  bundled array. 0 out.
- **Wired up** on `/library` under the new "Framer-inspired primitives" heading. Verified at desktop
  and mobile width — tab row goes horizontal on mobile, no overflow; clicking a tab cross-fades the
  panel correctly.

### Built: Milk Glass Folder → `CardFan` (variant="cover") (2026-12-18)
### Built: Card Stacker → `CardFan` (variant="deck") (2026-12-18)

Shared implementation (same mechanic: a small deck of cards that fans out from a stack) —
[`src/components/primitives/CardFan/CardFan.tsx`](../src/components/primitives/CardFan/CardFan.tsx).

- **Mechanic observed:** Milk Glass Folder shows a frosted-glass "cover" that, on click, fades away
  to reveal a fanned deck underneath. Card Stacker skips the cover and fans the deck directly on
  hover. Both are the same card-positioning math (rotation/offset/lift computed from array index and
  an open/closed or hovered state) with a different trigger and an optional cover layer.
- **Rebuilt as:** one primitive, `variant: "cover" | "deck"`, placed under `primitives/` (self-contained
  widget, not a page section).
- **Signal count:** 1 in — `items: {id,label,tone?,href?}[]`. 0 out.
- **Bugs caught while writing (before typecheck):** an unnecessary per-card `layoutId` that could
  fight with the explicit `animate` x/y/rotate transform — removed; the resulting unused `useId()`
  import/variable — removed.
- **Wired up** on `/library` as two separate cards (`CardFan (cover)`, `CardFan (deck)`) so both
  variants are visible side by side. Verified: clicking the Milk Glass Folder cover fades it out and
  reveals the fanned deck underneath; Card Stacker's deck fans on hover with no click needed.

### Built: Sticky Card Stack → `StickyCardStack` (2026-12-18)

- **Mechanic observed:** full-bleed section; each project card slides up and pins via `position:
  sticky`, with earlier cards staying visible (slightly scaled/dimmed) behind the newest as the next
  one arrives.
- **Rebuilt as:** [`src/components/sections/StickyCardStack/StickyCardStack.tsx`](../src/components/sections/StickyCardStack/StickyCardStack.tsx)
  — a **section** (scroll-driven, full-bleed, same tier as `ScrollOrbitGallery`). Per-card
  `useScroll`/`useTransform` drives scale/opacity; each card's sticky `top` is offset slightly more
  than the last so the stack reads as depth.
- **Signal count:** 1 in — `items?: {id,title,text,tone?}[]` (defaults provided). 0 out.
- **Extra discipline:** `useReducedMotion` swaps the whole sticky-pin mechanic for a plain stacked
  list under reduced motion, rather than just disabling the scale/opacity animation — the sticky
  positioning itself is the "motion" here, not just the transform.
- **Wired up** directly on `/library` under "Sections" (full-bleed, not boxed into the card grid).
  Verified at desktop and mobile — cards pin and stack correctly, no overflow at mobile width.

### Built: Bar Graph → `BarGraphCard` (2026-12-18)

- **Mechanic observed:** vertical bar chart, bars animate up into place once scrolled into view.
- **Rebuilt as:** [`src/components/cards/dashboard/BarGraphCard.tsx`](../src/components/cards/dashboard/BarGraphCard.tsx)
  — a dashboard-style data card, placed under `cards/dashboard/` alongside `PensionDonutCard`.
- **Signal count:** 1 in — `bars?: {label,value,color?}[]` (defaults provided). 0 out.
- **Bug caught before typecheck:** the bar height was first animated as a percentage string inside a
  flex column child with no explicit height — CSS percentages don't resolve against an `auto`-height
  ancestor, so every bar would have rendered at 0 height. Fixed by computing bare-number pixel heights
  in JS and giving the column wrapper `h-full` + `justify-end` so the bar+label stay bottom-anchored
  as the bar grows upward. (Same bug class as the `ScrollOrbitGallery` mobile-height issue — watched
  for deliberately on this item.)
- **Wired up** on `/library`. Verified: bars rise into place on scroll with correct relative heights.

### Built: Chart Visual → `ChartVisualCard` (2026-12-18)

- **Mechanic observed:** one dataset, switchable between several chart renderers (bar/line/pie/
  doughnut/radar/polar-area in the original).
- **Rebuilt as:** [`src/components/cards/dashboard/ChartVisualCard.tsx`](../src/components/cards/dashboard/ChartVisualCard.tsx),
  `type: "bar" | "line" | "donut"`.
- **Disclosed scope-down:** 3 renderers built, not 6 — bar and line cover the two fundamentally
  different SVG techniques (rects vs. an animated `<polyline>` with `pathLength`), and donut reuses
  the kit's existing `LiveDonut` rather than writing a 4th renderer from scratch; pie/radar/polar-area
  would each be a new geometry with no new technique to show for it, so left out as a judgment call.
- **Signal count:** 1 in — `points: {label,value,color?}[]`. 0 out.
- **Wired up** as three cards on `/library` (bar, line, donut) sharing the same dataset so the
  renderers are easy to compare. Verified: all three render correctly with matching colors/labels;
  line draws in via `whileInView`.

### Built: 12 Cycle Diagram → `CycleDiagram` (2026-12-18)

- **Mechanic observed:** N steps placed evenly around a ring (flywheel/loop diagram); hovering or
  focusing a step fades the others and shows that step's title/description in the center.
- **Rebuilt as:** [`src/components/primitives/CycleDiagram/CycleDiagram.tsx`](../src/components/primitives/CycleDiagram/CycleDiagram.tsx).
  Step positions are computed purely from `angle = sign * (2π * i / steps.length) - π/2` (no fixed
  12-step assumption, despite the marketplace name — works for any step count), placed via absolute
  `left`/`top` + a `-translate-x-1/2 -translate-y-1/2` center offset. `direction: "clockwise" |
  "counterclockwise"` flips the sign.
- **Signal count:** 1 in — `steps: {id,title,description,color?}[]`. 0 out.
- **Wired up** on `/library`. Verified: 8-step ring renders correctly spaced; hovering a step fades
  the rest and shows its detail centered in the ring.

### Built: Dynamic Island Nav → `PillNav` (variant="island") (2026-12-18)
### Built: Sliding Pill Navbars → `PillNav` (variant="sliding") (2026-12-18)
### Built: Gooey Navbar → `PillNav` (variant="gooey") (2026-12-18)

Shared implementation (same underlying mechanic: an active-item indicator sliding between nav links
via Framer Motion's shared-layout `layoutId`) —
[`src/components/primitives/PillNav/PillNav.tsx`](../src/components/primitives/PillNav/PillNav.tsx).

- **Mechanic observed:** Sliding Pill Navbars is the base case — a pill glides between links on a
  dark bar, with the label text inverting to stay legible right at the pill's edge. Dynamic Island
  Nav is the same pill, plus the whole bar collapses to a compact dot on scroll-down and expands
  again on scroll-up. Gooey Navbar renders every pill/joint as one continuous SVG path built from
  circle-tangent fillets, so the highlight always looks "connected" even mid-slide.
- **Text-invert technique:** every label gets `mix-blend-mode: difference` with white text, not just
  the active one. This was a deliberate refinement after noticing that during the pill's spring
  transition it visually slides underneath neighboring (inactive) labels too — only applying the
  blend mode to every label makes those letters invert correctly as the pill passes beneath them,
  which is the actual "ink" effect Sliding Pill Navbars is known for.
- **Disclosed scope-down:** Gooey Navbar's true SVG-fillet-geometry joins (computed tangent-circle
  paths) are out of scope. This approximates the "stays visually connected" impression with a soft
  blurred halo that tracks the cursor across the row — a disclosed simplification, not the same
  technique as the original.
- **Bug caught before typecheck:** a hardcoded `layoutId` would conflict if `PillNav` is ever rendered
  twice on one page — namespaced with `useId()` (same class of bug already caught once on
  `ThemeSwitcher`).
- **Signal count:** 1 in — `items: {id,label,href?}[]`. 0 out.
- **Wired up** on `/library` as three cards, one per variant. Verified: sliding and gooey variants
  show the correct pill + inverted text on both the dark bar and the pill itself in both themes;
  island variant collapses to a dot in response to page scroll (confirmed reactive to `scrollY`,
  though in this grid demo it isn't pinned, so it reacts to the whole page's scroll rather than its
  own sticky position — accurate component behavior, just worth noting for the demo context).

### Built: Ivory Navigation → `MegaMenuNav` (2026-12-18)

- **Mechanic observed:** warm, cream-toned nav bar with a mega-menu dropdown (multi-column links +
  an image strip) plus two smaller dropdowns, and a mobile drawer.
- **Rebuilt as:** [`src/components/primitives/MegaMenuNav/MegaMenuNav.tsx`](../src/components/primitives/MegaMenuNav/MegaMenuNav.tsx).
- **Disclosed scope-down:** one mega dropdown built, not "mega menu + two smaller dropdowns" — the
  extra dropdowns are the same disclosure mechanic repeated, not a new one, so building a second and
  third would be pure duplication with no new technique.
- **Signal count:** 1 in — `columns: {heading, links:{label,href?}[]}[]` (plus optional flat
  `simpleLinks`), one bundled set. 0 out.
- **Bug caught via console, not typecheck:** the mobile drawer flattened all links with `key=
  {link.label}` — the demo data reused "Pricing" as both a mega-column link and a simple link,
  producing a real React duplicate-key console error. Fixed by keying on `${label}-${index}` instead,
  which is also the more robust general pattern (any caller could plausibly repeat a label across
  columns). Caught by checking the browser console after wiring into the Library page, not by
  typecheck — a reminder that typecheck alone doesn't catch runtime/key issues.
- **Wired up** directly on `/library` under "Sections" (full-bleed nav bar, not boxed into the grid).
  Verified at desktop (mega dropdown opens, 3-column layout + image strip) and mobile (collapses to
  hamburger, drawer opens as a 2-column link grid, closes via the X).

### Built: Liquid Glass Menu → `LiquidGlassMenu` (2026-12-18)

- **Mechanic observed:** a trigger button opens a frosted-glass dropdown panel; a highlight follows
  whichever row is hovered.
- **Rebuilt as:** [`src/components/primitives/LiquidGlassMenu/LiquidGlassMenu.tsx`](../src/components/primitives/LiquidGlassMenu/LiquidGlassMenu.tsx).
  Reuses the same `layoutId` sliding-highlight technique as `PillNav` rather than a new one; the glass
  surface is composed directly with `backdrop-blur`/border/shadow utility classes rather than
  importing `GlassCard` (a dropdown panel needs absolute positioning `GlassCard` doesn't assume).
- **Signal count:** 1 in — `items: {id,label,href?}[]`. 0 out.
- **Wired up** on `/library`. Verified: trigger opens the panel, hovering a row shows the sliding
  highlight moving between rows correctly.

### Built: Dark Mode Toggle → `ThemeSwitcher` (2026-12-18)

- **Mechanic observed:** light/dark/system switch, offered in 3 visual styles (switch, icon button,
  segmented control).
- **Rebuilt as:** [`src/components/primitives/ThemeSwitcher/ThemeSwitcher.tsx`](../src/components/primitives/ThemeSwitcher/ThemeSwitcher.tsx),
  `variant: "switch" | "button" | "segmented"`. Sits on top of the kit's existing `useTheme()`/
  `ThemeProvider` without modifying that shared file.
- **Source locked on Framer — behavior-only rebuild,** per the shortlist note.
- **Disclosed scope-down:** "System" resolves once via `window.matchMedia("(prefers-color-scheme:
  dark)")` at the moment it's selected, then calls the existing `toggle()` if needed — it does **not**
  keep live-following OS changes afterward. Judged too risky/broad a change for a locked-source,
  behavior-only rebuild to touch the shared `ThemeProvider`'s persistence/effect logic.
- **Bug caught before typecheck:** the segmented variant's sliding highlight used a hardcoded
  `layoutId="theme-switcher-pill"`, which would break if rendered twice on one page — fixed with
  `useId()`.
- **Signal count:** 0 signals in (reads the existing theme context directly, nothing passed in). 0 out.
- **Wired up** on `/library` showing all three variants together. Verified in both themes: segmented
  highlight slides correctly, switch/button variants reflect and change the live theme.

### Built: Arrow Fill Button, Dot Button, underline button, Glass Back Button → `HoverButtons` (2026-12-18)

Four marketplace items, one file — each is a small CTA button sharing a base pill shape with its own
hover micro-interaction —
[`src/components/primitives/HoverButtons/HoverButtons.tsx`](../src/components/primitives/HoverButtons/HoverButtons.tsx):
`ArrowFillButton` (circular fill expands from behind the label on hover, arrow swaps via
`AnimatePresence`), `DotButton` (pill + small accent dot), `UnderlineButton` (CSS `scale-x-0` →
`scale-x-100` underline sweep via Tailwind `group-hover`), `GlassBackButton` (frosted-glass pill with
a ← icon, composed directly with the same glass-surface utility classes as `LiquidGlassMenu` rather
than importing `GlassCard`).

- **Signal count (each):** 0 in (styled wrapper around `children`/label text), 0 out (plain buttons/
  links, `onClick` left to the caller like any other button primitive).
- **Wired up** on `/library` as one card showing all four side by side. Verified: each hover
  micro-interaction plays correctly (fill expand, underline sweep visible in a static screenshot as
  the resting/hover states, back-arrow pill renders with the expected frosted surface).

### Built: Contact Button → `ContactButton` (2026-12-18)

- **Mechanic observed:** a small pill that morphs into a full contact card (name, role, avatar,
  email, CTA) on click.
- **Rebuilt as:** [`src/components/primitives/ContactButton/ContactButton.tsx`](../src/components/primitives/ContactButton/ContactButton.tsx).
  Outer `motion.div layout` morphs the shape; inner header uses `layout="position"` so it doesn't
  visually jump during the expand; `MediaPlaceholder tone="violet"` stands in for the avatar.
- **Signal count:** 1 in — `{name, role, email, ctaLabel?}`, one bundled object. 0 out.
- **Bug caught before typecheck:** referenced a nonexistent Tailwind class `animate-ping-slow` —
  replaced with the real built-in `animate-pulse`.
- **Wired up** on `/library`. Verified: click morphs the pill into the full card and back.

### Built: Shader Button → `ShaderButton` (2026-12-18)

- **Mechanic observed:** a button with a real-time animated light-band shader running across its
  surface (the original renders it as a live GPU/GLSL shader node).
- **Rebuilt as:** [`src/components/primitives/ShaderButton/ShaderButton.tsx`](../src/components/primitives/ShaderButton/ShaderButton.tsx).
- **Disclosed scope-down:** approximated with a CSS `linear-gradient` + `background-position`
  keyframe (`.shader-button-bands` in `src/index.css`) rather than WebGL/GLSL — a genuinely different
  technique, not a shader, but a close enough visual read for a CTA button. Includes a
  `prefers-reduced-motion` override that freezes the gradient position instead of animating it.
- **Signal count:** 0 in (styled wrapper around `children`), 0 out.
- **Wired up** on `/library`. Verified: gradient bands render with the kit's amber/coral/violet
  palette; animation present (confirmed via the CSS, not visible in a static screenshot).

### Built: Expand Image Cards → `ExpandImageCards` (2026-12-18)

- **Mechanic observed:** a horizontal row of narrow image cards; clicking one grows it to reveal a
  title/description/CTA while the others narrow.
- **Rebuilt as:** [`src/components/primitives/ExpandImageCards/ExpandImageCards.tsx`](../src/components/primitives/ExpandImageCards/ExpandImageCards.tsx).
  Row becomes a vertical stack below `md` (same selection state, laid out differently, not a second
  implementation).
- **Signal count:** 1 in — `items: {id,title,description,ctaLabel?,href?,tone?}[]`. 0 out.
- **Bug caught via mobile visual check, not typecheck:** the collapsed-tile label's writing-mode
  classes were backwards — `vertical-rl` below `md` (where tiles stack as wide, short bars, so
  horizontal text reads naturally) and `horizontal-tb` at `md`+ (where tiles are narrow, tall columns,
  where vertical text reads naturally). Swapped. This only surfaced by actually resizing to mobile
  width and looking at it — typecheck and desktop-only review both missed it.
- **Wired up** on `/library` as a 3-wide span. Verified at desktop (click switches the expanded tile)
  and mobile (stacks vertically, collapsed labels now read horizontally as intended).

### Built: Review Accordion → `ReviewAccordion` (2026-12-18)

- **Mechanic observed:** one-open-at-a-time testimonial accordion with a star rating per review.
- **Rebuilt as:** [`src/components/primitives/ReviewAccordion/ReviewAccordion.tsx`](../src/components/primitives/ReviewAccordion/ReviewAccordion.tsx)
  — the same open-index + `AnimatePresence` height/opacity pattern as the existing `FAQAccordion`,
  deliberately **not** abstracted into a shared base: the row content/shape differs enough and the
  pattern is short, so three similar lines beat a premature shared component here.
- **Signal count:** 1 in — `reviews: {name,rating,quote}[]`. 0 out.
- **Wired up** on `/library` as a 2-wide span. Verified: opening one review closes any other that was
  open; star rating renders via `"★".repeat(rating)`.

### Built: Activity Badge → `ActivityBadge` (2026-12-18)

- **Mechanic observed:** animated status dot (green/orange/red) with pulse/shake/glow motion styles,
  marketed for dashboard/live-status UI.
- **Rebuilt as:** [`src/components/primitives/ActivityBadge/ActivityBadge.tsx`](../src/components/primitives/ActivityBadge/ActivityBadge.tsx).
  Pulse reuses Tailwind's built-in `animate-ping`; shake/glow are new plain CSS `@keyframes` + named
  classes in `src/index.css` (`.activity-badge-shake` / `.activity-badge-glow`), matching the kit's
  existing `.animate-marquee`/`.animate-network-pulse` convention rather than Tailwind arbitrary-value
  syntax — both with a `prefers-reduced-motion` override that disables the animation.
- **Signal count:** 1 in — `status: "good"|"warning"|"critical"`. 0 out. Matches the "status" signal
  type called out in the shortlist note above.
- **Bug caught before typecheck:** the glow variant's `box-shadow: ... currentColor` needs
  `style.color` set, not just `style.background` — without it, `currentColor` would have resolved to
  the inherited (black) text color instead of the status color. Added `color` to the inline style.
- **Wired up** on `/library` showing all three motion styles across the three statuses. Verified: all
  three render with the correct per-status colors.

## Card vs. subcomponent — the connector-matching rule (locked, 2026-12-18)

Pins down, in plain terms, exactly where the line sits between a card component and a subcomponent
(the two terms from "The three core component levels" above), and how the two are supposed to fit
together. Final for now — revisit only if a real case breaks it.

- **Subcomponent = the thing that actually displays the data.** A pie chart, a bar graph, a single
  number readout, a list. It takes data as its own props and renders it. Nothing about it is a
  container.
- **Card = a container around one or more subcomponents.** Border, padding, title, maybe a footer —
  chrome, not data-rendering. The card doesn't draw anything itself; it has an INPUT side (the
  signals it receives from outside) and an OUTPUT side (events it can fire back out, same as the
  signal-count rule above), and its job is to take what arrives on INPUT and route each piece into
  whichever subcomponent slot needs it.
- **The card's connector count is dictated by what its subcomponent needs, not picked freely.** A
  pie-chart subcomponent that displays 4 distinct segments needs 4 separate data connectors on the
  card wrapping it — one pipeline per segment — not one lump. A 2-segment donut pairs with a
  2-connector card; a single-number subcomponent pairs with a 1-connector card. Two cards that wrap
  visually near-identical pie-chart subcomponents but feed 4 segments vs. 6 are different card types
  (4-connector vs. 6-connector), even though they look almost the same.
- **How this sits next to the signal-counting rule above:** that rule already allows several related
  values to collapse into *one* signal when they arrive together from one source (`PensionDonutCard`'s
  `segments` array is counted as 1 signal on exactly that basis). The 4-connector pie-chart case here
  is the other branch of that same rule: it applies when each segment is a genuinely independent
  source, not a bundle. Which branch a given card falls into is a per-card judgment call, same as the
  other ambiguous cases already flagged in the signal-count audit — not resolved in general here.

**Open / not yet tested:** this hasn't been checked yet against a real multi-source card (one where
the segments actually do come from independently live-updating feeds rather than one simulated
array). Revisit if/when one gets built and the two branches above need to be told apart in practice.

## Card = subcomponent, final naming model (locked, 2026-12-19)

**Supersedes "Card vs. subcomponent — the connector-matching rule (locked, 2026-12-18)" directly
above** — two things in that section turned out to be wrong, caught in discussion the next day. The
corrected model below is final; the section above stays in place as history, not as current
guidance (this doc doesn't rewrite history, it appends corrections).

**What was wrong:**
1. That section said a card's connector count comes from whether its subcomponent's data is "bundled
   from one source" vs. "independently sourced." **That's the wrong test.** Source count and
   data-point count never matter. The only thing that changes connector count is whether the
   incoming data is genuinely a different *type*, not how many values arrive or how many places they
   came from. Worked examples from the correction:
   - A sentiment card with positive / negative / neutral message counts is **3 signals** — three
     distinct types — regardless of whether there are 10 positive messages or 10,000. Volume never
     adds a signal.
   - A customer-feedback card is **1 signal**, even though entries arrive from hundreds of different
     individual people — they're all the same *type* of thing (a feedback entry), just many
     instances of it.
2. That section treated "card" and "subcomponent" as two separately composable, separately *named*
   layers — a generic `Card4`-style wrapper that different content gets plugged into. **That's also
   dropped.** A subcomponent never exists without its own container; chrome and content ship fused
   as one piece, always. There is no standalone, reusable "Card" identity to separately name.

**The corrected model:**
- Every built thing is *classified* as "a card component" (container + data-display fused together,
  never shipped separately) but *named* the way a subcomponent would be:
  `<Function><Variant>C<Connectors>`.
  - **Function** — a plain word for what it does: PieChart, BarChart, LineChart, Gauge, Donut,
    Sparkline, Badge, List, Heatmap, Timeline, Queue, etc. No finance flavor in the name itself —
    that stays in demo content only, per the kit's topic-agnostic rule.
  - **Variant** — which distinct design of that function this is (1, 2, 3…), in build order.
  - **C + Connectors** — how many connectors it needs, counted by the corrected type-based rule
    above.
  - Example: `PieChart1C4` — the first pie-chart design, built for 4 distinct-type connectors. A
    second, differently-designed pie chart built for 2 connectors is `PieChart2C2`.
- **Blank / placeholder cards.** A reserved, content-less shell per connector count — the right
  number of connector slots already wired in, a placeholder picture standing in for whatever
  subcomponent eventually goes there, meant to be repurposed later instead of building the plumbing
  from scratch each time. Named the same way, with `Placeholder` as the Function: `Placeholder1C4`,
  `Placeholder1C2`, etc. Reuses the existing `MediaPlaceholder` primitive's look rather than
  inventing a new placeholder visual.

**Not resolved here, carried forward as an open item:** whether `PensionDonutCard`'s `segments` prop
is 1 signal (one array of same-type slice objects) or N signals (N distinct named categories) under
the corrected type-based test — still a per-card judgment call, to be settled case by case during
the upcoming library audit, not decided in general here.

**Next step:** audit everything currently in `src/components/cards/` and the primitives/sections
built from the Framer/GitHub shortlists against this naming model and the corrected signal rule, and
report what needs renaming or reclassifying before touching any files.

## Naming pass applied — old name → new name (2026-12-19)

The audit above has been applied across the whole library. Every file below was renamed (and its
exported function/interface names updated to match) under the `<Function><Variant>C<Connectors>`
model; nothing in its behavior changed except where a merge or split is called out. Anywhere earlier
in this doc still says the old name (the "Built:" sections above, the Framer shortlist's "built, see
below" markers) is left as-is — that's the true historical record of what was built and what it was
called at the time — this table is the one place to look up what a given component is called now.

**Straightforward renames:**

| Old name | New name |
|---|---|
| `BalanceCard` | `BarChart1C1` |
| `BarGraphCard` | `BarChart2C1` |
| `PaymentCodeCard` | `Receipt1C1` |
| `PensionDonutCard` | `Donut1C2` |
| `GaugeStatCard` | `Gauge1C1` |
| `HeatmapCard` | `Heatmap1C1` |
| `StatusQueueCard` | `Queue1C1` |
| `ProcessTimelineCard` | `Timeline1C1` |
| `RankedBarListCard` | `RankedList1C1` |
| `StatusGaugeCard` | `Gauge2C3` |
| `NetworkPulseCard` | `NetworkGraph1C2` — **also a real count correction**, not just a rename: a node and an edge are different types, not the same type repeated, so this is 2 signals in, not the 1 originally recorded in the signal-count audit above. |
| `ActivityBadge` | `Badge1C1` |
| `CardFan` | `Deck1C1` |
| `ContactButton` | `Contact1C1` |
| `CycleDiagram` | `Cycle1C1` |
| `ExpandImageCards` | `Tiles1C1` |
| `FAQAccordion` | `Accordion1C1` |
| `ReviewAccordion` | `Accordion2C1` |
| `TestimonialCarousel` | `Carousel1C1` |
| `LocationExplorerCard` | `Directory1C1` |

**Merged (two cards turned out to be the same mechanic twice):**

| Old names | New name | What happened |
|---|---|---|
| `StatSparkCard` + `InvestmentGrowthCard` | `Sparkline1C1` | Same connector shape, same plumbing, different content only — kept `StatSparkCard`'s implementation (it had the richer feature set: delta indicator, configurable tone/width). Pages that used `InvestmentGrowthCard`'s self-simulating fallback now generate their own series via `useLiveSeries` and pass it in explicitly, same as every other card on those pages. |
| `TransactionListCard` + `LiveFeedCard` | `Feed1C1` | `TransactionListCard` was just `LiveFeedCard` with one fixed title/simulation preset. Kept `LiveFeedCard`'s implementation; the preset moved to where it's used (`src/lib/demoPresets.ts`) instead of staying a second named card. |

**Split (one card was secretly three):**

| Old name | New name(s) | What happened |
|---|---|---|
| `ChartVisualCard` | `BarChart3C1`, `LineChart1C1`, `Donut2C1` | Used to be one file switching between bar/line/donut renderers over the same dataset. Split into three separate cards per the one-name-per-thing rule — each still takes the same `points: {label,value,color?}[]` (1 connector; all three modes use the identical generic bundled-array shape, so none of them needed a different connector count). `Donut2C1` is a second donut design alongside `Donut1C2` (the former `PensionDonutCard`) — same underlying `LiveDonut` piece, different connector shape (1 bundled array vs. a slice array + a separate balance readout). |

**Compliance fix (a subcomponent existing without its own card):** `AnimatedNumber`, `LiveBadge`,
`LiveBars`, `LiveSparkline`, `LiveDonut`, `LiveGauge` are no longer individually exported from
`src/components/cards/live/index.ts` — they were reachable on their own, which breaks the "a
subcomponent never exists without its own card" rule from the section above. They still exist as
files and are still used internally by the cards built on top of them; they're just not part of the
library's public surface anymore.

**Verification:** `npx tsc -b` passes clean. Checked both `/library` and `/` (Home) in the browser
after the full pass — every renamed/merged/split card renders with live data flowing, no console
errors, no broken imports. One unrelated pre-existing type bug was caught and fixed along the way
(`HoverButtons`'s `BaseButtonProps.children` was required but `GlassBackButton` relies on a default
value for it — made it optional).

## Project renamed: fintech-ui-kit → Pause UI (2026-12-28)

The "to become `pause-ui`" plan mentioned at the top of this doc is now done, not just planned:

- `package.json` / `package-lock.json` `name` field: `fintech-ui-kit` → `pause-ui`.
- Page `<title>`: `fintech-ui-kit` → `Pause UI`.
- `localStorage` keys (theme, color overrides, typography) renamed to the `pause-ui-*` prefix in
  both `index.html`'s inline pre-paint script and the matching `STORAGE_KEY` constants in
  `ThemeProvider.tsx`, `palette.ts`, `typography.ts` — kept in sync across all four so saved
  preferences still round-trip correctly. Side effect: anyone with settings saved under the old
  `fintech-ui-kit-*` keys will see them reset to defaults once, since the new keys start empty.
- The GitHub repo (private, created a day earlier this same week at
  `github.com/zilleahmed-cloud/fintech-ui-kit`) was renamed to `pause-ui`; the local git remote URL
  was updated to match.
- The local folder on this machine was renamed from `fintech-ui-kit` to `pause-ui` to match. Only
  this existing checkout needed a manual rename — any future `git clone` of the renamed repo gets a
  `pause-ui` folder automatically, so the two-laptop setup stays consistent without extra steps.

## GitHub shortlist — reviewed, with verdicts (2026-12-31)

Earlier, a second shortlist (distinct from the Framer shortlist above) was researched from
GitHub-hosted component libraries, but work pivoted to Framer at the time and these were never
logged or acted on. Reviewed now, with a verdict per item:

- **React Bits** (`reactbits.dev`) — animated primitives, not a full system. Look/learn only.
- **Motion-Primitives** (`motion-primitives.com`) — same category as React Bits, simpler
  component-sized pieces. Look/learn only.
- **HeroUI** (`heroui.com`) — a complete, modern library with a contemporary look. **Candidate to
  use** — this is the one to pull from for the Display layer (see Container vs. Display split
  below).
- **Mantine** (`mantine.dev`) — "a nice system, but wasn't really explanative." Lukewarm, not
  selected.
- **Chakra UI** (`chakra-ui.com`) — "too boxy and too primitive." Rejected.
- **Ant Design** (`ant.design`) — same verdict as Chakra, "too boxy and too primitive." Rejected.
- **shadcn/ui** (`ui.shadcn.com`), **Shadcn Space** (`shadcnspace.com/blocks`), **Shadcn Admin**
  (`shadcn-admin.netlify.app`) — "mostly website... everything in this section were UI." Rejected.
- **TailAdmin** (`tailadmin.com`), **AdminLTE** (`adminlte.io`) — "look like dashboards from 2016
  or 15... too generic." Rejected.

## Container vs. Display — the split that came out of reviewing both shortlists (2026-12-31)

Reviewing the GitHub shortlist against the Framer one produced a concrete split for how new
components get built from here:

- **Container** — this kit's own custom scroll/motion layer (the `sections/` page components,
  e.g. `StickyCardStack`, `ScrollOrbitGallery`). The plan is to keep growing this family with
  genuinely distinct mechanics, not reskins of the same one.
- **Display** — the actual content/data shown inside a container's slots. For this layer, pull
  from **HeroUI** and skin it to this kit's tokens, instead of hand-building everything from
  scratch the way the existing cards were built.

HeroUI has not been added as a dependency yet — absorption from it hasn't started.

## Library site restructured into one page per category (2026-12-31)

The single `/library` page (every category stacked on one long scroll) was split into its own
route per category, so the site scales as more categories get absorbed (from HeroUI and elsewhere)
instead of growing one page indefinitely:

- `/library` — index, links out to each category.
- `/library/cards`, `/library/navigation`, `/library/buttons`, `/library/primitives`,
  `/library/sections` — one page per existing section heading from the old page, unchanged
  content, just split apart. `sections/` page-showcases (`ScrollOrbitGallery`, `StickyCardStack`)
  now sit under `/library/sections`.
- New files under `src/pages/library/`: `LibraryIndex.tsx`, `CardsPage.tsx`, `NavigationPage.tsx`,
  `ButtonsPage.tsx`, `PrimitivesPage.tsx`, `SectionsPage.tsx`, `LibrarySubNav.tsx` (the tab strip
  shown on every category page), and `shared.tsx` (the `Card`/`NavSample`/`SectionHeading`
  helpers and the `LibraryPageShell` wrapper, factored out of the old single-file page).
- The old `src/pages/LiveDataLibrary.tsx` is removed — fully replaced by the files above.
- The main `Navbar`'s "Library" link now matches on `pathname.startsWith("/library")` instead of
  an exact match, so it stays highlighted across every category sub-page.

### Built: Waitlist Form → `MultiStepForm1C1` (2026-12-31)

Source: [Waitlist Form](https://www.framer.com/marketplace/components/waitlist-form/) (free Framer
marketplace component, live preview `multistepwaitlistform.framer.website`). Per instruction, only
the form mechanic was taken — none of the source's visual styling (its dark gradient background,
its exact colors/fonts) carried over; it's skinned entirely in this kit's own tokens.

Mechanic verified live, step by step, before rebuilding:
- Segmented progress bar (one filled segment per completed step) + an eyebrow pill + "n / total"
  counter, both per-step.
- Step 1 — plain fields (text/email), no gating.
- Step 2 — single-select card grid (2-col), radio-dot indicator, Continue disabled until a card is
  chosen.
- Step 3 — multi-select chip row, live "n selected" counter, selecting an "Other"-type chip reveals
  an animated free-text input beneath the chips.
- Step 4 — read-only summary pulling forward every previous answer, optional extra fields, a
  required consent checkbox gating the submit button.
- Success state — checkmark, confirmation message, a reset ("start over") action.

Built as a generic, config-driven primitive — `src/components/primitives/MultiStepForm1C1/` — not
hardcoded to waitlist copy: a `steps` array of four step-type shapes (`fields` / `single-select` /
`multi-select` / `summary`), each step typed by a discriminated union (`FormStepDef`). Demoed on
`/library/primitives` with the original's own copy as the demo config (in the page, not the
component — keeps the primitive itself topic-agnostic). Verified end-to-end in the browser:
per-step gating, the "Other" reveal, consent-gated submit, and the success state all work.

## Observed, not yet absorbed: Openbrief (2026-12-31)

[`ovo-openbrief.framer.website`](https://ovo-openbrief.framer.website/) — a one-page
strategy/operations advisory site, observed in full (scrolled start to finish) but nothing decided
yet on what (if anything) to pull from it. Notable patterns seen, for reference when a decision is
made:

- **Hero with a floating availability/status card** overlaid on a full-bleed landscape photo —
  avatar stack, an "OPEN" status pill, availability copy, a "Start a conversation" link with a
  circular arrow-icon button. Not something already in this kit.
- **Scroll-linked text reveal** — a paragraph/heading's words progressively darken (opacity) as the
  page scrolls, continuously tied to scroll position rather than a one-time fade-up trigger. Used
  repeatedly through the page (intro paragraph, a section headline, "How we work" headline) — reads
  as the site's one consistent signature motion device (a genuine "track component" candidate per
  the category above), and is a different mechanic from the generic scroll-reveal fade-up already
  ruled out earlier in the stacking-card research.
- **Stacked alternating light/dark "service" cards** — full-width cards (3 seen) with icon circle,
  index number (01./02./03.), title, description, and a row of tag pills.
- **Stat band with vertical dividers**, used twice — once plain, once over a full-bleed dark
  textured photo background with small circular arrow-icon buttons under each stat.
- **A genuinely numbered 2×2 process grid** ("The first ninety days" — Diagnose/Decide/
  Mobilise/Embed, each with a day-range and description) — a real sequence, not a decorative
  01/02/03 label.
- Grayscale trusted-by logo strip, blog/insight teaser cards with category tags, a closing full-bleed
  CTA band matching the hero's visual treatment.

## Audited: Nubo + Openbrief `/about` (2026-12-31)

Full element audit of [`nubo.framer.website`](https://nubo.framer.website/) (home page) and
[`ovo-openbrief.framer.website/about`](https://ovo-openbrief.framer.website/about), done
section-by-section with the user giving a take/skip verdict on each. Verdicts below; nothing built
yet — this is the list to work from next.

**Nubo — priority mechanics (what the user specifically asked to look at):**
- **Page-to-page transition — TAKE.** Confirmed via DOM inspection to be a client-side route swap,
  not a reload: opening the nav menu then clicking a link left the menu open over the new page's
  content, which only happens if content is swapped in place. No wipe/fade layered on top — the
  "transition" is just a clean instant swap with no reload flicker.
- **Nav bar open/close — TAKE.** Not a side-drawer. A centered pill (measured closed: 190×52px)
  grows in place into a tall panel (measured open: 374×700px), both sharing the same horizontal
  midpoint and top edge — reads as the pill itself expanding/shrinking, not a menu appearing over
  content. Open panel: logo + close (✕) at top, plain vertical link list, divider, repeated content
  (countdown), tagline footer.

**Nubo — homepage sections:**
- Hero (full-bleed photo/video, eyebrow badge, one-italic-word headline, two CTA pills, client-logo
  strip) — **TAKE**
- Capabilities carousel (center-focused, next card peeks, play/pause + segmented autoplay progress
  bar) — **TAKE**
- Repeating use-case "story" card (labeled full-bleed photo → headline → body → divider → caption →
  "Read the story →") — **TAKE**
- Live stat card (label row, odometer-style count-up number, description, footer row with sample
  size + status) — **TAKE**
- FAQ accordion toggle icon (`⋮` instead of chevron/plus) — **TAKE**
- Materials/spec section (2-line headline, tag pills, label/value spec table, exploded-parts photo)
  — **TAKE**
- Fabric gallery (large image + thumbnail strip + dot pagination, swatch/spec-sheet pill CTAs) —
  **TAKE**
- Pricing (integrations logo marquee, 3 tier cards incl. "MOST POPULAR", small circular photo per
  tier, price, pill badge, bullet list, "CHOOSE PLAN" pill) — **TAKE**
- Testimonial card (star rating + score, quote, divider, avatar + status pill, name/location) —
  **TAKE**
- Footer (giant faded outline wordmark, 3-column link list, newsletter signup, copyright bar) —
  **SKIP**

**Openbrief `/about` sections:**
- Hero (breadcrumb, italic-word headline, 3 stacked stat rows in one card, then a separate full-bleed
  image with a floating pill badge overlapping its corner) — **TAKE**
- Scroll-reveal narrative headline (progressive word-by-word fade tied to scroll position) — **SKIP**
- Vertical timeline (dot + oversized grey year number + bold milestone title + grey description,
  latest entry's dot colored differently as "current") — **TAKE**
- Leadership grid (2-col black-and-white portraits, circular LinkedIn-icon badge overlaid
  bottom-right, name/role below) — **SKIP**
- Offices list (stacked location cards: status pill + timezone code + city name + divider + address +
  email; HQ card styled dark/inverted to stand out from the light ones) — **TAKE**
- Careers block (single dark rounded panel: headline + subcopy + lime CTA pill + caption, full-bleed
  photo filling the bottom of the same panel) — **SKIP**
- Closing CTA → footer (full-bleed photo carries through with no hard break into the footer content,
  ending in a giant outline wordmark) — **TAKE.** Needs a moody landscape-style photo; pause-ui has no
  real photography in the kit yet, so build it with the existing `MediaPlaceholder` primitive standing
  in for the shot (same pattern already used in `ScrollOrbitGallery`), swapped for a real image later.

Shared patterns noticed across both sites, independent of the per-section verdicts above: one
italicized word per headline for emphasis, floating pill badges overlapping photos, and a giant
wordmark closing out the footer.

## Built: all 15 "TAKE" patterns from the Nubo + Openbrief audit (2027-01-01)

Every pattern marked **TAKE** above is now built and wired into the library. Nothing from the
reference sites was copied directly — each is rebuilt from the behavioral/visual notes in the audit
above, in this kit's own tokens and conventions.

**Track components** (new category, first entries — see "Track components" section earlier in this
doc, previously concept-only):
- `PageTransition1C1` (`src/components/track/PageTransition1C1/`) — the page-to-page transition
  mechanic. Demonstrated with mock pages rather than wired into the real site router/Navbar (which
  would need a Layout+Outlet restructure touching every page — a separate decision, not bundled into
  this build). Wired into `/library/navigation`, new "Track components" subsection.

**Navigation:**
- `PillNav` gained a fourth variant, `variant="morph"` — the nav-bar pill-grows-into-panel mechanic,
  driven by Framer Motion's `layout` prop. Wired into `/library/navigation`.

**Sections** (`src/components/sections/`):
- `Hero2` — Nubo's full-bleed-photo hero (eyebrow, italic-word headline, two CTAs, logo strip).
- `Hero3` — Openbrief's hero (breadcrumb, italic-word headline, stacked stat-row card, floating badge
  over a full-bleed image).
- `SpecSection` — materials/spec section (headline, tag pills, spec table, photo).
- `CTAFooterBand` — closing CTA → footer, built with `MediaPlaceholder` standing in for the photo per
  the earlier photo-sourcing decision.
- `PricingSection2` (composes the new `PricingCard2`) — integrations marquee + 3 tiers incl.
  "MOST POPULAR".
- All wired into `/library/sections`, stacked below the existing `ScrollOrbitGallery`/`StickyCardStack`.

**Primitives** (`src/components/primitives/`):
- `Carousel2C1` — center-focused capabilities carousel: next card peeks, play/pause + segmented
  autoplay progress bar (new `animate-carousel-progress` CSS keyframe in `index.css`, not a
  framer-motion `animate`+`Infinity` loop, per the kit's "CSS keyframes for infinite/timed loops"
  convention).
- `Gallery1C1` — large image + thumbnail strip + dot pagination + swatch/spec-sheet pill CTAs.
- `Accordion1C1` gained a `toggleIcon?: "plus" | "dots"` prop — `"dots"` renders Nubo's `⋮` glyph
  (recolors on open, doesn't rotate) instead of the rotating `+`.
- All wired into `/library/primitives`.

**Cards** (`src/components/cards/`):
- `Story1C1` — repeating use-case story card (photo → headline → body → divider → caption → "Read
  the story →").
- `Testimonial1C1` — single testimonial card (star rating + score, quote, avatar + status pill).
- `Stat1C1` (`cards/live/`) — live stat card (label row, `AnimatedNumber` count-up, description,
  footer row with sample size + status).
- `Timeline2C1` (`cards/live/`) — vertical year timeline, oversized grey year numbers, current entry
  marked. Distinct from `Timeline1C1` (a horizontal stage-to-stage track) — different enough shape to
  warrant a second variant rather than a prop on the first.
- `Directory2C1` — stacked offices list (status pill, timezone, address, email; HQ styled
  dark/inverted). Distinct from `Directory1C1` (a tabbed single-location switcher) for the same
  reason as the timeline above.
- `PricingCard2` — pricing tier with a circular photo, a badge, and a pill CTA. Sibling to
  `PricingCard`, not a variant of it (different composition), matching how that family was already
  named before the `<Function><Variant>C<Connector>` scheme existed.
- All wired into `/library/cards`.

Nothing here was auto-wired into the real `Home.tsx` or the site's actual `Navbar`/router — every new
piece lives in the library pages for review first, same as `MultiStepForm1C1` before it. Verified with
`tsc --noEmit` (clean) and live in the browser across `/library/navigation`, `/library/primitives`,
`/library/cards`, `/library/sections`, in both dark and light mode, with no console errors.

## Color system: HeroUI fusion — auto-derived accent states (2027-01-01)

Prompted by liking HeroUI's color management. Checked their actual docs rather than assume: their
v3 web Theme Builder does *not* auto-generate a whole palette from one color (their own guide tells
you to generate a 50–900 shade range with an external tool and paste it in). What HeroUI Native does
have: pick one **accent** base color and its hover/subtle-background/focus states derive from it
automatically — one color generating its own states, not one color changing unrelated semantic
colors. That narrower, confirmed behavior is what got fused in.

- `src/lib/colorFlip.ts` — new `deriveAccentStates(base)`: same hue/saturation as the input, with
  `hover` (lightness −8), `active` (lightness −16), `subtle` (same RGB, alpha 0.14, for tinted
  backgrounds), `focus` (same RGB, alpha 0.45, for a focus-ring glow). Pure function, no new
  dependency — reuses the HSL math already in that file for `flipLightness`.
- `src/lib/palette.ts` — `applyOverrides` now computes `deriveAccentStates` for all three accents on
  every call (not just overridden ones) and pushes `--color-{accent}-hover/-active/-subtle/-focus` to
  `:root` alongside the existing base `--color-{accent}` var. Runs through the same path as before
  (`ThemeProvider`'s mount effect), so the derived vars are live site-wide, not just on the Colors
  page.
- `src/pages/ColorManagement.tsx` — the accent section's `SwatchRow` became `AccentRow`: one editable
  base swatch, same as before, plus a read-only strip of the four derived swatches underneath so the
  "pick one, the rest follow" behavior is visible. Verified live: changing Amber's base color
  recomputes all four derived swatches instantly; "Reset to defaults" correctly restores
  `--color-amber` to `#f5a35c`.
- Deliberately **not** changed: the role-color side (`ink`/`surface`/`line`/etc.) and the
  dark/light-flip mechanic — those already work and weren't part of what prompted this. No new CSS
  variables were added to the Tailwind `@theme` block; the derived vars are plain `:root` custom
  properties, consistent with how the rest of the kit already reads colors via
  `var(--color-amber)`-style arbitrary values rather than Tailwind utility classes.
- HeroUI itself was not installed; nothing here depends on it as a dependency.
- `tsc --noEmit` clean. No console errors on `/colors` in the browser.

## UI Kit: HeroUI free-component absorption (2027-01-01)

The user asked to absorb HeroUI "completely," not just the grid/color pieces above — those were the
two things called out by name, not the whole scope. This section is the rest: every **free-tier**
component from HeroUI v3's catalog (`heroui.com/en/docs/react/components`), studied and rebuilt in
this kit's own tokens. **HeroUI was never installed as a dependency** — no `@heroui/react`, no
`react-aria`, nothing. All **Pro-tier** components were excluded outright (no public source to study —
examples: `DataGrid`, `Kanban`, the `AreaChart`/`BarChart`/etc. family, every AI-chat component,
`Agenda`, `Timeline`, `Map`, `Widget`). This is application/form UI — a different register from the
kit's existing marketing-page cards/sections — so it got its own plain-PascalCase naming (no
`<Function><Variant>C<Connector>` suffixing) and its own top-level area.

New category, `src/components/ui-kit/`, 15 subfolders, ~73 components total:

- **buttons** (5) — `Button`, `ButtonGroup`, `CloseButton`, `ToggleButton`, `ToggleButtonGroup`.
- **forms** (16) — `Label`, `Description`, `ErrorMessage`, `FieldError`, `Fieldset`, `Input`,
  `TextField`, `InputGroup`, `InputOTP`, `TextArea`, `NumberField`, `SearchField`, `Checkbox`,
  `CheckboxGroup`, `RadioGroup`, `Form`.
- **date-time** (6) — `Calendar`, `RangeCalendar`, `DateField`, `TimeField`, `DatePicker`,
  `DateRangePicker`. Built on a shared `dateUtils.ts` (month-grid math, no date library dependency).
- **navigation** (7) — `Disclosure`, `DisclosureGroup`, `Accordion` (built on the first two),
  `Breadcrumbs`, `Link`, `Pagination`, `Tabs`.
- **overlays** (7) — `Modal`, `AlertDialog` (built on `Modal`), `Drawer`, `Sheet`, `Popover`,
  `Tooltip`, `Toast` (+ `ToastProvider`/`useToast`). Share `useFocusTrap`/`useClickOutside` from
  `src/components/ui-kit/shared/`.
- **collections** (3) — `ListBox`, `Dropdown`, `TagGroup`.
- **controls** (2) — `Switch`, `Slider`.
- **feedback** (6) — `Alert`, `ProgressBar`, `ProgressCircle`, `Meter`, `Spinner`, `Skeleton`. Spinner
  and Skeleton use CSS `@keyframes` (`.pui-animate-spin`, `.pui-skeleton` in `index.css`), not
  framer-motion `animate`+`Infinity`, per the kit's infinite-loop convention.
- **layout** (4) — `Card`, `Separator`, `Surface`, `Toolbar`. Nested as `ui-kit/layout/` (not
  `components/layout/`, which already holds `Navbar`/`Footer`) to avoid a name collision.
- **media** (2) — `Avatar` (initials fallback), `AvatarGroup`.
- **pickers** (3) — `Select`, `ComboBox` (searchable, must pick from the list), `Autocomplete` (free
  text, any value can be committed — the distinction between the two is deliberate).
- **typography** (2) — `Kbd`, `Typography`.
- **data-display** (3) — `Badge`, `Chip`, `Table` (click-to-sort headers).
- **colors** (6) — `ColorSwatch`, `ColorSwatchPicker`, `ColorField`, `ColorSlider` (hue),
  `ColorArea` (saturation/lightness, pointer-drag), `ColorPicker` (the composite of the three). Reuses
  `parseColor` from `lib/colorFlip.ts`; not connected to the accent-state system from the section
  above, since this is a generic reusable color-input widget, not the kit's own token editor.
- **utilities** (1) — `ScrollShadow`.

A few (`Label`, `Separator`, `Description`) are intentionally a few lines each — HeroUI's own
equivalents are similarly thin; padding them out would be artificial.

Wired into a new, separate route namespace: `/ui-kit` (index, mirrors `LibraryIndex`'s card-grid) and
`/ui-kit/<category-slug>` (one page per category, in `src/pages/ui-kit/`), with a `UiKitSubNav`
mirroring `LibrarySubNav`, reusing `Card`/`SectionHeading` from `library/shared.tsx`. Added a "UI Kit"
link to the real `Navbar`. Nothing in `Home.tsx` or any existing `/library/*` page was touched.

**Verification:**
- `tsc --noEmit` — clean on the first pass except one real bug, described next.
- **Bug found and fixed**: `OverlaysPage` and `CollectionsPage` initially called `useToast()` in the
  page component's own body, with `ToastProvider` supplied one level down inside `UiKitPageShell`.
  Since a hook can only read context from an actual ancestor in the render tree, and the page
  component itself sits *above* `UiKitPageShell` (and therefore above `ToastProvider`) despite being
  textually wrapped around it, this threw `useToast must be used within a ToastProvider` — caught live
  in the browser (blank page, console error), not by `tsc`. Fixed by splitting each into an outer
  shell-only component and an inner `*PageContent` component that actually calls the hook, so the
  consumer is a true descendant of the provider. Re-verified clean after the fix.
- Spot-checked `/ui-kit`, `/ui-kit/forms`, `/ui-kit/overlays`, `/ui-kit/colors`, `/ui-kit/date-time` —
  dark and light mode, no console errors.
- Exercised real interactions, not just static rendering: opened `Modal` and confirmed focus
  auto-moved to its Close button; pressed Escape and confirmed the modal closed **and focus returned
  to the "Open modal" trigger** (the focus-restore half of `useFocusTrap`, specifically checked via
  `document.activeElement`); fired a `Toast` and saw it render; dragged/clicked inside `ColorArea` and
  confirmed the cursor handle moves to the clicked point.
- Searched for the Tailwind arbitrary-value interpolation bug class (a dynamically-built
  `` `bg-[var(--color-${tone})]` `` string, which Tailwind's static scanner can't pick up) across every
  new file — found and fixed one instance in `Badge.tsx` (converted to a static `Record` lookup, same
  pattern already used everywhere else), then grepped the whole new tree to confirm no second instance.
- Also caught and fixed two literal `\u2013`/`\u00b0`-style escape sequences typed directly into JSX
  attribute strings (JSX attributes don't process JS escape sequences, so they'd have rendered as
  literal backslashes) — replaced with plain words.

## Navbar restructure: every absorbed category is now a top-level page (2027-01-02)

The previous section absorbed HeroUI's catalog under one `/ui-kit` navbar link, with the 15
categories living as a secondary tab row underneath it. The project owner corrected this: these
categories are Pause's own elements now, not "HeroUI's section hosted inside Pause," so they
shouldn't be sub-elements of one umbrella link — each belongs at the same level as `Library` or
`Colors`. Two categories already had a same-named home (`Colors`, `Typography`), so those merge into
the existing pages instead of getting a separate link.

**What changed:**
- `/ui-kit` (the index) and the `UiKitSubNav` tab strip are gone — deleted, not hidden.
- **Colors** category (`ColorSwatch`, `ColorSwatchPicker`, `ColorField`, `ColorSlider`, `ColorArea`,
  `ColorPicker`) merged into `/colors` (`ColorManagement.tsx`) as a new "Color pickers & swatches"
  section, below the existing role/accent editors. `ColorsCategoryPage.tsx` deleted.
- **Typography** category (`Kbd`, `Typography`) merged into `/typography`
  (`TypographyManagement.tsx`) as a new "Typography primitives" section, below the live type-scale
  editor. `TypographyCategoryPage.tsx` deleted.
- The remaining 13 categories are now flat top-level routes, same slugs as before minus the
  `/ui-kit` prefix: `/buttons`, `/forms`, `/date-time`, `/navigation`, `/overlays`, `/collections`,
  `/controls`, `/feedback`, `/layout`, `/media`, `/pickers`, `/data-display`, `/utilities`. The page
  *files* stay under `src/pages/ui-kit/` (folder organization, not user-facing) — only the URLs and
  the navbar changed.
- `Navbar.tsx`'s `pageLinks` now lists 17 entries: `Library`, the 13 category links, `Colors`,
  `Typography`, `History`. That's too many for one row, so the desktop nav (`lg:flex`, ≥1024px) now
  wraps (`flex-wrap`, tighter `gap-x-5 gap-y-2.5`, `text-xs` instead of `text-sm`, capped at
  `max-w-[820px]` so it wraps predictably instead of stretching the header). Checked at 1920/1440/
  1280/1024px — wraps to 2–3 short rows at every width, stays readable, no overlap with the theme
  toggle. The mobile slide-down menu needed no change — it already renders links in a scrollable
  column.
- Remaining "HeroUI" branding removed from user-facing copy: the old `/ui-kit` index description,
  an Accordion demo FAQ item ("Is HeroUI a dependency?"), and a `Link` demo that pointed at
  `heroui.com`. The factual research notes already in this doc (where the component set came from)
  are left as-is — that's internal history, not something a visitor sees.
- **Found and fixed one real inconsistency while doing this**: `Dropdown`'s `trigger` prop took a
  static `ReactNode` and wrapped it in Dropdown's *own* `<button>`, while the structurally-identical
  `Popover`'s `trigger` was already a render-prop that hands the caller's element the open-state
  wiring directly. Used as documented (`<Dropdown trigger={<Button>Actions ▾</Button>}>`), this
  produced an invalid nested `<button><button>…` in the DOM — a real bug, not just a style
  mismatch. Fixed by changing `Dropdown`'s `trigger` to the same render-prop shape as `Popover`
  (`(props) => ReactNode`) and updating its one call site in `CollectionsPage.tsx`. Checked
  `DatePicker`/`Select`/`ComboBox`/`Autocomplete` for the same pattern — they all render their own
  single native `<button>` with no caller-supplied trigger, so they were never at risk.

**Verification:** `tsc --noEmit` clean; grepped for `UiKitIndex`, `UiKitSubNav`,
`ColorsCategoryPage`, `TypographyCategoryPage`, and the literal route `/ui-kit` — nothing left
referencing any of them. Browsed every one of the 13 new top-level routes plus `/colors` and
`/typography` in both themes — zero console errors, merged sections render and their inputs work
(swatch picker selects, color field commits on blur, slider drags).

## Page shell: a new, higher layer than "Page component" (2027-01-02)

A related but distinct gap: every routed page in this app hand-rolls its own
`ThemeProvider`/`Navbar`/column wrapper inline. The owner asked for this to be named and
centralized — a small set of reusable **page shells**, one per actual container *shape* already in
use, with real pages retrofitted to render through the matching shell.

**This is not the same thing as a "Page component"** (the term already locked in above, where e.g.
Home's `Hero`/`CTABanner`/`PricingSection` are each one page component). A page component is an
*internal section* of a page. A **page shell** is the layer above that — the outer container behind
a navbar link, the thing that decides "is this page a hero, a settings form, or a catalog grid,"
before any of its internal sections are considered. Home is built directly from a sequence of page
components and doesn't go through a page shell at all — it's the one page with no repeated shape to
extract (see below).

**Only two shapes are actually repeated in this codebase** (a third, "hero image + title + text," is
not — see Home, below):

- **`GridPageShell`** (`src/components/shells/GridPageShell.tsx`) — wide (1280px): a title +
  description, then a grid/catalog body. Used by `LibraryIndex`, every `/library/*` sub-page (via
  `LibraryPageShell`, which adds `LibrarySubNav` on top of this shell), and all 13 top-level
  UI-Kit-category pages (via `UiKitPageShell`, which adds a `ToastProvider` on top of this shell).
- **`TitlePageShell`** (`src/components/shells/TitlePageShell.tsx`) — narrow (900px): a title +
  description, then a freeform settings-style body, no grid. Used by `ColorManagement`,
  `TypographyManagement`, `ProjectHistory`.

Both shells are deliberately *chrome-only* — `ThemeProvider` + `Navbar` + the column wrapper — with
no `title`/`description` props. Two of the three `TitlePageShell` pages need their description text
to reflect live state (`ColorManagement` shows the current theme name; it's computed by a hook that
must run *inside* `ThemeProvider`, so it can't be computed by whatever calls the shell from outside).
Keeping the header markup page-authored avoids fighting that, and keeps this a pure, zero-risk
structural extraction — nothing changed visually on any of the three narrow pages; removing the
category sub-nav from the 13 wide pages is the one intentional visual change, and it's covered by
the navbar restructure above, not by this shell extraction itself.

**`Home.tsx`** was deliberately left alone. It's a single-page sequence of ~12 page-component
sections (`Hero`, `LogoStrip`, `BankConfidenceSection`, …), each managing its own full-bleed layout
with no shared column constraint — there's no second "hero + text" page anywhere else in the app to
deduplicate against, so wrapping it in a new shell used nowhere else would just be inventing a shape,
not extracting a real one.

**Verification:** `tsc --noEmit` clean. Browsed `/library`, `/library/cards`, `/colors`,
`/typography`, `/history`, and several of the 13 promoted pages in both themes — confirmed the three
`TitlePageShell` pages render pixel-identical to before (same classes, same markup, just moved
behind the shell), and the `GridPageShell` pages render correctly with the sub-nav/tab-row gone.

## Data contracts audit: the ~73 absorbed UI Kit components (2027-01-02)

Audit against the "Data contracts — standardized by signal count" rule locked in above, extended to
every component under `src/components/ui-kit/**` (the 14 original cards were already audited in the
"Signal count audit" section). Read every `Props` interface; for components with no named interface
(pure HTML-attribute pass-throughs), read the implementation directly.

**Headline finding: the existing build was already disciplined.** Every value-bearing control uses
`value`/`checked`/`selected` in, `onChange(value)` out — zero exceptions across 20+ components
(`Switch`, `Slider`, all 6 date/time components, all 3 pickers, all 6 color components, `ListBox`,
`Pagination`, `Tabs`, `Checkbox`, `CheckboxGroup`, `RadioGroup`, `NumberField`, `SearchField`,
`InputOTP`, `ToggleButton`, `ToggleButtonGroup`). Dismiss-style actions are each named for the
specific thing they do, not routed through one generic handler — `onRemove` (remove an item from a
collection: `TagGroup`, `Chip`), `onDismiss` (dismiss a persistent banner: `Alert`), `onClose` (close
an overlay: `Modal`/`Drawer`/`Sheet`/`AlertDialog`/`Popover`), `onConfirm` (the destructive half of
`AlertDialog`, correctly separate from its own `onClose`) — which is exactly the rule's own
`onSelect`/`onDismiss` example, applied consistently.

**One real inconsistency found and fixed:** `Dropdown`'s `trigger` shape vs. `Popover`'s — see the
navbar-restructure section above. Fixed to a single shared render-prop shape.

**One thing that looks like an inconsistency but isn't, documented so it doesn't get "fixed" by
mistake later:** `TextField` has a convenience `error?: string` prop (single message, for the common
case), while the standalone `FieldError` primitive takes `errors?: string[]` (multiple messages, for
hand-composed fields built from `Label`+`Input`+`FieldError` directly, e.g. `NumberField`/
`SearchField`/`RadioGroup`/`CheckboxGroup`, none of which have their own `error` shortcut). This is
an intentional two-tier design — a simple default field vs. an advanced composable primitive — not a
gap.

Per-category signal count (signals in → signals out; "—" means none, by design — pure presentational
or structural pieces):

| Buttons | In → Out |
|---|---|
| `Button`, `CloseButton` | native button attrs → native `onClick` |
| `ButtonGroup` | `children` → — |
| `ToggleButton` | `pressed` → `onChange` |
| `ToggleButtonGroup` | `selected` → `onChange` |

| Forms | In → Out |
|---|---|
| `Label`, `Description`, `ErrorMessage`, `Input`, `TextArea`, `Form`, `Fieldset`, `InputGroup` | native attrs / `children` → — (pass-throughs, no named `Props` interface needed) |
| `FieldError` | `errors` → — (display-only) |
| `TextField` | native input attrs + `label`/`description`/`error` → native `onChange` |
| `InputOTP`, `NumberField`, `SearchField` | `value` → `onChange` |
| `Checkbox` | `checked` → `onChange` |
| `CheckboxGroup`, `RadioGroup` | `selected`/`value` → `onChange` |

| Date & Time | In → Out |
|---|---|
| `Calendar`, `RangeCalendar`, `DateField`, `TimeField`, `DatePicker`, `DateRangePicker` | `value` → `onChange` (all six, no exceptions) |

| Navigation | In → Out |
|---|---|
| `Accordion`, `DisclosureGroup`, `Disclosure` | `items`/`children` → — (expand state is local UI, nothing external needs to know) |
| `Breadcrumbs` | `items` → — (navigation happens via each item's own `href`/`renderLink`) |
| `Link` | native anchor attrs → native `onClick` |
| `Pagination` | `page` → `onChange` |
| `Tabs` | `selected` → `onChange` |

| Overlays | In → Out |
|---|---|
| `Modal`, `Drawer`, `Sheet` | `open` → `onClose` |
| `AlertDialog` | `open` → `onClose` + `onConfirm` (two distinct actions, correctly separate) |
| `Popover` | `trigger` (render prop) → — (self-contained open state) |
| `Tooltip` | `content` → — (hover/focus-driven) |
| `Toast` | `useToast().show(message, options)` — an imperative call-site action, not a props signal |

| Collections | In → Out |
|---|---|
| `ListBox` | `selected` → `onChange` |
| `Dropdown` | `items` (each with its own `onSelect`) + `trigger` (render prop, **fixed this pass**) → per-item `onSelect` |
| `TagGroup` | `items` → `onRemove` |

| Controls | In → Out |
|---|---|
| `Switch`, `Slider` | `checked`/`value` → `onChange` |

| Feedback | In → Out |
|---|---|
| `Alert` | `children` → `onDismiss` (optional) |
| `ProgressBar`, `ProgressCircle`, `Meter` | `value` → — (pure readouts) |
| `Spinner`, `Skeleton` | — → — (pure presentational) |

| Layout | In → Out |
|---|---|
| `Card`, `Separator`, `Surface`, `Toolbar` | `children`/layout props → — (structural, not data-bound, by design for this whole category) |

| Media | In → Out |
|---|---|
| `Avatar` | `name`/`src` → — |
| `AvatarGroup` | `people` → — |

| Pickers | In → Out |
|---|---|
| `Select`, `ComboBox`, `Autocomplete` | `value` → `onChange` |

| Typography | In → Out |
|---|---|
| `Kbd`, `Typography` | `children` → — (pure presentational) |

| Data Display | In → Out |
|---|---|
| `Badge` | `children`/`tone` → — |
| `Chip` | `children` → `onRemove` (optional) |
| `Table` | `columns` + `rows` → — (sorting is internal state today; no caller needs server-side sort yet) |

| Colors | In → Out |
|---|---|
| `ColorSwatch` | `color` → — (display-only) |
| `ColorSwatchPicker`, `ColorField`, `ColorSlider`, `ColorArea`, `ColorPicker` | `value`/hue-saturation-lightness → `onChange` |

| Utilities | In → Out |
|---|---|
| `ScrollShadow` | `children` → — |

**Verification:** `tsc --noEmit` clean after the `Dropdown` fix. Re-exercised the changed path live:
opened the `Dropdown` menu in `/collections`, confirmed the trigger button renders as a single
`<button>` (no nesting) via the browser's accessibility tree, and confirmed Up/Down/Enter/Escape
still work and each item's action still fires.
