import type { AnchorHTMLAttributes } from "react";
import { cn } from "../../../../lib/cn";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  underline?: "none" | "hover" | "always";
}

/** A styled `<a>` — for in-app routes, use the router's own `Link` instead; this is for plain/external anchors. */
export function Link({ underline = "hover", className, ...props }: LinkProps) {
  return (
    <a
      className={cn(
        "pui-focus-ring rounded text-[var(--color-amber)]",
        underline === "always" && "underline underline-offset-4",
        underline === "hover" && "underline-offset-4 hover:underline",
        className
      )}
      {...props}
    />
  );
}
