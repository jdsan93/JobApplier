import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapUserAdded } from "../src/mappers/user-added";
import type { Profile } from "../src/profile-store";

const profile: Profile = {
  userAdded: [
    { id: "1", value: "Two weeks", questions: ["Notice period?"] },
    { id: "2", value: "Yes", questions: ["I agree to the terms"] },
  ],
};

function targetsFor(html: string) {
  document.body.innerHTML = html;
  return mapUserAdded(takeSnapshot(document), profile);
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("user-added fact is not used for non-matching cues; agree-to-terms never matched", () => {
  it("a field whose label contains a recorded question but is not equal gets no value, and the matcher returns no target for an agree-to-terms checkbox whose label equals a recorded question", () => {
    expect(targetsFor(`<label for="a">Notice period? (days)</label><input id="a">`)).toEqual([]);
    expect(targetsFor(`<input placeholder="notice period?">`)).toEqual([]);
    expect(targetsFor(`<label for="c">I agree to the terms</label><input id="c" type="checkbox">`)).toEqual([]);
    expect(targetsFor(`<label for="t">I agree to the terms</label><input id="t" type="text">`)).toEqual([]);
  });
});
