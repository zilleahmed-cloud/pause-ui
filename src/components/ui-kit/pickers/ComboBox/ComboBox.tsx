import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useClickOutside } from "../../shared/useClickOutside";
import { cn } from "../../../../lib/cn";

export interface ComboBoxOption {
  value: string;
  label: string;
}

export interface ComboBoxProps {
  options: ComboBoxOption[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}

/** A searchable `Select` — typing filters the option list, but committing a value still requires picking one of them (unlike `Autocomplete`). */
export function ComboBox({ options, value, onChange, placeholder = "Search…", className, "aria-label": ariaLabel = "Combo box" }: ComboBoxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));

  useClickOutside(ref, open, () => setOpen(false));

  return (
    <div ref={ref} className={cn("relative inline-block min-w-[200px]", className)}>
      <input
        aria-label={ariaLabel}
        aria-expanded={open}
        role="combobox"
        value={open ? query : selected?.label ?? ""}
        placeholder={placeholder}
        onFocus={() => {
          setOpen(true);
          setQuery("");
        }}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="pui-field"
      />
      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-1.5 shadow-[var(--shadow-card)]"
          >
            {filtered.length === 0 && <p className="px-3 py-2 text-sm text-[var(--color-faint)]">No matches</p>}
            {filtered.map((option) => (
              <div
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className="cursor-pointer rounded-xl px-3 py-2 text-sm text-[var(--color-muted)] transition-colors hover:bg-[var(--color-amber-subtle)] hover:text-[var(--color-paper)]"
              >
                {option.label}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
