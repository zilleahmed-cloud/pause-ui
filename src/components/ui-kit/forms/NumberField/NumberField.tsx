import { cn } from "../../../../lib/cn";

export interface NumberFieldProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  "aria-label"?: string;
}

/** A number input with +/- steppers, clamped to `min`/`max` — arrow keys on the field also step. */
export function NumberField({ value, onChange, min, max, step = 1, className, "aria-label": ariaLabel }: NumberFieldProps) {
  function clamp(n: number) {
    let v = n;
    if (min !== undefined) v = Math.max(min, v);
    if (max !== undefined) v = Math.min(max, v);
    return v;
  }

  return (
    <div className={cn("pui-field flex items-center gap-2 p-0 pl-3", className)}>
      <input
        type="number"
        role="spinbutton"
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(clamp(Number(e.target.value)))}
        className="w-full flex-1 border-0 bg-transparent p-0 py-2.5 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <div className="flex shrink-0 flex-col border-l border-[var(--color-line)]">
        <button
          type="button"
          aria-label="Increment"
          onClick={() => onChange(clamp(value + step))}
          className="pui-focus-ring px-2.5 py-0.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-paper)]"
        >
          ▲
        </button>
        <button
          type="button"
          aria-label="Decrement"
          onClick={() => onChange(clamp(value - step))}
          className="pui-focus-ring px-2.5 py-0.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-paper)]"
        >
          ▼
        </button>
      </div>
    </div>
  );
}
