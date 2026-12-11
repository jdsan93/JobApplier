import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapNames } from "../src/mappers/name";
import type { Profile } from "../src/profile-store";

const withMiddle: Profile = { userAdded: [], name: { first: "Ada", middle: "Mae", last: "Lovelace" } };
const withoutMiddle: Profile = { userAdded: [], name: { first: "Ada", last: "Lovelace" } };

function targetsFor(html: string, profile: Profile) {
  document.body.innerHTML = html;
  return mapNames(takeSnapshot(document), profile);
}

function valueOf(html: string, profile: Profile, label: string): string | undefined {
  return targetsFor(html, profile).find((t) => t.entry.label === label)?.value;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("name fill with one name field", () => {
  it("with one 'Full name' field, the field gets 'First Last' when middle is not stored and 'First Middle Last' when it is; a single empty 'First name', 'Middle name', or 'Last name' field gets the matching stored piece; a valued name field is unchanged; with one Full name field and a Preferred name field, the Preferred name field stays empty; with Legal name and Name as on passport also present, both stay empty and the Full name field still receives the composed name", () => {
    expect(valueOf(`<label for="f">Full name</label><input id="f">`, withoutMiddle, "Full name")).toBe("Ada Lovelace");
    expect(valueOf(`<label for="f">Full name</label><input id="f">`, withMiddle, "Full name")).toBe("Ada Mae Lovelace");

    expect(valueOf(`<label for="a">First name</label><input id="a">`, withMiddle, "First name")).toBe("Ada");
    expect(valueOf(`<label for="b">Middle name</label><input id="b">`, withMiddle, "Middle name")).toBe("Mae");
    expect(valueOf(`<label for="c">Last name</label><input id="c">`, withMiddle, "Last name")).toBe("Lovelace");

    expect(valueOf(`<label for="d">First name</label><input id="d" value="Grace">`, withMiddle, "First name")).toBeUndefined();

    const preferred = `<label for="f">Full name</label><input id="f">
      <label for="p">Preferred name</label><input id="p">`;
    expect(valueOf(preferred, withMiddle, "Preferred name")).toBeUndefined();
    expect(valueOf(preferred, withMiddle, "Full name")).toBe("Ada Mae Lovelace");

    const variants = `<label for="f">Full name</label><input id="f">
      <label for="l">Legal name</label><input id="l">
      <label for="o">Name as on passport</label><input id="o">`;
    const targets = targetsFor(variants, withMiddle);
    expect(targets.find((t) => t.entry.label === "Legal name")).toBeUndefined();
    expect(targets.find((t) => t.entry.label === "Name as on passport")).toBeUndefined();
    expect(targets.find((t) => t.entry.label === "Full name")?.value).toBe("Ada Mae Lovelace");
  });
});
