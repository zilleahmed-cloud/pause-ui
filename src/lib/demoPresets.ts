import type { FeedEntry } from "../components/cards/live/Feed1C1";

/**
 * Demo-only data generators shared across pages/sections that configure
 * `Feed1C1` or `Sparkline1C1` with the specific presets that used to be their
 * own cards (`TransactionListCard`, `InvestmentGrowthCard`) before the
 * 2026-12-19 naming pass merged them away. Not part of the component
 * library itself — purely content for this kit's own demo pages.
 */

const transactionNames = ["Jordan Lee", "Priya Shah", "Sam Okafor", "Mia Chen", "Noah Kim", "Ava Torres"];
let transactionCounter = 0;

export function generateTransactionEntry(): FeedEntry {
  transactionCounter += 1;
  const name = transactionNames[Math.floor(Math.random() * transactionNames.length)];
  const direction = Math.random() > 0.5 ? "from" : "to";
  const positive = direction === "to";
  const amount = Math.round(20 + Math.random() * 400);
  return {
    id: `tx-${transactionCounter}`,
    primary: `${direction === "from" ? "From" : "To"} ${name}`,
    secondary: "Just now",
    amount: `${positive ? "+" : "-"}$${amount}`,
    positive,
  };
}

export const seedTransactions: FeedEntry[] = [
  { id: "seed-Alex Manda", primary: "From Alex Manda", secondary: "Today, 10:36", amount: "-$50", positive: false },
  { id: "seed-Laura Santos", primary: "To Laura Santos", secondary: "Today, 09:12", amount: "+$120", positive: true },
];

export const investmentSeedAmount = 521_000;
export const investmentSeriesOptions = {
  length: 16,
  min: investmentSeedAmount * 0.85,
  max: investmentSeedAmount * 1.15,
  volatility: investmentSeedAmount * 0.015,
};
