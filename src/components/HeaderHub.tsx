import type { PrepData } from '../data/prepData';

interface HeaderHubProps {
  meta: PrepData['app_meta'];
}

export function HeaderHub({ meta }: HeaderHubProps) {
  return (
    <header className="border-b border-slate-800/90 bg-[#0c1324]/95">
      <div id="top" className="mx-auto max-w-6xl px-4 pb-7 pt-6 sm:px-6 space-y-5">
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-medium tracking-wide text-amber-400/90">
            <span>Pre-Launch &amp; Controller Setup</span>
            <span aria-hidden="true" className="mx-2 text-slate-600">
              ·
            </span>
            <span className="text-blue-300">Alliance Human Paladin</span>
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
             World of Warcraft: Forever (2026) - Human Retribution Paladin — Setup Guide
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            {meta.title}
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 rounded-xl border border-slate-800 bg-[#111a2e] p-4 text-xs">
          <div className="space-y-1">
            <dt className="font-medium text-slate-400">Main Character</dt>
            <dd className="font-semibold text-slate-100">{meta.profile.main_character}</dd>
          </div>
          <div className="space-y-1">
            <dt className="font-medium text-slate-400">Bank Alt</dt>
            <dd className="font-semibold text-slate-100">{meta.profile.alt_character}</dd>
          </div>
          <div className="space-y-1">
            <dt className="font-medium text-slate-400">Hardware &amp; UI</dt>
            <dd className="font-semibold text-slate-100">{meta.profile.hardware_and_ui}</dd>
          </div>
          <div className="space-y-1">
            <dt className="font-medium text-slate-400">Network Target</dt>
            <dd className="font-mono-code font-semibold text-blue-300">{meta.profile.network_target}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
