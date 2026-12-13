import { useEffect, useMemo, useState } from 'react';
import {
  AccessibilitySettings,
  AppointmentFormData,
  DemoMode,
  GuidedStep,
} from './types';
import { DemoControlBar } from './components/DemoControlBar';
import { BrowserFrame } from './components/BrowserFrame';
import { AccessibilityPopup } from './components/AccessibilityPopup';
import { InitialProfileSetup } from './components/InitialProfileSetup';
import { GovernmentPortal } from './components/GovernmentPortal';
import { ScamShieldOverlay } from './components/ScamShieldOverlay';
import { speakText, stopSpeaking } from './utils/speech';

const INITIAL_A11Y: AccessibilitySettings = {
  calmMode: false,
  dyslexiaMode: false,
  lowVisionMode: false,
  motorMode: false,
  deafMode: false,
  screenReaderMode: false,
};

const INITIAL_FORM: AppointmentFormData = {
  firstName: 'Elena',
  lastName: 'Morales',
  idNumber: '48291034-M',
  phone: '+1 (555) 234-8910',
  email: 'elena.morales@example.com',
  service: 'Municipal Registry',
  office: 'Central Office',
  date: 'January 14',
  time: '10:30 AM',
  acceptPrivacy: false,
  acceptNotifications: false,
  acceptFeeNotice: false,
};

export default function App() {
  const [mode, setMode] = useState<DemoMode>('after');
  const [a11y, setA11y] = useState<AccessibilitySettings>(INITIAL_A11Y);
  const [profileSetupDone, setProfileSetupDone] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formData, setFormData] = useState<AppointmentFormData>(INITIAL_FORM);
  const [guidedStep, setGuidedStep] = useState<GuidedStep>(1);
  const [scamDismissed, setScamDismissed] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [spokenCaption, setSpokenCaption] = useState<string | null>(null);
  const [sessionMinutesLeft, setSessionMinutesLeft] = useState(20);

  const activeA11yCount = useMemo(
    () => Object.values(a11y).filter(Boolean).length,
    [a11y]
  );

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isPopupOpen) {
        setIsPopupOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPopupOpen]);

  const handleModeChange = (nextMode: DemoMode) => {
    stopSpeaking();
    setIsSpeaking(false);
    setSpokenCaption(null);
    setMode(nextMode);
    if (nextMode === 'scam') {
      setScamDismissed(false);
    }
  };

  const handleToggleA11y = (key: keyof AccessibilitySettings) => {
    setA11y((prev) => ({ ...prev, [key]: !prev[key] }));
    if (mode === 'before') {
      setMode('after');
      setProfileSetupDone(true);
    }
  };

  const handleResetA11y = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setSpokenCaption(null);
    setA11y(INITIAL_A11Y);
  };

  const handleFormChange = (patch: Partial<AppointmentFormData>) => {
    setFormData((prev) => ({ ...prev, ...patch }));
  };

  const handleStepChange = (nextStep: GuidedStep) => {
    stopSpeaking();
    setIsSpeaking(false);
    setSpokenCaption(null);
    setGuidedStep(nextStep);
  };

  const handleReadAloud = (text: string) => {
    setSpokenCaption(text);
    speakText(
      text,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleStopSpeaking = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  const handleReload = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setSpokenCaption(null);
    setGuidedStep(1);
    setScamDismissed(false);
    if (mode === 'after') {
      setProfileSetupDone(false);
    }
  };

  const handleExtendSession = () => {
    setSessionMinutesLeft((prev) => prev + 15);
  };

  // In "Before (Cluttered Portal)" mode, always show the untouched original government page for crystal-clear pitch contrast.
  const effectiveA11y: AccessibilitySettings =
    mode === 'before' ? INITIAL_A11Y : a11y;

  const a11yClasses = [
    effectiveA11y.calmMode ? 'a11y-calm' : '',
    effectiveA11y.dyslexiaMode ? 'a11y-dyslexia' : '',
    effectiveA11y.lowVisionMode ? 'a11y-low-vision' : '',
    effectiveA11y.motorMode ? 'a11y-motor' : '',
    effectiveA11y.deafMode ? 'a11y-deaf' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const showInitialSetup = mode === 'after' && !profileSetupDone;
  const isSteppyGuided = mode === 'after' && profileSetupDone;
  const isBackdropBlocked =
    showInitialSetup || (mode === 'scam' && !scamDismissed);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF8EE] text-[#14293D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#1B4D7E] focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-[#1B4D7E]"
      >
        Skip to main content
      </a>

      {/* Top Presenter Control Bar */}
      <DemoControlBar
        mode={mode}
        onModeChange={handleModeChange}
        activeA11yCount={activeA11yCount}
        onToggleA11yPopup={() => setIsPopupOpen((prev) => !prev)}
      />

      {/* Spacious Demo Stage */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 outline-none"
      >
        {/* Quiet context line showing current pitch mode */}
        <div className="max-w-[1320px] mx-auto mb-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#4F6275]">
          <div>
            {mode === 'before' && (
              <span>
                Showing the original{' '}
                <strong className="text-[#14293D]">City Hall Electronic Office</strong> before
                Steppy — dense navigation, legal walls, and all fields at once.
              </span>
            )}
            {mode === 'after' && !profileSetupDone && (
              <span>
                <strong className="text-[#1B4D7E]">Step 0 · Initial Profile Setup:</strong> Choose
                your accessibility profile(s) so Steppy adapts the original City Hall website in
                place.
              </span>
            )}
            {mode === 'after' && profileSetupDone && (
              <span>
                <strong className="text-[#1B4D7E]">After with Steppy:</strong> The same City Hall
                fields, adapted live to your profile with Steppy pointing out each step.
              </span>
            )}
            {mode === 'scam' && (
              <span>
                <strong className="text-[#A82C1B]">Anti-Scam Simulation:</strong> Demonstrating
                Steppy&apos;s calm protection on a lookalike domain.
              </span>
            )}
          </div>

          {activeA11yCount > 0 && (
            <div className="flex items-center gap-2 text-xs font-medium text-[#1B4D7E]">
              <span>
                Profile:{' '}
                {[
                  a11y.calmMode && 'Autism / Calm',
                  a11y.dyslexiaMode && 'Dyslexia-Friendly',
                  a11y.lowVisionMode && 'Low Vision 200%',
                  a11y.motorMode && 'Motor / Keyboard',
                  a11y.deafMode && 'Deaf / Captions',
                  a11y.screenReaderMode && 'Screen Reader',
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </div>
          )}
        </div>

        {/* Simulated Chrome Browser Frame */}
        <BrowserFrame
          mode={mode}
          isPopupOpen={isPopupOpen}
          activeA11yCount={activeA11yCount}
          onTogglePopup={() => setIsPopupOpen((prev) => !prev)}
          onReload={handleReload}
          popupSlot={
            <AccessibilityPopup
              isOpen={isPopupOpen}
              settings={a11y}
              onToggle={handleToggleA11y}
              onResetAll={handleResetA11y}
              onClose={() => setIsPopupOpen(false)}
            />
          }
        >
          {/* Viewport Container Receiving Real Live 360° Accessibility Classes */}
          <div className={`relative ${a11yClasses}`}>
            {/* The Real City Hall Portal — Adapted In-Place when Steppy is Active */}
            <GovernmentPortal
              formData={formData}
              onFormChange={handleFormChange}
              a11y={effectiveA11y}
              isSteppyGuided={isSteppyGuided}
              guidedStep={guidedStep}
              onGuidedStepChange={handleStepChange}
              onOpenProfileSetup={() => setProfileSetupDone(false)}
              isScamSite={mode === 'scam'}
              onLeaveScamSite={() => {
                setProfileSetupDone(true);
                handleModeChange('after');
              }}
              isSpeaking={isSpeaking}
              spokenCaption={spokenCaption}
              onReadAloud={handleReadAloud}
              onStopSpeaking={handleStopSpeaking}
              sessionMinutesLeft={sessionMinutesLeft}
              onExtendSession={handleExtendSession}
              backdropBlocked={isBackdropBlocked}
            />

            {/* Initial 360° Accessibility Profile Setup (decides your profile before adapting the page) */}
            {showInitialSetup && (
              <InitialProfileSetup
                settings={a11y}
                onToggle={handleToggleA11y}
                onResetAll={handleResetA11y}
                onCompleteSetup={() => {
                  setProfileSetupDone(true);
                  setGuidedStep(1);
                }}
              />
            )}

            {/* Feature 4: Proactive Anti-Scam Shield */}
            {mode === 'scam' && !scamDismissed && (
              <ScamShieldOverlay
                onLeaveSafely={() => {
                  setProfileSetupDone(true);
                  handleModeChange('after');
                }}
                onContinueAnyway={() => setScamDismissed(true)}
              />
            )}
          </div>
        </BrowserFrame>
      </main>
    </div>
  );
}
