import { FAQAccordion, type FAQItem } from "../../primitives/FAQAccordion/FAQAccordion";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";

const defaultFaqs: FAQItem[] = [
  {
    question: "Is there a limit for cashback I can earn?",
    answer: "No — cashback accrues on every eligible purchase with no monthly cap.",
  },
  {
    question: "Are there any account fees?",
    answer: "The Starter plan has no monthly fee; Professional is a flat $5/month.",
  },
  { question: "Why should I use this?", answer: "Because managing money should feel simple, not stressful." },
];

export interface FAQSectionProps {
  faqs?: FAQItem[];
}

/** Glowing brandmark tile + question accordion + "ask something" bar. */
export function FAQSection({ faqs = defaultFaqs }: FAQSectionProps) {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-24 md:grid-cols-[1fr_1.4fr]">
      <RevealOnScroll className="flex items-center justify-center rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] p-10">
        <div
          className="flex h-24 w-24 items-center justify-center rounded-2xl"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 30%, rgba(245,163,92,0.4), rgba(14,14,14,0) 70%)",
          }}
        >
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-white light:text-[#15140f]" fill="currentColor">
            <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
          </svg>
        </div>
      </RevealOnScroll>

      <div>
        <h2 className="text-left text-[length:var(--font-size-subheading)] font-extralight text-white light:text-[#15140f]">Frequently Asked Questions</h2>
        <FAQAccordion items={faqs} className="mt-6" />

        <div className="mt-8 flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-white/[0.04] p-2 pl-6 light:bg-black/[0.03]">
          <span className="flex-1 text-left text-sm text-white/50 light:text-black/50">
            Can&apos;t find the answer you&apos;re looking for?
          </span>
          <button className="shrink-0 rounded-full bg-gradient-to-b from-white to-[#d5d5d5] px-6 py-3 text-sm font-medium text-[#0c0c0c] shadow-[var(--shadow-raised)] light:from-[#1a1a1a] light:to-[#333] light:text-white">
            Ask Something
          </button>
        </div>
      </div>
    </div>
  );
}
