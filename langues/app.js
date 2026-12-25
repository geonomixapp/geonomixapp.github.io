/* Tournures : navigation, correction souple, audio, micro, correction par Claude.
   Vues (dans l'adresse) : #en = menu, #en-reading = liste, #en-r3 = exercice. */
{
const C = {en: window.CONTENT_EN, es: window.CONTENT_ES};
const LANG = {
  en:{name:'anglais', bcp:'en-GB', tts:'en', T:'True', F:'False', to:'l’anglais'},
  es:{name:'espagnol', bcp:'es-ES', tts:'es', T:'Verdadero', F:'Falso', to:'l’espagnol'}
};
const SK = [
  {id:'reading', l:'r', n:'Reading', fr:'Compréhension écrite', what:'Articles, dissertations, nouvelles, lettres : vrai / faux justifié, repérage, questions ouvertes.'},
  {id:'listening', l:'l', n:'Listening', fr:'Compréhension orale', what:'Dialogues, flashs info, débats, cours et conférences TED : trous à compléter et questions.'},
  {id:'writing', l:'w', n:'Writing', fr:'Expression écrite', what:'Sujets de dissertation guidés pas à pas, et phrases utiles à traduire.'},
  {id:'speaking', l:'s', n:'Speaking', fr:'Expression orale', what:'Répéter après le modèle, puis prise de parole : opinion, débat, jeu de rôle, récit.'},
  {id:'vocabulary', l:'v', n:'Vocabulary', fr:'Vocabulaire avancé', what:'Cartes de vocabulaire C1 et C2 : retourne la carte, puis traduis une phrase du français.'}
];
const IC = {
  reading:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z"/><path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/></svg>',
  listening:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/></svg>',
  writing:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
  speaking:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  play:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>',
  stop:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  spk:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>',
  mic:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  vocabulary:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/></svg>',
  spark:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.3L20 10l-5.8 1.7L12 18l-2.2-6.3L4 10l5.8-1.7z"/></svg>'
};

/* ============ ÉTAT ============ */
const KEY = 'tournures-v2';
const DEF = {lang:'en', xp:0, done:{}, fb:{}, drafts:{}, days:[], combo:0, showT:false, rate:1, last:{}, lvl:'all', card:{}, known:{}};
let S, V = {view:'home'}, flipped = {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => dkey(new Date());
const skillOf = id => SK.find(s => s.l === id.split('-')[1][0]);
const findEx = id => { const s = skillOf(id); return s && C[id.slice(0, 2)]?.[s.id].find(e => e.id === id); };

/* ============ CORRECTION SOUPLE ============ */
const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const CONTR = [[/\b(i)m\b/g,'$1 am'],[/\b(do|does|did|is|are|was|were|have|has|had|would|could|should|must)nt\b/g,'$1 not'],[/\bdont\b/g,'do not'],[/\bcant\b/g,'cannot'],[/\bwont\b/g,'will not'],[/\b(you|they|we)re\b/g,'$1 are'],[/\b(i|you|we|they)ve\b/g,'$1 have'],[/\bwon't\b/g,'will not'],[/\bcan't\b/g,'cannot'],[/\bshan't\b/g,'shall not'],[/n't\b/g,' not'],[/'re\b/g,' are'],[/'m\b/g,' am'],[/'ve\b/g,' have'],[/'ll\b/g,' will'],[/'d\b/g,' would'],[/\b(it|that|there|he|she|what|who|where|here|this)'s\b/g,'$1 is'],[/\bcan not\b/g,'cannot']];
function flat(s, lang) {
  s = String(s).toLowerCase().replace(/[’‘`´]/g, "'");
  if (lang === 'en') CONTR.forEach(([r, t]) => s = s.replace(r, t));
  return s;
}
const toks = (s, lang) => flat(s, lang).replace(/[^\p{L}\p{N}'\s]/gu, ' ').replace(/'/g, lang === 'en' ? "'" : ' ').split(/\s+/).filter(Boolean);
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({length:n + 1}, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
}
function wcmp(u, t) {
  if (u === t) return ['ok', 0];
  const su = strip(u), st = strip(t);
  if (su === st) return ['acc', .1];
  if (su.slice(-1) !== st.slice(-1)) return ['bad', 1]; // terminaison différente : erreur de grammaire, pas de frappe
  const L = Math.max(su.length, st.length), d = lev(su, st);
  if (L >= 4 && d <= (L >= 8 ? 2 : 1)) return ['typo', .3];
  return ['bad', 1];
}
function expand(s) {
  const out = [], go = x => {
    if (out.length > 400) return;
    const m = x.match(/\{([^{}]*)\}|\[([^\[\]]*)\]/);
    if (!m) { out.push(x.replace(/\s+/g, ' ').replace(/\s+([,.;!?])/g, '$1').replace(/¿\s+/g, '¿').trim()); return; }
    const opts = m[1] !== undefined ? m[1].split('|') : [m[2], ''];
    opts.forEach(o => go(x.slice(0, m.index) + o + x.slice(m.index + m[0].length)));
  };
  go(s); return out;
}
function align(U, T) {
  const m = U.length, n = T.length, D = [], B = [];
  for (let i = 0; i <= m; i++) { D[i] = []; B[i] = []; for (let j = 0; j <= n; j++) {
    if (!i && !j) { D[0][0] = 0; continue; }
    let best = Infinity, b = null;
    if (i && j) { const [k, c] = wcmp(U[i - 1], T[j - 1]); if (D[i - 1][j - 1] + c < best) { best = D[i - 1][j - 1] + c; b = ['s', k]; } }
    if (i && D[i - 1][j] + 1 < best) { best = D[i - 1][j] + 1; b = ['x']; }
    if (j && D[i][j - 1] + 1 < best) { best = D[i][j - 1] + 1; b = ['m']; }
    D[i][j] = best; B[i][j] = b;
  }}
  const ops = []; let i = m, j = n;
  while (i || j) { const b = B[i][j];
    if (b[0] === 's') { ops.push({k:b[1], u:U[i - 1], t:T[j - 1]}); i--; j--; }
    else if (b[0] === 'x') { ops.push({k:'extra', u:U[i - 1]}); i--; }
    else { ops.push({k:'miss', t:T[j - 1]}); j--; } }
  return {cost:D[m][n], ops:ops.reverse()};
}
function grade(user, answers, lang, short) {
  const U = toks(user, lang); let best = null;
  answers.flatMap(expand).forEach(a => {
    const r = align(U, toks(a, lang)), T = toks(a, lang);
    const score = 1 - r.cost / Math.max(T.length, U.length, 1);
    if (!best || score > best.score) best = {score, ops:r.ops, ans:a};
  });
  const errs = best.ops.filter(o => ['bad', 'miss', 'extra'].includes(o.k)).length;
  const minor = best.ops.filter(o => ['acc', 'typo'].includes(o.k)).length;
  let v;
  if (!U.length) v = 'wrong';
  else if (!errs && !minor) v = 'perfect';
  else if (!errs) v = 'good';
  else if (!short && errs <= 1 && best.score >= .85) v = 'good';
  else if (best.score >= .6) v = 'close';
  else v = 'wrong';
  return {...best, v, errs, minor};
}
function diffHTML(ops) {
  return ops.map(o => {
    if (o.k === 'ok') return esc(o.u);
    if (o.k === 'acc') return `<span class="w-acc" title="Accent">${esc(o.u)}<sup> ${esc(o.t)}</sup></span>`;
    if (o.k === 'typo') return `<span class="w-typo" title="Faute de frappe">${esc(o.u)}<sup> ${esc(o.t)}</sup></span>`;
    if (o.k === 'bad') return `<span class="w-bad">${esc(o.u)}</span> <span class="w-fix">${esc(o.t)}</span>`;
    if (o.k === 'extra') return `<span class="w-extra" title="En trop">${esc(o.u)}</span>`;
    return `<span class="w-miss" title="Manquant">${esc(o.t)}</span>`;
  }).join(' ');
}
const VERD = {perfect:['Parfait', 'ok'], good:['Accepté', 'ok'], close:['Presque', 'mid'], wrong:['À retravailler', 'bad']};
function fbBox(v, body, label) { const [l, c] = VERD[v]; return `<div class="fb ${c}"><span class="v">${label || l}</span>${body}</div>`; }
function phraseFB(r, answers) {
  let body = '';
  if (r.v === 'perfect') body = `<p>${esc(r.ans)}</p>`;
  else {
    const notes = [];
    if (r.minor) notes.push(r.minor === 1 ? '1 détail (accent ou frappe), qui ne compte pas comme une faute.' : r.minor + ' détails (accents ou frappe), qui ne comptent pas comme des fautes.');
    if (r.errs) notes.push(r.errs === 1 ? '1 vraie erreur.' : r.errs + ' vraies erreurs.');
    body = `<p class="diff">${diffHTML(r.ops)}</p><p>${notes.join(' ')}</p><p><b>Version attendue :</b> ${esc(r.ans)}</p>`;
  }
  const alts = [...new Set(answers.map(a => expand(a)[0]))].filter(a => a !== r.ans).slice(0, 2);
  if (alts.length) body += `<p class="alt">Aussi accepté : ${alts.map(esc).join(' · ')}</p>`;
  return fbBox(r.v, body, r.v === 'good' && r.errs ? 'Accepté, avec une erreur à retenir' : '');
}
const plain = (t, lang) => strip(flat(t, lang));
const ideasCheck = (text, ideas) => { const t = plain(text, S.lang); return ideas.map(i => i.k.some(k => new RegExp(k, 'i').test(t))); };
const targetsCheck = (text, targets) => { const t = plain(text, S.lang); return targets.map(x => new RegExp(x.r, 'i').test(t)); };
const wc = s => (String(s).trim().match(/\S+/g) || []).length;
function targetsOf(ex, extra) {
  const lib = C[ex.id.slice(0, 2)].lib;
  return [...(ex.tn || []).map(k => ({l:lib[k].f, r:lib[k].r})), ...(extra || [])];
}

/* ============ PROGRESSION ============ */
const PTS = {perfect:15, good:10, close:3, wrong:0};
const RANK = {wrong:0, close:1, good:2, perfect:3};
let tt;
function toast(m) { const t = $('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1800); }
function record(id, v, fb) {
  const prev = S.done[id];
  S.fb[id] = fb;
  const ok = v === 'perfect' || v === 'good';
  S.combo = ok ? S.combo + 1 : 0;
  let gain = 0;
  if (!prev || RANK[v] > RANK[prev]) { gain = PTS[v] - (prev ? PTS[prev] : 0); S.done[id] = v; }
  if (ok && S.combo >= 3) gain += Math.min(S.combo, 10);
  if (gain > 0) { S.xp += gain; toast(`+${gain} XP${S.combo >= 3 ? ' · ' + S.combo + ' bonnes réponses d’affilée' : ''}`); }
  if (!S.days.includes(today())) S.days.push(today());
  save();
}
function streak() {
  const set = new Set(S.days); let n = 0; const d = new Date();
  if (!set.has(today())) d.setDate(d.getDate() - 1);
  while (set.has(dkey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function items(ex) {
  const p = ex.id + '-';
  const out = [];
  (ex.questions || []).forEach((_, i) => out.push(p + 'q' + i));
  (ex.gaps || []).forEach((_, i) => out.push(p + 'g' + i));
  (ex.drills || []).forEach((_, i) => out.push(p + 'd' + i));
  if (ex.free) out.push(p + 'f');
  (ex.shadow || []).forEach((_, i) => out.push(p + 's' + i));
  if (ex.prompt) out.push(p + 'p');
  (ex.cards || []).forEach((_, i) => out.push(p + 'c' + i));
  return out;
}
const passed = id => S.done[id] === 'perfect' || S.done[id] === 'good';
const pct = ex => { const it = items(ex); return Math.round(100 * it.filter(passed).length / it.length); };
const skillPct = (lang, sk) => { const L = C[lang][sk]; return Math.round(L.reduce((a, e) => a + pct(e), 0) / L.length); };

/* ============ AUDIO : voix et micro ============ */
let TTS = null, DIC = null, SAM = null, playing = null, mic = null;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canTTS = () => !!TTS || 'speechSynthesis' in window;
const canMic = () => !!DIC || !!SR;
function hl(i) { document.querySelectorAll('.ln').forEach((e, k) => e.classList.toggle('cur', k === i)); }
function stopAudio() {
  playing = null;
  try { TTS?.stop(); } catch(e) {}
  try { window.speechSynthesis?.cancel(); } catch(e) {}
  hl(-1); paintPlay();
}
function sayWeb(text, rate, pitch) {
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(text), L = LANG[S.lang].bcp;
    u.lang = L; u.rate = rate; u.pitch = pitch || 1;
    const vs = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').startsWith(L.slice(0, 2)));
    const pick = vs.find(x => x.lang.replace('_', '-') === L) || vs[0]; if (pick) u.voice = pick;
    u.onend = res; u.onerror = res; speechSynthesis.speak(u);
  });
}
async function play(key, lines, rate) {
  if (playing === key) { stopAudio(); return; }
  stopAudio(); playing = key; paintPlay();
  if (TTS) {
    try { await TTS.speak(lines.map((l, i) => ({text:l.t, voice:l.v || 'rounded', language:LANG[S.lang].tts, rate, id:String(i)}))); } catch(e) {}
  } else if ('speechSynthesis' in window) {
    const who = [...new Set(lines.map(l => l.w))];
    for (let i = 0; i < lines.length; i++) {
      if (playing !== key) return;
      if (lines.length > 1) hl(i);
      await sayWeb(lines[i].t, rate, who.indexOf(lines[i].w) % 2 ? .85 : 1.1);
    }
  }
  if (playing === key) { playing = null; hl(-1); paintPlay(); }
}
function paintPlay() {
  document.querySelectorAll('[data-play]').forEach(b => {
    const on = playing === b.dataset.play;
    b.setAttribute('aria-pressed', on);
    const ic = b.querySelector('.ic'); if (ic) ic.innerHTML = on ? IC.stop : (b.dataset.icon === 'spk' ? IC.spk : IC.play);
  });
}
function micToggle(id, append) {
  if (mic) { const same = mic.id === id; micStop(); if (same) return; }
  const el = $(id); if (!el) return;
  mic = {id, base: append && el.value ? el.value.trim() + ' ' : '', fin:'', t0:Date.now()};
  if (DIC) {
    DIC.start().catch(e => { toast(e?.code === 'not_granted' ? 'Micro refusé : tu peux écrire ta réponse.' : 'Micro indisponible.'); micEnd(); });
  } else if (SR) {
    const r = new SR(); mic.rec = r;
    r.lang = LANG[S.lang].bcp; r.interimResults = true; r.continuous = true;
    r.onresult = e => { let f = '', p = ''; for (const x of e.results) x.isFinal ? f += x[0].transcript + ' ' : p += x[0].transcript; if (mic) { mic.fin = f; micText(p); } };
    r.onerror = () => toast('Micro indisponible.');
    r.onend = micEnd;
    try { r.start(); } catch(e) { micEnd(); }
  }
  paintMic(); tick();
}
function micText(partial) {
  if (!mic) return; const el = $(mic.id); if (!el) return;
  el.value = (mic.base + mic.fin + (partial || '')).replace(/\s+/g, ' ').trimStart();
  S.drafts[mic.id] = el.value; liveUpdate(mic.id);
}
async function micStop() {
  if (!mic) return;
  if (DIC) { try { await DIC.stop(); } catch(e) {} micEnd(); }
  else if (mic.rec) { try { mic.rec.stop(); } catch(e) { micEnd(); } }
}
function micEnd() { if (!mic) return; micText(''); mic = null; save(); paintMic(); }
function paintMic() {
  document.querySelectorAll('[data-mic]').forEach(b => {
    const on = !!(mic && mic.id === b.dataset.mic);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', on ? 'Arrêter le micro' : 'Parler');
  });
}
function tick() {
  document.querySelectorAll('[data-timer]').forEach(t => { t.textContent = mic && mic.id === t.dataset.timer ? Math.floor((Date.now() - mic.t0) / 1000) + ' s' : ''; });
  if (mic) setTimeout(tick, 500);
}

/* ============ ROUTAGE ============ */
function parse() {
  const h = location.hash.slice(1);
  let m;
  if ((m = h.match(/^(en|es)$/))) return {view:'home', lang:m[1]};
  if ((m = h.match(/^(en|es)-(reading|listening|writing|speaking|vocabulary)$/))) return {view:'list', lang:m[1], sk:m[2]};
  if ((m = h.match(/^(en|es)-[rlwsv]\d+$/)) && findEx(h)) return {view:'ex', lang:m[1], id:h};
  return {view:'home', lang:S.lang};
}
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function route() {
  stopAudio(); if (mic) micStop();
  V = parse(); S.lang = V.lang; save();
  render(); window.scrollTo(0, 0);
}

/* ============ AFFICHAGE ============ */
function renderStats() {
  ['en', 'es'].forEach(l => $('lang-' + l).setAttribute('aria-pressed', S.lang === l));
  $('brand').setAttribute('href', '#' + S.lang);
  const st = streak();
  $('stats').innerHTML = [[S.xp, 'XP'], [st, st > 1 ? 'jours d’affilée' : 'jour d’affilée']].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');
}
function tnCard(t, key) {
  return `<div class="tn"><h3>${esc(t.f)}</h3><p>${esc(t.fr)}</p>
    <p class="ex2">${canTTS() ? `<button class="btn soft icon" data-act="say" data-play="tn-${key}" data-icon="spk" data-t="${esc(t.ex)}" aria-label="Écouter l’exemple"><span class="ic">${IC.spk}</span></button>` : ''}<span>${esc(t.ex)}</span></p>
    <p class="tr">${esc(t.tr)}</p></div>`;
}
const LEGEND = `<div class="legend"><span class="w-typo">frappe<sup> ok</sup></span><span><span class="w-bad">faux</span> <span class="w-fix">juste</span></span><span class="w-miss">oublié</span><span class="w-extra">en trop</span></div>`;

function renderHome() {
  const L = S.lang, last = S.last[L] && findEx(S.last[L]);
  $('top').innerHTML = `<div class="hero"><h1>${L === 'en' ? 'Anglais' : 'Espagnol'} : choisis ton activité</h1>
      <p>Les quatre activités des cours de langue, plus des cartes de vocabulaire avancé, avec une dizaine d’exercices au choix dans chacune, du B1 au C2. Chaque exercice travaille quelques tournures à réutiliser à l’écrit comme à l’oral.</p>
      <div class="row" style="margin-top:18px">${last ? `<a class="resume" style="margin-top:0" href="#${last.id}">Reprendre : ${esc(last.title)}</a>` : ''}<a class="resume" style="margin-top:0;background:#fff;color:#1c2696" href="fiche.html">Fiche de révision : tout le vocabulaire</a></div></div>
    <nav class="skills" aria-label="Activités">${SK.map(s => {
      const list = C[L][s.id], done = list.filter(e => pct(e) === 100).length, p = skillPct(L, s.id);
      return `<a class="sk" href="#${L}-${s.id}">${IC[s.id]}<b>${s.n}</b><small>${s.fr}</small><span class="what">${s.what}</span>
        <span class="meta">${list.length} exercices · ${done} terminé${done > 1 ? 's' : ''}</span><span class="pg"><i style="width:${p}%"></i></span></a>`; }).join('')}</nav>`;
  const lib = C[L].lib;
  $('body').innerHTML = `<section class="sec"><h2>Tournures clés</h2>
      <p class="intro">Les structures travaillées dans les exercices. Chaque exercice indique celles qu’il mobilise ; à l’écrit et à l’oral, l’application repère celles que tu réutilises.</p>
      <div class="libgrid">${Object.entries(lib).map(([k, t]) => tnCard(t, k)).join('')}</div></section>
    <section class="sec"><h2>Comment on corrige</h2>
      <p class="intro">Ta phrase est comparée à toutes les formulations acceptées, et on garde la plus proche. Les accents oubliés et les fautes de frappe sont signalés mais ne comptent pas. Une seule vraie erreur dans une phrase longue reste acceptée, et elle est mise en évidence. Une terminaison fausse (update au lieu de updated, vamos au lieu de vayamos) compte comme une vraie erreur : c’est la grammaire qu’on travaille.${SAM ? ' Pour les réponses libres et les rédactions, « Corriger avec Claude » ajoute une correction détaillée, une note sur 20 et un niveau.' : ''}</p>${LEGEND}</section>`;
}

function exCard(e) {
  const p = pct(e), n = items(e).length;
  const meta = e.ted ? `TED · ${esc(e.ted.dur)}` : e.cards ? `${e.cards.length} cartes` : e.free ? `${e.free.min}–${e.free.max} mots` : `${n} items`;
  return `<a class="ex${p === 100 ? ' done' : ''}" href="#${e.id}"><span class="tags"><span class="lvl">${esc(e.level)}</span><span class="tag${e.ted ? ' ted' : ''}">${esc(e.genre)}</span></span>
    <h3>${esc(e.title)}</h3><p>${esc(e.theme)}</p><span class="foot"><span>${meta}</span><span class="pg"><i style="width:${p}%"></i></span><span>${p} %</span></span></a>`;
}
function renderList() {
  const L = S.lang, s = SK.find(x => x.id === V.sk), list = C[L][s.id];
  const lv = ['all', ...[...new Set(list.map(e => e.level))].sort()];
  const vis = list.filter(e => S.lvl === 'all' || e.level === S.lvl);
  $('top').innerHTML = `<div class="crumb"><a href="#${L}">Menu</a><span>›</span><span>${s.n}</span></div>
    <div class="hero"><h1>${s.n}</h1><p>${s.fr}. ${s.what}</p></div>
    <div class="filters" role="group" aria-label="Niveau">${lv.map(l => `<button data-act="lvl" data-v="${l}" aria-pressed="${S.lvl === l}">${l === 'all' ? 'Tous les niveaux' : l}</button>`).join('')}</div>`;
  if (s.id === 'writing') {
    const a = vis.filter(e => e.free), b = vis.filter(e => e.drills);
    $('body').innerHTML = `<section class="sec"><h2>Sujets de rédaction</h2><p class="intro">Dissertations, lettres, récits, critiques : chaque sujet est découpé en étapes, avec des conseils et une banque de phrases utiles.</p><div class="grid">${a.map(exCard).join('') || '<p class="note">Aucun sujet à ce niveau.</p>'}</div></section>
      <section class="sec"><h2>Phrases à traduire</h2><p class="intro">Des phrases utiles, du français vers ${LANG[L].to}, et des reformulations avec une tournure imposée.</p><div class="grid">${b.map(exCard).join('') || '<p class="note">Aucune série à ce niveau.</p>'}</div></section>`;
  } else {
    $('body').innerHTML = `<section class="sec"><div class="grid">${vis.map(exCard).join('')}</div></section>`;
  }
}

/* ---------- exercices ---------- */
function ta(id, ph, cls) { return `<textarea id="${id}" class="${cls || ''}" placeholder="${esc(ph)}" spellcheck="false" lang="${S.lang}">${esc(S.drafts[id] || '')}</textarea>`; }
function inp(id, ph, cls) { return `<input type="text" id="${id}" class="${cls || ''}" placeholder="${esc(ph || '')}" value="${esc(S.drafts[id] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${S.lang}">`; }
const fbOf = id => S.fb[id] || '';
const cardCls = id => passed(id) ? 'card done' : 'card';
const aiBtn = (id, kind) => SAM ? `<button class="btn ghost" data-act="ai" data-id="${id}" data-kind="${kind}">${IC.spark} Corriger avec Claude</button>` : '';
const aiBox = id => `<div id="${id}-ai">${S.fb[id + '-ai'] || ''}</div>`;
const micBtn = (id, append) => canMic() ? `<button class="btn icon" data-act="mic" data-mic="${id}" data-append="${append ? 1 : ''}" aria-label="Parler">${IC.mic}</button>` : '';

function qCard(q, id, n) {
  const L = LANG[S.lang];
  const head = `<p class="q">${n}. ${esc(q.q)}`;
  if (q.t === 'tf') {
    const c = S.drafts[id + '-b'];
    return `<div class="${cardCls(id)}">${head}<span class="k">${L.T} ou ${L.F} ?${q.quote ? ' Justifie avec une citation du texte.' : ''}</span></p>
      <div class="choice" role="group"><button data-act="pick" data-id="${id}-b" data-v="t" aria-pressed="${c === 't'}">${L.T}</button><button data-act="pick" data-id="${id}-b" data-v="f" aria-pressed="${c === 'f'}">${L.F}</button></div>
      ${q.quote ? inp(id + '-q', 'Copie la phrase du texte qui le prouve') : ''}
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Vérifier</button></div>${fbOf(id)}</div>`;
  }
  if (q.t === 'mcq') {
    const c = S.drafts[id + '-b'];
    return `<div class="${cardCls(id)}">${head}</p>
      <div class="choice col" role="group">${q.o.map((o, i) => `<button data-act="pick" data-id="${id}-b" data-v="${i}" aria-pressed="${c === String(i)}">${esc(o)}</button>`).join('')}</div>
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Vérifier</button></div>${fbOf(id)}</div>`;
  }
  if (q.t === 'find') return `<div class="${cardCls(id)}">${head}</p>${inp(id, 'Ta réponse')}
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Vérifier</button></div>${fbOf(id)}</div>`;
  if (q.t === 'perso') return `<div class="${cardCls(id)}">${head}<span class="k">Réponse personnelle, en ${L.name}, ${q.min} mots minimum.</span></p>${ta(id, 'Ta réponse')}
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Valider</button>${aiBtn(id, 'perso')}</div>${fbOf(id)}${aiBox(id)}</div>`;
  return `<div class="${cardCls(id)}">${head}<span class="k">Réponds avec tes propres mots, en ${L.name}.</span></p>${ta(id, 'Ta réponse')}
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Vérifier les idées</button>${aiBtn(id, 'open')}</div>${fbOf(id)}${aiBox(id)}</div>`;
}
const questions = ex => ex.questions ? `<h3 class="sub">Questions</h3>${ex.questions.map((q, i) => qCard(q, ex.id + '-q' + i, i + 1)).join('')}` : '';

function renderReading(ex) {
  return `<p class="intro">Lis le texte une première fois en entier, sans t’arrêter. Touche ensuite les expressions surlignées pour voir leur sens, puis réponds aux questions.</p>
    <article class="text"><div class="row" style="justify-content:space-between"><h3>${esc(ex.title)}</h3>
      ${canTTS() ? `<button class="btn soft" data-act="readtext" data-play="${ex.id}-text" data-icon="spk"><span class="ic">${IC.spk}</span>Écouter</button>` : ''}</div>
      ${ex.paras.map(x => `<p>${esc(x).replace(/\[\[(.+?)\|(.+?)\]\]/g, (m, a, b) => `<button class="gl" data-act="gloss" data-g="${b}">${a}</button>`)}</p>`).join('')}
      <div class="glbox" id="glbox"></div></article>
    ${questions(ex)}`;
}
const tedHost = () => /(^|\.)github\.io$|^localhost$|^127\.|^$/.test(location.hostname);
function renderListening(ex) {
  const vocab = ex.vocab ? `<h3 class="sub">Avant d’écouter</h3><div class="vocab">${ex.vocab.map(([a, b]) => `<span><b>${esc(a)}</b> : ${esc(b)}</span>`).join('')}</div>` : '';
  let doc;
  if (ex.ted) {
    const url = 'https://www.ted.com/talks/' + ex.ted.slug;
    doc = `<div class="tedbox">${tedHost() ? `<div class="frame"><iframe src="https://embed.ted.com/talks/${ex.ted.slug}" title="${esc(ex.title)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen loading="lazy"></iframe></div>` : ''}
      <div class="info"><b>${esc(ex.title)}</b><span>${esc(ex.ted.speaker)} · ${esc(ex.ted.dur)} · TED</span>
      <ol><li>Première écoute sans sous-titres : note les idées principales.</li><li>Lis les questions, puis réécoute.</li><li>Troisième écoute avec les sous-titres en ${LANG[S.lang].name} pour vérifier.</li></ol>
      ${tedHost() ? '' : `<a class="btn" href="${url}" target="_blank" rel="noopener">Ouvrir la conférence sur TED.com</a>`}</div></div>`;
  } else {
    doc = `<div class="player"><div class="row" style="justify-content:space-between"><b style="font-family:var(--f1);font-size:1.15rem">${esc(ex.title)}</b>
        <div class="row">${canTTS() ? `<button class="btn" data-act="playdlg" data-play="${ex.id}-dlg"><span class="ic">${IC.play}</span>Écouter</button>` : '<span>La synthèse vocale n’est pas disponible dans ce navigateur.</span>'}
        <button class="btn ghost" data-act="rate" aria-pressed="${S.rate < 1}">Lent</button>
        <button class="btn ghost" data-act="trans" aria-pressed="${!!S.showT}">${S.showT ? 'Masquer' : 'Transcription'}</button></div></div>
      <div class="lines ${S.showT ? '' : 'hide'}">${ex.lines.map(l => `<div class="ln"><b>${esc(l.w)}</b><span>${esc(l.t)}</span></div>`).join('')}</div></div>`;
  }
  const gaps = ex.gaps ? `<h3 class="sub">Ce que tu as entendu</h3><div class="card">${ex.gaps.map((g, i) => { const id = ex.id + '-g' + i, parts = g.s.split('___');
      return `<p class="gapline">${i + 1}. ${esc(parts[0])}${inp(id, '', 'gap' + (S.done[id] ? (passed(id) ? ' ok' : ' bad') : ''))}${esc(parts[1] || '')}${S.done[id] && !passed(id) ? `<span class="fix">${esc(g.a[0])}</span>` : ''}</p>`; }).join('')}
      <div class="row"><button class="btn" data-act="gaps">Vérifier les trous</button></div></div>` : '';
  return `<p class="intro">${ex.ted ? 'Une vraie conférence, en version originale.' : 'Écoute d’abord sans lire, une ou deux fois. La transcription reste floutée tant que tu ne la demandes pas.'}</p>${vocab}${doc}${gaps}${questions(ex)}`;
}
function meterHTML(txt, f, targets) {
  const n = wc(txt), hit = targetsCheck(txt, targets);
  return `<span class="pill${n >= f.min && n <= f.max ? ' y' : ''}">${n} mots</span>` + targets.map((t, i) => `<span class="pill${hit[i] ? ' y' : ''}">${esc(t.l)}</span>`).join('');
}
const freeText = ex => ex.free.steps ? ex.free.steps.map((_, i) => S.drafts[ex.id + '-f' + i] || '').filter(s => s.trim()).join('\n\n') : (S.drafts[ex.id + '-f'] || '');
function renderWriting(ex) {
  const p = ex.id;
  if (ex.drills) return `<p class="intro">Traduis ou reformule chaque phrase. Plusieurs formulations sont acceptées ; appuie sur Entrée pour vérifier.</p>
    ${ex.drills.map((d, i) => { const k = p + '-d' + i; return `<div class="${cardCls(k)}">${d.i ? `<p class="q">${i + 1}. ${esc(d.i)}</p><p class="src">${esc(d.src)}</p>` : `<p class="q">${i + 1}. Traduis en ${LANG[S.lang].name}.</p><p class="src">${esc(d.fr)}</p>`}${inp(k, 'Ta phrase')}
      <div class="row"><button class="btn" data-act="check" data-id="${k}">Vérifier</button></div>${fbOf(k)}</div>`; }).join('')}`;
  const f = ex.free, id = p + '-f', targets = targetsOf(ex, f.extra);
  return `<div class="card"><p class="q">Sujet<span class="k">${f.min} à ${f.max} mots. Réutilise au moins deux tournures de la colonne de gauche.</span></p><p class="src" style="font-style:normal;font-weight:700">${esc(f.prompt)}</p></div>
    ${f.bank ? `<h3 class="sub">Banque de phrases</h3><p class="note">Touche une expression pour l’insérer à l’endroit où tu écris.</p><div class="bank">${f.bank.map(([a, b]) => `<button data-act="bank" data-t="${esc(a)}">${esc(a)}<span>${esc(b)}</span></button>`).join('')}</div>` : ''}
    <h3 class="sub">Ta rédaction</h3>
    <div class="${cardCls(id)}">
      ${f.steps ? f.steps.map((s, i) => `<div class="step"><b>${i + 1}. ${esc(s.t)}</b><span class="h">${esc(s.h)}</span>${ta(id + i, s.ph + '…')}</div>`).join('') : ta(id, 'Écris ton texte ici…', 'big')}
      <div class="meter" id="${id}-meter">${meterHTML(freeText(ex), f, targets)}</div>
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Évaluer</button>${aiBtn(id, 'free')}<button class="btn soft" data-act="copy" data-id="${id}">Copier le texte</button></div>
      ${fbOf(id)}${aiBox(id)}</div>`;
}
function renderSpeaking(ex) {
  const p = ex.id, id = p + '-p', P = ex.prompt;
  return `<p class="intro">D’abord la répétition : écoute la phrase, reproduis-la avec le même rythme, et vérifie ce qui a été compris. Ensuite, la prise de parole, environ une minute.</p>
    ${canMic() ? '' : '<p class="note">Le micro n’est pas disponible ici : dis la phrase à voix haute, puis tape-la de mémoire.</p>'}
    <h3 class="sub">Répéter après le modèle</h3>
    ${ex.shadow.map((s, i) => { const k = p + '-s' + i; return `<div class="${cardCls(k)}">
      <div class="row">${canTTS() ? `<button class="btn soft" data-act="say" data-play="${k}" data-icon="spk" data-t="${esc(s)}"><span class="ic">${IC.spk}</span>Écouter</button>` : ''}
      <span class="q">${S.done[k] || !canTTS() ? esc(s) : 'Phrase ' + (i + 1)}</span></div>
      <div class="row">${micBtn(k)}<div style="flex:1">${inp(k, canMic() ? 'Touche le micro et répète la phrase' : 'Tape ce que tu as dit')}</div><span class="timer" data-timer="${k}"></span></div>
      <div class="row"><button class="btn" data-act="check" data-id="${k}">Vérifier</button></div>${fbOf(k)}</div>`; }).join('')}
    <h3 class="sub">Prise de parole</h3>
    <div class="${cardCls(id)}"><p class="q">${esc(P.q)}<span class="k">${esc(P.hint)}</span></p>
      <div class="row">${micBtn(id, true)}<span class="timer" data-timer="${id}"></span><span class="note">${canMic() ? 'Ta parole s’écrit ci-dessous ; tu peux corriger ce que le micro a mal compris.' : 'Écris ce que tu dirais, comme à l’oral.'}</span></div>
      ${ta(id, canMic() ? 'Ta prise de parole apparaîtra ici…' : 'Écris ta réponse…', 'big')}
      <div class="meter" id="${id}-meter">${meterHTML(S.drafts[id] || '', {min:90, max:220}, targetsOf(ex))}</div>
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Évaluer</button>${aiBtn(id, 'talk')}</div>
      ${fbOf(id)}${aiBox(id)}</div>`;
}
function renderVocab(ex) {
  const n = ex.cards.length, i = Math.min(S.card[ex.id] || 0, n - 1), c = ex.cards[i], id = ex.id + '-c' + i, open = flipped[id];
  const dots = ex.cards.map((_, k) => { const kid = ex.id + '-c' + k; return `<button class="dot${k === i ? ' cur' : ''}${passed(kid) ? ' ok' : S.known[kid] === 0 ? ' rev' : ''}" data-act="card" data-v="${k}" aria-label="Carte ${k + 1}"></button>`; }).join('');
  const review = ex.cards.map((x, k) => [x, ex.id + '-c' + k]).filter(([x, kid]) => S.known[kid] === 0 || (S.done[kid] && !passed(kid)));
  return `<p class="intro">Essaie de te souvenir du sens avant de retourner la carte. Dis honnêtement si tu le savais, puis traduis la phrase : c’est en réutilisant le mot qu’on le retient.</p>
    <div class="row" style="justify-content:space-between"><b>Carte ${i + 1} / ${n}</b><div class="dots" role="group" aria-label="Cartes">${dots}</div></div>
    <div class="flash${open ? ' open' : ''}">
      <div class="face"><span class="pos">${esc(c.pos)}</span><span class="word">${esc(c.w)}</span>
        <div class="row">${canTTS() ? `<button class="btn soft icon" data-act="say" data-play="${id}-w" data-icon="spk" data-t="${esc(c.w.replace(/^(to|a|an|the|el|la|los|las|un|una) /i, ''))}" aria-label="Écouter le mot"><span class="ic">${IC.spk}</span></button>` : ''}
        ${open ? '' : `<button class="btn" data-act="flip" data-id="${id}">Retourner la carte</button>`}</div></div>
      ${open ? `<div class="back"><p class="mean">${esc(c.fr)}</p><p class="def">${esc(c.def)}</p>
        <p class="ex2">${canTTS() ? `<button class="btn soft icon" data-act="say" data-play="${id}-e" data-icon="spk" data-t="${esc(c.ex)}" aria-label="Écouter l’exemple"><span class="ic">${IC.spk}</span></button>` : ''}<span>${esc(c.ex)}</span></p>
        <div class="row"><button class="btn ghost" data-act="known" data-id="${id}" data-v="1" aria-pressed="${S.known[id] === 1}">Je savais</button><button class="btn ghost" data-act="known" data-id="${id}" data-v="0" aria-pressed="${S.known[id] === 0}">À revoir</button></div></div>` : ''}
    </div>
    <div class="${cardCls(id)}"><p class="q">Traduis en ${LANG[S.lang].name}, avec « ${esc(c.w)} ».</p><p class="src">${esc(c.s.fr)}</p>${inp(id, 'Ta traduction')}
      <div class="row"><button class="btn" data-act="check" data-id="${id}">Vérifier</button></div>${fbOf(id)}</div>
    <div class="pager">${i > 0 ? `<button class="btn soft" data-act="card" data-v="${i - 1}">‹ Carte précédente</button>` : '<span></span>'}${i < n - 1 ? `<button class="btn" data-act="card" data-v="${i + 1}">Carte suivante ›</button>` : ''}</div>
    ${review.length ? `<h3 class="sub">À revoir</h3><div class="vocab">${review.map(([x]) => `<span><b>${esc(x.w)}</b> : ${esc(x.fr)}</span>`).join('')}</div>` : ''}`;
}
function renderEx() {
  const ex = findEx(V.id), s = skillOf(ex.id), L = S.lang, list = C[L][s.id], i = list.indexOf(ex);
  S.last[L] = ex.id; save();
  const lib = C[L].lib;
  $('top').innerHTML = `<div class="crumb"><a href="#${L}">Menu</a><span>›</span><a href="#${L}-${s.id}">${s.n}</a><span>›</span><span>${i + 1} / ${list.length}</span></div>
    <div class="hero"><span class="tags"><span class="lvl">${esc(ex.level)}</span><span class="tag">${esc(ex.genre)}</span>${ex.ted ? '<span class="tag">TED</span>' : ''}</span><h1>${esc(ex.title)}</h1><p>${esc(ex.theme)}</p></div>`;
  const body = {reading:renderReading, listening:renderListening, writing:renderWriting, speaking:renderSpeaking, vocabulary:renderVocab}[s.id](ex);
  const prev = list[i - 1], next = list[i + 1];
  $('body').innerHTML = `<div class="main"><aside>
      ${ex.cards ? `<h2>Les mots de la série</h2><div class="vocab">${ex.cards.map(c => `<span><b>${esc(c.w)}</b></span>`).join('')}</div><p class="note">Coche « À revoir » pour les mots inconnus : ils s’affichent sous la carte.</p>` : `<h2>Tournures de l’exercice</h2>${(ex.tn || []).map(k => tnCard(lib[k], k)).join('')}`}
      <h2 style="margin-top:10px">Correction</h2><p class="note">Accents et fautes de frappe signalés sans compter comme fautes. Une erreur isolée dans une phrase longue reste acceptée.</p>${LEGEND}
    </aside><section class="act" aria-live="polite">${body}
      <div class="pager">${prev ? `<a class="btn soft" href="#${prev.id}">‹ ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#${next.id}">${esc(next.title)} ›</a>` : `<a class="btn" href="#${L}-${s.id}">Retour à la liste</a>`}</div>
    </section></div>`;
}
function render() {
  renderStats();
  if (V.view === 'list') renderList(); else if (V.view === 'ex') renderEx(); else renderHome();
  paintPlay(); paintMic();
}
function soft() { const y = window.scrollY; render(); window.scrollTo(0, y); }

/* ============ VÉRIFICATIONS ============ */
function itemOf(id) {
  const m = id.match(/^((?:en|es)-[rlwsv]\d+)-([a-z])(\d*)$/), ex = findEx(m[1]), k = m[2], i = +m[3];
  return {ex, k, i, q: k === 'q' ? ex.questions[i] : k === 'g' ? ex.gaps[i] : k === 'd' ? ex.drills[i] : k === 's' ? ex.shadow[i] : k === 'c' ? ex.cards[i] : k === 'f' ? ex.free : ex.prompt};
}
function check(id) {
  const {ex, k, q} = itemOf(id), lang = S.lang, val = (S.drafts[id] || '').trim(), L = LANG[lang];
  if (k === 'q' && q.t === 'tf') {
    const c = S.drafts[id + '-b'];
    if (!c) { toast('Choisis d’abord vrai ou faux.'); return; }
    const right = (c === 't') === q.a;
    if (!q.quote) { record(id, right ? 'perfect' : 'wrong', fbBox(right ? 'perfect' : 'wrong', `<p>La bonne réponse est <b>${q.a ? L.T : L.F}</b>.</p>${q.why ? `<p>${esc(q.why)}</p>` : ''}`)); soft(); return; }
    const quote = (S.drafts[id + '-q'] || '').trim();
    const Q = toks(q.quote, lang).filter(w => w.length > 2), Uq = new Set(toks(quote, lang).map(strip));
    const cover = Q.length ? Q.filter(w => Uq.has(strip(w))).length / Q.length : 0;
    const v = !right ? 'wrong' : cover >= .6 ? 'perfect' : cover >= .3 ? 'good' : 'close';
    const msg = !right ? `<p>La bonne réponse est <b>${q.a ? L.T : L.F}</b>.</p>` : !quote ? '<p>Bonne réponse, mais il manque la justification : c’est elle qui rapporte les points à l’examen.</p>' : cover < .6 ? '<p>Bonne réponse. Ta citation est incomplète.</p>' : '<p>Bonne réponse, bien justifiée.</p>';
    record(id, v, fbBox(v, msg + `<p><b>Citation :</b> « ${esc(q.quote)} »</p>`));
  } else if (k === 'q' && q.t === 'mcq') {
    const c = S.drafts[id + '-b'];
    if (c == null) { toast('Choisis d’abord une réponse.'); return; }
    const v = +c === q.a ? 'perfect' : 'wrong';
    record(id, v, fbBox(v, `${v === 'wrong' ? `<p>Réponse attendue : <b>${esc(q.o[q.a])}</b></p>` : ''}<p>${esc(q.why || '')}</p>`));
  } else if (k === 'q' && q.t === 'open') {
    if (!val) { toast('Écris d’abord ta réponse.'); return; }
    const hit = ideasCheck(val, q.ideas), n = hit.filter(Boolean).length;
    const v = n >= q.ideas.length && n >= q.need ? 'perfect' : n >= q.need ? 'good' : n ? 'close' : 'wrong';
    record(id, v, fbBox(v, `<ul class="ideas">${q.ideas.map((x, i) => `<li class="${hit[i] ? 'y' : ''}">${esc(x.l)}</li>`).join('')}</ul>
      <p class="alt">Idées attendues : ${q.need} sur ${q.ideas.length}. Ici, on vérifie les idées, pas la langue${SAM ? ' : pour la langue, demande à Claude' : ''}.</p><p><b>Réponse modèle :</b> ${esc(q.model)}</p>`));
  } else if (k === 'q' && q.t === 'perso') {
    const n = wc(val);
    if (n < 5) { toast('Écris d’abord ta réponse.'); return; }
    const used = targetsCheck(val, targetsOf(ex)).filter(Boolean).length;
    const v = n >= q.min && used ? 'perfect' : n >= q.min ? 'good' : 'close';
    record(id, v, fbBox(v, `<p>${n} mots${n < q.min ? ` (au moins ${q.min} attendus)` : ''}. ${used ? 'Tu as réutilisé une tournure de l’exercice.' : 'Essaie de glisser une tournure de la colonne de gauche.'}</p>`));
  } else if (k === 'q' || k === 'd') {
    if (!val) { toast('Écris d’abord ta réponse.'); return; }
    const answers = k === 'q' ? q.a : q.a;
    const r = grade(val, answers, lang, k === 'q');
    record(id, r.v, phraseFB(r, answers));
  } else if (k === 'c') {
    if (!val) { toast('Écris d’abord ta traduction.'); return; }
    const r = grade(val, q.s.a, lang, false);
    const STOP = new Set(['to','the','one','one\'s','a','an','of','el','la','los','las','un','una','de','en','no','ser','estar','dar','con','por','que','have']);
    const keys = toks(q.w, lang).map(strip).filter(w => w.length >= 3 && !STOP.has(w));
    const missKey = r.ops.some(o => (o.k === 'bad' || o.k === 'miss') && keys.some(k => strip(o.t).startsWith(k.slice(0, Math.max(4, k.length - 3)))));
    if (missKey && r.v === 'good') r.v = 'close';
    record(id, r.v, (missKey ? `<p class="note" style="margin-bottom:6px">Le mot de la carte (« ${esc(q.w)} ») doit apparaître dans ta phrase.</p>` : '') + phraseFB(r, q.s.a));
  } else if (k === 's') {
    if (!val) { toast(canMic() ? 'Touche le micro et répète la phrase.' : 'Tape d’abord la phrase.'); return; }
    const r = grade(val, [q], lang, false);
    const tip = r.v === 'perfect' || r.v === 'good' ? '<p>Très bien compris. Réécoute pour caler ton rythme et l’accent de phrase.</p>' : '<p>Les mots soulignés n’ont pas été reconnus : réécoute, articule-les, puis recommence.</p>';
    record(id, r.v, fbBox(r.v, `<p class="diff">${diffHTML(r.ops)}</p>${tip}<p><b>Modèle :</b> ${esc(q)}</p>`));
  } else if (k === 'f' || k === 'p') {
    const text = k === 'f' ? freeText(ex) : val;
    const f = k === 'f' ? q : {min:90, max:220}, targets = targetsOf(ex, k === 'f' ? q.extra : null);
    const n = wc(text), hit = targetsCheck(text, targets).filter(Boolean).length;
    if (n < 15) { toast('Ton texte est encore trop court.'); return; }
    const inRange = n >= f.min * .9 && n <= f.max * 1.15;
    const emptySteps = k === 'f' && q.steps ? q.steps.filter((_, i) => !(S.drafts[ex.id + '-f' + i] || '').trim()).length : 0;
    const v = inRange && hit >= 3 && !emptySteps ? 'perfect' : inRange && hit >= 2 ? 'good' : hit >= 1 || inRange ? 'close' : 'wrong';
    const msg = [`<p>${n} mots (attendu : ${f.min} à ${f.max}). ${hit} tournure${hit > 1 ? 's' : ''} repérée${hit > 1 ? 's' : ''} sur ${targets.length}.</p>`];
    if (emptySteps) msg.push(`<p>${emptySteps} étape${emptySteps > 1 ? 's' : ''} encore vide${emptySteps > 1 ? 's' : ''}.</p>`);
    if (!inRange) msg.push(n < f.min ? '<p>Développe : un exemple concret, une conséquence, une nuance.</p>' : '<p>Resserre : supprime les répétitions et garde tes meilleurs arguments.</p>');
    if (hit < 2) msg.push('<p>Glisse au moins deux structures de la colonne « Tournures de l’exercice ».</p>');
    msg.push(SAM ? '<p class="alt">Cette évaluation porte sur la forme. Pour la grammaire, le vocabulaire et l’argumentation, demande la correction de Claude.</p>' : '<p class="alt">Cette évaluation porte sur la longueur et les tournures, pas sur la grammaire.</p>');
    record(id, v, fbBox(v, msg.join('')));
  }
  soft();
}
function checkGaps() {
  const ex = findEx(V.id); let ok = 0;
  ex.gaps.forEach((g, i) => {
    const id = ex.id + '-g' + i, val = (S.drafts[id] || '').trim();
    if (!val) return;
    const r = grade(val, g.a, S.lang, true), v = r.v === 'perfect' || r.v === 'good' ? r.v : 'wrong';
    if (v !== 'wrong') ok++;
    record(id, v, '');
  });
  toast(ok + ' trou' + (ok > 1 ? 's' : '') + ' juste' + (ok > 1 ? 's' : '') + ' sur ' + ex.gaps.length);
  soft();
}

/* ============ CORRECTION PAR CLAUDE ============ */
async function askClaude(id, kind, btn) {
  const {ex, q} = itemOf(id), box = $(id + '-ai');
  const val = kind === 'free' ? freeText(ex) : (S.drafts[id] || '').trim();
  if (wc(val) < 3) { toast('Écris d’abord ta réponse.'); return; }
  const L = S.lang === 'en' ? 'anglais' : 'espagnol', lib = C[S.lang].lib;
  const task = kind === 'open' ? `Question de compréhension sur le document « ${ex.title} » : « ${q.q} ». Réponse modèle : « ${q.model} ».`
    : kind === 'perso' ? `Question de réaction personnelle sur « ${ex.title} » : « ${q.q} ».`
    : kind === 'free' ? `Sujet de rédaction (${q.min}-${q.max} mots, genre : ${ex.genre}) : « ${q.prompt} ».${q.steps ? ' Plan attendu : ' + q.steps.map(s => s.t).join(' ; ') + '.' : ''}`
    : `Prise de parole orale transcrite automatiquement (ignore la ponctuation et les majuscules, et ne compte pas les petits défauts de transcription comme des fautes) : « ${q.q} ».`;
  const prompt = `Tu es professeur d’${L} pour des lycéens et étudiants francophones qui visent le niveau ${ex.level} et au-delà. Tu es exigeant sur la langue mais bienveillant : distingue les vraies erreurs (grammaire, temps, construction, faux-amis) des détails (frappe, accent), et ne sanctionne pas une formulation correcte simplement différente de la tienne.${kind === 'free' ? ' Évalue aussi la structure, l’argumentation et la richesse du vocabulaire.' : ''}
${task}
Tournures travaillées : ${(ex.tn || []).map(k => lib[k].f).join(' ; ')}.
Production de l’élève :
"""
${val}
"""
Réponds uniquement avec un objet JSON, sans texte autour, de cette forme :
{"note": nombre entier sur 20, "niveau": "A2"|"B1"|"B2"|"C1"|"C2", "bilan": "deux ou trois phrases en français sur le contenu et la langue", "version_corrigee": "le texte de l’élève corrigé, en gardant ses idées et son style", "erreurs": [{"extrait": "passage fautif", "correction": "forme correcte", "explication": "règle courte en français", "gravite": "importante"|"mineure"}], "tournures_reussies": ["structure bien utilisée"], "a_essayer": "une tournure ou expression plus riche à réutiliser, avec un exemple adapté à son texte"}
Au plus 8 erreurs, les plus utiles d’abord.`;
  btn.disabled = true; box.innerHTML = '<p class="note">Claude relit ta production…</p>';
  try {
    const r = await SAM.json(prompt, {modelTier:'default'});
    const E = Array.isArray(r.erreurs) ? r.erreurs : [];
    const html = `<div class="ai"><div class="row" style="justify-content:space-between"><span class="grade">${esc(r.note)}/20</span><span class="lvl">${esc(r.niveau)}</span></div>
      <p>${esc(r.bilan)}</p>
      ${E.length ? `<b>Erreurs</b><ul>${E.map(e => `<li><span class="w-bad">${esc(e.extrait)}</span> <span class="w-fix">${esc(e.correction)}</span>${e.gravite === 'mineure' ? ' <span class="note">(détail)</span>' : ''}<br><span class="note">${esc(e.explication)}</span></li>`).join('')}</ul>` : '<p>Aucune erreur relevée.</p>'}
      ${r.version_corrigee ? `<b>Version corrigée</b><div class="corr">${esc(r.version_corrigee)}</div>` : ''}
      ${Array.isArray(r.tournures_reussies) && r.tournures_reussies.length ? `<p><b>Bien vu :</b> ${r.tournures_reussies.map(esc).join(' · ')}</p>` : ''}
      ${r.a_essayer ? `<p><b>À essayer :</b> ${esc(r.a_essayer)}</p>` : ''}</div>`;
    S.fb[id + '-ai'] = html; box.innerHTML = html;
    const n = +r.note;
    if (n >= 10 && kind !== 'open') record(id, n >= 15 ? 'perfect' : 'good', S.fb[id] || '');
    save();
  } catch(e) {
    box.innerHTML = `<p class="note">${e?.code === 'rate_limited' ? 'Trop de demandes pour le moment, réessaie dans une minute.' : e?.code === 'not_granted' ? 'Correction par Claude refusée.' : 'La correction n’a pas abouti. Réessaie.'}</p>`;
  }
  btn.disabled = false;
}

/* ============ ÉVÉNEMENTS ============ */
let lastField = null;
function liveUpdate(id) {
  if (V.view !== 'ex') return;
  const ex = findEx(V.id);
  if (ex.free && id.startsWith(ex.id + '-f')) { const m = $(ex.id + '-f-meter'); if (m) m.innerHTML = meterHTML(freeText(ex), ex.free, targetsOf(ex, ex.free.extra)); }
  if (ex.prompt && id === ex.id + '-p') { const m = $(id + '-meter'); if (m) m.innerHTML = meterHTML(S.drafts[id] || '', {min:90, max:220}, targetsOf(ex)); }
}
document.addEventListener('focusin', e => { if (e.target.matches('textarea,input[type=text]')) lastField = e.target; });
document.addEventListener('input', e => {
  const t = e.target; if (!t.id) return;
  S.drafts[t.id] = t.value; liveUpdate(t.id); save();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('input[type=text]')) {
    e.preventDefault();
    const card = e.target.closest('.card'), b = card && card.querySelector('[data-act=check],[data-act=gaps]'); if (b) b.click();
  }
});
window.addEventListener('hashchange', route);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'mic') { micToggle(b.dataset.mic, !!b.dataset.append); return; }
  if (a === 'lang') {
    const l = b.dataset.v;
    if (V.view === 'list') go(l + '-' + V.sk); else go(l);
    return;
  }
  if (a === 'lvl') { S.lvl = b.dataset.v; save(); renderList(); return; }
  if (a === 'gloss') { $('glbox').textContent = b.textContent + ' : ' + b.dataset.g; return; }
  if (a === 'pick') { S.drafts[b.dataset.id] = b.dataset.v; save(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
  if (a === 'check') { check(b.dataset.id); return; }
  if (a === 'flip') { flipped[b.dataset.id] = 1; soft(); return; }
  if (a === 'known') { S.known[b.dataset.id] = +b.dataset.v; save(); soft(); return; }
  if (a === 'card') { stopAudio(); S.card[V.id] = +b.dataset.v; save(); soft(); return; }
  if (a === 'gaps') { checkGaps(); return; }
  if (a === 'ai') { askClaude(b.dataset.id, b.dataset.kind, b); return; }
  if (a === 'bank') {
    const f = lastField && document.body.contains(lastField) && lastField.tagName === 'TEXTAREA' ? lastField : document.querySelector('.step textarea, textarea.big');
    if (!f) return;
    const s = f.selectionStart ?? f.value.length, t = b.dataset.t.replace(/…$/, ' ');
    const pre = f.value.slice(0, s), sep = pre && !/\s$/.test(pre) ? ' ' : '';
    f.value = pre + sep + t + f.value.slice(f.selectionEnd ?? s);
    f.focus(); const pos = (pre + sep + t).length; f.setSelectionRange(pos, pos);
    S.drafts[f.id] = f.value; liveUpdate(f.id); save(); return;
  }
  if (a === 'copy') {
    const ex = findEx(V.id);
    navigator.clipboard?.writeText(freeText(ex)).then(() => toast('Texte copié'), () => toast('Copie impossible ici'));
    return;
  }
  const ex = V.view === 'ex' ? findEx(V.id) : null;
  if (a === 'say') { play(b.dataset.play, [{w:'', t:b.dataset.t}], S.rate || 1); return; }
  if (a === 'readtext' && ex) { play(b.dataset.play, ex.paras.map(x => ({w:'', t:x.replace(/\[\[(.+?)\|.+?\]\]/g, '$1')})), S.rate || 1); return; }
  if (a === 'playdlg' && ex) { play(b.dataset.play, ex.lines, S.rate || 1); return; }
  if (a === 'rate') { S.rate = (S.rate || 1) < 1 ? 1 : .8; save(); b.setAttribute('aria-pressed', S.rate < 1); return; }
  if (a === 'trans') { S.showT = !S.showT; save(); document.querySelector('.lines').classList.toggle('hide', !S.showT); b.setAttribute('aria-pressed', S.showT); b.textContent = S.showT ? 'Masquer' : 'Transcription'; return; }
});

/* ============ DÉMARRAGE ============ */
function start(d) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch(e) {}
  if (!saved.xp) { try { const old = JSON.parse(localStorage.getItem('tournures-v1') || 'null'); if (old) saved = {xp:old.xp || 0, days:old.days || [], lang:old.lang || 'en'}; } catch(e) {} }
  const src = d && d.done ? d : saved;
  S = Object.assign(structuredClone(DEF), src);
  route();
  window.claude?.hot?.snapshot?.(() => S);
  const use = window.claude?.use;
  if (use) {
    use('tts').then(t => { if (!t) return; TTS = t;
      t.onLine?.(({id}) => { if (id != null && playing && playing.endsWith('dlg')) hl(+id); });
      t.onState?.(({state}) => { if (state === 'idle' && playing) { playing = null; hl(-1); paintPlay(); } });
      soft(); }).catch(() => {});
    use('dictation').then(x => { if (!x) return; DIC = x;
      x.onPartial(({text}) => micText(text));
      x.onFinal(({text}) => { if (mic) { mic.fin += text + ' '; micText(''); } });
      x.onState(({state}) => { if (state === 'idle') micEnd(); });
      soft(); }).catch(() => {});
    use('sample').then(x => { if (!x) return; SAM = x; soft(); }).catch(() => {});
  }
}
const hot = window.claude?.hot;
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
