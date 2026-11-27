import { AlertTriangle } from 'lucide-react';

interface ResetModalProps {
  isOpen: boolean;
  completedCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetModal({
  isOpen,
  completedCount,
  onCancel,
  onConfirm,
}: ResetModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
      aria-describedby="reset-dialog-desc"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-700 bg-[#111a2e] p-6 shadow-2xl">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rose-500/40 bg-rose-950/50 text-rose-300">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2
              id="reset-dialog-title"
              className="font-display text-lg font-bold text-slate-50"
            >
              Reset All Progress?
            </h2>
            <p
              id="reset-dialog-desc"
              className="text-sm leading-relaxed text-slate-300"
            >
              คุณต้องการล้างความคืบหน้าทั้งหมด ({completedCount} รายการที่ทำเสร็จแล้ว) กลับเป็น 0% ใช่หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-500 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          >
            Confirm Reset
          </button>
        </div>
      </div>
    </div>
  );
}
