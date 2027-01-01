import { useId } from "react";
import { cn } from "../../../../lib/cn";

export interface RadioGroupOption {
  value: string;
  label: string;
}

export interface RadioGroupProps {
  label?: string;
  options: RadioGroupOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function RadioGroup({ label, options, value, onChange, className }: RadioGroupProps) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-col gap-2.5", className)}>
      {label && <p className="text-sm font-medium text-[var(--color-paper)]">{label}</p>}
      {options.map((option) => (
        <label key={option.value} className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--color-paper)]">
          <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
            <input
              type="radio"
              name={name}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="pui-focus-ring peer absolute inset-0 m-0 h-full w-full cursor-pointer appearance-none rounded-full border border-[var(--color-line-strong)] bg-[var(--color-surface)] checked:border-[var(--color-amber)]"
            />
            <span className="pointer-events-none absolute h-2.5 w-2.5 scale-0 rounded-full bg-[var(--color-amber)] transition-transform peer-checked:scale-100" />
          </span>
          {option.label}
        </label>
      ))}
    </div>
  );
}
