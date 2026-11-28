import {
  Search,
  SearchX,
  Shield,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { LORE_ERAS } from '../data/loreData';
import { filterLoreEras } from '../utils/loreLogic';
import { Era1CosmologyTimeline } from './Era1CosmologyTimeline';
import { GlossaryTooltipProvider, TooltipWrapper } from './TooltipWrapper';

export function LorePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const visibleEras = useMemo(
    () => filterLoreEras(LORE_ERAS, searchQuery),
    [searchQuery]
  );

  return (
    <GlossaryTooltipProvider>
      <div className="space-y-8">
        {/* Chronicle Hero Section */}
        <section className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-7">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-medium tracking-wide text-amber-400/90">
              <span>Warcraft Chronicle</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="text-blue-300">Mythos &amp; Creation to Year 25 ADP</span>
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
              Warcraft Lore: Birth of the Cosmos to WoW Forever
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              ไทม์ไลน์ทางการ 7 ยุคสมัยของจักรวาล Warcraft (อ้างอิง Warcraft: Chronicle) ตั้งแต่การปะทะกันของ Light และ Void, Black Empire, Ancient Kalimdor, First War, Second War และ Third War จนถึงจุดเริ่มต้นของ Human Paladin ใน WoW: Forever ปีที่ 25 ADP
            </p>
          </div>

          {/* Era Quick-Jump Links */}
          <nav
            aria-label="Jump to Lore Era"
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-4 text-xs font-medium text-slate-300"
          >
            {LORE_ERAS.map((era) => (
              <a
                key={era.id}
                href={`#${era.id}`}
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                <span className="font-mono-code text-amber-400/90">
                  0{era.eraNumber}.
                </span>
                <span>{era.shortTitle}</span>
              </a>
            ))}
          </nav>
        </section>

        {/* Search Bar */}
        <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#111a2e] p-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono-code px-1 text-xs font-semibold tabular-nums text-amber-300">
            {searchQuery.trim()
              ? `Showing ${visibleEras.length} of ${LORE_ERAS.length} Eras`
              : `${LORE_ERAS.length} Official Chronicle Eras`}
          </span>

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
              ลองล้างคำค้นหาเพื่อดูไทม์ไลน์ทั้งหมด
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {visibleEras.map((era) => (
              <article
                key={era.id}
                id={era.id}
                data-testid={`lore-${era.id}`}
                className="scroll-mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
              >
                {/* Era Header */}
                <div className="border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:px-6">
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
                      <TooltipWrapper text={era.summary} />
                    </p>
                  </div>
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
                          <TooltipWrapper text={figure} />
                        </span>
                      </span>
                    ))}
                  </div>

                  {/* Narrative Paragraphs */}
                  <div className="max-w-3xl space-y-3.5 text-sm leading-[1.85] text-slate-200">
                    {era.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>
                        <TooltipWrapper text={para} />
                      </p>
                    ))}
                  </div>

                  {/* Interactive Visual Timeline Diagram for Era 1 */}
                  {era.id === 'era_1' && <Era1CosmologyTimeline />}

                  {/* Structured Era Chapters (Editorial Flow with Hairline Dividers) */}
                  {era.sections && era.sections.length > 0 && (
                    <div className="space-y-6 border-t border-slate-800/80 pt-5">
                      {era.sections.map((section, sIdx) => (
                        <section
                          key={section.heading}
                          id={`${era.id.replace('_', '')}-sec-${sIdx}`}
                          className="scroll-mt-6 space-y-3 border-t border-slate-800/60 pt-5 first:border-t-0 first:pt-0"
                        >
                          <h3 className="text-sm font-bold tracking-tight text-blue-200 sm:text-base">
                            <TooltipWrapper text={section.heading} />
                          </h3>

                          {section.lead && (
                            <p className="max-w-3xl text-sm leading-[1.85] text-slate-300">
                              <TooltipWrapper text={section.lead} />
                            </p>
                          )}

                          <ul className="space-y-2.5 text-sm leading-[1.8] text-slate-200">
                            {section.points.map((point, ptIdx) => (
                              <li key={ptIdx} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80"
                                />
                                <span className="min-w-0">
                                  <TooltipWrapper text={point} />
                                </span>
                              </li>
                            ))}
                          </ul>

                          {section.table && (
                            <div className="pt-1">
                              {section.table.caption && (
                                <p className="mb-2 text-xs font-medium text-slate-400">
                                  {section.table.caption}
                                </p>
                              )}
                              <div className="overflow-x-auto rounded-lg border border-slate-800/90 bg-[#090e1a]/75">
                                <table className="w-full min-w-[640px] border-collapse text-left text-xs leading-relaxed sm:text-sm">
                                  <thead>
                                    <tr className="border-b border-slate-800 bg-[#10192f] text-amber-200">
                                      {section.table.headers.map((header, hIdx) => (
                                        <th
                                          key={header}
                                          scope="col"
                                          className={`px-3.5 py-2.5 font-semibold tracking-tight ${
                                            hIdx === 0 ? 'min-w-[140px] sm:min-w-[170px]' : ''
                                          }`}
                                        >
                                          {header}
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-800/75 text-slate-200">
                                    {section.table.rows.map((row, rIdx) => (
                                      <tr
                                        key={rIdx}
                                        className="align-top transition-colors hover:bg-[#10192f]/45"
                                      >
                                        {row.map((cell, cIdx) => (
                                          <td
                                            key={cIdx}
                                            className={`px-3.5 py-2.5 tabular-nums ${
                                              cIdx === 0
                                                ? 'min-w-[140px] font-semibold text-amber-100 sm:min-w-[170px] sm:whitespace-nowrap'
                                                : 'text-slate-300'
                                            }`}
                                          >
                                            <TooltipWrapper text={cell} />
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}

                          {section.note && (
                            <p className="border-t border-slate-800/70 pt-3 text-xs leading-[1.75] text-slate-400">
                              <TooltipWrapper text={section.note} />
                            </p>
                          )}
                        </section>
                      ))}
                    </div>
                  )}

                  {/* Paladin / WoW Forever Connection */}
                  <div
                    id={`${era.id.replace('_', '')}-paladin-section`}
                    className="scroll-mt-6 rounded-lg border border-amber-500/25 bg-amber-950/15 p-4 sm:p-5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>ความเชื่อมโยงถึง Human Paladin ใน WoW: Forever</span>
                    </div>
                    <p className="mt-1.5 max-w-3xl text-xs leading-[1.8] text-slate-200 sm:text-sm">
                      <TooltipWrapper text={era.paladinConnection} />
                    </p>

                    {era.paladinSections && era.paladinSections.length > 0 && (
                      <div className="mt-4 space-y-5 border-t border-amber-500/20 pt-4">
                        {era.paladinSections.map((sub) => (
                          <div
                            key={sub.heading}
                            className="space-y-2.5 border-t border-amber-500/15 pt-4 first:border-t-0 first:pt-0"
                          >
                            <h3 className="text-xs font-bold tracking-wide text-amber-200 sm:text-sm">
                              <TooltipWrapper text={sub.heading} />
                            </h3>

                            {sub.lead && (
                              <p className="max-w-3xl text-xs leading-[1.8] text-slate-300 sm:text-sm">
                                <TooltipWrapper text={sub.lead} />
                              </p>
                            )}

                            <ul className="space-y-2 text-xs leading-[1.75] text-slate-300 sm:text-sm">
                              {sub.points.map((pt, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/75"
                                  />
                                  <span className="min-w-0">
                                    <TooltipWrapper text={pt} />
                                  </span>
                                </li>
                              ))}
                            </ul>

                            {sub.table && (
                              <div className="pt-1.5">
                                {sub.table.caption && (
                                  <p className="mb-2 text-xs font-medium text-amber-200/80">
                                    {sub.table.caption}
                                  </p>
                                )}
                                <div className="overflow-x-auto rounded-lg border border-amber-500/25 bg-[#090e1a]/80">
                                  <table className="w-full min-w-[640px] border-collapse text-left text-xs leading-relaxed sm:text-sm">
                                    <thead>
                                      <tr className="border-b border-amber-500/20 bg-[#141f36] text-amber-200">
                                        {sub.table.headers.map((header, hIdx) => (
                                          <th
                                            key={header}
                                            scope="col"
                                            className={`px-3.5 py-2.5 font-semibold tracking-tight ${
                                              hIdx === 0 ? 'min-w-[155px] sm:min-w-[185px]' : ''
                                            }`}
                                          >
                                            {header}
                                          </th>
                                        ))}
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-800/75 text-slate-200">
                                      {sub.table.rows.map((row, rIdx) => (
                                        <tr
                                          key={rIdx}
                                          className="align-top transition-colors hover:bg-[#141f36]/45"
                                        >
                                          {row.map((cell, cIdx) => (
                                            <td
                                              key={cIdx}
                                              className={`px-3.5 py-2.5 tabular-nums ${
                                                cIdx === 0
                                                  ? 'min-w-[155px] font-semibold text-amber-100 sm:min-w-[185px]'
                                                  : 'text-slate-300'
                                              }`}
                                            >
                                              <TooltipWrapper text={cell} />
                                            </td>
                                          ))}
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            )}

                            {sub.note && (
                              <p className="border-t border-amber-500/15 pt-3 text-xs leading-[1.75] text-slate-300/90">
                                <TooltipWrapper text={sub.note} />
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </GlossaryTooltipProvider>
  );
}
