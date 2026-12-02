import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");
if (!existsSync(resolve(output, "index.html"))) {
  throw new Error("Missing dist/index.html. Run pnpm build first.");
}
const html = readFileSync(resolve(output, "index.html"), "utf8");
if (!html.includes("/portfolio/assets/")) {
  throw new Error("Build is not configured for the /portfolio/ GitHub Pages path.");
}
// Preserve original media and unrelated files; overwrite only generated site files.
for (const entry of readdirSync(output)) {
  cpSync(resolve(output, entry), resolve(root, entry), { recursive: true });
}
writeFileSync(resolve(root, ".nojekyll"), "");
const studies = JSON.parse(readFileSync(resolve(root, "site/src/case-studies.json"), "utf8"));
for (const slug of Object.keys(studies)) {
  const target = `./#/work/${slug}`;
  writeFileSync(resolve(root, `${slug}.html`), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="refresh" content="0;url=${target}"><title>Project — Islam Erkale</title></head><body><a href="${target}">Continue to the redesigned case study</a></body></html>
`);
}
console.log("Updated GitHub Pages files at the repository root. Commit and push to main to publish.");
