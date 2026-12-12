import { buildProfileFromForm } from "./profile-form";
import { loadProfile, saveProfile, type Profile, type UserAddedFact } from "./profile-store";
import { loadResume, saveResume } from "./resume-store";
import { deleteUserAddedFact, saveUserAddedFact } from "./user-added";

type BuiltInField = {
  id: string;
  label: string;
  type?: "text" | "date";
  read: (profile: Profile) => string;
};

function makeFieldRow(doc: Document, ...controls: HTMLElement[]): HTMLDivElement {
  const row = doc.createElement("div");
  row.className = "field-row";
  row.append(...controls);
  return row;
}

const pad = (n: number) => String(n).padStart(2, "0");

function makeCopyButton(doc: Document, input: HTMLInputElement, label: string): HTMLButtonElement {
  const copy = doc.createElement("button");
  copy.type = "button";
  copy.dataset.action = "copy";
  copy.textContent = "Copy";
  copy.setAttribute("aria-label", `Copy ${label}`);
  copy.onclick = () => {
    const clipboard = doc.defaultView?.navigator.clipboard;
    if (clipboard) void clipboard.writeText(input.value).catch(() => undefined);
  };
  return copy;
}

export const BUILT_IN_FIELDS: BuiltInField[] = [
  { id: "name-first", label: "First name", read: (p) => p.name?.first ?? "" },
  { id: "name-middle", label: "Middle name (optional)", read: (p) => p.name?.middle ?? "" },
  { id: "name-last", label: "Last name", read: (p) => p.name?.last ?? "" },
  {
    id: "date-of-birth",
    label: "Date of birth",
    type: "date",
    read: (p) => {
      const dob = p.dateOfBirth;
      return dob ? `${dob.year}-${pad(dob.month)}-${pad(dob.day)}` : "";
    },
  },
  { id: "email", label: "Email", read: (p) => p.email ?? "" },
  { id: "phone-country-code", label: "Phone country code", read: (p) => p.phone?.countryCode ?? "" },
  { id: "phone-national-number", label: "Phone national number", read: (p) => p.phone?.nationalNumber ?? "" },
  { id: "address-street-numbers", label: "Street numbers", read: (p) => p.address?.streetNumbers ?? "" },
  {
    id: "address-details",
    label: "Address details (apartment or similar)",
    read: (p) => p.address?.details ?? "",
  },
  { id: "address-city", label: "City", read: (p) => p.address?.city ?? "" },
  { id: "address-region", label: "State/region", read: (p) => p.address?.region ?? "" },
  { id: "address-postal-code", label: "Postal code", read: (p) => p.address?.postalCode ?? "" },
  { id: "address-country", label: "Country", read: (p) => p.address?.country ?? "" },
  { id: "address-locality", label: "Neighbourhood / localidad", read: (p) => p.address?.locality ?? "" },
  { id: "link-linkedin", label: "LinkedIn URL", read: (p) => p.links?.linkedin ?? "" },
  { id: "link-github", label: "GitHub URL", read: (p) => p.links?.github ?? "" },
  { id: "link-portfolio", label: "Portfolio or personal-site URL", read: (p) => p.links?.portfolio ?? "" },
  { id: "us-work-authorization", label: "US work authorization", read: (p) => p.usWorkAuthorization ?? "" },
  { id: "us-sponsorship-needed", label: "US sponsorship needed", read: (p) => p.usSponsorshipNeeded ?? "" },
  { id: "eeo-gender", label: "Gender", read: (p) => p.eeo?.gender ?? "" },
  { id: "eeo-race-ethnicity", label: "Race/ethnicity", read: (p) => p.eeo?.raceEthnicity ?? "" },
  { id: "eeo-veteran", label: "Veteran status", read: (p) => p.eeo?.veteran ?? "" },
  { id: "eeo-disability", label: "Disability status", read: (p) => p.eeo?.disability ?? "" },
  { id: "how-heard", label: "How did you hear about us", read: (p) => p.howHeard ?? "" },
];

export async function renderOptions(doc: Document): Promise<void> {
  const profile = await loadProfile();
  const resume = await loadResume();
  const form = doc.getElementById("profile-form") as HTMLFormElement;
  const rows = BUILT_IN_FIELDS.map((field) => {
    const label = doc.createElement("label");
    label.htmlFor = field.id;
    label.textContent = field.label;
    const input = doc.createElement("input");
    input.id = field.id;
    input.type = field.type ?? "text";
    input.value = field.read(profile);
    return makeFieldRow(doc, label, input, makeCopyButton(doc, input, field.label));
  });
  const resumeLabel = doc.createElement("label");
  resumeLabel.htmlFor = "resume-file";
  resumeLabel.textContent = "Resume file";
  const resumeInput = doc.createElement("input");
  resumeInput.id = "resume-file";
  resumeInput.type = "file";
  const resumeName = doc.createElement("span");
  resumeName.id = "resume-saved-name";
  resumeName.textContent = resume?.fileName ?? "No resume saved";
  const resumeDetails = doc.createElement("div");
  resumeDetails.className = "resume-details";
  resumeDetails.append(resumeInput, resumeName);
  const save = doc.createElement("button");
  save.type = "submit";
  save.textContent = "Save";
  const userAddedFields = doc.createElement("div");
  userAddedFields.id = "user-added-fields";
  renderUserAddedFields(doc, profile.userAdded, userAddedFields);
  form.replaceChildren(
    ...rows,
    userAddedFields,
    makeFieldRow(doc, resumeLabel, resumeDetails),
    save,
  );
  form.onsubmit = (event) => {
    event.preventDefault();
    void saveFromForm(doc);
  };
  renderAddFactMenu(doc);
}

export function renderUserAddedFields(
  doc: Document,
  facts: UserAddedFact[],
  container: HTMLElement = doc.getElementById("user-added-fields") as HTMLElement,
): void {
  container.replaceChildren(
    ...facts.map((fact) => {
      const answerId = `user-added-answer-${fact.id}`;
      const label = doc.createElement("label");
      label.htmlFor = answerId;
      label.textContent = fact.questions[0] ?? "";

      const answer = doc.createElement("input");
      answer.id = answerId;
      answer.type = "text";
      answer.value = fact.value;
      answer.dataset.userAddedId = fact.id;

      const copy = makeCopyButton(doc, answer, fact.questions[0] ?? "custom fact");

      const remove = doc.createElement("button");
      remove.type = "button";
      remove.dataset.action = "delete";
      remove.textContent = "Delete";
      remove.setAttribute("aria-label", `Delete ${fact.questions[0] ?? "custom fact"}`);
      remove.onclick = () => {
        void deleteUserAddedFact(doc, fact.id).then((remaining) => renderUserAddedFields(doc, remaining));
      };

      const row = makeFieldRow(doc, label, answer, copy, remove);
      row.dataset.role = "user-added-fact";
      row.dataset.factId = fact.id;
      return row;
    }),
  );
}

export function renderAddFactMenu(doc: Document): void {
  const container = doc.getElementById("add-fact-menu") as HTMLElement;
  const questionLabel = doc.createElement("label");
  questionLabel.htmlFor = "user-added-question";
  questionLabel.textContent = "Question to auto-fill";
  const questionInput = doc.createElement("input");
  questionInput.id = "user-added-question";
  questionInput.type = "text";
  questionInput.dataset.role = "question";
  questionInput.setAttribute("aria-label", "Question to auto-fill");

  const answerLabel = doc.createElement("label");
  answerLabel.htmlFor = "user-added-answer";
  answerLabel.textContent = "Answer to auto-fill";
  const answerInput = doc.createElement("input");
  answerInput.id = "user-added-answer";
  answerInput.type = "text";
  answerInput.dataset.role = "value";
  answerInput.setAttribute("aria-label", "Answer to auto-fill");

  const save = doc.createElement("button");
  save.type = "button";
  save.textContent = "Save question and answer";
  save.onclick = () => {
    void saveUserAddedFact(doc).then((fact) => {
      if (!fact) return;
      void loadProfile().then((profile) => renderUserAddedFields(doc, profile.userAdded));
      questionInput.value = "";
      answerInput.value = "";
    });
  };

  const heading = doc.createElement("h2");
  heading.textContent = "Add a question and answer";
  container.replaceChildren(
    heading,
    makeFieldRow(doc, questionLabel, questionInput),
    makeFieldRow(doc, answerLabel, answerInput),
    save,
  );
}

export async function saveFromForm(doc: Document): Promise<void> {
  const current = await loadProfile();
  await saveProfile(buildProfileFromForm(doc, current.userAdded));
  const picked = (doc.getElementById("resume-file") as HTMLInputElement).files?.[0];
  if (picked) {
    await saveResume({
      fileName: picked.name,
      mimeType: picked.type,
      bytes: new Uint8Array(await picked.arrayBuffer()),
    });
  }
}

if (typeof document !== "undefined" && document.getElementById("profile-form")) {
  void renderOptions(document);
}
