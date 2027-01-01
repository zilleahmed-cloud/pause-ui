import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Label } from "../../components/ui-kit/forms/Label/Label";
import { Description } from "../../components/ui-kit/forms/Description/Description";
import { ErrorMessage } from "../../components/ui-kit/forms/ErrorMessage/ErrorMessage";
import { FieldError } from "../../components/ui-kit/forms/FieldError/FieldError";
import { Fieldset } from "../../components/ui-kit/forms/Fieldset/Fieldset";
import { Input } from "../../components/ui-kit/forms/Input/Input";
import { TextField } from "../../components/ui-kit/forms/TextField/TextField";
import { InputGroup } from "../../components/ui-kit/forms/InputGroup/InputGroup";
import { InputOTP } from "../../components/ui-kit/forms/InputOTP/InputOTP";
import { TextArea } from "../../components/ui-kit/forms/TextArea/TextArea";
import { NumberField } from "../../components/ui-kit/forms/NumberField/NumberField";
import { SearchField } from "../../components/ui-kit/forms/SearchField/SearchField";
import { Checkbox } from "../../components/ui-kit/forms/Checkbox/Checkbox";
import { CheckboxGroup } from "../../components/ui-kit/forms/CheckboxGroup/CheckboxGroup";
import { RadioGroup } from "../../components/ui-kit/forms/RadioGroup/RadioGroup";
import { Form } from "../../components/ui-kit/forms/Form/Form";

export function FormsPage() {
  const [otp, setOtp] = useState("12");
  const [num, setNum] = useState(3);
  const [search, setSearch] = useState("");
  const [checked, setChecked] = useState(false);
  const [multi, setMulti] = useState<string[]>(["email"]);
  const [radio, setRadio] = useState("monthly");

  return (
    <UiKitPageShell>
      <SectionHeading title="Forms" description="Every text/number/checkbox/radio input, plus Label, Form and validation helpers." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="TextField" description="Label + Input + Description/ErrorMessage, wired by id.">
          <TextField label="Email" description="We'll never share it." placeholder="you@example.com" className="w-full" />
        </Card>
        <Card name="Input" description="The bare field, no label wiring.">
          <Input placeholder="Plain input" className="w-full" />
        </Card>
        <Card name="Label / Description / ErrorMessage / FieldError" description="The standalone building blocks TextField composes.">
          <div className="w-full text-left">
            <Label htmlFor="standalone">Standalone field</Label>
            <Input id="standalone" />
            <Description>Helper text, neutral tone.</Description>
            <ErrorMessage>Validation message, coral tone.</ErrorMessage>
            <FieldError errors={["Data-driven error from an errors array."]} />
          </div>
        </Card>
        <Card name="Fieldset" description="Groups related fields under one legend.">
          <Fieldset legend="Notification channel" className="w-full">
            <Checkbox checked={multi.includes("email")} onChange={(c) => setMulti((m) => (c ? [...m, "email"] : m.filter((x) => x !== "email")))}>
              Email
            </Checkbox>
          </Fieldset>
        </Card>
        <Card name="InputGroup" description="Input with leading/trailing adornments.">
          <InputGroup startAdornment="$" endAdornment="USD" className="w-full">
            <input placeholder="0.00" />
          </InputGroup>
        </Card>
        <Card name="InputOTP" description="One-time passcode, auto-advancing.">
          <InputOTP length={4} value={otp} onChange={setOtp} />
        </Card>
        <Card name="TextArea" description="Multi-line text, resizable.">
          <TextArea placeholder="Write something…" className="w-full" />
        </Card>
        <Card name="NumberField" description="Stepper-controlled number, clamped to min/max.">
          <NumberField value={num} onChange={setNum} min={0} max={10} aria-label="Quantity" />
        </Card>
        <Card name="SearchField" description="Search input with a clear button.">
          <SearchField value={search} onChange={setSearch} className="w-full" />
        </Card>
        <Card name="Checkbox / CheckboxGroup" description="Multi-select, each independently toggleable.">
          <CheckboxGroup
            label="Notify me about"
            options={[
              { value: "email", label: "Email" },
              { value: "sms", label: "SMS" },
              { value: "push", label: "Push" },
            ]}
            selected={multi}
            onChange={setMulti}
          />
        </Card>
        <Card name="RadioGroup" description="Single-select, one name shared across the group.">
          <RadioGroup
            label="Billing cycle"
            options={[
              { value: "monthly", label: "Monthly" },
              { value: "yearly", label: "Yearly" },
            ]}
            value={radio}
            onChange={setRadio}
          />
        </Card>
        <Card name="Form" description="Stacked-field layout wrapper.">
          <Form onSubmit={(e) => e.preventDefault()} className="w-full">
            <TextField label="Name" />
            <TextField label="Email" type="email" />
          </Form>
        </Card>
      </div>
    </UiKitPageShell>
  );
}
