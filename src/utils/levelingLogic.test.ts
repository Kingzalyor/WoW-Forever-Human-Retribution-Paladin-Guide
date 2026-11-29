import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FUTURE_BENEFITS_LV1_5,
  LEVELING_RITUAL_RULES,
  LEVELING_STAGES_LV1_5,
} from '../data/levelingData';
import {
  LEVELING_STORAGE_KEY,
  arePrerequisitesMet,
  computeLevelingStats,
  filterLevelingStages,
  getMissingPrerequisiteIds,
  getStepDependencyStatus,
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

test('computeLevelingStats counts all 11 Northshire steps accurately including ready and blocked', () => {
  const empty = computeLevelingStats(LEVELING_STAGES_LV1_5, []);
  assert.equal(empty.total, 11);
  assert.equal(empty.completed, 0);
  assert.equal(empty.remaining, 11);
  // Stage 1 has no prerequisites, so it's ready. The other 10 have prerequisites, so they are blocked.
  assert.equal(empty.ready, 1);
  assert.equal(empty.blocked, 10);
  assert.equal(empty.percentage, 0);

  // If stage 1 is done, stage 2 (requires stage 1) and stage 8 (requires stage 1) become ready!
  const afterStep1 = computeLevelingStats(LEVELING_STAGES_LV1_5, ['stage-1']);
  assert.equal(afterStep1.completed, 1);
  assert.equal(afterStep1.ready, 2); // stage-2 and stage-8
  assert.equal(afterStep1.blocked, 8);

  const partial = computeLevelingStats(LEVELING_STAGES_LV1_5, ['stage-1', 'stage-2', 'stage-3']);
  assert.equal(partial.completed, 3);
  assert.equal(partial.remaining, 8);
  assert.equal(partial.percentage, 27);
});

test('arePrerequisitesMet and getStepDependencyStatus correctly evaluate prerequisites', () => {
  const stage1 = LEVELING_STAGES_LV1_5.find((s) => s.id === 'stage-1')!;
  const stage2 = LEVELING_STAGES_LV1_5.find((s) => s.id === 'stage-2')!;
  const stage4 = LEVELING_STAGES_LV1_5.find((s) => s.id === 'stage-4')!;
  const stage9 = LEVELING_STAGES_LV1_5.find((s) => s.id === 'stage-9')!;

  // Initial state (no steps completed)
  assert.equal(arePrerequisitesMet(stage1, []), true);
  assert.equal(getStepDependencyStatus(stage1, []), 'starting');
  assert.equal(arePrerequisitesMet(stage2, []), false);
  assert.equal(getStepDependencyStatus(stage2, []), 'blocked');
  assert.deepEqual(getMissingPrerequisiteIds(stage2, []), ['stage-1']);

  // Complete step 1 -> step 2 ready
  assert.equal(arePrerequisitesMet(stage2, ['stage-1']), true);
  assert.equal(getStepDependencyStatus(stage2, ['stage-1']), 'ready');
  assert.deepEqual(getMissingPrerequisiteIds(stage2, ['stage-1']), []);

  // Step 4 requires stage-2 AND stage-3
  assert.equal(arePrerequisitesMet(stage4, ['stage-1', 'stage-2']), false);
  assert.deepEqual(getMissingPrerequisiteIds(stage4, ['stage-1', 'stage-2']), ['stage-3']);
  assert.equal(arePrerequisitesMet(stage4, ['stage-1', 'stage-2', 'stage-3']), true);
  assert.equal(getStepDependencyStatus(stage4, ['stage-1', 'stage-2', 'stage-3']), 'ready');

  // Completed status takes priority
  assert.equal(getStepDependencyStatus(stage1, ['stage-1']), 'completed');
  assert.equal(getStepDependencyStatus(stage4, ['stage-1', 'stage-2', 'stage-3', 'stage-4']), 'completed');

  // Nov 2026 Quirk: Step 9 (Milly Osworth) requires Step 8 (Brotherhood of Thieves)
  assert.equal(arePrerequisitesMet(stage9, ['stage-1']), false);
  assert.deepEqual(getMissingPrerequisiteIds(stage9, ['stage-1']), ['stage-8']);
  assert.equal(arePrerequisitesMet(stage9, ['stage-1', 'stage-8']), true);
});

test('filterLevelingStages filters by ready mode', () => {
  // With nothing done, only stage 1 is ready
  const initialReady = filterLevelingStages(LEVELING_STAGES_LV1_5, [], 'ready', '');
  assert.equal(initialReady.length, 1);
  assert.equal(initialReady[0].id, 'stage-1');

  // Once stage 1 is completed, stage 2 and stage 8 are ready
  const readyAfter1 = filterLevelingStages(LEVELING_STAGES_LV1_5, ['stage-1'], 'ready', '');
  assert.equal(readyAfter1.length, 2);
  assert.deepEqual(readyAfter1.map((s) => s.id), ['stage-2', 'stage-8']);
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
        s.dependencyNote ?? '',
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

test('isServerQuirk is explicitly set on stage-8 and stage-9 (Brotherhood & Milly quirk)', () => {
  const stage8 = LEVELING_STAGES_LV1_5.find((s) => s.id === 'stage-8');
  const stage9 = LEVELING_STAGES_LV1_5.find((s) => s.id === 'stage-9');
  const stage1 = LEVELING_STAGES_LV1_5.find((s) => s.id === 'stage-1');

  assert.equal(stage8?.isServerQuirk, true);
  assert.equal(stage9?.isServerQuirk, true);
  assert.equal(stage1?.isServerQuirk, undefined);
});
