import { Gamepad2, Search, SearchX, Sparkles, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  PALADIN_SOLO_KEYBINDS_LV1_20,
  type PaladinSoloKeybindCategory,
} from '../data/setupGuideData';
import {
  filterSoloKeybinds,
  type SoloKeybindFilter,
} from '../utils/setupToolkitLogic';

const CATEGORY_BADGE_MAP: Record<
  PaladinSoloKeybindCategory,
  { label: string; className: string }
> = {
  core_dps: {
    label: 'Core DPS & Pull',
    className: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  },
  sustain_defense: {
    label: 'Heal & Defense',
    className: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  },
  buff_utility: {
    label: 'Buffs & Auras',
    className: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
  },
};

export function PaladinKeybindsSection() {
  const [categoryFilter, setCategoryFilter] = useState<SoloKeybindFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleKeybinds = useMemo(
    () => filterSoloKeybinds(PALADIN_SOLO_KEYBINDS_LV1_20, categoryFilter, searchQuery),
    [categoryFilter, searchQuery]
  );

  const filterButtons: { id: SoloKeybindFilter; label: string }[] = [
    { id: 'all', label: `All Spells (${PALADIN_SOLO_KEYBINDS_LV1_20.length})` },
    { id: 'core_dps', label: 'Seal / Judgement / Strike' },
    { id: 'sustain_defense', label: 'Holy Light / Survival' },
    { id: 'buff_utility', label: 'Blessings / Auras' },
  ];

  return (
    <section
      aria-labelledby="paladin-keybinds-lv1-20-heading"
      data-testid="paladin-keybinds-lv1-20-section"
      className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
    >
      {/* Header */}
      <div className="border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:px-6 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-amber-300">
            <Gamepad2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h2
              id="paladin-keybinds-lv1-20-heading"
              className="font-display text-base font-bold tracking-wide sm:text-lg"
            >
              Paladin Keybind Mappings (Lv 1–20 Solo Leveling)
            </h2>
          </div>
          <span className="font-mono-code text-xs font-semibold text-blue-300">
            GameSir Nova 2 Lite + ABXY Lock
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
          ผังคีย์ลัดสำหรับเก็บเลเวลเดี่ยว (Solo Leveling) ช่วงเลเวล 1–20 โดยเน้นการใช้งาน{' '}
          <strong className="text-amber-300">Seal of Righteousness</strong>,{' '}
          <strong className="text-amber-300">Judgement</strong> และ{' '}
          <strong className="text-emerald-300">Holy Light [@player]</strong> ให้คุ้มค่า Mana และประหยัดจังหวะกดบนจอยมากที่สุด
        </p>

        {/* Solo Leveling Efficiency Loop Banner */}
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-800 bg-[#090e1a] px-3.5 py-2.5 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 shrink-0">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Solo Rotation Loop:
          </span>
          <span>
            เปิด <strong className="text-slate-100">Seal of Righteousness (Y)</strong> → Pull ด้วย{' '}
            <strong className="text-slate-100">Judgement (D-Pad Up)</strong> → กด{' '}
            <strong className="text-slate-100">Holy Strike (B, Lv 6+)</strong> สลับฟัน 2H → ปล่อย{' '}
            <strong className="text-slate-100">FiveSecondRule</strong> เด้ง Mana → ปิดท้ายด้วย{' '}
            <strong className="text-slate-100">Holy Light [@player] (LT+A)</strong>
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-2.5 border-b border-slate-800/80 bg-[#0f1729] px-5 py-3.5 lg:flex-row lg:items-center lg:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterButtons.map((btn) => {
            const active = categoryFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                data-testid={`keybind-filter-${btn.id}`}
                onClick={() => setCategoryFilter(btn.id)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  active
                    ? 'border-blue-500/60 bg-blue-600/25 text-blue-200'
                    : 'border-slate-800 bg-[#090e1a] text-slate-300 hover:border-slate-700 hover:text-slate-100'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="solo-keybind-search" className="sr-only">
            Search Lv 1-20 Paladin keybinds
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="solo-keybind-search"
            data-testid="solo-keybind-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาสกิล เช่น Seal, Judgement, Holy Light..."
            className="w-full rounded-lg border border-slate-800 bg-[#090e1a] py-1.5 pl-8 pr-8 text-xs text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear keybind search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-100"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Keybind Mapping Rows */}
      {visibleKeybinds.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
          <SearchX className="h-8 w-8 text-slate-500" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-slate-200">
            ไม่พบสกิลหรือปุ่มที่ตรงกับคำค้นหา
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setSearchQuery('');
            }}
            className="mt-3 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-slate-800/80">
          {visibleKeybinds.map((kb) => {
            const catMeta = CATEGORY_BADGE_MAP[kb.category];
            return (
              <li
                key={kb.id}
                data-testid={`solo-keybind-${kb.id}`}
                className="space-y-2 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:px-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-100">
                      {kb.spellName}
                    </h3>
                    <span className="font-mono-code text-xs text-amber-300">
                      {kb.unlockLevel}
                    </span>
                  </div>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-[0.7rem] font-semibold ${catMeta.className}`}
                  >
                    {catMeta.label}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <span className="font-mono-code font-semibold text-amber-200">
                    Gamepad: {kb.gamepadBind}
                  </span>
                  <span className="font-mono-code text-slate-400">
                    {kb.actionBarSlot}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {kb.soloRotationNote}
                </p>

                <p className="text-xs leading-relaxed text-emerald-300/90">
                  Mana &amp; Efficiency: {kb.manaTip}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
