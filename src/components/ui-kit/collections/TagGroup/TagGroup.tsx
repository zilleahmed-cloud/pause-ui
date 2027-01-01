import { cn } from "../../../../lib/cn";

export interface TagItem {
  id: string;
  label: string;
}

export interface TagGroupProps {
  items: TagItem[];
  onRemove?: (id: string) => void;
  label?: string;
  className?: string;
}

/** A row of removable tags/chips — each gets its own `×` button when `onRemove` is passed. */
export function TagGroup({ items, onRemove, label, className }: TagGroupProps) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => (
        <span
          key={item.id}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] py-1 pl-3 pr-1.5 text-xs text-[var(--color-paper)]"
        >
          {item.label}
          {onRemove && (
            <button
              type="button"
              aria-label={`Remove ${item.label}`}
              onClick={() => onRemove(item.id)}
              className="pui-focus-ring flex h-4 w-4 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[var(--color-amber-subtle)] hover:text-[var(--color-paper)]"
            >
              ×
            </button>
          )}
        </span>
      ))}
    </div>
  );
}
