import { MediaPlaceholder } from "../MediaPlaceholder/MediaPlaceholder";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface Hero3Stat {
  label: string;
  value: string;
}

export interface Hero3Props {
  breadcrumb?: string;
  titleBefore?: string;
  titleEmphasis?: string;
  titleAfter?: string;
  stats: Hero3Stat[];
  badgeLabel?: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  className?: string;
}

/** Breadcrumb, italic-word headline, 3 stacked stat rows in one card, then a separate full-bleed image with a floating pill badge. Distinct composition from `Hero`/`Hero2`. */
export function Hero3({
  breadcrumb = "Home / About",
  titleBefore = "Twenty years of",
  titleEmphasis = "quiet",
  titleAfter = "momentum",
  stats,
  badgeLabel = "Est. 2007",
  tone = "neutral",
  className,
}: Hero3Props) {
  return (
    <section className={cn("mx-auto max-w-5xl px-4 pb-20 pt-28", className)}>
      <RevealOnScroll className="text-left">
        <p className="text-xs uppercase tracking-wide text-white/40 light:text-black/40">{breadcrumb}</p>
        <h1 className="mt-4 max-w-2xl text-[length:var(--font-size-heading)] font-thin leading-[1.1] tracking-[-0.02em] text-white light:text-[#15140f]">
          {titleBefore} <em className="italic">{titleEmphasis}</em> {titleAfter}
        </h1>
      </RevealOnScroll>

      <RevealOnScroll
        delay={0.1}
        className="mt-10 divide-y divide-[var(--color-line)] rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)]"
      >
        {stats.map((s) => (
          <div key={s.label} className="flex items-center justify-between px-6 py-5 text-left">
            <span className="text-sm text-white/55 light:text-black/55">{s.label}</span>
            <span className="text-2xl font-light text-white light:text-[#15140f]">{s.value}</span>
          </div>
        ))}
      </RevealOnScroll>

      <RevealOnScroll delay={0.2} className="relative mt-10 aspect-[21/9] w-full overflow-hidden rounded-[28px]">
        <MediaPlaceholder tone={tone} />
        <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
          {badgeLabel}
        </span>
      </RevealOnScroll>
    </section>
  );
}
