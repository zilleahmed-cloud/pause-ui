import type { ReactNode } from "react";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface SectionHeadingProps {
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
}

/** Centered (or left-aligned) title + description used to open most sections. */
export function SectionHeading({ title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <RevealOnScroll
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "mx-0 text-left",
        className,
      )}
    >
      <h2 className="text-[length:var(--font-size-subheading)] font-extralight leading-tight tracking-[-0.01em] text-white light:text-[#15140f]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[length:var(--font-size-body)] text-white/60 light:text-black/55">{description}</p>
      )}
    </RevealOnScroll>
  );
}
