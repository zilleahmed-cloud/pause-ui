import { useRef } from "react";
import { cn } from "../../../../lib/cn";

export interface ColorSliderProps {
  /** Hue in degrees, 0-360. */
  hue: number;
  onChange: (hue: number) => void;
  className?: string;
}

/** A hue slider (0–360°) — drag or click anywhere on the track, arrow keys nudge by 1°. */
export function ColorSlider({ hue, onChange, className }: ColorSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function setFromClientX(clientX: number) {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    onChange(Math.round(pct * 360));
  }

  function onPointerDown(e: React.PointerEvent) {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  }

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label="Hue"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={hue}
      onPointerDown={onPointerDown}
      onPointerMove={(e) => e.buttons === 1 && setFromClientX(e.clientX)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onChange(Math.min(360, hue + 1));
        if (e.key === "ArrowLeft") onChange(Math.max(0, hue - 1));
      }}
      className={cn("pui-focus-ring relative h-3 w-full cursor-pointer rounded-full", className)}
      style={{ background: "linear-gradient(to right, red, yellow, lime, cyan, blue, magenta, red)" }}
    >
      <span
        className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
        style={{ left: `${(hue / 360) * 100}%`, background: `hsl(${hue}, 100%, 50%)` }}
      />
    </div>
  );
}
