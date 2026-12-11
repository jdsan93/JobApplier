import { afterEach, describe, expect, it, vi } from "vitest";
import { writeText } from "../src/write-text";

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

describe("writeText", () => {
  it("writes through the native value setter and dispatches input and change, and an input whose value is 'Maybe' receives no value-setter call and no input or change event", () => {
    const empty = document.createElement("input");
    document.body.append(empty);
    const setter = vi.spyOn(HTMLInputElement.prototype, "value", "set");
    const onInput = vi.fn();
    const onChange = vi.fn();
    empty.addEventListener("input", onInput);
    empty.addEventListener("change", onChange);

    expect(writeText(empty, "Ada")).toBe(true);

    expect(setter).toHaveBeenCalledWith("Ada");
    expect(empty.value).toBe("Ada");
    expect(onInput).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledTimes(1);

    const valued = document.createElement("input");
    valued.value = "Maybe";
    document.body.append(valued);
    setter.mockClear();
    const onValuedInput = vi.fn();
    const onValuedChange = vi.fn();
    valued.addEventListener("input", onValuedInput);
    valued.addEventListener("change", onValuedChange);

    expect(writeText(valued, "Ada")).toBe(false);

    expect(setter).not.toHaveBeenCalled();
    expect(onValuedInput).not.toHaveBeenCalled();
    expect(onValuedChange).not.toHaveBeenCalled();
    expect(valued.value).toBe("Maybe");
  });
});
