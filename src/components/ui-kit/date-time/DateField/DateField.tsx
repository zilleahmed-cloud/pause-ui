import { useRef } from "react";
import { cn } from "../../../../lib/cn";

export interface DateFieldProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
  "aria-label"?: string;
}

/** A segmented month/day/year entry — typing a valid segment auto-advances to the next one. */
export function DateField({ value, onChange, className, "aria-label": ariaLabel = "Date" }: DateFieldProps) {
  const month = value ? value.getMonth() + 1 : undefined;
  const day = value ? value.getDate() : undefined;
  const year = value ? value.getFullYear() : undefined;
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  function commit(nextMonth: number | undefined, nextDay: number | undefined, nextYear: number | undefined) {
    if (nextMonth && nextDay && nextYear && String(nextYear).length === 4) {
      onChange(new Date(nextYear, nextMonth - 1, nextDay));
    } else {
      onChange(null);
    }
  }

  function segment(kind: "month" | "day" | "year", index: number, max: number, width: string) {
    const current = kind === "month" ? month : kind === "day" ? day : year;
    const placeholder = kind === "month" ? "MM" : kind === "day" ? "DD" : "YYYY";
    return (
      <input
        key={kind}
        ref={(el) => {
          refs.current[index] = el;
        }}
        aria-label={kind}
        value={current ?? ""}
        placeholder={placeholder}
        onChange={(e) => {
          const raw = e.target.value.replace(/\D/g, "").slice(0, kind === "year" ? 4 : 2);
          const num = raw ? Number(raw) : undefined;
          const next: [number | undefined, number | undefined, number | undefined] = [month, day, year];
          next[index] = num;
          commit(next[0], next[1], next[2]);
          if (raw.length >= max) refs.current[index + 1]?.focus();
        }}
        className={cn("border-0 bg-transparent p-0 text-center outline-none placeholder:text-[var(--color-faint)]", width)}
      />
    );
  }

  return (
    <div role="group" aria-label={ariaLabel} className={cn("pui-field flex w-fit items-center gap-1 tabular-nums", className)}>
      {segment("month", 0, 2, "w-6")}
      <span className="text-[var(--color-faint)]">/</span>
      {segment("day", 1, 2, "w-6")}
      <span className="text-[var(--color-faint)]">/</span>
      {segment("year", 2, 4, "w-10")}
    </div>
  );
}
