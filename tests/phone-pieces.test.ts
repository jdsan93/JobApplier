import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapPhone } from "../src/mappers/phone";
import type { Profile } from "../src/profile-store";

const profile: Profile = { userAdded: [], phone: { countryCode: "+1", nationalNumber: "5550100" } };

function targetsFor(html: string) {
  document.body.innerHTML = html;
  return mapPhone(takeSnapshot(document), profile);
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("phone field and piece mapping", () => {
  it("a single empty Phone field gets the stored national number when alone and when a Country field is present, without joining the country code; a country-code field and a phone field get their pieces; a lone National number field gets its piece; and an already-valued Phone field stays unchanged", () => {
    const pair = `<label for="cc">Country code</label><input id="cc">
      <label for="ph">Phone number</label><input id="ph">`;
    const pairTargets = targetsFor(pair);
    expect(pairTargets.find((t) => t.entry.label === "Country code")?.value).toBe("+1");
    expect(pairTargets.find((t) => t.entry.label === "Phone number")?.value).toBe("5550100");

    const lone = `<label for="nn">National number</label><input id="nn">`;
    expect(targetsFor(lone).find((t) => t.entry.label === "National number")?.value).toBe("5550100");

    const single = `<label for="p">Phone</label><input id="p">`;
    expect(targetsFor(single).find((t) => t.entry.label === "Phone")?.value).toBe("5550100");

    const besideCountry = `<label for="co">Country</label><select id="co"><option>Colombia</option></select>
      <label for="p">Phone</label><input id="p">`;
    const countryTargets = targetsFor(besideCountry);
    expect(countryTargets.find((t) => t.entry.label === "Phone")?.value).toBe("5550100");
    expect(countryTargets.some((t) => t.value === "+1")).toBe(false);

    const alreadyValued = `<label for="p">Phone</label><input id="p" value="existing">`;
    expect(targetsFor(alreadyValued)).toEqual([]);
  });
});
