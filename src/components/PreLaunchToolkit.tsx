import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  Gamepad2,
  Package,
  Search,
  SearchX,
  ShieldCheck,
  Swords,
  Terminal,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CONTROLLER_LAYOUT_LV1_20,
  INSTALLED_ADDON_AUDIT,
  PALADIN_MACROS_LV1_20,
  RECOMMENDED_ADDONS_DOWNLOAD,
  type ControllerLayer,
} from '../data/setupGuideData';
import {
  countAddonsByStatus,
  filterControllerSlots,
  filterInstalledAddonAudit,
  filterPaladinMacros,
  getRecommendationBadgeMeta,
  type AddonAuditFilter,
  type MacroTierFilter,
} from '../utils/setupToolkitLogic';

type ToolkitTab = 'audit' | 'recommended' | 'controller';

interface PreLaunchToolkitProps {
  onCopyCommand: (text: string) => void;
}

const BADGE_CLASSES: Record<'emerald' | 'amber' | 'rose' | 'slate', string> = {
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  rose: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
  slate: 'border-slate-700 bg-slate-800/70 text-slate-300',
};

export function PreLaunchToolkit({ onCopyCommand }: PreLaunchToolkitProps) {
  const [activeTab, setActiveTab] = useState<ToolkitTab>('audit');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Addon Audit controls
  const [auditFilter, setAuditFilter] = useState<AddonAuditFilter>('all');
  const [auditSearch, setAuditSearch] = useState('');

  // Controller Map controls
  const [layerFilter, setLayerFilter] = useState<ControllerLayer | 'all'>('all');

  // Retribution Paladin Combat Macros controls
  const [macroTier, setMacroTier] = useState<MacroTierFilter>('all');
  const [macroSearch, setMacroSearch] = useState('');

  const handleCopy = (id: string, text: string) => {
    onCopyCommand(text);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const addonStats = useMemo(
    () => countAddonsByStatus(INSTALLED_ADDON_AUDIT),
    []
  );

  const visibleAuditEntries = useMemo(
    () => filterInstalledAddonAudit(INSTALLED_ADDON_AUDIT, auditFilter, auditSearch),
    [auditFilter, auditSearch]
  );

  const visibleControllerSlots = useMemo(
    () => filterControllerSlots(CONTROLLER_LAYOUT_LV1_20, layerFilter),
    [layerFilter]
  );

  const visibleMacros = useMemo(
    () => filterPaladinMacros(PALADIN_MACROS_LV1_20, macroTier, macroSearch),
    [macroTier, macroSearch]
  );

  const tabs: { id: ToolkitTab; label: string; count: number; icon: typeof Package }[] = [
    {
      id: 'audit',
      label: 'Installed Addon Audit',
      count: addonStats.totalModules,
      icon: Package,
    },
    {
      id: 'recommended',
      label: 'Recommended Addons',
      count: RECOMMENDED_ADDONS_DOWNLOAD.length,
      icon: Download,
    },
    {
      id: 'controller',
      label: 'Controller Map (Lv 1–20)',
      count: CONTROLLER_LAYOUT_LV1_20.length,
      icon: Gamepad2,
    },
  ];

  const auditFilterOptions: { id: AddonAuditFilter; label: string }[] = [
    { id: 'all', label: `All Groups (${addonStats.totalGroups})` },
    { id: 'action_needed', label: `Action Needed (${addonStats.actionNeeded})` },
    { id: 'keep', label: 'Primary / Safe' },
    { id: 'disabled', label: 'Disable / Disabled' },
  ];

  const layerFilterOptions: { id: ControllerLayer | 'all'; label: string }[] = [
    { id: 'all', label: `All Layers (${CONTROLLER_LAYOUT_LV1_20.length})` },
    { id: 'base', label: 'Base + L4/R4' },
    { id: 'lt', label: 'LT (Combat / Saves)' },
    { id: 'rt', label: 'RT (Buffs / Utility)' },
    { id: 'ltrt', label: 'LT + RT (Safe Bar)' },
  ];

  const macroTierOptions: { id: MacroTierFilter; label: string }[] = [
    { id: 'all', label: `All Lv 1–20 (${PALADIN_MACROS_LV1_20.length})` },
    { id: 'lv1_5', label: 'Lv 1–5' },
    { id: 'lv6_12', label: 'Lv 6–12' },
    { id: 'lv14_20', label: 'Lv 14–20' },
  ];

  return (
    <div className="space-y-6" data-testid="prelaunch-toolkit">
      {/* PART 1: ADDON AUDIT, RECOMMENDED ADDONS & CONTROLLER MAP */}
      <section
        aria-label="Setup Toolkit: Installed Addon Audit, Recommended Addons, and Controller Map"
        className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
      >
        <div className="flex flex-col gap-4 border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:px-6">
          <div className="min-w-0 space-y-1">
            <h2 className="font-display text-base font-bold tracking-wide text-amber-300 sm:text-lg">
              Setup Toolkit: 63-Addon Anti-Overlap Audit &amp; GameSir Controller Map
            </h2>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              ยึด <span className="font-semibold text-emerald-300">Questie</span> เป็นหลักบน Map / Minimap / Tooltips, คัดแยก Addon ที่ทับซ้อน, และผังปุ่ม GameSir Nova 2 Lite (L4/R4 + ABXY Lock) ช่วง Lv 1–20
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Setup toolkit sections"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-800 bg-[#090e1a] p-1"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`toolkit-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono-code tabular-nums text-[0.7rem] ${
                      active ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: INSTALLED ADDON AUDIT */}
        {activeTab === 'audit' && (
          <div data-testid="toolkit-panel-audit">
            <div className="flex flex-col gap-3 border-b border-slate-800/80 bg-[#0f1729] px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Audited: <strong className="font-mono-code text-slate-100">{addonStats.totalModules} modules</strong> ({addonStats.totalGroups} groups)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    Action Needed: <strong className="font-mono-code text-amber-300">{addonStats.actionNeeded}</strong>
                  </span>
                  <span className="text-rose-300">
                    Recommend Disable: <strong className="font-mono-code">{addonStats.disableRecommended}</strong> (QuestCompletist, ForeverChronicle_esES)
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  {auditFilterOptions.map((opt) => {
                    const active = auditFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        data-testid={`audit-filter-${opt.id}`}
                        onClick={() => setAuditFilter(opt.id)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          active
                            ? 'border-blue-500/60 bg-blue-600/25 text-blue-200'
                            : 'border-slate-800 bg-[#090e1a] text-slate-300 hover:border-slate-700 hover:text-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <label htmlFor="addon-audit-search" className="sr-only">
                    Search installed addons
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="addon-audit-search"
                    data-testid="addon-audit-search"
                    type="text"
                    value={auditSearch}
                    onChange={(e) => setAuditSearch(e.target.value)}
                    placeholder="ค้นหาชื่อ Addon เช่น Questie, ATT, DBM..."
                    className="w-full rounded-lg border border-slate-800 bg-[#090e1a] py-1.5 pl-8 pr-8 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  {auditSearch && (
                    <button
                      type="button"
                      aria-label="Clear addon search"
                      onClick={() => setAuditSearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-100"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {visibleAuditEntries.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                <SearchX className="h-8 w-8 text-slate-500" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-slate-200">ไม่พบ Addon ที่ตรงกับคำค้นหา</p>
                <button
                  type="button"
                  onClick={() => {
                    setAuditFilter('all');
                    setAuditSearch('');
                  }}
                  className="mt-3 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-slate-800/80">
                {visibleAuditEntries.map((entry) => {
                  const badge = getRecommendationBadgeMeta(entry.recommendation);
                  return (
                    <li
                      key={entry.id}
                      data-testid={`audit-item-${entry.id}`}
                      className="space-y-2.5 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:px-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-slate-100">{entry.groupName}</h3>
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[0.7rem] font-semibold ${BADGE_CLASSES[badge.tone]}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <p className="font-mono-code text-[0.72rem] leading-relaxed text-slate-400 break-words">
                        Modules ({entry.modules.length}): {entry.modules.join(', ')}
                      </p>

                      <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                        {entry.conflictSummary}
                      </p>

                      <ul className="space-y-1 border-l-2 border-slate-700/80 pl-3 text-xs leading-relaxed text-slate-300">
                        {entry.exactSettings.map((setting, idx) => (
                          <li key={idx}>{setting}</li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {/* TAB 2: RECOMMENDED ADDONS TO DOWNLOAD */}
        {activeTab === 'recommended' && (
          <div data-testid="toolkit-panel-recommended">
            <div className="border-b border-slate-800/80 bg-[#0f1729] px-5 py-3 text-xs text-slate-300 sm:px-6">
              Addons แนะนำให้โหลดเพิ่มจาก <strong className="text-amber-300">CurseForge (ตัวกรอง Game Version: Forever)</strong> เพื่อเสริมจุดอ่อนของ Blizzard Gamepad UI และจังหวะฟัน Retribution Paladin โดยไม่ทับซ้อนกับ Questie
            </div>
            <ul className="divide-y divide-slate-800/80">
              {RECOMMENDED_ADDONS_DOWNLOAD.map((addon) => (
                <li
                  key={addon.id}
                  data-testid={`rec-item-${addon.id}`}
                  className="space-y-2 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:px-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                        {addon.name}
                      </h3>
                      <span className="font-mono-code text-[0.72rem] text-blue-300">
                        {addon.curseforgeFilter}
                      </span>
                    </div>
                    <span className="rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[0.7rem] font-semibold text-amber-300">
                      {addon.priority}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                    {addon.purpose}
                  </p>
                  <p className="text-xs leading-relaxed text-emerald-300/90">
                    Synergy: {addon.synergyWithSetup}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-400">
                    Anti-Overlap: {addon.antiOverlapNote}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* TAB 3: CONTROLLER MAP (LV 1-20) */}
        {activeTab === 'controller' && (
          <div data-testid="toolkit-panel-controller">
            <div className="flex flex-col gap-3 border-b border-slate-800/80 bg-[#0f1729] px-5 py-3.5 sm:px-6">
              <p className="text-xs leading-relaxed text-slate-300">
                ผังปุ่มสำหรับ <strong className="text-amber-300">GameSir Nova 2 Lite</strong> (<code className="font-mono-code text-blue-300">L4 = D-Pad Left</code>, <code className="font-mono-code text-blue-300">R4 = D-Pad Right</code>) + <strong className="text-slate-100">Blizzard Gamepad UI (ABXY Lock)</strong> ออกแบบให้ครอบคลุมถึง <strong className="text-emerald-300">Lv 20</strong>
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {layerFilterOptions.map((opt) => {
                  const active = layerFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      data-testid={`layer-filter-${opt.id}`}
                      onClick={() => setLayerFilter(opt.id)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                        active
                          ? 'border-blue-500/60 bg-blue-600/25 text-blue-200'
                          : 'border-slate-800 bg-[#090e1a] text-slate-300 hover:border-slate-700 hover:text-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <ul className="divide-y divide-slate-800/80">
              {visibleControllerSlots.map((slot) => (
                <li
                  key={slot.id}
                  data-testid={`controller-slot-${slot.id}`}
                  className="space-y-1.5 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:px-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-sm font-semibold text-amber-300">
                        {slot.input}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-medium text-blue-300">{slot.layerLabel}</span>
                    </div>
                    <span className="font-mono-code rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 text-[0.7rem] text-emerald-300">
                      {slot.unlockLevel}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-100 sm:text-sm">
                    {slot.assignment}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {slot.rationale}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* PART 2: DEDICATED RETRIBUTION PALADIN COMBAT MACROS SECTION (ALWAYS VISIBLE WITH 1-CLICK COPY) */}
      <section
        aria-labelledby="retribution-combat-macros-heading"
        data-testid="retribution-combat-macros-section"
        className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
      >
        <div className="border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:px-6 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-300">
              <Swords className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h2
                id="retribution-combat-macros-heading"
                className="font-display text-base font-bold tracking-wide sm:text-lg"
              >
                Retribution Paladin Combat Macros (Lv 1–20)
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-blue-300">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PALADIN_MACROS_LV1_20.length} One-Click Macros</span>
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            รวม Macro สาย Retribution สำหรับเลเวล 1–20 เช่น <strong className="text-amber-300">Auto-Attack / Seal of Righteousness Toggle</strong>, <strong className="text-amber-300">Seal / Judgement Sequence</strong>, <strong className="text-emerald-300">Holy Light [@player]</strong>, <strong className="text-slate-100">Holy Strike</strong> และ <strong className="text-slate-100">Seal of Command / Consecration (Lv 20)</strong> กดคัดลอกเข้าเกมได้ทันที
          </p>
        </div>

        <div
          data-testid="toolkit-panel-macros"
          className="flex flex-col gap-2.5 border-b border-slate-800/80 bg-[#0f1729] px-5 py-3.5 lg:flex-row lg:items-center lg:justify-between sm:px-6"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {macroTierOptions.map((opt) => {
              const active = macroTier === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  data-testid={`macro-tier-${opt.id}`}
                  onClick={() => setMacroTier(opt.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'border-blue-500/60 bg-blue-600/25 text-blue-200'
                      : 'border-slate-800 bg-[#090e1a] text-slate-300 hover:border-slate-700 hover:text-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64">
            <label htmlFor="macro-search" className="sr-only">
              Search Paladin combat macros
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="macro-search"
              data-testid="macro-search"
              type="text"
              value={macroSearch}
              onChange={(e) => setMacroSearch(e.target.value)}
              placeholder="ค้นหา Macro เช่น Seal, Judgement..."
              className="w-full rounded-lg border border-slate-800 bg-[#090e1a] py-1.5 pl-8 pr-8 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            {macroSearch && (
              <button
                type="button"
                aria-label="Clear macro search"
                onClick={() => setMacroSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {visibleMacros.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
            <SearchX className="h-8 w-8 text-slate-500" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-slate-200">ไม่พบ Macro ที่ตรงกับคำค้นหา</p>
            <button
              type="button"
              onClick={() => {
                setMacroTier('all');
                setMacroSearch('');
              }}
              className="mt-3 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-800/80">
            {visibleMacros.map((entry) => {
              const isCopied = copiedId === entry.id;
              return (
                <li
                  key={entry.id}
                  data-testid={`macro-item-${entry.id}`}
                  className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:flex-row sm:items-start sm:justify-between sm:px-6"
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="text-sm font-semibold text-slate-100">
                        {entry.title}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code text-amber-300">
                        {entry.unlockLevel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-blue-300">{entry.slotSuggestion}</span>
                    </div>

                    <pre className="font-mono-code overflow-x-auto rounded-lg border border-slate-800 bg-[#090e1a] px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                      {entry.code}
                    </pre>

                    <p className="text-xs leading-relaxed text-slate-300">
                      {entry.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    data-testid={`copy-macro-${entry.id}`}
                    onClick={() => handleCopy(entry.id, entry.code)}
                    aria-label={`Copy macro ${entry.title}`}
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
                        <span>Copy Macro</span>
                      </>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
