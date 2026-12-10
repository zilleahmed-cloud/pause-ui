import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export interface MarqueeProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  durationSeconds?: number;
  gapClassName?: string;
  className?: string;
  fade?: boolean;
}

/** Infinite horizontal scroller used for the logo strip and the card strip. */
export function Marquee<T>({
  items,
  renderItem,
  durationSeconds = 28,
  gapClassName = "gap-16",
  className,
  fade = true,
}: MarqueeProps<T>) {
  const track = (keyPrefix: string) => (
    <div className={cn("flex shrink-0 items-center", gapClassName)}>
      {items.map((item, i) => (
        <div key={`${keyPrefix}-${i}`}>{renderItem(item, i)}</div>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "relative flex w-full overflow-hidden",
        fade &&
          "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
    >
      <div
        className={cn("flex w-max shrink-0 items-center animate-marquee", gapClassName)}
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        {track("a")}
        {track("b")}
      </div>
    </div>
  );
}
