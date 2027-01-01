import { useEffect, useState } from "react";
import { TitlePageShell } from "../components/shells/TitlePageShell";
import {
  DEFAULT_TYPOGRAPHY,
  FONT_OPTIONS,
  HEADING_SIZE_OPTIONS,
  RATIO_OPTIONS,
  applyTypography,
  clearTypography,
  deriveSizes,
  loadTypography,
  saveTypography,
  type TypographySettings,
} from "../lib/typography";
import { Card } from "./library/shared";
import { Kbd } from "../components/ui-kit/typography/Kbd/Kbd";
import { Typography } from "../components/ui-kit/typography/Typography/Typography";

interface SelectOption {
  label: string;
  value: string;
}

function SelectRow({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
}) {
  return (
    <label className="flex flex-col gap-2 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4 text-left">
      <span className="text-sm text-[var(--color-muted)]">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-[var(--color-line)] bg-[var(--color-surface-2)] px-3 py-2 text-sm text-[var(--color-paper)]"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function DerivedRow({ label, px }: { label: string; px: number }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface-2)] px-4 py-3">
      <span className="text-sm text-[var(--color-muted)]">{label}</span>
      <span className="font-mono text-sm text-[var(--color-paper)]">{px.toFixed(1)}px</span>
    </div>
  );
}

function TypographyManagementContent() {
  const [settings, setSettings] = useState<TypographySettings>(() => loadTypography());
  const sizes = deriveSizes(settings);

  useEffect(() => {
    applyTypography(settings);
    saveTypography(settings);
  }, [settings]);

  function reset() {
    clearTypography();
    setSettings(DEFAULT_TYPOGRAPHY);
  }

  return (
    <>
      <div className="text-left">
          <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">
            Typography
          </h1>
          <p className="mt-2 max-w-xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">
            One ratio drives the whole scale. Pick a heading size and a ratio, and the subheading and body sizes
            step down from it automatically. The typeface applies across the whole platform.
          </p>
        </div>

        <h2 className="mt-14 text-left text-xl font-light text-white light:text-black">Scale</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          <SelectRow
            label="Heading size"
            value={String(settings.headingPx)}
            onChange={(v) => setSettings((prev) => ({ ...prev, headingPx: Number(v) }))}
            options={HEADING_SIZE_OPTIONS.map((px) => ({ label: `${px}px`, value: String(px) }))}
          />
          <SelectRow
            label="Scale ratio"
            value={String(settings.ratio)}
            onChange={(v) => setSettings((prev) => ({ ...prev, ratio: Number(v) }))}
            options={RATIO_OPTIONS.map((r) => ({ label: r.label, value: String(r.value) }))}
          />
        </div>

        <div className="mt-3 flex flex-col gap-3">
          <DerivedRow label="Heading" px={sizes.headingPx} />
          <DerivedRow label="Subheading" px={sizes.subheadingPx} />
          <DerivedRow label="Body" px={sizes.bodyPx} />
        </div>

        <h2 className="mt-14 text-left text-xl font-light text-white light:text-black">Font</h2>
        <div className="mt-6">
          <SelectRow
            label="Typeface"
            value={settings.fontStack}
            onChange={(v) => setSettings((prev) => ({ ...prev, fontStack: v }))}
            options={FONT_OPTIONS.map((f) => ({ label: f.label, value: f.stack }))}
          />
        </div>

        <h2 className="mt-14 text-left text-xl font-light text-white light:text-black">Live preview</h2>
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface-2)] p-6 text-left">
          <p className="text-[length:var(--font-size-heading)] font-thin leading-[1.1] text-[var(--color-paper)]">
            Heading
          </p>
          <p className="text-[length:var(--font-size-subheading)] font-extralight leading-tight text-[var(--color-paper)]">
            Subheading
          </p>
          <p className="text-[length:var(--font-size-body)] text-[var(--color-muted)]">
            Body copy reads at this size, in the selected typeface, across the platform.
          </p>
        </div>

        <h2 className="mt-14 text-left text-xl font-light text-white light:text-black">Typography primitives</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card name="Kbd" description="A keyboard-shortcut glyph.">
            <p className="text-sm text-[var(--color-muted)]">
              Press <Kbd>⌘</Kbd> + <Kbd>K</Kbd> to open the command palette.
            </p>
          </Card>
          <Card name="Typography" description="One type-scale component, variant swaps the element and styling.">
            <div className="flex w-full flex-col gap-2 text-left">
              <Typography variant="h1">Heading one</Typography>
              <Typography variant="h2">Heading two</Typography>
              <Typography variant="h3">Heading three</Typography>
              <Typography variant="body">Body text, for everyday copy.</Typography>
              <Typography variant="caption">Caption, for fine print.</Typography>
            </div>
          </Card>
        </div>

        <div className="mt-10">
          <button
            onClick={reset}
            className="rounded-full border border-[var(--color-line)] px-5 py-2.5 text-sm text-white/70 light:text-black/70 hover:text-white light:hover:text-black"
          >
            Reset to defaults
          </button>
        </div>
    </>
  );
}

export function TypographyManagement() {
  return (
    <TitlePageShell>
      <TypographyManagementContent />
    </TitlePageShell>
  );
}
