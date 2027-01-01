import { ToggleButton } from "../ToggleButton/ToggleButton";
import { cn } from "../../../../lib/cn";

export interface ToggleButtonGroupOption {
  value: string;
  label: string;
}

export interface ToggleButtonGroupProps {
  options: ToggleButtonGroupOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
  /** "single" behaves like a segmented control; "multiple" lets several stay pressed. */
  selectionMode?: "single" | "multiple";
  className?: string;
}

/** A row of `ToggleButton`s sharing one selection — single (segmented control) or multiple (filter chips). */
export function ToggleButtonGroup({ options, selected, onChange, selectionMode = "single", className }: ToggleButtonGroupProps) {
  function toggle(value: string) {
    if (selectionMode === "single") {
      onChange([value]);
      return;
    }
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
  }

  return (
    <div role="group" className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => (
        <ToggleButton key={option.value} pressed={selected.includes(option.value)} onChange={() => toggle(option.value)}>
          {option.label}
        </ToggleButton>
      ))}
    </div>
  );
}
