import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Shield,
} from 'lucide-react';
import { useState, type KeyboardEvent } from 'react';
import {
  ERA1_TIMELINE_EVENTS,
  type Era1CosmicTone,
} from '../data/era1TimelineData';
import {
  computeEra1TimelineProgress,
  getAdjacentEra1EventId,
  getEra1EventById,
} from '../utils/era1TimelineLogic';
import { TooltipWrapper } from './TooltipWrapper';

const TONE_NODE_ACCENTS: Record<
  Era1CosmicTone,
  {
    dotActive: string;
    dotIdle: string;
    forceText: string;
  }
> = {
  light_void: {
    dotActive: 'border-amber-300 bg-amber-400 text-slate-950',
    dotIdle: 'border-amber-500/45 bg-[#0c1324] text-amber-300',
    forceText: 'text-amber-300',
  },
  cosmic_order: {
    dotActive: 'border-sky-300 bg-sky-400 text-slate-950',
    dotIdle: 'border-sky-500/45 bg-[#0c1324] text-sky-300',
    forceText: 'text-sky-300',
  },
  pantheon: {
    dotActive: 'border-blue-300 bg-blue-400 text-slate-950',
    dotIdle: 'border-blue-500/45 bg-[#0c1324] text-blue-300',
    forceText: 'text-blue-300',
  },
  legion: {
    dotActive: 'border-rose-300 bg-rose-400 text-slate-950',
    dotIdle: 'border-rose-500/45 bg-[#0c1324] text-rose-300',
    forceText: 'text-rose-300',
  },
  nihilam: {
    dotActive: 'border-violet-300 bg-violet-400 text-slate-950',
    dotIdle: 'border-violet-500/45 bg-[#0c1324] text-violet-300',
    forceText: 'text-violet-300',
  },
  azeroth: {
    dotActive: 'border-emerald-300 bg-emerald-400 text-slate-950',
    dotIdle: 'border-emerald-500/45 bg-[#0c1324] text-emerald-300',
    forceText: 'text-emerald-300',
  },
  paladin: {
    dotActive: 'border-amber-200 bg-amber-300 text-slate-950',
    dotIdle: 'border-amber-400/50 bg-[#0c1324] text-amber-200',
    forceText: 'text-amber-200',
  },
};

export function Era1CosmologyTimeline() {
  const [selectedId, setSelectedId] = useState<string>(ERA1_TIMELINE_EVENTS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeEvent = getEra1EventById(ERA1_TIMELINE_EVENTS, activeId);
  const activeIdx = ERA1_TIMELINE_EVENTS.findIndex((ev) => ev.id === activeEvent.id);
  const progressPercent = computeEra1TimelineProgress(ERA1_TIMELINE_EVENTS, activeEvent.id);
  const activeAccent = TONE_NODE_ACCENTS[activeEvent.tone];

  const handleStep = (direction: 'prev' | 'next') => {
    const nextId = getAdjacentEra1EventId(ERA1_TIMELINE_EVENTS, selectedId, direction);
    setHoveredId(null);
    setSelectedId(nextId);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleStep('next');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleStep('prev');
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="Era 1 Interactive Cosmology Timeline"
      data-testid="era1-timeline-diagram"
      className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#0c1324]"
    >
      {/* Timeline Header */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 bg-[#10192f] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Compass className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            <span className="font-medium text-amber-300">Era 1 Visual Timeline</span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-300">Light &amp; Void to Human Paladin Origins</span>
          </div>
          <p className="text-xs text-slate-300">
            วางเมาส์ (Hover) หรือแตะเลือกเหตุการณ์บนไทม์ไลน์เพื่อดูสรุปย่อและความเชื่อมโยงของ Era 1
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
          <span className="font-mono-code mr-1 text-xs tabular-nums text-slate-400 whitespace-nowrap">
            Event {activeIdx + 1} / {ERA1_TIMELINE_EVENTS.length}
          </span>
          <button
            type="button"
            onClick={() => handleStep('prev')}
            disabled={activeIdx === 0}
            aria-label="Previous Era 1 event"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/90 bg-[#090e1a] text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep('next')}
            disabled={activeIdx === ERA1_TIMELINE_EVENTS.length - 1}
            aria-label="Next Era 1 event"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/90 bg-[#090e1a] text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* CSS Grid Visual Timeline Track */}
      <div
        className="relative px-4 py-4 sm:px-5"
        onMouseLeave={() => setHoveredId(null)}
        onKeyDown={handleKeyDown}
      >
        {/* Desktop Cosmic Connecting Rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute left-[7%] right-[7%] top-[44px] h-0.5 bg-slate-800"
        >
          <div
            className="h-full bg-gradient-to-r from-amber-400 via-blue-400 to-amber-300 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
          {ERA1_TIMELINE_EVENTS.map((ev, idx) => {
            const isActive = ev.id === activeEvent.id;
            const isPinned = ev.id === selectedId;
            const isPassed = idx < activeIdx;
            const accent = TONE_NODE_ACCENTS[ev.tone];

            return (
              <button
                key={ev.id}
                type="button"
                data-testid={`era1-timeline-node-${ev.id}`}
                aria-pressed={isPinned}
                onMouseEnter={() => setHoveredId(ev.id)}
                onFocus={() => setHoveredId(ev.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => {
                  setSelectedId(ev.id);
                  setHoveredId(ev.id);
                }}
                className={`group flex flex-col items-start lg:items-center rounded-lg border p-3 text-left lg:text-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isActive
                    ? 'border-amber-400/70 bg-[#14203b] shadow-sm'
                    : 'border-slate-800/85 bg-[#0f172b]/85 hover:border-slate-600 hover:bg-[#131d35]'
                }`}
              >
                {/* Cosmic Node Marker + Index */}
                <div className="flex w-full items-center justify-between lg:flex-col lg:justify-center gap-1.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 font-mono-code text-[11px] font-bold tabular-nums transition-transform duration-150 ${
                      isActive
                        ? `${accent.dotActive} scale-105`
                        : isPassed
                          ? 'border-emerald-400/70 bg-emerald-950/60 text-emerald-300'
                          : accent.dotIdle
                    }`}
                  >
                    {ev.phaseCode}
                  </span>

                  <span
                    className={`font-mono-code text-[10px] font-medium ${
                      isActive ? accent.forceText : 'text-slate-400'
                    }`}
                  >
                    {ev.eraTag}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="mt-2.5 w-full space-y-1">
                  <div
                    className={`text-xs font-bold leading-snug ${
                      isActive ? 'text-amber-100' : 'text-slate-100 group-hover:text-amber-100'
                    }`}
                  >
                    {ev.title}
                  </div>
                  <div className="text-[11px] leading-snug text-slate-400 line-clamp-2">
                    {ev.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Quick Summary Preview Panel (Updates on Hover, Focus, or Click) */}
      <div
        data-testid="era1-timeline-summary"
        aria-live="polite"
        className="border-t border-slate-800/80 bg-[#090e1a]/90 px-4 py-4 sm:px-5"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="font-mono-code font-bold tabular-nums text-amber-400">
                {activeEvent.phaseCode}
              </span>
              <span aria-hidden="true">·</span>
              <span className={`font-medium ${activeAccent.forceText}`}>
                {activeEvent.cosmicForce}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-code text-slate-400">{activeEvent.eraTag}</span>
            </div>

            <h3 className="text-sm font-bold text-slate-50 sm:text-base">
              {activeEvent.title} —{' '}
              <span className="font-medium text-blue-200">{activeEvent.subtitle}</span>
            </h3>
          </div>

          <button
            type="button"
            onClick={() => handleJumpToSection(activeEvent.targetSectionId)}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-slate-700/80 bg-[#111a2e] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
          >
            <span>อ่านเนื้อหาส่วนนี้</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2.5 text-xs leading-[1.75] text-slate-200 sm:text-sm">
          <TooltipWrapper text={activeEvent.quickSummary} />
        </p>

        <div className="mt-3 flex flex-col gap-2 border-t border-slate-800/75 pt-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-400">
            <span className="font-semibold text-slate-300">Key Concepts:</span>
            {activeEvent.keyEntities.map((entity, idx) => (
              <span key={entity} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span className="font-mono-code text-blue-200">
                  <TooltipWrapper text={entity} />
                </span>
              </span>
            ))}
          </div>

          <div className="flex items-start gap-1.5 text-amber-200/90 sm:max-w-md sm:text-right">
            <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              <TooltipWrapper text={activeEvent.paladinLink} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
