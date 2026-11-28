import test from 'node:test';
import assert from 'node:assert/strict';
import { PREP_DATA } from '../data/prepData';
import { filterPhases, parseRichTokens } from './prepLogic';

test('filterPhases filters setup guide topics by search query', () => {
  const allPhases = filterPhases(PREP_DATA.phases, '');
  assert.equal(allPhases.length, 4);
  const totalItems = allPhases.reduce((acc, p) => acc + p.items.length, 0);
  assert.equal(totalItems, 23);

  const searchNibbled = filterPhases(PREP_DATA.phases, 'Nibbled-On Book');
  assert.equal(searchNibbled.length, 1);
  assert.equal(searchNibbled[0].items[0].id, 'C5');

  const searchCmd = filterPhases(PREP_DATA.phases, 'SpellQueueWindow');
  assert.equal(searchCmd.length, 1);
  assert.equal(searchCmd[0].items[0].id, 'B2');

  const noMatch = filterPhases(PREP_DATA.phases, 'ZZZ_NONEXISTENT_QUERY_999');
  assert.equal(noMatch.length, 0);
});

test('parseRichTokens extracts coordinates, critical warnings, commands, and terms', () => {
  const sample =
    'คุยกับ Deputy Willem (48.2, 42.9) และเก็บ Nibbled-On Book แล้วรัน /startattack';
  const tokens = parseRichTokens(sample);

  assert.ok(tokens.some((t) => t.kind === 'term' && t.value === 'Deputy Willem'));
  assert.ok(tokens.some((t) => t.kind === 'coord' && t.value === '(48.2, 42.9)'));
  assert.ok(tokens.some((t) => t.kind === 'warning' && t.value === 'Nibbled-On Book'));
  assert.ok(tokens.some((t) => t.kind === 'code' && t.value === '/startattack'));
  assert.equal(tokens.map((t) => t.value).join(''), sample);
});

test('prep items have optional tip property populated with WoW Forever 2026 advice', () => {
  const allItems = PREP_DATA.phases.flatMap((p) => p.items);
  const itemsWithTips = allItems.filter((item) => typeof item.tip === 'string' && item.tip.length > 0);
  assert.ok(itemsWithTips.length >= 10, 'Multiple prep items should have tip populated');

  const hasJudgementTip = allItems.some((item) => item.tip?.includes('Use Judgement during the pull'));
  assert.equal(hasJudgementTip, true, 'Should include tip about Judgement during pull');

  const hasRespawnTip = allItems.some((item) => item.tip?.includes('Be mindful of respawn timers at Northshire'));
  assert.equal(hasRespawnTip, true, 'Should include tip about respawn timers at Northshire');
});
