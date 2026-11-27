import { BookOpen, Sparkles, Volume2, X } from 'lucide-react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  LORE_TOOLTIP_CATEGORY_LABELS,
  type LoreTooltipEntry,
} from '../data/lv1to5LoreTooltips';

interface ActiveTooltipState {
  entry: LoreTooltipEntry;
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

interface LoreTooltipContextValue {
  activeEntryId: string | null;
  activeTriggerEl: HTMLElement | null;
  isPinned: boolean;
  openOnHover: (entry: LoreTooltipEntry, triggerEl: HTMLElement) => void;
  togglePin: (entry: LoreTooltipEntry, triggerEl: HTMLElement) => void;
  scheduleClose: () => void;
  cancelClose: () => void;
  closeTooltip: () => void;
}

const LoreTooltipContext = createContext<LoreTooltipContextValue | null>(null);

export function useLoreTooltip(): LoreTooltipContextValue | null {
  return useContext(LoreTooltipContext);
}

export function LoreTooltipProvider({ children }: { children: ReactNode }) {
  const [activeState, setActiveState] = useState<ActiveTooltipState | null>(null);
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
    (entry: LoreTooltipEntry, triggerEl: HTMLElement) => {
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
    (entry: LoreTooltipEntry, triggerEl: HTMLElement) => {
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
    const targetWidth = Math.min(340, Math.max(240, viewportW - margin * 2));
    const triggerRect = trigger.getBoundingClientRect();
    const measuredHeight = popoverRef.current?.offsetHeight ?? 210;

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

    if (top < margin) {
      top = margin;
    }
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

  const contextValue: LoreTooltipContextValue = {
    activeEntryId: activeState?.entry.id ?? null,
    activeTriggerEl: activeState?.triggerEl ?? null,
    isPinned: activeState?.pinned ?? false,
    openOnHover,
    togglePin,
    scheduleClose,
    cancelClose,
    closeTooltip,
  };

  return (
    <LoreTooltipContext.Provider value={contextValue}>
      {children}

      {activeState && (
        <div
          ref={popoverRef}
          role="tooltip"
          data-testid="lore-tooltip-popover"
          data-placement={coords.placement}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          style={{
            top: `${coords.top}px`,
            left: `${coords.left}px`,
            width: `${coords.width}px`,
          }}
          className={`fixed z-50 rounded-xl border border-amber-500/55 bg-[#0b1222] p-4 text-left shadow-2xl shadow-black/85 ring-1 ring-amber-400/15 transition-opacity duration-150 ${
            coords.ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex items-start justify-between gap-2 border-b border-slate-800/90 pb-2.5">
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-amber-300">
                <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{LORE_TOOLTIP_CATEGORY_LABELS[activeState.entry.category]}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="font-mono-code text-[10px] text-blue-300">
                  {activeState.entry.eraContext}
                </span>
              </div>
              <h4 className="font-display text-sm font-bold tracking-wide text-slate-50">
                {activeState.entry.term}
              </h4>
            </div>

            <button
              type="button"
              onClick={closeTooltip}
              aria-label="Close lore tooltip"
              className="shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2.5 text-xs leading-[1.7] text-slate-200">
            {activeState.entry.lore}
          </p>

          <div className="mt-3 flex items-start gap-2 border-t border-slate-800/80 pt-2.5 text-[11px] leading-relaxed text-amber-200/90">
            {activeState.entry.category === 'forever_system' ? (
              <Volume2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-300" aria-hidden="true" />
            ) : (
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            )}
            <span>{activeState.entry.chronicleHint}</span>
          </div>
        </div>
      )}
    </LoreTooltipContext.Provider>
  );
}
