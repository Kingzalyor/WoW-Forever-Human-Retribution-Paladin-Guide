import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FUTURE_BENEFITS_LV1_5,
  LEVELING_RITUAL_RULES,
  LEVELING_STAGES_LV1_5,
} from '../data/levelingData';
import {
  LEVELING_STORAGE_KEY,
  computeLevelingStats,
  filterLevelingStages,
  loadCompletedStepIds,
  saveCompletedStepIds,
  toggleStepCompleted,
} from './levelingLogic';
import type { StorageLike } from './prepLogic';

class MemoryStorage implements StorageLike {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

test('computeLevelingStats counts all 11 Northshire steps accurately', () => {
  const empty = computeLevelingStats(LEVELING_STAGES_LV1_5, []);
  assert.equal(empty.total, 11);
  assert.equal(empty.completed, 0);
  assert.equal(empty.remaining, 11);
  assert.equal(empty.percentage, 0);

  const partial = computeLevelingStats(LEVELING_STAGES_LV1_5, ['stage-1', 'stage-2', 'stage-3']);
  assert.equal(partial.completed, 3);
  assert.equal(partial.remaining, 8);
  assert.equal(partial.percentage, 27);
});

test('loadCompletedStepIds and saveCompletedStepIds persist under wow_forever_lv1_5_guide_v1', () => {
  const storage = new MemoryStorage();
  const validIds = new Set(LEVELING_STAGES_LV1_5.map((s) => s.id));

  const next = toggleStepCompleted([], 'stage-2');
  saveCompletedStepIds(storage, next);
  assert.equal(storage.getItem(LEVELING_STORAGE_KEY), '["stage-2"]');
  assert.deepEqual(loadCompletedStepIds(storage, validIds), ['stage-2']);

  storage.setItem(LEVELING_STORAGE_KEY, '["stage-2","invalid","stage-2"]');
  assert.deepEqual(loadCompletedStepIds(storage, validIds), ['stage-2']);
});

test('filterLevelingStages filters by completion status and Wolf/Paxton/Narf search', () => {
  const completed = ['stage-1', 'stage-4'];
  assert.equal(filterLevelingStages(LEVELING_STAGES_LV1_5, completed, 'completed', '').length, 2);
  assert.equal(filterLevelingStages(LEVELING_STAGES_LV1_5, completed, 'remaining', '').length, 9);

  const wolfMatches = filterLevelingStages(LEVELING_STAGES_LV1_5, completed, 'all', 'Wolf');
  assert.ok(wolfMatches.some((s) => s.id === 'stage-2'));

  const eaganMatches = filterLevelingStages(LEVELING_STAGES_LV1_5, completed, 'all', 'Wolves Across the Border');
  assert.equal(eaganMatches.length, 1);
  assert.equal(eaganMatches[0].id, 'stage-2');

  const narfMatches = filterLevelingStages(LEVELING_STAGES_LV1_5, completed, 'all', 'Shinyfinder Narf');
  assert.equal(narfMatches.length, 1);
  assert.equal(narfMatches[0].id, 'stage-6');
});

test('Lv 1-5 guide includes Forever 2026 research and strictly avoids Lv 6+ spoilers', () => {
  const allText = [
    ...LEVELING_RITUAL_RULES.map((r) => `${r.title} ${r.trigger} ${r.detail}`),
    ...LEVELING_STAGES_LV1_5.map((s) =>
      [
        s.tierLabel,
        s.badgeTag,
        s.title,
        s.objectiveSummary,
        ...s.questOrder,
        s.spokenPlacesTrigger,
        s.chronicleJournalTrigger,
        s.missablesWarning,
        s.gamepadAndCombatTip,
        s.futureBenefitTip,
      ].join(' ')
    ),
    ...FUTURE_BENEFITS_LV1_5.map((f) => `${f.title} ${f.detail}`),
  ].join('\n');

  const postLv5Spoilers = [
    'Benediction',
    'Sanctified Judgement',
    'Hall of Thanes',
    'Ruins of Lordaeron',
    'Deadmines',
    'Holy Strike',
    'Lay on Hands',
    'Redemption',
    'Hammer of Justice',
    'Divine Protection',
    'Blessing of Wisdom',
    'Blessing of Protection',
    'Righteous Fury',
    'Onyxia',
  ];

  for (const term of postLv5Spoilers) {
    assert.equal(
      allText.includes(term),
      false,
      `Lv 1-5 guide must not spoil post-Lv5 term: ${term}`
    );
  }

  assert.ok(allText.includes('Spoken Places'));
  assert.ok(allText.includes('Chronicle Journal'));
  assert.ok(allText.includes('Wolf'));
  assert.ok(allText.includes('Nibbled-On Book'));
  assert.ok(allText.includes('Brother Paxton'));
  assert.ok(allText.includes('Mining for Dummies'));
  assert.ok(allText.includes('Shinyfinder Narf'));
  assert.ok(allText.includes('Gug Fatcandle'));
  assert.ok(allText.includes('Tordrin Sternblade'));
  assert.ok(allText.includes('The Adventurer'));
  assert.ok(allText.includes('Croaky'));
});
