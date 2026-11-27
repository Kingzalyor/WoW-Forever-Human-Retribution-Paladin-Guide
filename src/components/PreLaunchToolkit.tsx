import { Check, Copy, Gamepad2, Package, Terminal } from 'lucide-react';
import { useState } from 'react';
import {
  CONTROLLER_BINDINGS,
  ESSENTIAL_ADDONS,
  PALADIN_MACROS,
} from '../data/prepData';

type ToolkitTab = 'addons' | 'controller' | 'macros';

interface PreLaunchToolkitProps {
  onCopyCommand: (text: string) => void;
}

export function PreLaunchToolkit({ onCopyCommand }: PreLaunchToolkitProps) {
  const [activeTab, setActiveTab] = useState<ToolkitTab>('addons');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    onCopyCommand(text);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const tabs: { id: ToolkitTab; label: string; count: number; icon: typeof Package }[] = [
    { id: 'addons', label: 'Addons', count: ESSENTIAL_ADDONS.length, icon: Package },
    { id: 'controller', label: 'Controller Map', count: CONTROLLER_BINDINGS.length, icon: Gamepad2 },
    { id: 'macros', label: 'Paladin Macros', count: PALADIN_MACROS.length, icon: Terminal },
  ];

  return (
    <section
      aria-label="Pre-Launch Toolkit: Addons, Controller Layout, and Paladin Macros"
      data-testid="prelaunch-toolkit"
      className="overflow-hidden rounded-xl border border-slate-800 bg-[#111a2e]"
    >
      {/* Header + Segmented Switcher */}
      <div className="flex flex-col gap-4 border-b border-slate-800/90 bg-[#141f36] px-5 py-4 lg:flex-row lg:items-center lg:justify-between sm:px-6">
        <div className="min-w-0 space-y-1">
          <h2 className="font-display text-base font-bold tracking-wide text-amber-300 sm:text-lg">
            Essential Addons, Controller Map &amp; Paladin Macros
          </h2>
          <p className="text-xs text-slate-300 sm:text-sm">
            คลัง Addon ที่ต้องใช้, ผังปุ่ม GameSir Nova 2 Lite (L4/R4 + ABXY Lock) และ Macro สำหรับคัดลอกเข้าเกมทันที
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pre-launch reference sections"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-lg border border-slate-800 bg-[#090e1a] p-1 self-start lg:self-auto shrink-0"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
      </div>

      {/* Tab Panel Content (Flat Hairline Dividers, Zero Card-in-Card) */}
      {activeTab === 'addons' && (
        <ul className="divide-y divide-slate-800/80" data-testid="toolkit-panel-addons">
          {ESSENTIAL_ADDONS.map((addon) => (
            <li
              key={addon.id}
              className="flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:flex-row sm:items-start sm:justify-between sm:gap-6 sm:px-6"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-slate-100 text-sm">
                    {addon.name}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-300">{addon.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-amber-300/90">{addon.priority}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {addon.purpose}
                </p>
                <p className="text-xs leading-relaxed text-slate-400">
                  Setup: {addon.setupNote}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {activeTab === 'controller' && (
        <ul className="divide-y divide-slate-800/80" data-testid="toolkit-panel-controller">
          {CONTROLLER_BINDINGS.map((slot) => (
            <li
              key={slot.id}
              className="space-y-1.5 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:px-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-mono-code font-semibold text-amber-300 text-sm">
                  {slot.input}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-blue-300">{slot.mode}</span>
              </div>
              <p className="text-xs font-semibold text-slate-100 sm:text-sm">
                {slot.assignment}
              </p>
              <p className="text-xs leading-relaxed text-slate-300">
                {slot.rationale}
              </p>
            </li>
          ))}
        </ul>
      )}

      {activeTab === 'macros' && (
        <ul className="divide-y divide-slate-800/80" data-testid="toolkit-panel-macros">
          {PALADIN_MACROS.map((entry) => {
            const isCopied = copiedId === entry.id;
            return (
              <li
                key={entry.id}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[#152038]/55 sm:flex-row sm:items-start sm:justify-between sm:px-6"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-slate-100 text-sm">
                      {entry.title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-code text-amber-300">
                      {entry.unlockStage}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-blue-300">{entry.slotSuggestion}</span>
                  </div>

                  <pre className="font-mono-code overflow-x-auto rounded-lg border border-slate-800 bg-[#090e1a] px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                    {entry.code}
                  </pre>

                  <p className="text-xs leading-relaxed text-slate-300">
                    {entry.explanation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(entry.id, entry.code)}
                  aria-label={`Copy macro ${entry.title}`}
                  className="inline-flex items-center gap-1.5 self-start rounded-lg border border-blue-500/40 bg-blue-600/20 px-3.5 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-blue-600/35 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Macro</span>
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
