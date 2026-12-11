import { cuesOf, type FieldEntry } from "../field-snapshot";
import {
  DISABILITY_CUES,
  GENDER_CUES,
  HOW_HEARD_CUES,
  RACE_ETHNICITY_CUES,
  US_SPONSORSHIP_CUES,
  US_WORK_AUTHORIZATION_CUES,
  VETERAN_CUES,
} from "../cues";
import type { Profile } from "../profile-store";
import { nonBlank, type Target } from "./shared";

const CHOICE_TYPES: ReadonlySet<string> = new Set(["select-one", "radio", "combobox"]);

const RULES: Array<{ cues: readonly string[]; read: (profile: Profile) => string | undefined }> = [
  { cues: US_WORK_AUTHORIZATION_CUES, read: (p) => p.usWorkAuthorization },
  { cues: US_SPONSORSHIP_CUES, read: (p) => p.usSponsorshipNeeded },
  { cues: GENDER_CUES, read: (p) => p.eeo?.gender },
  { cues: RACE_ETHNICITY_CUES, read: (p) => p.eeo?.raceEthnicity },
  { cues: VETERAN_CUES, read: (p) => p.eeo?.veteran },
  { cues: DISABILITY_CUES, read: (p) => p.eeo?.disability },
  { cues: HOW_HEARD_CUES, read: (p) => p.howHeard },
];

export function mapChoices(entries: FieldEntry[], profile: Profile): Target[] {
  const targets: Target[] = [];
  for (const entry of entries) {
    if (!CHOICE_TYPES.has(entry.type) || !entry.empty) continue;
    const cues = cuesOf(entry);
    const rule = RULES.find((r) => r.cues.some((cue) => cues.includes(cue)));
    const value = rule?.read(profile);
    if (nonBlank(value)) targets.push({ entry, value });
  }
  return targets;
}
