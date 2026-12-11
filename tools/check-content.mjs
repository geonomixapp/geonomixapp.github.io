// Vérifie la cohérence du contenu avant chaque publication.
// Usage : node tools/check-content.mjs   (code de sortie 1 s'il y a une erreur)
import fs from "fs";

// Sources fiables : une seule suffit (agences, grands médias, institutions officielles).
const TRUSTED = /reuters|afp|agence france|associated press|\bap\b|apnews|bloomberg|euronews|bbc|le monde|lemonde|financial times|\bft\b|wall street journal|wsj|new york times|nytimes|washington post|the economist|les echos|le figaro|liberation|france ?info|franceinfo|radio france|france 24|rfi|cnbc|cnn|al jazeera|dw|deutsche welle|el pa[ií]s|nikkei|the guardian|guardian|politico|nhk|xinhua|kyodo|yonhap|insee|eurostat|banque centrale|central bank|bce|ecb|federal reserve|\bfed\b|fmi|imf|banque mondiale|world bank|ocde|oecd|onu|\bun\b|united nations|commission européenne|european commission|gouv|\.gov|ministère|ministry|élysée|maison-blanche|white house|opep|opec|aie|\biea\b|bri|\bbis\b|boursorama|zonebourse|marketscreener|abc ?bourse|abcbourse|investir|bnn|globe and mail|theglobeandmail|handelsblatt|sec\.gov/i;
const trusted = (src) => TRUSTED.test(`${src.short || ""} ${src.name || ""} ${src.url || ""}`);
import vm from "vm";

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ["data/content.js", "data/news.js", "data/culture.js", "data/etudes.js", "data/indicators.js", "data/conflits.js", "data/focus.js", "data/agenda.js", "data/resultats.js"]) {
  vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f });
}
const { dossiers, glossary, news, culture, indicators } = ctx.window.GEOCO;
const focus = ctx.window.GEOCO.focus || [];

const errors = [];
const warn = [];
const err = (where, msg) => errors.push(`${where} : ${msg}`);

const dossierIds = new Set(dossiers.map((d) => d.id));
const cultureIds = new Set(culture.map((c) => c.id));
const glossaryIds = new Set(glossary.map((g) => g.id));
const REGIONS = new Set(["Europe", "Amériques", "Moyen-Orient", "Afrique", "Asie"]);
const THEMES = new Set(["eco", "geo", "fin", "mix"]);

// Les [n] du texte doivent pointer vers une source existante.
function checkCites(where, text, sources) {
  for (const m of String(text).matchAll(/\[(\d+)\]/g)) {
    if (!sources || !sources[Number(m[1]) - 1]) err(where, `citation ${m[0]} sans source correspondante`);
  }
}
function checkSources(where, sources) {
  if (!Array.isArray(sources) || !sources.length) return err(where, "aucune source");
  sources.forEach((s, i) => {
    if (!s.name || !s.url) err(where, `source ${i + 1} incomplète (name et url obligatoires)`);
    else if (!/^https:\/\//.test(s.url)) err(where, `source ${i + 1} : l'URL doit commencer par https://`);
  });
}

// ---- Actus
const newsIds = new Set();
let prevDate = "9999-99-99";
news.forEach((n, i) => {
  const w = `news[${i}] ${n.id || "?"}`;
  if (!n.id) err(w, "id manquant");
  if (n.id && !/^[a-z0-9-]+$/.test(n.id)) err(w, "id : seulement minuscules sans accent, chiffres et tirets");
  if (newsIds.has(n.id)) err(w, "id en double");
  newsIds.add(n.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(n.date || "")) err(w, "date au format AAAA-MM-JJ obligatoire");
  if (n.date > prevDate) err(w, "les actus doivent être triées de la plus récente à la plus ancienne");
  prevDate = n.date;
  if (!THEMES.has(n.theme)) err(w, `theme invalide « ${n.theme} »`);
  if (n.region && !REGIONS.has(n.region)) err(w, `region invalide « ${n.region} »`);
  if (!n.region) warn.push(`${w} : pas de region (filtre Actu)`);
  for (const k of ["title", "summary", "forMe"]) if (!n[k]) err(w, `${k} manquant`);
  if (!Array.isArray(n.points) || n.points.length < 2) err(w, "au moins 2 points");
  if (!Array.isArray(n.why) || !n.why.length) err(w, "why manquant");
  if (!Array.isArray(n.figures) || !n.figures.length) err(w, "au moins 1 chiffre");
  checkSources(w, n.sources);
  // Une seule source suffit si elle est fiable (choix de l'auteur, 3 nov. 2026 : agence, grand média, institution) ; sinon 2e source ou `verify`.
  if (Array.isArray(n.sources) && n.sources.length < 2 && !n.verify && !n.sources.some(trusted)) warn.push(`${w} : une seule source, ajouter une 2e source ou un champ verify (« Source à vérifier »)`);
  if (n.verify != null && (typeof n.verify !== "string" || !n.verify.trim())) err(w, "verify doit être une phrase (la raison)");
  [...(n.points || []), ...(n.why || []), n.summary, n.forMe].forEach((t) => checkCites(w, t, n.sources));
  // « Pour aller plus loin » : toutes les phrases sont sourcées comme le reste de l'actu.
  if (n.deep) {
    const d = n.deep, texts = [...((d.context && d.context.paragraphs) || []), ...((d.sides && d.sides.items) || []).map((x) => x.says),
      ...((d.watch && d.watch.items) || []).map((x) => x.what), ...[].concat((d.explainer && d.explainer.text) || []), ...((d.numbers && d.numbers.items) || []).map((x) => x.label)];
    texts.forEach((t) => checkCites(w + " (plus loin)", t, n.sources));
    const known = new Set(["context", "sides", "watch", "explainer", "numbers"]);
    Object.keys(d).forEach((k) => { if (!known.has(k)) err(w, `bloc « ${k} » inconnu dans deep`); });
  }
  if (n.theme === "fin" && !n.past) warn.push(`${w} : actu finance sans exemples passés (champ past)`);
  const ZONES = ["Europe", "Amérique du Nord", "Amérique latine", "Asie", "Océanie", "Moyen-Orient", "Afrique"];
  (n.zones || []).forEach((z) => { if (!ZONES.includes(z)) err(w, `zone inconnue « ${z} »`); });
  if (n.impact != null && n.impact !== "monde") err(w, `impact : seulement "monde"`);
  if (n.level != null && n.level !== 2) err(w, "level : seulement 2 (brève)");
  if (n.breaking != null && !/^([01]\d|2[0-3]):[0-5]\d$/.test(String(n.breaking))) err(w, "breaking : l'heure de Paris au format HH:MM");
  if (n.image && n.image.src && !n.image.credit) err(w, "image : le crédit (auteur, licence, via Wikimedia Commons) est obligatoire");
  if (n.image && n.image.src && !/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(n.image.src) && !/^assets\//.test(n.image.src)) err(w, "image : seulement des photos libres de Wikimedia Commons (adresse upload/thumb.wikimedia.org)");
  if (n.updated != null && !/^([01]\d|2[0-3]):[0-5]\d$/.test(String(n.updated))) err(w, "updated : l'heure de Paris de la dernière mise à jour, au format HH:MM");
  // Des actus longues et précises (demande de l'auteur, 31 oct. 2026) : 350-550 mots, 150-250 pour une brève.
  if (n.date >= "2026-10-31") {
    const words = [n.summary, ...(n.points || []), ...(n.why || []), n.forMe].join(" ").replace(/\[\d+\]/g, "").split(/\s+/).filter(Boolean).length;
    const min = n.level === 2 ? 120 : 300;
    if (words < min) warn.push(`${w} : actu trop courte (${words} mots, au moins ${min} ; voir « Des actus longues et précises »)`);
  }
  if (n.next) [].concat(n.next).forEach((x) => { if (!x.when || !x.what) err(w, "next : when et what obligatoires"); checkCites(w + " (après)", x.what, n.sources); });
  // « Ça s'est déjà passé » : chaque précédent est daté et sourcé.
  if (n.past) {
    if (!Array.isArray(n.past.items) || !n.past.items.length) err(w, "past : items manquant");
    (n.past.items || []).forEach((x) => {
      if (!x.when || !x.what) err(w, "past : chaque précédent a un when et un what");
      if (!/\[\d+\]/.test(x.what || "")) err(w, `past : le précédent « ${x.when} » doit être sourcé [n]`);
      checkCites(w + " (passé)", x.what, n.sources); if (x.lesson) checkCites(w + " (passé)", x.lesson, n.sources);
    });
  }
  // « Côté marchés » (thème Finance) : chaque ligne sur une entreprise est sourcée, une variation de cours aussi.
  if (n.analyse) {
    const a = n.analyse, src = (t) => /\[\d+\]/.test(t || "");
    if (a.cours) (a.cours.points || []).forEach((q) => { if (!q.d || typeof q.v !== "number" || !q.src) err(w, "analyse.cours : chaque point a d, v (nombre) et src"); });
    if (a.cours && a.cours.ref && !a.cours.ref.src) err(w, "analyse.cours.ref doit être sourcé (src)");
    (a.valo || []).forEach((v) => { if (!v.value || !src(v.label)) err(w, `analyse.valo « ${v.value} » doit être sourcé [n] dans label`); });
    (a.avis || []).forEach((v) => { if (!src(v.what)) err(w, `analyse.avis de ${v.who} doit être sourcé [n]`); });
    [].concat(a.graph || []).forEach((g) => { if (!g.sym || /\s/.test(g.sym)) err(w, "analyse.graph : chaque courbe a un symbole Yahoo Finance (sym, ex. VZ, 8035.T, ^TNX)"); if (g.at && !/^\d{4}-\d{2}-\d{2}$/.test(g.at)) err(w, "analyse.graph.at : date AAAA-MM-JJ"); });
    if (a.pros) (a.pros.items || []).forEach((x) => { if (!["achat", "neutre", "vente"].includes(x.stance)) err(w, `analyse.pros : stance de ${x.who} = achat, neutre ou vente`); if (!src(x.what)) err(w, `analyse.pros : l'avis de ${x.who} doit être sourcé [n]`); });
    if (a.pros && a.pros.consensus && !src(a.pros.consensus.text)) err(w, "analyse.pros.consensus.text doit être sourcé [n]");
    if (a.calc) {
      const c = a.calc;
      ["price", "base", "rate", "growth", "conv"].forEach((k) => { if (typeof c[k] !== "number") err(w, `analyse.calc.${k} doit être un nombre`); });
      if (!src(c.text)) err(w, "analyse.calc.text doit sourcer le prix et le point de départ [n]");
      if (!(c.hyp || []).length) err(w, "analyse.calc : écrire les hypothèses (hyp), présentées comme hypothèses Geonomix");
    }
  }
  if (n.theme === "fin" && !n.analyse && n.date >= "2026-12-10") warn.push(`${w} : actu finance sans analyse (champ analyse : cours, multiples, VAN / TRI)`);
  if (n.markets) {
    const m = n.markets;
    if (!Array.isArray(m.items) || !m.items.length) err(w, "markets : items manquant");
    [].concat(m.text || []).forEach((t) => checkCites(w + " (marchés)", t, n.sources));
    (m.items || []).forEach((x) => {
      if (!x.name || !x.why) err(w, "markets : chaque ligne a un name et un why");
      checkCites(w + " (marchés)", x.why, n.sources);
      if (x.move && !/\[\d+\]/.test(x.why || "")) err(w, `markets : la variation « ${x.move} » de ${x.name} doit être sourcée dans why`);
    });
  }
  (n.figures || []).forEach((f) => { if (f.src && !n.sources[f.src - 1]) err(w, `chiffre « ${f.value} » : src ${f.src} inexistante`); });
  (n.dossiers || []).forEach((d) => { if (!dossierIds.has(d)) err(w, `cours inconnu « ${d} »`); });
  (n.culture || []).forEach((c) => { if (!cultureIds.has(c)) err(w, `article inconnu « ${c} »`); });
  (n.geo || []).forEach((g) => {
    const [lng, lat] = g.coords || [];
    if (!g.name || typeof lng !== "number" || typeof lat !== "number" || Math.abs(lng) > 180 || Math.abs(lat) > 90) err(w, `lieu invalide ${JSON.stringify(g)}`);
  });
  if (!n.geo || !n.geo.length) warn.push(`${w} : pas de lieu, n'apparaîtra pas sur le globe`);
});

// ---- Cours
dossiers.forEach((d) => {
  const w = `cours ${d.id}`;
  checkSources(w, d.sources);
  [...d.tldr, ...d.sections.flatMap((s) => s.paragraphs)].forEach((t) => checkCites(w, t, d.sources));
  d.terms.forEach((t) => { if (!glossaryIds.has(t)) err(w, `mot du lexique inconnu « ${t} »`); });
  d.quiz.forEach((q, i) => { if (!(q.answer >= 0 && q.answer < q.options.length)) err(w, `quiz ${i + 1} : réponse hors des choix`); });
});

// ---- Articles
culture.forEach((c) => {
  const w = `article ${c.id}`;
  checkSources(w, c.sources);
  [...c.sections.flatMap((s) => [...s.paragraphs, s.quote].filter(Boolean)), ...(c.tldr || [])].forEach((t) => checkCites(w, t, c.sources));
  (c.keyFigures || []).forEach((f) => { if (!f.value || !f.label || (f.src && !c.sources[f.src - 1])) err(w, `chiffre clé « ${f.label} » incomplet ou source inexistante`); });
});

// ---- Étude de cas : podcast et études écrites
const etudes = ctx.window.GEOCO.etudes || { podcast: [], cas: [] };
const caseIds = new Set();
(etudes.cas || []).forEach((c) => {
  const w = `étude de cas ${c.id}`;
  if (caseIds.has(c.id)) err(w, "id en double");
  caseIds.add(c.id);
  if (!c.title || !c.hook || !/^\d{4}-\d{2}-\d{2}$/.test(c.date || "")) err(w, "title, hook et date (AAAA-MM-JJ) obligatoires");
  if (c.theme && !THEMES.has(c.theme)) err(w, `thème inconnu « ${c.theme} »`);
  checkSources(w, c.sources);
  [...(c.chain || []).map((x) => x.text), ...(c.sections || []).flatMap((s) => s.paragraphs), ...(c.takeaways || [])]
    .forEach((t) => checkCites(w, t, c.sources));
  (c.news || []).forEach((id) => { if (!newsIds.has(id)) warn.push(`${w} : lien vers une actu retirée (${id})`); });
});
(etudes.podcast || []).forEach((ep) => {
  const w = `épisode ${ep.id}`;
  if (!ep.title || !/^\d{4}-\d{2}-\d{2}$/.test(ep.date || "")) err(w, "title et date (AAAA-MM-JJ) obligatoires");
  if (ep.audio && !/^https:\/\//.test(ep.audio) && !fs.existsSync(ep.audio)) err(w, `fichier audio introuvable : ${ep.audio}`);
  if (ep.cas && !caseIds.has(ep.cas)) err(w, `étude de cas inconnue « ${ep.cas} »`);
  (ep.news || []).forEach((id) => { if (!newsIds.has(id)) warn.push(`${w} : lien vers une actu retirée (${id})`); });
});

// ---- Conflits
const C = ctx.window.GEOCO.conflits;
if (C) {
  const w = "conflits";
  checkSources(w, C.sources);
  const B = C.barometre;
  [B.intro, ...B.worse.map((x) => x.text), ...B.alerts.map((x) => x.text), C.ucdp.statement, ...C.ucdp.text,
    C.acled.intro, C.acled.note, C.sipri.statement, ...C.sipri.text, ...(C.sipri.compare || [])].forEach((t) => checkCites(w, t, C.sources));
  [...C.ucdp.figures, ...C.sipri.figures].forEach((f) => { if (f.src && !C.sources[f.src - 1]) err(w, `chiffre « ${f.value} » : src inexistante`); });
  const conf = (C.layers || []).find((l) => l.id === "conflits");
  [...B.worse, ...B.alerts].forEach((x) => { if (conf && !conf.countries[x.iso]) err(w, `${x.name} (${x.iso}) absent de la couche Conflits`); });
  (C.layers || []).forEach((L) => {
    if (L.intro) checkCites(`couche ${L.id}`, L.intro, L.sources || C.sources);
    Object.entries(L.countries).forEach(([iso, d]) => {
      const wl = `couche ${L.id}, ${d.name || iso}`;
      if (!/^\d{3}$/.test(iso)) err(wl, "code pays invalide");
      if (!L.legend.some((l) => l.v === d.v)) err(wl, `niveau ${d.v} absent de la légende`);
      checkSources(wl, d.sources);
      checkCites(wl, d.text, d.sources);
    });
  });
  if (B.counts.worse !== B.worse.length) warn.push(`${w} : ${B.counts.worse} aggravations annoncées, ${B.worse.length} détaillées`);
}
(indicators.latest || []).forEach((x) => { if (!x.source || !/^https:\/\//.test(x.source.url)) err("derniers chiffres", `« ${x.label} » : source manquante`); });

// ---- Anecdotes « Le saviez-vous ? »
const anecIds = new Set();
(ctx.window.GEOCO.anecdotes || []).forEach((a) => {
  const w = `anecdote ${a.id}`;
  if (anecIds.has(a.id)) err(w, "id en double");
  anecIds.add(a.id);
  if (!a.text || a.text.length > 200) err(w, "texte absent ou trop long pour le bandeau");
  checkSources(w, [a.source]);
});

// ---- Indicateurs
(indicators.list || []).forEach((ind) => {
  Object.entries(ind.values).forEach(([iso, d]) => {
    if (!/^\d{3}$/.test(iso)) err(`chiffres ${ind.id}`, `code pays invalide « ${iso} »`);
    if (typeof d.v !== "number" || !d.d) err(`chiffres ${ind.id}`, `valeur invalide pour ${iso}`);
    if (d.s && !ind.sources[d.s - 1]) err(`chiffres ${ind.id}`, `source ${d.s} inexistante pour ${iso}`);
  });
});
(indicators.focus || []).forEach((z) => {
  checkSources(`zoom ${z.id}`, z.sources);
  [z.statement, ...z.text, z.compare && z.compare.text].filter(Boolean).forEach((t) => checkCites(`zoom ${z.id}`, t, z.sources));
});

// ---- Focus industrie
focus.forEach((f) => {
  const w = `focus ${f.id}`;
  checkSources(w, f.sources);
  if (!f.model || !f.model.src || !f.model.credit) err(w, "modèle 3D et crédit obligatoires");
  else if (!fs.existsSync(f.model.src)) err(w, `modèle introuvable : ${f.model.src}`);
  [...f.sections.flatMap((s) => s.paragraphs), ...(f.hotspots || []).flatMap((h) => [h.text, h.eco, h.geo].filter(Boolean))].forEach((t) => checkCites(w, t, f.sources));
  const mapTexts = f.map ? [...(f.map.points || []), ...(f.map.layers || []).flatMap((l) => [...(l.points || []), ...(l.flows || [])])].map((x) => x.text) : [];
  [...mapTexts, ...((f.rivals && f.rivals.groups) || []).map((g) => g.text)].forEach((t) => checkCites(`${w} (carte / face-à-face)`, t, f.sources));
  ((f.chain && f.chain.steps) || []).forEach((st) => {
    checkCites(`${w} (chaîne : ${st.id})`, st.text, f.sources);
    (st.links || []).forEach(([kind, id]) => { if (kind === "actu" && !newsIds.has(id)) err(`${w} (chaîne)`, `actu liée inconnue : ${id}`); });
  });
  (f.pastWeekly || []).forEach((pw, k) => {
    const ww = `${w} (enjeu passé ${k + 1})`;
    if (!pw.week) err(ww, "`week` manquant (ex. « Semaine du 5 octobre 2026 »)");
    if (!pw.question || !Array.isArray(pw.paragraphs)) err(ww, "`question` et `paragraphs` obligatoires");
    [...(pw.paragraphs || []), ...(pw.toWatch || []).map((x) => x.text)].forEach((t) => checkCites(ww, t, f.sources));
    (pw.figures || []).forEach((x) => { if (x.src && !f.sources[x.src - 1]) err(ww, `chiffre « ${x.value} » : src inexistante`); });
  });
  if (f.weekly) {
    [...f.weekly.paragraphs, ...(f.weekly.toWatch || []).map((x) => x.text)].forEach((t) => checkCites(`${w} (enjeu)`, t, f.sources));
    (f.weekly.figures || []).forEach((x) => { if (x.src && !f.sources[x.src - 1]) err(`${w} (enjeu)`, `chiffre « ${x.value} » : src inexistante`); });
  }
  (f.figures || []).forEach((x) => { if (x.src && !f.sources[x.src - 1]) err(w, `chiffre « ${x.value} » : src inexistante`); });
  (f.hotspots || []).forEach((h) => (h.links || []).forEach(([kind, id]) => {
    if (kind === "actu" && !newsIds.has(id)) warn.push(`${w} : lien vers une actu retirée (${id})`);
    if (kind === "cours" && !dossierIds.has(id)) err(w, `cours inconnu « ${id} »`);
  }));
  (f.quiz || []).forEach((q, i) => { if (!(q.answer >= 0 && q.answer < q.options.length)) err(w, `quiz ${i + 1} : réponse hors des choix`); });
});

const today = news.length ? news[0].date : "—";
// « Source à vérifier » : au plus une par jour (on est un journal : on cherche les sources, demande de l'auteur).
const verByDay = {};
news.forEach((n) => { if (n.verify) verByDay[n.date] = (verByDay[n.date] || 0) + 1; });
Object.entries(verByDay).forEach(([d, k]) => { if (k > 1) warn.push(`${d} : ${k} actus « source à vérifier » ; chercher d'autres sources (une par jour au plus)`); });
// Photos (demande de l'auteur, 30 nov. 2026) : au moins 5 actus principales illustrées par jour, à partir du 30 nov.
const photoDay = (news[0] || {}).date;
if (photoDay && photoDay >= "2026-11-30") {
  // Les 8 premières actus principales du jour ont toutes une image : une photo libre de Wikimedia Commons d'abord,
  // une peinture Geonomix (tools/dessins.py) seulement en dernier recours (choix de l'auteur, 30 nov. 2026).
  const top = news.filter((n) => n.date === photoDay && (n.level || 1) < 2 && n.theme !== "fin").slice(0, 8);
  const sans = top.filter((n) => !(n.image && n.image.src));
  if (sans.length) warn.push(`${photoDay} : ${sans.length} des 8 premières actus sans image (${sans.map((n) => n.id).slice(0, 4).join(", ")}${sans.length > 4 ? "…" : ""}) ; photo libre de Wikimedia Commons, sinon peinture en dernier recours (« Photos » dans contenu/ROUTINE_ACTU.md)`);
}
// « À venir » (data/agenda.js) : dates valides, triées, sourcées ; les dates passées se retirent chaque matin.
const agenda = ctx.window.GEOCO.agenda || [];
const agIds = new Set();
agenda.forEach((a, i) => {
  const w = `agenda[${i}] ${a.id || "?"}`;
  if (!a.id || agIds.has(a.id)) err(w, "id manquant ou en double"); agIds.add(a.id);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date || "")) err(w, "date au format AAAA-MM-JJ obligatoire");
  if (a.end && !(a.end >= a.date)) err(w, "end avant date");
  if (!THEMES.has(a.theme)) err(w, `theme invalide « ${a.theme} »`);
  if (a.region && !REGIONS.has(a.region)) err(w, `region invalide « ${a.region} »`);
  if (!a.title || !a.why) err(w, "title et why obligatoires");
  checkSources(w, a.sources); checkCites(w, a.why, a.sources);
  if (Array.isArray(a.sources) && a.sources.length < 2 && !a.verify && !a.sources.some(trusted)) warn.push(`${w} : une seule source, ajouter une 2e source ou verify`);
  if (a.news && !news.some((n) => n.id === a.news)) warn.push(`${w} : actu liée « ${a.news} » introuvable`);
  if ((a.end || a.date) < new Date().toISOString().slice(0, 10)) warn.push(`${w} : date passée, à retirer`);
});
// Résultats d'entreprises (data/resultats.js, Geonomix+) : dates, verdicts, chiffres et sources.
const resIds = new Set();
(ctx.window.GEOCO.resultats || []).forEach((r, i) => {
  const w = `resultats[${i}] ${r.id || "?"}`;
  if (!r.id || resIds.has(r.id)) err(w, "id manquant ou en double"); resIds.add(r.id);
  if (!r.company || !r.period || !r.summary) err(w, "company, period et summary obligatoires");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date || "")) err(w, "date au format AAAA-MM-JJ obligatoire");
  if (r.time && !["open", "close"].includes(r.time)) err(w, "time = open ou close");
  if (r.country && !/^[A-Z]{2}$/.test(r.country)) err(w, "country = code ISO à 2 lettres");
  checkSources(w, r.sources);
  [r.summary, ...(r.points || []), r.guidance && r.guidance.text, r.move && r.move.text].filter(Boolean).forEach((t) => checkCites(w, t, r.sources));
  const out = (r.lines || []).some((l) => l.act != null);
  (r.lines || []).forEach((l, j) => {
    if (!l.label) err(`${w} lines[${j}]`, "label obligatoire");
    for (const k of ["exp", "act", "prev"]) if (l[k] != null && typeof l[k] !== "number") err(`${w} lines[${j}]`, `${k} doit être un nombre`);
    if (!l.src || !(r.sources || [])[l.src - 1]) err(`${w} lines[${j}]`, "src (n° de source) manquant ou invalide");
  });
  if (out && !["mieux", "conforme", "moins", "mitige"].includes(r.verdict)) err(w, "résultat publié : verdict = mieux, conforme, moins ou mitige");
  if (!out && r.verdict) err(w, "verdict sans chiffre publié (act)");
  if (r.guidance && !["releve", "maintenu", "abaisse", "attendu"].includes(r.guidance.dir)) err(w, "guidance.dir = releve, maintenu, abaisse ou attendu");
  if (r.move && !/\[\d+\]/.test(r.move.text || "")) err(w, "move : la variation de l'action doit être sourcée [n]");
  if (!out && r.date < new Date().toISOString().slice(0, 10)) warn.push(`${w} : date passée sans résultat publié, à compléter`);
  if (Array.isArray(r.sources) && r.sources.length < 2 && !r.sources.some(trusted)) warn.push(`${w} : une seule source peu connue, en ajouter une 2e`);
  if (out && Array.isArray(r.sources) && r.sources.length < 3) warn.push(`${w} : résultat publié avec moins de 3 sources (consigne : blinder, 5 à 8 idéalement)`);
});
console.log(`${news.length} actus (dernière date : ${today}, ${news.filter((n) => n.date === today).length} ce jour-là), ${dossiers.length} cours, ${culture.length} articles, ${(etudes.cas || []).length} études de cas, ${(etudes.podcast || []).length} épisodes.`);
warn.forEach((w) => console.log("Attention : " + w));
// Traductions : les textes pas encore traduits s'affichent en français (signalé, pas bloquant).
try {
  const { execFileSync } = await import("child_process");
  for (const lang of ["en", "es"]) {
    if (!fs.existsSync(`contenu/traductions/${lang}`)) continue;
    const todo = Object.keys(JSON.parse(execFileSync("node", ["tools/i18n-build.mjs", `--missing=${lang}`], { maxBuffer: 64e6 }).toString()));
    if (todo.length) console.log(`À traduire (${lang}) : ${todo.length} textes, dont ${[...new Set(todo.map((k) => k.split(".").slice(0, 2).join(".")))].slice(0, 5).join(", ")}… (voir contenu/ROUTINE_ACTU.md)`);
  }
} catch (e) { console.log("Traductions non vérifiées : " + e.message); }

if (errors.length) {
  errors.forEach((e) => console.error("ERREUR : " + e));
  process.exit(1);
}
console.log("Contenu OK.");
