import type { ReactNode } from "react";
import { ThemeProvider } from "../theme/ThemeProvider";
import { Navbar } from "../layout/Navbar/Navbar";

export interface TitlePageShellProps {
  children: ReactNode;
}

/**
 * Page shell — narrow (900px) shape: title + description, then a freeform settings-style body,
 * no grid/catalog, no hero image. Title/description markup stays page-authored (not a shell prop)
 * because some of these pages need it to reflect live state (e.g. the current theme).
 */
export function TitlePageShell({ children }: TitlePageShellProps) {
  return (
    <ThemeProvider>
      <Navbar />
      <div className="w-full py-16">
        <div className="mx-auto max-w-[900px] px-6">{children}</div>
      </div>
    </ThemeProvider>
  );
}
