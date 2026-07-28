/**
 * Rebuild EXTRA_BANK inside st-john-mock-test.html from JSON.
 * (First-time full build already applied CORE tagging + UI.)
 */
import fs from "fs";

const htmlPath = new URL("./st-john-mock-test.html", import.meta.url);
const extraPath = new URL("./st-john-bank-extra.json", import.meta.url);
let html = fs.readFileSync(htmlPath, "utf8");
const EXTRA = JSON.parse(fs.readFileSync(extraPath, "utf8"));

const startMarker = "const EXTRA_BANK = ";
const start = html.indexOf(startMarker);
if (start < 0) throw new Error("EXTRA_BANK not found — run full scaffold first");

const valueStart = start + startMarker.length;
// Find end of assignment: first `];` after valueStart that closes EXTRA_BANK
// EXTRA_BANK is one-line JSON array typically ending with }];
let depth = 0;
let i = valueStart;
let inStr = false;
let esc = false;
for (; i < html.length; i++) {
  const ch = html[i];
  if (inStr) {
    if (esc) esc = false;
    else if (ch === "\\") esc = true;
    else if (ch === '"') inStr = false;
    continue;
  }
  if (ch === '"') {
    inStr = true;
    continue;
  }
  if (ch === "[") depth++;
  if (ch === "]") {
    depth--;
    if (depth === 0) {
      i++; // include ]
      break;
    }
  }
}
// skip optional whitespace and semicolon
while (i < html.length && /\s/.test(html[i])) i++;
if (html[i] === ";") i++;

const before = html.slice(0, valueStart);
const after = html.slice(i);
html = before + JSON.stringify(EXTRA) + ";" + after;

fs.writeFileSync(htmlPath, html, "utf8");
const core = (html.match(/scope: "core"/g) || []).length;
console.log({ core, extra: EXTRA.length, total: core + EXTRA.length });
