import { loadProfile, saveProfile, type UserAddedFact } from "./profile-store";
import { buildProfileFromForm } from "./profile-form";

export async function saveUserAddedFact(doc: Document): Promise<UserAddedFact | undefined> {
  const value = (doc.querySelector('#add-fact-menu input[data-role="value"]') as HTMLInputElement).value.trim();
  if (!value) return undefined;
  const question = (doc.querySelector('#add-fact-menu input[data-role="question"]') as HTMLInputElement).value;
  const questions = question.trim() ? [question] : [];
  const current = await loadProfile();
  const fact: UserAddedFact = { id: crypto.randomUUID(), value, questions };
  await saveProfile({
    ...current,
    userAdded: [...current.userAdded, fact],
  });
  return fact;
}

export async function deleteUserAddedFact(doc: Document, factId: string): Promise<UserAddedFact[]> {
  const current = await loadProfile();
  const profile = buildProfileFromForm(doc, current.userAdded);
  profile.userAdded = profile.userAdded.filter((fact) => fact.id !== factId);
  await saveProfile(profile);
  return profile.userAdded;
}
