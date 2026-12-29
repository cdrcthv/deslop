#!/usr/bin/env node
// Lists patterns that often look AI-made.
// Usage: node frontend_scan.mjs [path ...]
import { existsSync, readFileSync } from "node:fs";
import { listFiles } from "./files.mjs";

const UI = new Set([".html", ".htm", ".css", ".scss", ".sass", ".less", ".js", ".jsx", ".ts", ".tsx",
  ".vue", ".svelte", ".astro", ".php", ".razor", ".cshtml", ".erb", ".twig", ".hbs", ".mdx"]);

const PURPLE = "(?:#(?:6366f1|4f46e5|8b5cf6|7c3aed|a855f7|9333ea|667eea|764ba2)|purple|violet|indigo)";
const TAG = "(?:[^>]|=>)*?";
const CLASS = "(?<=[\\s\"'`:])";

// [slop-list number, label, pattern]
const RULES = [
  [1, "purple gradient", `gradient\\([^;]*${PURPLE}|\\b(?:from|via|to)-(?:indigo|violet|purple|fuchsia)-\\d+`],
  [2, "gradient text", /(?<!-webkit-)background-clip:\s*text|bg-clip-text/],
  [5, "emoji or symbol", /[\u{1F300}-\u{1FAFF}\u2600-\u27BF\u2B50]/u],
  [6, "cream or terracotta", /#(?:f4f1ea|faf9f5|f5f0e8|faf7f2|d97757|c96442)\b/],
  [8, "tinted near-black", /#(?:0b0b0b|0a0a0a|111|111111|0b0b14|0f0f0f|09090b)\b/],
  [9, "default Tailwind color", /\b(?:bg|text|border|ring)-(?:indigo|violet|purple|slate|zinc)-\d{2,3}/],
  [11, "default font", /font-family:[^;]*\b(?:Inter|Roboto)\b|family=(?:Inter|Roboto)\b|\{\s*Inter\s*\}/],
  [12, "usual 'distinctive' font", /Space[ +_]Grotesk|Playfair|Instrument[ +_]Serif|Fraunces/],
  [14, "all-caps label", `text-transform:\\s*uppercase|${CLASS}uppercase(?=[\\s"'\`])`],
  [15, "monospace", `${CLASS}font-mono\\b`],
  [16, "very tight tracking", /letter-spacing:\s*-0?\.0[4-9]|tracking-tighter/],
  [18, "tiny text", `font-size:\\s*(?:[89]|1[0-2])px|text-\\[(?:[89]|1[0-2])px\\]|${CLASS}text-xs\\b`],
  [28, "full-screen section", /min-height:\s*(?:100|9\d)[ds]?vh|min-h-screen/],
  [33, "glass blur", /(?<!-webkit-)backdrop-filter|backdrop-blur/],
  [34, "colored left border", `border-left:\\s*[2-8]px|${CLASS}border-l-[2-8]\\b`],
  [36, "blurred blob", /(?<!backdrop-)filter:\s*blur\((?:[4-9]\d|\d{3})px|(?<!backdrop-)\bblur-[23]xl/],
  [37, "dot or grid background", /(?:radial|linear)-gradient\([^;]*\b1px/],
  [39, "pulsing element", /animate-(?:ping|pulse)|@keyframes\s+pulse/],
  [40, "numbered marker", />\s*0[1-9]\s*</],
  [43, "sparkle, rocket or bolt icon", /<(?:Sparkles?|Rocket|Zap)\b/],
  [46, "scroll reveal", /whileInView|data-aos|IntersectionObserver|fade-?in-?up|animate-fade/],
  [47, "hover lift or scale", /hover:(?:-translate-y|scale)-|:hover[^{}]*\{[^}]*transform:/],
  [48, "transition all", /transition-all|transition:\s*all/],
  [49, "endless animation", /animation:[^;}]*infinite|animate-(?:bounce|marquee)|<marquee/],
  [50, "count-up or typewriter", /CountUp|typewriter|typed\.js/],
  [52, "'not just X'", /(?:isn['’]t|not) just\b/],
  [53, "buzzword", /\b(?:seamless(?:ly)?|effortless(?:ly)?|elevate|unlock|supercharge|game.chang\w+|cutting.edge|next.level|revolutioni[sz]\w+|empower\w*|blazing|reimagined|hassle.free)\b/],
  [54, "vague button", />\s*(?:get started|learn more|submit|click here)\b/],
  [56, "trailing arrow", /→|&rarr;|<ArrowRight\b/],
  [57, "middle dot", /·|&middot;/],
  [58, "em dash", /—|&mdash;/],
  [61, "suspicious stat", /\b\d+[km]\+|\b99(?:\.9+)?%|\b24\/7\b/],
  [62, "testimonial", /testimonial|Sarah Chen|Marcus Johnson|Emily Rodriguez/],
  [63, "trusted by", /trusted by|loved by/],
  [64, "dead link", /href=(?:"#"|'#'|\{["']#["']\})|javascript:void/],
  [73, "empty handler", /onclick=\{?\s*\(\)\s*=>\s*\{\s*\}/],
  [74, "vague error", /something went wrong|an error occurred|\boops\b/],
  [76, "focus outline removed", `outline:\\s*(?:none|0)\\b|${CLASS}outline-none\\b`],
  [77, "clickable div or span", `<(?:div|span)\\b${TAG}\\s(?:onclick|@click|v-on:click|on:click)`],
  [78, "input to check for a label", `<(?:input|textarea)\\b(?!${TAG}aria-label)${TAG}placeholder`],
  [82, "arbitrary value", /-\[\d+(?:\.\d+)?px\]/],
  [83, "forced priority", /!important|z-index:\s*\d{4,}|z-\[\d{4,}\]/],
  [93, "mock data", /\b(?:mock|dummy)\w*|lorem ipsum/],
  [95, "image without size", `<img\\b(?!${TAG}\\bwidth)${TAG}/?>`],
].map(([id, label, pattern]) => ({ id, label, pattern: new RegExp(pattern, (pattern.flags ?? "") + "gi") }));

const paths = process.argv.slice(2);
if (paths.length === 0) paths.push(".");
const missing = paths.filter((path) => !existsSync(path));
if (missing.length) {
  console.error(`Not found: ${missing.join(", ")}`);
  process.exit(1);
}

const files = [...new Set(paths.flatMap((path) => listFiles(path, UI)))]
  .map((path) => ({ path, text: readFileSync(path, "utf8") }));
const found = RULES.map((rule) => ({ ...rule, places: findPlaces(rule.pattern) })).filter((r) => r.places.length);
const total = found.flatMap((r) => r.places).reduce((sum, place) => sum + place.lines.length, 0);

console.log(`${total} candidates in ${files.length} files. Judge each one: good code matches too.`);
for (const { id, label, places } of found) {
  console.log(`\n#${id} ${label}`);
  for (const { path, lines, example } of places) console.log(`  ${path}:${lines.join(",")}\n    ${example}`);
}
printTotals();

function findPlaces(pattern) {
  return files.flatMap(({ path, text }) => {
    const matches = [...text.matchAll(pattern)];
    if (matches.length === 0) return [];
    const lines = [...new Set(matches.map((m) => text.slice(0, m.index).split("\n").length))];
    return [{ path, lines, example: excerpt(text, matches[0].index) }];
  });
}

function excerpt(text, index) {
  const start = Math.max(text.lastIndexOf("\n", index) + 1, index - 30);
  return text.slice(start, start + 90).split("\n")[0].trim();
}

function printTotals() {
  const all = files.map((f) => f.text).join("\n");
  const count = (pattern) => new Set(all.match(pattern)).size;
  console.log(`\nTotals: ${count(/#[0-9a-f]{3,8}\b/gi)} colors, ${count(/font-size:[^;}]+/g)} font sizes, ` +
    `${count(/border-radius:[^;}]+|\brounded(?:-\w+)?\b/g)} radii (#19, #31, #81)`);
  if (/@keyframes|animate-|transition/.test(all) && !/reduced-motion|motion-reduce/.test(all)) {
    console.log("#80 motion without prefers-reduced-motion");
  }
}
