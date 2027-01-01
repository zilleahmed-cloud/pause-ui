import { Deck1C1 } from "../../components/primitives/Deck1C1/Deck1C1";
import { Cycle1C1 } from "../../components/primitives/Cycle1C1/Cycle1C1";
import { ThemeSwitcher } from "../../components/primitives/ThemeSwitcher/ThemeSwitcher";
import { Tiles1C1 } from "../../components/primitives/Tiles1C1/Tiles1C1";
import { Accordion1C1 } from "../../components/primitives/Accordion1C1/Accordion1C1";
import { Accordion2C1 } from "../../components/primitives/Accordion2C1/Accordion2C1";
import { Badge1C1 } from "../../components/primitives/Badge1C1/Badge1C1";
import { Carousel2C1 } from "../../components/primitives/Carousel2C1/Carousel2C1";
import { Gallery1C1 } from "../../components/primitives/Gallery1C1/Gallery1C1";
import { MultiStepForm1C1, type FormStepDef } from "../../components/primitives/MultiStepForm1C1/MultiStepForm1C1";
import { Card, SectionHeading, LibraryPageShell } from "./shared";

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

const expandCards = [
  { id: "a", title: "For Teams", description: "Coordinate work across a growing team.", ctaLabel: "Explore", tone: "amber" as const },
  { id: "b", title: "For Founders", description: "Move fast without losing track of detail.", ctaLabel: "Explore", tone: "coral" as const },
  { id: "c", title: "For Agencies", description: "Run multiple client engagements at once.", ctaLabel: "Explore", tone: "violet" as const },
];

const capabilities = [
  { id: "sense", label: "Sense", description: "Reads the room before you have to ask it to.", tone: "amber" as const },
  { id: "plan", label: "Plan", description: "Lays out the next step while you're still finishing this one.", tone: "coral" as const },
  { id: "adapt", label: "Adapt", description: "Changes course the moment something upstream shifts.", tone: "violet" as const },
];

const galleryItems = [
  { id: "weave", label: "Weave", tone: "amber" as const },
  { id: "knit", label: "Knit", tone: "coral" as const },
  { id: "twill", label: "Twill", tone: "violet" as const },
];

const faqDots = [
  { question: "Can I cancel anytime?", answer: "Yes — no lock-in, no fees for leaving." },
  { question: "Is there a free trial?", answer: "14 days, no credit card required." },
];

const reviewList = [
  { name: "Priya Shah", rating: 5, quote: "Rolled this out to the whole team in an afternoon." },
  { name: "Jordan Lee", rating: 4, quote: "Exactly the kind of consistency we were missing." },
  { name: "Mia Chen", rating: 5, quote: "Our new hires ramp up noticeably faster now." },
];

const waitlistSteps: FormStepDef[] = [
  {
    type: "fields",
    id: "account",
    eyebrow: "Account setup",
    title: "Create your account",
    description: "Free for 14 days. No credit card required.",
    fields: [
      { kind: "text", name: "firstName", label: "First name", placeholder: "Alex" },
      { kind: "text", name: "lastName", label: "Last name", placeholder: "Morgan" },
      { kind: "email", name: "email", label: "Work email", placeholder: "alex@company.com" },
      { kind: "text", name: "company", label: "Company", placeholder: "Acme Inc." },
    ],
  },
  {
    type: "single-select",
    id: "role",
    eyebrow: "Your role",
    title: "What best describes you?",
    description: "We'll personalise your setup based on how you work.",
    name: "role",
    options: [
      { value: "founder", label: "Founder", description: "Building a product or startup" },
      { value: "designer", label: "Designer", description: "UX, product, or visual design" },
      { value: "engineer", label: "Engineer", description: "Frontend, backend, full-stack" },
      { value: "other", label: "Other", description: "Something else entirely" },
    ],
  },
  {
    type: "multi-select",
    id: "usecase",
    eyebrow: "Use case",
    title: "What are you here to do?",
    description: "Select all that apply — we'll tailor your experience.",
    name: "usecase",
    otherValue: "other",
    otherPlaceholder: "Describe your use case…",
    options: [
      { value: "projects", label: "Manage projects" },
      { value: "sales", label: "Track sales" },
      { value: "wiki", label: "Internal wiki" },
      { value: "other", label: "Other" },
    ],
  },
  {
    type: "summary",
    id: "review",
    eyebrow: "Final step",
    title: "Join the waitlist",
    description: "We're onboarding in batches — your spot is almost reserved.",
    summaryFields: [
      { label: "Name", name: "firstName" },
      { label: "Company", name: "company" },
      { label: "Role", name: "role" },
      { label: "Use cases", name: "usecase" },
    ],
    consentLabel: "I agree to receive product updates and early access emails. No spam — unsubscribe anytime.",
    submitLabel: "Join the waitlist",
  },
];

export function PrimitivesPage() {
  return (
    <LibraryPageShell>
      <SectionHeading title="Primitives" description="Interactive primitives that aren't cards and aren't navigation." />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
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

        <Card name="MultiStepForm1C1" description="Segmented progress, fields/single-select/multi-select/summary steps, success state." className="md:col-span-3">
          <MultiStepForm1C1 steps={waitlistSteps} successTitle="You're on the list" renderSuccess={(v) => <p>We'll email {(v.email as string) || "you"} when your spot opens up.</p>} />
        </Card>

        <Card name="Carousel2C1" description="Center-focused carousel: next card peeks, play/pause + segmented autoplay progress." className="md:col-span-2">
          <Carousel2C1 items={capabilities} />
        </Card>

        <Card name="Accordion1C1 (dots)" description="Same accordion, toggleIcon=&quot;dots&quot; — a ⋮ that recolors on open instead of rotating.">
          <Accordion1C1 items={faqDots} toggleIcon="dots" className="w-full" />
        </Card>

        <Card name="Gallery1C1" description="Large image + thumbnail strip + dot pagination, swatch/spec-sheet pill CTAs." className="md:col-span-3">
          <Gallery1C1 items={galleryItems} />
        </Card>
      </div>
    </LibraryPageShell>
  );
}
