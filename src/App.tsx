/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SearchX } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CriticalAlerts } from './components/CriticalAlerts';
import { CvarsConsolePage } from './components/CvarsConsolePage';
import { HeaderHub } from './components/HeaderHub';
import { LevelingGuidePage } from './components/LevelingGuidePage';
import { LorePage } from './components/LorePage';
import { OverviewPage } from './components/OverviewPage';
import { PhaseSection } from './components/PhaseSection';
import { PreLaunchToolkit } from './components/PreLaunchToolkit';
import { ResetModal } from './components/ResetModal';
import { Toast } from './components/Toast';
import { ToolbarControls } from './components/ToolbarControls';
import { TopNavBar, type AppPage } from './components/TopNavBar';
import { ESSENTIAL_CVARS, type CvarCategory, type CvarEntry } from './data/cvarsData';
import { LEVELING_STAGES_LV1_5 } from './data/levelingData';
import { LORE_ERAS } from './data/loreData';
import { PREP_DATA } from './data/prepData';
import {
  buildBackupPayload,
  parseBackupJson,
  serializeBackupJson,
  type ParseBackupResult,
} from './utils/backupLogic';
import {
  createCustomCvarEntry,
  loadCustomCvars,
  saveCustomCvars,
} from './utils/cvarsLogic';
import {
  loadCompletedStepIds,
  saveCompletedStepIds,
  toggleStepCompleted,
} from './utils/levelingLogic';
import {
  loadReadEraIds,
  saveReadEraIds,
  toggleEraRead,
} from './utils/loreLogic';
import { computeOverallAppStats } from './utils/overviewLogic';
import {
  computeProgressStats,
  filterPhases,
  loadCheckedIds,
  saveCheckedIds,
  toggleItemChecked,
  type FilterMode,
} from './utils/prepLogic';

const ALL_PHASE_IDS = PREP_DATA.phases.map((p) => p.phase_id);
const VALID_ITEM_IDS = new Set(
  PREP_DATA.phases.flatMap((phase) => phase.items.map((item) => item.id))
);
const VALID_ERA_IDS = new Set(LORE_ERAS.map((era) => era.id));
const VALID_STEP_IDS = new Set(LEVELING_STAGES_LV1_5.map((stage) => stage.id));

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('overview');

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadCheckedIds(window.localStorage, VALID_ITEM_IDS);
  });

  const [readEraIds, setReadEraIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadReadEraIds(window.localStorage, VALID_ERA_IDS);
  });

  const [completedStepIds, setCompletedStepIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadCompletedStepIds(window.localStorage, VALID_STEP_IDS);
  });

  const [customCvars, setCustomCvars] = useState<CvarEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadCustomCvars(window.localStorage);
  });

  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ALL_PHASE_IDS.map((id) => [id, true]))
  );
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveCheckedIds(window.localStorage, checkedIds);
  }, [checkedIds]);

  useEffect(() => {
    saveReadEraIds(window.localStorage, readEraIds);
  }, [readEraIds]);

  useEffect(() => {
    saveCompletedStepIds(window.localStorage, completedStepIds);
  }, [completedStepIds]);

  useEffect(() => {
    saveCustomCvars(window.localStorage, customCvars);
  }, [customCvars]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);

  const stats = useMemo(
    () => computeProgressStats(PREP_DATA.phases, checkedIds),
    [checkedIds]
  );

  const overallStats = useMemo(
    () =>
      computeOverallAppStats({
        prepCompleted: stats.completed,
        prepTotal: stats.total,
        loreRead: readEraIds.length,
        loreTotal: LORE_ERAS.length,
        levelingCompleted: completedStepIds.length,
        levelingTotal: LEVELING_STAGES_LV1_5.length,
      }),
    [stats.completed, stats.total, readEraIds.length, completedStepIds.length]
  );

  const visiblePhases = useMemo(
    () => filterPhases(PREP_DATA.phases, checkedIds, filterMode, searchQuery),
    [checkedIds, filterMode, searchQuery]
  );

  const allExpanded = useMemo(
    () =>
      visiblePhases.length > 0 &&
      visiblePhases.every((phase) => expandedPhases[phase.phase_id] !== false),
    [visiblePhases, expandedPhases]
  );

  const handleSelectPage = useCallback((page: AppPage) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleItem = useCallback((itemId: string) => {
    setCheckedIds((prev) => toggleItemChecked(prev, itemId));
  }, []);

  const handleToggleEraRead = useCallback((eraId: string) => {
    setReadEraIds((prev) => toggleEraRead(prev, eraId));
  }, []);

  const handleToggleStepCompleted = useCallback((stepId: string) => {
    setCompletedStepIds((prev) => toggleStepCompleted(prev, stepId));
  }, []);

  const handleTogglePhase = useCallback((phaseId: string) => {
    setExpandedPhases((prev) => ({
      ...prev,
      [phaseId]: !(prev[phaseId] ?? true),
    }));
  }, []);

  const handleToggleExpandAll = useCallback(() => {
    const nextState = !allExpanded;
    setExpandedPhases(
      Object.fromEntries(ALL_PHASE_IDS.map((id) => [id, nextState]))
    );
  }, [allExpanded]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const handleCopyCommand = useCallback(
    async (text: string) => {
      let copied = false;
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        try {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          copied = document.execCommand('copy');
          document.body.removeChild(textarea);
        } catch {
          copied = false;
        }
      }

      showToast(copied ? 'Copied!' : 'Copy failed — please copy manually');
    },
    [showToast]
  );

  const handleConfirmReset = useCallback(() => {
    setCheckedIds([]);
    setIsResetModalOpen(false);
    showToast('Progress reset to 0%');
  }, [showToast]);

  const handleResetLoreRead = useCallback(() => {
    setReadEraIds([]);
    showToast('Lore reading progress cleared');
  }, [showToast]);

  const handleResetLevelingSteps = useCallback(() => {
    setCompletedStepIds([]);
    showToast('Lv 1–5 leveling progress cleared');
  }, [showToast]);

  const handleAddCustomCvar = useCallback(
    (input: { category: CvarCategory; command: string; description: string }) => {
      const created = createCustomCvarEntry(input);
      if (!created) return false;
      setCustomCvars((prev) => [...prev, created]);
      showToast(`Added ${created.cvarName}`);
      return true;
    },
    [showToast]
  );

  const handleRemoveCustomCvar = useCallback(
    (id: string) => {
      setCustomCvars((prev) => prev.filter((item) => item.id !== id));
      showToast('Custom CVar removed');
    },
    [showToast]
  );

  const handleExportJson = useCallback(() => {
    const payload = buildBackupPayload({
      prepCheckedIds: checkedIds,
      loreReadEraIds: readEraIds,
      levelingCompletedStepIds: completedStepIds,
      customCvars,
    });
    const jsonText = serializeBackupJson(payload);
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `wow-forever-paladin-backup-${dateStamp}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    showToast('Exported JSON backup');
  }, [checkedIds, readEraIds, completedStepIds, customCvars, showToast]);

  const handleImportJsonText = useCallback(
    (rawText: string): ParseBackupResult => {
      const result = parseBackupJson(rawText, {
        validPrepIds: VALID_ITEM_IDS,
        validEraIds: VALID_ERA_IDS,
        validStepIds: VALID_STEP_IDS,
      });
      if (!result.ok) {
        showToast('Import failed');
        return result;
      }

      if (result.data.prepCheckedIds !== undefined) {
        setCheckedIds(result.data.prepCheckedIds);
      }
      if (result.data.loreReadEraIds !== undefined) {
        setReadEraIds(result.data.loreReadEraIds);
      }
      if (result.data.levelingCompletedStepIds !== undefined) {
        setCompletedStepIds(result.data.levelingCompletedStepIds);
      }
      if (result.data.customCvars !== undefined) {
        setCustomCvars(result.data.customCvars);
      }
      showToast('Imported JSON backup!');
      return result;
    },
    [showToast]
  );

  const handleClearFilters = useCallback(() => {
    setFilterMode('all');
    setSearchQuery('');
  }, []);

  return (
    <div className="min-h-screen bg-[#090e1a] text-slate-100 flex flex-col">
      <TopNavBar
        activePage={activePage}
        onSelectPage={handleSelectPage}
        prepCompletedCount={stats.completed}
        onRequestResetPrep={() => setIsResetModalOpen(true)}
      />

      {activePage === 'overview' ? (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <OverviewPage
            meta={PREP_DATA.app_meta}
            overallStats={overallStats}
            customCvarsCount={customCvars.length}
            totalCvarsCount={ESSENTIAL_CVARS.length + customCvars.length}
            onSelectPage={handleSelectPage}
            onExportJson={handleExportJson}
            onImportJsonText={handleImportJsonText}
          />
        </main>
      ) : activePage === 'prep' ? (
        <>
          <HeaderHub meta={PREP_DATA.app_meta} stats={stats} />

          <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
            <CriticalAlerts alerts={PREP_DATA.critical_alerts} />

            <section aria-label="Adventure Preparation Checklist" className="space-y-5">
              <ToolbarControls
                filterMode={filterMode}
                onFilterChange={setFilterMode}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                stats={stats}
                allExpanded={allExpanded}
                onToggleExpandAll={handleToggleExpandAll}
              />

              {visiblePhases.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#111a2e] px-6 py-12 text-center">
                  <SearchX className="h-9 w-9 text-slate-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-slate-100">
                    ไม่พบรายการที่ตรงกับเงื่อนไข
                  </h3>
                  <p className="mt-1 max-w-md text-sm text-slate-400">
                    ลองเปลี่ยนตัวกรองสถานะ หรือล้างคำค้นหาเพื่อดูรายการเตรียมความพร้อมทั้งหมด
                  </p>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {visiblePhases.map((phase) => (
                    <PhaseSection
                      key={phase.phase_id}
                      phase={phase}
                      checkedSet={checkedSet}
                      phaseProgress={
                        stats.byPhase[phase.phase_id] ?? {
                          total: phase.items.length,
                          completed: 0,
                          percentage: 0,
                        }
                      }
                      isExpanded={
                        searchQuery.trim().length > 0
                          ? true
                          : (expandedPhases[phase.phase_id] ?? true)
                      }
                      onToggleExpand={() => handleTogglePhase(phase.phase_id)}
                      onToggleItem={handleToggleItem}
                      onCopyCommand={handleCopyCommand}
                    />
                  ))}
                </div>
              )}
            </section>

            <PreLaunchToolkit onCopyCommand={handleCopyCommand} />
          </main>
        </>
      ) : activePage === 'lore' ? (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <LorePage
            readEraIds={readEraIds}
            onToggleEraRead={handleToggleEraRead}
            onResetLoreRead={handleResetLoreRead}
            onGoToPrep={() => handleSelectPage('prep')}
          />
        </main>
      ) : activePage === 'lv1to5' ? (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <LevelingGuidePage
            completedStepIds={completedStepIds}
            onToggleStepCompleted={handleToggleStepCompleted}
            onResetSteps={handleResetLevelingSteps}
            onGoToPrep={() => handleSelectPage('prep')}
            onCopyCommand={handleCopyCommand}
          />
        </main>
      ) : (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <CvarsConsolePage
            customCvars={customCvars}
            onAddCustomCvar={handleAddCustomCvar}
            onRemoveCustomCvar={handleRemoveCustomCvar}
            onCopyCommand={handleCopyCommand}
            prepCount={stats.completed}
            loreCount={readEraIds.length}
            levelingCount={completedStepIds.length}
            onExportJson={handleExportJson}
            onImportJsonText={handleImportJsonText}
          />
        </main>
      )}

      <footer className="border-t border-slate-800/80 bg-[#0b101e] py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <span>WoW Forever: Human Paladin — Adventure Prep Hub</span>
          <span>Progress auto-saved locally</span>
        </div>
      </footer>

      <ResetModal
        isOpen={isResetModalOpen}
        completedCount={stats.completed}
        onCancel={() => setIsResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
