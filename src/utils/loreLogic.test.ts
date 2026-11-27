import test from 'node:test';
import assert from 'node:assert/strict';
import { LORE_ERAS } from '../data/loreData';
import {
  LORE_STORAGE_KEY,
  computeLoreStats,
  filterLoreEras,
  loadReadEraIds,
  saveReadEraIds,
  toggleEraRead,
} from './loreLogic';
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

test('computeLoreStats counts 7 eras accurately', () => {
  const empty = computeLoreStats(LORE_ERAS, []);
  assert.equal(empty.total, 7);
  assert.equal(empty.read, 0);
  assert.equal(empty.unread, 7);
  assert.equal(empty.percentage, 0);

  const partial = computeLoreStats(LORE_ERAS, ['era_1', 'era_4', 'era_7']);
  assert.equal(partial.read, 3);
  assert.equal(partial.unread, 4);
  assert.equal(partial.percentage, 43);
});

test('loadReadEraIds and saveReadEraIds persist under wow_forever_lore_read_v1', () => {
  const storage = new MemoryStorage();
  saveReadEraIds(storage, ['era_1', 'era_2']);
  assert.equal(storage.getItem(LORE_STORAGE_KEY), '["era_1","era_2"]');

  const valid = new Set(LORE_ERAS.map((e) => e.id));
  assert.deepEqual(loadReadEraIds(storage, valid), ['era_1', 'era_2']);
  assert.deepEqual(toggleEraRead(['era_1'], 'era_2'), ['era_1', 'era_2']);
  assert.deepEqual(toggleEraRead(['era_1', 'era_2'], 'era_1'), ['era_2']);
});

test('filterLoreEras filters by read/unread status and search query', () => {
  const read = ['era_1', 'era_5'];
  const unread = filterLoreEras(LORE_ERAS, read, 'unread', '');
  assert.equal(unread.length, 5);
  assert.equal(unread.some((e) => e.id === 'era_1'), false);

  const onlyRead = filterLoreEras(LORE_ERAS, read, 'read', '');
  assert.deepEqual(
    onlyRead.map((e) => e.id),
    ['era_1', 'era_5']
  );

  const searchArthas = filterLoreEras(LORE_ERAS, read, 'all', 'Arthas');
  assert.equal(searchArthas.length, 1);
  assert.equal(searchArthas[0].id, 'era_5');

  const searchOnyxia = filterLoreEras(LORE_ERAS, read, 'all', 'Onyxia');
  assert.equal(searchOnyxia.length, 1);
  assert.equal(searchOnyxia[0].id, 'era_6');
});
