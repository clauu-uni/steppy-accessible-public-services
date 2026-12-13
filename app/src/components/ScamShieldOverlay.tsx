import React from 'react';
import { ShieldAlert, ArrowLeft, Globe, Copy, CreditCard } from 'lucide-react';
import { SteppyMascot } from './SteppyMascot';
import { useDialogFocus } from '../utils/useDialogFocus';

interface ScamShieldOverlayProps {
  onLeaveSafely: () => void;
  onContinueAnyway: () => void;
}

const FRAUD_SIGNALS = [
  {
    icon: Globe,
    title: 'Unverified non-official domain',
    detail:
      'Official municipal portals use verified .gov addresses like cityhall.gov. The domain cityhall-fast-booking-free.net is privately registered and not affiliated with City Hall.',
  },
  {
    icon: Copy,
    title: 'Mimics the official municipal portal',
    detail:
      'This page copies City Hall’s blue header and form layout to look familiar while routing your personal information to an unverified third party.',
  },
  {
    icon: CreditCard,
    title: 'Asks for sensitive data & booking fees',
    detail:
      'Real municipal appointments are always free. Genuine public offices never request credit card numbers, security codes, or express processing fees.',
  },
];

export const ScamShieldOverlay: React.FC<ScamShieldOverlayProps> = ({
  onLeaveSafely,
  onContinueAnyway,
}) => {
  const dialogRef = useDialogFocus<HTMLDivElement>();

  return (
    <div
      ref={dialogRef}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="scam-shield-title"
      aria-describedby="scam-shield-description"
      tabIndex={-1}
      className="fixed inset-x-0 bottom-0 z-40 flex items-start justify-center p-4 sm:p-8 overflow-y-auto outline-none"
      style={{
        top: 'var(--presenter-bar-height, 0px)',
        backgroundColor: 'rgba(20, 41, 61, 0.72)',
        backdropFilter: 'blur(4px)',
      }}
    >
      <div className="w-full max-w-[760px] my-auto rounded-2xl bg-[#FDF8EE] border-2 border-[#D94E3B]/70 shadow-[0_22px_56px_rgba(20,41,61,0.32)] overflow-hidden text-[#14293D]">
        {/* Calm Protective Header */}
        <div className="px-6 sm:px-8 py-6 bg-white border-b border-[#EADFD0] flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="shrink-0">
            <SteppyMascot mood="alert" size={114} />
          </div>

          <div className="space-y-2.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#A82C1B]">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Steppy Anti-Scam Shield</span>
            </div>

            <h2
              id="scam-shield-title"
              className="text-2xl font-bold text-[#14293D] leading-snug"
            >
              Hold on — this doesn&apos;t look like the official City Hall site.
            </h2>

            <p id="scam-shield-description" className="text-sm text-[#4F6275] leading-relaxed">
              Steppy paused this page before you entered any details. You are always in control of
              what you do next.
            </p>
          </div>
        </div>

        {/* Domain Comparison Strip */}
        <div className="px-6 sm:px-8 py-4 bg-[#FFF5F3] border-b border-[#F2CFC9] grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs font-semibold text-[#A82C1B]">Current unverified address</p>
            <p className="font-mono font-bold text-[#A82C1B] mt-0.5 break-all">
              cityhall-fast-booking-free.net
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1B4D7E]">Verified official address</p>
            <p className="font-mono font-bold text-[#1B4D7E] mt-0.5">
              cityhall.gov/appointments
            </p>
          </div>
        </div>

        {/* 3 Plain-Language Reasons */}
        <div className="px-6 sm:px-8 py-6 space-y-4">
          <h3 className="text-sm font-bold text-[#14293D]">
            Why Steppy flagged this website
          </h3>

          <div className="space-y-3">
            {FRAUD_SIGNALS.map((signal) => {
              const Icon = signal.icon;
              return (
                <div
                  key={signal.title}
                  className="p-4 rounded-xl bg-white border border-[#E5DEC9] flex items-start gap-3.5"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#FFF2EF] text-[#D94E3B] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#14293D]">{signal.title}</p>
                    <p className="text-xs sm:text-sm text-[#4F6275] leading-relaxed">
                      {signal.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Autonomy-Preserving Action Choices */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E5DEC9]">
            <button
              type="button"
              onClick={onLeaveSafely}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#1B4D7E] text-white font-bold text-base hover:bg-[#123659] transition-colors shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Leave Safely</span>
            </button>

            <button
              type="button"
              onClick={onContinueAnyway}
              className="text-sm font-medium text-[#5B6F82] hover:text-[#14293D] underline underline-offset-4 cursor-pointer px-3 py-2"
            >
              Continue Anyway
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
