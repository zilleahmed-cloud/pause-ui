import { useState } from "react";
import { motion } from "framer-motion";
import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface Deck1C1Item {
  id: string;
  label: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
  href?: string;
}

export interface Deck1C1Props {
  /** Up to ~4-6 cards in the deck — the attach point. */
  items: Deck1C1Item[];
  /** "cover" shows a closed front panel that opens on click (Milk Glass Folder). "deck" shows the cards directly, fanning on hover (Card Stacker). */
  variant?: "cover" | "deck";
  coverLabel?: string;
  className?: string;
}

/**
 * Shared mechanic behind Milk Glass Folder and Card Stacker: a small stack of
 * cards that peek out individually, then fan into a spread. One primitive,
 * two thin presentations — not two full rebuilds of the same interaction.
 *
 * INPUT  — `items: {id,label,tone?,href?}[]`, one bundled deck.
 * OUTPUT — none; items are plain links, nothing emitted upward.
 */
export function Deck1C1({ items, variant = "deck", coverLabel = "Projects", className }: Deck1C1Props) {
  const [open, setOpen] = useState(variant === "deck");
  const [hovering, setHovering] = useState(false);
  const fanned = open || hovering;

  return (
    <div
      className={cn("relative flex h-[220px] w-[220px] items-center justify-center", className)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onClick={() => variant === "cover" && setOpen((o) => !o)}
      role={variant === "cover" ? "button" : undefined}
      tabIndex={variant === "cover" ? 0 : undefined}
    >
      {items.map((item, i) => {
        const n = items.length;
        const mid = (n - 1) / 2;
        const spread = fanned ? (i - mid) * 26 : (i - mid) * 6;
        const rotate = fanned ? (i - mid) * 10 : (i - mid) * 2;
        const lift = fanned ? -i * 4 : -i * 2;
        const content = (
          <motion.div
            key={item.id}
            animate={{ x: spread, y: lift, rotate, scale: fanned ? 1 : 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ zIndex: i }}
            className="absolute h-[150px] w-[110px] overflow-hidden rounded-2xl border border-white/15 shadow-xl light:border-black/10"
          >
            <MediaPlaceholder tone={item.tone} />
          </motion.div>
        );
        return item.href ? (
          <a key={item.id} href={item.href} aria-label={item.label} className="contents">
            {content}
          </a>
        ) : (
          content
        );
      })}

      {variant === "cover" && (
        <motion.div
          aria-hidden
          animate={{ opacity: open ? 0 : 1, y: open ? -30 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-x-6 bottom-6 top-16 z-20 flex items-end justify-center rounded-2xl border border-white/20 bg-white/[0.12] p-4 text-sm text-white/70 backdrop-blur-2xl light:border-black/10 light:bg-black/[0.06] light:text-black/60"
        >
          {coverLabel}
        </motion.div>
      )}
    </div>
  );
}
