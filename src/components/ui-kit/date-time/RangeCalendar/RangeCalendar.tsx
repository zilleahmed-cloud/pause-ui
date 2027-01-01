import { useState } from "react";
import { addMonths, getMonthMatrix, MONTH_LABEL, WEEKDAY_LABELS } from "../dateUtils";
import { cn } from "../../../../lib/cn";

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface RangeCalendarProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  className?: string;
}

/** Click a day to start a range, click a later day to complete it, click again to start a new one. */
export function RangeCalendar({ value, onChange, className }: RangeCalendarProps) {
  const [month, setMonth] = useState(() => value.start ?? new Date());
  const [hovered, setHovered] = useState<Date | null>(null);
  const weeks = getMonthMatrix(month.getFullYear(), month.getMonth());

  function pick(day: Date) {
    if (!value.start || value.end) {
      onChange({ start: day, end: null });
    } else if (day < value.start) {
      onChange({ start: day, end: value.start });
    } else {
      onChange({ start: value.start, end: day });
    }
  }

  function inRange(day: Date) {
    if (!value.start) return false;
    const end = value.end ?? hovered;
    if (!end) return false;
    const [lo, hi] = day < value.start ? [day, value.start] : [value.start, day];
    return day >= lo && day <= hi && (value.end ? day >= value.start && day <= value.end : day >= value.start && day <= end);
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
      <div className="mt-3">
        <div className="grid grid-cols-7">
          {WEEKDAY_LABELS.map((d) => (
            <span key={d} className="py-1 text-center text-[10px] text-[var(--color-faint)]">
              {d}
            </span>
          ))}
        </div>
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7">
            {week.map((day) => {
              const inMonth = day.getMonth() === month.getMonth();
              const isStart = value.start && day.toDateString() === value.start.toDateString();
              const isEnd = value.end && day.toDateString() === value.end.toDateString();
              const endpoint = isStart || isEnd;
              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onMouseEnter={() => setHovered(day)}
                  onClick={() => pick(day)}
                  className={cn(
                    "pui-focus-ring relative m-0.5 flex h-8 w-8 items-center justify-center rounded-full text-xs transition-colors",
                    !inMonth && "text-[var(--color-faint)]",
                    inMonth && !endpoint && "text-[var(--color-paper)]",
                    inRange(day) && !endpoint && "bg-[var(--color-amber-subtle)]",
                    endpoint && "bg-[var(--color-amber)] text-black"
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
