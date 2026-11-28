import type { RoadmapMilestone } from '../data/roadmapData';

export function getRoadmapMilestoneIndex(
  milestones: RoadmapMilestone[],
  activeId: string
): number {
  const idx = milestones.findIndex((m) => m.id === activeId);
  return idx >= 0 ? idx : 0;
}

export function getAdjacentMilestoneId(
  milestones: RoadmapMilestone[],
  activeId: string,
  direction: 'prev' | 'next'
): string {
  if (milestones.length === 0) return activeId;
  const currentIdx = getRoadmapMilestoneIndex(milestones, activeId);
  if (direction === 'prev') {
    return milestones[Math.max(0, currentIdx - 1)].id;
  }
  return milestones[Math.min(milestones.length - 1, currentIdx + 1)].id;
}

export function computeRoadmapProgressPercent(
  milestones: RoadmapMilestone[],
  activeId: string
): number {
  if (milestones.length <= 1) return 100;
  const idx = getRoadmapMilestoneIndex(milestones, activeId);
  return Math.round((idx / (milestones.length - 1)) * 100);
}
