import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapAddress } from "../src/mappers/address";
import type { Profile } from "../src/profile-store";

const full: Profile = {
  userAdded: [],
  address: {
    streetNumbers: "12",
    details: "Apt 4",
    city: "Springfield",
    region: "IL",
    postalCode: "62701",
    country: "United States",
    locality: "Downtown",
  },
};

function valueFor(profile: Profile): string | undefined {
  document.body.innerHTML = `<label for="f">Full address</label><input id="f">`;
  return mapAddress(takeSnapshot(document), profile).find((t) => t.entry.label === "Full address")?.value;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("full address compose", () => {
  it("an empty 'Full address' field gets the street line, one space, city, one space, region, one space, and postal code with the missing parts skipped and no country or locality", () => {
    expect(valueFor(full)).toBe("12, Apt 4 Springfield IL 62701");

    const missing: Profile = {
      userAdded: [],
      address: { streetNumbers: "12", city: "Springfield", country: "United States", locality: "Downtown" },
    };
    expect(valueFor(missing)).toBe("12 Springfield");
  });
});
