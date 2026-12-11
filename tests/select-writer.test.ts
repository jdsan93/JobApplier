import { afterEach, describe, expect, it, vi } from "vitest";
import { writeSelect } from "../src/widgets/select";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("native select writer", () => {
  it("an empty select with an option whose text is 'no' gets selected for stored 'No' and change fires, an option whose value is 'no' but text is 'Maybe' is not chosen, and no exact match leaves the select unchanged, and with a Next button in the same form the select writer records zero click calls on it", () => {
    document.body.innerHTML = `<form>
      <select id="s"><option value="">Choose</option><option value="n">No</option><option value="y">Yes</option></select>
      <button type="button" id="next">Next</button>
    </form>`;
    const select = document.getElementById("s") as HTMLSelectElement;
    const next = document.getElementById("next") as HTMLButtonElement;
    const onChange = vi.fn();
    const onClick = vi.fn();
    select.addEventListener("change", onChange);
    next.addEventListener("click", onClick);

    expect(writeSelect(select, "No")).toBe(true);
    expect(select.value).toBe("n");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();

    document.body.innerHTML = `<select id="m"><option value="">Choose</option><option value="no">Maybe</option></select>`;
    const trap = document.getElementById("m") as HTMLSelectElement;
    expect(writeSelect(trap, "No")).toBe(false);
    expect(trap.value).toBe("");

    document.body.innerHTML = `<select id="x"><option value="">Choose</option><option>Canada</option></select>`;
    const none = document.getElementById("x") as HTMLSelectElement;
    expect(writeSelect(none, "Mexico")).toBe(false);
    expect(none.value).toBe("");
  });
});
