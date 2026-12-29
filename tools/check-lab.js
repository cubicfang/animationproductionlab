// Pre-delivery check for lab pages: syntax-checks every inline <script> block
// and verifies HTML tag balance. No dependencies; needs only Node.
//
//   node tools/check-lab.js labs/my-new-lab.html index.html
//
// Exit code is 1 if any file has a problem.
"use strict";
const fs = require("fs");

const VOID = new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]);
let failed = false;

for (const file of process.argv.slice(2)) {
  const html = fs.readFileSync(file, "utf8");
  const problems = [];

  // 1. Every inline <script> must parse as JavaScript.
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  scripts.forEach((code, i) => {
    try { new Function(code); }
    catch (e) { problems.push(`script block ${i + 1}: ${e.message}`); }
  });

  // 2. Tags must open and close in a balanced, properly nested way.
  const body = html
    .replace(/<script>[\s\S]*?<\/script>/g, "")
    .replace(/<style>[\s\S]*?<\/style>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const stack = [];
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9-]*)[^>]*?(\/?)>/g)) {
    const [, closing, rawName, selfClosing] = m;
    const name = rawName.toLowerCase();
    if (VOID.has(name) || selfClosing) continue;
    if (!closing) { stack.push(name); continue; }
    const top = stack.pop();
    if (top !== name) problems.push(`tag mismatch: expected </${top}> but found </${name}>`);
  }
  if (stack.length) problems.push(`unclosed tags: ${stack.join(", ")}`);

  const summary = `${scripts.length} script block${scripts.length === 1 ? "" : "s"}`;
  if (problems.length) {
    failed = true;
    console.log(`FAIL ${file} (${summary})`);
    problems.forEach(p => console.log("  - " + p));
  } else {
    console.log(`ok   ${file} (${summary}, tags balanced)`);
  }
}
process.exit(failed ? 1 : 0);
