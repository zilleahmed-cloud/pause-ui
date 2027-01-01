import type { ReactNode } from "react";
import { GridPageShell } from "../../components/shells/GridPageShell";
import { ToastProvider } from "../../components/ui-kit/overlays/Toast/Toast";

export { Card, SectionHeading } from "../library/shared";

/**
 * Shared chrome for every absorbed-component category page (Buttons, Forms, Overlays, etc.) —
 * each is its own top-level navbar destination now, so this is just the wide page shell plus a
 * toast host (several category demos call `useToast()`).
 */
export function UiKitPageShell({ children }: { children: ReactNode }) {
  return (
    <GridPageShell>
      <ToastProvider>{children}</ToastProvider>
    </GridPageShell>
  );
}
