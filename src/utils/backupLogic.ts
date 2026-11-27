import type { CvarCategory, CvarEntry } from '../data/cvarsData';
import { createCustomCvarEntry } from './cvarsLogic';
import { CURRENT_PATCH } from './overviewLogic';

export const BACKUP_APP_ID = 'wow-forever-paladin-hub';
export const BACKUP_SCHEMA_VERSION = 1;

export interface CompanionBackupPayload {
  app: typeof BACKUP_APP_ID;
  schemaVersion: number;
  patch: string;
  exportedAt: string;
  prepCheckedIds: string[];
  loreReadEraIds: string[];
  levelingCompletedStepIds: string[];
  customCvars: CvarEntry[];
}

export interface BackupValidationSets {
  validPrepIds: Set<string>;
  validEraIds: Set<string>;
  validStepIds: Set<string>;
}

export type ParseBackupResult =
  | {
      ok: true;
      data: {
        prepCheckedIds?: string[];
        loreReadEraIds?: string[];
        levelingCompletedStepIds?: string[];
        customCvars?: CvarEntry[];
      };
      summary: {
        prepCount: number;
        loreCount: number;
        levelingCount: number;
        customCvarCount: number;
      };
    }
  | {
      ok: false;
      error: string;
    };

export function buildBackupPayload(input: {
  prepCheckedIds: string[];
  loreReadEraIds: string[];
  levelingCompletedStepIds: string[];
  customCvars: CvarEntry[];
  exportedAt?: string;
}): CompanionBackupPayload {
  return {
    app: BACKUP_APP_ID,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    patch: CURRENT_PATCH,
    exportedAt: input.exportedAt ?? new Date().toISOString(),
    prepCheckedIds: [...input.prepCheckedIds],
    loreReadEraIds: [...input.loreReadEraIds],
    levelingCompletedStepIds: [...input.levelingCompletedStepIds],
    customCvars: input.customCvars.map((entry) => ({ ...entry })),
  };
}

export function serializeBackupJson(payload: CompanionBackupPayload): string {
  return JSON.stringify(payload, null, 2);
}

function filterValidUniqueIds(raw: unknown, validSet: Set<string>): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of raw) {
    if (typeof item === 'string' && validSet.has(item) && !seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}

const VALID_CVAR_CATEGORIES = new Set<CvarCategory>(['performance', 'combat', 'interface']);

function parseValidCustomCvars(raw: unknown): CvarEntry[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: CvarEntry[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const obj = entry as Record<string, unknown>;
    if (typeof obj.command !== 'string') continue;
    const category =
      typeof obj.category === 'string' &&
      VALID_CVAR_CATEGORIES.has(obj.category as CvarCategory)
        ? (obj.category as CvarCategory)
        : 'interface';
    const created = createCustomCvarEntry({
      id: typeof obj.id === 'string' && obj.id.trim() ? obj.id : undefined,
      category,
      command: obj.command,
      description: typeof obj.description === 'string' ? obj.description : '',
    });
    if (created && !seen.has(created.id)) {
      seen.add(created.id);
      result.push(created);
    }
  }
  return result;
}

export function parseBackupJson(
  rawText: string,
  sets: BackupValidationSets
): ParseBackupResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error: 'ไฟล์ไม่ใช่รูปแบบ JSON ที่ถูกต้อง (Invalid JSON syntax)',
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      error: 'โครงสร้างไฟล์ JSON ไม่ถูกต้อง (ต้องเป็น JSON Object)',
    };
  }

  const obj = parsed as Record<string, unknown>;
  const hasAnySection =
    'prepCheckedIds' in obj ||
    'loreReadEraIds' in obj ||
    'levelingCompletedStepIds' in obj ||
    'customCvars' in obj;

  if (!hasAnySection) {
    return {
      ok: false,
      error:
        'ไม่พบข้อมูลของแอปในไฟล์ JSON (ต้องมีอย่างน้อย prepCheckedIds, loreReadEraIds, levelingCompletedStepIds หรือ customCvars)',
    };
  }

  const prepCheckedIds =
    'prepCheckedIds' in obj
      ? filterValidUniqueIds(obj.prepCheckedIds, sets.validPrepIds)
      : undefined;
  const loreReadEraIds =
    'loreReadEraIds' in obj
      ? filterValidUniqueIds(obj.loreReadEraIds, sets.validEraIds)
      : undefined;
  const levelingCompletedStepIds =
    'levelingCompletedStepIds' in obj
      ? filterValidUniqueIds(obj.levelingCompletedStepIds, sets.validStepIds)
      : undefined;
  const customCvars =
    'customCvars' in obj ? parseValidCustomCvars(obj.customCvars) : undefined;

  return {
    ok: true,
    data: {
      prepCheckedIds,
      loreReadEraIds,
      levelingCompletedStepIds,
      customCvars,
    },
    summary: {
      prepCount: prepCheckedIds?.length ?? 0,
      loreCount: loreReadEraIds?.length ?? 0,
      levelingCount: levelingCompletedStepIds?.length ?? 0,
      customCvarCount: customCvars?.length ?? 0,
    },
  };
}
