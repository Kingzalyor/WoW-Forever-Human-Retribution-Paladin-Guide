import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELING_STAGES_LV1_5 } from '../data/levelingData';
import { LORE_ERAS } from '../data/loreData';
import { PREP_DATA } from '../data/prepData';
import { createCustomCvarEntry } from './cvarsLogic';
import {
  BACKUP_APP_ID,
  buildBackupPayload,
  parseBackupJson,
  serializeBackupJson,
} from './backupLogic';

const validationSets = {
  validPrepIds: new Set(PREP_DATA.phases.flatMap((p) => p.items.map((i) => i.id))),
  validEraIds: new Set(LORE_ERAS.map((e) => e.id)),
  validStepIds: new Set(LEVELING_STAGES_LV1_5.map((s) => s.id)),
};

test('buildBackupPayload and parseBackupJson round-trip all app state and custom CVars', () => {
  const custom = createCustomCvarEntry({
    id: 'custom-1',
    category: 'performance',
    command: 'gxVSync 0',
    description: 'Disable VSync',
  });
  assert.ok(custom);

  const payload = buildBackupPayload({
    prepCheckedIds: ['A1', 'B2'],
    loreReadEraIds: ['era_1'],
    levelingCompletedStepIds: ['stage-1', 'stage-2'],
    customCvars: [custom],
    exportedAt: '2026-11-27T10:00:00.000Z',
  });

  assert.equal(payload.app, BACKUP_APP_ID);
  const json = serializeBackupJson(payload);
  const parsed = parseBackupJson(json, validationSets);

  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.deepEqual(parsed.data.prepCheckedIds, ['A1', 'B2']);
    assert.deepEqual(parsed.data.loreReadEraIds, ['era_1']);
    assert.deepEqual(parsed.data.levelingCompletedStepIds, ['stage-1', 'stage-2']);
    assert.equal(parsed.data.customCvars?.length, 1);
    assert.equal(parsed.data.customCvars?.[0].command, '/console gxVSync 0');
  }
});

test('parseBackupJson rejects malformed JSON and unrelated objects', () => {
  const badSyntax = parseBackupJson('{invalid', validationSets);
  assert.equal(badSyntax.ok, false);

  const unrelated = parseBackupJson('{"foo":"bar"}', validationSets);
  assert.equal(unrelated.ok, false);
});

test('parseBackupJson filters out unknown IDs safely', () => {
  const partial = parseBackupJson(
    JSON.stringify({
      prepCheckedIds: ['A1', 'FAKE_ID', 'A1'],
      customCvars: [{ id: 'c1', category: 'combat', command: 'autoLootDefault 1' }],
    }),
    validationSets
  );

  assert.equal(partial.ok, true);
  if (partial.ok) {
    assert.deepEqual(partial.data.prepCheckedIds, ['A1']);
    assert.equal(partial.data.loreReadEraIds, undefined);
    assert.equal(partial.data.customCvars?.length, 1);
  }
});
