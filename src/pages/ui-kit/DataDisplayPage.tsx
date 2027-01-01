import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Badge } from "../../components/ui-kit/data-display/Badge/Badge";
import { Chip } from "../../components/ui-kit/data-display/Chip/Chip";
import { Table } from "../../components/ui-kit/data-display/Table/Table";

interface Row {
  id: string;
  name: string;
  role: string;
  status: string;
}

const rows: Row[] = [
  { id: "1", name: "Priya Shah", role: "Engineer", status: "Active" },
  { id: "2", name: "Marcus Webb", role: "Designer", status: "Active" },
  { id: "3", name: "Jun Li", role: "PM", status: "Invited" },
];

export function DataDisplayPage() {
  const [chipVisible, setChipVisible] = useState(true);

  return (
    <UiKitPageShell>
      <SectionHeading title="Data Display" description="Badge, Chip, Table." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Badge" description="Small status label, often anchored to another element.">
          <div className="flex gap-2">
            <Badge tone="amber">New</Badge>
            <Badge tone="coral">Failed</Badge>
            <Badge tone="violet">Beta</Badge>
            <Badge>Neutral</Badge>
          </div>
        </Card>
        <Card name="Chip" description="Standalone, optionally removable.">
          {chipVisible ? (
            <Chip onRemove={() => setChipVisible(false)}>Engineering</Chip>
          ) : (
            <button onClick={() => setChipVisible(true)} className="text-sm text-[var(--color-amber)]">
              Restore chip
            </button>
          )}
        </Card>
        <Card name="Table" description="Click a sortable header to sort." className="md:col-span-2">
          <Table
            columns={[
              { key: "name", label: "Name", sortable: true },
              { key: "role", label: "Role", sortable: true },
              { key: "status", label: "Status" },
            ]}
            rows={rows}
          />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
