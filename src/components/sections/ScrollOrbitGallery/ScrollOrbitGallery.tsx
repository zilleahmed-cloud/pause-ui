import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { MediaPlaceholder } from "../MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface ScrollOrbitGalleryItem {
  id: string;
  label: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  href?: string;
}

const defaultItems: ScrollOrbitGalleryItem[] = [
  { id: "one", label: "Project One", tone: "amber" },
  { id: "two", label: "Project Two", tone: "coral" },
  { id: "three", label: "Project Three", tone: "violet" },
  { id: "four", label: "Project Four", tone: "neutral" },
  { id: "five", label: "Project Five", tone: "amber" },
];

export interface ScrollOrbitGalleryProps {
  /** Giant decorative word behind the cards. */
  eyebrow?: string;
  /** Short line that fades in over the midpoint of the scroll. */
  caption?: string;
  /** The showcased tiles driving the orbit. Pass this to attach real data. */
  items?: ScrollOrbitGalleryItem[];
  className?: string;
}

/**
 * Scroll-driven showcase: tiles scatter across a tilted, depth-staggered field
 * and converge into a flat row as the section is scrolled past. Falls back to
 * a plain static grid below the `md` breakpoint and whenever the user prefers
 * reduced motion — scroll-pinned 3D isn't the right call on a small screen or
 * for a reader who's asked to avoid motion.
 *
 * INPUT  — `items?: {id,label,tone?,href?}[]`: the attach point. Supply it to
 *          drive the gallery from real project/content data; omit it and the
 *          section uses its own placeholder set.
 * OUTPUT — renders only; items are plain links, nothing is emitted upward.
 */
export function ScrollOrbitGallery({
  eyebrow = "SHOWCASE",
  caption = "Exploring ideas through daily practice.",
  items = defaultItems,
  className,
}: ScrollOrbitGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const captionOpacity = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0, 1, 1, 0]);
  const eyebrowOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.12, 0.2, 0.2, 0.12]);

  return (
    <section ref={sectionRef} className={cn("relative", !prefersReducedMotion && "md:h-[300vh]", className)}>
      {!prefersReducedMotion && (
        <div className="sticky top-0 hidden h-screen items-center justify-center overflow-hidden md:flex">
          <motion.span
            aria-hidden
            style={{ opacity: eyebrowOpacity }}
            className="pointer-events-none absolute select-none text-[18vw] font-thin leading-none tracking-tight text-white light:text-black"
          >
            {eyebrow}
          </motion.span>

          <motion.p
            style={{ opacity: captionOpacity }}
            className="pointer-events-none absolute z-10 max-w-xs text-center text-[length:var(--font-size-body)] text-white/70 light:text-black/60"
          >
            {caption}
          </motion.p>

          <div className="relative flex gap-6 px-6" style={{ perspective: 1400 }}>
            {items.map((item, index) => (
              <OrbitTile key={item.id} item={item} index={index} total={items.length} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      )}

      <div className={cn("grid grid-cols-2 gap-4 px-6 py-16 sm:grid-cols-3", prefersReducedMotion ? "grid" : "md:hidden")}>
        {items.map((item) => (
          <OrbitTileStatic key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

interface OrbitTileProps {
  item: ScrollOrbitGalleryItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

/** One scattered-to-settled tile; owns its own transforms so hook count never depends on `items.length` changing between renders of the parent. */
function OrbitTile({ item, index, total, progress }: OrbitTileProps) {
  const start = (index / total) * 0.35;
  const end = start + 0.5;
  const local = useTransform(progress, [start, end], [0, 1], { clamp: true });

  const side = index % 2 === 0 ? -1 : 1;
  const x = useTransform(local, [0, 1], [side * (140 + index * 24), 0]);
  const y = useTransform(local, [0, 1], [((index % 3) - 1) * 70, 0]);
  const rotateY = useTransform(local, [0, 1], [side * 38, 0]);
  const rotateZ = useTransform(local, [0, 1], [side * 9, 0]);
  const scale = useTransform(local, [0, 1], [0.78, 1]);
  const opacity = useTransform(local, [0, 1], [0.35, 1]);

  const content = (
    <motion.div
      style={{ x, y, rotateY, rotateZ, scale, opacity }}
      className="h-[180px] w-[220px] overflow-hidden rounded-[var(--radius-card,16px)] border border-white/10 shadow-2xl light:border-black/10"
    >
      <MediaPlaceholder tone={item.tone} />
      <span className="sr-only">{item.label}</span>
    </motion.div>
  );

  return item.href ? (
    <a href={item.href} aria-label={item.label}>
      {content}
    </a>
  ) : (
    content
  );
}

/** Plain, non-animated tile used on small viewports and under reduced motion. */
function OrbitTileStatic({ item }: { item: ScrollOrbitGalleryItem }) {
  const content = (
    <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-card,16px)] border border-white/10 light:border-black/10">
      <MediaPlaceholder tone={item.tone} />
    </div>
  );
  return item.href ? (
    <a href={item.href} aria-label={item.label}>
      {content}
    </a>
  ) : (
    content
  );
}
