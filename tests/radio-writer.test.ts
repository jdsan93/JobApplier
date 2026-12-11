import { afterEach, describe, expect, it, vi } from "vitest";
import { writeRadio } from "../src/widgets/radio";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("radio group writer", () => {
  it("a radio group with an option labelled 'Yes' gets checked for stored 'Yes', and a group with no exact label match stays unselected; with a Next button in the same form, the radio writer records zero click calls on it", () => {
    document.body.innerHTML = `<form>
      <fieldset><legend>Authorized</legend>
        <label><input type="radio" name="a" value="1"> Yes</label>
        <label><input type="radio" name="a" value="2"> No</label>
      </fieldset>
      <button type="button" id="next">Next</button>
    </form>`;
    const radios = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="a"]'));
    const next = document.getElementById("next") as HTMLButtonElement;
    const onClick = vi.fn();
    const onChange = vi.fn();
    next.addEventListener("click", onClick);
    radios.forEach((r) => r.addEventListener("change", onChange));

    expect(writeRadio(radios, "Yes")).toBe(true);
    expect(radios[0].checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();

    document.body.innerHTML = `<fieldset><legend>Other</legend>
        <label><input type="radio" name="b" value="x"> Maybe</label>
      </fieldset>`;
    const other = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="b"]'));
    expect(writeRadio(other, "Yes")).toBe(false);
    expect(other[0].checked).toBe(false);
  });
});
