import { MediaPlaceholder } from "../MediaPlaceholder/MediaPlaceholder";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecSectionProps {
  titleLines?: string[];
  tags?: string[];
  specs: SpecRow[];
  tone?: "amber" | "coral" | "violet" | "neutral";
  className?: string;
}

const defaultTitleLines = ["Built from the", "inside out"];
const defaultTags = ["Breathable", "Machine washable", "Recycled fill"];

/** 2-line headline, tag pills, label/value spec table, exploded-parts photo. */
export function SpecSection({
  titleLines = defaultTitleLines,
  tags = defaultTags,
  specs,
  tone = "neutral",
  className,
}: SpecSectionProps) {
  return (
    <section className={cn("mx-auto grid max-w-5xl gap-12 px-4 py-24 md:grid-cols-2 md:items-center", className)}>
      <RevealOnScroll className="text-left">
        <h2 className="text-[length:var(--font-size-subheading)] font-extralight leading-tight tracking-[-0.01em] text-white light:text-[#15140f]">
          {titleLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--color-line)] px-3 py-1 text-xs text-white/60 light:text-black/55"
            >
              {tag}
            </span>
          ))}
        </div>
        <dl className="mt-8 divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
          {specs.map((s) => (
            <div key={s.label} className="flex items-center justify-between py-3 text-sm">
              <dt className="text-white/50 light:text-black/50">{s.label}</dt>
              <dd className="text-white light:text-[#15140f]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </RevealOnScroll>
      <RevealOnScroll delay={0.1} className="aspect-square w-full overflow-hidden rounded-[28px]">
        <MediaPlaceholder tone={tone} />
      </RevealOnScroll>
    </section>
  );
}
