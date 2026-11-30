// Post-build fix for the Next.js 16 static export: segment-prefetch payloads are written as nested
// folders (out/x/__next.a/b/__PAGE__.txt) but the client requests the flat name (out/x/__next.a.b.__PAGE__.txt).
// A static host such as GitHub Pages can't rewrite, so write a flat copy next to each nested file.
import { readdir, copyFile, stat } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve(import.meta.dirname, "../out");
let copied = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) await flatten(full, dir, entry.name);
    else await walk(full);
  }
}

async function flatten(segDir, parent, prefix) {
  for (const entry of await readdir(segDir, { withFileTypes: true })) {
    const full = path.join(segDir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await flatten(full, parent, name);
    else {
      const target = path.join(parent, name);
      try {
        await stat(target);
      } catch {
        await copyFile(full, target);
        copied++;
      }
    }
  }
}

await walk(OUT);
console.log(`flatten-segments: ${copied} prefetch payloads copied to flat names`);
