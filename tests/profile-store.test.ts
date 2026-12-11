import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Profile } from "../src/profile-store";

function stubChromeLocal() {
  const backing = new Map<string, unknown>();
  const local = {
    get: vi.fn(async (key: string) => ({ [key]: backing.get(key) })),
    set: vi.fn(async (items: Record<string, unknown>) => {
      for (const [k, v] of Object.entries(items)) backing.set(k, v);
    }),
  };
  vi.stubGlobal("chrome", { storage: { local } });
  return { backing, local };
}

const profile: Profile = {
  name: { first: "Ada", middle: "Mae", last: "Lovelace" },
  dateOfBirth: { year: 1990, month: 3, day: 7 },
  email: "ada@example.com",
  phone: { countryCode: "+1", nationalNumber: "5550100" },
  address: {
    streetNumbers: "12",
    details: "Apt 4",
    city: "Springfield",
    region: "IL",
    postalCode: "62701",
    country: "United States",
    locality: "Downtown",
  },
  links: {
    linkedin: "https://linkedin.com/in/ada",
    github: "https://github.com/ada",
    portfolio: "https://ada.example.com",
  },
  usWorkAuthorization: "Yes",
  usSponsorshipNeeded: "No",
  eeo: { gender: "Woman", raceEthnicity: "Decline to answer", veteran: "No", disability: "No" },
  howHeard: "Job board",
  userAdded: [],
};

describe("profile store", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("saveProfile then loadProfile returns the same pieces from chrome.storage.local key profile with no passphrase step, and a fresh module instance still reads them", async () => {
    const { backing, local } = stubChromeLocal();
    const store = await import("../src/profile-store");

    await store.saveProfile(profile);

    expect(local.set).toHaveBeenCalledTimes(1);
    expect(backing.get("profile")).toEqual(profile);

    expect(await store.loadProfile()).toEqual(profile);

    vi.resetModules();
    const fresh = await import("../src/profile-store");
    expect(await fresh.loadProfile()).toEqual(profile);
  });
});
