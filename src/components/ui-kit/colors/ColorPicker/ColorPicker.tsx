import { useMemo, useState } from "react";
import { ColorArea } from "../ColorArea/ColorArea";
import { ColorSlider } from "../ColorSlider/ColorSlider";
import { ColorField } from "../ColorField/ColorField";
import { parseColor } from "../../../../lib/colorFlip";
import { cn } from "../../../../lib/cn";

export interface ColorPickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

function hslToHex(h: number, s: number, l: number): string {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let [r, g, b] = [0, 0, 0];
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const rgba = parseColor(hex);
  if (!rgba) return { h: 0, s: 0, l: 50 };
  const { r, g, b } = rgba;
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: l * 100 };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) h = ((bn - rn) / d + 2) * 60;
  else h = ((rn - gn) / d + 4) * 60;
  return { h, s: s * 100, l: l * 100 };
}

/** The composite color picker — `ColorArea` + `ColorSlider` (hue) + `ColorField`, all driven by one hex value. */
export function ColorPicker({ value, onChange, className }: ColorPickerProps) {
  const [hsl, setHsl] = useState(() => hexToHsl(value));

  const hex = useMemo(() => hslToHex(hsl.h, hsl.s, hsl.l), [hsl]);

  function update(next: typeof hsl) {
    setHsl(next);
    onChange(hslToHex(next.h, next.s, next.l));
  }

  return (
    <div className={cn("w-[240px] rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4", className)}>
      <ColorArea hue={hsl.h} saturation={hsl.s} lightness={hsl.l} onChange={({ saturation, lightness }) => update({ ...hsl, s: saturation, l: lightness })} />
      <div className="mt-4">
        <ColorSlider hue={hsl.h} onChange={(h) => update({ ...hsl, h })} />
      </div>
      <div className="mt-4">
        <ColorField value={hex} onChange={onChange} />
      </div>
    </div>
  );
}
