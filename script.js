/* =====================================================================
   ЛОГИКА КНИГИ
   Тексты рецептов и интерфейса лежат в файле recipes.js (UI и RECIPES).
   Здесь: сборка страниц, переворот, языки, закладка, масштаб книги.
   ===================================================================== */

/* ---------- безопасная работа с localStorage ---------- */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

/* ---------- язык ---------- */
const LANGS = ["ru", "en", "pl"];
function detectLang() {
  const saved = store.get("rb_lang");
  if (LANGS.includes(saved)) return saved;
  const n = (navigator.language || "ru").slice(0, 2).toLowerCase();
  return LANGS.includes(n) ? n : "ru";
}
let lang = detectLang();
const T = () => UI[lang];
const R = r => r.l[lang];

/* ---------- сборка страниц ---------- */
const sk = id => `<svg viewBox="0 0 100 100"><use href="#d-${id}"/></svg>`;
const wrap = (inner, folio) => `<div class="inner">${inner}</div><div class="folio">${folio}</div>`;

function coverPage(rec, n, ri) {
  const r = R(rec), t = T();
  return wrap(`
    <div class="runhead">${t.runhead} ${ri + 1}</div>
    <h2 class="title">${r.name}</h2>
    <div class="subtitle">${r.sub}</div>
    <div class="orn">❦</div>
    <dl class="meta">
      <dt>${t.region}</dt><dd>${r.region}</dd>
      <dt>${t.era}</dt><dd>${r.era}</dd>
      <dt>${t.type}</dt><dd>${r.type}</dd>
      <dt>${t.serves}</dt><dd>${rec.serves}</dd>
      <dt>${t.time}</dt><dd>${r.time}</dd>
    </dl>
    <div class="photo">
      <div class="ph">${sk(rec.sketch)}</div>
      <div class="pimg"><img src="${rec.img}" alt="${r.name}" onerror="this.remove()"></div>
      <div class="stamp">${t.stamp}</div>
    </div>
    <h3 class="section">${t.history}</h3>
    <p class="bg dropcap">${r.background}</p>
  `, n);
}

function ingredientsPage(rec, n) {
  const r = R(rec), t = T();
  const groups = r.ingredients.map(g => {
    const items = g.items.map(([name, amount]) => `
      <li><span class="nm">${name}</span><span class="lead"></span><span class="am">${amount}</span></li>`).join("");
    return (g.group ? `<h4 class="grp">${g.group}</h4>` : "") + `<ul class="ing">${items}</ul>`;
  }).join("");
  const measures = rec.units.map(u => t.measures[u]);
  const slip = measures.length
    ? `<div class="measures"><span class="slip">${measures.join(" &nbsp;·&nbsp; ")}</span></div>` : "";
  /* Длинные списки (много строк) печатаем компактнее, чтобы страница не переполнялась */
  const count = r.ingredients.reduce((a, g) => a + g.items.length, 0);
  const dense = count > 18 ? " dense2" : count > 12 ? " dense" : "";
  return wrap(`
    <div class="ingpage${dense}">
    <h3 class="section">${t.ingredients}</h3>
    ${groups}
    ${slip}
    <div class="equip"><b>${t.need}</b> ${r.equip}</div>
    </div>
  `, n);
}

function stepsPage(rec, page, startNo, n) {
  const r = R(rec);
  const items = page.steps.map(([h, tx], i) => `
    <li><div class="num">${startNo + i}</div><div><h5>${h}</h5><p>${tx}</p></div></li>`).join("");
  return wrap(`
    <div class="runhead">${r.name}</div>
    <h3 class="section">${page.title}</h3>
    <ol class="steps">${items}</ol>
  `, n);
}

function tipsPage(rec, n) {
  const r = R(rec), t = T();
  return wrap(`
    <div class="runhead">${r.name}</div>
    <h3 class="section">${t.tips}</h3>
    <ul class="tips">${r.tips.map(x => `<li>${x}</li>`).join("")}</ul>
    <div class="source"><b>${t.source}</b> ${r.source}</div>
  `, n);
}

function endPage(rec, n) {
  const r = R(rec);
  return wrap(`<div class="end">${sk(rec.sketch)}<h3>${r.toast}</h3><p>✦ ✦ ✦</p></div>`, n);
}

function buildPages(rec, ri) {
  let n = 1;
  const r = R(rec);
  const pages = [coverPage(rec, n++, ri), ingredientsPage(rec, n++)];
  let stepNo = 1;
  r.stepPages.forEach(p => { pages.push(stepsPage(rec, p, stepNo, n++)); stepNo += p.steps.length; });
  pages.push(tipsPage(rec, n++));
  if (pages.length % 2) pages.push(endPage(rec, n++));
  return pages;
}

let spreads = [];
let firstSpread = [];
function buildSpreads() {
  spreads = []; firstSpread = [];
  RECIPES.forEach((rec, ri) => {
    firstSpread[ri] = spreads.length;
    const pages = buildPages(rec, ri);
    for (let k = 0; k < pages.length; k += 2) {
      spreads.push({ ri, left: pages[k], right: pages[k + 1], idx: k / 2, total: pages.length / 2 });
    }
  });
}

/* ---------- элементы ---------- */
const $ = id => document.getElementById(id);
const pageL = $("pageL"), pageR = $("pageR");
const leaf = $("leaf"), leafFront = $("leafFront"), leafBack = $("leafBack");
const thumbsBox = $("thumbs");
const prevBtn = $("prev"), nextBtn = $("next");
const label = $("folioLabel");
const book = $("book"), bookwrap = $("bookwrap");
const bmRibbon = $("bmRibbon"), bmBtn = $("bmBtn");

let cur = 0;
let busy = false;
const FLIP_MS = 950;          // должно совпадать с .95s в CSS
const BOOK_W = 1100, BOOK_H = 760;   // фиксированный размер книги в пикселях
const isMobile = () => window.matchMedia("(max-width: 900px)").matches;

/* ---------- закладка ---------- */
let bookmark = (() => {
  const v = parseInt(store.get("rb_bookmark"), 10);
  return Number.isInteger(v) ? v : null;
})();

function renderBookmark() {
  const t = T();
  if (bookmark !== null && (bookmark < 0 || bookmark >= spreads.length)) bookmark = null;
  const has = bookmark !== null;
  const here = has && bookmark === cur;
  bmRibbon.hidden = !has;
  bmRibbon.classList.toggle("here", here);
  bmRibbon.title = here ? t.bmHere : t.bmGo;
  bmRibbon.setAttribute("aria-label", bmRibbon.title);
  bmBtn.textContent = here ? t.bmRemove : t.bmSet;
}

bmBtn.addEventListener("click", () => {
  if (bookmark === cur) { bookmark = null; store.del("rb_bookmark"); }
  else { bookmark = cur; store.set("rb_bookmark", String(cur)); }
  renderBookmark();
});
bmRibbon.addEventListener("click", () => { if (bookmark !== null && bookmark !== cur) go(bookmark); });

/* ---------- показ страниц ---------- */
function showStatic(i) {
  pageL.innerHTML = spreads[i].left;
  pageR.innerHTML = spreads[i].right;
}

function updateUI() {
  const s = spreads[cur], t = T();
  document.querySelectorAll(".thumb").forEach((el, idx) => el.classList.toggle("active", idx === s.ri));
  label.textContent = t.folio(s.ri + 1, RECIPES.length, s.idx + 1, s.total);
  prevBtn.disabled = cur === 0;
  nextBtn.disabled = cur === spreads.length - 1;
  renderBookmark();
}

function go(i) {
  if (busy || i === cur || i < 0 || i >= spreads.length) return;
  const o = spreads[cur], nw = spreads[i];
  const forward = i > cur;
  busy = true;

  if (isMobile()) {
    cur = i; showStatic(i);
    [pageL, pageR].forEach(p => { p.classList.remove("fadein"); void p.offsetWidth; p.classList.add("fadein"); });
    updateUI(); busy = false;
    bookwrap.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  leaf.style.transition = "none";
  leaf.style.display = "block";

  if (forward) {
    leafFront.innerHTML = o.right;
    leafBack.innerHTML  = nw.left;
    pageR.innerHTML     = nw.right;
    leaf.style.transform = "rotateY(0deg)";
    void leaf.offsetWidth;
    leaf.style.transition = "";
    leaf.style.transform = "rotateY(-180deg)";
    setTimeout(() => { pageL.innerHTML = nw.left; finish(i); }, FLIP_MS);
  } else {
    leafFront.innerHTML = nw.right;
    leafBack.innerHTML  = o.left;
    pageL.innerHTML     = nw.left;
    leaf.style.transform = "rotateY(-180deg)";
    void leaf.offsetWidth;
    leaf.style.transition = "";
    leaf.style.transform = "rotateY(0deg)";
    setTimeout(() => { pageR.innerHTML = nw.right; finish(i); }, FLIP_MS);
  }
}

function finish(i) {
  leaf.style.display = "none";
  cur = i;
  updateUI();
  busy = false;
}

/* ---------- масштаб: книга всегда одного размера, меняется только масштаб ---------- */
function fit() {
  if (isMobile()) {
    bookwrap.style.width = bookwrap.style.height = "";
    book.style.transform = "";
    return;
  }
  const s = Math.min(1, (window.innerWidth - 24) / BOOK_W);
  bookwrap.style.width = Math.round(BOOK_W * s) + "px";
  bookwrap.style.height = Math.round(BOOK_H * s) + "px";
  book.style.transform = `scale(${s})`;
}
window.addEventListener("resize", fit);

/* ---------- язык: применяем тексты ---------- */
const FLAG_BTNS = document.querySelectorAll(".lang button");

function applyLang(newLang) {
  lang = newLang;
  store.set("rb_lang", lang);
  const t = T();
  document.documentElement.lang = t.htmlLang;
  document.title = t.pageTitle;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t[el.dataset.t]; });
  FLAG_BTNS.forEach(b => {
    const on = b.dataset.lang === lang;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });

  buildSpreads();
  buildThumbs();
  if (!busy) showStatic(cur);
  updateUI();
}

function buildThumbs() {
  thumbsBox.innerHTML = "";
  RECIPES.forEach((rec, ri) => {
    const b = document.createElement("button");
    b.className = "thumb";
    b.innerHTML = `
      <div class="timg">${sk(rec.sketch)}<img src="${rec.img}" alt="" onerror="this.remove()"></div>
      ${R(rec).name}`;
    b.addEventListener("click", () => go(firstSpread[ri]));
    thumbsBox.appendChild(b);
  });
}

FLAG_BTNS.forEach(b => b.addEventListener("click", () => {
  if (b.dataset.lang !== lang && !busy) applyLang(b.dataset.lang);
}));

prevBtn.addEventListener("click", () => go(cur - 1));
nextBtn.addEventListener("click", () => go(cur + 1));
document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") go(cur - 1);
  if (e.key === "ArrowRight") go(cur + 1);
});

/* ---------- запуск ---------- */
buildSpreads();
if (bookmark !== null && bookmark >= 0 && bookmark < spreads.length) cur = bookmark;  // открываем на закладке
applyLang(lang);
fit();
