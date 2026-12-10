import { useRef } from "react";
import { LiveFeedCard, type FeedEntry } from "../live/LiveFeedCard";

export interface Transaction {
  direction: "from" | "to";
  name: string;
  date: string;
  amount: string;
}

export interface TransactionListCardProps {
  /** Live rows, newest first. Pass this to attach a real feed (bypasses `transactions`/the built-in generator). */
  entries?: FeedEntry[];
  /** Simulation seed only; ignored once `entries` is passed. */
  transactions?: Transaction[];
  delay?: number;
  tier?: "signature" | "quiet";
  /** Shows the pulsing "Live" badge. Default true. */
  live?: boolean;
  className?: string;
}

const defaultTransactions: Transaction[] = [
  { direction: "from", name: "Alex Manda", date: "Today, 10:36", amount: "-$50" },
  { direction: "to", name: "Laura Santos", date: "Today, 09:12", amount: "+$120" },
];

const names = ["Jordan Lee", "Priya Shah", "Sam Okafor", "Mia Chen", "Noah Kim", "Ava Torres"];

function toEntry(t: Transaction, id: string): FeedEntry {
  return {
    id,
    primary: `${t.direction === "from" ? "From" : "To"} ${t.name}`,
    secondary: t.date,
    amount: t.amount,
    positive: t.amount.startsWith("+"),
  };
}

/**
 * Compact live feed of recent transactions, used in the hero dashboard cluster.
 *
 * INPUT  — `entries?: FeedEntry[]`: the attach point. Supply it to drive the card
 *          from a real source; omit it and the card self-simulates from
 *          `transactions`, for drop-in demo/marketing use.
 * OUTPUT — an animated glass feed card; it renders only, no emitted events.
 */
export function TransactionListCard({ entries, transactions = defaultTransactions, delay = 0, tier, live = true, className }: TransactionListCardProps) {
  const counter = useRef(0);
  const initialEntries = transactions.map((t) => toEntry(t, `seed-${t.name}`));

  function generateEntry(): FeedEntry {
    counter.current += 1;
    const name = names[Math.floor(Math.random() * names.length)];
    const direction = Math.random() > 0.5 ? "from" : "to";
    const positive = direction === "to";
    const amount = Math.round(20 + Math.random() * 400);
    return toEntry(
      { direction, name, date: "Just now", amount: `${positive ? "+" : "-"}$${amount}` },
      `tx-${counter.current}`,
    );
  }

  return (
    <LiveFeedCard
      title="Recent Transactions"
      entries={entries}
      initialEntries={initialEntries}
      generateEntry={generateEntry}
      intervalMs={3400}
      maxItems={2}
      delay={delay}
      tier={tier}
      live={live}
      className={className}
    />
  );
}
