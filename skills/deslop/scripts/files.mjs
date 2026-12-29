import { readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const SKIP = new Set(["node_modules", "vendor", "dist", "build", ".git", ".next", ".nuxt",
  "bin", "obj", "target", "__pycache__", "generated", "coverage"]);

export function listFiles(path, extensions) {
  if (statSync(path).isFile()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const child = join(path, entry.name);
    if (entry.isDirectory()) return SKIP.has(entry.name) ? [] : listFiles(child, extensions);
    const wanted = entry.isFile() && extensions.has(extname(entry.name)) && !entry.name.includes(".min.");
    return wanted ? [child] : [];
  });
}
