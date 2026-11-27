export interface AppProgressInputs {
  prepCompleted: number;
  prepTotal: number;
  loreRead: number;
  loreTotal: number;
  levelingCompleted: number;
  levelingTotal: number;
}

export interface ModuleProgressSummary {
  id: 'prep' | 'lore' | 'lv1to5';
  title: string;
  completed: number;
  total: number;
  percentage: number;
}

export interface OverallAppStats {
  totalCompleted: number;
  totalItems: number;
  remainingItems: number;
  percentage: number;
  modules: ModuleProgressSummary[];
}

export const CURRENT_PATCH = '1.60.1.71139';
export const PREP_BASELINE_MINUTES = 30;

export interface TimeToAdventureEstimate {
  estimatedMinutes: number;
  baselineTotalMinutes: number;
  completedItems: number;
  totalItems: number;
  remainingItems: number;
  completedRatioPercent: number;
  isReadyToLaunch: boolean;
  displayDuration: string;
}

export function estimateTimeToAdventure(
  prepCompleted: number,
  prepTotal: number,
  baselineTotalMinutes = PREP_BASELINE_MINUTES
): TimeToAdventureEstimate {
  const safeTotal = Math.max(0, prepTotal);
  const safeCompleted = Math.min(Math.max(0, prepCompleted), safeTotal);
  const remainingItems = safeTotal - safeCompleted;

  const completedRatio = safeTotal === 0 ? 1 : safeCompleted / safeTotal;
  const remainingRatio = 1 - completedRatio;
  const estimatedMinutes =
    safeTotal === 0 ? 0 : Math.round(baselineTotalMinutes * remainingRatio);

  return {
    estimatedMinutes,
    baselineTotalMinutes,
    completedItems: safeCompleted,
    totalItems: safeTotal,
    remainingItems,
    completedRatioPercent: Math.round(completedRatio * 100),
    isReadyToLaunch: estimatedMinutes === 0,
    displayDuration: estimatedMinutes === 0 ? 'Ready Now' : `${estimatedMinutes} min`,
  };
}

export interface PrepDonutSlice {
  key: 'completed' | 'remaining';
  name: string;
  value: number;
  percentage: number;
  color: string;
}

export interface PrepDonutSummary {
  completed: number;
  remaining: number;
  total: number;
  percentage: number;
  slices: PrepDonutSlice[];
}

export function buildPrepDonutData(
  prepCompleted: number,
  prepTotal: number
): PrepDonutSummary {
  const safeTotal = Math.max(0, prepTotal);
  const safeCompleted = Math.min(Math.max(0, prepCompleted), safeTotal);
  const remaining = safeTotal - safeCompleted;
  const completedPct =
    safeTotal === 0 ? 0 : Math.round((safeCompleted / safeTotal) * 100);
  const remainingPct = safeTotal === 0 ? 0 : 100 - completedPct;

  return {
    completed: safeCompleted,
    remaining,
    total: safeTotal,
    percentage: completedPct,
    slices: [
      {
        key: 'completed',
        name: 'Completed',
        value: safeCompleted,
        percentage: completedPct,
        color: '#fbbf24',
      },
      {
        key: 'remaining',
        name: 'Remaining',
        value: remaining,
        percentage: remainingPct,
        color: '#1d4ed8',
      },
    ],
  };
}

export function computeOverallAppStats(input: AppProgressInputs): OverallAppStats {
  const prepTotal = Math.max(0, input.prepTotal);
  const loreTotal = Math.max(0, input.loreTotal);
  const levelingTotal = Math.max(0, input.levelingTotal);

  const prepCompleted = Math.min(Math.max(0, input.prepCompleted), prepTotal);
  const loreRead = Math.min(Math.max(0, input.loreRead), loreTotal);
  const levelingCompleted = Math.min(Math.max(0, input.levelingCompleted), levelingTotal);

  const totalCompleted = prepCompleted + loreRead + levelingCompleted;
  const totalItems = prepTotal + loreTotal + levelingTotal;

  return {
    totalCompleted,
    totalItems,
    remainingItems: totalItems - totalCompleted,
    percentage: totalItems === 0 ? 0 : Math.round((totalCompleted / totalItems) * 100),
    modules: [
      {
        id: 'prep',
        title: 'Prep Checklist',
        completed: prepCompleted,
        total: prepTotal,
        percentage: prepTotal === 0 ? 0 : Math.round((prepCompleted / prepTotal) * 100),
      },
      {
        id: 'lore',
        title: 'Warcraft Lore',
        completed: loreRead,
        total: loreTotal,
        percentage: loreTotal === 0 ? 0 : Math.round((loreRead / loreTotal) * 100),
      },
      {
        id: 'lv1to5',
        title: 'Lv 1–5 Guide',
        completed: levelingCompleted,
        total: levelingTotal,
        percentage: levelingTotal === 0 ? 0 : Math.round((levelingCompleted / levelingTotal) * 100),
      },
    ],
  };
}
