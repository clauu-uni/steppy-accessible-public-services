import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { DemoMode } from '../types';
import { SteppyToolbarIcon } from './SteppyMascot';

interface DemoControlBarProps {
  mode: DemoMode;
  onModeChange: (mode: DemoMode) => void;
  activeA11yCount: number;
  onToggleA11yPopup: () => void;
}

const DEMO_MODES: { id: DemoMode; label: string }[] = [
  { id: 'before', label: 'Before (Cluttered Portal)' },
  { id: 'after', label: 'After (Steppy Active)' },
  { id: 'scam', label: 'Simulate Scam Site' },
];

export const DemoControlBar: React.FC<DemoControlBarProps> = ({
  mode,
  onModeChange,
  activeA11yCount,
  onToggleA11yPopup,
}) => {
  const headerRef = React.useRef<HTMLElement>(null);

  // Publish the presenter bar height so viewport-level dialogs can start below it
  // (the bar stays clickable while a dialog is open, and no card is hidden behind it).
  React.useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const apply = () => {
      document.documentElement.style.setProperty(
        '--presenter-bar-height',
        `${Math.round(header.getBoundingClientRect().height)}px`
      );
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);

    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--presenter-bar-height');
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="relative z-50 w-full bg-[#1B4D7E] text-white border-b border-[#123659]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <SteppyToolbarIcon size={26} />
          <span
            className="text-lg font-bold tracking-tight text-[#FDF8EE]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Steppy
          </span>
        </div>

        {/* Zone 2: Presenter Mode Switcher */}
        <nav
          aria-label="Demo scenario modes"
          className="flex items-center gap-1 p-1 bg-[#123659] rounded-xl overflow-x-auto"
        >
          {DEMO_MODES.map((item) => {
            const isActive = mode === item.id;
            const isScamTab = item.id === 'scam';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onModeChange(item.id)}
                aria-pressed={isActive}
                className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C] ${
                  isActive
                    ? isScamTab
                      ? 'bg-[#B33928] text-white shadow-sm'
                      : 'bg-[#FDF8EE] text-[#1B4D7E] shadow-sm font-semibold'
                    : 'text-[#DBE7F3] hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Quick access to 360° Accessibility Setup */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleA11yPopup}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold rounded-lg bg-[#E5A93C] text-[#14293D] hover:bg-[#EEB850] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>
              360° Accessibility
              {activeA11yCount > 0 ? ` (${activeA11yCount})` : ''}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
