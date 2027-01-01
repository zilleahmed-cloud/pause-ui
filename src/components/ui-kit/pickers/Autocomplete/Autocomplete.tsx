import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useClickOutside } from "../../shared/useClickOutside";
import { cn } from "../../../../lib/cn";

export interface AutocompleteProps {
  suggestions: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}

/** A free-text field with suggestions — unlike `ComboBox`, any typed value can be committed, not only one from the list. */
export function Autocomplete({ suggestions, value, onChange, placeholder, className, "aria-label": ariaLabel = "Autocomplete" }: AutocompleteProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const filtered = value ? suggestions.filter((s) => s.toLowerCase().includes(value.toLowerCase()) && s !== value) : suggestions;

  useClickOutside(ref, open, () => setOpen(false));

  return (
    <div ref={ref} className={cn("relative inline-block min-w-[200px]", className)}>
      <input
        aria-label={ariaLabel}
        value={value}
        placeholder={placeholder}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
        }}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="pui-field"
      />
      <AnimatePresence>
        {open && filtered.length > 0 && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-1.5 shadow-[var(--shadow-card)]"
          >
            {filtered.map((s) => (
              <div
                key={s}
                role="option"
                onClick={() => {
                  onChange(s);
                  setOpen(false);
                }}
                className="cursor-pointer rounded-xl px-3 py-2 text-sm text-[var(--color-muted)] transition-colors hover:bg-[var(--color-amber-subtle)] hover:text-[var(--color-paper)]"
              >
                {s}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
