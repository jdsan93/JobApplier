import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function stubChromeLocal(initial?: unknown) {
  const backing = new Map<string, unknown>();
  if (initial !== undefined) backing.set("profile", initial);
  const local = {
    get: vi.fn(async (key: string) => ({ [key]: backing.get(key) })),
    set: vi.fn(async (items: Record<string, unknown>) => {
      for (const [key, value] of Object.entries(items)) backing.set(key, value);
    }),
  };
  vi.stubGlobal("chrome", { storage: { local } });
  return { backing, local };
}

function optionsHtml() {
  document.body.innerHTML = new DOMParser().parseFromString(
    readFileSync(resolve("src/options.html"), "utf8"),
    "text/html",
  ).body.innerHTML;
}

function saveQuestionButton(): HTMLButtonElement {
  return Array.from(document.querySelectorAll<HTMLButtonElement>("#add-fact-menu button")).find(
    (button) => button.textContent?.trim() === "Save question and answer",
  )!;
}

describe("save, delete, and copy user-added facts", () => {
  let originalClipboard: PropertyDescriptor | undefined;

  beforeEach(() => {
    vi.resetModules();
    originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    optionsHtml();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    if (originalClipboard) Object.defineProperty(navigator, "clipboard", originalClipboard);
    else Reflect.deleteProperty(navigator, "clipboard");
    document.body.innerHTML = "";
  });

  it("saving one question and answer stores one UserAddedFact, renders its question-labeled answer input, clears both add inputs, and saving the profile persists an edited custom answer", async () => {
    const { backing, local } = stubChromeLocal();
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);

    (document.querySelector('#add-fact-menu input[data-role="question"]') as HTMLInputElement).value = "Notice period?";
    (document.querySelector('#add-fact-menu input[data-role="value"]') as HTMLInputElement).value = "Two weeks";
    saveQuestionButton().click();

    await vi.waitFor(() => {
      expect((backing.get("profile") as { userAdded: unknown[] } | undefined)?.userAdded).toHaveLength(1);
      expect(document.querySelector("#user-added-fields input")).not.toBeNull();
      expect((document.querySelector('#add-fact-menu input[data-role="question"]') as HTMLInputElement).value).toBe("");
      expect((document.querySelector('#add-fact-menu input[data-role="value"]') as HTMLInputElement).value).toBe("");
    });

    const profile = backing.get("profile") as { userAdded: Array<{ id: string; value: string; questions: string[] }> };
    expect(profile.userAdded[0].value).toBe("Two weeks");
    expect(profile.userAdded[0].questions).toEqual(["Notice period?"]);

    const customInput = document.querySelector<HTMLInputElement>("#user-added-fields input")!;
    expect(customInput.labels?.[0]?.textContent).toBe("Notice period?");
    expect(customInput.value).toBe("Two weeks");

    customInput.value = "Three weeks";
    (document.getElementById("profile-form") as HTMLFormElement).requestSubmit();
    await vi.waitFor(() => {
      const saved = backing.get("profile") as { userAdded: Array<{ value: string; questions: string[] }> };
      expect(saved.userAdded[0].value).toBe("Three weeks");
      expect(saved.userAdded[0].questions).toEqual(["Notice period?"]);
    });

    document.body.innerHTML = "";
    optionsHtml();
    await renderOptions(document);
    expect((document.querySelector("#user-added-fields input") as HTMLInputElement).value).toBe("Three weeks");
    expect(local.set).toHaveBeenCalled();
  });

  it("deleting one of two duplicate-question facts immediately removes only the selected fact from storage and the profile form", async () => {
    const { backing } = stubChromeLocal({
      userAdded: [
        { id: "fact-one", value: "Yes", questions: ["Eligible?"] },
        { id: "fact-two", value: "No", questions: ["Eligible?"] },
      ],
    });
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);
    const rows = document.querySelectorAll<HTMLElement>("#user-added-fields [data-role='user-added-fact']");
    expect(rows).toHaveLength(2);

    rows[0].querySelector<HTMLButtonElement>("button[data-action='delete']")!.click();

    await vi.waitFor(() => {
      expect((backing.get("profile") as { userAdded: Array<{ id: string; value: string }> }).userAdded).toEqual([
        { id: "fact-two", value: "No", questions: ["Eligible?"] },
      ]);
      expect(document.querySelectorAll("#user-added-fields [data-role='user-added-fact']")).toHaveLength(1);
      expect((document.querySelector("#user-added-fields input") as HTMLInputElement).value).toBe("No");
    });
  });

  it("Copy writes the answer currently visible in its field, including unsaved edits, without changing the field", async () => {
    const { local } = stubChromeLocal({
      userAdded: [{ id: "fact-copy", value: "Saved answer", questions: ["Question?"] }],
    });
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);

    const input = document.querySelector<HTMLInputElement>("#user-added-fields input")!;
    input.value = "Visible unsaved answer";
    document.querySelector<HTMLButtonElement>("#user-added-fields button[data-action='copy']")!.click();

    await vi.waitFor(() => expect(writeText).toHaveBeenCalledWith("Visible unsaved answer"));
    expect(input.value).toBe("Visible unsaved answer");
    expect(local.set).not.toHaveBeenCalled();
  });
});
