import type { CvarCategory, CvarEntry } from '../data/cvarsData';
import type { StorageLike } from './prepLogic';

export const CUSTOM_CVARS_STORAGE_KEY = 'wow_forever_custom_cvars_v1';

export type CvarFilterCategory = 'all' | CvarCategory;

const VALID_CATEGORIES = new Set<CvarCategory>(['performance', 'combat', 'interface']);

export function normalizeCvarCommand(rawCommand: string): string {
  const trimmed = rawCommand.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  return `/console ${trimmed}`;
}

export function extractCvarName(normalizedCommand: string): string {
  const parts = normalizedCommand.trim().split(/\s+/);
  if (parts[0]?.toLowerCase() === '/console' && parts[1]) {
    return parts[1];
  }
  return parts[0]?.replace(/^\//, '') || 'CustomCVar';
}

export function extractCvarValue(normalizedCommand: string): string {
  const parts = normalizedCommand.trim().split(/\s+/);
  if (parts[0]?.toLowerCase() === '/console' && parts.length >= 3) {
    return parts.slice(2).join(' ');
  }
  if (parts.length >= 2) {
    return parts.slice(1).join(' ');
  }
  return 'custom';
}

export function createCustomCvarEntry(input: {
  category: CvarCategory;
  command: string;
  description: string;
  id?: string;
}): CvarEntry | null {
  const normalized = normalizeCvarCommand(input.command);
  if (!normalized) return null;

  return {
    id: input.id ?? `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    category: VALID_CATEGORIES.has(input.category) ? input.category : 'interface',
    cvarName: extractCvarName(normalized),
    command: normalized,
    recommendedValue: extractCvarValue(normalized),
    description: input.description.trim() || 'คำสั่งปรับแต่งเพิ่มเติมที่ผู้ใช้บันทึกไว้เอง',
    isCustom: true,
  };
}

export function loadCustomCvars(storage: StorageLike | null | undefined): CvarEntry[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(CUSTOM_CVARS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const valid: CvarEntry[] = [];
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const obj = item as Record<string, unknown>;
      if (
        typeof obj.id === 'string' &&
        typeof obj.command === 'string' &&
        typeof obj.category === 'string' &&
        VALID_CATEGORIES.has(obj.category as CvarCategory) &&
        !seen.has(obj.id)
      ) {
        const entry = createCustomCvarEntry({
          id: obj.id,
          category: obj.category as CvarCategory,
          command: obj.command,
          description: typeof obj.description === 'string' ? obj.description : '',
        });
        if (entry) {
          seen.add(entry.id);
          valid.push(entry);
        }
      }
    }
    return valid;
  } catch {
    return [];
  }
}

export function saveCustomCvars(
  storage: StorageLike | null | undefined,
  entries: CvarEntry[]
): void {
  if (!storage) return;
  try {
    storage.setItem(CUSTOM_CVARS_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function filterCvars(
  entries: CvarEntry[],
  category: CvarFilterCategory,
  searchQuery: string
): CvarEntry[] {
  const normalized = searchQuery.trim().toLowerCase();
  return entries.filter((entry) => {
    if (category !== 'all' && entry.category !== category) return false;
    if (!normalized) return true;
    return (
      entry.cvarName.toLowerCase().includes(normalized) ||
      entry.command.toLowerCase().includes(normalized) ||
      entry.description.toLowerCase().includes(normalized) ||
      entry.category.toLowerCase().includes(normalized)
    );
  });
}

export function formatCommandsForCopy(entries: CvarEntry[]): string {
  return entries.map((e) => e.command).join('\n');
}
