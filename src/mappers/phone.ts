import { cuesOf, type FieldEntry } from "../field-snapshot";
import { COUNTRY_CODE_CUES, NATIONAL_NUMBER_CUES, PHONE_CUES } from "../cues";
import type { Profile } from "../profile-store";
import { nonBlank, TEXT_TYPES, type Target } from "./shared";

function hasCue(entry: FieldEntry, cues: readonly string[]): boolean {
  const own = cuesOf(entry);
  return cues.some((cue) => own.includes(cue));
}

export function mapPhone(entries: FieldEntry[], profile: Profile): Target[] {
  const targets: Target[] = [];
  for (const entry of entries) {
    if (!TEXT_TYPES.has(entry.type) || !entry.empty) continue;
    let value: string | undefined;
    if (hasCue(entry, COUNTRY_CODE_CUES)) value = profile.phone?.countryCode;
    else if (hasCue(entry, NATIONAL_NUMBER_CUES)) value = profile.phone?.nationalNumber;
    else if (hasCue(entry, PHONE_CUES)) value = profile.phone?.nationalNumber;
    if (nonBlank(value)) targets.push({ entry, value });
  }
  return targets;
}
