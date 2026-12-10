import { useEffect, useRef, useState } from "react";

export interface UseLiveValueOptions {
  min?: number;
  max?: number;
  /** Max absolute change applied on each tick. */
  volatility?: number;
  /** Milliseconds between ticks. */
  intervalMs?: number;
  /** Pause ticking (e.g. when the card isn't visible). */
  paused?: boolean;
}

/**
 * Simulates a live-updating metric with a bounded random walk. Swap this out
 * for a real subscription/poll later — every card in this library only reads
 * the returned number, so the data source is a one-line change.
 */
export function useLiveValue(initial: number, options: UseLiveValueOptions = {}) {
  const { min = -Infinity, max = Infinity, volatility = initial * 0.02 || 1, intervalMs = 2200, paused = false } = options;
  const [value, setValue] = useState(initial);
  const prevRef = useRef(initial);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setValue((v) => {
        prevRef.current = v;
        const delta = (Math.random() * 2 - 1) * volatility;
        return Math.min(max, Math.max(min, v + delta));
      });
    }, intervalMs);
    return () => clearInterval(id);
  }, [min, max, volatility, intervalMs, paused]);

  const direction = value > prevRef.current ? "up" : value < prevRef.current ? "down" : "flat";
  return { value, direction } as const;
}

export interface UseLiveSeriesOptions extends UseLiveValueOptions {
  length?: number;
}

/**
 * Same random-walk simulation as useLiveValue, but keeps a fixed-length
 * trailing window of points for sparklines/bar charts.
 */
export function useLiveSeries(initial: number, options: UseLiveSeriesOptions = {}) {
  const { length = 12, ...rest } = options;
  const [series, setSeries] = useState<number[]>(() => Array.from({ length }, () => initial));
  const { min = -Infinity, max = Infinity, volatility = initial * 0.08 || 1, intervalMs = 2200, paused = false } = rest;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setSeries((prev) => {
        const last = prev[prev.length - 1] ?? initial;
        const delta = (Math.random() * 2 - 1) * volatility;
        const next = Math.min(max, Math.max(min, last + delta));
        return [...prev.slice(1), next];
      });
    }, intervalMs);
    return () => clearInterval(id);
  }, [min, max, volatility, intervalMs, paused, initial]);

  return series;
}
