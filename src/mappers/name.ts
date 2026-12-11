import { cuesOf, type FieldEntry } from "../field-snapshot";
import { FIRST_NAME_CUES, FULL_NAME_CUES, LAST_NAME_CUES, MIDDLE_NAME_CUES } from "../cues";
import type { Profile } from "../profile-store";
import { nonBlank, type Target } from "./shared";

type NameGroup = "full" | "first" | "middle" | "last";
type NamePiece = "first" | "middle" | "last";

const GROUPS: Array<{ group: NameGroup; cues: readonly string[] }> = [
  { group: "full", cues: FULL_NAME_CUES },
  { group: "first", cues: FIRST_NAME_CUES },
  { group: "middle", cues: MIDDLE_NAME_CUES },
  { group: "last", cues: LAST_NAME_CUES },
];

const NAME_CUES = new Set(GROUPS.flatMap((g) => g.cues));

function groupOf(entry: FieldEntry): NameGroup | undefined {
  const cues = cuesOf(entry);
  return GROUPS.find((g) => g.cues.some((cue) => cues.includes(cue)))?.group;
}

const EXACT_LABEL_PIECES: Record<string, NamePiece> = {
  "first name": "first",
  "primer nombre": "first",
  "middle name": "middle",
  "segundo nombre": "middle",
  "last name": "last",
  "apellido": "last",
};

function foldLabel(entry: FieldEntry): string {
  return entry.label.trim().replace(/[A-Z]/g, (c) => c.toLowerCase());
}

function pieceValue(piece: NamePiece, profile: Profile): string | undefined {
  return profile.name?.[piece];
}

function fullValue(profile: Profile): string {
  return [profile.name?.first, profile.name?.middle, profile.name?.last].filter(nonBlank).join(" ");
}

function targetFor(entry: FieldEntry, value: string | undefined): Target[] {
  return nonBlank(value) ? [{ entry, value }] : [];
}

export function mapNames(entries: FieldEntry[], profile: Profile): Target[] {
  const counted = entries.filter((e) => cuesOf(e).some((cue) => NAME_CUES.has(cue)));

  if (counted.length === 1) {
    const [entry] = counted;
    if (!entry.empty) return [];
    const group = groupOf(entry);
    if (group === "full") return targetFor(entry, fullValue(profile));
    if (group) return targetFor(entry, pieceValue(group, profile));
    return [];
  }

  if (counted.length === 2) {
    return counted.flatMap((entry) => {
      const group = groupOf(entry);
      if (!entry.empty || (group !== "first" && group !== "last")) return [];
      return targetFor(entry, pieceValue(group, profile));
    });
  }

  if (counted.length === 3) {
    return counted.flatMap((entry) => {
      const group = groupOf(entry);
      if (!entry.empty || !group || group === "full") return [];
      return targetFor(entry, pieceValue(group, profile));
    });
  }

  if (counted.length >= 4) {
    return counted.flatMap((entry) => {
      if (!entry.empty) return [];
      const piece = EXACT_LABEL_PIECES[foldLabel(entry)];
      return piece ? targetFor(entry, pieceValue(piece, profile)) : [];
    });
  }

  return [];
}
