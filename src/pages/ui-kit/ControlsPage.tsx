import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Switch } from "../../components/ui-kit/controls/Switch/Switch";
import { Slider } from "../../components/ui-kit/controls/Slider/Slider";

export function ControlsPage() {
  const [on, setOn] = useState(true);
  const [value, setValue] = useState(40);

  return (
    <UiKitPageShell>
      <SectionHeading title="Controls" description="Switch, Slider." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Switch" description="On/off toggle, role=switch.">
          <Switch checked={on} onChange={setOn}>
            {on ? "Enabled" : "Disabled"}
          </Switch>
        </Card>
        <Card name="Slider" description="Native range input, restyled.">
          <Slider value={value} onChange={setValue} aria-label="Volume" className="w-full" />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
