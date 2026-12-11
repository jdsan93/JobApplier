import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

function stubChromeLocal(initial: Record<string, unknown> = {}) {
  const backing = new Map<string, unknown>(Object.entries(initial));
  const local = {
    get: vi.fn(async (key: string) => ({ [key]: backing.get(key) })),
    set: vi.fn(async (items: Record<string, unknown>) => {
      for (const [k, v] of Object.entries(items)) backing.set(k, v);
    }),
  };
  vi.stubGlobal("chrome", { storage: { local } });
  return { backing, local };
}

function setValue(id: string, value: string) {
  (document.getElementById(id) as HTMLInputElement).value = value;
}

async function submitForm() {
  const form = document.getElementById("profile-form") as HTMLFormElement;
  form.requestSubmit();
  await vi.waitFor(() => expect(chrome.storage.local.set).toHaveBeenCalled());
}

describe("options page save", () => {
  beforeEach(async () => {
    vi.resetModules();
    const html = readFileSync(resolve("src/options.html"), "utf8");
    document.body.innerHTML = new DOMParser().parseFromString(html, "text/html").body.innerHTML;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("saving the form stores dateOfBirth as { year, month, day } from a 1990-03-07 input, stores phone and address as pieces, links.linkedin, links.github, links.portfolio, eeo.gender, eeo.raceEthnicity, eeo.veteran, eeo.disability, howHeard, usWorkAuthorization, usSponsorshipNeeded, and address.locality survive a save and loadProfile round trip unchanged, and has no fullName, fullPhone, or fullAddress key", async () => {
    const { backing } = stubChromeLocal();
    const { renderOptions } = await import("../src/options");
    const store = await import("../src/profile-store");
    await renderOptions(document);

    setValue("name-first", "Ada");
    setValue("name-middle", "Mae");
    setValue("name-last", "Lovelace");
    setValue("date-of-birth", "1990-03-07");
    setValue("email", "ada@example.com");
    setValue("phone-country-code", "+1");
    setValue("phone-national-number", "5550100");
    setValue("address-street-numbers", "12");
    setValue("address-details", "Apt 4");
    setValue("address-city", "Springfield");
    setValue("address-region", "IL");
    setValue("address-postal-code", "62701");
    setValue("address-country", "United States");
    setValue("address-locality", "Downtown");
    setValue("link-linkedin", "https://linkedin.com/in/ada");
    setValue("link-github", "https://github.com/ada");
    setValue("link-portfolio", "https://ada.example.com");
    setValue("us-work-authorization", "Yes");
    setValue("us-sponsorship-needed", "No");
    setValue("eeo-gender", "Woman");
    setValue("eeo-race-ethnicity", "Decline to answer");
    setValue("eeo-veteran", "No");
    setValue("eeo-disability", "No");
    setValue("how-heard", "Job board");

    await submitForm();

    const stored = backing.get("profile") as Record<string, unknown>;
    expect(Object.keys(stored)).not.toEqual(expect.arrayContaining(["fullName", "fullPhone", "fullAddress"]));
    expect(stored).not.toHaveProperty("fullName");
    expect(stored).not.toHaveProperty("fullPhone");
    expect(stored).not.toHaveProperty("fullAddress");

    expect((stored.dateOfBirth as object)).toEqual({ year: 1990, month: 3, day: 7 });
    expect(stored.phone).toEqual({ countryCode: "+1", nationalNumber: "5550100" });

    const loaded = await store.loadProfile();
    expect(loaded.links).toEqual({
      linkedin: "https://linkedin.com/in/ada",
      github: "https://github.com/ada",
      portfolio: "https://ada.example.com",
    });
    expect(loaded.eeo).toEqual({
      gender: "Woman",
      raceEthnicity: "Decline to answer",
      veteran: "No",
      disability: "No",
    });
    expect(loaded.howHeard).toBe("Job board");
    expect(loaded.usWorkAuthorization).toBe("Yes");
    expect(loaded.usSponsorshipNeeded).toBe("No");
    expect(loaded.address?.locality).toBe("Downtown");
    expect(loaded.address).toEqual({
      streetNumbers: "12",
      details: "Apt 4",
      city: "Springfield",
      region: "IL",
      postalCode: "62701",
      country: "United States",
      locality: "Downtown",
    });
    expect(loaded.name).toEqual({ first: "Ada", middle: "Mae", last: "Lovelace" });
  });

  it("a blank middle name is not stored, and a second save replaces the first value", async () => {
    const { backing } = stubChromeLocal();
    const { renderOptions } = await import("../src/options");
    const store = await import("../src/profile-store");
    await renderOptions(document);

    setValue("name-first", "Ada");
    setValue("name-middle", "   ");
    setValue("name-last", "Lovelace");
    setValue("email", "ada@example.com");
    await submitForm();

    const first = backing.get("profile") as { name: Record<string, unknown> };
    expect(first.name).not.toHaveProperty("middle");
    expect(first.name).toEqual({ first: "Ada", last: "Lovelace" });

    setValue("name-first", "Grace");
    setValue("name-middle", "");
    setValue("name-last", "Hopper");
    setValue("email", "grace@example.com");
    await submitForm();

    const second = await store.loadProfile();
    expect(second.name).toEqual({ first: "Grace", last: "Hopper" });
    expect(second.email).toBe("grace@example.com");
  });
});
