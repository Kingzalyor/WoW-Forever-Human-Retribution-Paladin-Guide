import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Clock,
  Compass,
  Gamepad2,
  Layers,
  Shield,
  Terminal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PrepData } from '../data/prepData';
import {
  CURRENT_PATCH,
  buildPrepDonutData,
  estimateTimeToAdventure,
  type OverallAppStats,
} from '../utils/overviewLogic';
import type { ParseBackupResult } from '../utils/backupLogic';
import { JsonBackupPanel } from './JsonBackupPanel';
import { PrepProgressDonutChart } from './PrepProgressDonutChart';
import type { AppPage } from './TopNavBar';

interface OverviewPageProps {
  meta: PrepData['app_meta'];
  overallStats: OverallAppStats;
  customCvarsCount: number;
  totalCvarsCount: number;
  onSelectPage: (page: AppPage) => void;
  onExportJson: () => void;
  onImportJsonText: (rawText: string) => ParseBackupResult;
}

const PALADIN_HERO_SRC = '/src/assets/images/paladin_forever_hero_1795768411267.jpg';

const MODULE_META: Record<
  'prep' | 'lore' | 'lv1to5',
  {
    description: string;
    actionLabel: string;
    icon: typeof CheckSquare;
  }
> = {
  prep: {
    description:
      'เตรียมสร้างตัวละคร, Bank Alt หน้า Auction House, ตั้งค่า GameSir Nova 2 Lite + CVars (Ping ~150 ms) และแผนระยะยาว',
    actionLabel: 'Open Prep Checklist',
    icon: CheckSquare,
  },
  lore: {
    description:
      'อ่านประวัติศาสตร์จักรวาล Warcraft 7 ยุคตั้งแต่กำเนิด Light & Void จนถึงวันที่ Human Paladin เริ่มต้นใน WoW: Forever',
    actionLabel: 'Open Warcraft Lore',
    icon: BookOpen,
  },
  lv1to5: {
    description:
      'คู่มือเดินเควสต์ Northshire Valley (Lv. 1–5) แบบไม่สปอยล์ พร้อมเตือน Spoken Places, Chronicle Journal และ Missables',
    actionLabel: 'Open Lv 1–5 Guide',
    icon: Compass,
  },
};

export function OverviewPage({
  meta,
  overallStats,
  customCvarsCount,
  totalCvarsCount,
  onSelectPage,
  onExportJson,
  onImportJsonText,
}: OverviewPageProps) {
  const [imgError, setImgError] = useState(false);

  const prepModule = overallStats.modules.find((m) => m.id === 'prep');
  const loreModule = overallStats.modules.find((m) => m.id === 'lore');
  const levelingModule = overallStats.modules.find((m) => m.id === 'lv1to5');
  const timeEstimate = useMemo(
    () =>
      estimateTimeToAdventure(
        prepModule?.completed ?? 0,
        prepModule?.total ?? 23
      ),
    [prepModule?.completed, prepModule?.total]
  );
  const prepDonutData = useMemo(
    () =>
      buildPrepDonutData(
        prepModule?.completed ?? 0,
        prepModule?.total ?? 23
      ),
    [prepModule?.completed, prepModule?.total]
  );

  return (
    <div className="space-y-8">
      {/* Hero Overview: Game & Patch + Overall App Progress + Large Paladin & Ashbringer Art */}
      <section
        aria-label="Application Overview and Hero Artwork"
        className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-7"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Title, Patch Info & Total App Progress */}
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
                Human Paladin — Companion Overview
              </h1>

              <p className="text-sm leading-relaxed text-slate-300">
                ศูนย์กลางข้อมูลตัวเกม <span className="font-mono-code text-amber-200">WoW: Forever</span> แพตช์{' '}
                <span data-testid="overview-patch-inline" className="font-mono-code text-blue-300">
                  {CURRENT_PATCH}
                </span>{' '}
                โปรไฟล์ตัวละคร Human Paladin สาย Lore-Immersive Completionist และความคืบหน้าทั้งหมดของแอปในที่เดียว
              </p>
            </div>

            {/* Unified Overall App Progress */}
            <div className="rounded-xl border border-slate-800 bg-[#0c1324] p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-medium text-slate-400">
                  Total App Progress (All Pages)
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
                aria-label="Total progress across Prep Checklist, Warcraft Lore, and Lv 1 to 5 Guide"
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
                    {overallStats.totalCompleted} / {overallStats.totalItems} total completed
                  </span>
                </span>
                <span className="text-slate-400">
                  {overallStats.remainingItems} remaining
                </span>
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

      {/* Preparation Readiness: Recharts Progress Donut + Time to Adventure */}
      <section
        aria-label="Preparation Progress and Time to Adventure"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
      >
        <div className="lg:col-span-5">
          <PrepProgressDonutChart data={prepDonutData} />
        </div>

        <article
          aria-label="Time to Adventure Estimate"
          data-testid="time-to-adventure-card"
          className="flex h-full flex-col justify-between gap-5 rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Time to Adventure</span>
            </div>
            <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
              {timeEstimate.isReadyToLaunch
                ? 'Preparation Complete — Ready to Enter Northshire Valley'
                : 'Estimated Remaining Preparation Time'}
            </h2>
            <p className="text-xs leading-relaxed text-slate-300">
              คำนวณจากสัดส่วนความพร้อมใน Prep Checklist (
              <span className="font-mono-code tabular-nums text-amber-200">
                {timeEstimate.completedItems}/{timeEstimate.totalItems}
              </span>{' '}
              รายการ · {timeEstimate.completedRatioPercent}% ของเวลาเตรียมตัว{' '}
              <span className="font-mono-code tabular-nums">
                {timeEstimate.baselineTotalMinutes} min
              </span>
              )
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between text-xs tabular-nums">
              <span className="text-slate-400">Prep Checklist Ratio</span>
              <span className="font-mono-code font-medium text-blue-300">
                {timeEstimate.remainingItems} items left
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Prep checklist completion ratio for time to adventure"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={timeEstimate.completedRatioPercent}
              className="h-2.5 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900"
            >
              <div
                className={`h-full rounded-full bg-gradient-to-r from-blue-600 via-blue-400 to-amber-400 transition-[width,opacity] duration-300 ease-out ${
                  timeEstimate.completedRatioPercent === 0 ? 'opacity-0' : 'opacity-100'
                }`}
                style={{ width: `${timeEstimate.completedRatioPercent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-5 border-t border-slate-800/80 pt-4">
            <div>
              <div className="text-[11px] font-medium text-slate-400">
                Remaining Time
              </div>
              <div
                data-testid="time-to-adventure-value"
                className={`font-mono-code text-2xl font-bold tabular-nums ${
                  timeEstimate.isReadyToLaunch ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {timeEstimate.displayDuration}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectPage(timeEstimate.isReadyToLaunch ? 'lv1to5' : 'prep')
              }
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <span>
                {timeEstimate.isReadyToLaunch ? 'Start Lv 1–5 Guide' : 'Continue Prep'}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </article>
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

      {/* Section 3: App-Wide Progress Breakdown Across All Modules */}
      <section aria-label="Progress Across All App Sections" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-display text-lg font-bold tracking-wide text-amber-300 sm:text-xl">
            All App Modules &amp; Progress
          </h2>
          <span className="font-mono-code text-xs tabular-nums text-slate-400">
            4 Companion Pages · {overallStats.totalCompleted} / {overallStats.totalItems} Tracked · {totalCvarsCount} CVars
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overallStats.modules.map((mod) => {
            const metaInfo = MODULE_META[mod.id];
            const Icon = metaInfo.icon;

            return (
              <article
                key={mod.id}
                data-testid={`overview-module-${mod.id}`}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
                      <Icon className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                      <h3>{mod.title}</h3>
                    </div>
                    <span className="font-mono-code text-sm font-bold tabular-nums text-amber-300">
                      {mod.percentage}%
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label={`${mod.title} progress`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={mod.percentage}
                    className="h-2 w-full overflow-hidden rounded-full border border-slate-800 bg-slate-900"
                  >
                    <div
                      className={`h-full rounded-full bg-gradient-to-r from-blue-600 to-amber-400 transition-[width,opacity] duration-300 ease-out ${
                        mod.percentage === 0 ? 'opacity-0' : 'opacity-100'
                      }`}
                      style={{ width: `${mod.percentage}%` }}
                    />
                  </div>

                  <p className="font-mono-code text-xs tabular-nums text-slate-400">
                    {mod.completed} / {mod.total} completed
                  </p>

                  <p className="text-xs leading-relaxed text-slate-300">
                    {metaInfo.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectPage(mod.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/40 bg-blue-600/20 px-4 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
                  >
                    <span>{metaInfo.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}

          {/* CVars Console Quick-Access Card */}
          <article
            data-testid="overview-module-cvars"
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
                  <Terminal className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                  <h3>CVars Console</h3>
                </div>
                <span className="font-mono-code text-sm font-bold tabular-nums text-blue-300">
                  {totalCvarsCount}
                </span>
              </div>

              <div className="flex items-center justify-between border-y border-slate-800/80 py-2 text-xs font-mono-code tabular-nums">
                <span className="text-slate-400">Essential + Custom</span>
                <span className="text-amber-300">
                  {totalCvarsCount - customCvarsCount} + {customCvarsCount}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-300">
                คลังคำสั่ง /console แยกตามหมวด Performance, Combat &amp; Gamepad และ Interface พร้อมปุ่มคัดลอกและบันทึก Custom CVar
              </p>
            </div>

            <div className="mt-5 border-t border-slate-800/80 pt-3.5">
              <button
                type="button"
                onClick={() => onSelectPage('cvars')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-blue-500/40 bg-blue-600/20 px-4 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 whitespace-nowrap"
              >
                <span>Open CVars Console</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* JSON Backup Import / Export */}
      <JsonBackupPanel
        prepCount={prepModule?.completed ?? 0}
        loreCount={loreModule?.completed ?? 0}
        levelingCount={levelingModule?.completed ?? 0}
        customCvarsCount={customCvarsCount}
        onExportJson={onExportJson}
        onImportJsonText={onImportJsonText}
      />
    </div>
  );
}
