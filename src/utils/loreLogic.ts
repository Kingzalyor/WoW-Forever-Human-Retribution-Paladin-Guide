import type { LoreEra } from '../data/loreData';

export function filterLoreEras(
  eras: LoreEra[],
  searchQuery: string
): LoreEra[] {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return eras;

  return eras.filter(
    (era) =>
      era.title.toLowerCase().includes(q) ||
      era.englishTitle.toLowerCase().includes(q) ||
      era.shortTitle.toLowerCase().includes(q) ||
      era.timeframe.toLowerCase().includes(q) ||
      era.summary.toLowerCase().includes(q) ||
      era.keyFigures.some((f) => f.toLowerCase().includes(q)) ||
      era.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
      era.paladinConnection.toLowerCase().includes(q)
  );
}
