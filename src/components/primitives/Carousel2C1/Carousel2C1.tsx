import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface Carousel2C1Item {
  id: string;
  label: string;
  description: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
}

export interface Carousel2C1Props {
  /** One bundled ordered list of capabilities — the attach point. */
  items: Carousel2C1Item[];
  durationSeconds?: number;
  className?: string;
}

/**
 * Center-focused carousel: the active card sits large in the middle, the
 * next one peeks in from the right, and a segmented bar autoplays the
 * advance — pause to inspect a card, resume to keep cycling. Distinct from
 * `Carousel1C1` (a two-up testimonial pager with manual prev/next only).
 *
 * INPUT  — `items: {id,label,description,tone?}[]`, one bundled ordered list.
 * OUTPUT — none; renders only.
 */
export function Carousel2C1({ items, durationSeconds = 5, className }: Carousel2C1Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || items.length < 2) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % items.length), durationSeconds * 1000);
    return () => clearTimeout(id);
  }, [index, playing, items.length, durationSeconds]);

  const current = items[index];
  const next = items[(index + 1) % items.length];

  return (
    <div className={cn("mx-auto flex w-full max-w-3xl flex-col items-center", className)}>
      <div className="relative flex w-full items-center justify-center">
        {next && items.length > 1 && (
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-6 z-0 hidden h-[calc(100%-48px)] w-24 translate-x-[60%] overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] opacity-50 sm:block"
          >
            <MediaPlaceholder tone={next.tone} />
          </div>
        )}

        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex w-full max-w-md flex-col overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)]"
        >
          <div className="h-48 w-full">
            <MediaPlaceholder tone={current.tone} />
          </div>
          <div className="p-6 text-left">
            <h4 className="text-lg font-light text-white light:text-[#15140f]">{current.label}</h4>
            <p className="mt-2 text-sm text-white/55 light:text-black/55">{current.description}</p>
          </div>
        </motion.div>
      </div>

      <div className="mt-6 flex w-full max-w-md items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-line)] text-white/70 hover:text-white light:text-black/60 light:hover:text-black"
        >
          {playing ? "❚❚" : "▶"}
        </button>
        <div className="flex flex-1 gap-1.5">
          {items.map((item, i) => (
            <span
              key={item.id}
              className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10 light:bg-black/10"
            >
              {i < index && <span className="absolute inset-0 rounded-full bg-[var(--color-amber)]" />}
              {i === index && (
                <span
                  key={`${item.id}-${playing}`}
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full bg-[var(--color-amber)]",
                    playing ? "animate-carousel-progress" : "w-full",
                  )}
                  style={{ animationDuration: `${durationSeconds}s` }}
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
