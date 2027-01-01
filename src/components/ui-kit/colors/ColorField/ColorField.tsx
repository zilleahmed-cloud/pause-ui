import { useEffect, useState } from "react";
import { parseColor } from "../../../../lib/colorFlip";
import { ColorSwatch } from "../ColorSwatch/ColorSwatch";
import { cn } from "../../../../lib/cn";

export interface ColorFieldProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  "aria-label"?: string;
}

/** A text field for typing a color value (hex or rgba) — invalid input is rejected on blur/Enter, valid input shows a live swatch. */
export function ColorField({ value, onChange, className, "aria-label": ariaLabel = "Color value" }: ColorFieldProps) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);

  function commit() {
    if (parseColor(draft)) onChange(draft);
    else setDraft(value);
  }

  return (
    <div className={cn("pui-field flex items-center gap-2 p-0 pl-3 pr-2", className)}>
      <ColorSwatch color={parseColor(draft) ? draft : value} size={20} />
      <input
        aria-label={ariaLabel}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
        spellCheck={false}
        className="flex-1 border-0 bg-transparent p-0 py-2.5 font-mono text-xs outline-none"
      />
    </div>
  );
}
