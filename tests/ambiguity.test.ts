import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapText } from "../src/mappers/text";
import { mapUserAdded } from "../src/mappers/user-added";
import { resolveTargets } from "../src/mappers/resolve";
import type { Profile } from "../src/profile-store";

function resolvedFor(html: string, profile: Profile) {
  document.body.innerHTML = html;
  const entries = takeSnapshot(document);
  return resolveTargets([...mapText(entries, profile), ...mapUserAdded(entries, profile)]);
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("ambiguity guard", () => {
  it("an empty field labelled 'Email' whose placeholder equals a recorded question for a user-added fact gets no target, an empty field matched by two user-added facts gets no target, and an empty field with no mapping gets no target", () => {
    const withEmail: Profile = {
      userAdded: [{ id: "1", value: "Maybe", questions: ["Notice period?"] }],
      email: "ada@example.com",
    };
    expect(
      resolvedFor(`<label for="e">Email</label><input id="e" placeholder="Notice period?">`, withEmail),
    ).toEqual([]);

    const twoFacts: Profile = {
      userAdded: [
        { id: "1", value: "A", questions: ["Q?"] },
        { id: "2", value: "B", questions: ["Q?"] },
      ],
    };
    expect(resolvedFor(`<input placeholder="Q?">`, twoFacts)).toEqual([]);

    expect(resolvedFor(`<label for="u">Favourite colour</label><input id="u">`, withEmail)).toEqual([]);
  });
});
