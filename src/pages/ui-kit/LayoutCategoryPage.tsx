import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Card as UiCard } from "../../components/ui-kit/layout/Card/Card";
import { Separator } from "../../components/ui-kit/layout/Separator/Separator";
import { Surface } from "../../components/ui-kit/layout/Surface/Surface";
import { Toolbar } from "../../components/ui-kit/layout/Toolbar/Toolbar";
import { Button } from "../../components/ui-kit/buttons/Button/Button";

export function LayoutCategoryPage() {
  return (
    <UiKitPageShell>
      <SectionHeading title="Layout" description="Card, Separator, Surface, Toolbar." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Card" description="Generic bordered surface container, optional header/footer.">
          <UiCard header={<p className="text-sm font-medium text-[var(--color-paper)]">Header slot</p>} footer={<p className="text-xs text-[var(--color-muted)]">Footer slot</p>} className="w-full">
            <p className="text-sm text-[var(--color-muted)]">Body content goes here.</p>
          </UiCard>
        </Card>
        <Card name="Separator" description="A themed rule, horizontal or vertical.">
          <div className="flex w-full flex-col gap-3">
            <Separator />
            <div className="flex h-8 items-center gap-3">
              <span className="text-xs text-[var(--color-muted)]">Left</span>
              <Separator orientation="vertical" />
              <span className="text-xs text-[var(--color-muted)]">Right</span>
            </div>
          </div>
        </Card>
        <Card name="Surface" description="Plain surface-1/2 background block, no border opinions.">
          <div className="flex w-full gap-2">
            <Surface level={1} className="flex-1 rounded-xl p-4 text-xs text-[var(--color-muted)]">
              level 1
            </Surface>
            <Surface level={2} className="flex-1 rounded-xl p-4 text-xs text-[var(--color-muted)]">
              level 2
            </Surface>
          </div>
        </Card>
        <Card name="Toolbar" description="A row of controls with a bottom border.">
          <Toolbar className="w-full">
            <Button size="sm" variant="ghost">
              Bold
            </Button>
            <Button size="sm" variant="ghost">
              Italic
            </Button>
            <Button size="sm" variant="ghost">
              Underline
            </Button>
          </Toolbar>
        </Card>
      </div>
    </UiKitPageShell>
  );
}
