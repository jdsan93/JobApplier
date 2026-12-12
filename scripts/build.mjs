import { build } from "esbuild";
import { cpSync, rmSync, mkdirSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

await build({
  entryPoints: {
    "service-worker": "src/service-worker.ts",
    "content-script": "src/content-script.ts",
    popup: "src/popup.ts",
    options: "src/options.ts",
  },
  bundle: true,
  format: "iife",
  target: "es2022",
  outdir: "dist",
});

for (const file of ["manifest.json", "popup.html", "options.html", "options.css"]) {
  cpSync(`src/${file}`, `dist/${file}`);
}
