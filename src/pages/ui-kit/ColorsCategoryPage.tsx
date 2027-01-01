import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { ColorSwatch } from "../../components/ui-kit/colors/ColorSwatch/ColorSwatch";
import { ColorSwatchPicker } from "../../components/ui-kit/colors/ColorSwatchPicker/ColorSwatchPicker";
import { ColorField } from "../../components/ui-kit/colors/ColorField/ColorField";
import { ColorSlider } from "../../components/ui-kit/colors/ColorSlider/ColorSlider";
import { ColorArea } from "../../components/ui-kit/colors/ColorArea/ColorArea";
import { ColorPicker } from "../../components/ui-kit/colors/ColorPicker/ColorPicker";

const swatches = ["#f5a35c", "#f2897f", "#b98bf0", "#2ecc71", "#3498db"];

export function ColorsCategoryPage() {
  const [swatch, setSwatch] = useState(swatches[0]);
  const [field, setField] = useState("#f5a35c");
  const [hue, setHue] = useState(30);
  const [sl, setSl] = useState({ saturation: 80, lightness: 65 });
  const [picked, setPicked] = useState("#f5a35c");

  return (
    <UiKitPageShell>
      <SectionHeading title="Colors" description="ColorSwatch, ColorSwatchPicker, ColorField, ColorSlider, ColorArea, ColorPicker." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="ColorSwatch" description="Plain display square, checkerboard shows alpha.">
          <div className="flex gap-2">
            <ColorSwatch color="#f5a35c" />
            <ColorSwatch color="rgba(242, 137, 127, 0.5)" />
          </div>
        </Card>
        <Card name="ColorSwatchPicker" description="Click a swatch to select it.">
          <ColorSwatchPicker colors={swatches} value={swatch} onChange={setSwatch} />
        </Card>
        <Card name="ColorField" description="Typed hex/rgba, validated on blur.">
          <ColorField value={field} onChange={setField} className="w-full" />
        </Card>
        <Card name="ColorSlider" description="Hue track, 0 to 360 degrees.">
          <ColorSlider hue={hue} onChange={setHue} className="w-full" />
        </Card>
        <Card name="ColorArea" description="Saturation/lightness for a given hue.">
          <ColorArea hue={hue} saturation={sl.saturation} lightness={sl.lightness} onChange={setSl} className="w-full" />
        </Card>
        <Card name="ColorPicker" description="The composite: ColorArea + ColorSlider + ColorField.">
          <ColorPicker value={picked} onChange={setPicked} />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
