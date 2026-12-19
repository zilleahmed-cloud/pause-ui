import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MediaPlaceholder } from "../../sections/MediaPlaceholder/MediaPlaceholder";
import { cn } from "../../../lib/cn";

export interface LocationExplorerItem {
  id: string;
  name: string;
  country?: string;
  address: string;
  phone?: string;
  email?: string;
  hours?: string;
  tone?: "amber" | "coral" | "violet" | "neutral";
}

export interface LocationExplorerCardProps {
  /** One bundled list of locations — the attach point. */
  locations: LocationExplorerItem[];
  className?: string;
}

/**
 * Tabbed location switcher: pick a location from the tab row, its image and
 * details cross-fade in on the right.
 *
 * INPUT  — `locations: {id,name,country?,address,phone?,email?,hours?,tone?}[]`.
 * OUTPUT — none; phone/email are plain links, nothing emitted upward.
 */
export function LocationExplorerCard({ locations, className }: LocationExplorerCardProps) {
  const [active, setActive] = useState(0);
  const current = locations[active];

  return (
    <div className={cn("flex w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] md:flex-row", className)}>
      <div className="flex shrink-0 flex-row gap-1 border-b border-[var(--color-line)] p-3 md:w-[140px] md:flex-col md:border-b-0 md:border-r">
        {locations.map((loc, i) => (
          <button
            key={loc.id}
            onClick={() => setActive(i)}
            className={cn(
              "rounded-xl px-3 py-2 text-left text-sm transition-colors",
              i === active
                ? "bg-white/10 text-white light:bg-black/10 light:text-black"
                : "text-white/50 hover:text-white/80 light:text-black/50 light:hover:text-black/75",
            )}
          >
            {loc.name}
            {loc.country && <span className="block text-xs text-white/35 light:text-black/35">{loc.country}</span>}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="flex flex-1 flex-col"
        >
          <div className="h-[140px] w-full">
            <MediaPlaceholder tone={current.tone} />
          </div>
          <div className="flex-1 p-5 text-left text-sm">
            <p className="text-white light:text-black">{current.address}</p>
            {current.hours && <p className="mt-1 text-white/50 light:text-black/50">{current.hours}</p>}
            <div className="mt-3 flex gap-4 text-xs text-[var(--color-amber)]">
              {current.phone && <a href={`tel:${current.phone}`}>{current.phone}</a>}
              {current.email && <a href={`mailto:${current.email}`}>{current.email}</a>}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
