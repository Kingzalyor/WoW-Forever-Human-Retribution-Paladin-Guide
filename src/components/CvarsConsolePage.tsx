import {
  Copy,
  Gauge,
  Layout,
  Plus,
  Search,
  SearchX,
  Swords,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import {
  CVAR_CATEGORIES,
  ESSENTIAL_CVARS,
  type CvarCategory,
  type CvarEntry,
} from '../data/cvarsData';
import type { ParseBackupResult } from '../utils/backupLogic';
import {
  filterCvars,
  formatCommandsForCopy,
  type CvarFilterCategory,
} from '../utils/cvarsLogic';
import { JsonBackupPanel } from './JsonBackupPanel';

interface CvarsConsolePageProps {
  customCvars: CvarEntry[];
  onAddCustomCvar: (input: {
    category: CvarCategory;
    command: string;
    description: string;
  }) => boolean;
  onRemoveCustomCvar: (id: string) => void;
  onCopyCommand: (text: string) => void;
  prepCount: number;
  loreCount: number;
  levelingCount: number;
  onExportJson: () => void;
  onImportJsonText: (rawText: string) => ParseBackupResult;
}

export function CvarsConsolePage({
  customCvars,
  onAddCustomCvar,
  onRemoveCustomCvar,
  onCopyCommand,
  prepCount,
  loreCount,
  levelingCount,
  onExportJson,
  onImportJsonText,
}: CvarsConsolePageProps) {
  const [categoryFilter, setCategoryFilter] = useState<CvarFilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [newCategory, setNewCategory] = useState<CvarCategory>('performance');
  const [newCommand, setNewCommand] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const allCvars = useMemo(
    () => [...ESSENTIAL_CVARS, ...customCvars],
    [customCvars]
  );

  const filteredCvars = useMemo(
    () => filterCvars(allCvars, categoryFilter, searchQuery),
    [allCvars, categoryFilter, searchQuery]
  );

  const categoryTabs: { id: CvarFilterCategory; label: string; count: number }[] = useMemo(
    () => [
      { id: 'all', label: 'All', count: allCvars.length },
      {
        id: 'performance',
        label: 'Performance',
        count: allCvars.filter((c) => c.category === 'performance').length,
      },
      {
        id: 'combat',
        label: 'Combat',
        count: allCvars.filter((c) => c.category === 'combat').length,
      },
      {
        id: 'interface',
        label: 'Interface',
        count: allCvars.filter((c) => c.category === 'interface').length,
      },
    ],
    [allCvars]
  );

  const visibleGroups = useMemo(
    () =>
      CVAR_CATEGORIES.map((cat) => ({
        ...cat,
        items: filteredCvars.filter((item) => item.category === cat.id),
      })).filter((group) => group.items.length > 0),
    [filteredCvars]
  );

  const handleSubmitCustom = (e: FormEvent) => {
    e.preventDefault();
    if (!newCommand.trim()) {
      setFormError('กรุณากรอกคำสั่ง CVar เช่น SpellQueueWindow 250 หรือ /console maxFPS 120');
      return;
    }
    const added = onAddCustomCvar({
      category: newCategory,
      command: newCommand,
      description: newDescription,
    });
    if (added) {
      setNewCommand('');
      setNewDescription('');
      setFormError(null);
    } else {
      setFormError('คำสั่งไม่ถูกต้อง กรุณาระบุชื่อ CVar ที่ต้องการ');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-xl border border-slate-800 bg-[#111a2e] p-5 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-medium tracking-wide text-amber-400/90">
              <span>Client Configuration</span>
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="text-blue-300">WoW Forever · Patch 1.60.1.71139</span>
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl text-balance">
              CVars Console &amp; Quick Config
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              ศูนย์รวมคำสั่ง <code className="font-mono-code rounded bg-slate-800/80 px-1.5 py-px text-amber-300">/console</code> ที่จำเป็นสำหรับปรับแต่งไคลเอนต์ แยกตามหมวด Performance, Combat และ Interface เพื่อคัดลอกไปวางในช่องแชทได้ทันที
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <span className="font-mono-code text-xs tabular-nums text-slate-400">
              {ESSENTIAL_CVARS.length} Essential · {customCvars.length} Custom
            </span>
            <button
              type="button"
              disabled={filteredCvars.length === 0}
              onClick={() => onCopyCommand(formatCommandsForCopy(filteredCvars))}
              data-testid="copy-all-cvars-button"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Copy All ({filteredCvars.length})</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Search + Custom CVar Form */}
      <section aria-label="Filter and Add Console Commands" className="space-y-4">
        <div className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-[#111a2e] p-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter CVars by function"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#090e1a] p-1 self-start sm:self-auto"
          >
            {categoryTabs.map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono-code tabular-nums text-[0.7rem] ${
                      active ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex-1 sm:max-w-xs">
            <label htmlFor="cvars-search" className="sr-only">
              Search console commands or descriptions
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="cvars-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหา CVar, /console, FPS, GamePad..."
              className="w-full rounded-lg border border-slate-700/80 bg-[#090e1a] py-2 pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear CVar search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Add Custom CVar Form */}
        <form
          onSubmit={handleSubmitCustom}
          className="rounded-xl border border-slate-800 bg-[#111a2e] p-4 sm:px-5"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="md:col-span-2">
              <label
                htmlFor="custom-cvar-category"
                className="mb-1 block text-xs font-medium text-slate-400"
              >
                Category
              </label>
              <select
                id="custom-cvar-category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as CvarCategory)}
                className="w-full rounded-lg border border-slate-700/80 bg-[#090e1a] px-3 py-2 text-xs font-medium text-slate-100 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              >
                <option value="performance">Performance</option>
                <option value="combat">Combat</option>
                <option value="interface">Interface</option>
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="custom-cvar-command"
                className="mb-1 block text-xs font-medium text-slate-400"
              >
                Console Command
              </label>
              <input
                id="custom-cvar-command"
                type="text"
                value={newCommand}
                onChange={(e) => {
                  setNewCommand(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="/console gxVSync 0"
                className="font-mono-code w-full rounded-lg border border-slate-700/80 bg-[#090e1a] px-3 py-2 text-xs text-amber-300 placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              />
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="custom-cvar-note"
                className="mb-1 block text-xs font-medium text-slate-400"
              >
                Note (Optional)
              </label>
              <input
                id="custom-cvar-note"
                type="text"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="เช่น ปิด VSync ลดอาการหน่วงภาพ"
                className="w-full rounded-lg border border-slate-700/80 bg-[#090e1a] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Add CVar</span>
              </button>
            </div>
          </div>

          {formError && (
            <p role="alert" className="mt-2 text-xs text-rose-300">
              {formError}
            </p>
          )}
        </form>
      </section>

      {/* Grouped CVars List */}
      {visibleGroups.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#111a2e] px-6 py-12 text-center">
          <SearchX className="h-9 w-9 text-slate-500" aria-hidden="true" />
          <h2 className="mt-3 text-base font-semibold text-slate-100">
            ไม่พบคำสั่ง CVar ที่ตรงกับเงื่อนไข
          </h2>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            ลองเปลี่ยนหมวดหมู่หรือล้างคำค้นหาเพื่อแสดงคำสั่งทั้งหมด
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setSearchQuery('');
            }}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleGroups.map((group) => {
            const Icon =
              group.id === 'performance'
                ? Gauge
                : group.id === 'combat'
                  ? Swords
                  : Layout;
            const iconColor =
              group.id === 'performance'
                ? 'text-blue-300'
                : group.id === 'combat'
                  ? 'text-amber-400'
                  : 'text-emerald-300';

            return (
              <section
                key={group.id}
                data-testid={`cvar-group-${group.id}`}
                aria-label={group.title}
                className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
              >
                <div className="flex flex-col gap-3 border-b border-slate-800/90 bg-[#141f36] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
                      <h2 className="font-display text-base font-bold text-slate-100 sm:text-lg">
                        {group.title}
                      </h2>
                    </div>
                    <p className="text-xs text-slate-400">{group.subtitle}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono-code text-xs tabular-nums text-slate-400">
                      {group.items.length} commands
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyCommand(formatCommandsForCopy(group.items))}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0c1324] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-400/60 hover:text-amber-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy Group</span>
                    </button>
                  </div>
                </div>

                <ul className="divide-y divide-slate-800/80">
                  {group.items.map((item) => (
                    <li
                      key={item.id}
                      data-testid={`cvar-item-${item.id}`}
                      className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-slate-100">
                            {item.cvarName}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span className="font-mono-code tabular-nums text-blue-300">
                            Value: {item.recommendedValue}
                          </span>
                          {item.isCustom && (
                            <>
                              <span aria-hidden="true" className="text-slate-600">
                                ·
                              </span>
                              <span className="font-medium text-emerald-300">Custom</span>
                            </>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <Terminal className="h-3.5 w-3.5 shrink-0 text-amber-400/80" aria-hidden="true" />
                          <code className="font-mono-code break-all text-xs font-medium text-amber-300 sm:text-sm">
                            {item.command}
                          </code>
                        </div>

                        <p className="text-xs leading-relaxed text-slate-300">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={() => onRemoveCustomCvar(item.id)}
                            aria-label={`Remove custom command ${item.cvarName}`}
                            className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-[#090e1a] p-2 text-slate-400 transition-colors hover:border-rose-500/50 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onCopyCommand(item.command)}
                          aria-label={`Copy ${item.command}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-600/20 px-3.5 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                        >
                          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Copy</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}

      {/* JSON File Backup Import / Export */}
      <JsonBackupPanel
        prepCount={prepCount}
        loreCount={loreCount}
        levelingCount={levelingCount}
        customCvarsCount={customCvars.length}
        onExportJson={onExportJson}
        onImportJsonText={onImportJsonText}
      />
    </div>
  );
}
