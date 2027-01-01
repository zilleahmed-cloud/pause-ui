import { cn } from "../../../../lib/cn";

export interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  "aria-label"?: string;
  className?: string;
}

/** A native range input restyled to match the kit — keyboard (arrows/Home/End/Page) comes free from the underlying `<input type="range">`. */
export function Slider({ value, onChange, min = 0, max = 100, step = 1, "aria-label": ariaLabel = "Value", className }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex-1">
        <div className="h-1.5 w-full rounded-full bg-[var(--color-line-strong)]">
          <div className="h-1.5 rounded-full bg-[var(--color-amber)]" style={{ width: `${pct}%` }} />
        </div>
        <input
          type="range"
          aria-label={ariaLabel}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="pui-focus-ring absolute inset-0 h-1.5 w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[var(--color-amber)] [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--color-amber)]"
        />
      </div>
      <span className="w-8 shrink-0 text-right text-xs tabular-nums text-[var(--color-muted)]">{value}</span>
    </div>
  );
}
