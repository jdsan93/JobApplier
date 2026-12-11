import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapText } from "../src/mappers/text";
import type { Profile } from "../src/profile-store";

const profile: Profile = {
  userAdded: [],
  email: "ada@example.com",
  links: {
    linkedin: "https://linkedin.com/in/ada",
    github: "https://github.com/ada",
    portfolio: "https://ada.example.com",
  },
};

function valueFor(html: string, label: string): string | undefined {
  document.body.innerHTML = html;
  return mapText(takeSnapshot(document), profile).find((t) => t.entry.label === label)?.value;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("text mapping", () => {
  it("an empty field labelled 'LinkedIn Profile URL' gets links.linkedin, an empty field labelled 'Email address' gets email, an empty field labelled 'GitHub URL' gets links.github, an empty field labelled 'Portfolio website' gets links.portfolio, and a valued Email field is unchanged", () => {
    expect(valueFor(`<label for="a">LinkedIn Profile URL</label><input id="a">`, "LinkedIn Profile URL")).toBe(
      "https://linkedin.com/in/ada",
    );
    expect(valueFor(`<label for="b">Email address</label><input id="b">`, "Email address")).toBe("ada@example.com");
    expect(valueFor(`<label for="c">GitHub URL</label><input id="c">`, "GitHub URL")).toBe("https://github.com/ada");
    expect(valueFor(`<label for="d">Portfolio website</label><input id="d">`, "Portfolio website")).toBe(
      "https://ada.example.com",
    );
    expect(valueFor(`<label for="e">Email</label><input id="e" value="old@example.com">`, "Email")).toBeUndefined();
  });
});
