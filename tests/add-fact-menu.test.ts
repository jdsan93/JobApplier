import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const savedProfile = {
  userAdded: [
    { id: "fact-1", value: "Yes", questions: ["Are you eligible to work in the United States?"] },
    { id: "fact-2", value: "Man", questions: ["How would you describe your gender identity?"] },
  ],
};

describe("user-added facts in the options form", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal("chrome", {
      storage: {
        local: {
          get: vi.fn(async (key: string) => (key === "profile" ? { profile: savedProfile } : {})),
          set: vi.fn(async () => undefined),
        },
      },
    });
    const html = readFileSync(resolve("src/options.html"), "utf8");
    document.body.innerHTML = new DOMParser().parseFromString(html, "text/html").body.innerHTML;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("renders each saved question as an answer field label with adjacent Copy and Delete buttons, and the add form has one question input followed by one answer input without an Add question button", async () => {
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);

    const rows = Array.from(document.querySelectorAll<HTMLElement>("#user-added-fields [data-role='user-added-fact']"));
    expect(rows).toHaveLength(2);

    const firstInput = rows[0].querySelector<HTMLInputElement>("input")!;
    const firstLabel = rows[0].querySelector<HTMLLabelElement>("label")!;
    expect(firstLabel.textContent).toBe("Are you eligible to work in the United States?");
    expect(firstLabel.htmlFor).toBe(firstInput.id);
    expect(firstInput.value).toBe("Yes");
    expect(rows[0].querySelector("button[data-action='copy']")).toBeDefined();
    expect(rows[0].querySelector("button[data-action='delete']")).toBeDefined();

    const secondInput = rows[1].querySelector<HTMLInputElement>("input")!;
    expect(rows[1].querySelector("label")?.textContent).toBe("How would you describe your gender identity?");
    expect(secondInput.value).toBe("Man");

    const question = document.querySelector<HTMLInputElement>('#add-fact-menu input[data-role="question"]')!;
    const answer = document.querySelector<HTMLInputElement>('#add-fact-menu input[data-role="value"]')!;
    expect(question.labels?.[0]?.textContent).toBe("Question to auto-fill");
    expect(answer.labels?.[0]?.textContent).toBe("Answer to auto-fill");
    expect(Array.from(document.querySelectorAll("#add-fact-menu button")).some((button) => button.textContent?.trim() === "Add question")).toBe(false);
  });
});
