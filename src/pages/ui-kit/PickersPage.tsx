import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Select } from "../../components/ui-kit/pickers/Select/Select";
import { ComboBox } from "../../components/ui-kit/pickers/ComboBox/ComboBox";
import { Autocomplete } from "../../components/ui-kit/pickers/Autocomplete/Autocomplete";

const countries = [
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
];

export function PickersPage() {
  const [select, setSelect] = useState<string | null>(null);
  const [combo, setCombo] = useState<string | null>(null);
  const [auto, setAuto] = useState("");

  return (
    <UiKitPageShell>
      <SectionHeading title="Pickers" description="Select, ComboBox, Autocomplete." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Select" description="Button + listbox, Up/Down + Enter.">
          <Select options={countries} value={select} onChange={setSelect} placeholder="Choose a country" aria-label="Country" />
        </Card>
        <Card name="ComboBox" description="Searchable Select — must pick from the list.">
          <ComboBox options={countries} value={combo} onChange={setCombo} />
        </Card>
        <Card name="Autocomplete" description="Free text with suggestions — any value can be committed.">
          <Autocomplete suggestions={countries.map((c) => c.label)} value={auto} onChange={setAuto} placeholder="Type a country" />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
