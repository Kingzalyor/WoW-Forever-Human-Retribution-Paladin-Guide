import test from 'node:test';
import assert from 'node:assert/strict';
import { LV6_15_ROADMAP_MILESTONES } from '../data/roadmapData';
import {
  computeRoadmapProgressPercent,
  getAdjacentMilestoneId,
  getRoadmapMilestoneIndex,
} from './roadmapLogic';

test('LV6_15_ROADMAP_MILESTONES covers Lv 6 through Lv 15 in ascending order', () => {
  assert.equal(LV6_15_ROADMAP_MILESTONES.length, 5);
  assert.equal(LV6_15_ROADMAP_MILESTONES[0].levelRange, 'Lv 6–7');
  assert.equal(LV6_15_ROADMAP_MILESTONES[4].levelRange, 'Lv 13–15');
  for (let i = 0; i < LV6_15_ROADMAP_MILESTONES.length; i++) {
    assert.equal(LV6_15_ROADMAP_MILESTONES[i].order, i + 1);
  }
});

test('getRoadmapMilestoneIndex and getAdjacentMilestoneId clamp safely at bounds', () => {
  assert.equal(getRoadmapMilestoneIndex(LV6_15_ROADMAP_MILESTONES, 'unknown'), 0);
  assert.equal(
    getAdjacentMilestoneId(LV6_15_ROADMAP_MILESTONES, 'roadmap-lv6-7', 'prev'),
    'roadmap-lv6-7'
  );
  assert.equal(
    getAdjacentMilestoneId(LV6_15_ROADMAP_MILESTONES, 'roadmap-lv6-7', 'next'),
    'roadmap-lv8-9'
  );
  assert.equal(
    getAdjacentMilestoneId(LV6_15_ROADMAP_MILESTONES, 'roadmap-lv13-15', 'next'),
    'roadmap-lv13-15'
  );
});

test('computeRoadmapProgressPercent calculates track fill across 5 milestones', () => {
  assert.equal(computeRoadmapProgressPercent(LV6_15_ROADMAP_MILESTONES, 'roadmap-lv6-7'), 0);
  assert.equal(computeRoadmapProgressPercent(LV6_15_ROADMAP_MILESTONES, 'roadmap-lv10'), 50);
  assert.equal(computeRoadmapProgressPercent(LV6_15_ROADMAP_MILESTONES, 'roadmap-lv13-15'), 100);
});
