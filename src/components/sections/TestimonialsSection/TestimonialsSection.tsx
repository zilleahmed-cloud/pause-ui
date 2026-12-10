import { SectionHeading } from "../SectionHeading/SectionHeading";
import { TestimonialCarousel } from "../../primitives/TestimonialCarousel/TestimonialCarousel";

const testimonials = [
  {
    name: "Liam Nguyen",
    quote:
      "The platform spotted subscription charges I didn't even remember signing up for. Canceling them was effortless, and I'm saving over $50 a month.",
  },
  {
    name: "Ava Torres",
    quote: "Setting up a virtual card for every vendor took minutes. My team finally has real spend visibility.",
  },
  {
    name: "Noah Kim",
    quote: "Same-day ACH actually means same day. International wires used to take a week — now it's hours.",
  },
  {
    name: "Mia Chen",
    quote: "The dashboard is the first finance tool our whole team actually opens every morning.",
  },
];

/** "Hear It From Our Customers" heading + testimonial carousel. */
export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-24">
      <SectionHeading align="left" title="Hear It From Our Customers" className="mb-12" />
      <TestimonialCarousel testimonials={testimonials} />
    </section>
  );
}
