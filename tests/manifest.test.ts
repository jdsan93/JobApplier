import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const manifestPath = resolve("src/manifest.json");

describe("src/manifest.json", () => {
  it("is Manifest V3, declares the service worker, options page, popup, and content script at document_idle, requests storage and unlimitedStorage, and declares no externally_connectable, no web_accessible_resources, and no icons", () => {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

    expect(manifest.manifest_version).toBe(3);
    expect(manifest.background.service_worker).toBe("service-worker.js");
    expect(manifest.options_page).toBe("options.html");
    expect(manifest.action.default_popup).toBe("popup.html");

    expect(manifest.content_scripts).toHaveLength(1);
    expect(manifest.content_scripts[0].js).toContain("content-script.js");
    expect(manifest.content_scripts[0].run_at).toBe("document_idle");
    expect(manifest.content_scripts[0].matches).toContain("<all_urls>");

    expect(manifest.permissions).toEqual(expect.arrayContaining(["storage", "unlimitedStorage", "clipboardWrite"]));

    expect(manifest).not.toHaveProperty("externally_connectable");
    expect(manifest).not.toHaveProperty("web_accessible_resources");
    expect(manifest).not.toHaveProperty("icons");
    expect(manifest.action).not.toHaveProperty("default_icon");
  });
});
