import React, { useState } from 'react';
import { X, Send, ShieldCheck, HelpCircle, CheckCircle2 } from 'lucide-react';
import { HelperMessage } from '../types';

interface AskSteppyHelperProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuestion?: string | null;
}

const QUICK_QUESTIONS: {
  question: string;
  answer: string;
  sourceRule: string;
}[] = [
  {
    question: 'Why do they need my ID?',
    answer:
      'City Hall uses your ID or passport number to match your reservation to you when you arrive at the desk. This prevents duplicate bookings and lets staff prepare your file ahead of time.',
    sourceRule: 'Verified rule · Municipal Registry Guideline §4.1',
  },
  {
    question: 'Is it safe to share my phone here?',
    answer:
      'Yes — you are on the verified official domain cityhall.gov. Your mobile number is used only to send your free SMS booking confirmation and a reminder 24 hours before your visit.',
    sourceRule: 'Verified rule · City Hall Data Notice (GDPR Art. 6)',
  },
  {
    question: 'Is this step mandatory?',
    answer:
      'Your ID number and mobile phone are required to issue a booking code. Your email address and extra portal newsletters are optional — Steppy skips optional clutter for you.',
    sourceRule: 'Verified rule · Public Appointment Procedure §2.3',
  },
];

function getRuleBasedAnswer(input: string): { answer: string; sourceRule: string } {
  const lower = input.toLowerCase();

  if (lower.includes('id') || lower.includes('passport') || lower.includes('document')) {
    return {
      answer:
        'You only need your ID or passport number to reserve the slot now. On the day of your visit, bring the physical ID card or passport along with your confirmation code.',
      sourceRule: 'Verified rule · Municipal Identification Standard §4.1',
    };
  }
  if (lower.includes('phone') || lower.includes('sms') || lower.includes('safe') || lower.includes('privacy')) {
    return {
      answer:
        'Sharing your mobile phone on cityhall.gov is safe and encrypted. City Hall uses it strictly for your booking confirmation text — never for marketing.',
      sourceRule: 'Verified rule · Municipal Privacy Charter §6.2',
    };
  }
  if (lower.includes('mandatory') || lower.includes('required') || lower.includes('optional')) {
    return {
      answer:
        'Selecting a service, entering your ID or passport number, and providing a mobile phone are mandatory. All other portal checkboxes and side forms are optional.',
      sourceRule: 'Verified rule · Citizen Appointment Guide §2.3',
    };
  }
  if (lower.includes('fee') || lower.includes('cost') || lower.includes('pay') || lower.includes('free') || lower.includes('money')) {
    return {
      answer:
        'Booking an appointment at City Hall is 100% free. You will never be asked for a credit card or booking fee on cityhall.gov.',
      sourceRule: 'Verified rule · Municipal Fee Schedule (Free Service)',
    };
  }
  if (lower.includes('cancel') || lower.includes('reschedule') || lower.includes('change') || lower.includes('late')) {
    return {
      answer:
        'You can reschedule or cancel free of charge up to 2 hours before your appointment using the link in your SMS confirmation message.',
      sourceRule: 'Verified rule · Appointment Modification Policy §5.1',
    };
  }
  if (lower.includes('long') || lower.includes('time') || lower.includes('arrive') || lower.includes('early')) {
    return {
      answer:
        'Most Municipal Registry and ID Renewal visits take 10 to 15 minutes. Arriving 5 minutes before 10:30 AM at Central Office is plenty of time.',
      sourceRule: 'Verified rule · Central Office Visitor Info',
    };
  }

  return {
    answer:
      'Based on verified City Hall rules: your appointment is free, takes about 15 minutes at Central Office, and only requires your physical ID when you arrive. You can change or cancel anytime via SMS.',
    sourceRule: 'Verified rule · City Hall Official Citizen Guide',
  };
}

export const AskSteppyHelper: React.FC<AskSteppyHelperProps> = ({
  isOpen,
  onClose,
  initialQuestion,
}) => {
  const [customInput, setCustomInput] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<HelperMessage>(() => {
    if (initialQuestion) {
      const matched = QUICK_QUESTIONS.find((q) => q.question === initialQuestion);
      if (matched) {
        return { id: 'init', ...matched };
      }
      const computed = getRuleBasedAnswer(initialQuestion);
      return { id: 'init', question: initialQuestion, ...computed };
    }
    return {
      id: 'default',
      ...QUICK_QUESTIONS[0],
    };
  });

  React.useEffect(() => {
    if (initialQuestion) {
      const matched = QUICK_QUESTIONS.find((q) => q.question === initialQuestion);
      if (matched) {
        setSelectedMessage({ id: String(Date.now()), ...matched });
      } else {
        setSelectedMessage({
          id: String(Date.now()),
          question: initialQuestion,
          ...getRuleBasedAnswer(initialQuestion),
        });
      }
    }
  }, [initialQuestion]);

  if (!isOpen) return null;

  const handleQuickClick = (item: (typeof QUICK_QUESTIONS)[number]) => {
    setSelectedMessage({
      id: String(Date.now()),
      ...item,
    });
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    const response = getRuleBasedAnswer(trimmed);
    setSelectedMessage({
      id: String(Date.now()),
      question: trimmed,
      ...response,
    });
    setCustomInput('');
  };

  return (
    <div
      role="dialog"
      aria-label="Ask Steppy plain-language helper"
      className="w-full rounded-2xl bg-[#FDF8EE] border-2 border-[#E5A93C] shadow-[0_14px_34px_rgba(27,77,126,0.16)] overflow-hidden text-[#14293D]"
    >
      {/* Header */}
      <div className="px-4 py-3 bg-white border-b border-[#E5DEC9] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-[#E5A93C] text-[#14293D] flex items-center justify-center font-bold">
            <HelpCircle className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-[#1B4D7E] leading-tight">
              Ask Steppy
            </h3>
            <p className="text-[11px] text-[#4F6275]">
              Plain-language answers from official City Hall rules
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Ask Steppy helper"
          className="p-1.5 rounded-lg text-[#4F6275] hover:bg-[#F5ECD9] hover:text-[#1B4D7E] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-3.5">
        {/* Quick Clickable Questions */}
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#4F6275]">Common questions</p>
          <div className="flex flex-col gap-1.5">
            {QUICK_QUESTIONS.map((item) => {
              const isSelected = selectedMessage.question === item.question;
              return (
                <button
                  key={item.question}
                  type="button"
                  onClick={() => handleQuickClick(item)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B4D7E] text-white border-[#1B4D7E]'
                      : 'bg-white text-[#1B4D7E] border-[#DDD3BE] hover:border-[#E5A93C] hover:bg-[#FFFDF8]'
                  }`}
                >
                  {item.question}
                </button>
              );
            })}
          </div>
        </div>

        {/* Calm Answer Card */}
        <div className="p-3.5 rounded-xl bg-white border border-[#E2DAC7] space-y-2">
          <p className="text-xs font-bold text-[#1B4D7E]">
            {selectedMessage.question}
          </p>
          <p className="text-sm text-[#14293D] leading-relaxed">
            {selectedMessage.answer}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#4F6275] pt-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#1B4D7E] shrink-0" />
            <span>{selectedMessage.sourceRule}</span>
          </div>
        </div>

        {/* Custom Question Input */}
        <form onSubmit={handleCustomSubmit} className="flex items-center gap-2">
          <label htmlFor="ask-steppy-input" className="sr-only">
            Ask Steppy your own question
          </label>
          <input
            id="ask-steppy-input"
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Ask a question (e.g. Is there a fee?)"
            className="flex-1 px-3 py-2 text-xs rounded-xl bg-white border border-[#D4C9B3] text-[#14293D] placeholder:text-[#7A8B9C] focus:outline-2 focus:outline-[#1B4D7E]"
          />
          <button
            type="submit"
            aria-label="Send question"
            className="px-3 py-2 rounded-xl bg-[#1B4D7E] text-white hover:bg-[#123659] transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Local-First & GDPR Safe Privacy Badge */}
        <div className="pt-2 border-t border-[#E5DEC9] flex items-start gap-2 text-[11px] text-[#35506B]">
          <ShieldCheck className="w-4 h-4 text-[#1B4D7E] shrink-0 mt-0.5" />
          <span className="leading-snug">
            <strong className="text-[#14293D]">Local-First &amp; GDPR Safe:</strong> Your personal
            inputs never leave your device.
          </span>
        </div>
      </div>
    </div>
  );
};
