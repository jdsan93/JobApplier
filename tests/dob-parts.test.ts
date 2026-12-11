import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapDob } from "../src/mappers/dob";
import type { Profile } from "../src/profile-store";

const profile: Profile = { userAdded: [], dateOfBirth: { year: 1990, month: 3, day: 7 } };

afterEach(() => {
  document.body.innerHTML = "";
});

describe("date of birth in separate month, day, and year fields", () => {
  it("empty 'Birth month', 'Birth day', and 'Birth year' fields get '03', '07', and '1990', and a 'Birth year' field with maxlength 2 gets '90'", () => {
    document.body.innerHTML = `
      <label for="m">Birth month</label><input id="m">
      <label for="d">Birth day</label><input id="d">
      <label for="y">Birth year</label><input id="y">
    `;
    const targets = mapDob(takeSnapshot(document), profile);
    expect(targets.find((t) => t.entry.label === "Birth month")?.value).toBe("03");
    expect(targets.find((t) => t.entry.label === "Birth day")?.value).toBe("07");
    expect(targets.find((t) => t.entry.label === "Birth year")?.value).toBe("1990");

    document.body.innerHTML = `<label for="y2">Birth year</label><input id="y2" maxlength="2">`;
    expect(mapDob(takeSnapshot(document), profile)[0].value).toBe("90");
  });
});
