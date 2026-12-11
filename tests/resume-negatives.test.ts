import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { attachResume } from "../src/mappers/resume";
import { loadResume, type StoredResume } from "../src/resume-store";

class DataTransferStub {
  files: File[] = [];
  items = {
    add: (file: File) => {
      this.files.push(file);
    },
  };
}

const resume: StoredResume = {
  fileName: "cv.pdf",
  mimeType: "application/pdf",
  bytes: new Uint8Array([37, 80, 68, 70]),
};

let assignments: unknown[];

function watchFiles(input: HTMLInputElement, existing: File[] | null = null) {
  let current: unknown = existing;
  Object.defineProperty(input, "files", {
    configurable: true,
    get: () => current,
    set: (value) => {
      assignments.push(value);
      current = value;
    },
  });
}

beforeEach(() => {
  assignments = [];
  vi.stubGlobal("DataTransfer", DataTransferStub);
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("resume attach negatives", () => {
  it("with no resume upload, a 'Cover letter' upload, an upload that already has a file, no stored resume, and unreadable stored bytes, the DataTransfer stub records zero assignments", async () => {
    document.body.innerHTML = `<label for="fn">First name</label><input id="fn">`;
    expect(await attachResume(takeSnapshot(document), resume)).toBe(0);

    document.body.innerHTML = `<label for="cl">Cover letter</label><input id="cl" type="file">`;
    watchFiles(document.getElementById("cl") as HTMLInputElement);
    expect(await attachResume(takeSnapshot(document), resume)).toBe(0);

    document.body.innerHTML = `<label for="cv">Resume/CV</label><input id="cv" type="file">`;
    const filled = new File([new Uint8Array([1])], "old.pdf", { type: "application/pdf" });
    watchFiles(document.getElementById("cv") as HTMLInputElement, [filled]);
    expect(await attachResume(takeSnapshot(document), resume)).toBe(0);

    document.body.innerHTML = `<label for="cv2">Resume/CV</label><input id="cv2" type="file">`;
    watchFiles(document.getElementById("cv2") as HTMLInputElement);
    expect(await attachResume(takeSnapshot(document), undefined)).toBe(0);

    vi.stubGlobal("chrome", {
      storage: {
        local: {
          get: vi.fn(async () => ({ resume: { fileName: "cv.pdf", mimeType: "application/pdf", base64: "!!not base64!!" } })),
          set: vi.fn(),
        },
      },
    });
    const unreadable = await loadResume();
    expect(unreadable).toBeUndefined();
    expect(await attachResume(takeSnapshot(document), unreadable)).toBe(0);

    expect(assignments).toHaveLength(0);
  });
});
