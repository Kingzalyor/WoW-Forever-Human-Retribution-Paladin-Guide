import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRENT_PATCH,
  buildPrepDonutData,
  computeOverallAppStats,
  estimateTimeToAdventure,
} from './overviewLogic';

test('computeOverallAppStats aggregates progress across Prep, Lore, and Lv 1-5 Guide', () => {
  const zero = computeOverallAppStats({
    prepCompleted: 0,
    prepTotal: 23,
    loreRead: 0,
    loreTotal: 7,
    levelingCompleted: 0,
    levelingTotal: 11,
  });

  assert.equal(zero.totalItems, 41);
  assert.equal(zero.totalCompleted, 0);
  assert.equal(zero.remainingItems, 41);
  assert.equal(zero.percentage, 0);

  const partial = computeOverallAppStats({
    prepCompleted: 10,
    prepTotal: 23,
    loreRead: 4,
    loreTotal: 7,
    levelingCompleted: 3,
    levelingTotal: 11,
  });

  assert.equal(partial.totalItems, 41);
  assert.equal(partial.totalCompleted, 17);
  assert.equal(partial.remainingItems, 24);
  assert.equal(partial.percentage, 41);
  assert.deepEqual(
    partial.modules.map((m) => ({ id: m.id, pct: m.percentage })),
    [
      { id: 'prep', pct: 43 },
      { id: 'lore', pct: 57 },
      { id: 'lv1to5', pct: 27 },
    ]
  );
});

test('estimateTimeToAdventure calculates remaining minutes from prep checklist ratio', () => {
  const start = estimateTimeToAdventure(0, 23);
  assert.equal(start.estimatedMinutes, 30);
  assert.equal(start.displayDuration, '30 min');
  assert.equal(start.remainingItems, 23);
  assert.equal(start.isReadyToLaunch, false);

  const fiveDone = estimateTimeToAdventure(5, 23);
  assert.equal(fiveDone.estimatedMinutes, 23);
  assert.equal(fiveDone.displayDuration, '23 min');
  assert.equal(fiveDone.completedRatioPercent, 22);

  const almostDone = estimateTimeToAdventure(22, 23);
  assert.equal(almostDone.estimatedMinutes, 1);
  assert.equal(almostDone.displayDuration, '1 min');

  const done = estimateTimeToAdventure(23, 23);
  assert.equal(done.estimatedMinutes, 0);
  assert.equal(done.displayDuration, 'Ready Now');
  assert.equal(done.isReadyToLaunch, true);
});

test('buildPrepDonutData computes completed vs remaining ratio across all phases', () => {
  const zero = buildPrepDonutData(0, 23);
  assert.equal(zero.completed, 0);
  assert.equal(zero.remaining, 23);
  assert.equal(zero.percentage, 0);
  assert.deepEqual(
    zero.slices.map((s) => ({ key: s.key, value: s.value, pct: s.percentage })),
    [
      { key: 'completed', value: 0, pct: 0 },
      { key: 'remaining', value: 23, pct: 100 },
    ]
  );

  const mid = buildPrepDonutData(12, 23);
  assert.equal(mid.completed, 12);
  assert.equal(mid.remaining, 11);
  assert.equal(mid.percentage, 52);
  assert.deepEqual(
    mid.slices.map((s) => ({ key: s.key, value: s.value, pct: s.percentage })),
    [
      { key: 'completed', value: 12, pct: 52 },
      { key: 'remaining', value: 11, pct: 48 },
    ]
  );

  const full = buildPrepDonutData(30, 23);
  assert.equal(full.completed, 23);
  assert.equal(full.remaining, 0);
  assert.equal(full.percentage, 100);
});

test('CURRENT_PATCH matches target WoW Forever build 1.60.1.71139', () => {
  assert.equal(CURRENT_PATCH, '1.60.1.71139');
});
