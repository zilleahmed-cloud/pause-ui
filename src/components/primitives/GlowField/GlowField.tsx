import { cn } from "../../../lib/cn";

export type GlowFieldTone = "violet" | "amber";

export interface GlowFieldProps {
  tone?: GlowFieldTone;
  className?: string;
}

const toneGradients: Record<GlowFieldTone, string> = {
  violet:
    "radial-gradient(60% 50% at 18% 0%, rgba(201,139,255,0.45) 0%, rgba(246,138,123,0.25) 35%, rgba(14,14,14,0) 70%)",
  amber:
    "radial-gradient(70% 60% at 80% 100%, rgba(245,163,92,0.35) 0%, rgba(242,137,127,0.18) 40%, rgba(14,14,14,0) 70%)",
};

/** Soft painterly light-leak used behind hero / CTA sections. */
export function GlowField({ tone = "violet", className }: GlowFieldProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ backgroundImage: toneGradients[tone] }}
    />
  );
}
