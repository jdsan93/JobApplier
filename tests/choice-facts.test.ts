import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapChoices } from "../src/mappers/choice";
import type { Profile } from "../src/profile-store";

const profile: Profile = {
  userAdded: [],
  usWorkAuthorization: "Yes",
  usSponsorshipNeeded: "No",
  eeo: { gender: "Woman", raceEthnicity: "Decline to answer", veteran: "No", disability: "No" },
  howHeard: "Job board",
};

function targetFor(html: string, name: string, p: Profile = profile) {
  document.body.innerHTML = html;
  return mapChoices(takeSnapshot(document), p).find((t) => t.entry.label === name || t.entry.accessibleName === name);
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("choice facts mapping", () => {
  it("an empty select labelled 'Are you legally authorized to work in the United States' gets the stored usWorkAuthorization, an empty 'Gender' select gets eeo.gender, an unchecked radio group labelled 'Do you require sponsorship' with an option labelled 'No' is checked for stored usSponsorshipNeeded 'No', a role=combobox labelled 'Gender' with option 'Man' gets eeo.gender 'Man', and an empty 'How did you hear about us' select gets howHeard, while a free-text 'How did you hear about us' textarea and an 'Are you legally authorized to work in Canada' select stay unchanged", () => {
    expect(
      targetFor(
        `<label for="a">Are you legally authorized to work in the United States</label>
         <select id="a"><option value="">-</option><option>Yes</option><option>No</option></select>`,
        "Are you legally authorized to work in the United States",
      )?.value,
    ).toBe("Yes");

    expect(
      targetFor(`<label for="g">Gender</label><select id="g"><option value="">-</option><option>Woman</option></select>`, "Gender")
        ?.value,
    ).toBe("Woman");

    const sponsor = targetFor(
      `<fieldset><legend>Do you require sponsorship</legend>
         <label><input type="radio" name="s" value="y"> Yes</label>
         <label><input type="radio" name="s" value="n"> No</label></fieldset>`,
      "Do you require sponsorship",
    );
    expect(sponsor?.value).toBe("No");
    expect(sponsor?.entry.type).toBe("radio");

    expect(
      targetFor(`<div role="combobox" aria-label="Gender"></div>`, "Gender", { ...profile, eeo: { gender: "Man" } })
        ?.value,
    ).toBe("Man");

    expect(
      targetFor(
        `<label for="h">How did you hear about us</label><select id="h"><option value="">-</option><option>Job board</option></select>`,
        "How did you hear about us",
      )?.value,
    ).toBe("Job board");

    expect(
      targetFor(`<label for="t">How did you hear about us</label><textarea id="t"></textarea>`, "How did you hear about us"),
    ).toBeUndefined();

    expect(
      targetFor(
        `<label for="c">Are you legally authorized to work in Canada</label>
         <select id="c"><option value="">-</option><option>Yes</option></select>`,
        "Are you legally authorized to work in Canada",
      ),
    ).toBeUndefined();
  });
});
