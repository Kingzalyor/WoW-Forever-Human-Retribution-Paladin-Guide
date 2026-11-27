import type { LoreEra } from '../data/loreData';
import type { StorageLike } from './prepLogic';

export const LORE_STORAGE_KEY = 'wow_forever_lore_read_v1';

export type LoreFilterMode = 'all' | 'unread' | 'read';

export interface LoreStats {
  total: number;
  read: number;
  unread: number;
  percentage: number;
}

export function loadReadEraIds(
  storage: StorageLike | null | undefined,
  validIds?: Set<string>
): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(LORE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const id of parsed) {
      if (typeof id === 'string' && !seen.has(id)) {
        if (!validIds || validIds.has(id)) {
          seen.add(id);
          out.push(id);
        }
      }
    }
    return out;
  } catch {
    return [];
  }
}

export function saveReadEraIds(
  storage: StorageLike | null | undefined,
  readIds: string[]
): void {
  if (!storage) return;
  try {
    storage.setItem(LORE_STORAGE_KEY, JSON.stringify(readIds));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function toggleEraRead(readIds: string[], eraId: string): string[] {
  if (readIds.includes(eraId)) {
    return readIds.filter((id) => id !== eraId);
  }
  return [...readIds, eraId];
}

export function computeLoreStats(eras: LoreEra[], readIds: string[]): LoreStats {
  const readSet = new Set(readIds);
  const total = eras.length;
  let read = 0;
  for (const era of eras) {
    if (readSet.has(era.id)) read += 1;
  }
  return {
    total,
    read,
    unread: total - read,
    percentage: total === 0 ? 0 : Math.round((read / total) * 100),
  };
}

export function filterLoreEras(
  eras: LoreEra[],
  readIds: string[],
  filterMode: LoreFilterMode,
  searchQuery: string
): LoreEra[] {
  const readSet = new Set(readIds);
  const q = searchQuery.trim().toLowerCase();

  return eras.filter((era) => {
    const isRead = readSet.has(era.id);
    if (filterMode === 'unread' && isRead) return false;
    if (filterMode === 'read' && !isRead) return false;
    if (!q) return true;

    return (
      era.title.toLowerCase().includes(q) ||
      era.englishTitle.toLowerCase().includes(q) ||
      era.shortTitle.toLowerCase().includes(q) ||
      era.timeframe.toLowerCase().includes(q) ||
      era.summary.toLowerCase().includes(q) ||
      era.keyFigures.some((f) => f.toLowerCase().includes(q)) ||
      era.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
      era.paladinConnection.toLowerCase().includes(q)
    );
  });
}
