import React, { useEffect, useRef } from "react";
import { AlertCircle } from "lucide-react";

type Props = {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const DiscardConfirmModal: React.FC<Props> = ({
  isOpen,
  onConfirm,
  onCancel,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled])",
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop-sketch"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="discard-title"
        aria-describedby="discard-desc"
        className="modal-sketch"
      >
        <div className="flex items-center gap-3 mb-3">
          <span className="icon-circle !w-12 !h-12 shrink-0">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 id="discard-title" className="text-2xl">
            Discard all progress?
          </h2>
        </div>

        <p id="discard-desc" className="text-lg mb-6">
          All uploaded files and settings will be cleared. You can start a new
          evaluation anytime.
        </p>

        <div className="flex flex-col-reverse sm:flex-row gap-3">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="btn-sketch-secondary flex-1"
          >
            Keep working
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="btn-sketch flex-1 !bg-[#ff4d4d] !text-white hover:!bg-[#2d2d2d]"
          >
            Discard & go home
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiscardConfirmModal;
