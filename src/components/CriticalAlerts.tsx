import { AlertTriangle, ShieldAlert } from 'lucide-react';
import type { CriticalAlert } from '../data/prepData';
import { RichText } from './RichText';

interface CriticalAlertsProps {
  alerts: CriticalAlert[];
}

export function CriticalAlerts({ alerts }: CriticalAlertsProps) {
  return (
    <section aria-labelledby="critical-alerts-heading" className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2
          id="critical-alerts-heading"
          className="font-display text-base font-bold tracking-wide text-amber-300 sm:text-xl"
        >
          Critical Rules & Missable Warnings
        </h2>
        <span className="text-xs font-medium text-slate-400 tabular-nums whitespace-nowrap shrink-0">
          {alerts.length} Essential Rules
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {alerts.map((alert) => {
          const isDanger = alert.severity === 'danger';
          return (
            <article
              key={alert.id}
              className={`rounded-xl border p-4 transition-colors ${
                isDanger
                  ? 'border-rose-500/35 bg-rose-950/20'
                  : 'border-amber-500/35 bg-amber-950/15'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    isDanger ? 'text-rose-300' : 'text-amber-300'
                  }`}
                >
                  {isDanger ? (
                    <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{isDanger ? 'CRITICAL' : 'LAUNCH RULE'}</span>
                </span>
                <span className="font-mono-code text-slate-400">{alert.id}</span>
              </div>

              <h3 className="mt-2 text-sm font-semibold leading-snug text-slate-100">
                {alert.title}
              </h3>

              <p className="mt-2 text-xs leading-[1.75] text-slate-300 sm:text-[0.8125rem]">
                <RichText text={alert.detail} />
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
