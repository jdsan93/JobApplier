import { cuesOf, type FieldEntry } from "../field-snapshot";
import type { StoredResume } from "../resume-store";

const RESUME_CUES: readonly string[] = ["resume", "resume/cv", "cv", "curriculum vitae"];

export async function attachResume(entries: FieldEntry[], resume: StoredResume | undefined): Promise<number> {
  if (!resume) return 0;
  let attached = 0;
  for (const entry of entries) {
    if (entry.type !== "file" || !entry.empty) continue;
    const cues = cuesOf(entry);
    if (!RESUME_CUES.some((cue) => cues.includes(cue))) continue;
    const file = new File([new Uint8Array(resume.bytes)], resume.fileName, { type: resume.mimeType });
    const transfer = new DataTransfer();
    transfer.items.add(file);
    const input = entry.control as HTMLInputElement;
    input.files = transfer.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    attached += 1;
  }
  return attached;
}
