import { afterEach, describe, expect, it } from "vitest";
import { normalizeCue, takeSnapshot } from "../src/field-snapshot";

function render(html: string) {
  document.body.innerHTML = html;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("field snapshot", () => {
  it("snapshot reads the label from a for/id association, an enclosing label, aria-labelledby, a legend, and a placeholder", () => {
    render(`
      <label for="a">Email address</label><input id="a" type="email">
      <label>Phone <input type="tel"></label>
      <span id="lb">Full name</span><input aria-labelledby="lb">
      <fieldset><legend>Gender</legend><input type="radio" name="g" value="m"><input type="radio" name="g" value="f"></fieldset>
      <input placeholder="Your city">
    `);

    const entries = takeSnapshot(document);

    expect(entries.find((e) => e.label === "Email address")).toBeDefined();
    expect(entries.find((e) => e.label === "Phone")).toBeDefined();
    expect(entries.find((e) => e.accessibleName === "Full name")).toBeDefined();
    expect(entries.find((e) => e.type === "radio" && e.label === "Gender")).toBeDefined();
    expect(entries.find((e) => e.placeholder === "Your city")).toBeDefined();
  });

  it("snapshot exposes autocomplete on each entry, with cc-number read from a control whose autocomplete is cc-number", () => {
    render(`
      <label for="c">Card</label><input id="c" autocomplete="cc-number">
      <label for="n">Name</label><input id="n" autocomplete="given-name">
    `);

    const entries = takeSnapshot(document);

    const card = entries.find((e) => e.label === "Card");
    const name = entries.find((e) => e.label === "Name");
    expect(card?.autocomplete).toBe("cc-number");
    expect(name?.autocomplete).toBe("given-name");
  });

  it("snapshot reports a text field with a value as not empty, an empty select, an unchecked radio group, and a file input with no file as empty, and normalizes cue text by trimming, removing a trailing ':', and case-folding ASCII", () => {
    render(`
      <label for="t">City</label><input id="t" value="Springfield">
      <label for="s">Country</label><select id="s"><option value="">Select</option><option>Canada</option></select>
      <fieldset><legend>Sponsor</legend><input type="radio" name="sp" value="y"><input type="radio" name="sp" value="n"></fieldset>
      <label for="f">Resume</label><input id="f" type="file">
    `);

    const entries = takeSnapshot(document);
    const byLabel = (label: string) => entries.find((e) => e.label === label || e.accessibleName === label);

    expect(byLabel("City")?.empty).toBe(false);
    expect(byLabel("Country")?.empty).toBe(true);
    expect(byLabel("Sponsor")?.empty).toBe(true);
    expect(byLabel("Resume")?.empty).toBe(true);

    expect(normalizeCue("  Email Address:  ")).toBe("email address");
    expect(normalizeCue("Phone number*")).toBe("phone number");
    expect(normalizeCue("Notice period?")).toBe("notice period");
  });
});
