import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapAddress } from "../src/mappers/address";
import type { Profile } from "../src/profile-store";

const profile: Profile = {
  userAdded: [],
  address: { city: "Springfield", region: "IL", postalCode: "62701", country: "United States" },
};

afterEach(() => {
  document.body.innerHTML = "";
});

describe("city, state/region, postal code, and country fields", () => {
  it("empty 'City', 'State/Province', 'Postal code', and 'Country' fields each get their piece", () => {
    document.body.innerHTML = `
      <label for="a">City</label><input id="a">
      <label for="b">State/Province</label><input id="b">
      <label for="c">Postal code</label><input id="c">
      <label for="d">Country</label><input id="d">
    `;
    const targets = mapAddress(takeSnapshot(document), profile);
    expect(targets.find((t) => t.entry.label === "City")?.value).toBe("Springfield");
    expect(targets.find((t) => t.entry.label === "State/Province")?.value).toBe("IL");
    expect(targets.find((t) => t.entry.label === "Postal code")?.value).toBe("62701");
    expect(targets.find((t) => t.entry.label === "Country")?.value).toBe("United States");
  });
});
