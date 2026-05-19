import React from "react";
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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-[99999] p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-white/10 shadow-2xl max-w-sm w-full animate-in fade-in zoom-in-95 duration-300 translate-y-6 sm:translate-y-0">
        {/* Content */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-amber-500/20 p-2 rounded-lg shrink-0">
              <AlertCircle className="h-5 w-5 text-amber-400" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Discard All Progress?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-gray-300 mb-6">
            All uploaded files and settings will be cleared. You can start a new
            evaluation anytime.
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 rounded-lg border border-white/20 text-white hover:bg-white/5 transition-colors font-semibold text-sm sm:text-base"
            >
              Keep Working
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors font-semibold text-sm sm:text-base shadow-lg"
            >
              Discard & Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscardConfirmModal;
