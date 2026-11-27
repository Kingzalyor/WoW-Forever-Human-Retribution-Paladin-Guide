import test from 'node:test';
import assert from 'node:assert/strict';
import { ESSENTIAL_CVARS } from '../data/cvarsData';
import {
  CUSTOM_CVARS_STORAGE_KEY,
  createCustomCvarEntry,
  filterCvars,
  formatCommandsForCopy,
  loadCustomCvars,
  normalizeCvarCommand,
  saveCustomCvars,
} from './cvarsLogic';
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

test('normalizeCvarCommand prepends /console when slash is omitted', () => {
  assert.equal(normalizeCvarCommand('SpellQueueWindow 250'), '/console SpellQueueWindow 250');
  assert.equal(normalizeCvarCommand('/console maxFPS 120'), '/console maxFPS 120');
  assert.equal(normalizeCvarCommand('   '), '');
});

test('createCustomCvarEntry extracts name and value accurately', () => {
  const entry = createCustomCvarEntry({
    id: 'custom-1',
    category: 'performance',
    command: 'particleDensity 80',
    description: 'Reduce spell particle load',
  });
  assert.ok(entry);
  assert.equal(entry.cvarName, 'particleDensity');
  assert.equal(entry.recommendedValue, '80');
  assert.equal(entry.command, '/console particleDensity 80');
  assert.equal(entry.isCustom, true);
});

test('filterCvars filters by category and search query', () => {
  const perf = filterCvars(ESSENTIAL_CVARS, 'performance', '');
  assert.ok(perf.length >= 4);
  assert.ok(perf.every((e) => e.category === 'performance'));

  const spellQueue = filterCvars(ESSENTIAL_CVARS, 'all', 'SpellQueueWindow');
  assert.equal(spellQueue.length, 1);
  assert.equal(spellQueue[0].id, 'cvar-spellqueue');
});

test('loadCustomCvars and saveCustomCvars persist under wow_forever_custom_cvars_v1', () => {
  const storage = new MemoryStorage();
  const custom = createCustomCvarEntry({
    id: 'custom-test',
    category: 'combat',
    command: '/console autoDismountFlying 1',
    description: 'Auto dismount',
  });
  assert.ok(custom);

  saveCustomCvars(storage, [custom]);
  assert.ok(storage.getItem(CUSTOM_CVARS_STORAGE_KEY)?.includes('autoDismountFlying'));

  const loaded = loadCustomCvars(storage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].cvarName, 'autoDismountFlying');
});

test('formatCommandsForCopy joins commands cleanly with newlines', () => {
  const bundle = formatCommandsForCopy(ESSENTIAL_CVARS.slice(0, 2));
  assert.equal(
    bundle,
    '/console SpellQueueWindow 250\n/console gxMaximize 1'
  );
});
