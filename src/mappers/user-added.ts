import { cuesOf, normalizeCue, type FieldEntry } from "../field-snapshot";
import { AGREE_TO_TERMS_CUES } from "../cues";
import type { Profile } from "../profile-store";
import { nonBlank, type Target } from "./shared";

export function isAgreeControl(entry: FieldEntry): boolean {
  const cues = cuesOf(entry);
  return AGREE_TO_TERMS_CUES.some((cue) => cues.includes(normalizeCue(cue)));
}

const MATCHABLE_TYPES: ReadonlySet<string> = new Set([
  "text",
  "email",
  "url",
  "tel",
  "search",
  "textarea",
  "select-one",
  "radio",
  "combobox",
]);

function cueTexts(entry: FieldEntry): string[] {
  return [entry.label, entry.accessibleName, entry.placeholder].map((text) => text.trim());
}

export function mapUserAdded(entries: FieldEntry[], profile: Profile): Target[] {
  const targets: Target[] = [];
  for (const entry of entries) {
    if (!MATCHABLE_TYPES.has(entry.type) || !entry.empty || isAgreeControl(entry)) continue;
    const cues = cueTexts(entry);
    for (const fact of profile.userAdded) {
      const questions = fact.questions.map((q) => q.trim());
      if (cues.some((cue) => nonBlank(cue) && questions.includes(cue))) {
        targets.push({ entry, value: fact.value });
      }
    }
  }
  return targets;
}
