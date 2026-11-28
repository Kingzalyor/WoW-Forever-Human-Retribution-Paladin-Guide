import { Check, ChevronDown, ChevronRight, Copy, Terminal } from 'lucide-react';
import { useState } from 'react';
import type { PrepPhase } from '../data/prepData';
import { ProTipTooltip } from './ProTipTooltip';
import { RichText } from './RichText';

interface PhaseSectionProps {
  phase: PrepPhase;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onCopyCommand: (commandText: string) => void;
}

export function PhaseSection({
  phase,
  isExpanded,
  onToggleExpand,
  onCopyCommand,
}: PhaseSectionProps) {
  const [recentCopiedCmd, setRecentCopiedCmd] = useState<string | null>(null);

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

        <span className="font-mono-code text-xs font-semibold tabular-nums text-slate-400 shrink-0 pt-0.5 whitespace-nowrap">
          {phase.items.length} topics
        </span>
      </button>

      {/* Phase Reference Topics */}
      {isExpanded && (
        <div
          id={`${phase.phase_id}-panel`}
          className="divide-y divide-slate-800/85 border-t border-slate-800/90"
        >
          {phase.items.map((item) => {
            const hasCommands = item.commands.length > 0;
            const allCommandsJoined = item.commands.join('\n');
            const isAllCopied = recentCopiedCmd === allCommandsJoined;

            return (
              <div
                key={item.id}
                data-testid={`item-${item.id}`}
                className="px-4 py-4 transition-colors hover:bg-[#152038]/55 sm:px-6"
              >
                <div className="min-w-0 space-y-2">
                  {/* Clean Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono-code font-semibold text-amber-400/90">
                      {item.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-blue-300/90">{item.tag}</span>
                  </div>

                  {/* Topic Title */}
                  <h3 className="text-sm font-semibold leading-snug text-slate-100 sm:text-base">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-[1.75] text-slate-300">
                    <RichText text={item.description} />
                  </p>

                  {/* Pro Tip Tooltip */}
                  {item.tip && (
                    <div className="pt-1">
                      <ProTipTooltip tip={item.tip} />
                    </div>
                  )}

                  {/* Console Commands Block */}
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
            );
          })}
        </div>
      )}
    </section>
  );
}
