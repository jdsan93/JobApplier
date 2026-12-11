import { afterEach, describe, expect, it } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { mapDob } from "../src/mappers/dob";
import type { Profile } from "../src/profile-store";
import { writeSelectValueOrText } from "../src/widgets/select";

const profile: Profile = { userAdded: [], dateOfBirth: { year: 1990, month: 3, day: 7 } };

function chosenAfterFill(html: string, label: string): string | undefined {
  document.body.innerHTML = html;
  const target = mapDob(takeSnapshot(document), profile).find((t) => t.entry.label === label);
  if (!target) return undefined;
  writeSelectValueOrText(target.entry.control as HTMLSelectElement, target.candidates ?? [target.value]);
  return (target.entry.control as HTMLSelectElement).value;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("date-of-birth month and day select branch", () => {
  it("a month select with option values 01 to 12 gets '03' for month 3, a day select with option text '7' gets chosen for day 7, and a year select with option '1990' gets chosen", () => {
    const months = Array.from({ length: 12 }, (_, i) => {
      const v = String(i + 1).padStart(2, "0");
      return `<option value="${v}">${v}</option>`;
    }).join("");
    expect(
      chosenAfterFill(`<label for="m">Birth month</label><select id="m"><option value="">-</option>${months}</select>`, "Birth month"),
    ).toBe("03");

    expect(
      chosenAfterFill(
        `<label for="d">Birth day</label><select id="d"><option value="">-</option><option>6</option><option>7</option></select>`,
        "Birth day",
      ),
    ).toBe("7");

    expect(
      chosenAfterFill(
        `<label for="y">Birth year</label><select id="y"><option value="">-</option><option value="1989">1989</option><option value="1990">1990</option></select>`,
        "Birth year",
      ),
    ).toBe("1990");
  });
});
