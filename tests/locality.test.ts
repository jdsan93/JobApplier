import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapAddress } from "../src/mappers/address";
import type { Profile } from "../src/profile-store";

const stored: Profile = { userAdded: [], address: { locality: "Downtown" } };
const notStored: Profile = { userAdded: [], address: { city: "Springfield" } };

const fields = `
  <label for="n">Neighbourhood</label><input id="n">
  <label for="l">Localidad</label><input id="l">
`;

function targetsFor(profile: Profile) {
  document.body.innerHTML = fields;
  return mapAddress(takeSnapshot(document), profile);
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("neighbourhood / localidad field", () => {
  it("an empty 'Neighbourhood' field and an empty 'Localidad' field get address.locality when stored, and both stay empty when it is not stored", () => {
    const withLocality = targetsFor(stored);
    expect(withLocality.find((t) => t.entry.label === "Neighbourhood")?.value).toBe("Downtown");
    expect(withLocality.find((t) => t.entry.label === "Localidad")?.value).toBe("Downtown");

    expect(targetsFor(notStored)).toEqual([]);
  });
});
