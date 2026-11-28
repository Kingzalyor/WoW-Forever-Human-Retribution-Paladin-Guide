import test from 'node:test';
import assert from 'node:assert/strict';
import { ERA1_TIMELINE_EVENTS } from '../data/era1TimelineData';
import {
  computeEra1TimelineProgress,
  getAdjacentEra1EventId,
  getEra1EventById,
} from './era1TimelineLogic';

test('ERA1_TIMELINE_EVENTS spans all 7 Era 1 lore beats in ascending order', () => {
  assert.equal(ERA1_TIMELINE_EVENTS.length, 7);
  ERA1_TIMELINE_EVENTS.forEach((ev, idx) => {
    assert.equal(ev.order, idx + 1);
    assert.ok(ev.quickSummary.length > 30);
    assert.ok(ev.keyEntities.length >= 3);
  });
  assert.equal(ERA1_TIMELINE_EVENTS[0].id, 'cosmos-clash');
  assert.equal(ERA1_TIMELINE_EVENTS[4].id, 'nihilam-1217');
  assert.equal(ERA1_TIMELINE_EVENTS[6].id, 'paladin-roots');
});

test('getEra1EventById and getAdjacentEra1EventId handle valid, unknown, and boundary IDs', () => {
  assert.equal(getEra1EventById(ERA1_TIMELINE_EVENTS, 'nihilam-1217').order, 5);
  assert.equal(getEra1EventById(ERA1_TIMELINE_EVENTS, 'missing-id').id, 'cosmos-clash');

  assert.equal(getAdjacentEra1EventId(ERA1_TIMELINE_EVENTS, 'cosmos-clash', 'prev'), 'cosmos-clash');
  assert.equal(getAdjacentEra1EventId(ERA1_TIMELINE_EVENTS, 'cosmos-clash', 'next'), 'first-ones');
  assert.equal(getAdjacentEra1EventId(ERA1_TIMELINE_EVENTS, 'paladin-roots', 'next'), 'paladin-roots');
  assert.equal(
    getAdjacentEra1EventId(ERA1_TIMELINE_EVENTS, 'paladin-roots', 'prev'),
    'azeroth-worldcore'
  );
});

test('computeEra1TimelineProgress returns bounded percentages across the 7 events', () => {
  assert.equal(computeEra1TimelineProgress(ERA1_TIMELINE_EVENTS, 'cosmos-clash'), 0);
  assert.equal(computeEra1TimelineProgress(ERA1_TIMELINE_EVENTS, 'sargeras-fall'), 50);
  assert.equal(computeEra1TimelineProgress(ERA1_TIMELINE_EVENTS, 'paladin-roots'), 100);
});
