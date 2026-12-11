import { afterEach, describe, expect, it, vi } from "vitest";
import { runFillPass } from "../src/fill-pass";
import type { Profile } from "../src/profile-store";

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

describe("fill diagnostics", () => {
  it("logs classifier counts and the Phone fill decision without logging stored profile values", async () => {
    document.body.innerHTML = `
      <label for="em">Email</label><input id="em">
      <label for="co">Country</label><select id="co"><option>Colombia</option></select>
      <label for="ph">Phone</label><input id="ph">
      <label for="li">LinkedIn</label><input id="li">`;
    const profile: Profile = {
      userAdded: [],
      email: "private@example.test",
      phone: { countryCode: "+57", nationalNumber: "private-phone" },
      links: { linkedin: "https://linkedin.example/person" },
    };
    const log = vi.spyOn(console, "info").mockImplementation(() => undefined);

    await runFillPass(document, { trigger: "icon", autoModeOn: false, diagnostics: true }, profile);

    expect(log).toHaveBeenCalledTimes(1);
    const [prefix, untypedReport] = log.mock.calls[0];
    const report = untypedReport as {
      classifier: { isJobApplication: boolean; personalFieldCount: number; jobFieldCount: number };
      fields: Array<{
        cue: string;
        cues: { label: string; accessibleName: string; placeholder: string };
        decision: string;
        reason: string;
      }>;
    };
    expect(prefix).toBe("[JobApplier] fill diagnostics");
    expect(report.classifier.isJobApplication).toBe(true);
    expect(report.classifier.personalFieldCount).toBeGreaterThanOrEqual(2);
    expect(report.classifier.jobFieldCount).toBeGreaterThanOrEqual(1);
    expect((document.getElementById("ph") as HTMLInputElement).value).toBe("private-phone");
    expect(report.fields.find((field) => field.cue === "Phone")).toMatchObject({
      decision: "filled",
      reason: "unique stored match",
      cues: { label: "Phone", accessibleName: "Phone", placeholder: "" },
    });
    const serialized = JSON.stringify(report);
    expect(serialized).not.toContain("private@example.test");
    expect(serialized).not.toContain("private-phone");
    expect(serialized).not.toContain("+57");
    expect(serialized).not.toContain("linkedin.example/person");
  });
});
