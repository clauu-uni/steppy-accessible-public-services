import React from 'react';
import {
  Sparkles,
  BookOpen,
  Eye,
  Keyboard,
  Captions,
  Volume2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { AccessibilitySettings } from '../types';
import { SteppyMascot } from './SteppyMascot';
import { useDialogFocus } from '../utils/useDialogFocus';

interface InitialProfileSetupProps {
  settings: AccessibilitySettings;
  onToggle: (key: keyof AccessibilitySettings) => void;
  onCompleteSetup: () => void;
  onResetAll: () => void;
}

interface ProfileOption {
  key: keyof AccessibilitySettings;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROFILE_OPTIONS: ProfileOption[] = [
  {
    key: 'calmMode',
    title: 'Autism / Calm Mode',
    description: 'Softens harsh colors, removes banners & visual clutter, uses direct plain labels.',
    icon: Sparkles,
  },
  {
    key: 'dyslexiaMode',
    title: 'Dyslexia-Friendly',
    description: 'Increases letter & line spacing, left-aligns text, adds soft warm cream contrast.',
    icon: BookOpen,
  },
  {
    key: 'lowVisionMode',
    title: 'Low Vision (200%)',
    description: 'High contrast, enlarged text and controls arranged in a single linear column.',
    icon: Eye,
  },
  {
    key: 'motorMode',
    title: 'Motor / Keyboard',
    description: 'Extra-large inputs & buttons, wide spacing, bold focus rings & paused timeout.',
    icon: Keyboard,
  },
  {
    key: 'deafMode',
    title: 'Deaf / Captions',
    description: 'Clear visual headings, live speech captions & written chat instead of phone support.',
    icon: Captions,
  },
  {
    key: 'screenReaderMode',
    title: 'Screen Reader',
    description: 'Displays clean ARIA reading-order badges & enables Read Aloud voice guidance.',
    icon: Volume2,
  },
];

export const InitialProfileSetup: React.FC<InitialProfileSetupProps> = ({
  settings,
  onToggle,
  onCompleteSetup,
  onResetAll,
}) => {
  const activeCount = Object.values(settings).filter(Boolean).length;
  const dialogRef = useDialogFocus<HTMLDivElement>();

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="steppy-profile-setup-title"
      aria-describedby="steppy-profile-setup-description"
      tabIndex={-1}
      className="fixed inset-x-0 bottom-0 z-40 flex items-start justify-center p-4 sm:p-6 overflow-y-auto outline-none"
      style={{
        top: 'var(--presenter-bar-height, 0px)',
        backgroundColor: 'rgba(253, 248, 238, 0.84)',
        backdropFilter: 'blur(3px)',
      }}
    >
      <div className="w-full max-w-[820px] my-auto rounded-2xl bg-[#FDF8EE] border-2 border-[#E5A93C] shadow-[0_20px_54px_rgba(27,77,126,0.20)] overflow-hidden text-[#14293D]">
        {/* Header with Steppy Mascot */}
        <div className="px-6 sm:px-8 py-5 bg-white border-b border-[#EAE1CE] flex flex-col sm:flex-row items-center gap-5">
          <div className="shrink-0">
            <SteppyMascot mood="friendly" size={102} />
          </div>
          <div className="space-y-1.5 text-center sm:text-left">
            <p className="text-xs font-bold text-[#1B4D7E]">
              Initial 360° Accessibility Profile Setup
            </p>
            <h2
              id="steppy-profile-setup-title"
              className="text-xl sm:text-2xl font-bold text-[#14293D] leading-snug"
            >
              How should Steppy adapt this website for you?
            </h2>
            <p
              id="steppy-profile-setup-description"
              className="text-sm text-[#4F6275] leading-relaxed"
            >
              Pick one or combine multiple profiles. Steppy will adapt the original City Hall page
              in place and guide you field by field.
            </p>
          </div>
        </div>

        {/* 2-Column Grid of 6 Combinable Profiles */}
        <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROFILE_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isEnabled = settings[option.key];

            return (
              <button
                key={option.key}
                type="button"
                role="switch"
                aria-checked={isEnabled}
                onClick={() => onToggle(option.key)}
                className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E] ${
                  isEnabled
                    ? 'bg-white border-[#1B4D7E] ring-2 ring-[#E5A93C]/40 shadow-xs'
                    : 'bg-white/90 border-[#E3DAC8] hover:bg-white hover:border-[#C7B99E]'
                }`}
              >
                <div className="flex items-start justify-between gap-2 w-full">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isEnabled
                          ? 'bg-[#1B4D7E] text-[#FDF8EE]'
                          : 'bg-[#F5ECD9] text-[#1B4D7E]'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <span className="text-sm font-bold text-[#14293D] leading-snug">
                      {option.title}
                    </span>
                  </div>

                  {/* Switch Toggle */}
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

        {/* Footer CTA */}
        <div className="px-6 sm:px-8 py-4 bg-white border-t border-[#EAE1CE] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#4F6275]">
            <ShieldCheck className="w-4 h-4 text-[#1B4D7E] shrink-0" />
            <span>
              <strong className="text-[#14293D]">Local-First &amp; GDPR Safe:</strong> Your profile
              stays strictly on your device.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            {activeCount > 0 && (
              <button
                type="button"
                onClick={onResetAll}
                className="text-xs font-semibold text-[#5B6F82] hover:text-[#14293D] cursor-pointer px-2 py-1"
              >
                Clear ({activeCount})
              </button>
            )}
            <button
              type="button"
              onClick={onCompleteSetup}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1B4D7E] text-white font-bold text-sm hover:bg-[#123659] transition-colors shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E]"
            >
              <span>
                {activeCount > 0
                  ? `Adapt Page (${activeCount} ${activeCount === 1 ? 'profile' : 'profiles'})`
                  : 'Adapt Page & Start Guidance'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
