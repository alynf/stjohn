import fs from "fs";
const h = fs.readFileSync(new URL("./st-john-mock-test.html", import.meta.url), "utf8");
const i = h.indexOf("const EXTRA_BANK = ");
const j = h.indexOf("];", i) + 2;
const EXTRA = JSON.parse(h.slice(i + "const EXTRA_BANK = ".length, j));
const core = (h.match(/scope: "core"/g) || []).length;
console.log({ extra: EXTRA.length, core, total: core + EXTRA.length, toggle: h.includes("toggleExtra"), mobile: h.includes("safe-area-inset") });
