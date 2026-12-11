import type { FieldEntry } from "../field-snapshot";
import type { Target } from "./shared";

export function resolveTargets(targets: Target[]): Target[] {
  const byEntry = new Map<FieldEntry, Target[]>();
  for (const target of targets) {
    const list = byEntry.get(target.entry) ?? [];
    list.push(target);
    byEntry.set(target.entry, list);
  }
  return Array.from(byEntry.values())
    .filter((list) => list.length === 1)
    .map(([target]) => target);
}
