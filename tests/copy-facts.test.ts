import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function stubChromeLocal() {
  const profile = {
    userAdded: [{ id: "custom-1", value: "Saved answer", questions: ["Custom question?"] }],
    email: "saved@example.test",
  };
  const local = {
    get: vi.fn(async (key: string) =>
      key === "profile"
        ? { profile }
        : key === "resume"
          ? { resume: { fileName: "resume.pdf", mimeType: "application/pdf", base64: "AQ==" } }
          : {},
    ),
    set: vi.fn(async () => undefined),
  };
  vi.stubGlobal("chrome", { storage: { local } });
}

function findCopy(input: HTMLInputElement): HTMLButtonElement | null {
  const next = input.nextElementSibling;
  return next instanceof HTMLButtonElement && next.dataset.action === "copy" ? next : null;
}

describe("copy profile fact values", () => {
  let originalClipboard: PropertyDescriptor | undefined;

  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal("chrome", undefined);
    originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    const html = readFileSync(resolve("src/options.html"), "utf8");
    document.body.innerHTML = new DOMParser().parseFromString(html, "text/html").body.innerHTML;
    stubChromeLocal();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    if (originalClipboard) Object.defineProperty(navigator, "clipboard", originalClipboard);
    else Reflect.deleteProperty(navigator, "clipboard");
    document.body.innerHTML = "";
  });

  it("provides Copy beside each built-in and user-added answer field, copies its current visible value without changing it, and omits Copy for the resume file", async () => {
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);

    const builtInInputs = Array.from(document.querySelectorAll<HTMLInputElement>("#profile-form input:not([type='file'])"))
      .filter((input) => !input.dataset.userAddedId);
    expect(builtInInputs.length).toBeGreaterThan(0);
    expect(builtInInputs.every((input) => findCopy(input) !== null)).toBe(true);

    const email = document.getElementById("email") as HTMLInputElement;
    email.value = "visible-edited@example.test";
    findCopy(email)!.click();
    await vi.waitFor(() => expect(writeText).toHaveBeenCalledWith("visible-edited@example.test"));
    expect(email.value).toBe("visible-edited@example.test");

    const custom = document.querySelector<HTMLInputElement>("#user-added-fields input")!;
    expect(findCopy(custom)).not.toBeNull();
    custom.value = "unsaved custom answer";
    findCopy(custom)!.click();
    await vi.waitFor(() => expect(writeText).toHaveBeenLastCalledWith("unsaved custom answer"));
    expect(custom.value).toBe("unsaved custom answer");

    const resumeInput = document.getElementById("resume-file") as HTMLInputElement;
    expect(resumeInput.nextElementSibling?.matches("button[data-action='copy']")).toBe(false);
    expect(document.getElementById("resume-saved-name")?.nextElementSibling?.matches("button[data-action='copy']")).toBe(false);

    const manifest = JSON.parse(readFileSync(resolve("src/manifest.json"), "utf8"));
    expect(manifest.permissions).toContain("clipboardWrite");
  });
});
