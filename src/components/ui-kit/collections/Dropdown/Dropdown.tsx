import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useClickOutside } from "../../shared/useClickOutside";
import { cn } from "../../../../lib/cn";

export interface DropdownItem {
  key: string;
  label: string;
  onSelect: () => void;
  destructive?: boolean;
}

export interface DropdownProps {
  /** Render prop, matching `Popover` — spread the given props onto your own trigger element instead of nesting a second interactive element inside Dropdown's. */
  trigger: (props: { onClick: () => void; "aria-haspopup": "menu"; "aria-expanded": boolean }) => ReactNode;
  items: DropdownItem[];
  className?: string;
}

/** A menu button — opens a list of actions (not a selection state, unlike `ListBox`/`Select`); Up/Down moves, Enter activates, Escape closes. */
export function Dropdown({ trigger, items, className }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useClickOutside(ref, open, () => setOpen(false));

  function onMenuKeyDown(e: React.KeyboardEvent, index: number) {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    itemRefs.current[next]?.focus();
  }

  return (
    <div ref={ref} className="relative inline-block">
      {trigger({ onClick: () => setOpen((o) => !o), "aria-haspopup": "menu", "aria-expanded": open })}
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className={cn("absolute z-20 mt-2 min-w-[180px] rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-1.5 shadow-[var(--shadow-card)]", className)}
          >
            {items.map((item, i) => (
              <button
                key={item.key}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                role="menuitem"
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                }}
                onKeyDown={(e) => onMenuKeyDown(e, i)}
                className={cn(
                  "pui-focus-ring flex w-full items-center rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-[var(--color-amber-subtle)]",
                  item.destructive ? "text-[var(--color-coral)]" : "text-[var(--color-paper)]"
                )}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
