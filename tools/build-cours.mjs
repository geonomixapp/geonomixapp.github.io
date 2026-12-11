// Cours de Bourse sur 5 ans pour « L'analyse Geonomix » des actus Finance (courbes 1 mois, 6 mois, 1 an, 5 ans).
// Demande de l'auteur (10 déc. 2026) : « des courbes sur l'évolution de l'action, de l'obligation, sur 1 an, 5 mois, 5 ans… comme les pros ».
// Source : Yahoo Finance (API « chart »). Lancé par la GitHub Action .github/workflows/cours.yml
// (le réseau de la session de travail ne joint pas Yahoo).
// Symboles : ceux de `analyse.graph` (sym, bench, rate) des actus de data/news.js + les repères fixes ci-dessous.
// Sortie : data/cours.js → window.GEOCO.cours = { updated, data: { SYM: { n, c, u, t: [jours depuis le 1er janv. 2000, en écarts], v: [cours] } } }
//   un point par jour de Bourse sur les 400 derniers jours, un par semaine avant.
import fs from "fs";
import path from "path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const FIXED = {
  "^GSPC": "S&P 500", "^NDX": "Nasdaq 100", "^STOXX": "Stoxx Europe 600", "^STOXX50E": "Euro Stoxx 50", "^FCHI": "CAC 40",
  "^GDAXI": "DAX", "^N225": "Nikkei 225", "^KS11": "Kospi", "^TNX": "Taux américain à 10 ans", "^IRX": "Taux américain à 3 mois",
  "^SOX": "Semi-conducteurs (Philadelphie)", "BZ=F": "Pétrole Brent", "GC=F": "Or", "EURUSD=X": "Euro en dollars"
};

const src = fs.readFileSync(path.join(ROOT, "data/news.js"), "utf8");
const start = src.indexOf("[", src.indexOf("window.GEOCO.news"));
const news = JSON.parse(src.slice(start, src.lastIndexOf("]") + 1));
const syms = new Map(Object.entries(FIXED));
for (const n of news) {
  const g = n.analyse && n.analyse.graph;
  for (const x of [].concat(g || [])) {
    if (x.sym && !syms.has(x.sym)) syms.set(x.sym, x.name || x.sym);
    for (const k of ["bench", "rate"]) if (x[k] && !syms.has(x[k])) syms.set(x[k], x[k]);
  }
}

let old = {};
try {
  const o = fs.readFileSync(path.join(ROOT, "data/cours.js"), "utf8");
  old = JSON.parse(o.slice(o.indexOf("{", o.indexOf("cours =")), o.lastIndexOf("}") + 1)).data || {};
} catch (e) {}

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
async function chart(sym) {
  for (let k = 0; k < 4; k++) {
    for (const host of ["query1", "query2"]) {
      try {
        const r = await fetch(`https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=5y&interval=1d&includePrePost=false&events=div%2Csplit`, { headers: { "User-Agent": UA, Accept: "application/json" } });
        if (r.ok) { const j = await r.json(); const res = j.chart && j.chart.result && j.chart.result[0]; if (res) return res; }
        else console.log(sym, host, r.status);
      } catch (e) { console.log(sym, host, e.message); }
    }
    await new Promise((res) => setTimeout(res, 1500 * 2 ** k));
  }
  return null;
}

const DAY = 86400, D0 = Date.UTC(2000, 0, 1) / 1000;
const round = (v) => { const a = Math.abs(v); const d = a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 3 : 5; return +v.toFixed(d); };
const data = {};
for (const [sym, label] of syms) {
  const res = await chart(sym);
  if (!res) { if (old[sym]) { data[sym] = old[sym]; console.log(sym, ": échec, ancienne série gardée"); } else console.log(sym, ": échec"); continue; }
  const ts = res.timestamp || [], cl = ((res.indicators || {}).quote || [{}])[0].close || [];
  const pts = [];
  for (let i = 0; i < ts.length; i++) if (cl[i] != null && isFinite(cl[i])) pts.push([Math.floor((ts[i] - D0) / DAY), cl[i]]);
  if (pts.length < 20) { if (old[sym]) data[sym] = old[sym]; console.log(sym, ": trop peu de points", pts.length); continue; }
  const last = pts[pts.length - 1][0], cut = last - 400, keep = [];
  let wk = null;
  for (const p of pts) {
    if (p[0] >= cut) { keep.push(p); continue; }
    const w = Math.floor((p[0] + 5) / 7); // une valeur par semaine (la dernière de la semaine)
    if (w === wk) keep[keep.length - 1] = p; else { keep.push(p); wk = w; }
  }
  const t = keep.map((p, i) => (i ? p[0] - keep[i - 1][0] : p[0]));
  const m = res.meta || {};
  data[sym] = { n: FIXED[sym] || m.longName || m.shortName || label, c: m.currency || "", u: new Date(last * DAY * 1000 + D0 * 1000).toISOString().slice(0, 10), t, v: keep.map((p) => round(p[1])) };
  console.log(sym, keep.length, "points jusqu'au", data[sym].u);
  await new Promise((r) => setTimeout(r, 400));
}

const out = { updated: new Date().toISOString().slice(0, 10), source: { short: "Yahoo Finance", name: "Yahoo Finance, cours de clôture quotidiens (historique sur 5 ans)", url: "https://finance.yahoo.com/" }, data };
fs.writeFileSync(path.join(ROOT, "data/cours.js"),
  "// Cours de Bourse (Yahoo Finance), fabriqués par tools/build-cours.mjs (GitHub Action « Cours de Bourse »). Ne pas modifier à la main.\n" +
  "window.GEOCO = window.GEOCO || {};\nwindow.GEOCO.cours = " + JSON.stringify(out) + ";\n");
console.log("data/cours.js :", Object.keys(data).length, "séries");
if (!Object.keys(data).length) process.exit(1);
