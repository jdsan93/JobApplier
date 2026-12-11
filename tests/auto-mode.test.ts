import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function stubChromeStorage() {
  const session = new Map<string, unknown>();
  const sessionArea = {
    get: vi.fn(async (key: string) => ({ [key]: session.get(key) })),
    set: vi.fn(async (items: Record<string, unknown>) => {
      for (const [k, v] of Object.entries(items)) session.set(k, v);
    }),
  };
  const localArea = {
    get: vi.fn(async () => ({})),
    set: vi.fn(async () => undefined),
  };
  const onMessage = { addListener: vi.fn() };
  vi.stubGlobal("chrome", {
    storage: { session: sessionArea, local: localArea },
    runtime: { onMessage },
  });
  return { session, sessionArea, localArea };
}

describe("auto-mode state", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("GetAutoMode returns off when no session value exists, returns on after SetAutoMode on and still on after a fresh read, and never writes to chrome.storage.local, and SetAutoMode { on: false } makes GetAutoMode return { on: false }", async () => {
    const { sessionArea, localArea } = stubChromeStorage();
    const worker = await import("../src/service-worker");

    expect(await worker.handleMessage({ type: "GetAutoMode" })).toEqual({ on: false });

    expect(await worker.handleMessage({ type: "SetAutoMode", on: true })).toEqual({ on: true });
    expect(await worker.handleMessage({ type: "GetAutoMode" })).toEqual({ on: true });

    vi.resetModules();
    const fresh = await import("../src/service-worker");
    expect(await fresh.handleMessage({ type: "GetAutoMode" })).toEqual({ on: true });

    expect(sessionArea.set).toHaveBeenCalled();
    expect(localArea.set).not.toHaveBeenCalled();

    expect(await fresh.handleMessage({ type: "SetAutoMode", on: false })).toEqual({ on: false });
    expect(await fresh.handleMessage({ type: "GetAutoMode" })).toEqual({ on: false });
    expect(localArea.set).not.toHaveBeenCalled();
  });
});
