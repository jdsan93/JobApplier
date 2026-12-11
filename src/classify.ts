import { cuesOf, type FieldEntry } from "./field-snapshot";
import {
  JOB_APPLICATION_CUES,
  PAYMENT_CARD_AUTOCOMPLETE,
  PAYMENT_CARD_CUES,
  PERSONAL_DATA_CUES,
} from "./cues";

const personalSet = new Set(PERSONAL_DATA_CUES);
const jobSet = new Set(JOB_APPLICATION_CUES);
const paymentSet = new Set(PAYMENT_CARD_CUES);

function matches(entry: FieldEntry, set: Set<string>): boolean {
  return cuesOf(entry).some((cue) => set.has(cue));
}

function isPayment(entry: FieldEntry): boolean {
  return PAYMENT_CARD_AUTOCOMPLETE.includes(entry.autocomplete) || matches(entry, paymentSet);
}

export interface ClassifierDiagnostics {
  isJobApplication: boolean;
  personalFieldCount: number;
  jobFieldCount: number;
  passwordFieldCount: number;
  paymentCardFieldCount: number;
}

export function diagnoseJobApplication(entries: FieldEntry[]): ClassifierDiagnostics {
  const personalFieldCount = entries.filter((e) => matches(e, personalSet)).length;
  const jobFieldCount = entries.filter((e) => matches(e, jobSet)).length;
  const passwordFieldCount = entries.filter((e) => e.type === "password").length;
  const paymentCardFieldCount = entries.filter(isPayment).length;
  return {
    isJobApplication:
      personalFieldCount >= 2 && jobFieldCount >= 1 && passwordFieldCount === 0 && paymentCardFieldCount === 0,
    personalFieldCount,
    jobFieldCount,
    passwordFieldCount,
    paymentCardFieldCount,
  };
}

export function isJobApplication(entries: FieldEntry[]): boolean {
  return diagnoseJobApplication(entries).isJobApplication;
}
