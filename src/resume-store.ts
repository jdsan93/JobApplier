export interface StoredResume {
  fileName: string;
  mimeType: string;
  bytes: Uint8Array;
}

interface StoredResumeRecord {
  fileName: string;
  mimeType: string;
  base64: string;
}

const RESUME_KEY = "resume";

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export async function saveResume(resume: StoredResume): Promise<void> {
  const record: StoredResumeRecord = {
    fileName: resume.fileName,
    mimeType: resume.mimeType,
    base64: toBase64(resume.bytes),
  };
  await chrome.storage.local.set({ [RESUME_KEY]: record });
}

export async function loadResume(): Promise<StoredResume | undefined> {
  const stored = await chrome.storage.local.get(RESUME_KEY);
  const record = stored[RESUME_KEY] as StoredResumeRecord | undefined;
  if (!record) return undefined;
  try {
    return { fileName: record.fileName, mimeType: record.mimeType, bytes: fromBase64(record.base64) };
  } catch {
    return undefined;
  }
}
