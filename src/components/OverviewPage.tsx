import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  Layers,
  Shield,
  Wrench,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PrepData } from '../data/prepData';
import {
  CURRENT_PATCH,
  buildLevelingDonutData,
  type OverallAppStats,
} from '../utils/overviewLogic';
import type { ParseBackupResult } from '../utils/backupLogic';
import { JsonBackupPanel } from './JsonBackupPanel';
import { LevelingProgressDonutChart } from './LevelingProgressDonutChart';
import type { AppPage } from './TopNavBar';

interface OverviewPageProps {
  meta: PrepData['app_meta'];
  overallStats: OverallAppStats;
  onSelectPage: (page: AppPage) => void;
  onExportJson: () => void;
  onImportJsonText: (rawText: string) => ParseBackupResult;
}

const PALADIN_HERO_SRC = '/src/assets/images/paladin_forever_hero_1795768411267.jpg';

const SECTION_CARDS: Array<{
  id: 'prep' | 'lore' | 'lv1to5';
  title: string;
  description: string;
  actionLabel: string;
  icon: typeof Wrench;
}> = [
  {
    id: 'prep',
    title: 'Setup Guide',
    description:
      'คู่มือเตรียมสร้างตัวละคร, Bank Alt หน้า Auction House, ตั้งค่า GameSir Nova 2 Lite + CVars (Ping ~150 ms), Addons และ Macros',
    actionLabel: 'Open Setup Guide',
    icon: Wrench,
  },
  {
    id: 'lore',
    title: 'Warcraft Lore',
    description:
      'อ่านประวัติศาสตร์จักรวาล Warcraft 7 ยุคตั้งแต่กำเนิด Light & Void จนถึงวันที่ Human Paladin เริ่มต้นใน WoW: Forever',
    actionLabel: 'Open Warcraft Lore',
    icon: BookOpen,
  },
  {
    id: 'lv1to5',
    title: 'Lv 1–5 Guide',
    description:
      'คู่มือเดินเควสต์ Northshire Valley (Lv. 1–5) แบบเรียงลำดับเงื่อนไขพร้อม Checklist ความคืบหน้า, Missables และ Roadmap Lv 6–15',
    actionLabel: 'Open Lv 1–5 Guide',
    icon: Compass,
  },
];

export function OverviewPage({
  meta,
  overallStats,
  onSelectPage,
  onExportJson,
  onImportJsonText,
}: OverviewPageProps) {
  const [imgError, setImgError] = useState(false);

  const levelingDonutData = useMemo(
    () =>
      buildLevelingDonutData(
        overallStats.totalCompleted,
        overallStats.totalItems,
        overallStats.readyCount
      ),
    [overallStats.totalCompleted, overallStats.totalItems, overallStats.readyCount]
  );

  return (
    <div className="space-y-8">
      {/* Hero Overview: Game & Patch + Lv 1-5 Progression + Large Paladin & Ashbringer Art */}
      <section
        aria-label="Application Overview and Hero Artwork"
        className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-7"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Title, Patch Info & Lv 1-5 Progression */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-amber-400/90">
                <span>WoW: Forever (2026)</span>
                <span aria-hidden="true" className="mx-2 text-slate-600">
                  ·
                </span>
                <span data-testid="patch-version" className="font-mono-code text-blue-300">
                  Patch {CURRENT_PATCH}
                </span>
              </p>

              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
                Human Retribution Paladin Completionist Guide
              </h1>

              <p className="text-sm leading-relaxed text-slate-300">
                ศูนย์กลางข้อมูลตัวเกม <span className="font-mono-code text-amber-200">World of Warcraft: Forever (2026)</span> แพตช์{' '}
                <span data-testid="overview-patch-inline" className="font-mono-code text-blue-300">
                  {CURRENT_PATCH}
                </span>{' '}
                โปรไฟล์ตัวละคร Human Paladin สาย Lore-Immersive Completionist และการติดตามความคืบหน้าช่วง Northshire Valley (Lv 1–5)
              </p>
            </div>

            {/* Progression strictly linked to Lv 1-5 Guide */}
            <div
              data-testid="overview-lv1to5-progress"
              className="rounded-xl border border-slate-800 bg-[#0c1324] p-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium text-slate-400">
                  Lv 1–5 Guide Progression
                </span>
                <span
                  data-testid="overview-total-percentage"
                  className="font-mono-code text-2xl font-bold tabular-nums text-amber-300"
                >
                  {overallStats.percentage}%
                </span>
              </div>

              <div
                role="progressbar"
                aria-label="Lv 1 to 5 Guide progression"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={overallStats.percentage}
                className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900"
              >
                <div
                  className={`h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-amber-400 transition-[width,opacity] duration-300 ease-out ${
                    overallStats.percentage === 0 ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{ width: `${overallStats.percentage}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs text-slate-300 tabular-nums">
                <span
                  data-testid="overview-total-counter"
                  className="inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>
                    {overallStats.totalCompleted} / {overallStats.totalItems} steps done ({overallStats.readyCount} ready)
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectPage('lv1to5')}
                  className="text-blue-300 hover:text-amber-300 transition-colors underline underline-offset-2"
                >
                  Open Lv 1–5
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Large 16:9 Full-Body Paladin + Ashbringer Showcase */}
          <div className="lg:col-span-7 flex items-center">
            <figure className="aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0c1324]">
              {!imgError ? (
                <img
                  src={PALADIN_HERO_SRC}
                  alt="World of Warcraft Forever — Full-body Human Retribution Paladin wielding Ashbringer in gold-trimmed blue and white Alliance plate armor outside Northshire Abbey"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-b from-blue-950/60 to-[#0c1324] p-4 text-center">
                  <Shield className="h-10 w-10 text-amber-400" aria-hidden="true" />
                  <span className="text-xs font-semibold text-slate-200">
                    Human Retribution Paladin · Ashbringer
                  </span>
                </div>
              )}
            </figure>
          </div>
        </div>
      </section>

      {/* Lv 1-5 Progression: Recharts Donut */}
      <section aria-label="Lv 1 to 5 Progression Chart" className="max-w-md">
        <LevelingProgressDonutChart data={levelingDonutData} />
      </section>

      {/* Section 2: Game Patch Specs & Character Profile */}
      <section
        aria-label="Game Version and Character Overview"
        className="grid grid-cols-1 gap-6 lg:grid-cols-2"
      >
        {/* Game & Current Patch Overview */}
        <div className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6">
          <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3.5">
            <Layers className="h-4 w-4 text-blue-300 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
              Game &amp; Patch Overview
            </h2>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-400">Current Patch</dt>
              <dd
                data-testid="overview-patch-card-value"
                className="font-mono-code text-sm font-semibold tabular-nums text-amber-300"
              >
                {CURRENT_PATCH}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-400">Server Ruleset</dt>
              <dd className="text-sm font-medium text-slate-100">
                PvE (Normal / Roleplay RP)
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-400">Experience Preset</dt>
              <dd className="text-sm font-medium text-slate-100">
                Enhanced (One-Bag, HD Models, Transmog)
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-400">Network Target</dt>
              <dd className="font-mono-code text-sm font-medium tabular-nums text-blue-300">
                {meta.profile.network_target} (SpellQueue 250 ms)
              </dd>
            </div>
            <div className="space-y-1 sm:col-span-2 border-t border-slate-800/80 pt-3.5">
              <dt className="text-xs font-medium text-slate-400">Forever Core Systems</dt>
              <dd className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Chronicle Journal (บันทึกทุกเควสต์และ Mob ตัวแรก), Spoken Places + DialogueUI, Cooking (+5% XP) &amp; Basic Campfire, และระบบ Account-Wide Legacy System (เก็บได้ 29 แต้ม เล่นตัวเดียวครบ 100%)
              </dd>
            </div>
          </dl>
        </div>

        {/* Character & Controller Overview */}
        <div className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6">
          <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3.5">
            <Gamepad2 className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
              Character &amp; Controller Profile
            </h2>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-400">Main Character</dt>
              <dd className="text-sm font-medium text-slate-100">
                {meta.profile.main_character}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-xs font-medium text-slate-400">Bank Alt</dt>
              <dd className="text-sm font-medium text-slate-100">
                {meta.profile.alt_character}
              </dd>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <dt className="text-xs font-medium text-slate-400">Hardware &amp; Gamepad UI</dt>
              <dd className="text-sm font-medium text-slate-100">
                {meta.profile.hardware_and_ui}
              </dd>
            </div>
            <div className="space-y-1 sm:col-span-2 border-t border-slate-800/80 pt-3.5">
              <dt className="text-xs font-medium text-slate-400">Playstyle &amp; Quest Policy</dt>
              <dd className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                Lore-Immersive Completionist: เคลียร์เควสต์ให้ครบทั้งโซนโดยเริ่มจากเควสต์ที่เลเวลน้อยที่สุดก่อน ตรวจไอเทมเริ่มเควสต์ตลอดทาง และตั้งชื่อหน้า (First Name) ไม่ซ้ำกันเพื่อความปลอดภัยของระบบจดหมายและ Auction House
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Section 3: Guide Sections (Only Lv 1-5 Guide tracks progression) */}
      <section aria-label="Companion Guide Sections" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-display text-lg font-bold tracking-wide text-amber-300 sm:text-xl">
            Companion Guide Sections
          </h2>
          <span className="font-mono-code text-xs tabular-nums text-slate-400">
            Progression tracked in Lv 1–5 Guide ({overallStats.totalCompleted} / {overallStats.totalItems})
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SECTION_CARDS.map((card) => {
            const Icon = card.icon;
            const isLeveling = card.id === 'lv1to5';

            return (
              <article
                key={card.id}
                data-testid={`overview-module-${card.id}`}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
                      <Icon className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                      <h3>{card.title}</h3>
                    </div>
                    {isLeveling && (
                      <span className="font-mono-code text-sm font-bold tabular-nums text-amber-300">
                        {overallStats.percentage}%
                      </span>
                    )}
                  </div>

                  {isLeveling && (
                    <>
                      <div
                        role="progressbar"
                        aria-label="Lv 1–5 Guide progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={overallStats.percentage}
                        className="h-2 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900"
                      >
                        <div
                          className={`h-full rounded-full bg-gradient-to-r from-blue-600 to-amber-400 transition-[width,opacity] duration-300 ease-out ${
                            overallStats.percentage === 0 ? 'opacity-0' : 'opacity-100'
                          }`}
                          style={{ width: `${overallStats.percentage}%` }}
                        />
                      </div>

                      <p className="font-mono-code text-xs tabular-nums text-slate-400">
                        {overallStats.totalCompleted} / {overallStats.totalItems} steps completed
                      </p>
                    </>
                  )}

                  <p className="text-xs leading-relaxed text-slate-300">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectPage(card.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/40 bg-blue-600/20 px-4 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
                  >
                    <span>{card.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* JSON Backup Import / Export */}
      <JsonBackupPanel
        levelingCount={overallStats.totalCompleted}
        levelingTotal={overallStats.totalItems}
        onExportJson={onExportJson}
        onImportJsonText={onImportJsonText}
      />
    </div>
  );
}
