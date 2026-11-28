import type { Era1TimelineEvent } from '../data/era1TimelineData';

export function getEra1EventById(
  events: Era1TimelineEvent[],
  eventId: string | null
): Era1TimelineEvent {
  if (!events.length) {
    throw new Error('ERA1_TIMELINE_EVENTS must not be empty');
  }
  const found = eventId ? events.find((ev) => ev.id === eventId) : undefined;
  return found ?? events[0];
}

export function getAdjacentEra1EventId(
  events: Era1TimelineEvent[],
  currentId: string,
  direction: 'prev' | 'next'
): string {
  if (!events.length) return currentId;
  const currentIdx = events.findIndex((ev) => ev.id === currentId);
  const safeIdx = currentIdx === -1 ? 0 : currentIdx;
  const targetIdx =
    direction === 'next'
      ? Math.min(events.length - 1, safeIdx + 1)
      : Math.max(0, safeIdx - 1);
  return events[targetIdx].id;
}

export function computeEra1TimelineProgress(
  events: Era1TimelineEvent[],
  activeId: string
): number {
  if (events.length <= 1) return 100;
  const idx = events.findIndex((ev) => ev.id === activeId);
  const safeIdx = idx === -1 ? 0 : idx;
  return Math.round((safeIdx / (events.length - 1)) * 100);
}
