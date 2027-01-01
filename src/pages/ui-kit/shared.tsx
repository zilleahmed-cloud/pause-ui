import type { ReactNode } from "react";
import { ThemeProvider } from "../../components/theme/ThemeProvider";
import { Navbar } from "../../components/layout/Navbar/Navbar";
import { ToastProvider } from "../../components/ui-kit/overlays/Toast/Toast";
import { UiKitSubNav } from "./UiKitSubNav";

export { Card, SectionHeading } from "../library/shared";

/** Shared chrome for every /ui-kit/* page: theme, navbar, category sub-nav, toast host, centered content column. */
export function UiKitPageShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Navbar />
        <div className="w-full py-16">
          <div className="mx-auto max-w-[1280px] px-6">
            <UiKitSubNav />
            <div className="mt-10">{children}</div>
          </div>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}
