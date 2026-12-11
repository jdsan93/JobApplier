import { cuesOf, type FieldEntry } from "../field-snapshot";
import { EMAIL_CUES, GITHUB_CUES, LINKEDIN_CUES, PORTFOLIO_CUES } from "../cues";
import type { Profile } from "../profile-store";
import { nonBlank, TEXT_TYPES, type Target } from "./shared";

const RULES: Array<{ cues: readonly string[]; read: (profile: Profile) => string | undefined }> = [
  { cues: EMAIL_CUES, read: (p) => p.email },
  { cues: LINKEDIN_CUES, read: (p) => p.links?.linkedin },
  { cues: GITHUB_CUES, read: (p) => p.links?.github },
  { cues: PORTFOLIO_CUES, read: (p) => p.links?.portfolio },
];

export function mapText(entries: FieldEntry[], profile: Profile): Target[] {
  const targets: Target[] = [];
  for (const entry of entries) {
    if (!TEXT_TYPES.has(entry.type) || !entry.empty) continue;
    const cues = cuesOf(entry);
    const rule = RULES.find((r) => r.cues.some((cue) => cues.includes(cue)));
    const value = rule?.read(profile);
    if (nonBlank(value)) targets.push({ entry, value });
  }
  return targets;
}
