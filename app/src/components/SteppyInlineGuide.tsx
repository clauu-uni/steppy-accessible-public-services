import React from 'react';
import {
  Volume2,
  VolumeX,
  HelpCircle,
  ArrowLeft,
  Check,
  Download,
  RotateCcw,
} from 'lucide-react';
import { AccessibilitySettings, GuidedStep } from '../types';
import { SteppyMascot } from './SteppyMascot';
import { AskSteppyHelper } from './AskSteppyHelper';

interface SteppyInlineGuideProps {
  step: GuidedStep;
  onStepChange: (step: GuidedStep) => void;
  onConfirmAppointment: () => void;
  onDownloadReceipt: () => void;
  downloaded: boolean;
  isSpeaking: boolean;
  onToggleSpeak: () => void;
  helperOpen: boolean;
  helperQuestion: string | null;
  onToggleHelper: () => void;
  onCloseHelper: () => void;
  a11y: AccessibilitySettings;
}

export const SteppyInlineGuide: React.FC<SteppyInlineGuideProps> = ({
  step,
  onStepChange,
  onConfirmAppointment,
  onDownloadReceipt,
  downloaded,
  isSpeaking,
  onToggleSpeak,
  helperOpen,
  helperQuestion,
  onToggleHelper,
  onCloseHelper,
  a11y,
}) => {
  const stepLabel = step === 'success' ? 'Done!' : `Step ${step} of 3`;

  const instructionTitle =
    step === 1
      ? 'Choose your service'
      : step === 2
        ? 'Enter your ID and phone'
        : step === 3
          ? 'Confirm your appointment'
          : 'Appointment confirmed!';

  const instructionSub =
    step === 1
      ? 'Click one option on the left, then press Continue.'
      : step === 2
        ? 'Fill the two highlighted fields in the City Hall form.'
        : step === 3
          ? 'Review your booking details on the left before confirming.'
          : 'Your free SMS confirmation is on its way.';

  const helperVerticalAnchor =
    step === 1
      ? 'lg:top-0'
      : step === 2
        ? 'lg:top-1/2 lg:-translate-y-1/2'
        : 'lg:bottom-0';

  return (
    <div className="relative z-30 flex flex-col gap-3 w-full">
      {/* Mascot + Speech Bubble Lockup */}
      <div
        className={`flex items-center gap-2 sm:gap-3 ${
          a11y.lowVisionMode ? 'flex-col items-start' : 'flex-row'
        }`}
      >
        {/* Steppy Character standing beside the highlighted form fields pointing red arrow up-left */}
        <div className="shrink-0 -ml-2 sm:-ml-3">
          <SteppyMascot
            mood={step === 'success' ? 'celebrating' : 'guiding'}
            size={a11y.lowVisionMode ? 100 : 122}
          />
        </div>

        {/* Speech Bubble with Pointer Tail */}
        <div
          className={`relative flex-1 min-w-[225px] rounded-2xl border-2 p-4 shadow-[0_12px_30px_rgba(27,77,126,0.18)] dyslexia-surface low-vision-contrast ${
            a11y.dyslexiaMode
              ? 'bg-[#FAF3E3] border-[#D7C6A5]'
              : 'bg-white border-[#E5A93C]'
          }`}
        >
          {/* Left Speech Bubble Tail (hidden when stacked in Low Vision mode) */}
          {!a11y.lowVisionMode && (
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 bg-white border-l-2 border-b-2 border-[#E5A93C]"
              style={
                a11y.dyslexiaMode
                  ? { backgroundColor: '#FAF3E3', borderColor: '#D7C6A5' }
                  : undefined
              }
            />
          )}

          {/* Top Row: Step Number + Speaker Read Aloud Button */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-xs font-semibold text-[#4F6275] tabular-nums">
              {stepLabel}
            </span>
            <button
              type="button"
              onClick={onToggleSpeak}
              aria-label={isSpeaking ? 'Stop reading step aloud' : 'Read step aloud'}
              title={isSpeaking ? 'Stop reading aloud' : 'Read step aloud'}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E] ${
                isSpeaking
                  ? 'bg-[#1B4D7E] text-white'
                  : 'bg-[#EEF4FA] text-[#1B4D7E] hover:bg-[#DCE9F5]'
              }`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 shrink-0" />
                  <span>Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Read</span>
                </>
              )}
            </button>
          </div>

          {a11y.screenReaderMode && (
            <span className="inline-block mb-1.5 px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-[#E5A93C] text-[#14293D]">
              4 · Guide Action
            </span>
          )}

          {/* Main Plain-Language Instruction */}
          <h3 className="text-base sm:text-lg font-bold text-[#14293D] leading-snug">
            {instructionTitle}
          </h3>
          <p className="text-xs text-[#4F6275] mt-1 leading-relaxed">
            {instructionSub}
          </p>

          {/* Step Controls */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 motor-space">
            {step === 1 && (
              <button
                type="button"
                onClick={() => onStepChange(2)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#1B4D7E] text-white text-sm font-bold hover:bg-[#123659] transition-colors cursor-pointer whitespace-nowrap"
              >
                Continue
              </button>
            )}

            {step === 2 && (
              <>
                <button
                  type="button"
                  onClick={() => onStepChange(1)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-[#D4C9B3] bg-white text-[#1B4D7E] text-xs font-bold hover:bg-[#FDF8EE] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStepChange(3)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#1B4D7E] text-white text-sm font-bold hover:bg-[#123659] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Continue
                </button>
              </>
            )}

            {step === 3 && (
              <>
                <button
                  type="button"
                  onClick={() => onStepChange(2)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-[#D4C9B3] bg-white text-[#1B4D7E] text-xs font-bold hover:bg-[#FDF8EE] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={onConfirmAppointment}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1B4D7E] text-white text-xs sm:text-sm font-bold hover:bg-[#123659] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Confirm appointment</span>
                </button>
              </>
            )}

            {step === 'success' && (
              <>
                <button
                  type="button"
                  onClick={onDownloadReceipt}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1B4D7E] text-white text-xs font-bold hover:bg-[#123659] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>{downloaded ? 'Saved!' : 'Download'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStepChange(1)}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl border border-[#D4C9B3] bg-white text-[#1B4D7E] text-xs font-bold hover:bg-[#FDF8EE] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restart</span>
                </button>
              </>
            )}
          </div>

          {/* Ask Steppy Button */}
          <button
            type="button"
            onClick={onToggleHelper}
            aria-expanded={helperOpen}
            className={`mt-2.5 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D7E] ${
              helperOpen
                ? 'bg-[#14293D] text-[#FDF8EE]'
                : 'bg-[#FDF8EE] text-[#1B4D7E] border border-[#E5A93C] hover:bg-[#F5E8C8]'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Ask Steppy</span>
          </button>

          {/* Contextual Ask Steppy Helper — Floating OUTSIDE the white spotlight box, to the RIGHT of Steppy's speech bubble */}
          {helperOpen && (
            <div
              className={`mt-3 lg:mt-0 lg:absolute lg:left-[calc(100%+32px)] ${helperVerticalAnchor} w-full lg:w-[310px] z-50`}
            >
              <AskSteppyHelper
                isOpen={helperOpen}
                onClose={onCloseHelper}
                initialQuestion={helperQuestion}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
