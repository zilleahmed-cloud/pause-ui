import { LiveBadge } from "./LiveBadge";
import { StaggerItem } from "./StaggerItem";
import { GlassCard } from "../GlassCard/GlassCard";
import { cn } from "../../../lib/cn";

export interface NetworkNode {
  id: string;
  label: string;
  /** Position within the card, 0–1. */
  x: number;
  y: number;
}

export interface NetworkEdge {
  from: string;
  to: string;
}

export interface NetworkGraph1C2Props {
  label: string;
  nodes: NetworkNode[];
  edges: NetworkEdge[];
  color?: string;
  live?: boolean;
  delay?: number;
  className?: string;
}

const VIEW_W = 240;
const VIEW_H = 150;

/**
 * Animated node graph — "connected things" pattern (linked accounts, active
 * integrations, a team's shared access, a service map). Nodes drift gently;
 * a point of light travels each edge on a loop, the way activity moves
 * across a live network.
 *
 * Driven entirely by CSS `@keyframes` (see `.animate-network-*` in
 * index.css), not framer-motion's `animate` prop: this card sits on a page
 * with several independent live-data hooks re-rendering the parent every
 * couple of seconds, and a declarative `animate` target given a fresh
 * object/array literal on each render gets reinterpreted as a new target —
 * visibly stalling an `Infinity`-repeat tween. Plain CSS animations run on
 * the compositor, independent of React's render cycle, the same reason
 * `Marquee` uses `.animate-marquee` instead.
 *
 * INPUT  — two separate connectors: `nodes` (points) and `edges` (connections
 *          between two points) — a node and an edge are different kinds of
 *          thing, not the same type repeated, so this is 2 signals in, not 1
 *          (corrected 2026-12-19, see docs/component-architecture.md). This
 *          component never simulates its own topology — whatever graph you
 *          pass in is what's drawn; `live` only toggles the "Live" badge.
 * OUTPUT — an animated glass network card; it renders only, no emitted events.
 */
export function NetworkGraph1C2({
  label,
  nodes,
  edges,
  color = "var(--color-amber)",
  live = true,
  delay = 0,
  className,
}: NetworkGraph1C2Props) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <GlassCard delay={delay} className={cn("w-[280px]", className)}>
      <div className="p-5">
        <StaggerItem className="flex items-center justify-between">
          <p className="text-xs font-medium text-white/50 light:text-black/50">{label}</p>
          {live && <LiveBadge />}
        </StaggerItem>
        <StaggerItem>
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            width="100%"
            height={VIEW_H}
            className="mt-3 overflow-visible"
          >
            {/* faint radar rings, pulsing outward from center */}
            {[0, 1.1, 2.2].map((offset) => (
              <circle
                key={offset}
                className="animate-network-radar"
                cx={VIEW_W / 2}
                cy={VIEW_H / 2}
                r={6}
                fill="none"
                stroke={color}
                strokeWidth={1}
                style={{ animationDelay: `${offset}s` }}
              />
            ))}

            {edges.map((edge, i) => {
              const a = byId[edge.from];
              const b = byId[edge.to];
              if (!a || !b) return null;
              const x1 = a.x * VIEW_W;
              const y1 = a.y * VIEW_H;
              const x2 = b.x * VIEW_W;
              const y2 = b.y * VIEW_H;
              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-line-strong)" strokeWidth={1} />
                  <circle
                    className="animate-network-pulse"
                    r={2.5}
                    fill={color}
                    style={{
                      offsetPath: `path('M ${x1} ${y1} L ${x2} ${y2}')`,
                      animationDelay: `${i * 0.5}s`,
                    }}
                  />
                </g>
              );
            })}

            {nodes.map((n, i) => (
              <g
                key={n.id}
                className="animate-network-float"
                style={{ animationDuration: `${2.6 + (i % 3) * 0.4}s`, animationDelay: `${i * 0.2}s` }}
              >
                <circle cx={n.x * VIEW_W} cy={n.y * VIEW_H} r={5} fill="var(--color-paper)" />
                <circle cx={n.x * VIEW_W} cy={n.y * VIEW_H} r={9} fill="none" stroke={color} strokeWidth={1} opacity={0.5} />
                <text
                  x={n.x * VIEW_W}
                  y={n.y * VIEW_H - 13}
                  textAnchor="middle"
                  className="fill-white/40 light:fill-black/45"
                  style={{ fontSize: 8 }}
                >
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
        </StaggerItem>
      </div>
    </GlassCard>
  );
}
