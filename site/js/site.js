"use strict";
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const temMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
const largo = matchMedia("(min-width: 1000px)");
const rede = navigator.connection || {};
const economia = !!rede.saveData || /2g|3g/.test(rede.effectiveType || "");

const tempo = s => { s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const icone = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const trocaIcone = (botao, n, rotulo) => { $("use", botao).setAttribute("href", "#i-" + n); botao.setAttribute("aria-label", rotulo); };
const mapa = t => { const m = [0, ...(t.cortes || []), t.duracao]; return m.slice(1).map((f, i) => `<i style="flex-grow:${(f - m[i]).toFixed(2)}"></i>`).join(""); };

/* ---------- Contato ---------- */
const zap = CONTATO.whatsapp.replace(/\D/g, "");
if (zap) {
  const a = document.createElement("a");
  a.className = "botao ouro"; a.target = "_blank"; a.rel = "noopener";
  a.href = `https://wa.me/${zap}?text=${encodeURIComponent(CONTATO.mensagem)}`;
  a.innerHTML = icone("whatsapp") + "Chamar no WhatsApp";
  const acoes = $("#contato-acoes");
  $(".ouro", acoes).classList.remove("ouro");
  acoes.prepend(a);
  $(".contato > p").textContent = "Conte o que você quer divulgar. Respondo pelo WhatsApp ou pelo Instagram.";
}

/* ---------- Galeria e filtros ---------- */
const galeria = $("#galeria"), filtros = $("#filtros");
galeria.innerHTML = TRABALHOS.map(t => `
  <article class="card" data-id="${t.id}">
    <button type="button" data-abrir="${t.id}" aria-label="Assistir: ${t.titulo}, ${tempo(t.duracao)}">
      <div class="capa">
        <img src="img/${t.id}.webp" alt="${t.alt}" width="900" height="1600" loading="lazy">
        <video data-src="videos/${t.id}-previa.mp4" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
        <span class="disco">${icone("play")}</span>
        ${t.destaque ? '<span class="selo">Destaque</span>' : ""}
      </div>
      <div class="mapa" aria-hidden="true">${mapa(t)}</div>
      <h3>${t.titulo}</h3>
      <p>${t.funcao}, ${tempo(t.duracao)}</p>
    </button>
  </article>`).join("");

const cards = $$(".card");
let filtro = "todos";
const visiveis = () => TRABALHOS.filter(t => filtro === "todos" || t.categorias.includes(filtro));
const usadas = Object.entries(CATEGORIAS).filter(([c]) => TRABALHOS.some(t => t.categorias.includes(c)));
filtros.innerHTML = [["todos", "Todos"], ...usadas].map(([c, n]) => `<button type="button" data-cat="${c}" aria-pressed="${c === "todos"}">${n}</button>`).join("");
filtros.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  filtro = b.dataset.cat;
  $$("button", filtros).forEach(x => x.setAttribute("aria-pressed", x === b));
  b.scrollIntoView({ block: "nearest", inline: "center", behavior: calmo ? "auto" : "smooth" });
  const ids = visiveis().map(t => t.id);
  cards.forEach(c => {
    c.hidden = !ids.includes(c.dataset.id);
    if (!c.hidden && !calmo) c.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" });
  });
  galeria.scrollTo({ left: 0, behavior: "instant" });
  $("#aviso").textContent = ids.length === 1 ? "1 vídeo" : ids.length + " vídeos";
  requestAnimationFrame(centraliza);
});

$$("[data-videos]").forEach(el => {
  el.innerHTML = el.dataset.videos.split(" ").map(id => {
    const t = TRABALHOS.find(x => x.id === id);
    return t ? `<button type="button" data-abrir="${id}" aria-label="Assistir: ${t.titulo}"><img src="img/${id}.webp" alt="" width="900" height="1600" loading="lazy"><span class="disco">${icone("play")}</span></button>` : "";
  }).join("");
});

/* Prévia muda: no celular toca o card central; no computador, ao passar o mouse. */
const ligaPrevia = c => {
  if (calmo || economia || dialogo.open) return;
  const v = $("video", c);
  if (!v.src) v.src = v.dataset.src;
  v.play().then(() => v.classList.add("no-ar")).catch(() => {});
};
const desligaPrevia = c => { const v = $("video", c); v.classList.remove("no-ar"); v.pause(); };
const dialogo = $("#player");
let galeriaNaTela = false;
function centraliza() {
  if (largo.matches) { cards.forEach(c => c.classList.remove("centro")); return; }
  const meio = innerWidth / 2;
  let melhor = null, dist = Infinity;
  for (const c of cards) {
    if (c.hidden) continue;
    const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - meio);
    if (d < dist) { dist = d; melhor = c; }
  }
  cards.forEach(c => {
    c.classList.toggle("centro", c === melhor);
    if (temMouse) return;
    c === melhor && galeriaNaTela ? ligaPrevia(c) : desligaPrevia(c);
  });
}
let espera;
galeria.addEventListener("scroll", () => { clearTimeout(espera); espera = setTimeout(centraliza, 90); }, { passive: true });
galeria.addEventListener("keydown", e => {
  if (e.target !== galeria || largo.matches || !/^Arrow(Left|Right)$/.test(e.key)) return;
  e.preventDefault();
  galeria.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * cards[0].offsetWidth, behavior: "smooth" });
});
if (temMouse) cards.forEach(c => {
  c.addEventListener("pointerenter", () => ligaPrevia(c));
  c.addEventListener("pointerleave", () => desligaPrevia(c));
});
new IntersectionObserver(([e]) => { galeriaNaTela = e.isIntersecting; centraliza(); }, { threshold: .35 }).observe(galeria);

/* ---------- Luz ambiente: as cores vêm do próprio vídeo ---------- */
function luz(video, tela, ativa) {
  const ctx = tela.getContext("2d");
  let ultimo = 0;
  const quadro = t => {
    if (!ativa()) return;
    if (t - ultimo > 90 && video.readyState > 1) { ultimo = t; ctx.globalAlpha = .35; ctx.drawImage(video, 0, 0, tela.width, tela.height); }
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
}

/* ---------- Abertura ---------- */
const vHero = $("#video-hero");
let heroNaTela = false;
const tocaHero = () => {
  if (heroNaTela && !dialogo.open && !calmo && !economia) {
    vHero.play().catch(() => {});
    if (largo.matches) luz(vHero, $("#luz-hero"), () => heroNaTela && !vHero.paused);
  } else vHero.pause();
};
new IntersectionObserver(([e]) => { heroNaTela = e.isIntersecting; tocaHero(); }, { threshold: .1 }).observe(vHero);

/* ---------- Player ---------- */
const palco = $("#palco"), tela = $("#tela"), video = $("#pl-video"), busca = $("#pl-busca"), plMapa = $("#pl-mapa");
const bPlay = $("#b-play"), bSom = $("#b-som"), bHd = $("#b-hd"), bTela = $("#b-tela"), erro = $("#erro");
let atual = null, qualidade = largo.matches && !economia ? 1080 : 720, origem = null, entrouPeloSite = false, arrastando = false;

const fonte = () => `videos/${atual.id}-${qualidade}.mp4`;
const toca = () => video.play().catch(e => {
  if (e.name !== "NotAllowedError") return;
  video.muted = true;            // navegador bloqueou som automático
  video.play().catch(() => estado());
});
function estado() {
  const parado = video.paused && !arrastando;
  tela.classList.toggle("parado", parado && erro.hidden);
  trocaIcone(bPlay, parado ? "play" : "pausa", parado ? "Reproduzir" : "Pausar");
  trocaIcone(bSom, video.muted ? "mudo" : "som", video.muted ? "Ativar som" : "Desativar som");
}
function posicao() {
  const d = video.duration || atual?.duracao || 1, p = video.currentTime / d;
  if (!arrastando) busca.value = p * 1000;
  plMapa.style.setProperty("--p", (arrastando ? busca.value / 10 : p * 100) + "%");
  $("#pl-tempo").textContent = `${tempo(Math.min(video.currentTime, d))} / ${tempo(d)}`;
  busca.setAttribute("aria-valuetext", `${tempo(video.currentTime)} de ${tempo(d)}`);
}
function carrega(t, inicio = 0) {
  atual = t;
  erro.hidden = true;
  tela.classList.add("carregando");
  video.poster = `img/${t.id}.webp`;
  video.src = fonte();
  if (inicio) video.currentTime = inicio;
  $("#pl-titulo").textContent = t.titulo;
  $("#pl-cliente").textContent = t.cliente === t.titulo ? t.funcao : `${t.cliente}, ${t.funcao.toLowerCase()}`;
  $("#pl-desc").textContent = t.descricao;
  $("#pl-cats").textContent = t.categorias.map(c => CATEGORIAS[c]).join(", ");
  const s = mapa(t);
  plMapa.innerHTML = `<div>${s}</div><div class="feito">${s}</div>`;
  bHd.textContent = qualidade + "p";
  bHd.setAttribute("aria-label", `Qualidade ${qualidade}p. Trocar para ${qualidade === 1080 ? 720 : 1080}p`);
  posicao(); toca();
}
const fila = () => { const v = visiveis(); return v.includes(atual) ? v : TRABALHOS; };
function pula(n) {
  const f = fila(), t = f[(f.indexOf(atual) + n + f.length) % f.length];
  if (t === atual) { video.currentTime = 0; toca(); return; }
  try { history.replaceState(null, "", "#v-" + t.id); } catch {}
  carrega(t);
}
function mostra(t) {
  if (!dialogo.open) {
    dialogo.showModal();
    document.body.classList.add("travado");
    cards.forEach(desligaPrevia);
    tocaHero();
  }
  if (atual !== t) carrega(t);
  if (!calmo) luz(video, $("#luz-player"), () => dialogo.open);
}
function esconde() {
  if (!dialogo.open) return;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  video.pause(); atual = null;
  video.removeAttribute("src"); video.load();
  dialogo.close();
  document.body.classList.remove("travado");
  origem?.focus({ preventScroll: true });
  tocaHero(); centraliza();
}
/* O endereço guarda o vídeo aberto: dá para compartilhar, e o "voltar" do celular fecha o player. */
const daUrl = () => TRABALHOS.find(t => "#v-" + t.id === location.hash);
const sincroniza = () => { const t = daUrl(); t ? mostra(t) : esconde(); };
function abre(id, botao) {
  origem = botao;
  const t = TRABALHOS.find(x => x.id === id);
  entrouPeloSite = true;
  try { history.pushState(null, "", "#v-" + id); } catch {}
  mostra(t);
}
function fecha() {
  if (entrouPeloSite && daUrl()) { entrouPeloSite = false; history.back(); return; }
  try { history.replaceState(null, "", "#trabalhos"); } catch {}
  esconde();
}
addEventListener("popstate", sincroniza);
addEventListener("hashchange", sincroniza);
document.addEventListener("click", e => { const b = e.target.closest("[data-abrir]"); if (b) abre(b.dataset.abrir, b); });

const alterna = () => { if (!erro.hidden) return; video.paused ? toca() : video.pause(); };
bPlay.addEventListener("click", alterna);
bSom.addEventListener("click", () => { video.muted = !video.muted; });
$("#b-fechar").addEventListener("click", fecha);
$("#b-ant").addEventListener("click", () => pula(-1));
$("#b-prox").addEventListener("click", () => pula(1));
$("#b-tentar").addEventListener("click", e => { e.stopPropagation(); carrega(atual, video.currentTime); });
bHd.addEventListener("click", () => { qualidade = qualidade === 1080 ? 720 : 1080; carrega(atual, video.currentTime); });
bTela.addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (palco.requestFullscreen) palco.requestFullscreen().catch(() => video.webkitEnterFullscreen?.());
  else video.webkitEnterFullscreen?.();
});
document.addEventListener("fullscreenchange", () => bTela.setAttribute("aria-label", document.fullscreenElement ? "Sair da tela cheia" : "Tela cheia"));

busca.addEventListener("input", () => {
  arrastando = true;
  if (video.duration) video.currentTime = busca.value / 1000 * video.duration;
  posicao();
});
busca.addEventListener("change", () => { arrastando = false; posicao(); estado(); });
busca.addEventListener("keydown", e => {
  if (!/^Arrow(Left|Right)$/.test(e.key)) return;
  e.preventDefault(); e.stopPropagation();
  video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + (e.key === "ArrowRight" ? 1 : -1)));
});

["play", "pause", "volumechange", "ended"].forEach(ev => video.addEventListener(ev, estado));
["timeupdate", "loadedmetadata", "seeked"].forEach(ev => video.addEventListener(ev, posicao));
["playing", "canplay"].forEach(ev => video.addEventListener(ev, () => tela.classList.remove("carregando")));
video.addEventListener("waiting", () => tela.classList.add("carregando"));
video.addEventListener("error", () => { if (!atual) return; erro.hidden = false; tela.classList.remove("carregando", "parado"); });

/* Toque pausa; arrastar para cima ou para baixo troca de vídeo. */
let y0 = null;
tela.addEventListener("pointerdown", e => { if (!e.target.closest("button")) y0 = e.clientY; });
tela.addEventListener("pointerup", e => {
  if (y0 === null) return;
  const d = e.clientY - y0; y0 = null;
  if (Math.abs(d) > 60 && e.pointerType !== "mouse") pula(d < 0 ? 1 : -1);
  else if (Math.abs(d) < 12) alterna();
});
tela.addEventListener("pointercancel", () => { y0 = null; });

dialogo.addEventListener("cancel", e => { e.preventDefault(); fecha(); });
dialogo.addEventListener("keydown", e => {
  if (e.target === busca && e.key !== "m" && e.key !== "f") return;
  const naBotao = e.target.closest("button");
  if ((e.key === " " && !naBotao) || e.key === "k") { e.preventDefault(); alterna(); }
  else if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pula(1); }
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pula(-1); }
  else if (e.key === "m") video.muted = !video.muted;
  else if (e.key === "f") bTela.click();
});

/* ---------- Navegação e trilhas: a agulha acompanha a rolagem ---------- */
const linha = $("#linha"), agulhaNav = $("i", linha), links = $$("a", linha), faixas = $$("[data-faixa]");
const trilhas = $("#trilhas"), agulha = $(".agulha"), clipes = $$(".trilha li");
let pedido = false;
function rola() {
  pedido = false;
  const ref = scrollY + innerHeight * .4, fimPagina = document.documentElement.scrollHeight - innerHeight;
  const topos = faixas.map(f => f.offsetTop);
  let i = -1;
  topos.forEach((t, k) => { if (ref >= t) i = k; });
  let x = links[0].offsetLeft;
  if (scrollY >= fimPagina - 4) i = links.length - 1;
  if (i >= 0) {
    const ini = topos[i], fim = i + 1 < topos.length ? topos[i + 1] : Math.max(ini + 1, fimPagina + innerHeight * .4);
    x = links[i].offsetLeft + links[i].offsetWidth * Math.min(1, (ref - ini) / (fim - ini));
  }
  agulhaNav.style.transform = `translateX(${x}px)`;
  links.forEach((a, k) => k === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));

  if (largo.matches) {
    const r = trilhas.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * .8 - r.top) / (innerHeight * .65)));
    const px = 135 + p * (r.width - 135);
    agulha.style.transform = `translateX(${px}px)`;
    clipes.forEach(c => c.classList.toggle("lida", c.getBoundingClientRect().left - r.left < px));
  }
}
const pede = () => { if (!pedido) { pedido = true; requestAnimationFrame(rola); } };
addEventListener("scroll", pede, { passive: true });
addEventListener("resize", () => { pede(); centraliza(); });
addEventListener("load", pede);
document.fonts?.ready.then(pede);

/* ---------- Set: o painel de LED ilumina os outros equipamentos ---------- */
const setPalco = $("#kit"), bLuz = $("#b-luz");
let luzManual = false;
const acende = v => { setPalco.classList.toggle("aceso", v); bLuz.setAttribute("aria-pressed", v); $("span", bLuz).textContent = v ? "Apagar painel" : "Acender painel"; };
bLuz.addEventListener("click", () => { luzManual = true; acende(!setPalco.classList.contains("aceso")); });
new IntersectionObserver(([e]) => { if (e.isIntersecting && !luzManual) acende(true); }, { threshold: .3 }).observe(setPalco);
new IntersectionObserver(([e]) => e.target.classList.toggle("visto", e.isIntersecting), { rootMargin: "0px 0px -15% 0px" }).observe($(".arroba"));

rola();
if (daUrl()) sincroniza();
}
