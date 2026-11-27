import type { PrepItem, PrepPhase } from '../data/prepData';

export const STORAGE_KEY = 'wow_forever_paladin_prep_v1';

export type FilterMode = 'all' | 'remaining' | 'completed';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export interface ProgressStats {
  total: number;
  completed: number;
  remaining: number;
  percentage: number;
  byPhase: Record<string, { total: number; completed: number; percentage: number }>;
}

export type RichTokenKind = 'text' | 'coord' | 'warning' | 'code' | 'term';

export interface RichToken {
  kind: RichTokenKind;
  value: string;
}

/**
 * Loads checked item IDs safely from localStorage under wow_forever_paladin_prep_v1.
 */
export function loadCheckedIds(storage: StorageLike | null | undefined, validIds?: Set<string>): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(STORAGE_KEY);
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

export function saveCheckedIds(storage: StorageLike | null | undefined, checkedIds: string[]): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function toggleItemChecked(checkedIds: string[], itemId: string): string[] {
  if (checkedIds.includes(itemId)) {
    return checkedIds.filter((id) => id !== itemId);
  }
  return [...checkedIds, itemId];
}

export function computeProgressStats(phases: PrepPhase[], checkedIds: string[]): ProgressStats {
  const checkedSet = new Set(checkedIds);
  let total = 0;
  let completed = 0;
  const byPhase: Record<string, { total: number; completed: number; percentage: number }> = {};

  for (const phase of phases) {
    const pTotal = phase.items.length;
    let pCompleted = 0;
    for (const item of phase.items) {
      if (checkedSet.has(item.id)) {
        pCompleted += 1;
      }
    }
    total += pTotal;
    completed += pCompleted;
    byPhase[phase.phase_id] = {
      total: pTotal,
      completed: pCompleted,
      percentage: pTotal === 0 ? 0 : Math.round((pCompleted / pTotal) * 100),
    };
  }

  return {
    total,
    completed,
    remaining: total - completed,
    percentage: total === 0 ? 0 : Math.round((completed / total) * 100),
    byPhase,
  };
}

export interface PhaseRadarDatum {
  phase: string;
  label: string;
  percentage: number;
  completed: number;
  total: number;
}

const PHASE_SHORT_LABELS: Record<string, { phase: string; label: string }> = {
  phase_a: { phase: 'Phase A', label: 'Char & Bank' },
  phase_b: { phase: 'Phase B', label: 'Lv 1 Setup' },
  phase_c: { phase: 'Phase C', label: 'Northshire' },
  phase_d: { phase: 'Phase D', label: 'Lv 6–15' },
};

export function buildPhaseRadarData(
  phases: PrepPhase[],
  stats: ProgressStats
): PhaseRadarDatum[] {
  return phases.map((p, index) => {
    const meta = PHASE_SHORT_LABELS[p.phase_id] ?? {
      phase: `Phase ${index + 1}`,
      label: p.phase_id,
    };
    const pStats = stats.byPhase[p.phase_id] ?? {
      total: p.items.length,
      completed: 0,
      percentage: 0,
    };
    return {
      phase: meta.phase,
      label: meta.label,
      percentage: pStats.percentage,
      completed: pStats.completed,
      total: pStats.total,
    };
  });
}

export function itemMatchesSearch(item: PrepItem, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  return (
    item.id.toLowerCase().includes(normalized) ||
    item.tag.toLowerCase().includes(normalized) ||
    item.title.toLowerCase().includes(normalized) ||
    item.description.toLowerCase().includes(normalized) ||
    item.commands.some((cmd) => cmd.toLowerCase().includes(normalized))
  );
}

export function filterPhases(
  phases: PrepPhase[],
  checkedIds: string[],
  filterMode: FilterMode,
  searchQuery: string
): PrepPhase[] {
  const checkedSet = new Set(checkedIds);
  const trimmed = searchQuery.trim();

  return phases
    .map((phase) => {
      const items = phase.items.filter((item) => {
        const isDone = checkedSet.has(item.id);
        if (filterMode === 'remaining' && isDone) return false;
        if (filterMode === 'completed' && !isDone) return false;
        if (trimmed && !itemMatchesSearch(item, trimmed)) return false;
        return true;
      });
      return {
        ...phase,
        items,
      };
    })
    .filter((phase) => phase.items.length > 0);
}

const CRITICAL_TERMS = [
  'Nibbled-On Book',
  "Croaky's Head",
  'Croaky',
  'Shinyfinder Narf',
  'The Big Picture',
  'First Name Uniqueness Rule',
  'First Name',
  'This Item Begins a Quest',
  '6-slot Book Bag',
];

const KEY_GAME_TERMS = [
  'GameSir Nova 2 Lite',
  'Blizzard Native Gamepad UI',
  'Stormwind City Trade District',
  'Knights of the Silver Hand',
  'Church of the Holy Light',
  'Uther the Lightbringer',
  'Alliance of Lordaeron',
  'Clerics of Northshire',
  'Northshire Abbey Library Wing',
  'Bounty on Garrick Padfoot',
  'Wolves Across the Border',
  "Shhh! We're Hunting Kobolds",
  'Brotherhood of Thieves',
  'Investigate Echo Ridge',
  'Skirmish at Echo Ridge',
  'Friend of the Library',
  'Follow That Kobold!',
  'Rest and Relaxation',
  'The Great Dark Beyond',
  'Battle of Mount Hyjal',
  'Guardian of Tirisfal',
  'The Great Sundering',
  'War of the Ancients',
  'War of the Three Hammers',
  'Soft Target Enemy & Interact',
  'Movement Face Angle Combat',
  'Back Pedal Stick Threshold',
  'ActionButtonUseKeyDown 1',
  'Sanctified Judgement',
  'Seal of Righteousness',
  'Seal of the Crusader',
  'Blessing of Protection',
  'Press and Hold Casting',
  '2.4GHz Wireless Dongle',
  'Northshire Abbey Courtyard',
  'Northshire Abbey Hall',
  'Northshire Vineyards',
  'Kobold Camp Cleanup',
  'Report to Goldshire',
  'Red Burlap Bandana',
  'Mining for Dummies',
  'Mining Consultant',
  'Rascally Rodents',
  'Kingdom of Stormwind',
  'Alexandros Mograine',
  'Sylvanas Windrunner',
  'Defias Brotherhood',
  'Plague of Undeath',
  'Malfurion Stormrage',
  'Tyrande Whisperwind',
  'Lady Katrana Prestor',
  'Highlord Bolvar Fordragon',
  'Bolvar Fordragon',
  'Stonemasons Guild',
  'Blackrock Mountain',
  'Redridge Mountains',
  'Eastern Kingdoms',
  'Northshire Valley',
  'Northshire Abbey',
  'Echo Ridge Mine',
  'Ruins of Lordaeron',
  'Chronicle Journal',
  'ForeverChronicle',
  'ForeverQuestTint',
  'Janos Hammerknuckle',
  'Tordrin Sternblade',
  'Kobold Tracking Kit',
  'Wine-stained Cloak',
  'Tough Wolf Meat',
  'Stringy Wolf Meat',
  'Black Empire',
  'Well of Eternity',
  'Elemental Plane',
  'Dragon Aspects',
  'Curse of Flesh',
  'Twisting Nether',
  'Burning Legion',
  'Frozen Throne',
  'Dark Portal',
  'Spoken Places',
  'Milly\'s Harvest',
  'A Threat Within',
  'Garrick\'s Head',
  'Arthas Menethil',
  'Terenas Menethil II',
  'Alonsus Faol',
  'Anduin Lothar',
  'Varian Wrynn',
  'Anduin Wrynn',
  'Llane Wrynn',
  'Edwin VanCleef',
  'Tirion Fordring',
  'Jaina Proudmoore',
  'Queen Azshara',
  'Magni Bronzebeard',
  'Scarlet Crusade',
  'The Forsaken',
  'The Adventurer',
  'Camping 101',
  'Militia Warhammer',
  'Consecrated Letter',
  'Auctioneer Jaxon',
  'Olivia Burnside',
  'Betty Quin',
  'Deputy Willem',
  'Marshal McBride',
  'Brother Sammuel',
  'Brother Wilhelm',
  'Brother Paxton',
  'Brother Danil',
  'Brother Neals',
  'Godric Rothgar',
  'Dermot Johns',
  'Kelsey Fargo',
  'Gug Fatcandle',
  'Eagan Peltskinner',
  'Milly Osworth',
  'Garrick Padfoot',
  'Falkhaan Isenstrider',
  'Arnold Leland',
  'Stephen Ryback',
  'Battered Chests',
  'Battered Chest',
  'Stolen Books',
  'Library Books',
  'Latched Belt',
  'Outfitter Belt',
  'AllTheThings',
  'RareScanner',
  'Tomas',
  'Daniel',
  'Enhanced Preset',
  'SoftTargetEnemy',
  'SoftTargetInteract',
  'GamePadTurnWithCamera',
  'GamePadFaceMovementMaxAngleCombat',
  'Grape Manifest',
  'Book Inventory',
  'Book Return',
  'Kobold Laborers',
  'Kobold Laborer',
  'Kobold Vermin',
  'Kobold Workers',
  'Kobold Worker',
  'Timber Wolves',
  'Timber Wolf',
  'Young Wolf',
  'Defias Thugs',
  'Defias Thug',
  'Trade District',
  'Valley of Heroes',
  'Deeprun Tram',
  'Hall of Thanes',
  'Blessing of Wisdom',
  'Blessing of Might',
  'Divine Protection',
  'Hammer of Justice',
  'Righteous Fury',
  'Tome of Divinity',
  'Seal of Fury',
  'Devotion Aura',
  'Lay on Hands',
  'Holy Strike',
  'Holy Light',
  'Redemption',
  'Benediction 5/5',
  'FiveSecondRule',
  'DialogueUI',
  'Audio Ducking',
  'Combine Bags',
  'SpellQueueWindow',
  'Enable Gamepad UI',
  'Edit Mode',
  'Modern Preset',
  'Compact Mode',
  'Basic Campfire',
  'The Human Spirit',
  'Will to Survive',
  'Cooking & Fishing',
  'Legacy Points',
  'Legacy System',
  'Elwynn Forest',
  'Mount Hyjal',
  'World-Soul',
  'Titan-forged',
  'Keeper Tyr',
  'Silver Hand',
  'Holy Light',
  'Ashbringer',
  'Frostmourne',
  'Lich King',
  'Void Lords',
  'Old Gods',
  'Blackrock',
  'Deadmines',
  'Stratholme',
  'Gnomeregan',
  'Tinker Town',
  'Quel\'Thalas',
  'Aman\'Thul',
  'Alexstrasza',
  'Deathwing',
  'Neltharion',
  'Nozdormu',
  'Yogg-Saron',
  'C\'Thun',
  'Y\'Shaarj',
  'N\'Zoth',
  'Sargeras',
  'Kil\'jaeden',
  'Archimonde',
  'Mannoroth',
  'Mal\'Ganis',
  'Kel\'Thuzad',
  'Medivh',
  'Gul\'dan',
  'Ner\'zhul',
  'Turalyon',
  'Khadgar',
  'Thoradin',
  'Aegwynn',
  'Bronzebeard',
  'Dark Iron',
  'Highborne',
  'High Elves',
  'Night Elves',
  'Lordaeron',
  'Stormwind',
  'Ironforge',
  'Dalaran',
  'Kirin Tor',
  'Stromgarde',
  'Theramore',
  'Westfall',
  'Duskwood',
  'Northrend',
  'Azeroth',
  'Draenor',
  'Kalimdor',
  'Undercity',
  'Orgrimmar',
  'Darnassus',
  'Thunder Bluff',
  'Icecrown',
  'Maelstrom',
  'Nordrassil',
  'Pantheon',
  'Ragnaros',
  'Mardum',
  'Arathor',
  'Onyxia',
  'Thrall',
  'Vrykul',
  'Questie',
  'BugSack',
  'Spoken',
  'Ruthless',
  'Lodestone',
  'Judgement',
  'Rest Area',
  'XInput',
  'Hair Trigger',
  'Wolf',
  'Kobold',
  'Defias',
];

function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const TOKEN_PATTERN = new RegExp(
  [
    // 1. Coordinates like (48.2, 42.9) or bare 48.2, 42.9
    String.raw`\(\d{1,2}\.\d,\s*\d{1,2}\.\d\)|\b\d{1,2}\.\d,\s*\d{1,2}\.\d\b`,
    // 2. Slash commands or macros like /startattack, /console ...
    String.raw`\/(?:console|startattack)(?:\s+[A-Za-z0-9_.]+){0,2}`,
    // 3. Critical warnings
    ...CRITICAL_TERMS.map(escapeRegex),
    // 4. Key WoW spells, NPCs, zones, addons, settings
    ...KEY_GAME_TERMS.map(escapeRegex),
  ].join('|'),
  'g'
);

const CRITICAL_SET = new Set(CRITICAL_TERMS);

/**
 * Splits a description or alert string into typed tokens so coordinates,
 * critical warnings, slash commands, and English WoW terms render cleanly.
 */
export function parseRichTokens(text: string): RichToken[] {
  if (!text) return [];
  const tokens: RichToken[] = [];
  let lastIndex = 0;

  TOKEN_PATTERN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TOKEN_PATTERN.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'text', value: text.slice(lastIndex, match.index) });
    }
    const matched = match[0];
    if (/^\(?\d{1,2}\.\d,\s*\d{1,2}\.\d\)?$/.test(matched)) {
      tokens.push({ kind: 'coord', value: matched });
    } else if (matched.startsWith('/')) {
      tokens.push({ kind: 'code', value: matched });
    } else if (CRITICAL_SET.has(matched)) {
      tokens.push({ kind: 'warning', value: matched });
    } else {
      tokens.push({ kind: 'term', value: matched });
    }
    lastIndex = match.index + matched.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ kind: 'text', value: text.slice(lastIndex) });
  }
  return tokens;
}
