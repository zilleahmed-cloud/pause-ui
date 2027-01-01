import { useId, useRef, useState, type ReactElement } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cloneElement } from "react";

export interface TooltipProps {
  content: string;
  children: ReactElement<{ "aria-describedby"?: string }>;
  delay?: number;
}

/** Shows `content` on hover or keyboard focus of `children` (after `delay` ms), hides on blur/mouse-leave/Escape. */
export function Tooltip({ content, children, delay = 300 }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();

  function show() {
    timer.current = setTimeout(() => setVisible(true), delay);
  }
  function hide() {
    clearTimeout(timer.current);
    setVisible(false);
  }

  return (
    <span
      className="relative inline-block"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      onKeyDown={(e) => e.key === "Escape" && hide()}
    >
      {cloneElement(children, { "aria-describedby": id })}
      <AnimatePresence>
        {visible && (
          <motion.span
            role="tooltip"
            id={id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.1 }}
            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--color-paper)] px-2.5 py-1.5 text-xs text-[var(--color-ink)]"
          >
            {content}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
