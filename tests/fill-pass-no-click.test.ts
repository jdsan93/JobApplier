import { afterEach, describe, expect, it, vi } from "vitest";
import { runFillPass } from "../src/fill-pass";
import type { Profile } from "../src/profile-store";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("fill pass never activates controls", () => {
  it("a Submit button, a Continue button, a Next button, and an 'I agree' checkbox each get zero click calls, and with only email stored only the email field is filled, and the I agree checkbox stays unchecked with its value unchanged", async () => {
    document.body.innerHTML = `
      <label for="em">Email</label><input id="em">
      <label for="fn">First name</label><input id="fn">
      <label for="li">LinkedIn</label><input id="li">
      <label><input type="checkbox" id="agree" value="accepted"> I agree to the terms</label>
      <button type="submit" id="submit">Submit</button>
      <button type="button" id="continue">Continue</button>
      <button type="button" id="next">Next</button>`;
    const clicks = ["submit", "continue", "next", "agree"].map((id) => {
      const spy = vi.fn();
      document.getElementById(id)!.addEventListener("click", spy);
      return spy;
    });

    const onlyEmail: Profile = { userAdded: [], email: "ada@example.com" };
    await runFillPass(document, { trigger: "icon", autoModeOn: false }, onlyEmail);

    for (const spy of clicks) expect(spy).not.toHaveBeenCalled();
    expect((document.getElementById("em") as HTMLInputElement).value).toBe("ada@example.com");
    expect((document.getElementById("fn") as HTMLInputElement).value).toBe("");
    expect((document.getElementById("li") as HTMLInputElement).value).toBe("");
    const agree = document.getElementById("agree") as HTMLInputElement;
    expect(agree.checked).toBe(false);
    expect(agree.value).toBe("accepted");
  });
});
