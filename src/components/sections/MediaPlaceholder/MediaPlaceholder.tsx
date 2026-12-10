import { cn } from "../../../lib/cn";

export interface MediaPlaceholderProps {
  tone?: "amber" | "coral" | "violet" | "neutral";
  className?: string;
}

const toneGradients: Record<NonNullable<MediaPlaceholderProps["tone"]>, string> = {
  amber: "from-[#4a3a26] via-[#241d16] to-[#0e0e0e]",
  coral: "from-[#3a2422] via-[#201917] to-[#0e0e0e]",
  violet: "from-[#2e2538] via-[#1b1820] to-[#0e0e0e]",
  neutral: "from-[#2a2a2e] via-[#1a1a1d] to-[#0e0e0e]",
};

/**
 * Stand-in for photography: a soft gradient block + icon, swapped out for a
 * real image/video once the component is dropped into an actual page.
 */
export function MediaPlaceholder({ tone = "neutral", className }: MediaPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center bg-gradient-to-br",
        toneGradients[tone],
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-white/15" fill="currentColor">
        <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v10h14V7H5zm2 8 3.5-4 2.5 3 2-2.5L19 15H7z" />
      </svg>
    </div>
  );
}
