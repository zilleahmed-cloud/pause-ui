import { deriveAccentStates } from "./colorFlip";

export type Mode = "dark" | "light";

export type RoleKey = "ink" | "surface" | "surface2" | "line" | "lineStrong" | "paper" | "muted" | "faint";
export type AccentKey = "amber" | "coral" | "violet";
export type AccentState = "hover" | "active" | "subtle" | "focus";

export const ROLE_ORDER: RoleKey[] = ["ink", "surface", "surface2", "line", "lineStrong", "paper", "muted", "faint"];
export const ACCENT_ORDER: AccentKey[] = ["amber", "coral", "violet"];
export const ACCENT_STATE_ORDER: AccentState[] = ["hover", "active", "subtle", "focus"];
export const ACCENT_STATE_LABEL: Record<AccentState, string> = {
  hover: "Hover",
  active: "Active",
  subtle: "Subtle bg",
  focus: "Focus ring",
};

/** e.g. accentStateVar("amber", "hover") -> "--color-amber-hover" */
export function accentStateVar(accent: AccentKey, state: AccentState): string {
  return `${ACCENT_VAR[accent]}-${state}`;
}

export const ROLE_VAR: Record<RoleKey, string> = {
  ink: "--color-ink",
  surface: "--color-surface",
  surface2: "--color-surface-2",
  line: "--color-line",
  lineStrong: "--color-line-strong",
  paper: "--color-paper",
  muted: "--color-muted",
  faint: "--color-faint",
};

export const ACCENT_VAR: Record<AccentKey, string> = {
  amber: "--color-amber",
  coral: "--color-coral",
  violet: "--color-violet",
};

export const ROLE_LABEL: Record<RoleKey, string> = {
  ink: "Background",
  surface: "Surface",
  surface2: "Surface (raised)",
  line: "Border",
  lineStrong: "Border (strong)",
  paper: "Text",
  muted: "Muted text",
  faint: "Faint text",
};

export const ACCENT_LABEL: Record<AccentKey, string> = {
  amber: "Amber",
  coral: "Coral",
  violet: "Violet",
};

export const DEFAULT_PALETTE: Record<Mode, Record<RoleKey, string>> = {
  dark: {
    ink: "#0e0e0e",
    surface: "#16161a",
    surface2: "#1c1c21",
    line: "rgba(255, 255, 255, 0.08)",
    lineStrong: "rgba(255, 255, 255, 0.16)",
    paper: "#ffffff",
    muted: "rgba(255, 255, 255, 0.6)",
    faint: "rgba(255, 255, 255, 0.4)",
  },
  light: {
    ink: "#f4f2ec",
    surface: "#ffffff",
    surface2: "#ebe8e0",
    line: "rgba(20, 19, 15, 0.09)",
    lineStrong: "rgba(20, 19, 15, 0.16)",
    paper: "#15140f",
    muted: "rgba(20, 19, 15, 0.62)",
    faint: "rgba(20, 19, 15, 0.42)",
  },
};

export const DEFAULT_ACCENTS: Record<AccentKey, string> = {
  amber: "#f5a35c",
  coral: "#f2897f",
  violet: "#b98bf0",
};

export interface ColorOverrides {
  dark: Partial<Record<RoleKey, string>>;
  light: Partial<Record<RoleKey, string>>;
  accent: Partial<Record<AccentKey, string>>;
}

const EMPTY_OVERRIDES: ColorOverrides = { dark: {}, light: {}, accent: {} };
const STORAGE_KEY = "pause-ui-color-overrides";

export function loadOverrides(): ColorOverrides {
  if (typeof localStorage === "undefined") return EMPTY_OVERRIDES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_OVERRIDES;
    const parsed = JSON.parse(raw);
    return { dark: parsed.dark ?? {}, light: parsed.light ?? {}, accent: parsed.accent ?? {} };
  } catch {
    return EMPTY_OVERRIDES;
  }
}

export function saveOverrides(overrides: ColorOverrides) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

export function clearOverrides() {
  localStorage.removeItem(STORAGE_KEY);
}

/** Pushes the stored overrides for the active mode onto :root as inline custom properties. */
export function applyOverrides(overrides: ColorOverrides, mode: Mode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement.style;
  for (const role of ROLE_ORDER) {
    const value = overrides[mode][role];
    if (value) root.setProperty(ROLE_VAR[role], value);
    else root.removeProperty(ROLE_VAR[role]);
  }
  for (const accent of ACCENT_ORDER) {
    const value = overrides.accent[accent] ?? DEFAULT_ACCENTS[accent];
    root.setProperty(ACCENT_VAR[accent], value);
    const states = deriveAccentStates(value);
    for (const state of ACCENT_STATE_ORDER) {
      root.setProperty(accentStateVar(accent, state), states[state]);
    }
  }
}
