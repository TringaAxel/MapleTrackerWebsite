#!/usr/bin/env node
// Serves the built site in _site/ with directory indexes and extensionless HTML paths,
// so hosts that do not map "/" to index.html still show the home page.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL("..", import.meta.url)), "_site");
const port = Number(process.env.PORT) || 3000;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

function send(res, status, file) {
  const body = readFileSync(file);
  res.writeHead(status, {
    "Content-Type": types[extname(file)] || "application/octet-stream",
    "Content-Length": body.length,
    "Cache-Control": status === 200 ? "public, max-age=60" : "no-store"
  });
  res.end(body);
}

function resolve(pathname) {
  let relative = decodeURIComponent(pathname.split("?")[0]);
  if (relative.endsWith("/")) relative += "index.html";
  const file = normalize(join(root, relative));
  if (file !== root && !file.startsWith(root + sep)) return null;
  if (existsSync(file) && statSync(file).isFile()) return file;
  if (!extname(file)) {
    const withHtml = `${file}.html`;
    if (existsSync(withHtml) && statSync(withHtml).isFile()) return withHtml;
  }
  return null;
}

if (!existsSync(join(root, "index.html"))) {
  console.error(`Missing ${join(root, "index.html")}. Run npm run build first.`);
  process.exit(1);
}

createServer((req, res) => {
  const found = resolve(new URL(req.url || "/", "http://127.0.0.1").pathname);
  if (found) return send(res, 200, found);
  const fallback = join(root, "404.html");
  if (existsSync(fallback)) return send(res, 404, fallback);
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
}).listen(port, "0.0.0.0", () => {
  console.log(`Serving ${root} on ${port}`);
});
