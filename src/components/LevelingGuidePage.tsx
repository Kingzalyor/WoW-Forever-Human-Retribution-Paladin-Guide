import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  GitFork,
  Lock,
  MapPin,
  Search,
  SearchX,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  LEVELING_STAGES_LV1_5,
  LV1_5_MACROS,
  QUICK_LOOP_SUMMARY_LV1_5,
} from '../data/levelingData';
import {
  arePrerequisitesMet,
  computeLevelingStats,
  filterLevelingStages,
  getMissingPrerequisiteIds,
  getStepDependencyStatus,
  type LevelingFilterMode,
} from '../utils/levelingLogic';
import { LoreTooltipProvider } from './LoreTooltipProvider';
import { Lv6To15RoadmapTimeline } from './Lv6To15RoadmapTimeline';
import { RichText } from './RichText';

interface LevelingGuidePageProps {
  completedStepIds: string[];
  onToggleStepCompleted: (stepId: string) => void;
  onResetSteps: () => void;
  onGoToPrep: () => void;
  onCopyCommand: (text: string) => void;
}

export function LevelingGuidePage({
  completedStepIds,
  onToggleStepCompleted,
  onResetSteps,
  onGoToPrep,
  onCopyCommand,
}: LevelingGuidePageProps) {
  const [filterMode, setFilterMode] = useState<LevelingFilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedMacroId, setCopiedMacroId] = useState<string | null>(null);
  const [highlightedStepId, setHighlightedStepId] = useState<string | null>(null);

  const handleCopyMacro = (id: string, text: string) => {
    onCopyCommand(text);
    setCopiedMacroId(id);
    window.setTimeout(() => {
      setCopiedMacroId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const completedSet = useMemo(() => new Set(completedStepIds), [completedStepIds]);
  const stats = useMemo(
    () => computeLevelingStats(LEVELING_STAGES_LV1_5, completedStepIds),
    [completedStepIds]
  );
  const visibleStages = useMemo(
    () =>
      filterLevelingStages(
        LEVELING_STAGES_LV1_5,
        completedStepIds,
        filterMode,
        searchQuery
      ),
    [completedStepIds, filterMode, searchQuery]
  );

  const handleJumpToStep = (targetId: string) => {
    const isVisible = visibleStages.some((s) => s.id === targetId);
    if (!isVisible) {
      setFilterMode('all');
      setSearchQuery('');
    }
    window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setHighlightedStepId(targetId);
        window.setTimeout(() => {
          setHighlightedStepId((prev) => (prev === targetId ? null : prev));
        }, 2500);
      }
    }, isVisible ? 10 : 120);
  };

  const filters: { id: LevelingFilterMode; label: string; count: number }[] = [
    { id: 'all', label: 'All Steps', count: stats.total },
    { id: 'ready', label: 'Ready to Do', count: stats.ready },
    { id: 'remaining', label: 'Remaining', count: stats.remaining },
    { id: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <LoreTooltipProvider>
      <div className="space-y-8">
        {/* Compact Page Intro & Progress Tracker */}
        <section className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-medium tracking-wide text-amber-400/90">
                <span>Northshire Valley Only</span>
                <span aria-hidden="true" className="mx-2 text-slate-600">
                  ·
                </span>
                <span className="text-blue-300">
                  : World of Warcraft: Forever (2026) / (Patch 1.60.1) · Human Retribution Paladin · Spoiler-Free (Lv. 1–5)
                </span>
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
                Leveling Guide: Northshire Valley (Lv. 1–5)
              </h1>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                เส้นทางเดินเควสต์ 100% Completionist แบบเรียงจากเควสต์เลเวลน้อยที่สุด (Lv 1 → Lv 5) เฉพาะข้อมูลที่ยืนยันแล้วของ WoW: Forever (2026) ไม่ปน Classic เก่าโดยไม่ระบุความต่าง พร้อมจุดฟัง Spoken Places, Chronicle Journal และข้อควรระวังสำหรับจอยคอนโทรลเลอร์ที่ Ping ~150 ms
              </p>
            </div>

            <div className="w-full lg:w-80 shrink-0 rounded-xl border border-slate-800 bg-[#0c1324] p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium text-slate-400">
                  Northshire Lv 1–5 Progress
                </span>
                <span
                  data-testid="lv1to5-percentage"
                  className="font-mono-code text-2xl font-bold tabular-nums text-amber-300"
                >
                  {stats.percentage}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label="Level 1 to 5 journey progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stats.percentage}
                className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900"
              >
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-amber-400 transition-[width,opacity] duration-300 ease-out ${
                    stats.percentage === 0 ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-300 tabular-nums">
                <span data-testid="lv1to5-counter" className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>
                    {stats.completed} / {stats.total} steps done ({stats.ready} ready)
                  </span>
                </span>
                {stats.completed > 0 && (
                  <button
                    type="button"
                    onClick={onResetSteps}
                    className="text-slate-400 hover:text-rose-300 transition-colors underline underline-offset-2"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Streamlined Step-by-Step Leveling Guide (Lv. 1–5) */}
        <section
          aria-label="Leveling Guide (Lv. 1–5)"
          data-testid="leveling-guide-main-section"
          className="space-y-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold tracking-wide text-amber-300 sm:text-xl">
                11-Step Chronological Route &amp; Quest Flow
              </h2>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                ทำตามลำดับเควสต์เลเวลน้อยที่สุดขึ้นไป (Lv 1 → Lv 5) ไฮไลต์ชัดเจนว่าเควสต์ไหนต้องทำก่อน-หลัง และเชื่อมต่อไปยังขั้นตอนใด
              </p>
            </div>
            <span className="font-mono-code text-xs tabular-nums text-slate-400 whitespace-nowrap">
              {searchQuery ? `Showing ${visibleStages.length} of ${stats.total}` : `${stats.total} Steps`} · Northshire Valley
            </span>
          </div>

          {/* Flow & Dependency Legend Banner */}
          <div
            data-testid="dependency-legend"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#0c1324] px-4 py-2.5 text-xs text-slate-300"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-semibold text-amber-300 flex items-center gap-1.5">
                <GitFork className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>สถานะเงื่อนไขเควสต์:</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/40 px-2 py-0.5 text-[11px] text-emerald-300">
                <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                <span>เสร็จแล้ว (Done)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-950/40 px-2 py-0.5 text-[11px] text-amber-300">
                <Sparkles className="h-3 w-3 text-amber-400" aria-hidden="true" />
                <span>พร้อมทำทันที (Prerequisites Met)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] text-slate-400">
                <Lock className="h-3 w-3 text-slate-400" aria-hidden="true" />
                <span>รอดำเนินการก่อน (Prerequisites Pending)</span>
              </span>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#111a2e] p-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter leveling stages"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#090e1a] p-1 self-start sm:self-auto max-w-full"
            >
              {filters.map((f) => {
                const active = filterMode === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterMode(f.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:gap-1.5 sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                    }`}
                  >
                    <span>{f.label}</span>
                    <span
                      className={`font-mono-code tabular-nums text-[0.7rem] ${
                        active ? 'text-blue-100' : 'text-slate-400'
                      }`}
                    >
                      ({f.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 sm:max-w-xs">
              <label htmlFor="lv1to5-search" className="sr-only">
                Search Lv 1 to 5 quests, NPCs, Spoken Places, or Missables
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="lv1to5-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาเควสต์, Paxton, Narf, Wolf, พิกัด..."
                className="w-full rounded-lg border border-slate-700/80 bg-[#090e1a] py-2 pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear leveling guide search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Chronological Step Cards */}
          {visibleStages.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#111a2e] px-6 py-12 text-center">
              <SearchX className="h-9 w-9 text-slate-500" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-slate-100">
                ไม่พบ Step ที่ตรงกับเงื่อนไข
              </h3>
              <p className="mt-1 max-w-md text-sm text-slate-400">
                ลองล้างคำค้นหาหรือสลับตัวกรองสถานะเพื่อดูลำดับการเล่นช่วง Lv. 1–5 ทั้งหมด
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilterMode('all');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {visibleStages.map((stage) => {
                const isDone = completedSet.has(stage.id);
                const isEliteStep = stage.badgeTag.includes('ELITE');
                const dependencyStatus = getStepDependencyStatus(stage, completedSet);
                const isReady = dependencyStatus === 'ready' || dependencyStatus === 'starting';
                const missingPrereqs = getMissingPrerequisiteIds(stage, completedSet);
                const isHighlighted = highlightedStepId === stage.id;

                return (
                  <article
                    key={stage.id}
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
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="font-mono-code font-semibold text-amber-400">
                            {stage.tierLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-code font-semibold text-blue-300">
                            {stage.levelRange}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-mono-code font-medium ${
                              isEliteStep ? 'text-rose-300' : 'text-emerald-300'
                            }`}
                          >
                            {stage.badgeTag}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-300">
                            <RichText text={stage.zone} isCompleted={isDone} enableLoreTooltips />
                          </span>
                          <span aria-hidden="true">·</span>

                          {/* Visual Dependency Status Badge */}
                          {isDone ? (
                            <span
                              data-testid={`status-badge-${stage.id}`}
                              className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-2 py-0.5 text-[11px] font-semibold text-emerald-300"
                            >
                              <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                              <span>Step Completed</span>
                            </span>
                          ) : isReady ? (
                            <span
                              data-testid={`status-badge-${stage.id}`}
                              className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-950/60 px-2 py-0.5 text-[11px] font-semibold text-amber-300"
                            >
                              <Sparkles className="h-3 w-3 text-amber-400" aria-hidden="true" />
                              <span>
                                {stage.stageNumber === 1
                                  ? 'Starting Step · Ready'
                                  : 'Prerequisites Met · Ready to Do'}
                              </span>
                            </span>
                          ) : (
                            <span
                              data-testid={`status-badge-${stage.id}`}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-slate-400"
                            >
                              <Lock className="h-3 w-3 text-rose-400/80" aria-hidden="true" />
                              <span>
                                Prerequisites Pending ({missingPrereqs.length} left)
                              </span>
                            </span>
                          )}
                        </div>

                        <h3
                          className={`text-base font-bold leading-snug tracking-tight sm:text-lg ${
                            isDone ? 'text-slate-300' : 'text-amber-100'
                          }`}
                        >
                          <RichText text={stage.title} isCompleted={isDone} enableLoreTooltips />
                        </h3>
                      </div>

                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isDone}
                        aria-label={`Mark Step ${stage.stageNumber}: ${stage.title} as completed`}
                        onClick={() => onToggleStepCompleted(stage.id)}
                        className={`inline-flex items-center gap-2 self-start rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          isDone
                            ? 'border-emerald-500/45 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-950/65'
                            : 'border-slate-700 bg-[#0c1324] text-slate-200 hover:border-amber-400/60 hover:text-amber-200'
                        }`}
                      >
                        <Check
                          className={`h-3.5 w-3.5 ${
                            isDone ? 'text-emerald-400' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{isDone ? 'Completed' : 'Mark Done'}</span>
                      </button>
                    </div>

                    {/* Step Body: Flattened single-page flow */}
                    <div className="space-y-4 px-5 py-4 sm:px-6">
                      <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                        <RichText
                          text={stage.objectiveSummary}
                          isCompleted={isDone}
                          enableLoreTooltips
                        />
                      </p>

                      {/* Interactive Quest Flow & Dependencies Ribbon */}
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
                            Step {stage.stageNumber} of {stats.total}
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
                                      onClick={() => handleJumpToStep(pId)}
                                      title={`คลิกเพื่อเลื่อนไปยัง ${pStage ? `Step ${pStage.stageNumber}: ${pStage.title}` : pId}`}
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
                                        Step {pStage?.stageNumber ?? pId}: {pStage ? pStage.title.split(':')[1]?.trim() : pId}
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
                                      onClick={() => handleJumpToStep(uId)}
                                      title={`คลิกเพื่อเลื่อนไปยัง ${uStage ? `Step ${uStage.stageNumber}: ${uStage.title}` : uId}`}
                                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-slate-300 transition-all hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                                    >
                                      <ArrowRight className="h-3 w-3 text-amber-400 shrink-0" aria-hidden="true" />
                                      <span>
                                        Step {uStage?.stageNumber ?? uId}: {uStage ? uStage.title.split(':')[1]?.trim() : uId}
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

                        {/* Dependency Note Box */}
                        {stage.dependencyNote && (
                          <div
                            className={`rounded-md border p-2.5 text-xs leading-relaxed ${
                              stage.id === 'stage-8' || stage.id === 'stage-9'
                                ? 'border-amber-500/60 bg-amber-950/30 text-amber-200'
                                : 'border-blue-900/50 bg-blue-950/20 text-slate-300'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <AlertTriangle
                                className={`h-4 w-4 shrink-0 mt-0.5 ${
                                  stage.id === 'stage-8' || stage.id === 'stage-9'
                                    ? 'text-amber-400'
                                    : 'text-blue-400'
                                }`}
                                aria-hidden="true"
                              />
                              <div>
                                <span className="font-semibold text-amber-300 block mb-0.5">
                                  {stage.id === 'stage-8' || stage.id === 'stage-9'
                                    ? '⚡ กฎสำคัญเฉพาะ WoW: Forever (Nov 2026 Quirk)'
                                    : 'ลำดับเงื่อนไขเควสต์ (Quest Dependency Flow)'}
                                </span>
                                <p>{stage.dependencyNote}</p>
                              </div>
                            </div>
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
                            <RichText text={`${stage.spokenPlacesTrigger} | ${stage.chronicleJournalTrigger}`} isCompleted={isDone} enableLoreTooltips />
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
                            <RichText text={`${stage.gamepadAndCombatTip} — ${stage.futureBenefitTip}`} isCompleted={isDone} enableLoreTooltips />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Quick Loop Order Summary (Lv 1 -> Lv 5) */}
        <section
          aria-label="Quick Loop Order Summary from Level 1 to Level 5"
          data-testid="quick-loop-summary"
          className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-1 border-b border-slate-800/80 pb-3.5 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-base font-bold text-amber-300 sm:text-lg">
              Quick Loop Order (สรุปลำดับเช็กสั้นๆ Lv. 1 → Lv. 5)
            </h2>
            <span className="font-mono-code text-xs text-slate-400 whitespace-nowrap">
              At-a-Glance Route
            </span>
          </div>

          <ol className="mt-4 divide-y divide-slate-800/80">
            {QUICK_LOOP_SUMMARY_LV1_5.map((row) => (
              <li
                key={row.level}
                className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="font-mono-code w-28 shrink-0 text-xs font-bold text-amber-300">
                  {row.level}
                </span>
                <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                  <RichText text={row.summary} enableLoreTooltips />
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Compact Lv 1–5 Spoiler-Free Paladin Gamepad Macros */}
        <section
          aria-label="Level 1 to 5 Paladin Gamepad Macros"
          data-testid="lv1to5-macros-section"
          className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
        >
          <div className="flex flex-col gap-1 border-b border-slate-800/90 bg-[#141f36] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Controller Macros (Lv. 1–5 Quick Reference)</span>
              </div>
              <h2 className="font-display text-base font-bold text-slate-100">
                Essential Lv. 1–5 Paladin Combat Macros
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono-code text-xs tabular-nums text-slate-400 whitespace-nowrap">
                {LV1_5_MACROS.length} Macros · Spoiler-Free
              </span>
              <button
                type="button"
                onClick={onGoToPrep}
                className="text-xs font-medium text-blue-300 hover:text-blue-200 underline underline-offset-2 whitespace-nowrap"
              >
                Full Setup in Setup Guide →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2 lg:grid-cols-3">
            {LV1_5_MACROS.map((m) => {
              const isCopied = copiedMacroId === m.id;
              return (
                <div
                  key={m.id}
                  className="flex flex-col justify-between gap-2.5 rounded-lg border border-slate-800 bg-[#0c1324] p-3.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-100 truncate">{m.title}</span>
                      <span className="font-mono-code text-[11px] font-semibold text-amber-300 shrink-0">
                        {m.unlockLevel}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-blue-300 block truncate">
                      {m.bindingHint}
                    </span>
                    <pre className="font-mono-code overflow-x-auto rounded border border-slate-800 bg-[#090e1a] p-2 text-xs text-amber-200 leading-tight">
                      {m.macro}
                    </pre>
                    <p className="text-[11px] leading-relaxed text-slate-400">{m.note}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyMacro(m.id, m.macro)}
                    aria-label={`Copy ${m.title}`}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-blue-500/40 bg-blue-600/20 py-1.5 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Macro</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Lv 6–15 Post-Northshire Leveling Roadmap Horizontal Timeline */}
        <Lv6To15RoadmapTimeline />
      </div>
    </LoreTooltipProvider>
  );
}
