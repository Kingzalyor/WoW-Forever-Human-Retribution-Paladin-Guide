import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { LV6_15_ROADMAP_MILESTONES } from '../data/roadmapData';
import {
  computeRoadmapProgressPercent,
  getAdjacentMilestoneId,
  getRoadmapMilestoneIndex,
} from '../utils/roadmapLogic';

export function Lv6To15RoadmapTimeline() {
  const [selectedId, setSelectedId] = useState<string>(LV6_15_ROADMAP_MILESTONES[0].id);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIdx = getRoadmapMilestoneIndex(LV6_15_ROADMAP_MILESTONES, selectedId);
  const activeMilestone = LV6_15_ROADMAP_MILESTONES[activeIdx];
  const progressPercent = computeRoadmapProgressPercent(
    LV6_15_ROADMAP_MILESTONES,
    selectedId
  );

  const selectAndCenter = (nextId: string) => {
    setSelectedId(nextId);
    const targetEl = nodeRefs.current[nextId];
    if (targetEl && typeof targetEl.scrollIntoView === 'function') {
      targetEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handleStep = (direction: 'prev' | 'next') => {
    const nextId = getAdjacentMilestoneId(
      LV6_15_ROADMAP_MILESTONES,
      selectedId,
      direction
    );
    selectAndCenter(nextId);
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleStep('next');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleStep('prev');
    }
  };

  return (
    <section
      aria-label="Level 6 to 15 Leveling Roadmap Timeline"
      data-testid="lv6-15-roadmap-section"
      className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-3 border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Compass className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span className="font-medium text-amber-300">Post-Northshire Progression</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-code text-blue-300">Lv. 6 → Lv. 15</span>
          </div>
          <h2 className="font-display text-lg font-bold tracking-wide text-slate-50 sm:text-xl">
            Lv 6–15 Leveling Roadmap &amp; Pacing Timeline
          </h2>
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            เส้นทางต่อเนื่องหลังก้าวพ้น Northshire Valley — เลือกแต่ละช่วงบนไทม์ไลน์แนวนอนเพื่อดูจังหวะการฟาร์ม สกิล Paladin ประจำเลเวลคู่ และจุดสำคัญก่อนเข้า Deadmines
          </p>
        </div>

        {/* Step Navigation Controls */}
        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
          <span className="font-mono-code text-xs tabular-nums text-slate-400 mr-1 whitespace-nowrap">
            Stage {activeIdx + 1} / {LV6_15_ROADMAP_MILESTONES.length}
          </span>
          <button
            type="button"
            onClick={() => handleStep('prev')}
            disabled={activeIdx === 0}
            aria-label="Previous roadmap milestone"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-[#0c1324] text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep('next')}
            disabled={activeIdx === LV6_15_ROADMAP_MILESTONES.length - 1}
            aria-label="Next roadmap milestone"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-[#0c1324] text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Visual Horizontal Timeline Track */}
      <div className="px-4 pt-5 pb-3 sm:px-6">
        <div
          onKeyDown={handleTrackKeyDown}
          className="overflow-x-auto pb-2"
          aria-label="Horizontal progression milestones"
        >
          <div className="relative min-w-[660px] px-4 pt-2 pb-1">
            {/* Background Connecting Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] right-[10%] top-[46px] h-1 rounded-full bg-slate-800"
            />
            {/* Active Progress Fill Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] top-[46px] h-1 rounded-full bg-gradient-to-r from-emerald-500 via-blue-400 to-amber-400 transition-all duration-300 ease-out"
              style={{ width: `${Math.round(progressPercent * 0.8)}%` }}
            />

            <div className="relative z-10 grid grid-cols-5 gap-2">
              {LV6_15_ROADMAP_MILESTONES.map((milestone, idx) => {
                const isSelected = milestone.id === activeMilestone.id;
                const isPassed = idx < activeIdx;

                return (
                  <button
                    key={milestone.id}
                    ref={(el) => {
                      nodeRefs.current[milestone.id] = el;
                    }}
                    type="button"
                    data-testid={`roadmap-node-${milestone.id}`}
                    aria-pressed={isSelected}
                    onClick={() => selectAndCenter(milestone.id)}
                    className={`group flex flex-col items-center rounded-lg px-2 py-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isSelected
                        ? 'bg-slate-800/45'
                        : 'hover:bg-slate-800/25'
                    }`}
                  >
                    {/* Level Range Label */}
                    <span
                      className={`font-mono-code text-xs font-bold tabular-nums transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'text-amber-300'
                          : isPassed
                            ? 'text-emerald-300'
                            : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      {milestone.levelRange}
                    </span>

                    {/* Node Marker on the Rail */}
                    <span
                      className={`mt-2.5 flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono-code text-[11px] font-bold tabular-nums transition-transform duration-150 ${
                        isSelected
                          ? 'scale-110 border-amber-400 bg-amber-400 text-slate-950 shadow-md shadow-amber-500/25'
                          : isPassed
                            ? 'border-emerald-400 bg-emerald-950 text-emerald-300'
                            : 'border-slate-700 bg-[#0c1324] text-slate-400 group-hover:border-blue-400/70 group-hover:text-slate-200'
                      }`}
                    >
                      {milestone.order}
                    </span>

                    {/* Zone Label */}
                    <span
                      className={`mt-2.5 text-xs font-semibold leading-tight transition-colors ${
                        isSelected
                          ? 'text-slate-50'
                          : isPassed
                            ? 'text-slate-200'
                            : 'text-slate-300 group-hover:text-slate-100'
                      }`}
                    >
                      {milestone.shortZone}
                    </span>

                    {/* Estimated Pacing */}
                    <span className="mt-1 inline-flex items-center gap-1 font-mono-code text-[11px] tabular-nums text-slate-400">
                      <Clock className="h-3 w-3 text-slate-500" aria-hidden="true" />
                      <span>{milestone.estimatedPace}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Milestone Detail Panel */}
      <div
        data-testid="roadmap-detail-panel"
        className="border-t border-slate-800/80 bg-[#0c1324] px-5 py-5 sm:px-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="font-mono-code font-bold text-amber-300">
                {activeMilestone.levelRange}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-blue-300 font-medium">
                {activeMilestone.pacingPhase}
              </span>
            </div>
            <h3 className="font-display text-base font-bold text-slate-50 sm:text-lg">
              {activeMilestone.zoneTitle}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs tabular-nums text-slate-300 whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span>Est. Pace: {activeMilestone.estimatedPace}</span>
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Left Column: Key Quest Pacing */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold tracking-wide text-amber-300">
              Key Progression &amp; Zone Beats
            </h4>
            <ul className="space-y-2">
              {activeMilestone.keyHighlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                >
                  <span className="font-mono-code shrink-0 text-xs font-semibold tabular-nums text-amber-400">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Paladin Spells, Professions & Warning */}
          <div className="space-y-3 text-xs leading-relaxed">
            <div className="rounded-lg border border-slate-800 bg-[#111a2e] p-3.5">
              <div className="flex items-center gap-2 font-semibold text-blue-300">
                <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Paladin Power Spike &amp; Trainer</span>
              </div>
              <p className="mt-1 text-slate-200">{activeMilestone.paladinPowerSpike}</p>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#111a2e] p-3.5">
              <div className="flex items-center gap-2 font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Professions, Travel &amp; Pacing</span>
              </div>
              <p className="mt-1 text-slate-300">{activeMilestone.talentAndProfessionNote}</p>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-950/20 p-3 text-rose-200">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" aria-hidden="true" />
              <span>{activeMilestone.missableOrWarning}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
