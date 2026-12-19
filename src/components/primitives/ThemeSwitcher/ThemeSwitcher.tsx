import { useId, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../theme/ThemeProvider";
import { cn } from "../../../lib/cn";

type ThemeChoice = "light" | "dark" | "system";

export interface ThemeSwitcherProps {
  /** Switch: a single sliding toggle. Button: one icon cycling the choice. Segmented: three labeled options with a sliding highlight. */
  variant?: "switch" | "button" | "segmented";
  className?: string;
}

const choices: ThemeChoice[] = ["light", "dark", "system"];

/**
 * Light/Dark/System theme control, in three built-in shapes, sitting on top
 * of this kit's existing `ThemeProvider`/`useTheme` (no change made to that
 * shared file — this only reads and calls its `toggle()`). Unlike the
 * original, "System" here is resolved once, on selection, rather than kept
 * live-following the OS setting — following the OS continuously would mean
 * wiring a `matchMedia` listener into the shared theme provider itself,
 * a bigger, riskier change than this component's own scope.
 *
 * INPUT  — none (reads the existing theme context). OUTPUT — none directly;
 * it calls the existing `toggle()`, which is itself an existing effect, not
 * a new one introduced here.
 */
export function ThemeSwitcher({ variant = "segmented", className }: ThemeSwitcherProps) {
  const { theme, toggle } = useTheme();
  const [choice, setChoice] = useState<ThemeChoice>(theme);
  const pillId = useId();

  function select(next: ThemeChoice) {
    setChoice(next);
    const target =
      next === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : next;
    if (target !== theme) toggle();
  }

  if (variant === "switch") {
    return (
      <button
        onClick={() => select(theme === "light" ? "dark" : "light")}
        aria-label="Toggle theme"
        className={cn(
          "relative h-7 w-12 shrink-0 rounded-full border border-[var(--color-line-strong)] bg-white/5 light:bg-black/5",
          className,
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-[var(--shadow-raised)] light:bg-[#15140f]"
          style={{ left: theme === "light" ? 2 : 22 }}
        />
      </button>
    );
  }

  if (variant === "button") {
    const order: ThemeChoice[] = ["light", "dark", "system"];
    return (
      <button
        onClick={() => select(order[(order.indexOf(choice) + 1) % order.length])}
        aria-label={`Theme: ${choice}`}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line)] text-xs uppercase text-white/70 light:text-black/60",
          className,
        )}
      >
        {choice === "light" ? "☀" : choice === "dark" ? "☾" : "◐"}
      </button>
    );
  }

  return (
    <div className={cn("relative inline-flex rounded-full border border-[var(--color-line-strong)] p-1", className)}>
      {choices.map((c) => (
        <button
          key={c}
          onClick={() => select(c)}
          className="relative z-10 rounded-full px-3 py-1.5 text-xs capitalize text-white/60 transition-colors light:text-black/55"
          style={{ color: choice === c ? "var(--color-paper)" : undefined }}
        >
          {choice === c && (
            <motion.span
              layoutId={`theme-switcher-pill-${pillId}`}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="absolute inset-0 -z-10 rounded-full bg-white/10 light:bg-black/10"
            />
          )}
          {c}
        </button>
      ))}
    </div>
  );
}
