import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Kbd } from "../../components/ui-kit/typography/Kbd/Kbd";
import { Typography } from "../../components/ui-kit/typography/Typography/Typography";

export function TypographyCategoryPage() {
  return (
    <UiKitPageShell>
      <SectionHeading title="Typography" description="Kbd, Typography." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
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
    </UiKitPageShell>
  );
}
