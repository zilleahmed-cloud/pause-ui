import { cn } from "../../../../lib/cn";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: number;
  className?: string;
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
}

/** A circular image avatar, falling back to initials on an accent-tinted background when `src` is absent. */
export function Avatar({ name, src, size = 40, className }: AvatarProps) {
  return src ? (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      className={cn("rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  ) : (
    <div
      role="img"
      aria-label={name}
      className={cn("flex shrink-0 items-center justify-center rounded-full bg-[var(--color-amber-subtle)] text-[var(--color-amber)]", className)}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {initials(name)}
    </div>
  );
}
