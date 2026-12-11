import { afterEach, describe, expect, it, vi } from "vitest";
import { registerIconListener } from "../src/content-script";

type Listener = (message: unknown, sender: unknown, sendResponse: (r: unknown) => void) => boolean;

function stubWithProfile() {
  const listeners: Listener[] = [];
  vi.stubGlobal("chrome", {
    storage: {
      local: {
        get: vi.fn(async () => ({
          profile: { userAdded: [], name: { first: "Ada", last: "Lovelace" }, email: "ada@example.com", links: { linkedin: "https://linkedin.com/in/ada" } },
        })),
        set: vi.fn(),
      },
    },
    runtime: { onMessage: { addListener: vi.fn((l: Listener) => listeners.push(l)) } },
  });
  registerIconListener();
  return listeners[0];
}

function send(listener: Listener) {
  return new Promise((resolve) => {
    listener({ type: "Fill", trigger: "icon" }, {}, resolve);
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("content script icon-trigger fill", () => {
  it("the content script with trigger icon runs the pass on a job application, and changes no field on a non-application tab", async () => {
    const listener = stubWithProfile();

    document.body.innerHTML = `
      <label for="fn">First name</label><input id="fn">
      <label for="em">Email</label><input id="em">
      <label for="li">LinkedIn</label><input id="li">`;
    await send(listener);
    expect((document.getElementById("fn") as HTMLInputElement).value).toBe("Ada");
    expect((document.getElementById("em") as HTMLInputElement).value).toBe("ada@example.com");
    expect((document.getElementById("li") as HTMLInputElement).value).toBe("https://linkedin.com/in/ada");

    document.body.innerHTML = `<label for="em2">Email</label><input id="em2">`;
    await send(listener);
    expect((document.getElementById("em2") as HTMLInputElement).value).toBe("");
  });
});
