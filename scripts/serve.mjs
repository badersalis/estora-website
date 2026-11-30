// Minimal static server for the exported site (out/), mimicking GitHub Pages:
// /path/ → /path/index.html, unknown paths → 404.html with status 404, gzip for text, optional base path.
// Usage: node scripts/serve.mjs [port]   (BASE_PATH=/estora-website to test the Pages layout)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";

const ROOT = path.resolve(import.meta.dirname, "../out");
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 4173);
const BASE = (process.env.BASE_PATH ?? "").replace(/\/$/, "");
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".ico": "image/x-icon",
};

async function file(p) {
  try {
    const s = await stat(p);
    return s.isFile() ? p : s.isDirectory() ? file(path.join(p, "index.html")) : null;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  let url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (BASE) {
    // Like a project Pages site: nothing of ours exists outside the base path.
    if (!url.startsWith(BASE)) return void res.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    url = url.slice(BASE.length) || "/";
  }
  const target = path.join(ROOT, path.normalize(url));
  if (!target.startsWith(ROOT)) return void res.writeHead(403).end();
  const found = await file(target);
  const status = found ? 200 : 404;
  const served = found ?? path.join(ROOT, "404.html");
  const type = TYPES[path.extname(served)] ?? "application/octet-stream";
  let body = await readFile(served);
  const headers = { "content-type": type, "cache-control": "max-age=600" };
  // GitHub Pages gzips text responses; do the same so Lighthouse numbers are comparable.
  if (/text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
    body = gzipSync(body);
    headers["content-encoding"] = "gzip";
  }
  res.writeHead(status, headers);
  res.end(body);
}).listen(PORT, () => console.log(`serving out/ at http://localhost:${PORT}${BASE}/`));
