// Abre o site no computador: node servidor-local.mjs  →  http://localhost:4173
import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("./site", import.meta.url));
const tipos = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mp4": "video/mp4", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

createServer((req, res) => {
  try {
    const rota = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const arq = normalize(join(raiz, rota.endsWith("/") ? rota + "index.html" : rota));
    if (!arq.startsWith(raiz + sep)) throw 0;
    const { size } = statSync(arq);
    const cab = { "Content-Type": tipos[extname(arq)] ?? "application/octet-stream", "Accept-Ranges": "bytes", "Cache-Control": "no-cache" };
    const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
    if (r) {
      const ini = r[1] ? +r[1] : size - +r[2];
      const fim = r[1] && r[2] ? Math.min(+r[2], size - 1) : size - 1;
      res.writeHead(206, { ...cab, "Content-Range": `bytes ${ini}-${fim}/${size}`, "Content-Length": fim - ini + 1 });
      createReadStream(arq, { start: ini, end: fim }).pipe(res);
    } else {
      res.writeHead(200, { ...cab, "Content-Length": size });
      createReadStream(arq).pipe(res);
    }
  } catch { res.writeHead(404).end("Não encontrado"); }
}).listen(4173, "127.0.0.1", () => console.log("Portfólio em http://localhost:4173"));
