import {
  LORE_TOOLTIPS_LV1_5,
  type LoreTooltipEntry,
} from '../data/lv1to5LoreTooltips';

const NORMALIZED_TERM_MAP: Map<string, LoreTooltipEntry> = (() => {
  const map = new Map<string, LoreTooltipEntry>();
  for (const entry of LORE_TOOLTIPS_LV1_5) {
    map.set(entry.term.toLowerCase(), entry);
    if (entry.aliases) {
      for (const alias of entry.aliases) {
        map.set(alias.toLowerCase(), entry);
      }
    }
  }
  return map;
})();

export function findLoreTooltipForToken(tokenValue: string): LoreTooltipEntry | null {
  const normalized = tokenValue.trim().toLowerCase();
  if (!normalized) return null;
  return NORMALIZED_TERM_MAP.get(normalized) ?? null;
}

export function getAllLoreTooltipEntries(): LoreTooltipEntry[] {
  return LORE_TOOLTIPS_LV1_5;
}
