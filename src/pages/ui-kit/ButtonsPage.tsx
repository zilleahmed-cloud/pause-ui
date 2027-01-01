import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Button } from "../../components/ui-kit/buttons/Button/Button";
import { ButtonGroup } from "../../components/ui-kit/buttons/ButtonGroup/ButtonGroup";
import { CloseButton } from "../../components/ui-kit/buttons/CloseButton/CloseButton";
import { ToggleButton } from "../../components/ui-kit/buttons/ToggleButton/ToggleButton";
import { ToggleButtonGroup } from "../../components/ui-kit/buttons/ToggleButtonGroup/ToggleButtonGroup";

export function ButtonsPage() {
  const [pressed, setPressed] = useState(false);
  const [segment, setSegment] = useState<string[]>(["day"]);

  return (
    <UiKitPageShell>
      <SectionHeading title="Buttons" description="Button, ButtonGroup, CloseButton, ToggleButton, ToggleButtonGroup." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Button" description="Solid, outline and ghost variants, three sizes.">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="solid">Solid</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="solid" disabled>
              Disabled
            </Button>
          </div>
        </Card>
        <Card name="ButtonGroup" description="Visually joins a row of Buttons.">
          <ButtonGroup>
            <Button variant="outline">Left</Button>
            <Button variant="outline">Mid</Button>
            <Button variant="outline">Right</Button>
          </ButtonGroup>
        </Card>
        <Card name="CloseButton" description="Round icon button for dismissing overlays.">
          <CloseButton />
        </Card>
        <Card name="ToggleButton" description="On/off state with aria-pressed.">
          <ToggleButton pressed={pressed} onChange={setPressed}>
            {pressed ? "On" : "Off"}
          </ToggleButton>
        </Card>
        <Card name="ToggleButtonGroup" description="Segmented control — single selection.">
          <ToggleButtonGroup
            options={[
              { value: "day", label: "Day" },
              { value: "week", label: "Week" },
              { value: "month", label: "Month" },
            ]}
            selected={segment}
            onChange={setSegment}
          />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
