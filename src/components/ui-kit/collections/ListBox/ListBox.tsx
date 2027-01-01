import { cn } from "../../../../lib/cn";

export interface ListBoxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ListBoxProps {
  options: ListBoxOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  selectionMode?: "single" | "multiple";
  "aria-label"?: string;
  className?: string;
}

/** A selectable list — Up/Down moves focus, Enter/Space selects; `selectionMode="single"` clears the rest on pick. */
export function ListBox({ options, selected, onChange, selectionMode = "single", "aria-label": ariaLabel = "Options", className }: ListBoxProps) {
  function pick(value: string) {
    if (selectionMode === "single") {
      onChange([value]);
    } else {
      onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
    }
  }

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const enabled = options.map((o, i) => ({ o, i })).filter(({ o }) => !o.disabled);
    const pos = enabled.findIndex(({ i }) => i === index);
    const nextPos = (pos + (e.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length;
    (e.currentTarget.parentElement?.children[enabled[nextPos].i] as HTMLElement)?.focus();
  }

  return (
    <div role="listbox" aria-label={ariaLabel} aria-multiselectable={selectionMode === "multiple"} className={cn("flex flex-col gap-0.5 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-1.5", className)}>
      {options.map((option, i) => {
        const isSelected = selected.includes(option.value);
        return (
          <div
            key={option.value}
            role="option"
            aria-selected={isSelected}
            aria-disabled={option.disabled}
            tabIndex={option.disabled ? -1 : 0}
            onClick={() => !option.disabled && pick(option.value)}
            onKeyDown={(e) => {
              onKeyDown(e, i);
              if ((e.key === "Enter" || e.key === " ") && !option.disabled) {
                e.preventDefault();
                pick(option.value);
              }
            }}
            className={cn(
              "pui-focus-ring flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors",
              option.disabled && "cursor-not-allowed opacity-40",
              !option.disabled && (isSelected ? "bg-[var(--color-amber-subtle)] text-[var(--color-paper)]" : "text-[var(--color-muted)] hover:bg-[var(--color-amber-subtle)] hover:text-[var(--color-paper)]")
            )}
          >
            {option.label}
            {isSelected && <span className="text-[var(--color-amber)]">✓</span>}
          </div>
        );
      })}
    </div>
  );
}
