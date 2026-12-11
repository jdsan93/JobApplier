import type { Profile, UserAddedFact } from "./profile-store";

const value = (doc: Document, id: string): string => (doc.getElementById(id) as HTMLInputElement).value.trim();

function parseDate(text: string): { year: number; month: number; day: number } | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  return match ? { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) } : undefined;
}

export function buildProfileFromForm(doc: Document, userAdded: UserAddedFact[] = []): Profile {
  const userAddedValues = new Map(
    Array.from(doc.querySelectorAll<HTMLInputElement>("#user-added-fields input[data-user-added-id]")).map(
      (input) => [input.dataset.userAddedId ?? "", input.value.trim()],
    ),
  );
  return {
    name: {
      first: value(doc, "name-first"),
      ...(value(doc, "name-middle") ? { middle: value(doc, "name-middle") } : {}),
      last: value(doc, "name-last"),
    },
    dateOfBirth: parseDate(value(doc, "date-of-birth")),
    email: value(doc, "email"),
    phone: {
      countryCode: value(doc, "phone-country-code"),
      nationalNumber: value(doc, "phone-national-number"),
    },
    address: {
      streetNumbers: value(doc, "address-street-numbers"),
      details: value(doc, "address-details"),
      city: value(doc, "address-city"),
      region: value(doc, "address-region"),
      postalCode: value(doc, "address-postal-code"),
      country: value(doc, "address-country"),
      locality: value(doc, "address-locality"),
    },
    links: {
      linkedin: value(doc, "link-linkedin"),
      github: value(doc, "link-github"),
      portfolio: value(doc, "link-portfolio"),
    },
    usWorkAuthorization: value(doc, "us-work-authorization"),
    usSponsorshipNeeded: value(doc, "us-sponsorship-needed"),
    eeo: {
      gender: value(doc, "eeo-gender"),
      raceEthnicity: value(doc, "eeo-race-ethnicity"),
      veteran: value(doc, "eeo-veteran"),
      disability: value(doc, "eeo-disability"),
    },
    howHeard: value(doc, "how-heard"),
    userAdded: userAdded.map((fact) => ({
      ...fact,
      value: userAddedValues.get(fact.id) ?? fact.value,
    })),
  };
}
