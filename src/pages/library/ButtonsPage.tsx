import { ArrowFillButton, DotButton, UnderlineButton, GlassBackButton } from "../../components/primitives/HoverButtons/HoverButtons";
import { Contact1C1 } from "../../components/primitives/Contact1C1/Contact1C1";
import { ShaderButton } from "../../components/primitives/ShaderButton/ShaderButton";
import { Card, SectionHeading, LibraryPageShell } from "./shared";

export function ButtonsPage() {
  return (
    <LibraryPageShell>
      <SectionHeading title="Buttons" />
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Card name="ArrowFillButton" description="Arrow slides in on hover.">
          <ArrowFillButton>Get started</ArrowFillButton>
        </Card>
        <Card name="DotButton" description="A dot marks the hover state.">
          <DotButton>Learn more</DotButton>
        </Card>
        <Card name="UnderlineButton" description="Underline draws in on hover.">
          <UnderlineButton>View case study</UnderlineButton>
        </Card>
        <Card name="GlassBackButton" description="Frosted-glass back control.">
          <GlassBackButton />
        </Card>
        <Card name="ShaderButton" description="CSS gradient-band approximation of a live GPU shader.">
          <ShaderButton>Launch</ShaderButton>
        </Card>
        <Card name="Contact1C1" description="Morphs into a contact card on click.">
          <Contact1C1 name="Priya Shah" role="Studio Lead" email="priya@brandmark.co" ctaLabel="Hire me" />
        </Card>
      </div>
    </LibraryPageShell>
  );
}
