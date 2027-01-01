interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

interface Hsla {
  h: number;
  s: number;
  l: number;
  a: number;
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

/** Parses "#rgb", "#rrggbb", "rgb(...)" or "rgba(...)" into {r,g,b,a}. */
export function parseColor(input: string): Rgba | null {
  const str = input.trim();

  const hex = str.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const h = hex[1];
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const num = parseInt(full, 16);
    return { r: (num >> 16) & 0xff, g: (num >> 8) & 0xff, b: num & 0xff, a: 1 };
  }

  const fn = str.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/i);
  if (fn) {
    return {
      r: Math.round(Number(fn[1])),
      g: Math.round(Number(fn[2])),
      b: Math.round(Number(fn[3])),
      a: fn[4] !== undefined ? Number(fn[4]) : 1,
    };
  }

  return null;
}

function rgbToHsl({ r, g, b }: Rgba): Pick<Hsla, "h" | "s" | "l"> {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: l * 100 };

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  switch (max) {
    case rn:
      h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
      break;
    case gn:
      h = ((bn - rn) / d + 2) * 60;
      break;
    default:
      h = ((rn - gn) / d + 4) * 60;
  }
  return { h, s: s * 100, l: l * 100 };
}

function hslToRgb({ h, s, l }: Pick<Hsla, "h" | "s" | "l">): Pick<Rgba, "r" | "g" | "b"> {
  const sn = s / 100, ln = l / 100;
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;
  let rp = 0, gp = 0, bp = 0;
  if (h < 60) [rp, gp, bp] = [c, x, 0];
  else if (h < 120) [rp, gp, bp] = [x, c, 0];
  else if (h < 180) [rp, gp, bp] = [0, c, x];
  else if (h < 240) [rp, gp, bp] = [0, x, c];
  else if (h < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  return { r: Math.round((rp + m) * 255), g: Math.round((gp + m) * 255), b: Math.round((bp + m) * 255) };
}

function toCssString({ r, g, b, a }: Rgba): string {
  if (a >= 1) {
    const hex = (n: number) => n.toString(16).padStart(2, "0");
    return `#${hex(r)}${hex(g)}${hex(b)}`;
  }
  return `rgba(${r}, ${g}, ${b}, ${Math.round(a * 100) / 100})`;
}

/**
 * Flips a color's lightness (background-relative emphasis) while keeping its
 * hue, saturation and alpha — the single rule that turns one dark-mode role
 * color into its light-mode counterpart, and back.
 */
export function flipLightness(input: string): string {
  const rgba = parseColor(input);
  if (!rgba) return input;
  const hsl = rgbToHsl(rgba);
  const flipped = { ...hsl, l: 100 - hsl.l };
  const rgb = hslToRgb(flipped);
  return toCssString({ ...rgb, a: clamp01(rgba.a) });
}

/** Extracts just the RGB hex (alpha dropped) — for binding a native `<input type="color">`. */
export function toHexRgb(input: string): string {
  const rgba = parseColor(input);
  if (!rgba) return "#000000";
  const hex = (n: number) => n.toString(16).padStart(2, "0");
  return `#${hex(rgba.r)}${hex(rgba.g)}${hex(rgba.b)}`;
}

/** Replaces a color's RGB while keeping its existing alpha. */
export function withRgb(existing: string, hex: string): string {
  const prev = parseColor(existing);
  const next = parseColor(hex);
  if (!next) return existing;
  return toCssString({ ...next, a: prev ? prev.a : 1 });
}

function clampL(l: number): number {
  return Math.min(100, Math.max(0, l));
}

export interface AccentStates {
  hover: string;
  active: string;
  subtle: string;
  focus: string;
}

/**
 * Derives a color's interactive states from one base value — same hue and
 * saturation, lightness shifted for hover/active, alpha-tinted for
 * subtle/focus — so editing one swatch updates all four instead of hand-
 * tuning each separately.
 */
export function deriveAccentStates(input: string): AccentStates {
  const rgba = parseColor(input);
  if (!rgba) return { hover: input, active: input, subtle: input, focus: input };
  const hsl = rgbToHsl(rgba);

  const hover = hslToRgb({ ...hsl, l: clampL(hsl.l - 8) });
  const active = hslToRgb({ ...hsl, l: clampL(hsl.l - 16) });

  return {
    hover: toCssString({ ...hover, a: clamp01(rgba.a) }),
    active: toCssString({ ...active, a: clamp01(rgba.a) }),
    subtle: toCssString({ r: rgba.r, g: rgba.g, b: rgba.b, a: 0.14 }),
    focus: toCssString({ r: rgba.r, g: rgba.g, b: rgba.b, a: 0.45 }),
  };
}
