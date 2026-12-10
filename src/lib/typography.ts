export interface RatioOption {
  label: string;
  value: number;
}

export const RATIO_OPTIONS: RatioOption[] = [
  { label: "Minor Second · 1.067", value: 1.067 },
  { label: "Major Second · 1.125", value: 1.125 },
  { label: "Minor Third · 1.2", value: 1.2 },
  { label: "Major Third · 1.25", value: 1.25 },
  { label: "Perfect Fourth · 1.333", value: 1.333 },
  { label: "Perfect Fifth · 1.5", value: 1.5 },
  { label: "Golden Ratio · 1.618", value: 1.618 },
  { label: "Octave · 2", value: 2 },
];

export const HEADING_SIZE_OPTIONS = [32, 40, 48, 56, 64, 72, 80, 96, 112, 128];

export interface FontOption {
  label: string;
  stack: string;
}

export const FONT_OPTIONS: FontOption[] = [
  { label: "Noto Sans", stack: '"Noto Sans", system-ui, sans-serif' },
  { label: "Inter", stack: '"Inter", system-ui, sans-serif' },
  { label: "Space Grotesk", stack: '"Space Grotesk", system-ui, sans-serif' },
  { label: "Playfair Display", stack: '"Playfair Display", Georgia, serif' },
  { label: "IBM Plex Mono", stack: '"IBM Plex Mono", ui-monospace, monospace' },
];

export interface TypographySettings {
  headingPx: number;
  ratio: number;
  fontStack: string;
}

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  headingPx: 72,
  ratio: 1.5,
  fontStack: FONT_OPTIONS[0].stack,
};

export interface DerivedSizes {
  headingPx: number;
  subheadingPx: number;
  bodyPx: number;
}

/** Heading is the control; subheading and body step down from it by the same ratio. */
export function deriveSizes({ headingPx, ratio }: TypographySettings): DerivedSizes {
  const subheadingPx = headingPx / ratio;
  const bodyPx = subheadingPx / ratio;
  return { headingPx, subheadingPx, bodyPx };
}

const STORAGE_KEY = "fintech-ui-kit-typography";

export function loadTypography(): TypographySettings {
  if (typeof window === "undefined") return DEFAULT_TYPOGRAPHY;
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!stored) return DEFAULT_TYPOGRAPHY;
    return {
      headingPx: typeof stored.headingPx === "number" ? stored.headingPx : DEFAULT_TYPOGRAPHY.headingPx,
      ratio: typeof stored.ratio === "number" ? stored.ratio : DEFAULT_TYPOGRAPHY.ratio,
      fontStack: typeof stored.fontStack === "string" ? stored.fontStack : DEFAULT_TYPOGRAPHY.fontStack,
    };
  } catch {
    return DEFAULT_TYPOGRAPHY;
  }
}

export function saveTypography(settings: TypographySettings) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function clearTypography() {
  window.localStorage.removeItem(STORAGE_KEY);
}

export function applyTypography(settings: TypographySettings) {
  const sizes = deriveSizes(settings);
  const root = document.documentElement.style;
  root.setProperty("--font-size-heading", `${sizes.headingPx}px`);
  root.setProperty("--font-size-subheading", `${sizes.subheadingPx}px`);
  root.setProperty("--font-size-body", `${sizes.bodyPx}px`);
  root.setProperty("--font-heading", settings.fontStack);
  root.setProperty("--font-body", settings.fontStack);
}
