import { ChevronsDownUp, ChevronsUpDown, Search, X } from 'lucide-react';

interface ToolbarControlsProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  visibleCount: number;
  totalCount: number;
  allExpanded: boolean;
  onToggleExpandAll: () => void;
}

export function ToolbarControls({
  searchQuery,
  onSearchChange,
  visibleCount,
  totalCount,
  allExpanded,
  onToggleExpandAll,
}: ToolbarControlsProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#111a2e] p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 px-1">
        <span className="font-mono-code text-xs font-semibold tabular-nums text-amber-300">
          {searchQuery.trim()
            ? `Showing ${visibleCount} of ${totalCount} topics`
            : `${totalCount} Setup Topics`}
        </span>
      </div>

      {/* Search Box & Expand/Collapse All */}
      <div className="flex flex-1 items-center gap-2.5 sm:justify-end">
        <div className="relative flex-1 sm:max-w-xs">
          <label htmlFor="prep-search" className="sr-only">
            Search setup topics, commands, NPCs, or coordinates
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
            placeholder="ค้นหาตั้งค่า, พิกัด, NPC, /console..."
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
