import { afterEach, describe, expect, it, vi } from "vitest";
import { runFillPass } from "../src/fill-pass";
import { saveProfile } from "../src/profile-store";

function stubChromeLocal() {
  const backing = new Map<string, unknown>();
  const local = {
    get: vi.fn(async (key: string) => ({ [key]: backing.get(key) })),
    set: vi.fn(async (items: Record<string, unknown>) => {
      for (const [k, v] of Object.entries(items)) backing.set(k, v);
    }),
  };
  vi.stubGlobal("chrome", { storage: { local } });
  return { backing };
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("fill pass uses user-added facts saved earlier", () => {
  it("after saving userAdded with question 'Notice period?', the next runFillPass writes its value into an empty input whose placeholder equals that question", async () => {
    stubChromeLocal();
    await saveProfile({
      userAdded: [{ id: "1", value: "Two weeks", questions: ["Notice period?"] }],
      email: "ada@example.com",
    });

    document.body.innerHTML = `
      <label for="fn">First name</label><input id="fn">
      <label for="em">Email</label><input id="em">
      <label for="li">LinkedIn</label><input id="li">
      <input id="np" placeholder="Notice period?">`;

    await runFillPass(document, { trigger: "icon", autoModeOn: false });
    expect((document.getElementById("np") as HTMLInputElement).value).toBe("Two weeks");
    expect((document.getElementById("em") as HTMLInputElement).value).toBe("ada@example.com");
  });
});
