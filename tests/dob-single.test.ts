import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapDob } from "../src/mappers/dob";
import type { Profile } from "../src/profile-store";

const profile: Profile = { userAdded: [], dateOfBirth: { year: 1990, month: 3, day: 7 } };

function valueFor(html: string, label: string): string | undefined {
  document.body.innerHTML = html;
  return mapDob(takeSnapshot(document), profile).find((t) => t.entry.label === label)?.value;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("date of birth in one field", () => {
  it("an empty field labelled Date of birth with placeholder MM/DD/YYYY gets 03/07/1990, labelled Date of birth with placeholder DD.MM.YY gets 07.03.90, labelled Date of birth with no recognizable pattern stays empty, an empty Start date field stays empty, and an empty input with type=date labelled Date of birth gets 1990-03-07", () => {
    expect(valueFor(`<label for="a">Date of birth</label><input id="a" placeholder="MM/DD/YYYY">`, "Date of birth")).toBe(
      "03/07/1990",
    );
    expect(valueFor(`<label for="b">Date of birth</label><input id="b" placeholder="DD.MM.YY">`, "Date of birth")).toBe(
      "07.03.90",
    );
    expect(valueFor(`<label for="c">Date of birth</label><input id="c">`, "Date of birth")).toBeUndefined();
    expect(valueFor(`<label for="d">Start date</label><input id="d" placeholder="MM/DD/YYYY">`, "Start date")).toBeUndefined();
    expect(valueFor(`<label for="e">Date of birth</label><input id="e" type="date">`, "Date of birth")).toBe(
      "1990-03-07",
    );
  });
});
