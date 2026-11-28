import { AlertCircle, CheckCircle2, Download, FileJson, Upload } from 'lucide-react';
import { useRef, useState, type ChangeEvent } from 'react';
import type { ParseBackupResult } from '../utils/backupLogic';

interface JsonBackupPanelProps {
  levelingCount: number;
  levelingTotal: number;
  onExportJson: () => void;
  onImportJsonText: (rawText: string) => ParseBackupResult;
}

export function JsonBackupPanel({
  levelingCount,
  levelingTotal,
  onExportJson,
  onImportJsonText,
}: JsonBackupPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const result = onImportJsonText(text);
      if (result.ok) {
        setStatus({
          type: 'success',
          message: `นำเข้าข้อมูลสำเร็จ: Lv 1–5 Guide ${result.summary.levelingCount} / ${levelingTotal} steps`,
        });
      } else {
        setStatus({
          type: 'error',
          message: result.error,
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'ไม่สามารถอ่านไฟล์ได้ กรุณาตรวจสอบสิทธิ์หรือลองเลือกไฟล์ .json ใหม่อีกครั้ง',
      });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <section
      aria-label="JSON File Import and Export"
      data-testid="json-backup-panel"
      className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <FileJson className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>JSON File Backup &amp; Restore</span>
          </div>
          <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
            Export / Import Lv 1–5 Progression (.json)
          </h2>
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            สำรองหรือย้ายข้อมูลความคืบหน้าของ Lv 1–5 Guide ข้ามเบราว์เซอร์หรือเครื่องด้วยไฟล์ JSON (
            <span className="font-mono-code tabular-nums text-amber-200">
              {levelingCount} / {levelingTotal} Lv 1–5 steps
            </span>
            )
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onExportJson();
              setStatus({
                type: 'success',
                message: 'ส่งออกไฟล์สำรองข้อมูล .json เรียบร้อยแล้ว',
              });
            }}
            data-testid="export-json-button"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25 hover:text-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            data-testid="import-json-button"
            className="inline-flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-600/20 px-4 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Import JSON</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            data-testid="import-json-input"
            className="hidden"
          />
        </div>
      </div>

      {status && (
        <div
          role="status"
          data-testid="json-backup-status"
          className={`mt-4 flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
            status.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
              : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
          )}
          <span>{status.message}</span>
        </div>
      )}
    </section>
  );
}