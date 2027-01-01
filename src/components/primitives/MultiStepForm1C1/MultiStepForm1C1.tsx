import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../../lib/cn";

export type FieldDef =
  | { kind: "text" | "email"; name: string; label: string; placeholder?: string }
  | { kind: "textarea"; name: string; label: string; placeholder?: string }
  | { kind: "select"; name: string; label: string; placeholder?: string; options: string[] };

export interface ChoiceOption {
  value: string;
  label: string;
  description?: string;
}

export type FormStepDef =
  | { type: "fields"; id: string; eyebrow: string; title: string; description?: string; fields: FieldDef[] }
  | { type: "single-select"; id: string; eyebrow: string; title: string; description?: string; name: string; options: ChoiceOption[] }
  | {
      type: "multi-select";
      id: string;
      eyebrow: string;
      title: string;
      description?: string;
      name: string;
      options: ChoiceOption[];
      otherValue?: string;
      otherPlaceholder?: string;
    }
  | {
      type: "summary";
      id: string;
      eyebrow: string;
      title: string;
      description?: string;
      summaryFields: { label: string; name: string }[];
      extraFields?: FieldDef[];
      consentLabel: string;
      submitLabel: string;
    };

type Values = Record<string, string | string[] | boolean | undefined>;

export interface MultiStepForm1C1Props {
  /** The attach point: one bundled step sequence, each step one of four kinds. */
  steps: FormStepDef[];
  onSubmit?: (values: Values) => void;
  successTitle?: string;
  renderSuccess?: (values: Values) => ReactNode;
  className?: string;
}

const inputClass =
  "w-full rounded-xl border border-[var(--color-line)] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[var(--color-amber)]/60 focus:outline-none light:bg-black/[0.03] light:text-black light:placeholder:text-black/35";
const labelClass = "text-xs font-medium uppercase tracking-wide text-white/45 light:text-black/45";

function FieldInput({ field, value, onChange }: { field: FieldDef; value: string; onChange: (v: string) => void }) {
  if (field.kind === "textarea") {
    return (
      <textarea rows={3} value={value} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    );
  }
  if (field.kind === "select") {
    return (
      <select value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        <option value="" disabled>
          {field.placeholder ?? "Select an option"}
        </option>
        {field.options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    );
  }
  return (
    <input
      type={field.kind}
      value={value}
      placeholder={field.placeholder}
      onChange={(e) => onChange(e.target.value)}
      className={inputClass}
    />
  );
}

/**
 * Multi-step form mechanic: segmented progress bar, a fields/single-select/
 * multi-select/summary step sequence, per-step gating, and an end success
 * state. Rebuilt from the behavior of a Framer marketplace waitlist-form
 * component — none of its visual styling carried over, only the mechanic.
 *
 * INPUT  — `steps` (one bundled sequence). OUTPUT — `onSubmit(values)`.
 */
export function MultiStepForm1C1({ steps, onSubmit, successTitle = "You're on the list", renderSuccess, className }: MultiStepForm1C1Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState<Values>({});
  const [submitted, setSubmitted] = useState(false);

  const step = steps[stepIndex];

  function setValue(name: string, value: Values[string]) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  function toggleMulti(name: string, value: string) {
    setValues((v) => {
      const current = (v[name] as string[] | undefined) ?? [];
      const next = current.includes(value) ? current.filter((x) => x !== value) : [...current, value];
      return { ...v, [name]: next };
    });
  }

  const canContinue = step.type === "single-select" ? !!values[step.name] : true;

  function handleSubmit() {
    onSubmit?.(values);
    setSubmitted(true);
  }

  function reset() {
    setStepIndex(0);
    setValues({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className={cn("flex w-full max-w-[760px] flex-col items-center gap-4 rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] p-9 text-center", className)}>
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-amber)]/50 text-[var(--color-amber)]">✓</span>
        <h3 className="text-xl font-light text-white light:text-black">{successTitle}</h3>
        {renderSuccess && <div className="text-sm text-white/55 light:text-black/55">{renderSuccess(values)}</div>}
        <button onClick={reset} className="mt-2 text-sm text-white/50 underline-offset-4 hover:underline light:text-black/50">
          Start over
        </button>
      </div>
    );
  }

  return (
    <div className={cn("flex w-full max-w-[760px] flex-col gap-7 rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] p-9", className)}>
      <div className="flex gap-1.5">
        {steps.map((s, i) => (
          <span key={s.id} className={cn("h-1 flex-1 rounded-full", i <= stepIndex ? "bg-[var(--color-amber)]" : "bg-[var(--color-line)]")} />
        ))}
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-block rounded-full bg-[var(--color-amber)]/15 px-3 py-1 text-xs font-medium uppercase tracking-wide text-[var(--color-amber)]">
            {step.eyebrow}
          </span>
          <span className="text-xs text-white/35 light:text-black/35">
            {stepIndex + 1} / {steps.length}
          </span>
        </div>

        <div className="flex flex-col gap-2 text-left">
          <h3 className="text-xl font-light text-white light:text-black">{step.title}</h3>
          {step.description && <p className="text-sm text-white/55 light:text-black/55">{step.description}</p>}
        </div>
      </div>

      {step.type === "fields" && (
        <div className="grid gap-x-[10px] gap-y-3 sm:grid-cols-2">
          {step.fields.map((f) => (
            <label key={f.name} className={cn("flex flex-col gap-1.5 text-left", f.kind === "textarea" && "sm:col-span-2")}>
              <span className={labelClass}>{f.label}</span>
              <FieldInput field={f} value={(values[f.name] as string) ?? ""} onChange={(v) => setValue(f.name, v)} />
            </label>
          ))}
        </div>
      )}

      {step.type === "single-select" && (
        <div className="grid gap-x-[10px] gap-y-3 sm:grid-cols-2">
          {step.options.map((o) => {
            const selected = values[step.name] === o.value;
            return (
              <button
                key={o.value}
                onClick={() => setValue(step.name, o.value)}
                className={cn(
                  "flex flex-col gap-1 rounded-2xl border p-4 text-left transition-colors",
                  selected ? "border-[var(--color-amber)] bg-[var(--color-amber)]/10" : "border-[var(--color-line)] bg-white/[0.02] light:bg-black/[0.02]"
                )}
              >
                <span className={cn("mb-1 h-3.5 w-3.5 rounded-full border", selected ? "border-[var(--color-amber)] bg-[var(--color-amber)]" : "border-white/30 light:border-black/25")} />
                <span className="text-sm font-medium text-white light:text-black">{o.label}</span>
                {o.description && <span className="text-xs text-white/40 light:text-black/40">{o.description}</span>}
              </button>
            );
          })}
        </div>
      )}

      {step.type === "multi-select" && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {step.options.map((o) => {
              const selected = ((values[step.name] as string[] | undefined) ?? []).includes(o.value);
              return (
                <button
                  key={o.value}
                  onClick={() => toggleMulti(step.name, o.value)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition-colors",
                    selected
                      ? "border-[var(--color-amber)] bg-[var(--color-amber)]/10 text-[var(--color-amber)]"
                      : "border-[var(--color-line)] text-white/70 light:text-black/60"
                  )}
                >
                  {o.label}
                </button>
              );
            })}
          </div>
          <AnimatePresence initial={false}>
            {step.otherValue && ((values[step.name] as string[] | undefined) ?? []).includes(step.otherValue) && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <input
                  value={(values[`${step.name}Other`] as string) ?? ""}
                  onChange={(e) => setValue(`${step.name}Other`, e.target.value)}
                  placeholder={step.otherPlaceholder ?? "Tell us more…"}
                  className={inputClass}
                />
              </motion.div>
            )}
          </AnimatePresence>
          <span className="text-xs text-white/35 light:text-black/35">
            {((values[step.name] as string[] | undefined) ?? []).length} selected
          </span>
        </div>
      )}

      {step.type === "summary" && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col divide-y divide-[var(--color-line)] rounded-2xl border border-[var(--color-line)] bg-white/[0.02] px-4 light:bg-black/[0.02]">
            {step.summaryFields.map((f) => {
              const v = values[f.name];
              return (
                <div key={f.name} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <span className="text-white/45 light:text-black/45">{f.label}</span>
                  <span className="text-right text-white light:text-black">{Array.isArray(v) ? v.join(", ") : (v as string) || "—"}</span>
                </div>
              );
            })}
          </div>

          {step.extraFields && (
            <div className="flex flex-col gap-4">
              {step.extraFields.map((f) => (
                <label key={f.name} className="flex flex-col gap-1.5 text-left">
                  <span className={labelClass}>{f.label}</span>
                  <FieldInput field={f} value={(values[f.name] as string) ?? ""} onChange={(v) => setValue(f.name, v)} />
                </label>
              ))}
            </div>
          )}

          <label className="flex items-start gap-3 text-left text-sm text-white/55 light:text-black/55">
            <input
              type="checkbox"
              checked={(values.consent as boolean) ?? false}
              onChange={(e) => setValue("consent", e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-amber)]"
            />
            {step.consentLabel}
          </label>

          <button
            onClick={handleSubmit}
            disabled={!values.consent}
            className="w-full rounded-full bg-[var(--color-amber)] py-3 text-sm font-medium text-black transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
          >
            {step.submitLabel}
          </button>
        </div>
      )}

      {step.type !== "summary" && (
        <div className="flex items-center gap-3">
          {stepIndex > 0 && (
            <button onClick={() => setStepIndex((i) => i - 1)} className="rounded-full border border-[var(--color-line)] px-5 py-3 text-sm text-white/70 light:text-black/60">
              Back
            </button>
          )}
          <button
            onClick={() => setStepIndex((i) => i + 1)}
            disabled={!canContinue}
            className="flex-1 rounded-full bg-[var(--color-amber)] py-3 text-sm font-medium text-black transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
          >
            Continue
          </button>
        </div>
      )}
    </div>
  );
}
