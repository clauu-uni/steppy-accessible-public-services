import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Lock,
  AlertTriangle,
  Globe,
} from 'lucide-react';
import { DemoMode } from '../types';
import { SteppyToolbarIcon } from './SteppyMascot';

interface BrowserFrameProps {
  mode: DemoMode;
  isPopupOpen: boolean;
  activeA11yCount: number;
  onTogglePopup: () => void;
  onReload: () => void;
  popupSlot: React.ReactNode;
  children: React.ReactNode;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  mode,
  isPopupOpen,
  activeA11yCount,
  onTogglePopup,
  onReload,
  popupSlot,
  children,
}) => {
  const isScam = mode === 'scam';
  const isSteppyActive = mode === 'after' || mode === 'scam';

  const tabTitle = isScam
    ? 'City Hall Fast Booking — Express Appointment'
    : 'City Hall — Electronic Office: Municipal Appointment Booking';

  const addressUrl = isScam
    ? 'cityhall-fast-booking-free.net'
    : 'cityhall.gov/appointments';

  return (
    <div className="w-full max-w-[1320px] mx-auto rounded-2xl border border-[#D8CEBC] bg-white shadow-[0_14px_40px_rgba(27,77,126,0.10)] overflow-visible">
      {/* Chrome-style Tab Strip */}
      <div className="bg-[#E8E2D5] px-4 pt-2.5 flex items-end justify-between rounded-t-2xl border-b border-[#D8CEBC]">
        <div className="flex items-end gap-4 min-w-0">
          {/* Flat window buttons */}
          <div className="flex items-center gap-2 pb-2.5 shrink-0" aria-hidden="true">
            <span className="w-3 h-3 rounded-full bg-[#D94E3B]/75" />
            <span className="w-3 h-3 rounded-full bg-[#E5A93C]/85" />
            <span className="w-3 h-3 rounded-full bg-[#1B4D7E]/45" />
          </div>

          {/* Active Browser Tab */}
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-t-xl border-t border-x border-[#D8CEBC] text-xs font-medium text-[#14293D] max-w-[340px] sm:max-w-[420px] -mb-px">
            {isScam ? (
              <AlertTriangle className="w-3.5 h-3.5 text-[#D94E3B] shrink-0" />
            ) : (
              <Globe className="w-3.5 h-3.5 text-[#1B4D7E] shrink-0" />
            )}
            <span className="truncate">{tabTitle}</span>
          </div>
        </div>
      </div>

      {/* Browser Navigation & Address Bar */}
      <div className="relative bg-white px-3 sm:px-4 py-2.5 border-b border-[#E3DCCD] flex items-center gap-2 sm:gap-3">
        {/* Back / Forward / Reload */}
        <div className="hidden sm:flex items-center gap-1 text-[#5A6C7E] shrink-0">
          <button
            type="button"
            disabled
            aria-label="Back"
            className="p-1.5 rounded-lg opacity-45 cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled
            aria-label="Forward"
            className="p-1.5 rounded-lg opacity-45 cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onReload}
            aria-label="Reload page"
            title="Reset current view"
            className="p-1.5 rounded-lg hover:bg-[#F5ECD9] text-[#1B4D7E] transition-colors cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Address Bar */}
        <div
          className={`flex-1 flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-sm min-w-0 transition-colors ${
            isScam
              ? 'bg-[#FFF3F1] border-[#D94E3B]/60 text-[#A82C1B]'
              : 'bg-[#F7F4EC] border-[#DDD5C4] text-[#14293D]'
          }`}
        >
          {isScam ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D94E3B] shrink-0">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Not official</span>
            </span>
          ) : (
            <Lock
              className="w-3.5 h-3.5 text-[#1B4D7E] shrink-0"
              aria-label="Verified HTTPS connection"
            />
          )}
          <span
            className="truncate font-medium select-all"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {addressUrl}
          </span>
        </div>

        {/* Pinned Steppy Browser Extension Icon */}
        <div className="relative flex items-center pl-2 border-l border-[#E3DCCD] shrink-0">
          <button
            type="button"
            onClick={onTogglePopup}
            aria-expanded={isPopupOpen}
            aria-haspopup="dialog"
            aria-label="Open Steppy 360° Accessibility Setup"
            title="Steppy Extension — Click to open 360° Accessibility Setup"
            className={`relative inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E] ${
              isPopupOpen
                ? 'bg-[#FDF8EE] border-[#E5A93C] ring-2 ring-[#E5A93C]/40'
                : isSteppyActive
                  ? 'bg-[#FDF8EE] border-[#E5A93C]/80 hover:border-[#E5A93C]'
                  : 'bg-white border-[#DDD5C4] hover:bg-[#FDF8EE] hover:border-[#E5A93C]'
            }`}
          >
            <SteppyToolbarIcon size={24} />
            <span className="hidden md:inline text-xs font-semibold text-[#1B4D7E] whitespace-nowrap">
              Steppy
            </span>
            {activeA11yCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[11px] font-bold rounded-md bg-[#1B4D7E] text-white tabular-nums">
                {activeA11yCount}
              </span>
            )}
          </button>

          {/* Anchored Extension Popup */}
          {popupSlot}
        </div>
      </div>

      {/* Browser Viewport Container */}
      <div className="relative rounded-b-2xl overflow-visible bg-white">
        {children}
      </div>
    </div>
  );
};
