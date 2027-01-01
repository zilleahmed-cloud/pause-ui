import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Avatar } from "../../components/ui-kit/media/Avatar/Avatar";
import { AvatarGroup } from "../../components/ui-kit/media/AvatarGroup/AvatarGroup";

export function MediaPage() {
  return (
    <UiKitPageShell>
      <SectionHeading title="Media" description="Avatar, AvatarGroup." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Avatar" description="Falls back to initials on an accent-tinted background.">
          <div className="flex items-center gap-3">
            <Avatar name="Priya Shah" />
            <Avatar name="Marcus Webb" size={56} />
          </div>
        </Card>
        <Card name="AvatarGroup" description="Overlapping avatars, +N overflow badge.">
          <AvatarGroup
            people={[{ name: "Priya Shah" }, { name: "Marcus Webb" }, { name: "Jun Li" }, { name: "Aisha Khan" }, { name: "Tom Reed" }]}
            max={3}
          />
        </Card>
      </div>
    </UiKitPageShell>
  );
}
