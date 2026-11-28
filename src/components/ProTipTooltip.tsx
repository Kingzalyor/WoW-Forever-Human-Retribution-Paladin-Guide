import { Info } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface ProTipTooltipProps {
  tip: string;
}

export function ProTipTooltip({ tip }: ProTipTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isOpen = isHovered || isPinned;

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsPinned(false);
        setIsHovered(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPinned(false);
        setIsHovered(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        aria-label="Toggle WoW Forever 2026 Pro Tip"
        aria-expanded={isOpen}
        onClick={() => {
          setIsPinned((prev) => !prev);
        }}
        className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-500/20 hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        <Info className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
        <span>Pro Tip</span>
      </button>

      {isOpen && (
        <div
          role="region"
          aria-label="Pro Tip details"
          data-testid="protip-popover"
          className="absolute left-0 bottom-full mb-2 z-50 w-72 sm:w-80 rounded-xl border border-amber-500/40 bg-[#0d1424] p-3.5 text-xs leading-relaxed text-slate-200 shadow-xl shadow-black/80 animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center gap-1.5 font-bold text-amber-300 mb-1">
            <Info className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>WoW: Forever (2026) Strategy Tip</span>
          </div>
          <p className="text-slate-300 leading-normal">{tip}</p>
        </div>
      )}
    </div>
  );
}
