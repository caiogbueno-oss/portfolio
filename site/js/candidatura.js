"use strict";
{
const $ = s => document.querySelector(s);
const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));
async function abre(chave) {
  const d = await (await fetch("dados.json", { cache: "no-store" })).json();
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(chave), "PBKDF2", false, ["deriveKey"]);
  const k = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(d.sal), iterations: d.voltas }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(d.iv) }, k, bytes(d.txt)));
}
const tempo = s => { s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const cine = $("#cine"), v = $("#cine-v");
function monta(html) {
  $("#conteudo").innerHTML = html;
  document.title = "Candidatura | Caio Giovanini";
  $("#c-galeria").innerHTML = TRABALHOS.map(t => `<button type="button" data-id="${t.id}" aria-label="Assistir: ${t.titulo}, ${tempo(t.duracao)}"><span class="capa"><img src="../img/${t.id}.webp" alt="${t.alt}" width="900" height="1600" loading="lazy"><span class="disco"><svg viewBox="0 0 32 32" class="ic" aria-hidden="true"><path d="M11 7v18l15-9z" fill="currentColor"/></svg></span></span><b>${t.titulo}</b><span>${t.funcao}, ${tempo(t.duracao)}</span></button>`).join("");
  $("#c-galeria").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const t = TRABALHOS.find(x => x.id === b.dataset.id);
    v.poster = `../img/${t.id}.webp`;
    v.src = `../videos/${t.id}-${innerWidth >= 1000 ? 1080 : 720}.mp4`;
    $("#cine-t").textContent = t.titulo;
    cine.showModal();
    v.play().catch(() => {});
  });
  $("#conteudo").addEventListener("click", e => {
    const l = e.target.closest('a[href^="#"]'); if (!l) return;
    e.preventDefault();
    document.getElementById(l.hash.slice(1))?.scrollIntoView();
  });
  const zap = CONTATO.whatsapp.replace(/\D/g, "");
  if (zap) {
    const a = document.createElement("a");
    a.className = "botao ouro"; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Chamar no WhatsApp";
    a.href = "https://wa.me/" + zap;
    $("#c-acoes .ouro").classList.remove("ouro");
    $("#c-acoes").prepend(a);
  }
}
cine.addEventListener("close", () => { v.pause(); v.removeAttribute("src"); v.load(); });
cine.addEventListener("click", e => { if (e.target === cine) cine.close(); });
$("#cine-x").addEventListener("click", () => cine.close());

async function tenta(chave) {
  const erro = $("#porta-erro");
  erro.textContent = "";
  if (!window.crypto?.subtle) { erro.textContent = "Abra esta página por um endereço https."; return; }
  $("#porta").classList.add("abrindo");
  try { const html = await abre(chave.trim()); if (aberta) return; aberta = true; monta(html); scrollTo(0, 0); }
  catch (e) {
    $("#porta").classList.remove("abrindo");
    erro.textContent = e instanceof TypeError ? "Não foi possível carregar a página. Verifique a conexão e tente de novo." : "Chave incorreta. Confira e tente de novo.";
  }
}
$("#porta").addEventListener("submit", e => { e.preventDefault(); tenta($("#chave").value); });
/* Link direto: a parte após o # não é enviada ao servidor. Fica no endereço para que atualizar ou copiar o link continue funcionando. */
let aberta = false;
function peloLink() {
  if (aberta || !location.hash.startsWith("#k=")) return;
  tenta(decodeURIComponent(location.hash.slice(3)));
}
addEventListener("hashchange", peloLink);
peloLink();
}
