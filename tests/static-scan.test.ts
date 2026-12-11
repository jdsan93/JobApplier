import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { scanDirs } from "../scripts/static-scan.mjs";

function tempTree(files: Record<string, string>): string {
  const root = mkdtempSync(join(process.env.OPENCODE_TMP ?? "/tmp/opencode", "scan-"));
  for (const [name, text] of Object.entries(files)) {
    const path = join(root, name);
    mkdirSync(join(path, ".."), { recursive: true });
    writeFileSync(path, text);
  }
  return root;
}

describe("static scan", () => {
  it("scan reports fetch, XMLHttpRequest, WebSocket, EventSource, navigator.sendBeacon, and an http:// or https:// literal in a file under src/ or dist/, and reports nothing for a clean file", () => {
    const cases: Record<string, string> = {
      "fetch.ts": "fetch('/x');",
      "xhr.ts": "const r = new XMLHttpRequest();",
      "ws.ts": "new WebSocket('ws://a');",
      "es.ts": "new EventSource('/s');",
      "beacon.ts": "navigator.sendBeacon('/b', 'x');",
      "http.ts": "const u = 'http://example.com';",
      "https.ts": "const u = 'https://example.com';",
    };
    for (const [name, text] of Object.entries(cases)) {
      const root = tempTree({ [name]: text });
      const findings = scanDirs([root]);
      expect(findings.length, name).toBeGreaterThan(0);
      expect(findings[0].file.endsWith(name), name).toBe(true);
    }

    const clean = tempTree({ "clean.ts": "export const total = 1 + 2;\n" });
    expect(scanDirs([clean])).toEqual([]);
  });
});
