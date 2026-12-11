import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapNames } from "../src/mappers/name";
import type { Profile } from "../src/profile-store";

const ada: Profile = { userAdded: [], name: { first: "Ada", middle: "Mae", last: "Lovelace" } };

function targetsFor(html: string, profile: Profile) {
  document.body.innerHTML = html;
  return mapNames(takeSnapshot(document), profile);
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("name fill with two name fields", () => {
  it("two empty fields labelled 'First name' and 'Last name' get the first and last piece, and two fields labelled 'Full name' and 'Your name' both stay empty", () => {
    const pair = `<label for="a">First name</label><input id="a">
      <label for="b">Last name</label><input id="b">`;
    const pairTargets = targetsFor(pair, ada);
    expect(pairTargets.find((t) => t.entry.label === "First name")?.value).toBe("Ada");
    expect(pairTargets.find((t) => t.entry.label === "Last name")?.value).toBe("Lovelace");

    const composed = `<label for="c">Full name</label><input id="c">
      <label for="d">Your name</label><input id="d">`;
    expect(targetsFor(composed, ada)).toEqual([]);
  });
});
