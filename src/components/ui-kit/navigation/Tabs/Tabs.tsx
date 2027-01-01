import { useId, useRef, type ReactNode } from "react";
import { cn } from "../../../../lib/cn";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  selected: string;
  onChange: (id: string) => void;
  className?: string;
}

/** Arrow Left/Right moves focus between tabs and selects as it goes (per the standard tabs keyboard pattern). */
export function Tabs({ items, selected, onChange, className }: TabsProps) {
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    onChange(items[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className={className}>
      <div role="tablist" className="flex gap-1 border-b border-[var(--color-line)]">
        {items.map((item, i) => {
          const active = item.id === selected;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={active}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(item.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "pui-focus-ring relative px-4 py-2.5 text-sm font-medium transition-colors",
                active ? "text-[var(--color-paper)]" : "text-[var(--color-muted)] hover:text-[var(--color-paper)]"
              )}
            >
              {item.label}
              {active && <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[var(--color-amber)]" />}
            </button>
          );
        })}
      </div>
      {items.map(
        (item) =>
          item.id === selected && (
            <div key={item.id} role="tabpanel" id={`${baseId}-panel-${item.id}`} aria-labelledby={`${baseId}-tab-${item.id}`} className="pt-4">
              {item.content}
            </div>
          )
      )}
    </div>
  );
}
