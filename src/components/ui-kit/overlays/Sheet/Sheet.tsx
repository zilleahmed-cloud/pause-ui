import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFocusTrap } from "../../shared/useFocusTrap";
import { cn } from "../../../../lib/cn";

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

/** A bottom sheet (mobile-style) — slides up over a backdrop, with a drag handle, same focus-trap/Escape behavior as `Modal`. */
export function Sheet({ open, onClose, children, className }: SheetProps) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/60" />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "pui-focus-ring relative w-full max-w-lg rounded-t-3xl border-t border-[var(--color-line)] bg-[var(--color-surface)] p-6 pb-8 shadow-[var(--shadow-card)]",
              className
            )}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--color-line-strong)]" />
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
