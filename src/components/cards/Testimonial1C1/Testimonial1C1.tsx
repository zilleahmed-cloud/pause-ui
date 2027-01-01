import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface Testimonial1C1Props {
  rating: number;
  score?: string;
  quote: string;
  name: string;
  location: string;
  status?: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  delay?: number;
  className?: string;
}

/** Star rating + score, quote, divider, avatar + status pill, name/location. A single card — not the carousel wrapper (`Carousel1C1`). */
export function Testimonial1C1({
  rating,
  score,
  quote,
  name,
  location,
  status = "Verified",
  tone = "neutral",
  delay = 0,
  className,
}: Testimonial1C1Props) {
  return (
    <RevealOnScroll
      delay={delay}
      className={cn(
        "flex w-full max-w-sm flex-col rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] p-8 text-left",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5 text-[var(--color-amber)]">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < rating ? "" : "opacity-20"}>
              ★
            </span>
          ))}
        </div>
        {score && <span className="text-sm text-white/50 light:text-black/50">{score}</span>}
      </div>
      <p className="mt-4 text-base font-light text-white light:text-[#15140f]">&ldquo;{quote}&rdquo;</p>
      <div className="mt-6 flex items-center gap-3 border-t border-[var(--color-line)] pt-5">
        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
          <MediaPlaceholder tone={tone} />
          <span
            aria-hidden
            className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--color-surface)] bg-emerald-400"
          />
        </div>
        <div>
          <p className="text-sm text-white light:text-black">{name}</p>
          <p className="text-xs text-white/45 light:text-black/45">
            {location} · {status}
          </p>
        </div>
      </div>
    </RevealOnScroll>
  );
}
