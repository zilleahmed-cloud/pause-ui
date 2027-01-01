import { Avatar } from "../Avatar/Avatar";
import { cn } from "../../../../lib/cn";

export interface AvatarGroupPerson {
  name: string;
  src?: string;
}

export interface AvatarGroupProps {
  people: AvatarGroupPerson[];
  max?: number;
  size?: number;
  className?: string;
}

/** Overlapping avatars with a "+N" overflow badge once `people` exceeds `max`. */
export function AvatarGroup({ people, max = 4, size = 36, className }: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const overflow = people.length - shown.length;

  return (
    <div className={cn("flex", className)} style={{ paddingLeft: size * 0.25 }}>
      {shown.map((person, i) => (
        <div key={i} style={{ marginLeft: -size * 0.25 }} className="rounded-full ring-2 ring-[var(--color-ink)] light:ring-[var(--color-surface)]">
          <Avatar name={person.name} src={person.src} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          style={{ marginLeft: -size * 0.25, width: size, height: size, fontSize: size * 0.35 }}
          className="flex shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-2)] text-[var(--color-muted)] ring-2 ring-[var(--color-ink)] light:ring-[var(--color-surface)]"
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}
