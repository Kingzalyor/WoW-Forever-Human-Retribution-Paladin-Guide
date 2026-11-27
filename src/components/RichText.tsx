import { AlertTriangle, MapPin, Terminal } from 'lucide-react';
import { useMemo } from 'react';
import { findLoreTooltipForToken } from '../utils/loreTooltipLogic';
import { parseRichTokens } from '../utils/prepLogic';
import { useLoreTooltip } from './LoreTooltipProvider';

interface RichTextProps {
  text: string;
  isCompleted?: boolean;
  enableLoreTooltips?: boolean;
}

export function RichText({
  text,
  isCompleted = false,
  enableLoreTooltips = false,
}: RichTextProps) {
  const tokens = useMemo(() => parseRichTokens(text), [text]);
  const loreTooltip = useLoreTooltip();

  return (
    <span>
      {tokens.map((token, idx) => {
        if (token.kind === 'coord') {
          return (
            <span
              key={idx}
              className={`font-mono-code inline-flex items-center gap-1 rounded border px-1.5 py-px text-[0.82em] font-medium align-baseline ${
                isCompleted
                  ? 'border-slate-700 bg-slate-900/60 text-slate-400'
                  : 'border-blue-500/40 bg-blue-950/70 text-blue-200'
              }`}
            >
              <MapPin className="h-3 w-3 shrink-0 text-amber-400" aria-hidden="true" />
              <span>{token.value}</span>
            </span>
          );
        }

        if (token.kind === 'warning') {
          const loreEntry =
            enableLoreTooltips && loreTooltip
              ? findLoreTooltipForToken(token.value)
              : null;

          if (loreEntry && loreTooltip) {
            return (
              <button
                key={idx}
                type="button"
                data-testid="lore-tooltip-trigger"
                data-lore-term={loreEntry.term}
                aria-expanded={loreTooltip.activeEntryId === loreEntry.id}
                onMouseEnter={(e) => loreTooltip.openOnHover(loreEntry, e.currentTarget)}
                onMouseLeave={() => loreTooltip.scheduleClose()}
                onFocus={(e) => loreTooltip.openOnHover(loreEntry, e.currentTarget)}
                onBlur={() => loreTooltip.scheduleClose()}
                onClick={(e) => {
                  e.stopPropagation();
                  loreTooltip.togglePin(loreEntry, e.currentTarget);
                }}
                className={`font-mono-code inline-flex items-center gap-1 rounded border px-1.5 py-px text-[0.82em] font-semibold align-baseline underline decoration-dotted underline-offset-2 transition-colors cursor-help focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isCompleted
                    ? 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-rose-400/50 hover:text-rose-200'
                    : 'border-rose-500/55 bg-rose-950/75 text-rose-200 hover:border-rose-400 hover:bg-rose-900/70'
                }`}
              >
                <AlertTriangle className="h-3 w-3 shrink-0 text-rose-400" aria-hidden="true" />
                <span>{token.value}</span>
              </button>
            );
          }

          return (
            <span
              key={idx}
              className={`font-mono-code inline-flex items-center gap-1 rounded border px-1.5 py-px text-[0.82em] font-semibold align-baseline ${
                isCompleted
                  ? 'border-slate-700 bg-slate-900/60 text-slate-400'
                  : 'border-rose-500/45 bg-rose-950/75 text-rose-200'
              }`}
            >
              <AlertTriangle className="h-3 w-3 shrink-0 text-rose-400" aria-hidden="true" />
              <span>{token.value}</span>
            </span>
          );
        }

        if (token.kind === 'code') {
          return (
            <code
              key={idx}
              className={`font-mono-code inline-flex items-center gap-1 rounded border px-1.5 py-px text-[0.82em] font-medium align-baseline ${
                isCompleted
                  ? 'border-slate-700 bg-slate-900/60 text-slate-400'
                  : 'border-amber-500/35 bg-slate-900 text-amber-300'
              }`}
            >
              <Terminal className="h-3 w-3 shrink-0 text-amber-400/80" aria-hidden="true" />
              <span>{token.value}</span>
            </code>
          );
        }

        if (token.kind === 'term') {
          const loreEntry =
            enableLoreTooltips && loreTooltip
              ? findLoreTooltipForToken(token.value)
              : null;

          if (loreEntry && loreTooltip) {
            return (
              <button
                key={idx}
                type="button"
                data-testid="lore-tooltip-trigger"
                data-lore-term={loreEntry.term}
                aria-expanded={loreTooltip.activeEntryId === loreEntry.id}
                onMouseEnter={(e) => loreTooltip.openOnHover(loreEntry, e.currentTarget)}
                onMouseLeave={() => loreTooltip.scheduleClose()}
                onFocus={(e) => loreTooltip.openOnHover(loreEntry, e.currentTarget)}
                onBlur={() => loreTooltip.scheduleClose()}
                onClick={(e) => {
                  e.stopPropagation();
                  loreTooltip.togglePin(loreEntry, e.currentTarget);
                }}
                className={`font-mono-code inline rounded px-1 py-px text-[0.86em] font-medium border-b border-dotted transition-colors cursor-help focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isCompleted
                    ? 'border-amber-500/40 bg-slate-800/45 text-slate-300 hover:border-amber-400 hover:text-amber-200'
                    : 'border-amber-400/75 bg-slate-800/85 text-amber-200 hover:border-amber-300 hover:bg-amber-500/15 hover:text-amber-100'
                }`}
              >
                {token.value}
              </button>
            );
          }

          return (
            <span
              key={idx}
              className={`font-mono-code rounded px-1 py-px text-[0.86em] font-medium ${
                isCompleted
                  ? 'bg-slate-800/40 text-slate-400'
                  : 'bg-slate-800/80 text-amber-200/95'
              }`}
            >
              {token.value}
            </span>
          );
        }

        return <span key={idx}>{token.value}</span>;
      })}
    </span>
  );
}
