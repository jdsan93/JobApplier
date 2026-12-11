import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("service worker relays FillTab", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("FillTab for tab 7 sends one fill message with trigger icon to tab 7 through chrome.tabs.sendMessage", async () => {
    const sendMessage = vi.fn(async () => ({ ok: true }));
    const localGet = vi.fn(async () => ({}));
    vi.stubGlobal("chrome", {
      storage: { session: { get: vi.fn(async () => ({})), set: vi.fn(async () => undefined) }, local: { get: localGet } },
      runtime: { onMessage: { addListener: vi.fn() } },
      tabs: { sendMessage },
    });

    const worker = await import("../src/service-worker");
    await worker.handleMessage({ type: "FillTab", tabId: 7 });

    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(sendMessage).toHaveBeenCalledWith(7, { type: "Fill", trigger: "icon" });
    expect(localGet).not.toHaveBeenCalled();
  });
});
