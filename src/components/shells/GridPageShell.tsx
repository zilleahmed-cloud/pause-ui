import type { ReactNode } from "react";
import { ThemeProvider } from "../theme/ThemeProvider";
import { Navbar } from "../layout/Navbar/Navbar";

export interface GridPageShellProps {
  children: ReactNode;
}

/**
 * Page shell — wide (1280px) shape: title + description + a grid/catalog body, no hero image.
 * A different, higher layer than a "Page component" (see component-architecture.md) — this is the
 * outer container behind a navbar link, not an internal section of one.
 */
export function GridPageShell({ children }: GridPageShellProps) {
  return (
    <ThemeProvider>
      <Navbar />
      <div className="w-full py-16">
        <div className="mx-auto max-w-[1280px] px-6">{children}</div>
      </div>
    </ThemeProvider>
  );
}
