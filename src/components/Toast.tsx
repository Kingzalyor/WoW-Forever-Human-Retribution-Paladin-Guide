import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-emerald-500/45 bg-[#0e1b2e] px-4 py-2.5 text-sm font-semibold text-emerald-200 shadow-xl"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
