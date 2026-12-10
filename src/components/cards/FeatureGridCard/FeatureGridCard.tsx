import type { ReactNode } from "react";
import { RevealOnScroll } from "../../primitives/RevealOnScroll/RevealOnScroll";
import { cn } from "../../../lib/cn";

export interface FeatureGridCardProps {
  title: string;
  description: string;
  media: ReactNode;
  delay?: number;
  className?: string;
}

/** Small bento-grid card: media panel on top, title + description below. */
export function FeatureGridCard({ title, description, media, delay = 0, className }: FeatureGridCardProps) {
  return (
    <RevealOnScroll
      delay={delay}
      className={cn(
        "overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-surface)] text-left",
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full">{media}</div>
      <div className="p-6">
        <h3 className="text-lg font-light text-white light:text-[#15140f]">{title}</h3>
        <p className="mt-1 text-sm text-white/55 light:text-black/55">{description}</p>
      </div>
    </RevealOnScroll>
  );
}
