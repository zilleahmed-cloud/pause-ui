import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface Story1C1Props {
  title: string;
  body: string;
  caption: string;
  href?: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  delay?: number;
  className?: string;
}

/** Full-bleed photo → headline → body → divider → caption → "Read the story →". One repeating card. */
export function Story1C1({ title, body, caption, href = "#", tone = "neutral", delay = 0, className }: Story1C1Props) {
  return (
    <RevealOnScroll
      delay={delay}
      className={cn(
        "flex w-full max-w-sm flex-col overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)]",
        className,
      )}
    >
      <div className="aspect-[4/3] w-full">
        <MediaPlaceholder tone={tone} />
      </div>
      <div className="flex flex-1 flex-col p-6 text-left">
        <h4 className="text-lg font-light text-white light:text-[#15140f]">{title}</h4>
        <p className="mt-2 text-sm text-white/60 light:text-black/55">{body}</p>
        <div className="mt-5 border-t border-[var(--color-line)] pt-4">
          <p className="text-xs text-white/40 light:text-black/40">{caption}</p>
          <a href={href} className="mt-2 inline-flex text-sm font-medium text-[var(--color-amber)]">
            Read the story →
          </a>
        </div>
      </div>
    </RevealOnScroll>
  );
}
