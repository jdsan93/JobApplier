import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const patterns = [
  { name: "fetch", regex: /\bfetch\b/ },
  { name: "XMLHttpRequest", regex: /XMLHttpRequest/ },
  { name: "WebSocket", regex: /WebSocket/ },
  { name: "EventSource", regex: /EventSource/ },
  { name: "navigator.sendBeacon", regex: /navigator\.sendBeacon/ },
  { name: "http:// or https:// literal", regex: /https?:\/\// },
];

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

export function scanDirs(dirs) {
  const findings = [];
  for (const dir of dirs) {
    for (const file of walk(dir)) {
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((text, index) => {
        for (const { name, regex } of patterns) {
          if (regex.test(text)) {
            findings.push({ file: relative(process.cwd(), file), line: index + 1, pattern: name });
          }
        }
      });
    }
  }
  return findings;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const findings = scanDirs(["src", "dist"]);
  for (const f of findings) {
    console.error(`${f.file}:${f.line} contains ${f.pattern}`);
  }
  if (findings.length > 0) {
    process.exit(1);
  }
  console.log("static scan: no remote calls found in src/ or dist/");
}
