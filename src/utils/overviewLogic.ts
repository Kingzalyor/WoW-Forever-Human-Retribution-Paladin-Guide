export interface LevelingProgressInput {
  levelingCompleted: number;
  levelingTotal: number;
  readyCount?: number;
}

export interface OverallAppStats {
  totalCompleted: number;
  totalItems: number;
  remainingItems: number;
  readyCount: number;
  percentage: number;
}

export const CURRENT_PATCH = '1.60.1.71139';

export interface LevelingDonutSlice {
  key: 'completed' | 'remaining';
  name: string;
  value: number;
  percentage: number;
  color: string;
}

export interface LevelingDonutSummary {
  completed: number;
  remaining: number;
  total: number;
  readyCount: number;
  percentage: number;
  slices: LevelingDonutSlice[];
}

export function buildLevelingDonutData(
  levelingCompleted: number,
  levelingTotal: number,
  readyCount = 0
): LevelingDonutSummary {
  const safeTotal = Math.max(0, levelingTotal);
  const safeCompleted = Math.min(Math.max(0, levelingCompleted), safeTotal);
  const remaining = safeTotal - safeCompleted;
  const completedPct =
    safeTotal === 0 ? 0 : Math.round((safeCompleted / safeTotal) * 100);
  const remainingPct = safeTotal === 0 ? 0 : 100 - completedPct;

  return {
    completed: safeCompleted,
    remaining,
    total: safeTotal,
    readyCount: Math.max(0, Math.min(readyCount, remaining)),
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

export function computeOverallAppStats(input: LevelingProgressInput): OverallAppStats {
  const safeTotal = Math.max(0, input.levelingTotal);
  const safeCompleted = Math.min(Math.max(0, input.levelingCompleted), safeTotal);
  const remainingItems = safeTotal - safeCompleted;

  return {
    totalCompleted: safeCompleted,
    totalItems: safeTotal,
    remainingItems,
    readyCount: Math.max(0, Math.min(input.readyCount ?? 0, remainingItems)),
    percentage: safeTotal === 0 ? 0 : Math.round((safeCompleted / safeTotal) * 100),
  };
}
