import { afterEach, describe, expect, it } from "vitest";
import { isJobApplication } from "../src/classify";
import { takeSnapshot } from "../src/field-snapshot";

function classify(html: string): boolean {
  document.body.innerHTML = html;
  return isJobApplication(takeSnapshot(document));
}

const personalAndLinkedin = `
  <label for="e">Email</label><input id="e" type="email">
  <label for="p">Phone</label><input id="p" type="tel">
  <label for="l">LinkedIn</label><input id="l" type="url">
`;

afterEach(() => {
  document.body.innerHTML = "";
});

describe("job-application classifier", () => {
  it("isJobApplication is true for two personal fields plus a LinkedIn field, including a settings-style form with the same fields and no password or payment-card field, false for one personal field, false for two personal fields with no job-application field, false for a page with a password field, false for a page with a payment-card field whose label exactly equals a card cue, and false for a settings-style page with two personal fields and a LinkedIn field plus a control whose autocomplete is cc-number and whose label is not a card cue", () => {
    expect(classify(personalAndLinkedin)).toBe(true);

    expect(classify(`<h1>Account settings</h1>${personalAndLinkedin}`)).toBe(true);

    expect(classify(`<label for="e">Email</label><input id="e" type="email">
      <label for="g">Gender</label><select id="g"><option>Woman</option></select>`)).toBe(false);

    expect(classify(`<label for="e">Email</label><input id="e" type="email">
      <label for="p">Phone</label><input id="p" type="tel">`)).toBe(false);

    expect(classify(`${personalAndLinkedin}
      <label for="pw">Password</label><input id="pw" type="password">`)).toBe(false);

    expect(classify(`${personalAndLinkedin}
      <label for="cn">Card number</label><input id="cn" type="text">`)).toBe(false);

    expect(classify(`<h1>Account settings</h1>${personalAndLinkedin}
      <label for="x">Security</label><input id="x" autocomplete="cc-number">`)).toBe(false);
  });
});
