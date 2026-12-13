export type DemoMode = 'before' | 'after' | 'scam';

export interface AccessibilitySettings {
  calmMode: boolean;
  dyslexiaMode: boolean;
  lowVisionMode: boolean;
  motorMode: boolean;
  deafMode: boolean;
  screenReaderMode: boolean;
}

export type ServiceOption =
  | 'Municipal Registry'
  | 'ID Renewal'
  | 'Tax Appointment';

export interface AppointmentFormData {
  firstName: string;
  lastName: string;
  idNumber: string;
  phone: string;
  email: string;
  service: ServiceOption;
  office: string;
  date: string;
  time: string;
  acceptPrivacy: boolean;
  acceptNotifications: boolean;
  acceptFeeNotice: boolean;
}

export type GuidedStep = 1 | 2 | 3 | 'success';

export interface HelperMessage {
  id: string;
  question: string;
  answer: string;
  sourceRule: string;
}
