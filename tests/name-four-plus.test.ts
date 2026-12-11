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

describe("name fill with four or more name fields", () => {
  it("with four name fields labelled 'First Name', 'Apellido', 'Middle name', and 'Full name' and a stored middle name, the first three get first, last, and middle and the 'Full name' field stays empty; with four name fields labelled 'Primer nombre', 'Segundo nombre', 'Apellido', and 'Full name', the first three get first, middle, and last", () => {
    const english = `
      <label for="a">First Name</label><input id="a">
      <label for="b">Apellido</label><input id="b">
      <label for="c">Middle name</label><input id="c">
      <label for="d">Full name</label><input id="d">
    `;
    const englishTargets = targetsFor(english, ada);
    expect(englishTargets.find((t) => t.entry.label === "First Name")?.value).toBe("Ada");
    expect(englishTargets.find((t) => t.entry.label === "Apellido")?.value).toBe("Lovelace");
    expect(englishTargets.find((t) => t.entry.label === "Middle name")?.value).toBe("Mae");
    expect(englishTargets.find((t) => t.entry.label === "Full name")).toBeUndefined();

    const spanish = `
      <label for="a">Primer nombre</label><input id="a">
      <label for="b">Segundo nombre</label><input id="b">
      <label for="c">Apellido</label><input id="c">
      <label for="d">Full name</label><input id="d">
    `;
    const spanishTargets = targetsFor(spanish, ada);
    expect(spanishTargets.find((t) => t.entry.label === "Primer nombre")?.value).toBe("Ada");
    expect(spanishTargets.find((t) => t.entry.label === "Segundo nombre")?.value).toBe("Mae");
    expect(spanishTargets.find((t) => t.entry.label === "Apellido")?.value).toBe("Lovelace");
  });
});
