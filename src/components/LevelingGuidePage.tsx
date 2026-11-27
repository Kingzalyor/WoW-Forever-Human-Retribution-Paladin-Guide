import {
  AlertTriangle,
  ArrowLeft,
  BookMarked,
  BookOpen,
  Check,
  ChevronDown,
  Compass,
  Copy,
  Gamepad2,
  ListChecks,
  MapPin,
  Search,
  SearchX,
  Sparkles,
  Terminal,
  Volume2,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  FOREVER_VS_CLASSIC_NOTES,
  FUTURE_BENEFITS_LV1_5,
  LEVELING_RITUAL_RULES,
  LEVELING_STAGES_LV1_5,
  LV1_5_MACROS,
  NORTHSHIRE_MASTER_CHECKLIST,
  QUICK_LOOP_SUMMARY_LV1_5,
} from '../data/levelingData';
import { getAllLoreTooltipEntries } from '../utils/loreTooltipLogic';
import {
  computeLevelingStats,
  filterLevelingStages,
  type LevelingFilterMode,
} from '../utils/levelingLogic';
import { LoreTooltipProvider } from './LoreTooltipProvider';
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
  const [showMasterChecklist, setShowMasterChecklist] = useState(true);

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

  const filters: { id: LevelingFilterMode; label: string; count: number }[] = [
    { id: 'all', label: 'All Steps', count: stats.total },
    { id: 'remaining', label: 'Remaining', count: stats.remaining },
    { id: 'completed', label: 'Completed', count: stats.completed },
  ];

  const loreTooltipCount = getAllLoreTooltipEntries().length;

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
                  WoW: Forever (2026 / Patch 1.60.1) · Human Paladin · Spoiler-Free (Lv. 1–5)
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
                    {stats.completed} / {stats.total} steps done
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

          {/* Non-Stop Rituals & Missables Strip */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 md:grid-cols-3">
            {LEVELING_RITUAL_RULES.map((rule) => {
              const Icon =
                rule.kind === 'journal'
                  ? BookMarked
                  : rule.kind === 'spoken'
                    ? Volume2
                    : AlertTriangle;
              const iconColor =
                rule.kind === 'journal'
                  ? 'text-amber-400'
                  : rule.kind === 'spoken'
                    ? 'text-blue-300'
                    : 'text-rose-400';
              const titleColor =
                rule.kind === 'journal'
                  ? 'text-amber-200'
                  : rule.kind === 'spoken'
                    ? 'text-blue-200'
                    : 'text-rose-200';

              return (
                <div key={rule.id} className="space-y-1.5">
                  <div className={`flex items-center gap-2 text-xs font-semibold ${titleColor}`}>
                    <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
                    <span>
                      <RichText text={rule.title} enableLoreTooltips />
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-400">{rule.trigger}</p>
                  <p className="text-xs leading-relaxed text-slate-300">
                    <RichText text={rule.detail} enableLoreTooltips />
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Forever (2026 / Patch 1.60.1) vs Classic Key Differences */}
        <section
          aria-label="WoW Forever Patch 1.60.1 Differences in Northshire Valley"
          data-testid="forever-differences-section"
          className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-1 border-b border-slate-800/80 pb-3.5 sm:flex-row sm:items-baseline sm:justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
                WoW: Forever (2026) Northshire Differences &amp; Patch 1.60.1 Quirks
              </h2>
            </div>
            <span className="font-mono-code text-xs text-blue-300 whitespace-nowrap">
              Verified Nov 2026 Ruleset
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {FOREVER_VS_CLASSIC_NOTES.map((note) => {
              const isWarn = note.severity === 'warning';
              return (
                <div
                  key={note.id}
                  className={`rounded-lg border p-4 space-y-1.5 ${
                    isWarn
                      ? 'border-rose-500/35 bg-[#151324]'
                      : 'border-slate-800/90 bg-[#0c1324]'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] font-mono-code font-semibold">
                    {isWarn ? (
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-400" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                    )}
                    <span className={isWarn ? 'text-rose-300' : 'text-amber-300'}>
                      {note.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-100">
                    <RichText text={note.title} enableLoreTooltips />
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    <RichText text={note.detail} enableLoreTooltips />
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Master Checklist: Zero Missables & Vendors in Northshire Valley */}
        <section
          aria-label="Master Checklist: Northshire Valley Missables and Vendors"
          data-testid="northshire-master-checklist"
          className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
        >
          <button
            type="button"
            onClick={() => setShowMasterChecklist((prev) => !prev)}
            aria-expanded={showMasterChecklist}
            className="flex w-full items-center justify-between gap-4 border-b border-slate-800/80 bg-[#141f36] px-5 py-4 text-left transition-colors hover:bg-[#182540] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:px-6"
          >
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <ListChecks className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Zero-Missables Reference ({NORTHSHIRE_MASTER_CHECKLIST.length} Points)</span>
              </div>
              <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
                Master Checklist: Missables, Rare Mob, Chests &amp; Vendors
              </h2>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
                showMasterChecklist ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showMasterChecklist && (
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3 sm:p-6">
              {NORTHSHIRE_MASTER_CHECKLIST.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-slate-800/90 bg-[#0c1324] p-4"
                >
                  <div className="space-y-1.5">
                    <p className="font-mono-code text-[11px] font-semibold text-blue-300">
                      {item.category}
                    </p>
                    <h3 className="text-xs font-bold leading-snug text-amber-100 sm:text-sm">
                      <RichText text={item.title} enableLoreTooltips />
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">
                      <RichText text={item.detail} enableLoreTooltips />
                    </p>
                  </div>
                  {item.verificationNote && (
                    <p className="border-t border-slate-800/80 pt-2 text-[11px] text-amber-200/85">
                      <RichText text={item.verificationNote} enableLoreTooltips />
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* LARGEST SECTION: Step-by-Step Leveling Guide (Lv. 1–5) */}
        <section
          aria-label="Leveling Guide (Lv. 1–5)"
          data-testid="leveling-guide-main-section"
          className="space-y-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-xl font-bold tracking-wide text-amber-300 sm:text-2xl">
                Leveling Guide (Lv. 1–5) — 11-Step Route &amp; Missables
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                ทำตามลำดับทีละ Step จากเควสต์เลเวลน้อยที่สุดขึ้นไป (Lv 1 → Lv 5) พร้อมจุดฟัง Spoken Places, เปิด Chronicle Journal และทริคจอยที่ Ping ~150 ms
              </p>
              <p
                data-testid="lore-tooltips-hint"
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-amber-200/90"
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                <span>
                  Lore Tooltips Active ({loreTooltipCount} Northshire entries) — ชี้หรือแตะคำที่มีเส้นประเพื่ออ่านปูมหลังและจุดเช็ก Chronicle แบบไม่สปอยล์
                </span>
              </p>
            </div>
            <span className="font-mono-code text-xs tabular-nums text-slate-400 whitespace-nowrap">
              {stats.total} Steps · Northshire Valley
            </span>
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
            <div className="space-y-6">
              {visibleStages.map((stage) => {
                const isDone = completedSet.has(stage.id);
                const isEliteStep = stage.badgeTag.includes('ELITE');
                return (
                  <article
                    key={stage.id}
                    id={stage.id}
                    data-testid={`leveling-${stage.id}`}
                    className={`overflow-hidden rounded-xl border transition-colors ${
                      isDone
                        ? 'border-emerald-500/30 bg-[#0e172a]'
                        : isEliteStep
                          ? 'border-rose-500/40 bg-[#111a2e]'
                          : 'border-slate-800 bg-[#111a2e]'
                    }`}
                  >
                    {/* Step Header */}
                    <div className="flex flex-col gap-3 border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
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
                        </div>

                        <h3
                          className={`text-base font-bold leading-snug tracking-tight sm:text-lg ${
                            isDone ? 'text-slate-300' : 'text-amber-100'
                          }`}
                        >
                          <RichText text={stage.title} isCompleted={isDone} enableLoreTooltips />
                        </h3>

                        <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                          <RichText
                            text={stage.objectiveSummary}
                            isCompleted={isDone}
                            enableLoreTooltips
                          />
                        </p>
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

                    {/* Step Body */}
                    <div className="space-y-5 px-5 py-5 sm:px-6">
                      {/* Numbered Quest Order */}
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                          Quest Order (Lowest Level First)
                        </h4>
                        <ol className="space-y-2">
                          {stage.questOrder.map((step, qIdx) => (
                            <li
                              key={qIdx}
                              className="flex items-start gap-3 text-sm leading-[1.75] text-slate-200"
                            >
                              <span className="font-mono-code mt-0.5 shrink-0 text-xs font-semibold tabular-nums text-amber-400">
                                0{qIdx + 1}.
                              </span>
                              <span>
                                <RichText text={step} isCompleted={isDone} enableLoreTooltips />
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Spoken Places + Chronicle Journal + Missables */}
                      <div className="grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-4 md:grid-cols-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                            <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Spoken Places &amp; DialogueUI</span>
                          </div>
                          <p className="text-xs leading-[1.7] text-slate-300">
                            <RichText
                              text={stage.spokenPlacesTrigger}
                              isCompleted={isDone}
                              enableLoreTooltips
                            />
                          </p>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                            <BookMarked className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Chronicle Journal [สำคัญ]</span>
                          </div>
                          <p className="text-xs leading-[1.7] text-slate-200">
                            <RichText
                              text={stage.chronicleJournalTrigger}
                              isCompleted={isDone}
                              enableLoreTooltips
                            />
                          </p>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Missable Alert</span>
                          </div>
                          <p className="text-xs leading-[1.7] text-slate-300">
                            <RichText
                              text={stage.missablesWarning}
                              isCompleted={isDone}
                              enableLoreTooltips
                            />
                          </p>
                        </div>
                      </div>

                      {/* Gamepad Execution + Future Benefit Row */}
                      <div className="grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-4 md:grid-cols-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                            <Gamepad2 className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
                            <span>Controller &amp; Ping ~150ms Execution</span>
                          </div>
                          <p className="text-xs leading-[1.7] text-slate-300">
                            <RichText
                              text={stage.gamepadAndCombatTip}
                              isCompleted={isDone}
                              enableLoreTooltips
                            />
                          </p>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                            <Compass className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                            <span>คำแนะนำเพื่อผลประโยชน์ในอนาคต</span>
                          </div>
                          <p className="text-xs leading-[1.7] text-slate-300">
                            <RichText
                              text={stage.futureBenefitTip}
                              isCompleted={isDone}
                              enableLoreTooltips
                            />
                          </p>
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
          <div className="flex flex-col gap-1 border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Controller Macros (Lv. 1–5 Only)</span>
              </div>
              <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
                Essential Lv. 1–5 Paladin Macros for GameSir Nova 2 Lite
              </h2>
            </div>
            <span className="font-mono-code text-xs tabular-nums text-slate-400 whitespace-nowrap">
              {LV1_5_MACROS.length} Macros · Spoiler-Free
            </span>
          </div>

          <ul className="divide-y divide-slate-800/80">
            {LV1_5_MACROS.map((m) => {
              const isCopied = copiedMacroId === m.id;
              return (
                <li
                  key={m.id}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:flex-row sm:items-start sm:justify-between sm:px-6"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono-code font-semibold text-amber-300">
                        {m.unlockLevel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-slate-100">{m.title}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-blue-300">{m.bindingHint}</span>
                    </div>
                    <pre className="font-mono-code overflow-x-auto rounded-lg border border-slate-800 bg-[#090e1a] px-3 py-2 text-xs text-amber-200">
                      {m.macro}
                    </pre>
                    <p className="text-xs leading-relaxed text-slate-300">{m.note}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyMacro(m.id, m.macro)}
                    aria-label={`Copy ${m.title}`}
                    className="inline-flex items-center gap-1.5 self-start rounded-lg border border-blue-500/40 bg-blue-600/20 px-3.5 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Compact Future Benefits Payoff Strip */}
        <section
          aria-label="Future Benefits Earned in Level 1 to 5"
          className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-2 border-b border-slate-800/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-amber-300 sm:text-lg">
                Future Benefits Earned During Lv. 1–5
              </h2>
              <p className="text-xs text-slate-400 sm:text-sm">
                นิสัยและไอเทมจากช่วงเลเวล 1–5 ที่ช่วยให้ออกผจญภัยระยะยาวสบายขึ้นโดยไม่สปอยล์เนื้อเรื่อง
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToPrep}
              className="inline-flex items-center gap-2 self-start rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Go to Prep Checklist</span>
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FUTURE_BENEFITS_LV1_5.map((benefit) => (
              <div key={benefit.id} className="space-y-1.5">
                <p className="font-mono-code text-[11px] font-medium text-emerald-300">
                  {benefit.payoffWindow}
                </p>
                <h3 className="text-sm font-bold text-slate-100">
                  <RichText text={benefit.title} enableLoreTooltips />
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  <RichText text={benefit.detail} enableLoreTooltips />
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </LoreTooltipProvider>
  );
}
