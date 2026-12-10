import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { PillButton } from "../../primitives/PillButton/PillButton";

/** Closing call-to-action: "Apply in under 10 minutes today!" */
export function FinalCTASection() {
  return (
    <RevealOnScroll className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h2 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-[#15140f]">Apply in under 10 minutes today!</h2>
      <p className="mt-3 text-[length:var(--font-size-body)] text-white/55 light:text-black/55">Join over 1,000 businesses already benefiting from this platform.</p>
      <PillButton variant="light" className="mt-6">
        Get Started
      </PillButton>
    </RevealOnScroll>
  );
}
