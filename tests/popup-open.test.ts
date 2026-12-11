import { afterEach, describe, expect, it, vi } from "vitest";
import { openPopup } from "../src/popup";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("popup open", () => {
  it("opening the popup sends SetAutoMode on and then FillTab for the active tab, and never sends SetAutoMode off", async () => {
    const sendMessage = vi.fn(async () => ({}));
    vi.stubGlobal("chrome", {
      runtime: { sendMessage, id: undefined },
      tabs: { query: vi.fn(async () => [{ id: 7 }]) },
    });

    await openPopup();

    expect(sendMessage.mock.calls).toEqual([
      [{ type: "SetAutoMode", on: true }],
      [{ type: "FillTab", tabId: 7 }],
    ]);
    expect(sendMessage).not.toHaveBeenCalledWith({ type: "SetAutoMode", on: false });
  });
});
