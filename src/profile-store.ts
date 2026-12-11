export interface UserAddedFact {
  id: string;
  value: string;
  questions: string[];
}

export interface Profile {
  name?: { first: string; middle?: string; last: string };
  dateOfBirth?: { year: number; month: number; day: number };
  email?: string;
  phone?: { countryCode?: string; nationalNumber?: string };
  address?: {
    streetNumbers?: string;
    details?: string;
    city?: string;
    region?: string;
    postalCode?: string;
    country?: string;
    locality?: string;
  };
  links?: { linkedin?: string; github?: string; portfolio?: string };
  usWorkAuthorization?: string;
  usSponsorshipNeeded?: string;
  eeo?: { gender?: string; raceEthnicity?: string; veteran?: string; disability?: string };
  howHeard?: string;
  userAdded: UserAddedFact[];
}

const PROFILE_KEY = "profile";

export async function saveProfile(profile: Profile): Promise<void> {
  await chrome.storage.local.set({ [PROFILE_KEY]: profile });
}

export async function loadProfile(): Promise<Profile> {
  const stored = await chrome.storage.local.get(PROFILE_KEY);
  return (stored[PROFILE_KEY] as Profile | undefined) ?? { userAdded: [] };
}
