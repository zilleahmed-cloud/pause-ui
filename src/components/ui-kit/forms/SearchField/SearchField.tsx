import { cn } from "../../../../lib/cn";

export interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}

/** A text input with a search icon and a clear (×) button that appears once there's a value. */
export function SearchField({ value, onChange, placeholder = "Search…", className, "aria-label": ariaLabel = "Search" }: SearchFieldProps) {
  return (
    <div className={cn("pui-field flex items-center gap-2 p-0 pl-3 pr-2", className)}>
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[var(--color-muted)]" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        role="searchbox"
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 border-0 bg-transparent p-0 py-2.5 outline-none [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="pui-focus-ring flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] hover:text-[var(--color-paper)]"
        >
          ×
        </button>
      )}
    </div>
  );
}
