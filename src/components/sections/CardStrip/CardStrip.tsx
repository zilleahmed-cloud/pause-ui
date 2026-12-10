import { Marquee } from "../../primitives/Marquee/Marquee";
import { CreditCard, type CreditCardProps } from "../../cards/CreditCard/CreditCard";

const defaultCards: CreditCardProps[] = [
  { name: "Jane Angle", tone: "coral" },
  { name: "Edward Collins", tone: "amber" },
  { name: "Robert Pastor", tone: "violet" },
  { name: "Liam Nguyen", tone: "coral" },
];

export interface CardStripProps {
  cards?: CreditCardProps[];
}

/** Infinite-scrolling row of card mockups, used above the footer. */
export function CardStrip({ cards = defaultCards }: CardStripProps) {
  return (
    <section className="py-10">
      <Marquee
        items={cards}
        durationSeconds={34}
        gapClassName="gap-6"
        renderItem={(card) => <CreditCard {...card} />}
      />
    </section>
  );
}
