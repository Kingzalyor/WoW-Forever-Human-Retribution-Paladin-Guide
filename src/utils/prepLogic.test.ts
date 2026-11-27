import test from 'node:test';
import assert from 'node:assert/strict';
import { PREP_DATA } from '../data/prepData';
import {
  STORAGE_KEY,
  buildPhaseRadarData,
  computeProgressStats,
  filterPhases,
  loadCheckedIds,
  parseRichTokens,
  saveCheckedIds,
  toggleItemChecked,
  type StorageLike,
} from './prepLogic';

class MemoryStorage implements StorageLike {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

test('computeProgressStats counts all 23 prep items accurately', () => {
  const emptyStats = computeProgressStats(PREP_DATA.phases, []);
  assert.equal(emptyStats.total, 23);
  assert.equal(emptyStats.completed, 0);
  assert.equal(emptyStats.remaining, 23);
  assert.equal(emptyStats.percentage, 0);

  const partialStats = computeProgressStats(PREP_DATA.phases, ['A1', 'A2', 'B2', 'C5', 'D1']);
  assert.equal(partialStats.completed, 5);
  assert.equal(partialStats.remaining, 18);
  assert.equal(partialStats.percentage, 22);
  assert.equal(partialStats.byPhase.phase_a.completed, 2);
  assert.equal(partialStats.byPhase.phase_a.total, 7);
  assert.equal(partialStats.byPhase.phase_b.completed, 1);
});

test('buildPhaseRadarData returns 4 phase entries with accurate percentages', () => {
  const stats = computeProgressStats(PREP_DATA.phases, ['A1', 'B1', 'B2', 'B3', 'B4', 'B5', 'D1', 'D2']);
  const radar = buildPhaseRadarData(PREP_DATA.phases, stats);
  assert.equal(radar.length, 4);
  assert.deepEqual(
    radar.map((d) => ({ phase: d.phase, percentage: d.percentage, completed: d.completed, total: d.total })),
    [
      { phase: 'Phase A', percentage: 14, completed: 1, total: 7 },
      { phase: 'Phase B', percentage: 100, completed: 5, total: 5 },
      { phase: 'Phase C', percentage: 0, completed: 0, total: 7 },
      { phase: 'Phase D', percentage: 50, completed: 2, total: 4 },
    ]
  );
});

test('toggleItemChecked adds and removes IDs without mutation', () => {
  const initial = ['A1'];
  const added = toggleItemChecked(initial, 'B1');
  assert.deepEqual(initial, ['A1']);
  assert.deepEqual(added, ['A1', 'B1']);

  const removed = toggleItemChecked(added, 'A1');
  assert.deepEqual(removed, ['B1']);
});

test('loadCheckedIds and saveCheckedIds persist under wow_forever_paladin_prep_v1', () => {
  const storage = new MemoryStorage();
  saveCheckedIds(storage, ['A1', 'C5']);
  assert.equal(storage.getItem(STORAGE_KEY), '["A1","C5"]');

  const validIds = new Set(PREP_DATA.phases.flatMap((p) => p.items.map((i) => i.id)));
  assert.deepEqual(loadCheckedIds(storage, validIds), ['A1', 'C5']);

  // Ignores unknown IDs and corrupt JSON gracefully
  storage.setItem(STORAGE_KEY, '["A1","UNKNOWN_ID","A1"]');
  assert.deepEqual(loadCheckedIds(storage, validIds), ['A1']);

  storage.setItem(STORAGE_KEY, '{bad-json');
  assert.deepEqual(loadCheckedIds(storage, validIds), []);
});

test('filterPhases supports Remaining, Completed, and search queries', () => {
  const checked = ['A1', 'B2'];

  const remaining = filterPhases(PREP_DATA.phases, checked, 'remaining', '');
  const remainingIds = remaining.flatMap((p) => p.items.map((i) => i.id));
  assert.equal(remainingIds.includes('A1'), false);
  assert.equal(remainingIds.includes('B2'), false);
  assert.equal(remainingIds.length, 21);

  const completed = filterPhases(PREP_DATA.phases, checked, 'completed', '');
  const completedIds = completed.flatMap((p) => p.items.map((i) => i.id));
  assert.deepEqual(completedIds, ['A1', 'B2']);

  const searchNibbled = filterPhases(PREP_DATA.phases, checked, 'all', 'Nibbled-On Book');
  assert.equal(searchNibbled.length, 1);
  assert.equal(searchNibbled[0].items[0].id, 'C5');

  const searchCmd = filterPhases(PREP_DATA.phases, checked, 'all', 'SpellQueueWindow');
  assert.equal(searchCmd.length, 1);
  assert.equal(searchCmd[0].items[0].id, 'B2');
});

test('parseRichTokens extracts coordinates, critical warnings, commands, and terms', () => {
  const sample =
    "คุยกับ Deputy Willem (48.2, 42.9) และเก็บ Nibbled-On Book แล้วรัน /startattack";
  const tokens = parseRichTokens(sample);

  assert.ok(tokens.some((t) => t.kind === 'term' && t.value === 'Deputy Willem'));
  assert.ok(tokens.some((t) => t.kind === 'coord' && t.value === '(48.2, 42.9)'));
  assert.ok(tokens.some((t) => t.kind === 'warning' && t.value === 'Nibbled-On Book'));
  assert.ok(tokens.some((t) => t.kind === 'code' && t.value === '/startattack'));
  assert.equal(tokens.map((t) => t.value).join(''), sample);
});
