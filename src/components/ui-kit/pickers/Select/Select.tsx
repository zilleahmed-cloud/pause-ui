import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useClickOutside } from "../../shared/useClickOutside";
import { cn } from "../../../../lib/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  options: SelectOption[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}

/** A button that opens a listbox of options — Up/Down moves the highlighted option, Enter selects it, Escape closes. */
export function Select({ options, value, onChange, placeholder = "Select…", className, "aria-label": ariaLabel }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useClickOutside(ref, open, () => setOpen(false));

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) {
        onChange(options[highlighted].value);
        setOpen(false);
      } else setOpen(true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      else setHighlighted((h) => (h + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => (h - 1 + options.length) % options.length);
    }
  }

  return (
    <div ref={ref} className={cn("relative inline-block min-w-[180px]", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className="pui-field pui-focus-ring flex w-full items-center justify-between text-left"
      >
        <span className={selected ? "text-[var(--color-paper)]" : "text-[var(--color-faint)]"}>{selected?.label ?? placeholder}</span>
        <svg viewBox="0 0 24 24" className={cn("h-4 w-4 text-[var(--color-muted)] transition-transform", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="absolute z-20 mt-1 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-1.5 shadow-[var(--shadow-card)]"
          >
            {options.map((option, i) => (
              <div
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onMouseEnter={() => setHighlighted(i)}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={cn(
                  "cursor-pointer rounded-xl px-3 py-2 text-sm transition-colors",
                  i === highlighted ? "bg-[var(--color-amber-subtle)] text-[var(--color-paper)]" : "text-[var(--color-muted)]"
                )}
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
