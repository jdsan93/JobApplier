import { describe, expect, it } from "vitest";
import { isProfileStored, shouldRunPass } from "../src/fill-gate";
import type { Profile } from "../src/profile-store";

describe("fill pass gate", () => {
  it("shouldRunPass is false for an auto trigger with autoModeOn false even when isJobApplication is true and profileStored is true, false for a non-application page on icon or auto trigger, false when the profile is empty, and true for an icon trigger on a job application with a stored profile", () => {
    expect(
      shouldRunPass({ trigger: "auto", autoModeOn: false, isJobApplication: true, profileStored: true }),
    ).toBe(false);
    expect(
      shouldRunPass({ trigger: "icon", autoModeOn: false, isJobApplication: false, profileStored: true }),
    ).toBe(false);
    expect(
      shouldRunPass({ trigger: "auto", autoModeOn: true, isJobApplication: false, profileStored: true }),
    ).toBe(false);
    expect(
      shouldRunPass({ trigger: "icon", autoModeOn: false, isJobApplication: true, profileStored: false }),
    ).toBe(false);
    expect(
      shouldRunPass({ trigger: "icon", autoModeOn: false, isJobApplication: true, profileStored: true }),
    ).toBe(true);
  });

  it("isProfileStored(profile: Profile): boolean returns false when every piece is blank after trimming and userAdded is empty, and true for a profile whose only non-blank piece is email, and true for userAdded with two entries", () => {
    const blank: Profile = {
      userAdded: [],
      email: "   ",
      name: { first: " ", last: "" },
      address: { city: "" },
    };
    expect(isProfileStored(blank)).toBe(false);
    expect(isProfileStored({ userAdded: [], email: "ada@example.com" })).toBe(true);
    expect(
      isProfileStored({
        userAdded: [
          { id: "1", value: "A", questions: ["Q1?"] },
          { id: "2", value: "B", questions: ["Q2?"] },
        ],
      }),
    ).toBe(true);
  });
});
