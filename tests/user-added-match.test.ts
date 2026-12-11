import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapUserAdded } from "../src/mappers/user-added";
import type { Profile } from "../src/profile-store";
import { writeRadio } from "../src/widgets/radio";
import { writeSelect } from "../src/widgets/select";

const profile: Profile = {
  userAdded: [{ id: "1", value: "Two weeks", questions: ["Notice period?"] }],
};

afterEach(() => {
  document.body.innerHTML = "";
});

describe("user-added fact writes into an empty field matched by exact question", () => {
  it("an empty input whose placeholder equals the recorded question 'Notice period?' gets the stored value, an empty select whose label equals a recorded question gets the stored option set through the select writer, and a radio group whose label equals a recorded question is checked with the stored option through the radio writer", () => {
    document.body.innerHTML = `<input id="i" placeholder="Notice period?">`;
    const input = mapUserAdded(takeSnapshot(document), profile);
    expect(input[0]?.value).toBe("Two weeks");

    document.body.innerHTML = `<label for="s">Notice period?</label>
      <select id="s"><option value="">-</option><option>Two weeks</option><option>A month</option></select>`;
    const selectTarget = mapUserAdded(takeSnapshot(document), profile)[0];
    expect(selectTarget?.value).toBe("Two weeks");
    expect(writeSelect(selectTarget.entry.control as HTMLSelectElement, selectTarget.value)).toBe(true);
    expect((document.getElementById("s") as HTMLSelectElement).value).toBe("Two weeks");

    document.body.innerHTML = `<fieldset><legend>Notice period?</legend>
      <label><input type="radio" name="n" value="a"> Two weeks</label>
      <label><input type="radio" name="n" value="b"> A month</label></fieldset>`;
    const radioTarget = mapUserAdded(takeSnapshot(document), profile)[0];
    expect(radioTarget?.value).toBe("Two weeks");
    expect(writeRadio(radioTarget.entry.radios ?? [], radioTarget.value)).toBe(true);
    expect((document.querySelector('input[name="n"][value="a"]') as HTMLInputElement).checked).toBe(true);
  });
});
