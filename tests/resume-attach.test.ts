import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { takeSnapshot } from "../src/field-snapshot";
import { runFillPass } from "../src/fill-pass";
import { attachResume } from "../src/mappers/resume";
import type { StoredResume } from "../src/resume-store";

class DataTransferStub {
  files: File[] = [];
  items = {
    add: (file: File) => {
      this.files.push(file);
    },
  };
}

const resume: StoredResume = {
  fileName: "cv.pdf",
  mimeType: "application/pdf",
  bytes: new Uint8Array([37, 80, 68, 70]),
};

beforeEach(() => {
  vi.stubGlobal("DataTransfer", DataTransferStub);
});

afterEach(() => {
  vi.unstubAllGlobals();
  document.body.innerHTML = "";
});

function captureFiles(input: HTMLInputElement) {
  Object.defineProperty(input, "files", { configurable: true, writable: true, value: null });
}

describe("attach the chosen resume to an empty resume/CV upload", () => {
  it("an empty file input labelled 'Resume/CV' gets a File with the stored name, MIME type, and bytes through a DataTransfer stub, and change is dispatched", async () => {
    document.body.innerHTML = `<label for="cv">Resume/CV</label><input id="cv" type="file">`;
    const input = document.getElementById("cv") as HTMLInputElement;
    captureFiles(input);
    const onChange = vi.fn();
    input.addEventListener("change", onChange);

    const count = await attachResume(takeSnapshot(document), resume);

    expect(count).toBe(1);
    const files = input.files as unknown as File[];
    expect(files).toHaveLength(1);
    expect(files[0].name).toBe("cv.pdf");
    expect(files[0].type).toBe("application/pdf");
    expect(Array.from(new Uint8Array(await files[0].arrayBuffer()))).toEqual([37, 80, 68, 70]);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("a snapshot with a valued text field and an empty file input labelled Resume/CV gets the stored File through attachResume, and the valued text field is unchanged", async () => {
    document.body.innerHTML = `
      <label for="fn">First name</label><input id="fn" value="Grace">
      <label for="cv">Resume/CV</label><input id="cv" type="file">`;
    const input = document.getElementById("cv") as HTMLInputElement;
    captureFiles(input);

    await attachResume(takeSnapshot(document), resume);

    expect((input.files as unknown as File[])[0].name).toBe("cv.pdf");
    expect((document.getElementById("fn") as HTMLInputElement).value).toBe("Grace");
  });

  it("a fill pass on a job application attaches the chosen resume to an empty resume upload", async () => {
    document.body.innerHTML = `
      <label for="fn">First name</label><input id="fn">
      <label for="em">Email</label><input id="em">
      <label for="li">LinkedIn</label><input id="li">
      <label for="cv">Resume/CV</label><input id="cv" type="file">`;
    const input = document.getElementById("cv") as HTMLInputElement;
    captureFiles(input);

    await runFillPass(document, { trigger: "icon", autoModeOn: false }, { userAdded: [], email: "ada@example.com", name: { first: "Ada", last: "Lovelace" } }, resume);

    expect((input.files as unknown as File[])[0].name).toBe("cv.pdf");
  });
});
