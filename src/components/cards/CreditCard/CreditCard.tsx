import { cn } from "../../../lib/cn";

export interface CreditCardProps {
  name?: string;
  tone?: "coral" | "amber" | "violet";
  className?: string;
}

const toneGradients: Record<NonNullable<CreditCardProps["tone"]>, string> = {
  coral: "from-[#2a2024] via-[#1a1618] to-black",
  amber: "from-[#2a2420] via-[#1a1816] to-black",
  violet: "from-[#231f2a] via-[#17161a] to-black",
};

/** Tilted debit/credit card visual, used in the hero cluster and the footer card strip. */
export function CreditCard({ name = "Jane Angle", tone = "coral", className }: CreditCardProps) {
  return (
    <div
      className={cn(
        "relative flex h-[150px] w-[240px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-line)] bg-gradient-to-br p-5 shadow-[var(--shadow-card)]",
        toneGradients[tone],
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -right-6 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl"
        style={{ background: `var(--color-${tone === "violet" ? "violet" : tone})` }}
      />
      <div className="flex items-center justify-between">
        <div className="h-5 w-7 rounded-sm bg-white/20" />
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-white/40" fill="currentColor">
          <path d="M2 12a10 10 0 1 1 10 10V12z" />
        </svg>
      </div>
      <p className="font-mono text-sm uppercase tracking-wide text-white/70">{name}</p>
      {/* Deliberately not re-themed: this tile is a tilted "card in a wallet" photo
          mockup with a dark gradient face by design, same as a physical card art
          would look regardless of the site's own theme. */}
    </div>
  );
}
