import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELING_STAGES_LV1_5 } from '../data/levelingData';
import { createCustomCvarEntry } from './cvarsLogic';
import {
  BACKUP_APP_ID,
  buildBackupPayload,
  parseBackupJson,
  serializeBackupJson,
} from './backupLogic';

const validationSets = {
  validStepIds: new Set(LEVELING_STAGES_LV1_5.map((s) => s.id)),
};

test('buildBackupPayload and parseBackupJson round-trip Lv 1-5 progression and custom CVars', () => {
  const custom = createCustomCvarEntry({
    id: 'custom-1',
    category: 'performance',
    command: 'gxVSync 0',
    description: 'Disable VSync',
  });
  assert.ok(custom);

  const payload = buildBackupPayload({
    levelingCompletedStepIds: ['stage-1', 'stage-2'],
    customCvars: [custom],
    exportedAt: '2026-11-27T10:00:00.000Z',
  });

  assert.equal(payload.app, BACKUP_APP_ID);
  const json = serializeBackupJson(payload);
  const parsed = parseBackupJson(json, validationSets);

  assert.equal(parsed.ok, true);
  if (parsed.ok) {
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

test('parseBackupJson filters out unknown step IDs safely', () => {
  const partial = parseBackupJson(
    JSON.stringify({
      levelingCompletedStepIds: ['stage-1', 'FAKE_ID', 'stage-1'],
      customCvars: [{ id: 'c1', category: 'combat', command: 'autoLootDefault 1' }],
    }),
    validationSets
  );

  assert.equal(partial.ok, true);
  if (partial.ok) {
    assert.deepEqual(partial.data.levelingCompletedStepIds, ['stage-1']);
    assert.equal(partial.data.customCvars?.length, 1);
  }
});
