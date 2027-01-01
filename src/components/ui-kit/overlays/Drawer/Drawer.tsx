import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFocusTrap } from "../../shared/useFocusTrap";
import { CloseButton } from "../../buttons/CloseButton/CloseButton";
import { cn } from "../../../../lib/cn";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  side?: "left" | "right";
  className?: string;
}

/** A side panel that slides in over a backdrop — same focus-trap/Escape/restore-focus behavior as `Modal`. */
export function Drawer({ open, onClose, title, children, side = "right", className }: DrawerProps) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/60" />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={typeof title === "string" ? title : undefined}
            tabIndex={-1}
            initial={{ x: side === "right" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: side === "right" ? "100%" : "-100%" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "pui-focus-ring absolute top-0 h-full w-full max-w-sm border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)]",
              side === "right" ? "right-0 border-l" : "left-0 border-r",
              className
            )}
          >
            {title && (
              <div className="mb-4 flex items-start justify-between gap-4">
                <h2 className="text-lg font-medium text-[var(--color-paper)]">{title}</h2>
                <CloseButton onClick={onClose} />
              </div>
            )}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
