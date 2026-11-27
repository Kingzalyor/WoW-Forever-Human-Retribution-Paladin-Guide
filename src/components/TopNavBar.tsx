import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

export type AppPage = 'overview' | 'prep' | 'lore' | 'lv1to5' | 'cvars';

interface TopNavBarProps {
  activePage: AppPage;
  onSelectPage: (page: AppPage) => void;
  prepCompletedCount: number;
  onRequestResetPrep: () => void;
}

const NAV_ITEMS: { id: AppPage; label: string; mobileLabel: string }[] = [
  { id: 'overview', label: 'Overview', mobileLabel: 'Overview' },
  { id: 'prep', label: 'Prep Checklist', mobileLabel: 'Prep' },
  { id: 'lore', label: 'Warcraft Lore', mobileLabel: 'Lore' },
  { id: 'lv1to5', label: 'Lv 1–5 Guide', mobileLabel: 'Lv 1–5' },
  { id: 'cvars', label: 'CVars Console', mobileLabel: 'CVars' },
];

export function TopNavBar({
  activePage,
  onSelectPage,
  prepCompletedCount,
  onRequestResetPrep,
}: TopNavBarProps) {
  return (
    <div className="border-b border-slate-800/90 bg-[#0c1324]/95">
      {/* Clean 3-Zone Top Bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-6 md:gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectPage('overview')}
          className="flex items-center gap-2 text-slate-100 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
        >
          <svg
            className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-amber-400"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 2L4 5.5V11.5C4 16.8 7.4 21.5 12 23C16.6 21.5 20 16.8 20 11.5V5.5L12 2Z"
              stroke="currentColor"
              strokeWidth="1.75"
              fill="rgba(29, 78, 216, 0.25)"
            />
            <path
              d="M12 6.5V17.5M8.5 10.5H15.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-xs font-bold tracking-wide sm:text-base md:text-lg">
            Adventure Prep Hub
          </span>
        </button>

        {/* Zone 2: Clean Desktop 5-Link Navigation */}
        <nav
          aria-label="Primary pages"
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${
                  isActive
                    ? 'text-amber-300 font-semibold'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-amber-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Contextual Primary Action */}
        <div className="flex items-center shrink-0">
          {activePage === 'prep' ? (
            <button
              type="button"
              onClick={onRequestResetPrep}
              disabled={prepCompletedCount === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:border-rose-500/50 hover:bg-rose-950/40 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-45 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Reset All Progress</span>
            </button>
          ) : activePage === 'overview' ? (
            <button
              type="button"
              onClick={() => onSelectPage('prep')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/20 px-2.5 py-1.5 text-[11px] font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span>Prep Checklist</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectPage('overview')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/20 px-2.5 py-1.5 text-[11px] font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Back to Overview</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Compact 5-Page Switcher */}
      <nav
        aria-label="Mobile page switcher"
        className="mx-auto grid max-w-6xl grid-cols-5 gap-1 border-t border-slate-800/70 px-3 py-2 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectPage(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center justify-center rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-900/80 text-slate-300 hover:text-slate-100'
              }`}
            >
              <span>{item.mobileLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
