import {
  ArrowLeft,
  BookOpen,
  Check,
  Search,
  SearchX,
  Shield,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { LORE_ERAS } from '../data/loreData';
import {
  computeLoreStats,
  filterLoreEras,
  type LoreFilterMode,
} from '../utils/loreLogic';
import { RichText } from './RichText';

interface LorePageProps {
  readEraIds: string[];
  onToggleEraRead: (eraId: string) => void;
  onResetLoreRead: () => void;
  onGoToPrep: () => void;
}

export function LorePage({
  readEraIds,
  onToggleEraRead,
  onResetLoreRead,
  onGoToPrep,
}: LorePageProps) {
  const [filterMode, setFilterMode] = useState<LoreFilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const readSet = useMemo(() => new Set(readEraIds), [readEraIds]);
  const stats = useMemo(
    () => computeLoreStats(LORE_ERAS, readEraIds),
    [readEraIds]
  );
  const visibleEras = useMemo(
    () => filterLoreEras(LORE_ERAS, readEraIds, filterMode, searchQuery),
    [readEraIds, filterMode, searchQuery]
  );

  const filters: { id: LoreFilterMode; label: string; count: number }[] = [
    { id: 'all', label: 'All Eras', count: stats.total },
    { id: 'unread', label: 'Unread', count: stats.unread },
    { id: 'read', label: 'Read', count: stats.read },
  ];

  return (
    <div className="space-y-8">
      {/* Chronicle Hero Section */}
      <section className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-medium tracking-wide text-amber-400/90">
              <span>Warcraft Chronicle</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="text-blue-300">Dawn of Creation to Year 25 ADP</span>
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
              Warcraft Lore: Birth of the Cosmos to WoW Forever
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              ไทม์ไลน์ประวัติศาสตร์จักรวาล Warcraft ตั้งแต่การปะทะกันของ Light และ Void การสร้างโลกของเหล่า Titan สงครามทั้งสามครั้ง จนถึงวันที่ Human Paladin ก้าวออกจาก Northshire Abbey ใน WoW: Forever
            </p>
          </div>

          {/* Reading Progress Tracker */}
          <div className="w-full lg:w-80 shrink-0 rounded-xl border border-slate-800 bg-[#0c1324] p-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs font-medium text-slate-400">
                Chronicle Progress
              </span>
              <span
                data-testid="lore-percentage"
                className="font-mono-code text-2xl font-bold tabular-nums text-amber-300"
              >
                {stats.percentage}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Warcraft Lore reading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={stats.percentage}
              className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-900 border border-slate-800"
            >
              <div
                className={`h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-amber-400 transition-[width,opacity] duration-300 ease-out ${
                  stats.percentage === 0 ? 'opacity-0' : 'opacity-100'
                }`}
                style={{ width: `${stats.percentage}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-300 tabular-nums">
              <span data-testid="lore-counter" className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>
                  {stats.read} / {stats.total} eras read
                </span>
              </span>
              {stats.read > 0 && (
                <button
                  type="button"
                  onClick={onResetLoreRead}
                  className="text-slate-400 hover:text-rose-300 transition-colors underline underline-offset-2"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Era Quick-Jump Links */}
        <nav
          aria-label="Jump to Lore Era"
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-4 text-xs font-medium text-slate-300"
        >
          {LORE_ERAS.map((era) => {
            const isRead = readSet.has(era.id);
            return (
              <a
                key={era.id}
                href={`#${era.id}`}
                className={`inline-flex items-center gap-1.5 hover:text-amber-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap ${
                  isRead ? 'text-emerald-300' : 'text-slate-300'
                }`}
              >
                <span className="font-mono-code text-amber-400/90">
                  0{era.eraNumber}.
                </span>
                <span>{era.shortTitle}</span>
              </a>
            );
          })}
        </nav>
      </section>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#111a2e] p-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter lore eras"
          className="inline-flex items-center gap-1 rounded-lg bg-[#090e1a] p-1 border border-slate-800 self-start sm:self-auto"
        >
          {filters.map((f) => {
            const active = filterMode === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterMode(f.id)}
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

        <div className="relative flex-1 sm:max-w-xs">
          <label htmlFor="lore-search" className="sr-only">
            Search Warcraft lore eras, heroes, factions, or events
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="lore-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาชื่อตัวละคร, เหตุการณ์, อาณาจักร..."
            className="w-full rounded-lg border border-slate-700/80 bg-[#090e1a] py-2 pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear lore search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Chronological Timeline Cards */}
      {visibleEras.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#111a2e] px-6 py-12 text-center">
          <SearchX className="h-9 w-9 text-slate-500" aria-hidden="true" />
          <h2 className="mt-3 text-base font-semibold text-slate-100">
            ไม่พบช่วงประวัติศาสตร์ที่ตรงกับคำค้นหา
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            ลองเปลี่ยนตัวกรองสถานะการอ่าน หรือล้างคำค้นหาเพื่อดูไทม์ไลน์ทั้งหมด
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterMode('all');
              setSearchQuery('');
            }}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleEras.map((era) => {
            const isRead = readSet.has(era.id);
            return (
              <article
                key={era.id}
                id={era.id}
                data-testid={`lore-${era.id}`}
                className="scroll-mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
              >
                {/* Era Header */}
                <div className="flex flex-col gap-3 border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono-code font-semibold text-amber-400">
                        ERA {era.eraNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code text-blue-300">
                        {era.timeframe}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-300">{era.englishTitle}</span>
                    </div>

                    <h2 className="text-base font-bold leading-snug tracking-tight text-amber-100 sm:text-lg">
                      {era.title}
                    </h2>

                    <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {era.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isRead}
                    aria-label={`Mark Era ${era.eraNumber}: ${era.shortTitle} as read`}
                    onClick={() => onToggleEraRead(era.id)}
                    className={`inline-flex items-center gap-2 self-start rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isRead
                        ? 'border-emerald-500/45 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-950/65'
                        : 'border-slate-700 bg-[#0c1324] text-slate-200 hover:border-amber-400/60 hover:text-amber-200'
                    }`}
                  >
                    <Check
                      className={`h-3.5 w-3.5 ${
                        isRead ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isRead ? 'Read' : 'Mark as Read'}</span>
                  </button>
                </div>

                {/* Era Narrative Body */}
                <div className="space-y-4 px-5 py-5 sm:px-6">
                  {/* Unboxed Key Figures Row */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                    <span className="font-semibold text-slate-300">Key Figures:</span>
                    {era.keyFigures.map((figure, idx) => (
                      <span key={figure} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span className="font-mono-code text-amber-200/90">
                          {figure}
                        </span>
                      </span>
                    ))}
                  </div>

                  {/* Narrative Paragraphs */}
                  <div className="space-y-3.5 text-sm leading-[1.85] text-slate-200">
                    {era.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>
                        <RichText text={para} />
                      </p>
                    ))}
                  </div>

                  {/* Paladin / WoW Forever Connection */}
                  <div className="rounded-lg border border-amber-500/25 bg-amber-950/15 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>ความเชื่อมโยงถึง Human Paladin ใน WoW: Forever</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-[1.75] text-slate-300 sm:text-sm">
                      <RichText text={era.paladinConnection} />
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Transition Banner into Adventure Prep */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-xl border border-blue-500/30 bg-[#111a2e] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <h2 className="font-display text-base font-bold text-amber-300 sm:text-lg">
            Ready to Enter Northshire Valley?
          </h2>
          <p className="text-sm text-slate-300">
            เมื่อซึมซับเรื่องราวครบแล้ว กลับไปเช็กการตั้งค่าจอย, คำสั่ง{' '}
            <code className="font-mono-code rounded bg-slate-800/80 px-1 py-px text-[0.86em] text-amber-300">
              /console
            </code>{' '}
            และเส้นทางเควสต์ Lv 1–5 ได้ทันที
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToPrep}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Go to Prep Checklist</span>
        </button>
      </section>
    </div>
  );
}
