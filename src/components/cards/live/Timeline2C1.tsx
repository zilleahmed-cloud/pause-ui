import { cn } from "../../../lib/cn";

export interface Timeline2C1Entry {
  year: string;
  title: string;
  description: string;
  current?: boolean;
}

export interface Timeline2C1Props {
  /** One bundled ordered list of milestones — the attach point. */
  entries: Timeline2C1Entry[];
  className?: string;
}

/**
 * Vertical timeline: dot + oversized grey year number + bold milestone
 * title + grey description, the latest entry's dot colored differently as
 * "current". Distinct from `Timeline1C1` (a horizontal stage-to-stage track).
 *
 * INPUT  — `entries: {year,title,description,current?}[]`, one bundled list.
 * OUTPUT — none; renders only.
 */
export function Timeline2C1({ entries, className }: Timeline2C1Props) {
  return (
    <div className={cn("mx-auto flex w-full max-w-2xl flex-col", className)}>
      {entries.map((entry, i) => (
        <div key={entry.year} className="relative flex gap-6 pb-12 text-left last:pb-0">
          {i < entries.length - 1 && (
            <span aria-hidden className="absolute left-[5px] top-3 h-full w-px bg-[var(--color-line)]" />
          )}
          <span
            aria-hidden
            className={cn(
              "relative z-10 mt-2 h-[11px] w-[11px] shrink-0 rounded-full",
              entry.current ? "bg-[var(--color-amber)]" : "bg-white/20 light:bg-black/20",
            )}
          />
          <div>
            <p className="text-5xl font-thin text-white/15 light:text-black/15">{entry.year}</p>
            <h4 className="mt-1 text-lg font-medium text-white light:text-[#15140f]">{entry.title}</h4>
            <p className="mt-2 max-w-md text-sm text-white/55 light:text-black/55">{entry.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
