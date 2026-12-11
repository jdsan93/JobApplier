import { cuesOf, type FieldEntry } from "../field-snapshot";
import {
  ADDRESS_DETAILS_CUES,
  ADDRESS_LINE_CUES,
  CITY_CUES,
  COUNTRY_CUES,
  FULL_ADDRESS_CUES,
  LOCALITY_CUES,
  POSTAL_CODE_CUES,
  REGION_CUES,
  STREET_NUMBER_CUES,
} from "../cues";
import type { Profile } from "../profile-store";
import { nonBlank, TEXT_TYPES, type Target } from "./shared";

function hasCue(entry: FieldEntry, cues: readonly string[]): boolean {
  const own = cuesOf(entry);
  return cues.some((cue) => own.includes(cue));
}

export function streetLine(profile: Profile): string {
  return [profile.address?.streetNumbers, profile.address?.details].filter(nonBlank).join(", ");
}

export function fullAddress(profile: Profile): string {
  const address = profile.address;
  return [streetLine(profile), address?.city, address?.region, address?.postalCode].filter(nonBlank).join(" ");
}

export function mapAddress(entries: FieldEntry[], profile: Profile): Target[] {
  const targets: Target[] = [];
  for (const entry of entries) {
    if (!TEXT_TYPES.has(entry.type) || !entry.empty) continue;
    let value: string | undefined;
    if (hasCue(entry, STREET_NUMBER_CUES)) value = profile.address?.streetNumbers;
    else if (hasCue(entry, ADDRESS_DETAILS_CUES)) value = profile.address?.details;
    else if (hasCue(entry, ADDRESS_LINE_CUES)) value = streetLine(profile);
    else if (hasCue(entry, FULL_ADDRESS_CUES)) value = fullAddress(profile);
    else if (hasCue(entry, CITY_CUES)) value = profile.address?.city;
    else if (hasCue(entry, REGION_CUES)) value = profile.address?.region;
    else if (hasCue(entry, POSTAL_CODE_CUES)) value = profile.address?.postalCode;
    else if (hasCue(entry, COUNTRY_CUES)) value = profile.address?.country;
    else if (hasCue(entry, LOCALITY_CUES)) value = profile.address?.locality;
    if (nonBlank(value)) targets.push({ entry, value });
  }
  return targets;
}
