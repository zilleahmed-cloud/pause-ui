import { useRef, useState, type ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface ScrollShadowProps {
  children: ReactNode;
  className?: string;
  maxHeight?: number;
}

/** Wraps scrollable content with fade shadows at the top/bottom that only appear once there's more to scroll. */
export function ScrollShadow({ children, className, maxHeight = 260 }: ScrollShadowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [atTop, setAtTop] = useState(true);
  const [atBottom, setAtBottom] = useState(false);

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setAtTop(el.scrollTop <= 1);
    setAtBottom(el.scrollTop + el.clientHeight >= el.scrollHeight - 1);
  }

  return (
    <div className={cn("relative", className)}>
      <div
        className={cn("pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-[var(--color-surface)] to-transparent transition-opacity", atTop ? "opacity-0" : "opacity-100")}
      />
      <div ref={ref} onScroll={onScroll} style={{ maxHeight }} className="overflow-y-auto">
        {children}
      </div>
      <div
        className={cn("pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-[var(--color-surface)] to-transparent transition-opacity", atBottom ? "opacity-0" : "opacity-100")}
      />
    </div>
  );
}
