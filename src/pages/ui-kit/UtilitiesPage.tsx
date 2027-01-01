import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { ScrollShadow } from "../../components/ui-kit/utilities/ScrollShadow/ScrollShadow";

export function UtilitiesPage() {
  return (
    <UiKitPageShell>
      <SectionHeading title="Utilities" description="ScrollShadow." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="ScrollShadow" description="Fade shadows appear only where there's more to scroll." className="md:col-span-2">
          <ScrollShadow maxHeight={180} className="w-full">
            <div className="flex flex-col gap-3 p-1 text-left text-sm text-[var(--color-muted)]">
              {Array.from({ length: 12 }, (_, i) => (
                <p key={i}>Scrollable line {i + 1}</p>
              ))}
            </div>
          </ScrollShadow>
        </Card>
      </div>
    </UiKitPageShell>
  );
}
