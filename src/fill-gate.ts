import type { Profile } from "./profile-store";

export interface GateInput {
  trigger: "icon" | "auto";
  autoModeOn: boolean;
  isJobApplication: boolean;
  profileStored: boolean;
}

export function shouldRunPass(input: GateInput): boolean {
  const triggered = input.trigger === "icon" || input.autoModeOn;
  return triggered && input.isJobApplication && input.profileStored;
}

function hasContent(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "number") return true;
  if (value !== null && typeof value === "object") return Object.values(value).some(hasContent);
  return false;
}

export function isProfileStored(profile: Profile): boolean {
  if (profile.userAdded.length > 0) return true;
  return hasContent({ ...profile, userAdded: undefined });
}
