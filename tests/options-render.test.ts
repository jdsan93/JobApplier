import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const LABELS = [
  "First name",
  "Middle name (optional)",
  "Last name",
  "Date of birth",
  "Email",
  "Phone country code",
  "Phone national number",
  "Street numbers",
  "Address details (apartment or similar)",
  "City",
  "State/region",
  "Postal code",
  "Country",
  "Neighbourhood / localidad",
  "LinkedIn URL",
  "GitHub URL",
  "Portfolio or personal-site URL",
  "US work authorization",
  "US sponsorship needed",
  "Gender",
  "Race/ethnicity",
  "Veteran status",
  "Disability status",
  "How did you hear about us",
  "Resume file",
];

const savedProfile = {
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

describe("options page render", () => {
  beforeEach(() => {
    const html = readFileSync(resolve("src/options.html"), "utf8");
    document.body.innerHTML = new DOMParser().parseFromString(html, "text/html").body.innerHTML;
    vi.stubGlobal("chrome", {
      storage: { local: { get: vi.fn(async () => ({ profile: savedProfile })), set: vi.fn() } },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("options page renders one input per built-in fact and shows values loaded from the saved profile", async () => {
    const { renderOptions } = await import("../src/options");
    await renderOptions(document);

    const inputs = document.querySelectorAll("#profile-form input");
    expect(inputs.length).toBe(LABELS.length);

    for (const label of LABELS) {
      const labelEl = Array.from(document.querySelectorAll("#profile-form label")).find(
        (el) => el.textContent?.trim() === label,
      ) as HTMLLabelElement | undefined;
      expect(labelEl, label).toBeDefined();
      expect(labelEl!.control, label).toBeInstanceOf(HTMLInputElement);
    }

    const valueOf = (label: string) =>
      (Array.from(document.querySelectorAll("#profile-form label")).find(
        (el) => el.textContent?.trim() === label,
      ) as HTMLLabelElement).control as HTMLInputElement;

    expect(valueOf("First name").value).toBe("Ada");
    expect(valueOf("Middle name (optional)").value).toBe("Mae");
    expect(valueOf("Date of birth").type).toBe("date");
    expect(valueOf("Date of birth").value).toBe("1990-03-07");
    expect(valueOf("LinkedIn URL").value).toBe("https://linkedin.com/in/ada");
    expect(valueOf("Gender").value).toBe("Woman");
    expect(valueOf("Race/ethnicity").value).toBe("Decline to answer");
    expect(valueOf("How did you hear about us").value).toBe("Job board");
  });
});
