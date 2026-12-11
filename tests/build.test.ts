import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(".");
const dist = (name: string) => resolve(root, "dist", name);

describe("npm run build", () => {
  it("writes dist/manifest.json, dist/options.html, and dist/popup.html, and bundles the service worker, content script, popup, and options entry points into dist/", () => {
    execFileSync("npm", ["run", "build"], { cwd: root, stdio: "pipe" });

    expect(existsSync(dist("manifest.json"))).toBe(true);
    expect(existsSync(dist("options.html"))).toBe(true);
    expect(existsSync(dist("popup.html"))).toBe(true);

    for (const name of ["service-worker.js", "content-script.js", "popup.js", "options.js"]) {
      expect(existsSync(dist(name))).toBe(true);
      expect(statSync(dist(name)).size).toBeGreaterThan(0);
    }

    const manifest = JSON.parse(readFileSync(dist("manifest.json"), "utf8"));
    expect(manifest.manifest_version).toBe(3);
  }, 120000);
});
