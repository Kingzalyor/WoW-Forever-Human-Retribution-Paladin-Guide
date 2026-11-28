import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRENT_PATCH,
  buildLevelingDonutData,
  computeOverallAppStats,
} from './overviewLogic';

test('computeOverallAppStats links progression strictly to Lv 1-5 Guide steps', () => {
  const zero = computeOverallAppStats({
    levelingCompleted: 0,
    levelingTotal: 11,
    readyCount: 1,
  });

  assert.equal(zero.totalItems, 11);
  assert.equal(zero.totalCompleted, 0);
  assert.equal(zero.remainingItems, 11);
  assert.equal(zero.readyCount, 1);
  assert.equal(zero.percentage, 0);

  const partial = computeOverallAppStats({
    levelingCompleted: 3,
    levelingTotal: 11,
    readyCount: 2,
  });

  assert.equal(partial.totalItems, 11);
  assert.equal(partial.totalCompleted, 3);
  assert.equal(partial.remainingItems, 8);
  assert.equal(partial.readyCount, 2);
  assert.equal(partial.percentage, 27);

  const full = computeOverallAppStats({
    levelingCompleted: 11,
    levelingTotal: 11,
    readyCount: 0,
  });

  assert.equal(full.totalCompleted, 11);
  assert.equal(full.remainingItems, 0);
  assert.equal(full.percentage, 100);
});

test('buildLevelingDonutData computes completed vs remaining ratio for Lv 1-5 steps', () => {
  const zero = buildLevelingDonutData(0, 11, 1);
  assert.equal(zero.completed, 0);
  assert.equal(zero.remaining, 11);
  assert.equal(zero.readyCount, 1);
  assert.equal(zero.percentage, 0);
  assert.deepEqual(
    zero.slices.map((s) => ({ key: s.key, value: s.value, pct: s.percentage })),
    [
      { key: 'completed', value: 0, pct: 0 },
      { key: 'remaining', value: 11, pct: 100 },
    ]
  );

  const mid = buildLevelingDonutData(6, 11, 2);
  assert.equal(mid.completed, 6);
  assert.equal(mid.remaining, 5);
  assert.equal(mid.readyCount, 2);
  assert.equal(mid.percentage, 55);
  assert.deepEqual(
    mid.slices.map((s) => ({ key: s.key, value: s.value, pct: s.percentage })),
    [
      { key: 'completed', value: 6, pct: 55 },
      { key: 'remaining', value: 5, pct: 45 },
    ]
  );

  const clamped = buildLevelingDonutData(20, 11, 5);
  assert.equal(clamped.completed, 11);
  assert.equal(clamped.remaining, 0);
  assert.equal(clamped.readyCount, 0);
  assert.equal(clamped.percentage, 100);
});

test('CURRENT_PATCH matches target WoW Forever build 1.60.1.71139', () => {
  assert.equal(CURRENT_PATCH, '1.60.1.71139');
});
