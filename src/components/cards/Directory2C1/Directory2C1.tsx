import { cn } from "../../../lib/cn";

export interface Directory2C1Office {
  id: string;
  city: string;
  timezone: string;
  address: string;
  email: string;
  isHQ?: boolean;
  statusLabel?: string;
}

export interface Directory2C1Props {
  /** One bundled ordered list of offices — the attach point. */
  offices: Directory2C1Office[];
  className?: string;
}

/**
 * Stacked location cards: status pill + timezone code + city name + divider
 * + address + email, with the HQ card styled dark/inverted to stand out.
 * Distinct from `Directory1C1` (a tabbed single-location switcher).
 *
 * INPUT  — `offices: {id,city,timezone,address,email,isHQ?,statusLabel?}[]`.
 * OUTPUT — none; email is a plain link, nothing emitted upward.
 */
export function Directory2C1({ offices, className }: Directory2C1Props) {
  return (
    <div className={cn("mx-auto flex w-full max-w-xl flex-col gap-4", className)}>
      {offices.map((o) => (
        <div
          key={o.id}
          className={cn(
            "flex flex-col gap-3 rounded-2xl border p-6 text-left",
            o.isHQ ? "border-transparent bg-[#15140f]" : "border-[var(--color-line)] bg-[var(--color-surface)]",
          )}
        >
          <div className="flex items-center justify-between">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wide",
                o.isHQ ? "bg-white/10 text-white/70" : "bg-white/5 text-white/50 light:bg-black/5 light:text-black/50",
              )}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {o.statusLabel ?? "Open"}
            </span>
            <span className={cn("text-xs", o.isHQ ? "text-white/50" : "text-white/40 light:text-black/40")}>
              {o.timezone}
            </span>
          </div>
          <h4 className={cn("text-lg font-light", o.isHQ ? "text-white" : "text-white light:text-[#15140f]")}>
            {o.city}
          </h4>
          <div
            className={cn(
              "flex flex-col gap-1 border-t pt-3 text-sm",
              o.isHQ ? "border-white/10 text-white/70" : "border-[var(--color-line)] text-white/60 light:text-black/55",
            )}
          >
            <span>{o.address}</span>
            <a href={`mailto:${o.email}`} className={o.isHQ ? "text-white/80" : "text-[var(--color-amber)]"}>
              {o.email}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
