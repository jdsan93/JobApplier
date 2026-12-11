import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { openPopup } from "../src/popup";

beforeEach(() => {
  const html = readFileSync(resolve("src/popup.html"), "utf8");
  document.body.innerHTML = new DOMParser().parseFromString(html, "text/html").body.innerHTML;
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("popup on/off control", () => {
  it("the control shows on after open, toggling it off sends SetAutoMode off and no FillTab, and toggling it on sends SetAutoMode on and no FillTab", async () => {
    const sendMessage = vi.fn(async () => ({}));
    vi.stubGlobal("chrome", {
      runtime: { sendMessage, id: undefined },
      tabs: { query: vi.fn(async () => [{ id: 7 }]) },
    });

    await openPopup(document);
    const toggle = document.getElementById("auto-mode") as HTMLInputElement;
    expect(toggle.checked).toBe(true);

    sendMessage.mockClear();
    toggle.checked = false;
    toggle.dispatchEvent(new Event("change"));
    await vi.waitFor(() => expect(sendMessage).toHaveBeenCalledTimes(1));
    expect(sendMessage).toHaveBeenCalledWith({ type: "SetAutoMode", on: false });
    expect(sendMessage).not.toHaveBeenCalledWith(expect.objectContaining({ type: "FillTab" }));

    sendMessage.mockClear();
    toggle.checked = true;
    toggle.dispatchEvent(new Event("change"));
    await vi.waitFor(() => expect(sendMessage).toHaveBeenCalledTimes(1));
    expect(sendMessage).toHaveBeenCalledWith({ type: "SetAutoMode", on: true });
    expect(sendMessage).not.toHaveBeenCalledWith(expect.objectContaining({ type: "FillTab" }));
  });
});
