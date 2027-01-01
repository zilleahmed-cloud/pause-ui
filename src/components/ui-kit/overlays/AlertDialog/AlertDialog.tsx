import type { ReactNode } from "react";
import { Modal } from "../Modal/Modal";
import { Button } from "../../buttons/Button/Button";

export interface AlertDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

/** A confirm/cancel `Modal` — Cancel renders first so it's the default focus target, the safer default for a destructive action. */
export function AlertDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
}: AlertDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      {description && <p className="text-sm text-[var(--color-muted)]">{description}</p>}
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="outline" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button
          variant="solid"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className={destructive ? "bg-[var(--color-coral)] hover:bg-[var(--color-coral-hover)] active:bg-[var(--color-coral-active)]" : undefined}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
