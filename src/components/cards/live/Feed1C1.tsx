import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LiveBadge } from "./LiveBadge";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface FeedEntry {
  id: string;
  primary: string;
  secondary: string;
  amount: string;
  positive?: boolean;
}

export interface Feed1C1Props {
  title?: string;
  /**
   * Controlled mode: the full current row list, newest first. Pass this (e.g.
   * from a websocket/poll you own) to drive the card from a real source — it
   * overrides the built-in simulation entirely, and you decide when rows change.
   */
  entries?: FeedEntry[];
  /** Uncontrolled/demo mode only — ignored once `entries` is passed. Seed rows. */
  initialEntries?: FeedEntry[];
  /** Uncontrolled/demo mode only — invents one new row every `intervalMs`. */
  generateEntry?: () => FeedEntry;
  intervalMs?: number;
  maxItems?: number;
  delay?: number;
  tier?: "signature" | "quiet";
  /** Shows the pulsing "Live" badge. Default true. */
  live?: boolean;
  className?: string;
}

/**
 * Generic scrolling feed: new entries slide in from the top and the oldest
 * one drops off, via AnimatePresence in "popLayout" mode (sibling layout
 * animates around the change rather than everything re-animating at once —
 * "wait" mode is what caused the earlier carousel glitch, so this library
 * standardizes on popLayout for every multi-item AnimatePresence).
 *
 * INPUT  — `entries?: FeedEntry[]`: the attach point. Supply it to drive the
 *          feed from a real source (you own the timing); omit it and the card
 *          self-simulates from `initialEntries` + `generateEntry`, for drop-in
 *          demo/marketing use.
 * OUTPUT — an animated glass feed card; it renders only, no emitted events.
 *
 * Merged 2026-12-19: `TransactionListCard` was just this component wrapped
 * with one fixed title/simulation preset — same connector, same plumbing, no
 * actual difference — so the preset moved to where it's used instead of
 * staying a second named card.
 */
export function Feed1C1({
  title = "Live Activity",
  entries: controlledEntries,
  initialEntries = [],
  generateEntry,
  intervalMs = 3200,
  maxItems = 4,
  delay = 0,
  tier,
  live = true,
  className,
}: Feed1C1Props) {
  const [simulatedEntries, setSimulatedEntries] = useState(initialEntries);

  useEffect(() => {
    if (controlledEntries || !generateEntry) return;
    const id = setInterval(() => {
      setSimulatedEntries((prev) => [generateEntry(), ...prev].slice(0, maxItems));
    }, intervalMs);
    return () => clearInterval(id);
  }, [controlledEntries, generateEntry, intervalMs, maxItems]);

  const entries = controlledEntries ?? simulatedEntries;

  return (
    <GlassCard delay={delay} tier={tier} className={cn("w-[260px]", className)}>
      <StaggerItem className="flex items-center justify-between px-4 pt-4">
        <p className="text-xs text-white/50 light:text-black/50">{title}</p>
        {live && <LiveBadge />}
      </StaggerItem>
      <StaggerItem className="mt-2 divide-y divide-white/10 light:divide-black/10">
        <AnimatePresence mode="popLayout" initial={false}>
          {entries.map((e) => (
            <motion.div
              key={e.id}
              layout
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35 }}
              className="flex items-center justify-between gap-3 p-4"
            >
              <div className="text-left">
                <p className="text-[11px] text-white/40 light:text-black/45">{e.primary}</p>
                <p className="text-[10px] text-white/30 light:text-black/35">{e.secondary}</p>
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-1 text-xs",
                  e.positive ? "bg-emerald-400/10 text-emerald-300" : "bg-white/5 text-white light:bg-black/5 light:text-black",
                )}
              >
                {e.amount}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </StaggerItem>
    </GlassCard>
  );
}
