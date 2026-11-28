import { BookOpen, MapPin, Sparkles, X } from 'lucide-react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  LORE_GLOSSARY_CATEGORY_LABELS,
  LORE_GLOSSARY_ENTRIES,
  type LoreGlossaryEntry,
} from '../data/loreGlossaryData';
import { parseGlossarySegments } from '../utils/loreGlossaryLogic';

interface ActiveGlossaryState {
  entry: LoreGlossaryEntry;
  triggerEl: HTMLElement;
  pinned: boolean;
}

interface PopoverCoords {
  top: number;
  left: number;
  width: number;
  placement: 'top' | 'bottom';
  ready: boolean;
}

interface GlossaryTooltipContextValue {
  activeEntryId: string | null;
  activeTriggerEl: HTMLElement | null;
  openOnHover: (entry: LoreGlossaryEntry, triggerEl: HTMLElement) => void;
  togglePin: (entry: LoreGlossaryEntry, triggerEl: HTMLElement) => void;
  scheduleClose: () => void;
  cancelClose: () => void;
  closeTooltip: () => void;
}

const GlossaryTooltipContext = createContext<GlossaryTooltipContextValue | null>(null);

export function GlossaryTooltipProvider({ children }: { children: ReactNode }) {
  const [activeState, setActiveState] = useState<ActiveGlossaryState | null>(null);
  const [coords, setCoords] = useState<PopoverCoords>({
    top: -9999,
    left: -9999,
    width: 340,
    placement: 'top',
    ready: false,
  });

  const popoverRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeTooltip = useCallback(() => {
    cancelClose();
    setActiveState(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveState((prev) => {
        if (!prev || prev.pinned) return prev;
        return null;
      });
    }, 150);
  }, [cancelClose]);

  const openOnHover = useCallback(
    (entry: LoreGlossaryEntry, triggerEl: HTMLElement) => {
      cancelClose();
      setActiveState((prev) => {
        if (prev?.pinned && prev.triggerEl !== triggerEl) {
          return prev;
        }
        return {
          entry,
          triggerEl,
          pinned: prev?.triggerEl === triggerEl ? prev.pinned : false,
        };
      });
    },
    [cancelClose]
  );

  const togglePin = useCallback(
    (entry: LoreGlossaryEntry, triggerEl: HTMLElement) => {
      cancelClose();
      setActiveState((prev) => {
        if (prev && prev.triggerEl === triggerEl && prev.pinned) {
          return null;
        }
        return {
          entry,
          triggerEl,
          pinned: true,
        };
      });
    },
    [cancelClose]
  );

  const recomputePosition = useCallback(() => {
    if (!activeState) return;
    const trigger = activeState.triggerEl;
    if (!trigger.isConnected) {
      setActiveState(null);
      return;
    }

    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const margin = 12;
    const targetWidth = Math.min(350, Math.max(240, viewportW - margin * 2));
    const triggerRect = trigger.getBoundingClientRect();
    const measuredHeight = popoverRef.current?.offsetHeight ?? 200;

    let left = triggerRect.left + triggerRect.width / 2 - targetWidth / 2;
    if (left < margin) left = margin;
    if (left + targetWidth > viewportW - margin) {
      left = Math.max(margin, viewportW - targetWidth - margin);
    }

    const spaceAbove = triggerRect.top - margin;
    const spaceBelow = viewportH - triggerRect.bottom - margin;
    const gap = 10;

    let placement: 'top' | 'bottom' = 'top';
    let top = triggerRect.top - measuredHeight - gap;

    if (spaceAbove < measuredHeight + gap && spaceBelow >= spaceAbove) {
      placement = 'bottom';
      top = triggerRect.bottom + gap;
    }

    if (top < margin) top = margin;
    if (top + measuredHeight > viewportH - margin) {
      top = Math.max(margin, viewportH - measuredHeight - margin);
    }

    setCoords({
      top: Math.round(top),
      left: Math.round(left),
      width: targetWidth,
      placement,
      ready: true,
    });
  }, [activeState]);

  useLayoutEffect(() => {
    if (!activeState) {
      setCoords((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    recomputePosition();
  }, [activeState, recomputePosition]);

  useEffect(() => {
    if (!activeState) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeTooltip();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (activeState.triggerEl.contains(target)) return;
      if (popoverRef.current?.contains(target)) return;
      closeTooltip();
    };

    const handleViewportChange = () => {
      if (!activeState.pinned) {
        closeTooltip();
      } else {
        recomputePosition();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('scroll', handleViewportChange, true);
    window.addEventListener('resize', recomputePosition);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleViewportChange, true);
      window.removeEventListener('resize', recomputePosition);
    };
  }, [activeState, closeTooltip, recomputePosition]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const contextValue: GlossaryTooltipContextValue = {
    activeEntryId: activeState?.entry.id ?? null,
    activeTriggerEl: activeState?.triggerEl ?? null,
    openOnHover,
    togglePin,
    scheduleClose,
    cancelClose,
    closeTooltip,
  };

  const popoverNode =
    activeState && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={popoverRef}
            role="tooltip"
            data-testid="chronicle-lore-popup"
            data-placement={coords.placement}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{
              top: `${coords.top}px`,
              left: `${coords.left}px`,
              width: `${coords.width}px`,
            }}
            className={`fixed z-50 rounded-xl border border-amber-500/50 bg-[#0b1222] p-4 text-left shadow-2xl shadow-black/90 ring-1 ring-amber-400/20 transition-opacity duration-150 ${
              coords.ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-800/90 pb-2.5">
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-amber-300">
                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{LORE_GLOSSARY_CATEGORY_LABELS[activeState.entry.category]}</span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-mono-code text-[10px] text-blue-300">
                    {activeState.entry.eraLabel}
                  </span>
                </div>
                <h4 className="font-display text-sm font-bold tracking-wide text-slate-50">
                  {activeState.entry.term}
                </h4>
              </div>

              <button
                type="button"
                onClick={closeTooltip}
                aria-label="Close historical lore popup"
                className="shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2.5 text-xs leading-[1.7] text-slate-200">
              {activeState.entry.description}
            </p>

            <div className="mt-3 flex items-start gap-2 border-t border-slate-800/80 pt-2.5 text-[11px] leading-relaxed text-amber-200/90">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
              <span>{activeState.entry.completionistNote}</span>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <GlossaryTooltipContext.Provider value={contextValue}>
      {children}
      {popoverNode}
    </GlossaryTooltipContext.Provider>
  );
}

interface TooltipWrapperProps {
  text: string;
  dedupePerBlock?: boolean;
  className?: string;
}

export function TooltipWrapper({
  text,
  dedupePerBlock = true,
  className,
}: TooltipWrapperProps) {
  const tooltipCtx = useContext(GlossaryTooltipContext);

  const segments = useMemo(
    () => parseGlossarySegments(text, LORE_GLOSSARY_ENTRIES, { dedupePerBlock }),
    [text, dedupePerBlock]
  );

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'coord') {
          return (
            <span
              key={idx}
              className="font-mono-code inline-flex items-center gap-1 rounded border border-blue-500/40 bg-blue-950/70 px-1.5 py-px text-[0.82em] font-medium text-blue-200 align-baseline"
            >
              <MapPin className="h-3 w-3 shrink-0 text-amber-400" aria-hidden="true" />
              <span>{seg.content}</span>
            </span>
          );
        }

        if (seg.kind === 'glossary' && seg.entry && tooltipCtx) {
          const entry = seg.entry;
          const isActive = tooltipCtx.activeEntryId === entry.id;
          return (
            <button
              key={idx}
              type="button"
              data-testid="chronicle-tooltip-trigger"
              data-lore-keyword={entry.term}
              aria-expanded={isActive}
              onMouseEnter={(e) => tooltipCtx.openOnHover(entry, e.currentTarget)}
              onMouseLeave={() => tooltipCtx.scheduleClose()}
              onFocus={(e) => tooltipCtx.openOnHover(entry, e.currentTarget)}
              onBlur={() => tooltipCtx.scheduleClose()}
              onClick={(e) => {
                e.stopPropagation();
                tooltipCtx.togglePin(entry, e.currentTarget);
              }}
              className={`inline rounded-sm px-0.5 font-medium border-b border-dotted transition-colors duration-150 cursor-help focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                isActive
                  ? 'border-amber-300 bg-amber-500/15 text-amber-200'
                  : 'border-amber-400/65 text-amber-100 hover:border-amber-300 hover:bg-amber-500/10 hover:text-amber-200'
              }`}
            >
              {seg.content}
            </button>
          );
        }

        return <span key={idx}>{seg.content}</span>;
      })}
    </span>
  );
}
