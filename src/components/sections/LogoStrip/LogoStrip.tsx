import { Marquee } from "../../primitives/Marquee/Marquee";

export interface LogoStripProps {
  logos?: string[];
}

const defaultLogos = ["Exon", "Elio", "Relax.", "Olab", "Attracts", "Nimbus", "Verto"];

/** Infinite-scrolling row of partner/client wordmarks. */
export function LogoStrip({ logos = defaultLogos }: LogoStripProps) {
  return (
    <section className="py-10">
      <Marquee
        items={logos}
        durationSeconds={30}
        renderItem={(logo) => (
          <span className="text-xl font-light text-white/35 grayscale light:text-black/35">{logo}</span>
        )}
      />
    </section>
  );
}
