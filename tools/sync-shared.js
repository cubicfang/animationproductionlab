// Copies the shared code from labs/story-lab.html into the other scrolling labs,
// so every page stays a single self-contained file. No dependencies.
//
//   node tools/sync-shared.js           copy the shared parts
//   node tools/sync-shared.js --check   only report pages that differ (exit code 1)
//
// Shared parts: the CSS before "/* === THIS PAGE === */", and the JavaScript
// between SHARED BLOCK START and SHARED BLOCK END.
"use strict";
const fs = require("fs");
const path = require("path");

const labs = path.resolve(__dirname, "..", "labs");
const SOURCE = "story-lab.html";
const PARTS = [
  /<style>[\s\S]*?\/\* === THIS PAGE === \*\//,
  /\/\* ##### SHARED BLOCK START[\s\S]*?SHARED BLOCK END ##### \*\//
];
const read = f => fs.readFileSync(path.join(labs, f), "utf8").replace(/\r\n/g, "\n");
const source = PARTS.map(p => read(SOURCE).match(p)[0]);
const check = process.argv.includes("--check");
let differ = 0;

for (const file of fs.readdirSync(labs).filter(f => f.endsWith(".html") && f !== SOURCE)) {
  const before = read(file);
  if (!PARTS.every(p => p.test(before))) { console.log(`skip ${file} (no shared parts)`); continue; }
  const after = PARTS.reduce((text, p, i) => text.replace(p, () => source[i]), before);
  if (after === before) { console.log(`same ${file}`); continue; }
  differ++;
  if (!check) fs.writeFileSync(path.join(labs, file), after);
  console.log(`${check ? "DIFFERS" : "updated"} ${file}`);
}
process.exit(check && differ ? 1 : 0);
