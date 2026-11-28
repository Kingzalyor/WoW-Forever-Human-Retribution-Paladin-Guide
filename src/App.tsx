/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SearchX } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CriticalAlerts } from './components/CriticalAlerts';
import { HeaderHub } from './components/HeaderHub';
import { LevelingGuidePage } from './components/LevelingGuidePage';
import { LorePage } from './components/LorePage';
import { OverviewPage } from './components/OverviewPage';
import { PaladinKeybindsSection } from './components/PaladinKeybindsSection';
import { PhaseSection } from './components/PhaseSection';
import { PreLaunchToolkit } from './components/PreLaunchToolkit';
import { Toast } from './components/Toast';
import { ToolbarControls } from './components/ToolbarControls';
import { TopNavBar, type AppPage } from './components/TopNavBar';
import { LEVELING_STAGES_LV1_5 } from './data/levelingData';
import { PREP_DATA } from './data/prepData';
import {
  buildBackupPayload,
  parseBackupJson,
  serializeBackupJson,
  type ParseBackupResult,
} from './utils/backupLogic';
import {
  computeLevelingStats,
  loadCompletedStepIds,
  saveCompletedStepIds,
  toggleStepCompleted,
} from './utils/levelingLogic';
import { computeOverallAppStats } from './utils/overviewLogic';
import { filterPhases } from './utils/prepLogic';

const ALL_PHASE_IDS = PREP_DATA.phases.map((p) => p.phase_id);
const TOTAL_SETUP_TOPICS = PREP_DATA.phases.reduce((acc, p) => acc + p.items.length, 0);
const VALID_STEP_IDS = new Set(LEVELING_STAGES_LV1_5.map((stage) => stage.id));

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('overview');

  const [completedStepIds, setCompletedStepIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadCompletedStepIds(window.localStorage, VALID_STEP_IDS);
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ALL_PHASE_IDS.map((id) => [id, true]))
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveCompletedStepIds(window.localStorage, completedStepIds);
  }, [completedStepIds]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const levelingStats = useMemo(
    () => computeLevelingStats(LEVELING_STAGES_LV1_5, completedStepIds),
    [completedStepIds]
  );

  const overallStats = useMemo(
    () =>
      computeOverallAppStats({
        levelingCompleted: levelingStats.completed,
        levelingTotal: levelingStats.total,
        readyCount: levelingStats.ready,
      }),
    [levelingStats.completed, levelingStats.total, levelingStats.ready]
  );

  const visiblePhases = useMemo(
    () => filterPhases(PREP_DATA.phases, searchQuery),
    [searchQuery]
  );

  const visibleTopicCount = useMemo(
    () => visiblePhases.reduce((acc, phase) => acc + phase.items.length, 0),
    [visiblePhases]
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

  const handleResetLevelingSteps = useCallback(() => {
    setCompletedStepIds([]);
    showToast('Lv 1–5 leveling progress cleared');
  }, [showToast]);

  const handleExportJson = useCallback(() => {
    const payload = buildBackupPayload({
      levelingCompletedStepIds: completedStepIds,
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
  }, [completedStepIds, showToast]);

  const handleImportJsonText = useCallback(
    (rawText: string): ParseBackupResult => {
      const result = parseBackupJson(rawText, {
        validStepIds: VALID_STEP_IDS,
      });
      if (!result.ok) {
        showToast('Import failed');
        return result;
      }

      if (result.data.levelingCompletedStepIds !== undefined) {
        setCompletedStepIds(result.data.levelingCompletedStepIds);
      }
      showToast('Imported JSON backup!');
      return result;
    },
    [showToast]
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return (
    <div className="min-h-screen bg-[#090e1a] text-slate-100 flex flex-col">
      <TopNavBar activePage={activePage} onSelectPage={handleSelectPage} />

      {activePage === 'overview' ? (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <OverviewPage
            meta={PREP_DATA.app_meta}
            overallStats={overallStats}
            onSelectPage={handleSelectPage}
            onExportJson={handleExportJson}
            onImportJsonText={handleImportJsonText}
          />
        </main>
      ) : activePage === 'prep' ? (
        <>
          <HeaderHub meta={PREP_DATA.app_meta} />

          <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
            <CriticalAlerts alerts={PREP_DATA.critical_alerts} />

            <PaladinKeybindsSection />

            <PreLaunchToolkit onCopyCommand={handleCopyCommand} />

            <section aria-label="Pre-Launch Setup Guide" className="space-y-5">
              <ToolbarControls
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                visibleCount={visibleTopicCount}
                totalCount={TOTAL_SETUP_TOPICS}
                allExpanded={allExpanded}
                onToggleExpandAll={handleToggleExpandAll}
              />

              {visiblePhases.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#111a2e] px-6 py-12 text-center">
                  <SearchX className="h-9 w-9 text-slate-500" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-slate-100">
                    ไม่พบหัวข้อที่ตรงกับคำค้นหา
                  </h3>
                  <p className="mt-1 max-w-md text-sm text-slate-400">
                    ลองล้างคำค้นหาเพื่อดูหัวข้อการเตรียมตัวทั้งหมด
                  </p>
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {visiblePhases.map((phase) => (
                    <PhaseSection
                      key={phase.phase_id}
                      phase={phase}
                      isExpanded={
                        searchQuery.trim().length > 0
                          ? true
                          : (expandedPhases[phase.phase_id] ?? true)
                      }
                      onToggleExpand={() => handleTogglePhase(phase.phase_id)}
                      onCopyCommand={handleCopyCommand}
                    />
                  ))}
                </div>
              )}
            </section>
          </main>
        </>
      ) : activePage === 'lore' ? (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <LorePage />
        </main>
      ) : (
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <LevelingGuidePage
            completedStepIds={completedStepIds}
            onToggleStepCompleted={handleToggleStepCompleted}
            onResetSteps={handleResetLevelingSteps}
            onGoToPrep={() => handleSelectPage('prep')}
            onCopyCommand={handleCopyCommand}
          />
        </main>
      )}

      <footer className="border-t border-slate-800/80 bg-[#0b101e] py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-400 sm:flex-row sm:px-6">
          <span>Human Retribution Paladin Completionist Guide · World of Warcraft: Forever (2026)</span>
          <span>Lv 1–5 progress auto-saved locally</span>
        </div>
      </footer>

      <Toast message={toastMessage} />
    </div>
  );
}
