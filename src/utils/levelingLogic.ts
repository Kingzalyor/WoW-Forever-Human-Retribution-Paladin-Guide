import type { LevelingStage } from '../data/levelingData';
import type { StorageLike } from './prepLogic';

export const LEVELING_STORAGE_KEY = 'wow_forever_lv1_5_guide_v1';

export type LevelingFilterMode = 'all' | 'ready' | 'remaining' | 'completed';

export interface LevelingStats {
  total: number;
  completed: number;
  remaining: number;
  ready: number;
  blocked: number;
  percentage: number;
}

export function arePrerequisitesMet(
  stage: LevelingStage,
  completedIds: string[] | Set<string>
): boolean {
  if (!stage.prerequisiteStepIds || stage.prerequisiteStepIds.length === 0) {
    return true;
  }
  const set = completedIds instanceof Set ? completedIds : new Set(completedIds);
  return stage.prerequisiteStepIds.every((id) => set.has(id));
}

export function getStepDependencyStatus(
  stage: LevelingStage,
  completedIds: string[] | Set<string>
): 'completed' | 'ready' | 'blocked' | 'starting' {
  const set = completedIds instanceof Set ? completedIds : new Set(completedIds);
  if (set.has(stage.id)) {
    return 'completed';
  }
  const prereqs = stage.prerequisiteStepIds ?? [];
  if (prereqs.length === 0) {
    return 'starting';
  }
  const isReady = prereqs.every((id) => set.has(id));
  return isReady ? 'ready' : 'blocked';
}

export function getMissingPrerequisiteIds(
  stage: LevelingStage,
  completedIds: string[] | Set<string>
): string[] {
  if (!stage.prerequisiteStepIds || stage.prerequisiteStepIds.length === 0) {
    return [];
  }
  const set = completedIds instanceof Set ? completedIds : new Set(completedIds);
  return stage.prerequisiteStepIds.filter((id) => !set.has(id));
}

export function findStageById(
  stages: LevelingStage[],
  stageId: string
): LevelingStage | undefined {
  return stages.find((s) => s.id === stageId);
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
  let ready = 0;
  let blocked = 0;

  for (const stage of stages) {
    if (completedSet.has(stage.id)) {
      completed += 1;
    } else if (arePrerequisitesMet(stage, completedSet)) {
      ready += 1;
    } else {
      blocked += 1;
    }
  }

  return {
    total,
    completed,
    remaining: total - completed,
    ready,
    blocked,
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
    stage.futureBenefitTip.toLowerCase().includes(normalized) ||
    (stage.dependencyNote ? stage.dependencyNote.toLowerCase().includes(normalized) : false)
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
    if (filterMode === 'ready') {
      if (isDone) return false;
      if (!arePrerequisitesMet(stage, completedSet)) return false;
    }
    if (trimmed && !stageMatchesSearch(stage, trimmed)) return false;
    return true;
  });
}
