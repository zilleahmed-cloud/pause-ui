import { useState } from "react";
import { cn } from "../../../../lib/cn";

export interface TableColumn<T> {
  key: keyof T & string;
  label: string;
  sortable?: boolean;
}

export interface TableProps<T extends { id: string }> {
  columns: TableColumn<T>[];
  rows: T[];
  className?: string;
  "aria-label"?: string;
}

/** A data table with click-to-sort column headers (ascending, then descending, then back to insertion order). */
export function Table<T extends { id: string }>({ columns, rows, className, "aria-label": ariaLabel = "Data table" }: TableProps<T>) {
  const [sort, setSort] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);

  function onSort(key: string) {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, direction: "asc" };
      if (prev.direction === "asc") return { key, direction: "desc" };
      return null;
    });
  }

  const sorted = sort
    ? [...rows].sort((a, b) => {
        const av = a[sort.key as keyof T];
        const bv = b[sort.key as keyof T];
        const cmp = av < bv ? -1 : av > bv ? 1 : 0;
        return sort.direction === "asc" ? cmp : -cmp;
      })
    : rows;

  return (
    <table role="table" aria-label={ariaLabel} className={cn("w-full border-collapse text-left text-sm", className)}>
      <thead>
        <tr className="border-b border-[var(--color-line)]">
          {columns.map((col) => (
            <th key={col.key} scope="col" aria-sort={sort?.key === col.key ? (sort.direction === "asc" ? "ascending" : "descending") : "none"} className="px-3 py-2 font-medium text-[var(--color-muted)]">
              {col.sortable ? (
                <button type="button" onClick={() => onSort(col.key)} className="pui-focus-ring inline-flex items-center gap-1 rounded hover:text-[var(--color-paper)]">
                  {col.label}
                  {sort?.key === col.key && <span>{sort.direction === "asc" ? "↑" : "↓"}</span>}
                </button>
              ) : (
                col.label
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((row) => (
          <tr key={row.id} className="border-b border-[var(--color-line)] last:border-b-0 hover:bg-[var(--color-surface-2)]">
            {columns.map((col) => (
              <td key={col.key} className="px-3 py-2.5 text-[var(--color-paper)]">
                {String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
