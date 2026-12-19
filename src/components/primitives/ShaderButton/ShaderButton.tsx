import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

export interface ShaderButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
}

/**
 * The original uses a live GPU shader (Framer's native shader node) for
 * organic moving light bands — not reproducible without WebGL/GLSL, which is
 * out of scope here. This approximates the same impression with a CSS
 * conic-gradient animated via `background-position`/`@keyframes` (see
 * `.shader-button-bands` in index.css) — a deliberate scope-down from a real
 * shader to a CSS stand-in, not a 1:1 rebuild.
 *
 * INPUT  — `children` (the label) and an optional `href`. OUTPUT — none.
 */
export function ShaderButton({ children, href, className }: ShaderButtonProps) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      className={cn(
        "shader-button-bands relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium text-white",
        className,
      )}
    >
      <span className="relative z-10">{children}</span>
    </Tag>
  );
}
