import { ColorSwatch } from "../ColorSwatch/ColorSwatch";
import { cn } from "../../../../lib/cn";

export interface ColorSwatchPickerProps {
  colors: string[];
  value: string;
  onChange: (color: string) => void;
  className?: string;
}

/** A palette of `ColorSwatch`es — click one to select it, the selected one gets a ring. */
export function ColorSwatchPicker({ colors, value, onChange, className }: ColorSwatchPickerProps) {
  return (
    <div role="radiogroup" aria-label="Color swatches" className={cn("flex flex-wrap gap-2", className)}>
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          role="radio"
          aria-checked={color === value}
          aria-label={color}
          onClick={() => onChange(color)}
          className={cn("pui-focus-ring rounded-md", color === value && "ring-2 ring-[var(--color-amber)] ring-offset-2 ring-offset-[var(--color-surface)]")}
        >
          <ColorSwatch color={color} />
        </button>
      ))}
    </div>
  );
}
