"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { AlertIcon } from "./Icons";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Accessible confirmation modal built on the native <dialog> element, which
 * provides focus trapping, Escape-to-close and a backdrop out of the box.
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onCancel={(e) => {
        // Escape key: let React state drive closing.
        e.preventDefault();
        onCancel();
      }}
      onClick={(e) => {
        // A click on the <dialog> element itself is a click on the backdrop.
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="dialog__panel">
        <span className="dialog__icon">
          <AlertIcon size={22} />
        </span>
        <h2 id={titleId} className="dialog__title">
          {title}
        </h2>
        <div id={descId} className="dialog__message">
          {message}
        </div>
        <div className="dialog__actions">
          {/* Cancel is the first focusable element, so showModal() focuses the safe option. */}
          <button type="button" className="btn btn--secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn--danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
