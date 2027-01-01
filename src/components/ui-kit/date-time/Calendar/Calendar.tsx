import { useState } from "react";
import { addDays, addMonths, getMonthMatrix, isSameDay, MONTH_LABEL, WEEKDAY_LABELS } from "../dateUtils";
import { cn } from "../../../../lib/cn";

export interface CalendarProps {
  value: Date | null;
  onChange: (date: Date) => void;
  className?: string;
}

/** A single-month date grid. Arrow keys move the focused day, Enter/Space selects it, prev/next switch months. */
export function Calendar({ value, onChange, className }: CalendarProps) {
  const [month, setMonth] = useState(() => value ?? new Date());
  const [focused, setFocused] = useState(() => value ?? new Date());
  const weeks = getMonthMatrix(month.getFullYear(), month.getMonth());

  function onKeyDown(e: React.KeyboardEvent, day: Date) {
    const deltas: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in deltas) {
      e.preventDefault();
      const next = addDays(day, deltas[e.key]);
      setFocused(next);
      if (next.getMonth() !== month.getMonth()) setMonth(next);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(day);
    }
  }

  return (
    <div className={cn("w-[300px] rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4", className)}>
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => setMonth((m) => addMonths(m, -1))}
          className="pui-focus-ring flex h-7 w-7 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[var(--color-amber-subtle)] hover:text-[var(--color-paper)]"
        >
          ‹
        </button>
        <p className="text-sm font-medium text-[var(--color-paper)]">{MONTH_LABEL(month)}</p>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setMonth((m) => addMonths(m, 1))}
          className="pui-focus-ring flex h-7 w-7 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[var(--color-amber-subtle)] hover:text-[var(--color-paper)]"
        >
          ›
        </button>
      </div>
      <div role="grid" className="mt-3">
        <div className="grid grid-cols-7">
          {WEEKDAY_LABELS.map((d) => (
            <span key={d} className="py-1 text-center text-[10px] text-[var(--color-faint)]">
              {d}
            </span>
          ))}
        </div>
        {weeks.map((week, wi) => (
          <div role="row" key={wi} className="grid grid-cols-7">
            {week.map((day) => {
              const inMonth = day.getMonth() === month.getMonth();
              const selected = value && isSameDay(day, value);
              const isFocused = isSameDay(day, focused);
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  role="gridcell"
                  tabIndex={isFocused ? 0 : -1}
                  aria-selected={!!selected}
                  onFocus={() => setFocused(day)}
                  onKeyDown={(e) => onKeyDown(e, day)}
                  onClick={() => {
                    setFocused(day);
                    onChange(day);
                  }}
                  className={cn(
                    "pui-focus-ring m-0.5 flex h-8 w-8 items-center justify-center rounded-full text-xs transition-colors",
                    !inMonth && "text-[var(--color-faint)]",
                    inMonth && !selected && "text-[var(--color-paper)] hover:bg-[var(--color-amber-subtle)]",
                    selected && "bg-[var(--color-amber)] text-black"
                  )}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
