import { ArrowLeft, ArrowRight } from 'lucide-react';

export type AppPage = 'overview' | 'prep' | 'lore' | 'lv1to5';

interface TopNavBarProps {
  activePage: AppPage;
  onSelectPage: (page: AppPage) => void;
}

const NAV_ITEMS: { id: AppPage; label: string; mobileLabel: string }[] = [
  { id: 'overview', label: 'Overview', mobileLabel: 'Overview' },
  { id: 'prep', label: 'Setup Guide', mobileLabel: 'Setup' },
  { id: 'lore', label: 'Warcraft Lore', mobileLabel: 'Lore' },
  { id: 'lv1to5', label: 'Lv 1–5 Guide', mobileLabel: 'Lv 1–5' },
];

export function TopNavBar({ activePage, onSelectPage }: TopNavBarProps) {
  return (
    <div className="border-b border-slate-800/90 bg-[#0c1324]/95">
      {/* Clean 3-Zone Top Bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-6 md:gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectPage('overview')}
          className="flex min-w-0 flex-1 md:flex-initial items-center gap-2 text-left text-slate-100 hover:text-amber-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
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
          <span className="truncate font-display text-xs font-bold tracking-wide sm:text-sm lg:text-base">
            Human Retribution Paladin Completionist Guide
          </span>
        </button>

        {/* Zone 2: Clean Desktop 4-Link Navigation */}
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
          {activePage === 'overview' ? (
            <button
              type="button"
              onClick={() => onSelectPage('lv1to5')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/20 px-2.5 py-1.5 text-[11px] font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span>Lv 1–5 Guide</span>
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

      {/* Mobile Compact 4-Page Switcher */}
      <nav
        aria-label="Mobile page switcher"
        className="mx-auto grid max-w-6xl grid-cols-4 gap-1 border-t border-slate-800/70 px-3 py-2 md:hidden"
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