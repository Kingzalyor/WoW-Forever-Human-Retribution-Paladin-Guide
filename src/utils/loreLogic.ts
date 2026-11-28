import type { LoreEra, LoreSubsection } from '../data/loreData';

function subsectionMatchesQuery(sub: LoreSubsection, q: string): boolean {
  if (sub.heading.toLowerCase().includes(q)) return true;
  if (sub.lead && sub.lead.toLowerCase().includes(q)) return true;
  if (sub.points.some((pt) => pt.toLowerCase().includes(q))) return true;
  if (sub.note && sub.note.toLowerCase().includes(q)) return true;
  if (sub.table) {
    if (sub.table.caption && sub.table.caption.toLowerCase().includes(q)) return true;
    if (sub.table.headers.some((h) => h.toLowerCase().includes(q))) return true;
    if (sub.table.rows.some((row) => row.some((cell) => cell.toLowerCase().includes(q)))) {
      return true;
    }
  }
  return false;
}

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
      (era.sections?.some((s) => subsectionMatchesQuery(s, q)) ?? false) ||
      era.paladinConnection.toLowerCase().includes(q) ||
      (era.paladinSections?.some((s) => subsectionMatchesQuery(s, q)) ?? false)
  );
}
