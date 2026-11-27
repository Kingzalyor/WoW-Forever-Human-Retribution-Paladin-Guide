import { ChevronsDownUp, ChevronsUpDown, Search, X } from 'lucide-react';
import type { FilterMode, ProgressStats } from '../utils/prepLogic';

interface ToolbarControlsProps {
  filterMode: FilterMode;
  onFilterChange: (mode: FilterMode) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  stats: ProgressStats;
  allExpanded: boolean;
  onToggleExpandAll: () => void;
}

export function ToolbarControls({
  filterMode,
  onFilterChange,
  searchQuery,
  onSearchChange,
  stats,
  allExpanded,
  onToggleExpandAll,
}: ToolbarControlsProps) {
  const filters: { id: FilterMode; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: stats.total },
    { id: 'remaining', label: 'Remaining', count: stats.remaining },
    { id: 'completed', label: 'Completed', count: stats.completed },
  ];

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#111a2e] p-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Segmented Filter Controls */}
      <div
        role="group"
        aria-label="Filter checklist items"
        className="inline-flex items-center gap-1 rounded-lg bg-[#090e1a] p-1 border border-slate-800 self-start sm:self-auto"
      >
        {filters.map((f) => {
          const active = filterMode === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onFilterChange(f.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
              }`}
            >
              <span>{f.label}</span>
              <span
                className={`font-mono-code tabular-nums text-[0.7rem] ${
                  active ? 'text-blue-100' : 'text-slate-400'
                }`}
              >
                ({f.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Search Box & Expand/Collapse All */}
      <div className="flex flex-1 items-center gap-2.5 sm:justify-end">
        <div className="relative flex-1 sm:max-w-xs">
          <label htmlFor="prep-search" className="sr-only">
            Search checklist items, commands, NPCs, or coordinates
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="prep-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ค้นหาเควสต์, พิกัด, NPC, /console..."
            className="w-full rounded-lg border border-slate-700/80 bg-[#090e1a] py-2 pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleExpandAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#090e1a] px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          {allExpanded ? (
            <>
              <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Collapse All</span>
            </>
          ) : (
            <>
              <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Expand All</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
