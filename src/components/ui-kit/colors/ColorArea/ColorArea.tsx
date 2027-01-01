import { useRef } from "react";
import { cn } from "../../../../lib/cn";

export interface ColorAreaProps {
  hue: number;
  /** 0-100 */
  saturation: number;
  /** 0-100, where 100 is white and 0 is black */
  lightness: number;
  onChange: (next: { saturation: number; lightness: number }) => void;
  className?: string;
}

/** A 2D saturation/lightness picker for a given hue — drag within the square, arrow keys nudge by 1%. */
export function ColorArea({ hue, saturation, lightness, onChange, className }: ColorAreaProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  // Map lightness (0 white -> 100 black, visually top to bottom) to a vertical position.
  const y = 100 - lightness;

  function setFromPoint(clientX: number, clientY: number) {
    const area = areaRef.current;
    if (!area) return;
    const rect = area.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    onChange({ saturation: Math.round(px * 100), lightness: Math.round(100 - py * 100) });
  }

  function onPointerDown(e: React.PointerEvent) {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setFromPoint(e.clientX, e.clientY);
  }

  return (
    <div
      ref={areaRef}
      role="slider"
      tabIndex={0}
      aria-label="Saturation and lightness"
      onPointerDown={onPointerDown}
      onPointerMove={(e) => e.buttons === 1 && setFromPoint(e.clientX, e.clientY)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onChange({ saturation: Math.min(100, saturation + 1), lightness });
        if (e.key === "ArrowLeft") onChange({ saturation: Math.max(0, saturation - 1), lightness });
        if (e.key === "ArrowUp") onChange({ saturation, lightness: Math.min(100, lightness + 1) });
        if (e.key === "ArrowDown") onChange({ saturation, lightness: Math.max(0, lightness - 1) });
      }}
      className={cn("pui-focus-ring relative h-40 w-full cursor-crosshair rounded-xl", className)}
      style={{
        background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hue}, 100%, 50%))`,
      }}
    >
      <span
        className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
        style={{ left: `${saturation}%`, top: `${y}%`, background: `hsl(${hue}, ${saturation}%, ${lightness}%)` }}
      />
    </div>
  );
}
