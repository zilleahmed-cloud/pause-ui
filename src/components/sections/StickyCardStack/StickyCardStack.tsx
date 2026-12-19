import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { MediaPlaceholder } from "../MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface StickyCardStackItem {
  id: string;
  title: string;
  text: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
}

export interface StickyCardStackProps {
  /** One bundled ordered list of project cards — the attach point. */
  items?: StickyCardStackItem[];
  className?: string;
}

const defaultItems: StickyCardStackItem[] = [
  { id: "one", title: "Project One", text: "A short line about the first project.", tone: "amber" },
  { id: "two", title: "Project Two", text: "A short line about the second project.", tone: "coral" },
  { id: "three", title: "Project Three", text: "A short line about the third project.", tone: "violet" },
];

/**
 * Each card slides up and pins in place as the page scrolls — earlier cards
 * stay visible behind the newest, dimming and scaling down slightly so the
 * stack reads as depth rather than a flat pile. Falls back to a plain
 * stacked list (no sticky pinning) under reduced motion.
 *
 * INPUT  — `items?: {id,title,text,tone?}[]`, one bundled ordered list.
 * OUTPUT — none; renders only.
 */
export function StickyCardStack({ items = defaultItems, className }: StickyCardStackProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={cn("mx-auto flex max-w-xl flex-col gap-6 px-6 py-16", className)}>
        {items.map((item) => (
          <StackCardSurface key={item.id} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {items.map((item, i) => (
        <StickyCard key={item.id} item={item} index={i} total={items.length} />
      ))}
    </div>
  );
}

function StickyCard({ item, index, total }: { item: StickyCardStackItem; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.5]);

  return (
    <div ref={ref} className="h-[70vh]">
      <div className="sticky top-[12vh] px-6" style={{ top: `${12 + index * 2}vh` }}>
        <StackCardSurface item={item} scale={scale} opacity={opacity} />
      </div>
    </div>
  );
}

function StackCardSurface({
  item,
  scale,
  opacity,
}: {
  item: StickyCardStackItem;
  scale?: MotionValue<number>;
  opacity?: MotionValue<number>;
}) {
  return (
    <motion.div
      style={{ scale, opacity }}
      className="mx-auto flex h-[50vh] max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/10 shadow-2xl light:border-black/10 md:flex-row"
    >
      <div className="h-1/2 w-full md:h-full md:w-1/2">
        <MediaPlaceholder tone={item.tone} />
      </div>
      <div className="flex flex-1 flex-col justify-center bg-[var(--color-surface)] p-8 text-left">
        <h4 className="text-xl font-light text-white light:text-black">{item.title}</h4>
        <p className="mt-2 text-sm text-white/55 light:text-black/55">{item.text}</p>
      </div>
    </motion.div>
  );
}
