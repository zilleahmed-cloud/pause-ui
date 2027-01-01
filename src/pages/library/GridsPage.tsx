import { Grid, type GridVariant } from "../../components/grid/Grid/Grid";
import { MediaPlaceholder } from "../../components/sections/MediaPlaceholder/MediaPlaceholder";
import { SectionHeading, LibraryPageShell } from "./shared";

const tones = ["amber", "coral", "violet", "neutral"] as const;

function GridDemo({ variant, cellCount }: { variant: GridVariant; cellCount: number }) {
  return (
    <Grid variant={variant}>
      {Array.from({ length: cellCount }).map((_, i) => (
        <div key={i} className="flex aspect-square items-center justify-center overflow-hidden rounded-xl">
          <MediaPlaceholder tone={tones[i % tones.length]} />
          <span className="sr-only">Cell {i + 1}</span>
        </div>
      ))}
    </Grid>
  );
}

export function GridsPage() {
  return (
    <LibraryPageShell>
      <SectionHeading
        title="Grids"
        description="This kit's own grid system — modeled on Mantine's Grid/SimpleGrid API, rebuilt in our own CSS. Each variant is landscape-columns × portrait-columns, and resize this window to see the column count and side margins reflow — by this grid's own width, not the page's."
      />
      <div className="mt-10 flex flex-col gap-16">
        <div className="text-left">
          <p className="font-mono text-xs text-[var(--color-amber)]">{"<Grid variant=\"4x4\" />"}</p>
          <p className="mt-1 text-sm text-white/50 light:text-black/50">Even 4-column grid at every width; margin tightens from 5% to 8% past 820px.</p>
          <div className="mt-6">
            <GridDemo variant="4x4" cellCount={8} />
          </div>
        </div>

        <div className="text-left">
          <p className="font-mono text-xs text-[var(--color-amber)]">{"<Grid variant=\"5x5\" />"}</p>
          <p className="mt-1 text-sm text-white/50 light:text-black/50">Even 5-column grid at every width; margin tightens from 4% to 6% past 820px.</p>
          <div className="mt-6">
            <GridDemo variant="5x5" cellCount={10} />
          </div>
        </div>

        <div className="text-left">
          <p className="font-mono text-xs text-[var(--color-amber)]">{"<Grid variant=\"6x4\" />"}</p>
          <p className="mt-1 text-sm text-white/50 light:text-black/50">
            4 columns narrow (portrait/phone), 6 columns past 820px (landscape/desktop) — margin widens from 5% to 10% at the same breakpoint.
          </p>
          <div className="mt-6">
            <GridDemo variant="6x4" cellCount={12} />
          </div>
        </div>
      </div>
    </LibraryPageShell>
  );
}
