import { diagnoseJobApplication } from "./classify";
import { cuesOf, takeSnapshot, type FieldEntry } from "./field-snapshot";
import { isProfileStored, shouldRunPass } from "./fill-gate";
import { mapAddress } from "./mappers/address";
import { mapChoices } from "./mappers/choice";
import { mapDob } from "./mappers/dob";
import { mapNames } from "./mappers/name";
import { mapPhone } from "./mappers/phone";
import { resolveTargets } from "./mappers/resolve";
import { mapText } from "./mappers/text";
import { isAgreeControl, mapUserAdded } from "./mappers/user-added";
import type { Target } from "./mappers/shared";
import { loadProfile, type Profile } from "./profile-store";
import { loadResume, type StoredResume } from "./resume-store";
import { attachResume } from "./mappers/resume";
import { writeRadio } from "./widgets/radio";
import { writeSelect, writeSelectValueOrText } from "./widgets/select";
import { writeCombobox } from "./widgets/combobox";
import { writeText } from "./write-text";
import { COUNTRY_CODE_CUES, NATIONAL_NUMBER_CUES, PHONE_CUES } from "./cues";

export interface PassState {
  trigger: "icon" | "auto";
  autoModeOn: boolean;
  diagnostics?: boolean;
}

function applyTarget(target: Target): boolean {
  const entry: FieldEntry = target.entry;
  if (entry.type === "select-one") {
    const select = entry.control as HTMLSelectElement;
    return target.candidates ? writeSelectValueOrText(select, target.candidates) : writeSelect(select, target.value);
  }
  if (entry.type === "radio") return writeRadio(entry.radios ?? [], target.value);
  if (entry.type === "combobox") return writeCombobox(entry.control, target.value);
  return writeText(entry.control as HTMLInputElement | HTMLTextAreaElement, target.value);
}

function hasCue(entry: FieldEntry, cues: readonly string[]): boolean {
  const own = cuesOf(entry);
  return cues.some((cue) => own.includes(cue));
}

function fieldCue(entry: FieldEntry): string {
  return entry.label || entry.accessibleName || entry.placeholder || entry.type;
}

function phoneSkipReason(entry: FieldEntry, profile: Profile): string | undefined {
  if (hasCue(entry, COUNTRY_CODE_CUES)) {
    return profile.phone?.countryCode?.trim() ? undefined : "no stored phone country code";
  }
  if (hasCue(entry, NATIONAL_NUMBER_CUES)) {
    return profile.phone?.nationalNumber?.trim() ? undefined : "no stored phone national number";
  }
  if (!hasCue(entry, PHONE_CUES)) return undefined;
  if (!profile.phone?.nationalNumber?.trim()) return "no stored phone national number";
  return undefined;
}

function logDiagnostics(
  state: PassState,
  entries: FieldEntry[],
  profile: Profile,
  targetsByEntry: Map<FieldEntry, Target[]>,
  applied: Map<FieldEntry, boolean>,
  run: boolean,
  reason: string | undefined,
): void {
  if (!state.diagnostics) return;
  const fields = entries.map((entry) => {
    const candidates = targetsByEntry.get(entry) ?? [];
    let fieldReason = reason;
    let decision = "not-run";
    if (!reason && !entry.empty) {
      decision = "skipped";
      fieldReason = "field already has a value";
    } else if (!reason && isAgreeControl(entry)) {
      decision = "skipped";
      fieldReason = "agree-to-terms controls are never filled";
    } else if (!reason && candidates.length > 1) {
      decision = "skipped";
      fieldReason = "ambiguous: multiple stored matches";
    } else if (!reason && candidates.length === 1) {
      decision = applied.get(entry) ? "filled" : "skipped";
      fieldReason = applied.get(entry) ? "unique stored match" : "widget did not accept the stored match";
    } else if (!reason) {
      decision = "skipped";
      fieldReason = phoneSkipReason(entry, profile) ?? "no unique built-in or user-added match";
    }
    return {
      cue: fieldCue(entry),
      cues: { label: entry.label, accessibleName: entry.accessibleName, placeholder: entry.placeholder },
      type: entry.type,
      empty: entry.empty,
      decision,
      reason: fieldReason,
    };
  });
  const classifier = diagnoseJobApplication(entries);
  console.info("[JobApplier] fill diagnostics", {
    trigger: state.trigger,
    autoModeOn: state.autoModeOn,
    classifier,
    profileStored: isProfileStored(profile),
    passRan: run,
    reason,
    fields,
  });
}

export async function runFillPass(
  doc: Document,
  state: PassState,
  storedProfile?: Profile,
  storedResume?: StoredResume,
): Promise<boolean> {
  const loaded = storedProfile === undefined;
  const profile = storedProfile ?? (await loadProfile());
  const resume = storedResume ?? (loaded ? await loadResume() : undefined);
  const entries = takeSnapshot(doc);
  const classifier = diagnoseJobApplication(entries);
  const profileStored = isProfileStored(profile);
  const run = shouldRunPass({
    trigger: state.trigger,
    autoModeOn: state.autoModeOn,
    isJobApplication: classifier.isJobApplication,
    profileStored,
  });
  const gateReason = !classifier.isJobApplication
    ? "page did not meet job-application field counts or contains a password/payment-card field"
    : !profileStored
      ? "no non-blank profile facts are stored"
      : state.trigger === "auto" && !state.autoModeOn
        ? "auto-mode is off"
        : undefined;
  if (!run) {
    logDiagnostics(state, entries, profile, new Map(), new Map(), false, gateReason);
    return false;
  }

  const candidates = [
    ...mapNames(entries, profile),
    ...mapPhone(entries, profile),
    ...mapAddress(entries, profile),
    ...mapDob(entries, profile),
    ...mapText(entries, profile),
    ...mapChoices(entries, profile),
    ...mapUserAdded(entries, profile),
  ];
  const targetsByEntry = new Map<FieldEntry, Target[]>();
  for (const target of candidates) {
    const forEntry = targetsByEntry.get(target.entry) ?? [];
    forEntry.push(target);
    targetsByEntry.set(target.entry, forEntry);
  }
  const targets = resolveTargets(candidates).filter((target) => !isAgreeControl(target.entry));

  const applied = new Map<FieldEntry, boolean>();
  for (const target of targets) applied.set(target.entry, applyTarget(target));
  await attachResume(entries, resume);
  logDiagnostics(state, entries, profile, targetsByEntry, applied, true, undefined);
  return true;
}
