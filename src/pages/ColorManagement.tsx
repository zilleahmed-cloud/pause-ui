import { useEffect, useState } from "react";
import { ThemeProvider, useTheme } from "../components/theme/ThemeProvider";
import { Navbar } from "../components/layout/Navbar/Navbar";
import { PillButton } from "../components/primitives/PillButton/PillButton";
import {
  ACCENT_LABEL,
  ACCENT_ORDER,
  ACCENT_VAR,
  DEFAULT_ACCENTS,
  DEFAULT_PALETTE,
  ROLE_LABEL,
  ROLE_ORDER,
  ROLE_VAR,
  applyOverrides,
  clearOverrides,
  loadOverrides,
  saveOverrides,
  type AccentKey,
  type ColorOverrides,
  type Mode,
  type RoleKey,
} from "../lib/palette";
import { flipLightness, parseColor, toHexRgb, withRgb } from "../lib/colorFlip";

function SwatchRow({
  label,
  varName,
  value,
  onCommit,
}: {
  label: string;
  varName: string;
  value: string;
  onCommit: (next: string) => void;
}) {
  const [draft, setDraft] = useState(value);

  useEffect(() => setDraft(value), [value]);

  function commit() {
    if (parseColor(draft)) onCommit(draft);
    else setDraft(value);
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-4">
      <input
        type="color"
        value={toHexRgb(value)}
        onChange={(e) => onCommit(withRgb(value, e.target.value))}
        className="h-9 w-9 shrink-0 cursor-pointer rounded-full border border-[var(--color-line-strong)] bg-transparent p-0"
        aria-label={`${label} swatch`}
      />
      <div className="flex-1 text-left">
        <p className="text-sm text-[var(--color-paper)]">{label}</p>
        <p className="text-xs text-[var(--color-faint)]">{varName}</p>
      </div>
      <input
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            commit();
            (e.target as HTMLInputElement).blur();
          }
        }}
        spellCheck={false}
        className="w-44 rounded-full border border-[var(--color-line)] bg-transparent px-3 py-1.5 text-right text-xs text-[var(--color-paper)] outline-none focus:border-[var(--color-line-strong)]"
      />
    </div>
  );
}

function ColorManagementContent() {
  const { theme } = useTheme();
  const [overrides, setOverrides] = useState<ColorOverrides>(() => loadOverrides());
  const otherMode: Mode = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    applyOverrides(overrides, theme);
    saveOverrides(overrides);
  }, [overrides, theme]);

  function setRole(role: RoleKey, nextForActiveMode: string) {
    const flipped = flipLightness(nextForActiveMode);
    setOverrides((prev) => ({
      ...prev,
      [theme]: { ...prev[theme], [role]: nextForActiveMode },
      [otherMode]: { ...prev[otherMode], [role]: flipped },
    }));
  }

  function setAccent(accent: AccentKey, next: string) {
    setOverrides((prev) => ({ ...prev, accent: { ...prev.accent, [accent]: next } }));
  }

  function reset() {
    clearOverrides();
    setOverrides({ dark: {}, light: {}, accent: {} });
  }

  return (
    <div className="w-full py-16">
    <div className="mx-auto max-w-[900px] px-6">
      <div className="text-left">
        <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">Color Management</h1>
        <p className="mt-2 max-w-xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">
          One palette, edited per role. Change a swatch while you're in {theme} mode and its {otherMode}-mode
          counterpart adjusts automatically — same hue, flipped lightness. Accent colors are fixed and apply the
          same in both modes.
        </p>
      </div>

      <h2 className="mt-14 text-left text-xl font-light text-white light:text-black">
        Base palette — editing {theme} mode
      </h2>
      <div className="mt-6 flex flex-col gap-3">
        {ROLE_ORDER.map((role) => (
          <SwatchRow
            key={role}
            label={ROLE_LABEL[role]}
            varName={ROLE_VAR[role]}
            value={overrides[theme][role] ?? DEFAULT_PALETTE[theme][role]}
            onCommit={(next) => setRole(role, next)}
          />
        ))}
      </div>

      <h2 className="mt-14 text-left text-xl font-light text-white light:text-black">Accent colors — fixed, both modes</h2>
      <div className="mt-6 flex flex-col gap-3">
        {ACCENT_ORDER.map((accent) => (
          <SwatchRow
            key={accent}
            label={ACCENT_LABEL[accent]}
            varName={ACCENT_VAR[accent]}
            value={overrides.accent[accent] ?? DEFAULT_ACCENTS[accent]}
            onCommit={(next) => setAccent(accent, next)}
          />
        ))}
      </div>

      <h2 className="mt-14 text-left text-xl font-light text-white light:text-black">Live preview</h2>
      <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface-2)] p-6">
        <PillButton variant="light">Primary action</PillButton>
        <PillButton variant="dark">Secondary action</PillButton>
        <PillButton variant="outline">Outline</PillButton>
        <div className="text-left">
          <p className="text-sm text-[var(--color-paper)]">Body text on surface</p>
          <p className="text-xs text-[var(--color-muted)]">Muted text</p>
          <p className="text-xs text-[var(--color-faint)]">Faint text</p>
        </div>
      </div>

      <div className="mt-10">
        <button
          onClick={reset}
          className="rounded-full border border-[var(--color-line)] px-5 py-2.5 text-sm text-white/70 light:text-black/70 hover:text-white light:hover:text-black"
        >
          Reset to defaults
        </button>
      </div>
    </div>
    </div>
  );
}

export function ColorManagement() {
  return (
    <ThemeProvider>
      <Navbar brand="Brandmark" />
      <ColorManagementContent />
    </ThemeProvider>
  );
}
