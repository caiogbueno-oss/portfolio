// Criptografa candidatura/conteudo.html e grava site/candidatura/dados.json
// Uso: node candidatura/gerar.mjs   (a chave fica em candidatura/chave.txt)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { webcrypto as c, randomBytes } from "node:crypto";
const aqui = n => new URL(n, import.meta.url);
if (!existsSync(aqui("chave.txt"))) writeFileSync(aqui("chave.txt"), randomBytes(12).toString("base64url"));
const chave = readFileSync(aqui("chave.txt"), "utf8").trim();
const sal = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12)), voltas = 310000;
const base = await c.subtle.importKey("raw", new TextEncoder().encode(chave), "PBKDF2", false, ["deriveKey"]);
const k = await c.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: sal, iterations: voltas }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const txt = await c.subtle.encrypt({ name: "AES-GCM", iv }, k, readFileSync(aqui("conteudo.html")));
const b64 = u => Buffer.from(u).toString("base64");
writeFileSync(aqui("../site/candidatura/dados.json"), JSON.stringify({ sal: b64(sal), iv: b64(iv), voltas, txt: b64(txt) }));
console.log("Página gerada.");
