import { useState } from "react";
import { Card, SectionHeading, UiKitPageShell } from "./shared";
import { Modal } from "../../components/ui-kit/overlays/Modal/Modal";
import { AlertDialog } from "../../components/ui-kit/overlays/AlertDialog/AlertDialog";
import { Drawer } from "../../components/ui-kit/overlays/Drawer/Drawer";
import { Sheet } from "../../components/ui-kit/overlays/Sheet/Sheet";
import { Popover } from "../../components/ui-kit/overlays/Popover/Popover";
import { Tooltip } from "../../components/ui-kit/overlays/Tooltip/Tooltip";
import { useToast } from "../../components/ui-kit/overlays/Toast/Toast";
import { Button } from "../../components/ui-kit/buttons/Button/Button";

export function OverlaysPage() {
  return (
    <UiKitPageShell>
      <OverlaysPageContent />
    </UiKitPageShell>
  );
}

/** `useToast` needs a descendant of `ToastProvider` — `UiKitPageShell` only provides that one level down, so the page's own body can't call it directly. */
function OverlaysPageContent() {
  const [modal, setModal] = useState(false);
  const [alert, setAlert] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [sheet, setSheet] = useState(false);
  const { show } = useToast();

  return (
    <>
      <SectionHeading title="Overlays" description="Modal, AlertDialog, Drawer, Sheet, Popover, Tooltip, Toast." />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card name="Modal" description="Traps Tab focus, closes on Escape/backdrop, restores focus on close.">
          <Button onClick={() => setModal(true)}>Open modal</Button>
          <Modal open={modal} onClose={() => setModal(false)} title="Example modal">
            <p className="text-sm text-[var(--color-muted)]">Tab cycles within this dialog. Press Escape to close.</p>
          </Modal>
        </Card>
        <Card name="AlertDialog" description="Confirm/cancel Modal — Cancel is the default focus target.">
          <Button variant="outline" onClick={() => setAlert(true)}>
            Delete item
          </Button>
          <AlertDialog
            open={alert}
            onClose={() => setAlert(false)}
            onConfirm={() => show("Item deleted", { tone: "danger" })}
            title="Delete this item?"
            description="This can't be undone."
            confirmLabel="Delete"
            destructive
          />
        </Card>
        <Card name="Drawer" description="Side panel, slides in over a backdrop.">
          <Button variant="outline" onClick={() => setDrawer(true)}>
            Open drawer
          </Button>
          <Drawer open={drawer} onClose={() => setDrawer(false)} title="Example drawer">
            <p className="text-sm text-[var(--color-muted)]">Same focus-trap behavior as Modal.</p>
          </Drawer>
        </Card>
        <Card name="Sheet" description="Bottom sheet, mobile-style.">
          <Button variant="outline" onClick={() => setSheet(true)}>
            Open sheet
          </Button>
          <Sheet open={sheet} onClose={() => setSheet(false)}>
            <p className="text-sm text-[var(--color-muted)]">Drag handle at the top, slides up from the bottom.</p>
          </Sheet>
        </Card>
        <Card name="Popover" description="Anchored, non-modal — no backdrop, no focus trap.">
          <Popover trigger={(p) => <Button variant="outline" {...p}>Open popover</Button>}>
            <p className="text-sm text-[var(--color-muted)]">Closes on outside click or Escape.</p>
          </Popover>
        </Card>
        <Card name="Tooltip" description="Shows on hover or keyboard focus, after a short delay.">
          <Tooltip content="Helpful hint">
            <Button variant="ghost">Hover or focus me</Button>
          </Tooltip>
        </Card>
        <Card name="Toast" description="Call useToast().show(...) from anywhere under ToastProvider.">
          <Button onClick={() => show("Saved successfully", { tone: "success" })}>Show toast</Button>
        </Card>
      </div>
    </>
  );
}
