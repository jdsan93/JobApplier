import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapNames } from "../src/mappers/name";
import type { Profile } from "../src/profile-store";

const withMiddle: Profile = { userAdded: [], name: { first: "Ada", middle: "Mae", last: "Lovelace" } };
const withoutMiddle: Profile = { userAdded: [], name: { first: "Ada", last: "Lovelace" } };

const threeFields = `
  <label for="a">First name</label><input id="a">
  <label for="b">Middle name</label><input id="b">
  <label for="c">Full name</label><input id="c">
`;

function targetsFor(html: string, profile: Profile) {
  document.body.innerHTML = html;
  return mapNames(takeSnapshot(document), profile);
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("name fill with three name fields", () => {
  it("fields labelled 'First name', 'Middle name', and 'Full name' get the first piece and the middle piece, the 'Full name' field stays empty, and with no middle name stored the middle field stays empty", () => {
    const targets = targetsFor(threeFields, withMiddle);
    expect(targets.find((t) => t.entry.label === "First name")?.value).toBe("Ada");
    expect(targets.find((t) => t.entry.label === "Middle name")?.value).toBe("Mae");
    expect(targets.find((t) => t.entry.label === "Full name")).toBeUndefined();

    const noMiddle = targetsFor(threeFields, withoutMiddle);
    expect(noMiddle.find((t) => t.entry.label === "Middle name")).toBeUndefined();
    expect(noMiddle.find((t) => t.entry.label === "First name")?.value).toBe("Ada");
  });
});
