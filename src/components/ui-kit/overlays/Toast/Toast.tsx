import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloseButton } from "../../buttons/CloseButton/CloseButton";

export interface ToastOptions {
  tone?: "default" | "success" | "danger";
  durationMs?: number;
}

interface ToastItem extends ToastOptions {
  id: number;
  message: string;
}

const ToastContext = createContext<{ show: (message: string, options?: ToastOptions) => void } | null>(null);

const toneClass: Record<NonNullable<ToastOptions["tone"]>, string> = {
  default: "border-[var(--color-line)]",
  success: "border-[var(--color-amber)]",
  danger: "border-[var(--color-coral)]",
};

let nextId = 1;

/** Wrap the app (or a page) with this once; call `useToast().show(message)` anywhere inside to stack a notification, top-right, auto-dismissing. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const show = useCallback((message: string, options?: ToastOptions) => {
    const id = nextId++;
    const duration = options?.durationMs ?? 4000;
    setToasts((prev) => [...prev, { id, message, tone: options?.tone ?? "default" }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
  }, []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed right-4 top-4 z-50 flex flex-col gap-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className={`pointer-events-auto flex items-center gap-3 rounded-xl border bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-paper)] shadow-[var(--shadow-raised)] ${toneClass[t.tone ?? "default"]}`}
            >
              {t.message}
              <CloseButton onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))} className="h-6 w-6" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}
