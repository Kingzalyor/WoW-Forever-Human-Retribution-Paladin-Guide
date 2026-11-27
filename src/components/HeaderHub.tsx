import { CheckCircle2 } from 'lucide-react';
import { useMemo } from 'react';
import { PREP_DATA, type PrepData } from '../data/prepData';
import { buildPhaseRadarData, type ProgressStats } from '../utils/prepLogic';
import { RadarChart } from './RadarChart';

interface HeaderHubProps {
  meta: PrepData['app_meta'];
  stats: ProgressStats;
}

export function HeaderHub({ meta, stats }: HeaderHubProps) {
  const radarData = useMemo(
    () => buildPhaseRadarData(PREP_DATA.phases, stats),
    [stats]
  );

  return (
    <header className="border-b border-slate-800/90 bg-[#0c1324]/95">
      <div id="top" className="mx-auto max-w-6xl px-4 pb-7 pt-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Title + Prep Readiness + Character & Hardware Spec Grid */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="space-y-2.5">
              <p className="text-xs font-medium tracking-wide text-amber-400/90">
                <span>Adventure Preparation Checklist</span>
                <span aria-hidden="true" className="mx-2 text-slate-600">
                  ·
                </span>
                <span className="text-blue-300">Alliance Human Paladin</span>
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
                WoW Forever: Human Paladin — Prep Checklist
              </h1>
              <p className="text-sm leading-relaxed text-slate-300">
                {meta.title}
              </p>
            </div>

            {/* Overall Prep Readiness Progress Tracker */}
            <div className="rounded-xl border border-slate-800 bg-[#111a2e] p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium text-slate-400">
                  Prep Checklist Readiness
                </span>
                <span
                  data-testid="progress-percentage"
                  className="font-mono-code text-2xl font-bold tabular-nums text-amber-300"
                >
                  {stats.percentage}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label="Overall adventure preparation progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stats.percentage}
                className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900"
              >
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-amber-400 transition-[width,opacity] duration-300 ease-out ${
                    stats.percentage === 0 ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{ width: `${stats.percentage}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-300 tabular-nums">
                <span data-testid="progress-counter" className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>
                    {stats.completed} / {stats.total} completed
                  </span>
                </span>
                <span className="text-slate-400">{stats.remaining} remaining</span>
              </div>
            </div>

            {/* Compact 2x2 Setup Spec Strip */}
            <dl className="grid grid-cols-1 gap-4 rounded-xl border border-slate-800 bg-[#111a2e] p-4 sm:grid-cols-2">
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-slate-400">Main Character</dt>
                <dd className="text-xs font-medium text-slate-100 sm:text-sm">
                  {meta.profile.main_character}
                </dd>
              </div>
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-slate-400">Bank Alt</dt>
                <dd className="text-xs font-medium text-slate-100 sm:text-sm">
                  {meta.profile.alt_character}
                </dd>
              </div>
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-slate-400">Hardware &amp; UI</dt>
                <dd className="text-xs font-medium text-slate-100 sm:text-sm">
                  {meta.profile.hardware_and_ui}
                </dd>
              </div>
              <div className="space-y-0.5">
                <dt className="text-xs font-medium text-slate-400">Network Target</dt>
                <dd className="font-mono-code text-xs font-medium text-blue-300 tabular-nums sm:text-sm">
                  {meta.profile.network_target}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Phase Completion Radar Chart */}
          <div className="lg:col-span-5">
            <RadarChart data={radarData} />
          </div>
        </div>
      </div>
    </header>
  );
}
