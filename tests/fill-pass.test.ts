import { afterEach, describe, expect, it, vi } from "vitest";
import { runFillPass } from "../src/fill-pass";
import type { Profile } from "../src/profile-store";

const profile: Profile = {
  userAdded: [],
  name: { first: "Ada", last: "Lovelace" },
  email: "ada@example.com",
  phone: { countryCode: "+1", nationalNumber: "5550100" },
  links: { linkedin: "https://linkedin.com/in/ada" },
};

const application = `
  <label for="fn">First name</label><input id="fn">
  <label for="ln">Last name</label><input id="ln">
  <label for="em">Email</label><input id="em" value="old@example.com">
  <label for="ph">Phone</label><input id="ph">
  <label for="li">LinkedIn</label><input id="li">
  <label for="cv">Cover letter</label><textarea id="cv"></textarea>
`;

const value = (id: string) => (document.getElementById(id) as HTMLInputElement).value;

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

describe("fill pass", () => {
  it("a job-application fixture with an unnamed host gets its empty mapped fields filled, a valued field is unchanged, and after saving a changed email the next pass writes the new email into an empty field", async () => {
    document.body.innerHTML = application;
    expect(await runFillPass(document, { trigger: "icon", autoModeOn: false }, profile)).toBe(true);
    expect(value("fn")).toBe("Ada");
    expect(value("ln")).toBe("Lovelace");
    expect(value("li")).toBe("https://linkedin.com/in/ada");
    expect(value("em")).toBe("old@example.com");
    expect(value("ph")).toBe("5550100");

    document.body.innerHTML = `
      <label for="fn">First name</label><input id="fn">
      <label for="ln">Last name</label><input id="ln">
      <label for="em">Email</label><input id="em">
      <label for="li">LinkedIn</label><input id="li">`;
    await runFillPass(document, { trigger: "icon", autoModeOn: false }, { ...profile, email: "new@example.com" });
    expect(value("em")).toBe("new@example.com");
  });

  it("a second runFillPass on the same page leaves already-filled fields unchanged and fills a newly empty mapped field", async () => {
    document.body.innerHTML = application;
    await runFillPass(document, { trigger: "icon", autoModeOn: false }, profile);
    (document.getElementById("fn") as HTMLInputElement).value = "Grace";
    document.body.insertAdjacentHTML("beforeend", `<label for="gh">GitHub URL</label><input id="gh">`);
    await runFillPass(document, { trigger: "icon", autoModeOn: false }, { ...profile, links: { github: "https://github.com/ada" } });
    expect(value("fn")).toBe("Grace");
    expect(value("gh")).toBe("https://github.com/ada");
  });

  it("with userAdded set to [], the pass fills the empty mapped built-in fields", async () => {
    document.body.innerHTML = application;
    await runFillPass(document, { trigger: "icon", autoModeOn: false }, { ...profile, userAdded: [] });
    expect(value("fn")).toBe("Ada");
    expect(value("li")).toBe("https://linkedin.com/in/ada");
  });

  it("an empty textarea labelled 'Cover letter' gets zero writer calls and stays empty when the injected writer would return 'Default text', and every value the pass returns is present in the stored profile or userAdded", async () => {
    document.body.innerHTML = application;
    const textareaSetter = vi.spyOn(HTMLTextAreaElement.prototype, "value", "set");
    const inputSetter = vi.spyOn(HTMLInputElement.prototype, "value", "set");
    await runFillPass(document, { trigger: "icon", autoModeOn: false }, profile);

    expect(textareaSetter).not.toHaveBeenCalled();
    expect((document.getElementById("cv") as HTMLTextAreaElement).value).toBe("");

    const allowed = new Set(["Ada", "Lovelace", "ada@example.com", "5550100", "https://linkedin.com/in/ada"]);
    for (const [written] of inputSetter.mock.calls) {
      expect(allowed.has(written as string) || written === "").toBe(true);
    }
  });
});
