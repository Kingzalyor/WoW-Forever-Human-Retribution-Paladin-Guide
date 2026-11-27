import { Check, ChevronDown, ChevronRight, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';
import type { PrepPhase } from '../data/prepData';
import { RichText } from './RichText';

interface PhaseSectionProps {
  phase: PrepPhase;
  checkedSet: Set<string>;
  phaseProgress: { total: number; completed: number; percentage: number };
  isExpanded: boolean;
  onToggleExpand: () => void;
  onToggleItem: (itemId: string) => void;
  onCopyCommand: (commandText: string) => void;
}

export function PhaseSection({
  phase,
  checkedSet,
  phaseProgress,
  isExpanded,
  onToggleExpand,
  onToggleItem,
  onCopyCommand,
}: PhaseSectionProps) {
  const [recentCopiedCmd, setRecentCopiedCmd] = useState<string | null>(null);
  const isPhaseDone =
    phaseProgress.total > 0 && phaseProgress.completed === phaseProgress.total;

  const handleCopy = (cmd: string) => {
    onCopyCommand(cmd);
    setRecentCopiedCmd(cmd);
    window.setTimeout(() => {
      setRecentCopiedCmd((prev) => (prev === cmd ? null : prev));
    }, 1800);
  };

  return (
    <section
      id={phase.phase_id}
      aria-labelledby={`${phase.phase_id}-heading`}
      className="scroll-mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
    >
      {/* Collapsible Phase Header */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        aria-controls={`${phase.phase_id}-panel`}
        className="flex w-full items-start justify-between gap-4 bg-[#141f36] px-4 py-4 text-left transition-colors hover:bg-[#182540] sm:px-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400"
      >
        <div className="flex items-start gap-3 min-w-0">
          <span className="mt-1 text-amber-400 shrink-0" aria-hidden="true">
            {isExpanded ? (
              <ChevronDown className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </span>
          <div className="space-y-1 min-w-0">
            <h2
              id={`${phase.phase_id}-heading`}
              className="text-base font-bold leading-snug tracking-tight text-amber-100 sm:text-lg"
            >
              {phase.title}
            </h2>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {phase.subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5 shrink-0 pt-0.5">
          <span
            className={`font-mono-code text-xs font-semibold tabular-nums ${
              isPhaseDone ? 'text-emerald-300' : 'text-amber-300'
            }`}
          >
            {phaseProgress.completed} / {phaseProgress.total}
          </span>
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-900 border border-slate-800">
            <div
              className={`h-full rounded-full transition-[width] duration-300 ${
                isPhaseDone ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
              style={{ width: `${phaseProgress.percentage}%` }}
            />
          </div>
        </div>
      </button>

      {/* Phase Checklist Items */}
      {isExpanded && (
        <div
          id={`${phase.phase_id}-panel`}
          className="divide-y divide-slate-800/85 border-t border-slate-800/90"
        >
          {phase.items.map((item) => {
            const isChecked = checkedSet.has(item.id);
            const hasCommands = item.commands.length > 0;
            const allCommandsJoined = item.commands.join('\n');
            const isAllCopied = recentCopiedCmd === allCommandsJoined;

            return (
              <div
                key={item.id}
                data-testid={`item-${item.id}`}
                className={`px-4 py-4 transition-colors sm:px-6 ${
                  isChecked ? 'bg-[#0d1526]/70' : 'hover:bg-[#152038]/55'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    aria-label={`${item.id}: ${item.title}`}
                    onClick={() => onToggleItem(item.id)}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isChecked
                        ? 'border-amber-400 bg-amber-400 text-slate-950'
                        : 'border-slate-600 bg-[#090e1a] text-transparent hover:border-amber-400/70'
                    }`}
                  >
                    <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" />
                  </button>

                  <div className="min-w-0 flex-1 space-y-2">
                    {/* Clean Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono-code font-semibold text-amber-400/90">
                        {item.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-blue-300/90">{item.tag}</span>
                      {isChecked && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-emerald-400">Completed</span>
                        </>
                      )}
                    </div>

                    {/* Title (clickable to toggle too for convenience via button) */}
                    <div>
                      <button
                        type="button"
                        onClick={() => onToggleItem(item.id)}
                        className={`text-left text-sm font-semibold leading-snug transition-colors sm:text-base focus-visible:outline-none focus-visible:underline ${
                          isChecked
                            ? 'text-slate-400 line-through decoration-slate-500/70'
                            : 'text-slate-100 hover:text-amber-200'
                        }`}
                      >
                        {item.title}
                      </button>
                    </div>

                    {/* Description */}
                    <p
                      className={`text-sm leading-[1.75] ${
                        isChecked ? 'text-slate-400' : 'text-slate-300'
                      }`}
                    >
                      <RichText text={item.description} isCompleted={isChecked} />
                    </p>

                    {/* Console Commands Block (Phase B2) */}
                    {hasCommands && (
                      <div className="mt-3 rounded-lg border border-slate-700/80 bg-[#090e1a] p-3">
                        <div className="mb-2 flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>WoW Console Commands</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(allCommandsJoined)}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                          >
                            {isAllCopied ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                <span className="text-emerald-300">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden="true" />
                                <span>Copy All</span>
                              </>
                            )}
                          </button>
                        </div>

                        <ul className="space-y-1.5">
                          {item.commands.map((cmd) => {
                            const isCmdCopied = recentCopiedCmd === cmd;
                            return (
                              <li
                                key={cmd}
                                className="flex items-center justify-between gap-3 rounded-md bg-slate-900/75 px-3 py-1.5 border border-slate-800/80"
                              >
                                <code className="font-mono-code text-xs text-amber-200 sm:text-[0.8125rem] break-all">
                                  {cmd}
                                </code>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(cmd)}
                                  aria-label={`Copy ${cmd}`}
                                  className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-[#0c1324] px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/60 hover:bg-blue-950/60 hover:text-blue-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                                >
                                  {isCmdCopied ? (
                                    <>
                                      <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                      <span className="text-emerald-300">Copied!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3" aria-hidden="true" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
