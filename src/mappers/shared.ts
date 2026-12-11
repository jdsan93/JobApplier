import type { FieldEntry } from "../field-snapshot";

export interface Target {
  entry: FieldEntry;
  value: string;
  candidates?: string[];
}

export const TEXT_TYPES: ReadonlySet<string> = new Set(["text", "email", "url", "tel", "search", "textarea"]);

export function nonBlank(value: string | undefined): value is string {
  return value !== undefined && value.trim().length > 0;
}
