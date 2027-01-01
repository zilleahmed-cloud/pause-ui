import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { ListBox } from "../../components/ui-kit/collections/ListBox/ListBox";
import { Dropdown } from "../../components/ui-kit/collections/Dropdown/Dropdown";
import { TagGroup } from "../../components/ui-kit/collections/TagGroup/TagGroup";
import { Button } from "../../components/ui-kit/buttons/Button/Button";
import { useToast } from "../../components/ui-kit/overlays/Toast/Toast";

export function CollectionsPage() {
  return (
    <UiKitPageShell>
      <CollectionsPageContent />
    </UiKitPageShell>
  );
}

/** `useToast` needs a descendant of `ToastProvider` — `UiKitPageShell` only provides that one level down, so the page's own body can't call it directly. */
function CollectionsPageContent() {
  const [selected, setSelected] = useState<string[]>(["draft"]);
  const [tags, setTags] = useState([
    { id: "1", label: "Design" },
    { id: "2", label: "Engineering" },
    { id: "3", label: "Marketing" },
  ]);
  const { show } = useToast();

  return (
    <>
      <SectionHeading title="Collections" description="ListBox, Dropdown, TagGroup." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="ListBox" description="Up/Down moves focus, Enter/Space selects.">
          <ListBox
            aria-label="Status"
            options={[
              { value: "draft", label: "Draft" },
              { value: "review", label: "In review" },
              { value: "published", label: "Published" },
            ]}
            selected={selected}
            onChange={setSelected}
          />
        </Card>
        <Card name="Dropdown" description="Menu button — Up/Down moves, Enter activates.">
          <Dropdown
            trigger={(p) => (
              <Button variant="outline" {...p}>
                Actions ▾
              </Button>
            )}
            items={[
              { key: "edit", label: "Edit", onSelect: () => show("Editing…") },
              { key: "duplicate", label: "Duplicate", onSelect: () => show("Duplicated") },
              { key: "delete", label: "Delete", onSelect: () => show("Deleted", { tone: "danger" }), destructive: true },
            ]}
          />
        </Card>
        <Card name="TagGroup" description="Removable tags.">
          <TagGroup items={tags} onRemove={(id) => setTags((prev) => prev.filter((t) => t.id !== id))} label="Categories" />
        </Card>
      </div>
    </>
  );
}
