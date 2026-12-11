import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function stubChromeLocal() {
  const backing = new Map<string, unknown>();
  const local = {
    get: vi.fn(async (key: string) => ({ [key]: backing.get(key) })),
    set: vi.fn(async (items: Record<string, unknown>) => {
      for (const [k, v] of Object.entries(items)) backing.set(k, v);
    }),
  };
  vi.stubGlobal("chrome", { storage: { local } });
  return { backing, local };
}

describe("resume store", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("saveResume stores fileName, mimeType, and base64 bytes under the resume key of chrome.storage.local, and loadResume returns the same fileName, mimeType, and bytes after a fresh module instance", async () => {
    const { backing } = stubChromeLocal();
    const store = await import("../src/resume-store");
    const bytes = new Uint8Array([37, 80, 68, 70, 0, 255, 128]);

    await store.saveResume({ fileName: "cv.pdf", mimeType: "application/pdf", bytes });

    const stored = backing.get("resume") as { fileName: string; mimeType: string; base64: string };
    expect(stored.fileName).toBe("cv.pdf");
    expect(stored.mimeType).toBe("application/pdf");
    expect(stored.base64).toBe(Buffer.from(bytes).toString("base64"));

    vi.resetModules();
    const fresh = await import("../src/resume-store");
    const loaded = await fresh.loadResume();
    expect(loaded?.fileName).toBe("cv.pdf");
    expect(loaded?.mimeType).toBe("application/pdf");
    expect(Array.from(loaded!.bytes)).toEqual(Array.from(bytes));
  });
});
