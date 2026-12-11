import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapAddress } from "../src/mappers/address";
import type { Profile } from "../src/profile-store";

const full: Profile = { userAdded: [], address: { streetNumbers: "12", details: "Apt 4" } };
const detailsOnly: Profile = { userAdded: [], address: { details: "Apt 4" } };
const streetOnly: Profile = { userAdded: [], address: { streetNumbers: "12" } };

function valueFor(html: string, profile: Profile, label: string): string | undefined {
  document.body.innerHTML = html;
  return mapAddress(takeSnapshot(document), profile).find((t) => t.entry.label === label)?.value;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("street and address-line pieces", () => {
  it("an empty 'Address' field gets 'streetNumbers, details' when both are stored, an empty 'Street number' field gets streetNumbers, an empty 'Apt' field gets details, with no street numbers stored the 'Street number' field stays empty, with no address details stored an empty 'Apt' field stays empty, with only address details stored an empty Address field gets details alone, and with only street numbers stored it gets streetNumbers alone", () => {
    const address = `<label for="a">Address</label><input id="a">`;
    expect(valueFor(address, full, "Address")).toBe("12, Apt 4");

    const streetNumber = `<label for="s">Street number</label><input id="s">`;
    expect(valueFor(streetNumber, full, "Street number")).toBe("12");

    const apt = `<label for="t">Apt</label><input id="t">`;
    expect(valueFor(apt, full, "Apt")).toBe("Apt 4");

    expect(valueFor(streetNumber, detailsOnly, "Street number")).toBeUndefined();
    expect(valueFor(apt, streetOnly, "Apt")).toBeUndefined();
    expect(valueFor(address, detailsOnly, "Address")).toBe("Apt 4");
    expect(valueFor(address, streetOnly, "Address")).toBe("12");
  });
});
