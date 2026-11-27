import type { LevelingStage } from '../data/levelingData';
import type { StorageLike } from './prepLogic';

export const LEVELING_STORAGE_KEY = 'wow_forever_lv1_5_guide_v1';

export type LevelingFilterMode = 'all' | 'remaining' | 'completed';

export interface LevelingStats {
  total: number;
  completed: number;
  remaining: number;
  percentage: number;
}

export function loadCompletedStepIds(
  storage: StorageLike | null | undefined,
  validIds?: Set<string>
): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(LEVELING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const result: string[] = [];
    for (const entry of parsed) {
      if (typeof entry === 'string' && !seen.has(entry)) {
        if (!validIds || validIds.has(entry)) {
          seen.add(entry);
          result.push(entry);
        }
      }
    }
    return result;
  } catch {
    return [];
  }
}

export function saveCompletedStepIds(
  storage: StorageLike | null | undefined,
  completedIds: string[]
): void {
  if (!storage) return;
  try {
    storage.setItem(LEVELING_STORAGE_KEY, JSON.stringify(completedIds));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function toggleStepCompleted(completedIds: string[], stepId: string): string[] {
  if (completedIds.includes(stepId)) {
    return completedIds.filter((id) => id !== stepId);
  }
  return [...completedIds, stepId];
}

export function computeLevelingStats(
  stages: LevelingStage[],
  completedIds: string[]
): LevelingStats {
  const completedSet = new Set(completedIds);
  const total = stages.length;
  let completed = 0;
  for (const stage of stages) {
    if (completedSet.has(stage.id)) {
      completed += 1;
    }
  }
  return {
    total,
    completed,
    remaining: total - completed,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

export function stageMatchesSearch(stage: LevelingStage, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return (
    stage.tierLabel.toLowerCase().includes(normalized) ||
    stage.badgeTag.toLowerCase().includes(normalized) ||
    stage.levelRange.toLowerCase().includes(normalized) ||
    stage.zone.toLowerCase().includes(normalized) ||
    stage.title.toLowerCase().includes(normalized) ||
    stage.objectiveSummary.toLowerCase().includes(normalized) ||
    stage.questOrder.some((q) => q.toLowerCase().includes(normalized)) ||
    stage.spokenPlacesTrigger.toLowerCase().includes(normalized) ||
    stage.chronicleJournalTrigger.toLowerCase().includes(normalized) ||
    stage.missablesWarning.toLowerCase().includes(normalized) ||
    stage.gamepadAndCombatTip.toLowerCase().includes(normalized) ||
    stage.futureBenefitTip.toLowerCase().includes(normalized)
  );
}

export function filterLevelingStages(
  stages: LevelingStage[],
  completedIds: string[],
  filterMode: LevelingFilterMode,
  searchQuery: string
): LevelingStage[] {
  const completedSet = new Set(completedIds);
  const trimmed = searchQuery.trim();

  return stages.filter((stage) => {
    const isDone = completedSet.has(stage.id);
    if (filterMode === 'remaining' && isDone) return false;
    if (filterMode === 'completed' && !isDone) return false;
    if (trimmed && !stageMatchesSearch(stage, trimmed)) return false;
    return true;
  });
}
