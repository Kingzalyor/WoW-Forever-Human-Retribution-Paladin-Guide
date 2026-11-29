import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  GitFork,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { LEVELING_STAGES_LV1_5, type LevelingStage } from '../data/levelingData';
import { getMissingPrerequisiteIds, getStepDependencyStatus } from '../utils/levelingLogic';
import { RichText } from './RichText';

interface LevelingStepCardProps {
  stage: LevelingStage;
  isDone: boolean;
  isHighlighted: boolean;
  completedSet: Set<string>;
  totalSteps: number;
  onToggleStepCompleted: (stepId: string) => void;
  onJumpToStep: (stepId: string) => void;
}

export function LevelingStepCard({
  stage,
  isDone,
  isHighlighted,
  completedSet,
  totalSteps,
  onToggleStepCompleted,
  onJumpToStep,
}: LevelingStepCardProps) {
  const isEliteStep = stage.badgeTag.includes('ELITE');
  const dependencyStatus = getStepDependencyStatus(stage, completedSet);
  const isReady = dependencyStatus === 'ready' || dependencyStatus === 'starting';
  const isLocked = !isDone && !isReady;
  const missingPrereqs = getMissingPrerequisiteIds(stage, completedSet);

  // Auto-collapse card when marked done, expand when undone
  const [isExpanded, setIsExpanded] = useState(!isDone);
  useEffect(() => {
    setIsExpanded(!isDone);
  }, [isDone]);

  // Auto-expand dependencies only when prerequisites are pending (locked), collapse when ready or done
  const [showDependencies, setShowDependencies] = useState(isLocked);
  useEffect(() => {
    setShowDependencies(isLocked);
  }, [isLocked]);

  return (
    <article
      id={stage.id}
      data-testid={`leveling-${stage.id}`}
      data-dependency-status={dependencyStatus}
      className={`overflow-hidden rounded-xl border transition-all duration-300 ${
        isHighlighted
          ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-[#090e1a] shadow-[0_0_25px_rgba(251,191,36,0.3)]'
          : ''
      } ${
        isDone
          ? 'border-emerald-500/35 bg-[#0e172a]'
          : isReady
            ? 'border-amber-400/50 bg-[#121c32] shadow-[0_0_15px_rgba(251,191,36,0.06)]'
            : isEliteStep
              ? 'border-rose-500/40 bg-[#131b2e]'
              : 'border-slate-800 bg-[#111a2e]'
      }`}
    >
      {/* Step Header */}
      <div className="flex flex-col gap-3 border-b border-slate-800/90 bg-[#141f36] px-5 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="min-w-0 space-y-1.5 flex-1">
          {/* Metadata Row: Combined tier/level badge + badgeTag + zone */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-mono-code font-semibold text-amber-400">
              {stage.tierLabel} · {stage.levelRange}
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span
              className={`font-mono-code font-medium ${
                isEliteStep ? 'text-rose-300' : 'text-emerald-300'
              }`}
            >
              {stage.badgeTag}
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-slate-300">
              <RichText text={stage.zone} isCompleted={isDone} enableLoreTooltips />
            </span>
          </div>

          <h3
            className={`text-base font-bold leading-snug tracking-tight sm:text-lg ${
              isDone ? 'text-slate-400 line-through decoration-slate-600' : 'text-amber-100'
            }`}
          >
            <RichText text={stage.title} isCompleted={isDone} enableLoreTooltips />
          </h3>
        </div>

        {/* Right side controls: Status badge + Mark Done checkbox + Expand/Collapse */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
          {/* Visual Dependency Status Badge */}
          {isDone ? (
            <span
              data-testid={`status-badge-${stage.id}`}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300"
            >
              <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
              <span>Step Completed</span>
            </span>
          ) : isReady ? (
            <span
              data-testid={`status-badge-${stage.id}`}
              className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300"
            >
              <Sparkles className="h-3 w-3 text-amber-400" aria-hidden="true" />
              <span>
                {stage.stageNumber === 1 ? 'Ready' : 'Prerequisites Met'}
              </span>
            </span>
          ) : (
            <span
              data-testid={`status-badge-${stage.id}`}
              className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold text-slate-400"
            >
              <Lock className="h-3 w-3 text-rose-400/80" aria-hidden="true" />
              <span>Pending ({missingPrereqs.length} left)</span>
            </span>
          )}

          {/* Mark Done Button */}
          <button
            type="button"
            role="checkbox"
            aria-checked={isDone}
            aria-label={`Mark Step ${stage.stageNumber}: ${stage.title} as completed`}
            onClick={() => onToggleStepCompleted(stage.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              isDone
                ? 'border-emerald-500/45 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-950/65'
                : 'border-slate-700 bg-[#0c1324] text-slate-200 hover:border-amber-400/60 hover:text-amber-200'
            }`}
          >
            <Check
              className={`h-3.5 w-3.5 ${isDone ? 'text-emerald-400' : 'text-slate-500'}`}
              aria-hidden="true"
            />
            <span>{isDone ? 'Completed' : 'Mark Done'}</span>
          </button>

          {/* Expand/Collapse Toggle Button */}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label={isExpanded ? 'ย่อรายละเอียด' : 'แสดงรายละเอียด'}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#090e1a] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <span>{isExpanded ? 'ย่อ' : 'แสดงรายละเอียด'}</span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Step Body (Expanded View) */}
      {isExpanded && (
        <div className="space-y-4 px-5 py-4 sm:px-6">
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            <RichText
              text={stage.objectiveSummary}
              isCompleted={isDone}
              enableLoreTooltips
            />
          </p>

          {/* Interactive Quest Flow & Dependencies Ribbon */}
          <div className="space-y-2">
            {/* Toggle header for dependencies if not locked */}
            {!isLocked && (
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setShowDependencies((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-amber-300 transition-colors"
                >
                  <GitFork className="h-3.5 w-3.5 text-amber-400/80" aria-hidden="true" />
                  <span>
                    {showDependencies
                      ? 'ซ่อน Quest Flow & Dependencies'
                      : 'ดู Quest Flow & Dependencies (เงื่อนไขก่อน-หลัง)'}
                  </span>
                  <ChevronDown
                    className={`h-3 w-3 text-slate-400 transition-transform ${
                      showDependencies ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <span className="font-mono-code text-[11px] text-slate-500">
                  Step {stage.stageNumber} of {totalSteps}
                </span>
              </div>
            )}

            {showDependencies && (
              <div
                data-testid={`dependency-box-${stage.id}`}
                className="rounded-lg border border-slate-800/90 bg-[#0c1324] p-3.5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <GitFork className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>Quest Flow &amp; Dependencies / ลำดับและความเชื่อมโยง</span>
                  </div>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    Step {stage.stageNumber} of {totalSteps}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {/* Prerequisites column */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide flex items-center gap-1.5">
                      <Lock className="h-3 w-3 text-slate-400" aria-hidden="true" />
                      <span>Prerequisites (เควสต์ที่ต้องเสร็จก่อนหน้านี้):</span>
                    </span>
                    {stage.prerequisiteStepIds && stage.prerequisiteStepIds.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {stage.prerequisiteStepIds.map((pId) => {
                          const pStage = LEVELING_STAGES_LV1_5.find((s) => s.id === pId);
                          const pDone = completedSet.has(pId);
                          return (
                            <button
                              key={pId}
                              type="button"
                              onClick={() => onJumpToStep(pId)}
                              title={`คลิกเพื่อเลื่อนไปยัง ${
                                pStage ? `Step ${pStage.stageNumber}: ${pStage.title}` : pId
                              }`}
                              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                                pDone
                                  ? 'border border-emerald-500/40 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50'
                                  : 'border border-rose-500/40 bg-rose-950/40 text-rose-300 hover:bg-rose-900/50 hover:border-rose-400'
                              }`}
                            >
                              {pDone ? (
                                <Check className="h-3 w-3 text-emerald-400 shrink-0" aria-hidden="true" />
                              ) : (
                                <Lock className="h-3 w-3 text-rose-400 shrink-0" aria-hidden="true" />
                              )}
                              <span>
                                Step {pStage?.stageNumber ?? pId}:{' '}
                                {pStage ? pStage.title.split(':')[1]?.trim() : pId}
                              </span>
                              <span className="font-mono-code text-[10px] opacity-80">
                                {pDone ? '✓ เสร็จแล้ว' : '⚠ ต้องทำก่อน'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/30 bg-blue-950/30 px-2.5 py-1 text-xs text-blue-200">
                        <Sparkles className="h-3 w-3 text-blue-400 shrink-0" aria-hidden="true" />
                        <span>ไม่มีเควสต์บังคับก่อนหน้า (ก้าวแรกของโซน สามารถเริ่มได้ทันที)</span>
                      </div>
                    )}
                  </div>

                  {/* Unlocks column */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide flex items-center gap-1.5">
                      <ArrowRight className="h-3 w-3 text-amber-400" aria-hidden="true" />
                      <span>Unlocks (ปลดล็อกขั้นตอนถัดไป):</span>
                    </span>
                    {stage.unlocksStepIds && stage.unlocksStepIds.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {stage.unlocksStepIds.map((uId) => {
                          const uStage = LEVELING_STAGES_LV1_5.find((s) => s.id === uId);
                          const uDone = completedSet.has(uId);
                          return (
                            <button
                              key={uId}
                              type="button"
                              onClick={() => onJumpToStep(uId)}
                              title={`คลิกเพื่อเลื่อนไปยัง ${
                                uStage ? `Step ${uStage.stageNumber}: ${uStage.title}` : uId
                              }`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-300 transition-all hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                            >
                              <ArrowRight className="h-3 w-3 text-amber-400 shrink-0" aria-hidden="true" />
                              <span>
                                Step {uStage?.stageNumber ?? uId}:{' '}
                                {uStage ? uStage.title.split(':')[1]?.trim() : uId}
                              </span>
                              {uDone && (
                                <span className="font-mono-code text-[10px] text-emerald-400">
                                  ✓ Done
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-950/30 px-2.5 py-1 text-xs text-amber-200">
                        <span>🏁 ประตูทางออก Northshire Valley — มุ่งหน้าสู่ Goldshire</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Dependency Note Box with stage.isServerQuirk */}
                {stage.dependencyNote && (
                  <div
                    className={`rounded-md border p-2.5 text-xs leading-relaxed ${
                      stage.isServerQuirk
                        ? 'border-amber-500/60 bg-amber-950/30 text-amber-200'
                        : 'border-blue-900/50 bg-blue-950/20 text-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          stage.isServerQuirk ? 'text-amber-400' : 'text-blue-400'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-amber-300 block mb-0.5">
                          {stage.isServerQuirk
                            ? '⚡ กฎสำคัญเฉพาะ WoW: Forever (Nov 2026 Quirk)'
                            : 'ลำดับเงื่อนไขเควสต์ (Quest Dependency Flow)'}
                        </span>
                        <p>{stage.dependencyNote}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quest Order List */}
          <div className="rounded-lg border border-slate-800/80 bg-[#0c1324] p-3.5 space-y-2">
            <h4 className="text-[11px] font-semibold tracking-wide text-amber-300 uppercase">
              Quest Order (Lowest Level First)
            </h4>
            <ol className="space-y-1.5">
              {stage.questOrder.map((step, qIdx) => (
                <li
                  key={qIdx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-200"
                >
                  <span className="font-mono-code shrink-0 text-xs font-semibold tabular-nums text-amber-400">
                    0{qIdx + 1}.
                  </span>
                  <span>
                    <RichText text={step} isCompleted={isDone} enableLoreTooltips />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Unified Single-Line Lore & Tactical Tips */}
          <div className="grid grid-cols-1 gap-2.5 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
            <div className="flex items-start gap-2">
              <span className="font-semibold text-blue-300 shrink-0">Spoken / Chronicle:</span>
              <span className="leading-relaxed">
                <RichText
                  text={`${stage.spokenPlacesTrigger} | ${stage.chronicleJournalTrigger}`}
                  isCompleted={isDone}
                  enableLoreTooltips
                />
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-semibold text-rose-300 shrink-0">Missable Alert:</span>
              <span className="leading-relaxed">
                <RichText text={stage.missablesWarning} isCompleted={isDone} enableLoreTooltips />
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="font-semibold text-amber-200 shrink-0">Controller &amp; Future:</span>
              <span className="leading-relaxed">
                <RichText
                  text={`${stage.gamepadAndCombatTip} — ${stage.futureBenefitTip}`}
                  isCompleted={isDone}
                  enableLoreTooltips
                />
              </span>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
