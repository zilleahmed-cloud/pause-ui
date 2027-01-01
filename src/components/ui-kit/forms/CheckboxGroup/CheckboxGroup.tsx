import { Checkbox } from "../Checkbox/Checkbox";
import { cn } from "../../../../lib/cn";

export interface CheckboxGroupOption {
  value: string;
  label: string;
}

export interface CheckboxGroupProps {
  label?: string;
  options: CheckboxGroupOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  className?: string;
}

export function CheckboxGroup({ label, options, selected, onChange, className }: CheckboxGroupProps) {
  function toggle(value: string) {
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
  }

  return (
    <div role="group" aria-label={label} className={cn("flex flex-col gap-2.5", className)}>
      {label && <p className="text-sm font-medium text-[var(--color-paper)]">{label}</p>}
      {options.map((option) => (
        <Checkbox key={option.value} checked={selected.includes(option.value)} onChange={() => toggle(option.value)}>
          {option.label}
        </Checkbox>
      ))}
    </div>
  );
}
