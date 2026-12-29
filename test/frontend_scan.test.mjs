import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "../skills/deslop/scripts/frontend_scan.mjs");

function scan(files, target = "") {
  const dir = mkdtempSync(join(tmpdir(), "deslop-scan-"));
  try {
    for (const [path, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), text);
    }
    return spawnSync(process.execPath, [script, join(dir, target)], { encoding: "utf8" });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("finds slop with its line number", () => {
  const { stdout, status } = scan({ "a.css": "a{color:red}\nb{transition: all .3s}\n" });
  assert.equal(status, 0);
  assert.match(stdout, /#48 transition all\n.*a\.css:2\n/);
});

test("finds a clickable div in JSX, past an arrow function", () => {
  const { stdout } = scan({ "a.tsx": "<div ref={(el) => set(el)} onClick={open}>✨</div>" });
  assert.match(stdout, /#77 /);
  assert.match(stdout, /#5 /);
});

test("leaves clean code alone", () => {
  const { stdout } = scan({ "a.html": '<button type="button">Save changes</button><img src="a.png" width="9" alt="">' });
  assert.match(stdout, /^0 candidates in 1 files/);
});

test("skips node_modules", () => {
  assert.match(scan({ "node_modules/a.css": "a{transition: all 1s}" }).stdout, /^0 candidates in 0 files/);
});

test("accepts a single file", () => {
  assert.match(scan({ "a.css": "a{outline:none}", "b.css": "a{outline:none}" }, "a.css").stdout, /in 1 files/);
});

test("reports a missing path", () => {
  const { status, stderr } = scan({}, "nope");
  assert.equal(status, 1);
  assert.match(stderr, /Not found/);
});
