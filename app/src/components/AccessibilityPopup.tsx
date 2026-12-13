import React from 'react';
import {
  Sparkles,
  BookOpen,
  Eye,
  Keyboard,
  Captions,
  Volume2,
  X,
  RotateCcw,
} from 'lucide-react';
import { AccessibilitySettings } from '../types';
import { SteppyToolbarIcon } from './SteppyMascot';

interface AccessibilityPopupProps {
  isOpen: boolean;
  settings: AccessibilitySettings;
  onToggle: (key: keyof AccessibilitySettings) => void;
  onResetAll: () => void;
  onClose: () => void;
}

interface A11yOptionConfig {
  key: keyof AccessibilitySettings;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const A11Y_OPTIONS: A11yOptionConfig[] = [
  {
    key: 'calmMode',
    title: 'Autism / Calm Mode',
    description: 'Softens colors, removes banners & clutter, uses plain direct labels.',
    icon: Sparkles,
  },
  {
    key: 'dyslexiaMode',
    title: 'Dyslexia-Friendly',
    description: 'Wider letter & line spacing, left-aligned, warm cream contrast.',
    icon: BookOpen,
  },
  {
    key: 'lowVisionMode',
    title: 'Low Vision (200%)',
    description: 'High contrast, enlarged text & controls in a single column.',
    icon: Eye,
  },
  {
    key: 'motorMode',
    title: 'Motor / Keyboard',
    description: 'Extra-large buttons, bold focus outlines, gentle timeout pause.',
    icon: Keyboard,
  },
  {
    key: 'deafMode',
    title: 'Deaf / Captions',
    description: 'Clear visual headings, live captions & written chat support.',
    icon: Captions,
  },
  {
    key: 'screenReaderMode',
    title: 'Screen Reader',
    description: 'Shows ARIA reading-order cues & enables Read Aloud voice.',
    icon: Volume2,
  },
];

export const AccessibilityPopup: React.FC<AccessibilityPopupProps> = ({
  isOpen,
  settings,
  onToggle,
  onResetAll,
  onClose,
}) => {
  if (!isOpen) return null;

  const activeCount = Object.values(settings).filter(Boolean).length;

  return (
    <div
      role="dialog"
      aria-label="Steppy 360° Accessibility Setup"
      className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(92vw,540px)] rounded-2xl bg-[#FDF8EE] border border-[#D8CEBC] shadow-[0_18px_48px_rgba(27,77,126,0.22)] text-[#14293D] overflow-hidden"
    >
      {/* Popup Header */}
      <div className="px-5 py-4 bg-white border-b border-[#E5DEC9] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <SteppyToolbarIcon size={28} />
          <div>
            <h2 className="text-base font-bold text-[#1B4D7E] leading-tight">
              360° Accessibility Setup
            </h2>
            <p className="text-xs text-[#4F6275]">
              Combine any modes — changes apply live to this page
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close accessibility setup"
          className="p-1.5 rounded-lg text-[#4F6275] hover:bg-[#F5ECD9] hover:text-[#1B4D7E] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 2-Column Grid of 6 Combinable Toggle Switches */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {A11Y_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isEnabled = settings[option.key];

          return (
            <button
              key={option.key}
              type="button"
              role="switch"
              aria-checked={isEnabled}
              onClick={() => onToggle(option.key)}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E] ${
                isEnabled
                  ? 'bg-white border-[#1B4D7E] ring-2 ring-[#E5A93C]/45 shadow-xs'
                  : 'bg-white/80 border-[#E2DAC7] hover:bg-white hover:border-[#CBBFA8]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isEnabled
                        ? 'bg-[#1B4D7E] text-[#FDF8EE]'
                        : 'bg-[#F5ECD9] text-[#1B4D7E]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-bold text-[#14293D] leading-snug">
                    {option.title}
                  </span>
                </div>

                {/* Tactile Toggle Pill */}
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                    isEnabled ? 'bg-[#1B4D7E]' : 'bg-[#D1C9B8]'
                  }`}
                >
                  <span
                    className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform ${
                      isEnabled ? 'translate-x-5.5' : 'translate-x-1'
                    }`}
                  />
                </span>
              </div>

              <p className="text-xs text-[#4F6275] leading-relaxed">
                {option.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 bg-white border-t border-[#E5DEC9] flex items-center justify-between gap-3 text-xs">
        <span className="text-[#4F6275] font-medium">
          {activeCount === 0
            ? 'No modes active yet'
            : `${activeCount} accessibility ${activeCount === 1 ? 'mode' : 'modes'} active`}
        </span>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1 text-[#A82C1B] font-semibold hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset all</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg bg-[#1B4D7E] text-white font-semibold hover:bg-[#123659] transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
