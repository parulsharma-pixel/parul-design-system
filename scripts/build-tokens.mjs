// Turns tokens/tokens.json (exported from Figma) into CSS variables.
// Run with: npm run tokens   (also runs automatically before dev and build)
//
// Output: src/styles/tokens.css. Never edit that file by hand: edit Figma,
// export tokens.json, and run this script again.
import { readFileSync, writeFileSync } from "node:fs";

const t = JSON.parse(readFileSync(new URL("../tokens/tokens.json", import.meta.url), "utf8"));
// Old names kept working for one more edition (see docs/VERSIONING.md). Edited by hand, never by the Figma export.
const deprecated = JSON.parse(readFileSync(new URL("../tokens/deprecated.json", import.meta.url), "utf8")).tokens;
const version = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const out = [];
const line = (s = "") => out.push(s);
const px = (n) => (n === 0 ? "0" : `${n}px`);

// "neutral/50" -> var(--neutral-50); "chart/indigo-light" -> var(--chart-indigo-light)
const ref = (path) => `var(--${path.replace("/", "-")})`;

line("/* GENERATED from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */");
line();
line("/* ---------- Primitives (Figma collection: Primitives) ---------- */");
line(":root {");
for (const [scale, shades] of Object.entries(t.colors)) {
  for (const [step, hex] of Object.entries(shades)) line(`  --${scale}-${step}: ${hex};`);
}
for (const c of t.charts) {
  const n = c.name.toLowerCase();
  line(`  --chart-${n}-light: ${c.light};`);
  line(`  --chart-${n}-dark: ${c.dark};`);
}
line();
for (const [n] of t.space) line(`  --space-${n}: ${px(n)};`);
for (const [n, v] of t.radius) line(`  --radius-${n}: ${px(v)};`);
for (const [n, v] of t.size) line(`  --size-${n}: ${px(v)};`);
for (const [n, v] of t.stroke) line(`  --stroke-${n}: ${px(v)};`);
for (const [n, v] of t.opacity) line(`  --opacity-${n}: ${v / 100};`);
line();
line(`  --font-sans: "${t.fonts.sans} Variable", "${t.fonts.sans}", ui-sans-serif, system-ui, sans-serif;`);
line(`  --font-mono: "${t.fonts.mono}", ui-monospace, monospace;`);
for (const [n, [w]] of Object.entries(t.weights)) line(`  --font-weight-${n}: ${w};`);
const seen = new Set();
for (const [, , , size, lh, , , key] of t.type) {
  if (seen.has(key)) continue;
  seen.add(key);
  line(`  --font-size-${key}: ${px(size)};`);
  line(`  --line-height-${key}: ${px(lh)};`);
}
line("}");
line();

line("/* ---------- Theme jobs (Figma collections: Theme Light / Theme Dark) ---------- */");
line(":root {");
for (const j of t.theme) line(`  --${j.name}: ${ref(j.light)}; /* ${j.purpose} */`);
line("}");
line(".dark {");
for (const j of t.theme) line(`  --${j.name}: ${ref(j.dark)};`);
line("}");
line();

line("/* ---------- Shadows (Figma effect styles) ---------- */");
line(":root, .dark {");
for (const [name, layers] of t.shadows) {
  const v = layers.map(([x, y, b, s, c]) => `${px(x)} ${px(y)} ${px(b)} ${px(s)} var(--${c})`).join(", ");
  line(`  --${name}: ${v};`);
}
line("}");
line();

// ---------- Deprecated names: the old name points at the new one ----------
const major = (v) => Number(String(v).split(".")[0]);
const jobNames = new Set(t.theme.map((j) => j.name));
if (deprecated.length) {
  line("/* ---------- Deprecated names (tokens/deprecated.json). Still work, but switch to the new name. ---------- */");
  line(":root {");
  for (const d of deprecated) {
    if (jobNames.has(d.old)) throw new Error(`deprecated.json: "${d.old}" is still a real token. Remove it from deprecated.json or rename it in Figma first.`);
    if (major(version) >= major(d.removeIn)) throw new Error(`deprecated.json: "${d.old}" was due for removal in ${d.removeIn}. Delete it now (this is version ${version}).`);
    line(`  --${d.old}: var(--${d.new}); /* DEPRECATED since ${d.since}: use ${d.new}. Removed in ${d.removeIn}. */`);
  }
  line("}");
  line();
}

line("/* ---------- Tailwind bridge: lets classes like bg-primary, p-16, rounded-md use the tokens ---------- */");
line("@theme inline {");
line("  --spacing: 1px; /* so p-16 means 16px, matching the space-16 token */");
for (const j of t.theme) line(`  --color-${j.name}: var(--${j.name});`);
for (const d of deprecated) if (jobNames.has(d.new)) line(`  --color-${d.old}: var(--${d.new}); /* deprecated */`);
for (const [n] of t.space) line(`  --spacing-${n}: var(--space-${n});`);
for (const [n] of t.size) line(`  --spacing-${n}: var(--size-${n});`);
// radius-*, shadow-*, font-sans and font-mono already share Tailwind's names,
// so the token values above replace Tailwind's defaults with no extra mapping.
line("}");
line();

line("/* ---------- Text styles (Figma text styles) ---------- */");
const typeClasses = t.type.map(([name]) => "type-" + name.toLowerCase().replace(/\s+/g, "-").replace("heading-", "h"));
line(`@source inline("${typeClasses.join(" ")}"); /* always include every text style */`);
for (const [name, font, weight, , , ls, upper, key] of t.type) {
  const cls = "type-" + name.toLowerCase().replace(/\s+/g, "-").replace("heading-", "h");
  line(`@utility ${cls} {`);
  line(`  font-family: var(--font-${font});`);
  line(`  font-weight: var(--font-weight-${weight});`);
  line(`  font-size: var(--font-size-${key});`);
  line(`  line-height: var(--line-height-${key});`);
  line(`  letter-spacing: ${ls / 100}em;`);
  if (upper) line("  text-transform: uppercase;");
  line("}");
}

writeFileSync(new URL("../src/styles/tokens.css", import.meta.url), out.join("\n") + "\n");
console.log(`tokens.css written: ${t.theme.length} colour jobs, ${t.type.length} text styles${deprecated.length ? `, ${deprecated.length} deprecated names` : ""}.`);
for (const d of deprecated) console.warn(`  ! "${d.old}" is deprecated since ${d.since}: use "${d.new}". It will be removed in ${d.removeIn}.`);
