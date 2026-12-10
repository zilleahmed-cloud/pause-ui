import { useId } from "react";
import { motion } from "framer-motion";
import { useLiveValue } from "../../../lib/useLiveValue";
import { AnimatedNumber } from "./AnimatedNumber";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface RiskDriver {
  label: string;
  /** Signed delta shown beside the label, e.g. "+9". */
  delta: string;
  /** Bar fill fraction, 0–1. */
  value: number;
}

export interface StatusGaugeCardProps {
  eyebrow: string;
  label: string;
  /** 0–1. Pass this to attach a real reading; omit it and the dial self-simulates from `seed`. */
  value?: number;
  /** Simulation seed, used only when `value` is omitted. */
  seed?: number;
  status: string;
  statusTone?: "amber" | "coral" | "emerald";
  drivers?: RiskDriver[];
  delay?: number;
  className?: string;
}

const toneStyle: Record<NonNullable<StatusGaugeCardProps["statusTone"]>, string> = {
  amber: "text-[var(--color-amber)]",
  coral: "text-[var(--color-coral)]",
  emerald: "text-emerald-300",
};

// Fixed low→high severity ramp for the dial ticks — not the brand's
// --color-amber/--color-coral vars directly, since the gradient needs to
// interpolate between concrete stops. Same hex values as those tokens plus
// emerald at the low end, so it still reads as "this kit's palette."
const GAUGE_STOPS: [string, string, string] = ["#34d399", "#f5a35c", "#f2897f"];

function lerpHex(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ar = (pa >> 16) & 0xff, ag = (pa >> 8) & 0xff, ab = pa & 0xff;
  const br = (pb >> 16) & 0xff, bg = (pb >> 8) & 0xff, bb = pb & 0xff;
  return `rgb(${Math.round(ar + (br - ar) * t)}, ${Math.round(ag + (bg - ag) * t)}, ${Math.round(ab + (bb - ab) * t)})`;
}

function gaugeColor(t: number) {
  return t < 0.5 ? lerpHex(GAUGE_STOPS[0], GAUGE_STOPS[1], t / 0.5) : lerpHex(GAUGE_STOPS[1], GAUGE_STOPS[2], (t - 0.5) / 0.5);
}

const TICK_COUNT = 28;
const CX = 100;
const CY = 96;
const R_OUTER = 88;
const R_INNER = 76;
const R_NEEDLE = 68;

function tickPoint(angle: number, r: number) {
  return { x: CX + r * Math.cos(angle), y: CY - r * Math.sin(angle) };
}

/**
 * Speedometer-style gauge + verdict + ranked driver bars — "one dial, one
 * headline, what's pushing it" pattern (composite risk, system load, demand
 * pressure).
 *
 * INPUT  — `value?: number` (0–1): the attach point. Supply it to drive the
 *          dial from a real reading; omit it and the needle self-simulates
 *          a bounded random walk from `seed`, so the gauge is always
 *          genuinely live rather than a frozen illustration.
 * OUTPUT — an animated glass dial card; it renders only, no emitted events.
 */
export function StatusGaugeCard({
  eyebrow,
  label,
  value,
  seed = 0.7,
  status,
  statusTone = "amber",
  drivers = [],
  delay = 0,
  className,
}: StatusGaugeCardProps) {
  const simulated = useLiveValue(seed, { min: 0.15, max: 0.95, volatility: 0.04, intervalMs: 2400 });
  const resolved = value ?? simulated.value;
  const clamped = Math.min(1, Math.max(0, resolved));
  const needleAngle = Math.PI * (1 - clamped);
  const needleTip = tickPoint(needleAngle, R_NEEDLE);
  const gradientId = `needle-fade-${useId()}`;

  return (
    <GlassCard delay={delay} className={cn("w-[520px] max-w-full", className)}>
      <div className="p-6">
        <StaggerItem>
          <p className="text-[10px] uppercase tracking-wide text-white/40 light:text-black/45">{eyebrow}</p>
          <p className="mt-1 text-sm font-medium text-white light:text-black">{label}</p>
        </StaggerItem>

        <StaggerItem className="mt-2 flex items-center gap-6">
          <div className="flex shrink-0 flex-col items-center">
            <svg viewBox={`0 0 ${CX * 2} ${CY + 16}`} width={200} height={CY + 16}>
              <defs>
                <linearGradient
                  id={gradientId}
                  gradientUnits="userSpaceOnUse"
                  x1={needleTip.x}
                  y1={needleTip.y}
                  x2={CX}
                  y2={CY}
                >
                  <stop offset="0%" stopColor="var(--color-paper)" stopOpacity={1} />
                  <stop offset="100%" stopColor="var(--color-paper)" stopOpacity={0} />
                </linearGradient>
              </defs>
              {Array.from({ length: TICK_COUNT }, (_, i) => {
                const t = i / (TICK_COUNT - 1);
                const angle = Math.PI * (1 - t);
                const a = tickPoint(angle, R_INNER);
                const b = tickPoint(angle, R_OUTER);
                // fade the ticks near both base ends, full strength near the top
                const edgeFade = Math.sin(angle);
                return (
                  <line
                    key={i}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={gaugeColor(t)}
                    strokeOpacity={0.25 + edgeFade * 0.75}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                );
              })}
              <text x={tickPoint(Math.PI, R_OUTER + 10).x} y={tickPoint(Math.PI, R_OUTER + 10).y + 3} textAnchor="middle" className="fill-white/30 light:fill-black/35" style={{ fontSize: 9 }}>
                0
              </text>
              <text x={CX} y={CY - R_OUTER - 8} textAnchor="middle" className="fill-white/30 light:fill-black/35" style={{ fontSize: 9 }}>
                50
              </text>
              <text x={tickPoint(0, R_OUTER + 10).x} y={tickPoint(0, R_OUTER + 10).y + 3} textAnchor="middle" className="fill-white/30 light:fill-black/35" style={{ fontSize: 9 }}>
                100
              </text>
              <motion.line
                x1={CX}
                y1={CY}
                animate={{ x2: needleTip.x, y2: needleTip.y }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                stroke={`url(#${gradientId})`}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            </svg>
            <AnimatedNumber
              value={clamped * 100}
              format={(n) => `${Math.round(n)}`}
              className="-mt-1 text-3xl font-light text-white light:text-black"
            />
          </div>

          <div className="flex-1 text-left">
            <p className={cn("text-xl font-light uppercase tracking-wide", toneStyle[statusTone])}>{status}</p>
            {drivers.length > 0 && (
              <>
                <p className="mt-2 text-[10px] uppercase tracking-wide text-white/30 light:text-black/35">Top drivers</p>
                <div className="mt-2 flex flex-col gap-2">
                  {drivers.map((d, i) => (
                    <div key={d.label}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-white/70 light:text-black/70">{d.label}</span>
                        <span className="text-white/50 light:text-black/50">{d.delta}</span>
                      </div>
                      <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10 light:bg-black/10">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${Math.round(d.value * 100)}%`, backgroundColor: gaugeColor(0.5 + (i / Math.max(1, drivers.length - 1)) * 0.5) }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
