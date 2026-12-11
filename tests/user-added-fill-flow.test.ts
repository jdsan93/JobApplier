import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { runFillPass } from "../src/fill-pass";

function stubChromeLocal() {
  const backing = new Map<string, unknown>();
  const local = {
    get: vi.fn(async (key: string) => ({ [key]: backing.get(key) })),
    set: vi.fn(async (items: Record<string, unknown>) => {
      for (const [key, value] of Object.entries(items)) backing.set(key, value);
    }),
  };
  vi.stubGlobal("chrome", { storage: { local } });
  return { backing };
}

beforeEach(() => {
  vi.resetModules();
  document.body.innerHTML = new DOMParser().parseFromString(
    readFileSync(resolve("src/options.html"), "utf8"),
    "text/html",
  ).body.innerHTML;
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("user-added fact save-to-fill flow", () => {
  it("a fact saved in the options menu is listed after save and fills the matching question on an application page", async () => {
    const { backing } = stubChromeLocal();
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);

    (document.querySelector('#add-fact-menu input[data-role="value"]') as HTMLInputElement).value = "Two weeks";
    (document.querySelector('#add-fact-menu input[data-role="question"]') as HTMLInputElement).value =
      "What is your notice period?";
    (Array.from(document.querySelectorAll("#add-fact-menu button")).find(
      (button) => button.textContent?.trim() === "Save question and answer",
    ) as HTMLButtonElement).click();

    await vi.waitFor(() => expect(backing.has("profile")).toBe(true));
    const customInput = document.querySelector<HTMLInputElement>("#user-added-fields input")!;
    expect(customInput.labels?.[0]?.textContent).toBe("What is your notice period?");
    expect(customInput.value).toBe("Two weeks");

    document.body.innerHTML = `
      <label for="first">First name</label><input id="first">
      <label for="email">Email</label><input id="email">
      <label for="linkedin">LinkedIn</label><input id="linkedin">
      <label for="notice">What is your notice period?</label><input id="notice">`;
    await runFillPass(document, { trigger: "icon", autoModeOn: false });

    expect((document.getElementById("notice") as HTMLInputElement).value).toBe("Two weeks");
  });
});
