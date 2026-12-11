import { readFileSync } from "node:fs";
import { resolve } from "node:path";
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

function loadOptionsHtml() {
  const html = readFileSync(resolve("src/options.html"), "utf8");
  document.body.innerHTML = new DOMParser().parseFromString(html, "text/html").body.innerHTML;
}

describe("options page resume picker", () => {
  beforeEach(() => {
    vi.resetModules();
    loadOptionsHtml();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("the options page file input saves through saveResume and shows the saved file name", async () => {
    const { backing } = stubChromeLocal();
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);

    const fileInput = document.getElementById("resume-file") as HTMLInputElement;
    expect(fileInput.type).toBe("file");

    const file = new File([new Uint8Array([37, 80, 68, 70])], "cv.pdf", { type: "application/pdf" });
    Object.defineProperty(fileInput, "files", { value: [file], configurable: true });

    (document.getElementById("profile-form") as HTMLFormElement).requestSubmit();
    await vi.waitFor(() => expect(backing.has("resume")).toBe(true));

    const stored = backing.get("resume") as { fileName: string; mimeType: string };
    expect(stored.fileName).toBe("cv.pdf");
    expect(stored.mimeType).toBe("application/pdf");

    loadOptionsHtml();
    await renderOptions(document);
    expect(document.getElementById("resume-saved-name")?.textContent).toBe("cv.pdf");
  });
});
