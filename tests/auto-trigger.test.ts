import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../src/fill-pass", () => ({ runFillPass: vi.fn(async () => true) }));

import { runFillPass } from "../src/fill-pass";
import { startAutoTriggers } from "../src/content-script";

const pass = () => vi.mocked(runFillPass).mock.calls.length;

function stubAutoMode(on: boolean) {
  vi.stubGlobal("chrome", { runtime: { sendMessage: vi.fn(async () => ({ on })) } });
}

let stop: (() => void) | undefined;

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  document.body.innerHTML = `<form><label for="fn">First name</label><input id="fn"></form>`;
});

afterEach(() => {
  stop?.();
  stop = undefined;
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

describe("debounced auto-mode triggers (DOM mutation path)", () => {
  it("with auto-mode on at content-script start on a job application with no later DOM mutation, exactly one pass runs 500 ms after load", async () => {
    stubAutoMode(true);
    stop = await startAutoTriggers(document);
    expect(pass()).toBe(0);
    await vi.advanceTimersByTimeAsync(499);
    expect(pass()).toBe(0);
    await vi.advanceTimersByTimeAsync(1);
    expect(pass()).toBe(1);
    await vi.advanceTimersByTimeAsync(2000);
    expect(pass()).toBe(1);
  });

  it("with auto-mode on, a DOM mutation adding an empty mapped field schedules exactly one pass after 500 ms of quiet, five mutations in a row run one pass, and with auto-mode off no pass is scheduled", async () => {
    stubAutoMode(true);
    stop = await startAutoTriggers(document);
    await vi.advanceTimersByTimeAsync(500);
    expect(pass()).toBe(1);

    document.body.insertAdjacentHTML("beforeend", `<label for="em">Email</label><input id="em">`);
    await vi.advanceTimersByTimeAsync(499);
    expect(pass()).toBe(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(pass()).toBe(2);

    for (let i = 0; i < 5; i++) {
      document.body.insertAdjacentHTML("beforeend", `<span>${i}</span>`);
      await vi.advanceTimersByTimeAsync(100);
    }
    await vi.advanceTimersByTimeAsync(500);
    expect(pass()).toBe(3);

    stop();
    stop = undefined;
    vi.clearAllMocks();
    stubAutoMode(false);
    stop = await startAutoTriggers(document);
    document.body.insertAdjacentHTML("beforeend", `<label for="x">Phone</label><input id="x">`);
    await vi.advanceTimersByTimeAsync(2000);
    expect(pass()).toBe(0);
  });
});

describe("debounced auto-mode triggers (URL change path)", () => {
  it("a pushState href change seen by 500 ms polling, a popstate event, and a hashchange event each schedule the same debounced pass, and a URL change with a DOM mutation runs one pass", async () => {
    stubAutoMode(true);
    stop = await startAutoTriggers(document);
    await vi.advanceTimersByTimeAsync(500);
    expect(pass()).toBe(1);

    history.pushState({}, "", "/step-2");
    await vi.advanceTimersByTimeAsync(1000);
    expect(pass()).toBe(2);

    window.dispatchEvent(new PopStateEvent("popstate"));
    await vi.advanceTimersByTimeAsync(500);
    expect(pass()).toBe(3);

    window.dispatchEvent(new Event("hashchange"));
    await vi.advanceTimersByTimeAsync(500);
    expect(pass()).toBe(4);

    history.pushState({}, "", "/step-3");
    document.body.insertAdjacentHTML("beforeend", `<label for="em">Email</label><input id="em">`);
    await vi.advanceTimersByTimeAsync(1000);
    expect(pass()).toBe(5);
    await vi.advanceTimersByTimeAsync(2000);
    expect(pass()).toBe(5);
  });
});
