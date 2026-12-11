import { cuesOf, type FieldEntry } from "../field-snapshot";
import { DOB_CUES, DOB_DAY_CUES, DOB_MONTH_CUES, DOB_YEAR_CUES } from "../cues";
import type { Profile } from "../profile-store";
import { nonBlank, TEXT_TYPES, type Target } from "./shared";

type Token = "dd" | "mm" | "yyyy" | "yy";

const PATTERN = /\b(yyyy|aaaa|yy|aa|dd|mm)([/.-])(yyyy|aaaa|yy|aa|dd|mm)\2(yyyy|aaaa|yy|aa|dd|mm)\b/i;

function normalizeToken(token: string): Token {
  const lower = token.toLowerCase();
  if (lower === "aaaa") return "yyyy";
  if (lower === "aa") return "yy";
  return lower as Token;
}

export function parseFormat(text: string): { tokens: Token[]; separator: string } | undefined {
  const match = PATTERN.exec(text);
  if (!match) return undefined;
  const tokens = [match[1], match[3], match[4]].map(normalizeToken);
  const year = tokens.filter((t) => t === "yyyy" || t === "yy");
  if (!tokens.includes("dd") || !tokens.includes("mm") || year.length !== 1) return undefined;
  return { tokens, separator: match[2] };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function yearText(year: number, twoDigit: boolean): string {
  return twoDigit ? String(year).slice(-2) : String(year);
}

function formatDate(dob: NonNullable<Profile["dateOfBirth"]>, tokens: Token[], separator: string): string {
  return tokens
    .map((t) => {
      if (t === "dd") return pad(dob.day);
      if (t === "mm") return pad(dob.month);
      return yearText(dob.year, t === "yy");
    })
    .join(separator);
}

function partCandidates(
  cues: string[],
  entry: FieldEntry,
  dob: NonNullable<Profile["dateOfBirth"]>,
): string[] | undefined {
  const isSelect = entry.type === "select-one";
  if (!TEXT_TYPES.has(entry.type) && !isSelect) return undefined;
  if (DOB_MONTH_CUES.some((cue) => cues.includes(cue))) {
    return isSelect ? [pad(dob.month), String(dob.month)] : [pad(dob.month)];
  }
  if (DOB_DAY_CUES.some((cue) => cues.includes(cue))) {
    return isSelect ? [pad(dob.day), String(dob.day)] : [pad(dob.day)];
  }
  if (DOB_YEAR_CUES.some((cue) => cues.includes(cue))) {
    if (isSelect) return [String(dob.year)];
    return [yearText(dob.year, entry.maxlength === 2)];
  }
  return undefined;
}

export function mapDob(entries: FieldEntry[], profile: Profile): Target[] {
  const dob = profile.dateOfBirth;
  if (!dob) return [];
  const targets: Target[] = [];
  for (const entry of entries) {
    if (!entry.empty) continue;
    const cues = cuesOf(entry);
    const candidates = partCandidates(cues, entry, dob);
    if (candidates !== undefined) {
      if (nonBlank(candidates[0])) targets.push({ entry, value: candidates[0], candidates });
      continue;
    }
    if (!DOB_CUES.some((cue) => cues.includes(cue))) continue;
    if (entry.type === "date") {
      targets.push({ entry, value: `${dob.year}-${pad(dob.month)}-${pad(dob.day)}` });
      continue;
    }
    if (!TEXT_TYPES.has(entry.type)) continue;
    const format = parseFormat(entry.placeholder) ?? parseFormat(entry.label);
    if (!format) continue;
    const value = formatDate(dob, format.tokens, format.separator);
    if (nonBlank(value)) targets.push({ entry, value });
  }
  return targets;
}
