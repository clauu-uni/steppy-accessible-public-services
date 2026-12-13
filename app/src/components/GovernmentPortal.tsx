import React, { useState } from 'react';
import {
  AlertCircle,
  Building2,
  FileText,
  Phone,
  MessageSquare,
  Volume2,
  VolumeX,
  Clock,
  ShieldAlert,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Search,
  Landmark,
  FileCheck2,
  Check,
  Calendar,
  MapPin,
  Captions,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AccessibilitySettings,
  AppointmentFormData,
  GuidedStep,
  ServiceOption,
} from '../types';
import { SteppyInlineGuide } from './SteppyInlineGuide';

interface GovernmentPortalProps {
  formData: AppointmentFormData;
  onFormChange: (patch: Partial<AppointmentFormData>) => void;
  a11y: AccessibilitySettings;
  isSteppyGuided: boolean;
  guidedStep: GuidedStep;
  onGuidedStepChange: (step: GuidedStep) => void;
  onOpenProfileSetup: () => void;
  isScamSite: boolean;
  onLeaveScamSite?: () => void;
  isSpeaking: boolean;
  spokenCaption: string | null;
  onReadAloud: (text: string) => void;
  onStopSpeaking: () => void;
  sessionMinutesLeft: number;
  onExtendSession: () => void;
  backdropBlocked?: boolean;
}

const PORTAL_NAV_LINKS = [
  'Home',
  'Services',
  'Contact',
  'Public Notices',
  'News',
  'Electronic Office',
  'PDF Forms',
  'Site Map',
];

const SERVICE_CARDS: {
  id: ServiceOption;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'Municipal Registry',
    title: 'Municipal Registry',
    subtitle: 'Registration, residency & household certificates',
    icon: Landmark,
  },
  {
    id: 'ID Renewal',
    title: 'ID Renewal',
    subtitle: 'Renew or replace national ID or citizen pass',
    icon: CreditCard,
  },
  {
    id: 'Tax Appointment',
    title: 'Tax Appointment',
    subtitle: 'Property tax, payment plans & exemptions',
    icon: FileCheck2,
  },
];

const LEFT_MENU_ITEMS = [
  'Municipal Registry',
  'ID / Passport Renewal',
  'Social Services',
  'Tax Appointment',
  'Health Card',
  'Residency Certificate',
];

export const GovernmentPortal: React.FC<GovernmentPortalProps> = ({
  formData,
  onFormChange,
  a11y,
  isSteppyGuided,
  guidedStep,
  onGuidedStepChange,
  onOpenProfileSetup,
  isScamSite,
  onLeaveScamSite,
  isSpeaking,
  spokenCaption,
  onReadAloud,
  onStopSpeaking,
  sessionMinutesLeft,
  onExtendSession,
  backdropBlocked = false,
}) => {
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const [portalSubmitted, setPortalSubmitted] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatLog, setChatLog] = useState<string[]>([
    'City Hall Written Desk: Ask any appointment question here in writing — no phone call needed.',
  ]);
  const [sidebarNotice, setSidebarNotice] = useState<string | null>(null);
  const [helperOpen, setHelperOpen] = useState(false);
  const [helperQuestion, setHelperQuestion] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const openHelperWith = (q: string) => {
    setHelperQuestion(q);
    setHelperOpen(true);
  };

  const handlePortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPortalSubmitted(true);
  };

  const handleConfirmGuided = () => {
    onFormChange({
      idNumber: formData.idNumber.trim() || '48291034-M',
      phone: formData.phone.trim() || '+1 (555) 234-8910',
      acceptPrivacy: true,
      acceptNotifications: true,
    });
    onGuidedStepChange('success');
  };

  const handleAdvanceFromStep2 = () => {
    if (!formData.idNumber.trim()) {
      onFormChange({ idNumber: '48291034-M' });
    }
    if (!formData.phone.trim()) {
      onFormChange({ phone: '+1 (555) 234-8910' });
    }
    onGuidedStepChange(3);
  };

  const handleDownloadReceipt = () => {
    const content = [
      'CITY HALL — APPOINTMENT CONFIRMATION',
      '------------------------------------',
      'Confirmation Code: CH-2026-8419',
      `Service:           ${formData.service}`,
      `Date & Time:       ${formData.date}, ${formData.time}`,
      `Location:          ${formData.office}`,
      `ID / Passport:     ${formData.idNumber || '48291034-M'}`,
      `Mobile Phone:      ${formData.phone || '+1 (555) 234-8910'}`,
      '',
      'Prepared locally on your device with Steppy.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CityHall-Appointment-CH-2026-8419.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatMessage.trim();
    if (!trimmed) return;
    setChatLog((prev) => [
      ...prev,
      `You: ${trimmed}`,
      'City Hall Written Desk: Appointments are free and only require your ID/Passport and mobile phone. Confirmation arrives by written SMS.',
    ]);
    setChatMessage('');
  };

  const getCurrentSpeechText = (): string => {
    if (!isSteppyGuided) {
      return 'City Hall Electronic Office. Municipal Appointment Booking. Fill out your service, personal details, office, date, and time to request an appointment.';
    }
    if (guidedStep === 1) {
      return `Step 1 of 3: Choose your service. Select Municipal Registry, ID Renewal, or Tax Appointment. Currently selected: ${formData.service}.`;
    }
    if (guidedStep === 2) {
      return 'Step 2 of 3: Enter your ID or Passport number and your mobile phone number in the highlighted City Hall form fields.';
    }
    if (guidedStep === 3) {
      return `Step 3 of 3: Review and confirm your appointment. ${formData.service}, on ${formData.date} at ${formData.time}, ${formData.office}. Press Confirm appointment when ready.`;
    }
    return `Appointment confirmed! Booking code C H 2 0 2 6 8 4 1 9 for ${formData.service} on ${formData.date} at ${formData.time}, ${formData.office}.`;
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      onStopSpeaking();
    } else {
      onReadAloud(getCurrentSpeechText());
    }
  };

  const stepBannerTitle =
    guidedStep === 1
      ? 'Step 1: Select service'
      : guidedStep === 2
        ? 'Step 2: Contact details'
        : guidedStep === 3
          ? 'Step 3: Confirmation'
          : 'Appointment confirmed';

  const isStep1Spotlight = isSteppyGuided && guidedStep === 1;
  const isStep2Spotlight = isSteppyGuided && guidedStep === 2;
  const isStep3Spotlight = isSteppyGuided && (guidedStep === 3 || guidedStep === 'success');

  const showNoise = !a11y.calmMode;
  const showSidebars = !a11y.lowVisionMode && !(a11y.calmMode && !isSteppyGuided);

  const activeProfileLabels = [
    a11y.calmMode && 'Autism / Calm',
    a11y.dyslexiaMode && 'Dyslexia-Friendly',
    a11y.lowVisionMode && 'Low Vision 200%',
    a11y.motorMode && 'Motor / Keyboard',
    a11y.deafMode && 'Deaf / Captions',
    a11y.screenReaderMode && 'Screen Reader',
  ].filter(Boolean) as string[];

  const guideCompanionElement = (
    <SteppyInlineGuide
      step={guidedStep}
      onStepChange={(next) => {
        if (guidedStep === 2 && next === 3) {
          handleAdvanceFromStep2();
        } else {
          setDownloaded(false);
          onGuidedStepChange(next);
        }
      }}
      onConfirmAppointment={handleConfirmGuided}
      onDownloadReceipt={handleDownloadReceipt}
      downloaded={downloaded}
      isSpeaking={isSpeaking}
      onToggleSpeak={handleToggleSpeech}
      helperOpen={helperOpen}
      helperQuestion={helperQuestion}
      onToggleHelper={() => setHelperOpen((prev) => !prev)}
      onCloseHelper={() => setHelperOpen(false)}
      a11y={a11y}
    />
  );

  return (
    <div
      className={`relative min-h-[740px] rounded-b-2xl transition-colors ${
        a11y.dyslexiaMode
          ? 'bg-[#FAF3E3] text-[#18293A]'
          : isSteppyGuided
            ? 'bg-[#F8F1E1] text-[#14293D]'
            : 'bg-[#EEF1F5] text-[#1F2937]'
      } ${backdropBlocked ? 'select-none pointer-events-none' : ''}`}
      aria-hidden={backdropBlocked}
    >
      {/* Screen-reader announcement of every guided step change (WCAG 4.1.3 Status Messages) */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {isSteppyGuided ? `${stepBannerTitle}. ${getCurrentSpeechText()}` : ''}
      </div>

      {/* Warm translucent non-destructive veil over background clutter when Steppy Guidance is active */}
      {isSteppyGuided && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity"
          style={{
            backgroundColor: a11y.calmMode
              ? 'rgba(247, 245, 240, 0.84)'
              : 'rgba(250, 242, 224, 0.72)',
          }}
        />
      )}

      {/* Persistent Safety Banner if user chose "Continue Anyway" on Scam Site */}
      {isScamSite && !backdropBlocked && onLeaveScamSite && (
        <div className="relative z-30 bg-[#B33928] text-white px-5 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#8F2C1E]">
          <div className="flex items-center gap-2.5 text-sm font-medium">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>
              Steppy Warning: You are viewing an unverified lookalike site (
              <strong className="font-mono">cityhall-fast-booking-free.net</strong>). Do not enter
              payment or ID details here.
            </span>
          </div>
          <button
            type="button"
            onClick={onLeaveScamSite}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#1B4D7E] text-sm font-bold hover:bg-[#FDF8EE] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Leave Safely to cityhall.gov</span>
          </button>
        </div>
      )}

      {/* Top Floating Steppy Step Banner (echoes inspiration image "Step 1: Select service") */}
      {isSteppyGuided && (
        <div className="relative z-30 bg-[#FDF8EE] border-b border-[#E5D9BF] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <span className="px-3.5 py-1 rounded-lg bg-[#F5E6C4] border border-[#E5A93C] text-sm font-bold text-[#14293D]">
              {stepBannerTitle}
            </span>
            <span className="hidden md:inline text-xs text-[#4F6275]">
              {activeProfileLabels.length > 0
                ? `Adapted for: ${activeProfileLabels.join(' · ')}`
                : 'Step-by-step clutter-free guidance active on cityhall.gov'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Step quick-jump pills for effortless pitch demoing */}
            <div className="hidden sm:flex items-center gap-1 bg-white border border-[#E2D8C2] rounded-lg p-0.5 text-xs">
              {([1, 2, 3] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onGuidedStepChange(s)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer tabular-nums ${
                    guidedStep === s
                      ? 'bg-[#1B4D7E] text-white'
                      : 'text-[#4F6275] hover:text-[#14293D]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenProfileSetup}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D4C9B3] bg-white text-xs font-bold text-[#1B4D7E] hover:bg-[#F5ECD9] transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Change Profile</span>
            </button>
          </div>
        </div>
      )}

      {/* Screen Reader ARIA Bar */}
      {a11y.screenReaderMode && (
        <div className="relative z-30 bg-[#1B4D7E] text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#123659]">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
            <span className="px-2 py-0.5 rounded bg-[#E5A93C] text-[#14293D] font-bold">
              ARIA Reading Order Active
            </span>
            <span>Numbered landmark &amp; focus badges (1–4) are shown directly on the page.</span>
          </div>
          <button
            type="button"
            onClick={handleToggleSpeech}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FDF8EE] text-[#1B4D7E] text-xs sm:text-sm font-bold hover:bg-[#E5A93C] hover:text-[#14293D] transition-colors cursor-pointer"
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Stop Reading</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Read Page Aloud</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Motor / Keyboard Gentle Session Timeout Reassurance */}
      {a11y.motorMode && (
        <div className="relative z-30 bg-[#FDF8EE] border-b-2 border-[#E5A93C] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm font-medium text-[#14293D]">
            <Clock className="w-5 h-5 text-[#1B4D7E] shrink-0" />
            <span>
              <strong>No rush:</strong> Steppy paused the automatic 5-minute City Hall logout.
              Session protected for{' '}
              <span className="font-mono font-bold tabular-nums">{sessionMinutesLeft} min</span>.
            </span>
          </div>
          <button
            type="button"
            onClick={onExtendSession}
            className="px-4 py-2 rounded-lg bg-[#1B4D7E] text-white text-sm font-semibold hover:bg-[#123659] transition-colors cursor-pointer"
          >
            Extend +15 min
          </button>
        </div>
      )}

      {/* Deaf / Captions Live Speech Caption Bar + Written Chat Bar */}
      {a11y.deafMode && (
        <div className="relative z-30 bg-[#FDF8EE] border-b-2 border-[#1B4D7E] px-5 py-3 space-y-2.5">
          {(isSpeaking || spokenCaption) && (
            <div className="p-2.5 rounded-xl bg-[#14293D] text-[#FDF8EE] text-xs sm:text-sm flex items-start gap-2">
              <Captions className="w-4 h-4 text-[#E5A93C] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#E5A93C] mr-1.5">Live Caption:</strong>
                <span>{spokenCaption || getCurrentSpeechText()}</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-5 h-5 text-[#1B4D7E] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#14293D]">
                  Written Support &amp; Live Text Chat (No Phone Call Needed)
                </p>
                <p className="text-xs text-[#3D5266]">
                  Phone-only support is replaced with written chat and SMS confirmations.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen((prev) => !prev)}
              className="px-4 py-2 rounded-lg bg-[#1B4D7E] text-white text-sm font-semibold hover:bg-[#123659] transition-colors cursor-pointer"
            >
              {chatOpen ? 'Close Written Chat' : 'Open Written Chat'}
            </button>
          </div>

          {chatOpen && (
            <div className="bg-white border border-[#1B4D7E]/30 rounded-xl p-3 space-y-2">
              <div className="space-y-1.5 max-h-32 overflow-y-auto text-xs sm:text-sm">
                {chatLog.map((msg, idx) => (
                  <p
                    key={idx}
                    className={`p-2 rounded-lg ${
                      msg.startsWith('You:')
                        ? 'bg-[#EAF1F8] text-[#14293D] font-medium'
                        : 'bg-[#FDF8EE] text-[#14293D]'
                    }`}
                  >
                    {msg}
                  </p>
                ))}
              </div>
              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type a written question..."
                  className="flex-1 px-3 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-2 focus:outline-[#1B4D7E]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1B4D7E] text-white text-sm font-semibold cursor-pointer"
                >
                  Send
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* ==================== ORIGINAL CITY HALL HEADER ==================== */}
      <div
        className={`relative z-10 border-b transition-colors ${
          a11y.calmMode
            ? 'bg-[#EEF2F5] text-[#1E3A5F] border-[#CBD5E1]'
            : 'bg-white text-[#14293D] border-[#CFD7E2]'
        }`}
      >
        <div className="px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${
                a11y.calmMode
                  ? 'bg-[#1B4D7E]/10 text-[#1B4D7E]'
                  : 'bg-[#1B4D7E] text-white'
              }`}
            >
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              {a11y.screenReaderMode && (
                <span className="inline-block mb-1 px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-[#E5A93C] text-[#14293D]">
                  1 · Landmark: City Hall Header
                </span>
              )}
              <div className="text-base sm:text-lg font-bold leading-tight text-[#14293D]">
                {isScamSite ? 'City Hall Fast-Track Booking' : 'City Hall'}
              </div>
              <div className="text-xs text-[#4F6275]">
                {isScamSite
                  ? 'Express Private Concierge · Instant Slot Reservation'
                  : 'Appointment Booking — Electronic Office'}
              </div>
            </div>
          </div>

          {!a11y.calmMode && (
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center border border-[#CBD5E1] rounded bg-[#F8FAFC] overflow-hidden">
                <input
                  type="text"
                  readOnly
                  value=""
                  placeholder="Search procedures..."
                  className="px-2.5 py-1 text-xs bg-transparent w-40 text-[#475569]"
                />
                <span className="px-2 py-1.5 bg-[#1B4D7E] text-white">
                  <Search className="w-3.5 h-3.5" />
                </span>
              </div>
              <span className="text-[11px] text-[#475569] hidden sm:inline">
                Citizen Folder · Helpdesk 010
              </span>
            </div>
          )}
        </div>

        {/* Dense Blue Navigation Bar (matching left side of inspiration image) */}
        {showNoise && (
          <div className="bg-[#234E7A] px-5 py-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#E8F0F8]">
            {PORTAL_NAV_LINKS.map((link) => (
              <button
                key={link}
                type="button"
                onClick={() =>
                  setSidebarNotice(`Portal link "${link}" opens an external municipal directory.`)
                }
                className="hover:underline cursor-pointer py-0.5"
              >
                {link}
              </button>
            ))}
          </div>
        )}

        {/* Breadcrumb */}
        {showNoise && (
          <div className="bg-[#F8FAFC] px-5 py-1.5 border-t border-[#E2E8F0] text-[11px] text-[#64748B]">
            Home &gt; Municipal Services &gt; Prior Appointment &gt;{' '}
            <span className="text-[#1E293B] font-medium">City Hall</span>
          </div>
        )}
      </div>

      {/* Bright Red / Pink Alert Notice Banner (Removed in Autism / Calm Mode) */}
      {showNoise && (
        <div className="relative z-10 portal-noise bg-[#FBE9E7] text-[#8E1B1B] px-5 py-2.5 flex items-start gap-2.5 text-xs border-b border-[#EF9A9A]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#C62828]" />
          <p className="leading-snug">
            {isScamSite ? (
              <>
                <strong>LIMITED SLOTS REMAINING (02:14):</strong> Book immediately with Express
                Fast-Track (€29.90 processing fee required by credit/debit card).
              </>
            ) : (
              <>
                <strong>Notice:</strong> High volume of requests expected. Pursuant to Municipal
                Decree 44/2025, inactive sessions expire after 5 minutes without saving form
                entries.
              </>
            )}
          </p>
        </div>
      )}

      {sidebarNotice && !isSteppyGuided && !a11y.calmMode && (
        <div className="relative z-10 bg-[#FFF8E1] border-b border-[#E5A93C] px-5 py-2 text-xs text-[#5D4037] flex items-center justify-between gap-2">
          <span>{sidebarNotice}</span>
          <button
            type="button"
            onClick={() => setSidebarNotice(null)}
            className="font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ==================== MAIN 3-COLUMN CITY HALL PORTAL ==================== */}
      <div
        className={`relative p-4 sm:p-5 grid gap-4 items-start low-vision-stack ${
          showSidebars
            ? 'grid-cols-1 lg:grid-cols-[185px_1fr_185px]'
            : 'grid-cols-1 max-w-4xl mx-auto'
        }`}
      >
        {/* LEFT SIDEBAR: Appointment Booking + Cookie Consent (matches inspiration!) */}
        {showSidebars && (
          <aside className="relative z-10 low-vision-hide-sidebar space-y-3 text-xs">
            <div className="bg-white border border-[#C8D0DA] rounded-sm overflow-hidden">
              <div className="bg-[#234E7A] text-white font-bold px-3 py-2 text-[11px]">
                Appointment Booking
              </div>
              <ul className="divide-y divide-[#E5E9F0] text-[#1D4E89]">
                {LEFT_MENU_ITEMS.map((item) => {
                  const matchesService =
                    (item === 'Municipal Registry' &&
                      formData.service === 'Municipal Registry') ||
                    (item === 'ID / Passport Renewal' &&
                      formData.service === 'ID Renewal') ||
                    (item === 'Tax Appointment' &&
                      formData.service === 'Tax Appointment');
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => {
                          if (item === 'Municipal Registry')
                            onFormChange({ service: 'Municipal Registry' });
                          else if (item === 'ID / Passport Renewal')
                            onFormChange({ service: 'ID Renewal' });
                          else if (item === 'Tax Appointment')
                            onFormChange({ service: 'Tax Appointment' });
                          else
                            setSidebarNotice(
                              `"${item}" requires Digital Certificate Level 3.`
                            );
                        }}
                        className={`w-full text-left px-3 py-1.5 cursor-pointer transition-colors ${
                          matchesService
                            ? 'bg-[#EEF4FA] font-bold text-[#14293D]'
                            : 'hover:bg-[#F1F5F9]'
                        }`}
                      >
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Yellow Cookie Consent Box (matches left bottom of inspiration!) */}
            {showNoise && !cookieDismissed && (
              <div className="portal-noise bg-[#FFF7DF] border border-[#E5A93C] rounded-sm p-3 space-y-2 text-[11px] text-[#4E3B16]">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-[#7A4A00] shrink-0" />
                  <span>Cookie consent</span>
                </div>
                <p className="leading-snug">
                  We use technical and analytical cookies under Directive 2002/58/EC to manage your
                  session.
                </p>
                <button
                  type="button"
                  onClick={() => setCookieDismissed(true)}
                  className="w-full py-1.5 bg-[#E5A93C] text-[#14293D] font-bold rounded-sm cursor-pointer hover:bg-[#D99B2B]"
                >
                  ACCEPT
                </button>
              </div>
            )}
          </aside>
        )}

        {/* CENTER MAIN CITY HALL FORM (Real fields spotlighted in-place when Steppy is active!) */}
        <div
          role="region"
          aria-label="City Hall appointment form"
          className={`relative rounded-sm border p-4 sm:p-5 dyslexia-surface low-vision-contrast ${
            a11y.dyslexiaMode
              ? 'bg-[#FAF3E3] border-[#D7C9AE]'
              : 'bg-white border-[#C8D0DA]'
          }`}
        >
          {/* Title & Dense Legal Intro (dims softly behind veil in Steppy guided mode) */}
          <div className={`relative z-10 mb-4 ${a11y.deafMode ? 'deaf-heading-highlight' : ''}`}>
            {a11y.screenReaderMode && (
              <span className="inline-block mb-1 px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-[#E5A93C] text-[#14293D]">
                2 · Heading H1: Main Form
              </span>
            )}
            <h1 className="text-lg sm:text-xl font-bold text-[#14293D]">
              {isScamSite
                ? 'Express Municipal Appointment — Priority Form'
                : a11y.calmMode
                  ? 'Municipal Appointment Booking'
                  : 'Electronic Office — Municipal Appointment Booking'}
            </h1>
            {showNoise && (
              <p className="portal-noise mt-1.5 text-[11px] text-[#475569] leading-relaxed italic">
                In accordance with Article 14.2 of Administrative Act 39/2015, applicants requesting
                counter attendance must declare truthful identification particulars prior to seat
                allocation. Unverified submissions forfeit slot eligibility without appeal.
              </p>
            )}
          </div>

          {portalSubmitted && !isSteppyGuided ? (
            <div
              role="status"
              className="relative z-10 p-5 bg-[#EEF7F0] border border-[#2E7D32] rounded-lg space-y-2"
            >
              <div className="flex items-center gap-2 text-[#1B5E20] font-bold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Appointment Request Registered</span>
              </div>
              <p className="text-sm text-[#243B53]">
                Reference #CH-2026-8419 for <strong>{formData.service}</strong> at{' '}
                <strong>{formData.office}</strong> on{' '}
                <strong>
                  {formData.date}, {formData.time}
                </strong>
                .
              </p>
              <button
                type="button"
                onClick={() => setPortalSubmitted(false)}
                className="mt-2 px-3 py-1.5 text-xs font-semibold bg-[#1B4D7E] text-white rounded cursor-pointer"
              >
                Edit Form
              </button>
            </div>
          ) : (
            <form onSubmit={handlePortalSubmit} className="space-y-4">
              {/* ================================================================
                  SECTION 1: SERVICE SELECTION (Spotlighted in-place on Step 1!)
                  ================================================================ */}
              <div
                className={
                  isStep1Spotlight
                    ? `relative z-30 -mx-2 sm:-mx-3 p-4 sm:p-5 rounded-2xl border-2 border-[#E5A93C] shadow-[0_16px_42px_rgba(27,77,126,0.20)] ${
                        a11y.dyslexiaMode ? 'bg-[#FAF3E3]' : 'bg-white'
                      }`
                    : 'relative z-10'
                }
              >
                {isStep1Spotlight ? (
                  <div
                    className={`grid gap-5 items-center low-vision-stack ${
                      a11y.lowVisionMode
                        ? 'grid-cols-1'
                        : 'grid-cols-1 xl:grid-cols-[1fr_345px]'
                    }`}
                  >
                    {/* Spotlighted Real Service Options right inside the City Hall Form */}
                    <div className="space-y-2.5">
                      {a11y.screenReaderMode && (
                        <span className="inline-block px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-[#1B4D7E] text-white">
                          3 · Active Field: Choose Service
                        </span>
                      )}
                      <div className={a11y.deafMode ? 'deaf-heading-highlight' : ''}>
                        <p className="text-sm font-bold text-[#1B4D7E]">
                          Select your City Hall service
                        </p>
                      </div>

                      <div
                        className="space-y-2.5 motor-space"
                        role="radiogroup"
                        aria-label="Choose your municipal service"
                      >
                        {SERVICE_CARDS.map((card) => {
                          const Icon = card.icon;
                          const isSelected = formData.service === card.id;
                          return (
                            <button
                              key={card.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              onClick={() => onFormChange({ service: card.id })}
                              className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E] ${
                                isSelected
                                  ? 'bg-[#FDF8EE] border-[#1B4D7E] shadow-xs'
                                  : 'bg-white border-[#E4DCCB] hover:border-[#C5B89E]'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? 'bg-[#1B4D7E] text-[#FDF8EE]'
                                      : 'bg-[#F5ECD9] text-[#1B4D7E]'
                                  }`}
                                >
                                  <Icon className="w-5 h-5" />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm sm:text-base font-bold text-[#14293D]">
                                    {card.title}
                                  </p>
                                  <p className="text-xs text-[#4F6275] leading-snug">
                                    {card.subtitle}
                                  </p>
                                </div>
                              </div>
                              <span
                                aria-hidden="true"
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? 'bg-[#1B4D7E] border-[#1B4D7E] text-white'
                                    : 'border-[#C5B9A4] bg-white'
                                }`}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Steppy Mascot pointing red arrow right at the Service options + Speech Bubble */}
                    {guideCompanionElement}
                  </div>
                ) : (
                  /* Raw Cluttered Portal Service Dropdown when NOT spotlighted on Step 1 */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 low-vision-stack">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                        {a11y.calmMode ? 'Service' : 'Procedure / Reason *'}
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          onFormChange({ service: e.target.value as ServiceOption })
                        }
                        className="w-full px-2.5 py-1.5 text-xs border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                      >
                        {SERVICE_CARDS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                        {a11y.calmMode ? 'Office' : 'Municipal Office / Counter *'}
                      </label>
                      <select
                        value={formData.office}
                        onChange={(e) => onFormChange({ office: e.target.value })}
                        className="w-full px-2.5 py-1.5 text-xs border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                      >
                        <option value="Central Office">Central Office — Plaza Mayor 1</option>
                        <option value="North District Office">North District Office</option>
                        <option value="East Civic Center">East Civic Center</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* ================================================================
                  SECTION 2: PERSONAL INFORMATION (ID & Phone Spotlighted on Step 2!)
                  ================================================================ */}
              <div className="space-y-3">
                <h2 className="relative z-10 text-sm font-bold text-[#14293D] border-b border-[#E2E8F0] pb-1">
                  Personal Information
                </h2>

                {/* First Name & Last Name (part of original form, stays softly dimmed on Step 2) */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 low-vision-stack">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => onFormChange({ firstName: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => onFormChange({ lastName: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                    />
                  </div>
                </div>

                {/* ID / Passport & Mobile Phone (Spotlighted in-place on Step 2!) */}
                <div
                  className={
                    isStep2Spotlight
                      ? `relative z-30 -mx-2 sm:-mx-3 p-4 sm:p-5 rounded-2xl border-2 border-[#E5A93C] shadow-[0_16px_42px_rgba(27,77,126,0.20)] ${
                          a11y.dyslexiaMode ? 'bg-[#FAF3E3]' : 'bg-white'
                        }`
                      : 'relative z-10'
                  }
                >
                  {isStep2Spotlight ? (
                    <div
                      className={`grid gap-5 items-center low-vision-stack ${
                        a11y.lowVisionMode
                          ? 'grid-cols-1'
                          : 'grid-cols-1 xl:grid-cols-[1fr_345px]'
                      }`}
                    >
                      <div className="space-y-4 motor-space">
                        {a11y.screenReaderMode && (
                          <span className="inline-block px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-[#1B4D7E] text-white">
                            3 · Active Fields: ID &amp; Mobile Phone
                          </span>
                        )}

                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <label
                              htmlFor="portal-id-spotlight"
                              className="text-sm font-bold text-[#14293D]"
                            >
                              ID / Passport Number
                            </label>
                            <button
                              type="button"
                              onClick={() => openHelperWith('Why do they need my ID?')}
                              className="text-xs font-semibold text-[#1B4D7E] hover:underline cursor-pointer"
                            >
                              Why do they need this?
                            </button>
                          </div>
                          <input
                            id="portal-id-spotlight"
                            type="text"
                            value={formData.idNumber}
                            onChange={(e) => onFormChange({ idNumber: e.target.value })}
                            placeholder="48291034-M"
                            className="w-full px-3.5 py-2.5 text-base font-mono rounded-xl border-2 border-[#1B4D7E]/40 bg-white text-[#14293D] focus:border-[#1B4D7E] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <label
                              htmlFor="portal-phone-spotlight"
                              className="text-sm font-bold text-[#14293D]"
                            >
                              Mobile Phone
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                openHelperWith('Is it safe to share my phone here?')
                              }
                              className="text-xs font-semibold text-[#1B4D7E] hover:underline cursor-pointer"
                            >
                              Is this safe?
                            </button>
                          </div>
                          <input
                            id="portal-phone-spotlight"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => onFormChange({ phone: e.target.value })}
                            placeholder="+1 (555) 234-8910"
                            className="w-full px-3.5 py-2.5 text-base font-mono rounded-xl border-2 border-[#1B4D7E]/40 bg-white text-[#14293D] focus:border-[#1B4D7E] focus:outline-none"
                          />
                          <p className="text-xs text-[#5B6F82]">
                            Used only to send your free SMS booking confirmation.
                          </p>
                        </div>
                      </div>

                      {/* Steppy Mascot pointing red arrow straight at ID & Phone fields + Speech Bubble */}
                      {guideCompanionElement}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 low-vision-stack">
                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                          ID / Passport *
                        </label>
                        <input
                          type="text"
                          value={formData.idNumber}
                          onChange={(e) => onFormChange({ idNumber: e.target.value })}
                          className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => onFormChange({ phone: e.target.value })}
                          className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Email, Date & Time (remaining original form fields) */}
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 low-vision-stack">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => onFormChange({ email: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                      Date *
                    </label>
                    <select
                      value={formData.date}
                      onChange={(e) => onFormChange({ date: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                    >
                      <option value="January 14">January 14</option>
                      <option value="January 15">January 15</option>
                      <option value="January 16">January 16</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] mb-1">
                      Time *
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => onFormChange({ time: e.target.value })}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#94A3B8] rounded-sm bg-white text-[#14293D]"
                    >
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:30 AM">10:30 AM</option>
                      <option value="12:15 PM">12:15 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Suspicious Credit Card Box ONLY on the simulated Scam Site */}
              {isScamSite && (
                <div className="relative z-10 p-3.5 bg-[#FFF5F5] border-2 border-[#D94E3B] rounded space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#B91C1C]">
                    <CreditCard className="w-4 h-4" />
                    <span>Express Slot Verification Fee — €29.90 (Card Required)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      disabled
                      placeholder="Card Number (Blocked for safety)"
                      className="px-2.5 py-1.5 text-xs bg-white/80 border border-[#D94E3B]/50 rounded-sm"
                    />
                    <input
                      type="text"
                      disabled
                      placeholder="Security Code / Bank PIN"
                      className="px-2.5 py-1.5 text-xs bg-white/80 border border-[#D94E3B]/50 rounded-sm"
                    />
                  </div>
                </div>
              )}

              {/* ================================================================
                  SECTION 3: CONFIRMATION / SUBMIT AREA (Spotlighted on Step 3!)
                  ================================================================ */}
              {isStep3Spotlight ? (
                <div
                  className={`relative z-30 -mx-2 sm:-mx-3 p-4 sm:p-5 rounded-2xl border-2 border-[#E5A93C] shadow-[0_16px_42px_rgba(27,77,126,0.20)] ${
                    a11y.dyslexiaMode ? 'bg-[#FAF3E3]' : 'bg-white'
                  }`}
                >
                  <div
                    className={`grid gap-5 items-center low-vision-stack ${
                      a11y.lowVisionMode
                        ? 'grid-cols-1'
                        : 'grid-cols-1 xl:grid-cols-[1fr_345px]'
                    }`}
                  >
                    {/* In-place Appointment Confirmation Card (matches Step 3 of inspiration!) */}
                    <div className="space-y-3">
                      {a11y.screenReaderMode && (
                        <span className="inline-block px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-[#1B4D7E] text-white">
                          3 · Summary: Review Booking
                        </span>
                      )}

                      {guidedStep === 'success' ? (
                        <div className="rounded-xl bg-[#FDF8EE] border-2 border-[#1B4D7E] p-4 space-y-3">
                          <div className="flex items-center gap-2 text-[#1B4D7E] font-bold">
                            <span className="w-6 h-6 rounded-full bg-[#E5A93C] text-[#14293D] flex items-center justify-center">
                              <Check className="w-4 h-4 stroke-[3]" />
                            </span>
                            <span className="text-base">Appointment Confirmed</span>
                          </div>

                          <div className="flex items-center justify-between border-y border-[#E5DEC9] py-2.5 text-sm">
                            <span className="text-[#4F6275] font-medium">Confirmation Code</span>
                            <span className="font-mono font-bold text-[#1B4D7E] text-base tabular-nums">
                              CH-2026-8419
                            </span>
                          </div>

                          <div className="space-y-1 text-sm text-[#14293D]">
                            <p className="font-bold">Appointment: {formData.service}</p>
                            <p className="tabular-nums">
                              Date: {formData.date} · Time: {formData.time}
                            </p>
                            <p>{formData.office}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-xl bg-[#FDF8EE] border border-[#E5D8BC] p-4 space-y-2.5">
                          <p className="text-base sm:text-lg font-bold text-[#14293D]">
                            Appointment: {formData.service}
                          </p>
                          <div className="space-y-1.5 text-sm text-[#334E68]">
                            <p className="flex items-center gap-2 tabular-nums">
                              <Calendar className="w-4 h-4 text-[#1B4D7E] shrink-0" />
                              <span>
                                <strong>Date:</strong> {formData.date} · <strong>Time:</strong>{' '}
                                {formData.time}
                              </span>
                            </p>
                            <p className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-[#1B4D7E] shrink-0" />
                              <span>{formData.office}</span>
                            </p>
                          </div>
                          <div className="pt-2 border-t border-[#E6DAC0] flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#4F6275] font-mono">
                            <span>ID: {formData.idNumber || '48291034-M'}</span>
                            <span>Phone: {formData.phone || '+1 (555) 234-8910'}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Steppy Mascot pointing red arrow right at the Confirmation Summary + Speech Bubble */}
                    {guideCompanionElement}
                  </div>
                </div>
              ) : (
                /* Raw Dense Legal Checkboxes & Submit Buttons when NOT spotlighted on Step 3 */
                <div className="relative z-10 pt-2 border-t border-[#E2E8F0] space-y-3">
                  <div className="space-y-2 text-[11px] text-[#334155]">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.acceptPrivacy}
                        onChange={(e) =>
                          onFormChange({ acceptPrivacy: e.target.checked })
                        }
                        className="mt-0.5 accent-[#1B4D7E]"
                      />
                      <span>
                        {a11y.calmMode
                          ? 'I agree to the City Hall privacy policy.'
                          : 'I hereby declare that I accept Municipal Data Protection Regulation (Annex IV-B) authorizing automated Civil Registry cross-verification.'}
                      </span>
                    </label>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.acceptNotifications}
                        onChange={(e) =>
                          onFormChange({ acceptNotifications: e.target.checked })
                        }
                        className="mt-0.5 accent-[#1B4D7E]"
                      />
                      <span>
                        {a11y.calmMode
                          ? 'Send me an SMS appointment reminder.'
                          : 'I consent to binding telematics notifications and SMS dispatch receipts pursuant to Decree 112/2023.'}
                      </span>
                    </label>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 motor-space">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onFormChange({
                            firstName: '',
                            lastName: '',
                            idNumber: '',
                            phone: '',
                            email: '',
                          })
                        }
                        className="px-3 py-1.5 text-xs font-semibold bg-[#E2E8F0] text-[#334155] border border-[#CBD5E1] rounded-sm cursor-pointer"
                      >
                        BACK
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onFormChange({
                            firstName: '',
                            lastName: '',
                            idNumber: '',
                            phone: '',
                            email: '',
                          })
                        }
                        className="px-3 py-1.5 text-xs font-bold bg-[#B33928] text-white rounded-sm cursor-pointer"
                      >
                        CANCEL
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-1.5 text-xs font-bold bg-[#1B4D7E] text-white rounded-sm hover:bg-[#123659] cursor-pointer"
                    >
                      SUBMIT
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>

        {/* RIGHT SIDEBAR: Social Services, Certificates, Support (matches inspiration!) */}
        {showSidebars && (
          <aside className="relative z-10 low-vision-hide-sidebar space-y-3 text-xs">
            <div className="bg-white border border-[#C8D0DA] rounded-sm p-3 space-y-1.5">
              <div className="font-bold text-[#14293D] border-b border-[#E2E8F0] pb-1">
                Social Services
              </div>
              <ul className="space-y-1 text-[11px] text-[#334155] list-disc pl-4">
                <li>Housing Assistance</li>
                <li>Senior Transit Pass</li>
                <li>Family Subsidies</li>
              </ul>
            </div>

            <div className="bg-white border border-[#C8D0DA] rounded-sm p-3 space-y-1.5">
              <div className="font-bold text-[#14293D] border-b border-[#E2E8F0] pb-1">
                Certificates
              </div>
              <ul className="space-y-1 text-[11px] text-[#334155] list-disc pl-4">
                <li>Residency Extract</li>
                <li>Birth Registry Copy</li>
                <li>Tax Clearance Proof</li>
              </ul>
            </div>

            <div className="bg-white border border-[#C8D0DA] rounded-sm p-3 space-y-1.5">
              <div className="font-bold text-[#14293D] border-b border-[#E2E8F0] pb-1">
                Support
              </div>
              {a11y.deafMode ? (
                <p className="text-[11px] font-semibold text-[#1B4D7E]">
                  Written Live Chat is active in the top bar above.
                </p>
              ) : (
                <>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1E293B]">
                    <Phone className="w-3.5 h-3.5 text-[#1B4D7E] shrink-0" />
                    <span>Call 010 (Mon–Fri)</span>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-snug">
                    Telephone support 08:30–14:00. Avg wait: 28 min.
                  </p>
                </>
              )}
              <button
                type="button"
                onClick={() =>
                  setSidebarNotice('Downloading 84-page Citizen Manual PDF (v7.4)...')
                }
                className="inline-flex items-center gap-1 text-[11px] text-[#1D4E89] underline cursor-pointer pt-0.5"
              >
                <FileText className="w-3 h-3" />
                <span>Manual PDF (84 pp)</span>
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
