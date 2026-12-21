(function () {
  "use strict";

  // Langue et région du lecteur (i18n.js). Le contenu traduit remplace le français avant tout affichage.
  const I18N = window.GeocoI18n || { lang: "fr", locale: "fr-FR", region: "Europe", REGIONS: [], LANGS: { fr: "Français" }, t: (s) => s, applyContent() {}, countryName: (i, f) => f, watch() {}, setLang() {}, setRegion() {}, regionName: (r) => r };
  const LOCALE = I18N.locale;
  const unitSep = I18N.lang === "en" ? "" : " ";
  I18N.applyContent(window.GEOCO);
  if (I18N.lang !== "fr") {
    const ind = window.GEOCO.indicators;
    if (ind && ind.names) {
      ind.namesFr = Object.assign({}, ind.names); // pour la recherche : « Allemagne » trouve aussi « Germany »
      Object.keys(ind.names).forEach((iso) => { ind.names[iso] = I18N.countryName(iso, ind.names[iso]); });
    }
    ((window.GEOCO.conflits && window.GEOCO.conflits.layers) || []).forEach((L) =>
      Object.entries(L.countries).forEach(([iso, d]) => { d.name = I18N.countryName(iso, d.name); }));
  }

  const { dossiers, glossary } = window.GEOCO;
  const news = window.GEOCO.news || [];
  const culture = window.GEOCO.culture || [];
  const focusList = window.GEOCO.focus || [];
  const etudes = window.GEOCO.etudes || { podcast: [], cas: [] };
  const conflits = window.GEOCO.conflits || null;
  const lettres = window.GEOCO.lettres || [];
  const auteur = window.GEOCO.auteur || null;
  const anecdotes = window.GEOCO.anecdotes || [];

  // Pavé « Qui suis-je ? ». compact : version courte pour l'accueil.
  function auteurBlock(compact) {
    if (!auteur) return "";
    const initials = auteur.nom.split(" ").map((w) => w[0]).join("").slice(0, 2);
    const cursus = auteur.cursus ? `<p class="auteur-cursus">${auteur.cursus}</p>` : `<p class="auteur-cursus todo">Mon parcours : à compléter</p>`;
    const texte = compact ? auteur.texte.slice(0, 1) : auteur.texte;
    return `
      <div class="auteur reveal">
        ${auteur.photo ? `<img class="auteur-photo" src="${auteur.photo}" alt="${auteur.nom}">` : `<div class="auteur-photo initials" aria-hidden="true">${initials}</div>`}
        <div class="auteur-body">
          <p class="eyebrow">Qui suis-je ?</p>
          <p class="auteur-role">${auteur.role}</p>
          ${cursus}
          ${texte.map((t) => `<p class="auteur-text">${t}</p>`).join("")}
          <div class="auteur-sign">
            <p class="auteur-name">${auteur.nom}</p>
          </div>
          ${compact ? `<a class="more" href="#/apropos">En savoir plus ›</a>` : ""}
        </div>
      </div>`;
  }
  const podcast = etudes.podcast || [];
  const offre = etudes.offre || { name: "Geonomix+", freeListens: 2 };

  // ---------- Podcast : épisodes offerts, puis abonnement ----------
  // Compté sur l'appareil (pas de compte pour l'instant) : la liste des épisodes déjà écoutés.
  const LISTEN_KEY = "geoco.podcast.listened";
  let listened = [];
  try { listened = JSON.parse(localStorage.getItem(LISTEN_KEY) || "[]"); } catch (e) {}
  // ---------- Geonomix+ (prototype) ----------
  // Accès mémorisé sur l'appareil après un code offert ou l'e-mail d'un proche invité (data/plus.js).
  // Le jour où le paiement et les comptes sont branchés, c'est le serveur qui dira qui est abonné.
  const PLUS = window.GEOCO.plus || { prix: { mensuel: 3.99, annuel: 39.99 }, paiement: {}, codes: [], invites: [] };
  const PLUS_KEY = "geoco.plus";
  let plusState = null;
  try { plusState = JSON.parse(localStorage.getItem(PLUS_KEY) || "null"); } catch (e) {}
  const today = () => new Date().toISOString().slice(0, 10);
  // Interrupteur : "ouvert": true dans data/plus.js ouvre tout le contenu Geonomix+ à tout le monde (pour tester sans abonnement).
  // Pour remettre l'abonnement : node tools/plus.mjs ouvert non.
  const OUVERT = PLUS.ouvert === true;
  const isPlus = () => OUVERT || !!(plusState && (!plusState.jusqua || plusState.jusqua >= today()));
  const plusInfo = () => plusState || (OUVERT ? { label: "Accès ouvert à tous pour l'instant", via: "ouvert" } : null);
  function setPlus(state) {
    plusState = state;
    try { state ? localStorage.setItem(PLUS_KEY, JSON.stringify(state)) : localStorage.removeItem(PLUS_KEY); } catch (e) {}
  }
  async function sha256(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Même règle que tools/plus.mjs.
  const hashCode = (c) => sha256("code:" + String(c).trim().toUpperCase().replace(/\s+/g, ""));
  // Devise des prix (choix de l'auteur, 29 oct. 2026) : l'euro en Europe (et dans les outre-mer français),
  // le dollar canadien au Canada, le dollar américain ailleurs (3,99 € ou 3,99 $). D'après le fuseau horaire, comme la région.
  const DEVISE = (() => {
    let tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (!tz) return "EUR";
    return /^(Europe\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne|Miquelon|St_Barthelemy|Marigot)|Pacific\/(Noumea|Tahiti|Wallis))/.test(tz) ? "EUR"
      : /^(Canada\/|America\/(Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Glace_Bay|Goose_Bay|Whitehorse|Dawson|Dawson_Creek|Fort_Nelson|Creston|Iqaluit|Rankin_Inlet|Resolute|Cambridge_Bay|Inuvik|Yellowknife|Swift_Current|Thunder_Bay|Nipigon|Rainy_River|Atikokan|Blanc-Sablon|Pangnirtung))/.test(tz) ? "CAD" : "USD";
  })();
  // Dollar canadien au Canada (demande de l'auteur, 3 nov. 2026) : ses propres chiffres, dans data/plus.js (devises.CAD).
  const PRIX = (() => {
    const d = (PLUS.devises && PLUS.devises[DEVISE]) || {};
    const F = PLUS.fondateurs || {};
    return { mensuel: d.mensuel || PLUS.prix.mensuel, annuel: d.annuel || PLUS.prix.annuel, fondateur: d.fondateur || F.prix };
  })();
  const euros = (v) => v.toLocaleString(LOCALE, { style: "currency", currency: DEVISE, currencyDisplay: DEVISE === "CAD" ? "symbol" : "narrowSymbol" });

  // ---------- Paiement par RevenueCat (Web Billing, via Stripe) ----------
  // Actif dès qu'une clé publique « rcb_… » est dans data/plus.js (node tools/plus.mjs revenuecat cle …).
  // Chaque appareil a un identifiant anonyme RevenueCat ; c'est RevenueCat qui dit si l'abonnement est actif.
  const RC = (PLUS.revenuecat && PLUS.revenuecat.cle) ? PLUS.revenuecat : null;
  const RC_SDK = "https://cdn.jsdelivr.net/npm/@revenuecat/purchases-js@1.65.0/dist/Purchases.es.js";
  const RC_ID_KEY = "geoco.rc.id";
  let rcReady = null;
  function rcLoad() {
    if (!RC) return Promise.resolve(null);
    if (rcReady) return rcReady;
    rcReady = import(RC_SDK).then(({ Purchases }) => {
      let id = null;
      try { id = localStorage.getItem(RC_ID_KEY); } catch (e) {}
      if (!id) { id = Purchases.generateRevenueCatAnonymousAppUserId(); try { localStorage.setItem(RC_ID_KEY, id); } catch (e) {} }
      // forceEnableWalletMethods (option interne du SDK, lue dans Purchases.es.js 1.65.0) : Apple Pay et Google Pay
      // affichés dès que le navigateur les accepte, même sans carte déjà enregistrée (demande de l'auteur, 3 nov. 2026 :
      // « Apple Pay, absolument »). Une option inconnue serait simplement ignorée.
      return Purchases.configure({ apiKey: RC.cle, appUserId: id, flags: { forceEnableWalletMethods: true } });
    }).catch(() => null);
    return rcReady;
  }
  // Au démarrage : on demande à RevenueCat si l'abonnement est actif (les codes offerts restent valables à côté).
  async function rcSync() {
    const rc = await rcLoad();
    if (!rc) return;
    try {
      const ok = await rc.isEntitledTo(RC.droit || "plus");
      if (ok && !isPlus()) { setPlus({ via: "revenuecat", label: "Abonnement" }); refreshLocks(); }
      else if (!ok && plusState && plusState.via === "revenuecat") { setPlus(null); refreshLocks(); }
    } catch (e) {}
  }
  // Cinématique de bienvenue (bienvenue.js) juste après l'abonnement ou un code valide.
  function welcomePlus() {
    if (!window.GeocoBienvenue) return;
    const st = plusInfo() || {};
    window.GeocoBienvenue.play({
      titre: I18N.t("Bienvenue dans Geonomix+"),
      sous: st.fondateur ? "⭐ " + I18N.t("Membre fondateur") : (st.label ? I18N.t(st.label) : I18N.t("Tout est débloqué.")),
      bouton: I18N.t("C'est parti"),
      passer: I18N.t("Passer"),
    });
  }

  function rcPackage(offerings, kind) {
    const offering = (RC.offre && offerings.all[RC.offre]) || offerings.current;
    const want = RC.paquets && RC.paquets[kind];
    return offering && (offering.availablePackages.find((p) => p.identifier === want) || (kind === "annuel" ? offering.annual : offering.monthly));
  }
  // Page de l'abonnement : remplace les prix écrits dans data/plus.js par ceux de la boutique RevenueCat.
  async function rcPrices() {
    const rc = await rcLoad();
    if (!rc) return;
    try {
      const offerings = await rc.getOfferings({ currency: DEVISE });
      document.querySelectorAll("[data-rc-price]").forEach((el) => {
        const pkg = rcPackage(offerings, el.dataset.rcPrice);
        const prod = pkg && (pkg.webBillingProduct || pkg.rcBillingProduct);
        const txt = prod && prod.currentPrice && prod.currentPrice.formattedPrice;
        if (txt && el.firstChild) el.firstChild.nodeValue = txt;
      });
    } catch (e) {}
  }

  async function rcBuy(kind, msg) {
    const rc = await rcLoad();
    if (!rc) { if (msg) msg.textContent = "Le paiement ne peut pas s'ouvrir ici. Réessaie depuis le site de Geonomix."; return false; }
    try {
      const pkg = rcPackage(await rc.getOfferings({ currency: DEVISE }), kind);
      if (!pkg) { if (msg) msg.textContent = "Cette offre n'est pas encore en vente."; return false; }
      // Formulaire de paiement dans la langue de l'appli (demande implicite de l'auteur, 3 nov. 2026 : il s'affichait en anglais).
      const res = await rc.purchase({ rcPackage: pkg, selectedLocale: I18N.lang });
      if (res && res.customerInfo && res.customerInfo.entitlements.active[RC.droit || "plus"]) {
        setPlus({ via: "revenuecat", label: kind === "annuel" ? "Abonnement annuel" : kind === "fondateurs" ? "Membre fondateur" : "Abonnement mensuel", fondateur: kind === "fondateurs" });
        refreshLocks();
        return true;
      }
    } catch (e) {
      // Fermer la fenêtre de paiement n'est pas une erreur.
      if (e && /cancel/i.test(String(e.errorCode || e.code || e.message || ""))) return false;
      if (msg) msg.textContent = "Le paiement n'a pas abouti. Rien n'a été prélevé.";
    }
    return false;
  }

  // Ce qui est réservé à Geonomix+ : les cours d'approfondissement (plus: true dans data/content.js)
  // et les archives (tous les Focus et études de cas sauf le plus récent). Un aperçu reste gratuit.
  const plusCourse = (d) => !!(d && d.plus);
  const courseLocked = (d) => plusCourse(d) && !isPlus();
  const latestCase = () => [...(window.GEOCO.etudes && window.GEOCO.etudes.cas || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""))[0];
  const caseLocked = (c) => !isPlus() && latestCase() && c.id !== latestCase().id;
  const focusLocked = (f) => !isPlus() && (window.GEOCO.focus || [])[0] !== f;
  // Articles : un sur deux réservé (le 1er de la liste gratuit, le 2e réservé…), sauf si l'article
  // précise lui-même plus: true ou plus: false dans data/culture.js.
  const articlePlus = (c) => { if (typeof c.plus === "boolean") return c.plus; const i = (window.GEOCO.culture || []).indexOf(c); return i % 2 === 1; };
  const articleLocked = (c) => articlePlus(c) && !isPlus();
  // Finance (choix de l'auteur, 31 oct. 2026) : le rideau Finance est compris dans Geonomix+. Aperçu gratuit :
  // la plus récente actu finance et les mots de base de la Bourse ; « Côté marchés » et « Ça s'est déjà passé »
  // sont réservés sur toutes les actus.
  const latestFin = () => (window.GEOCO.news || []).find((x) => x.theme === "fin");
  const finLocked = (n) => !!n && n.theme === "fin" && !isPlus() && latestFin() !== n;
  const plusTag = () => `<span class="plus-tag">🔒 ${offre.name}</span>`;
  function paywall(why) {
    return `
      <section class="wrap">
        <div class="paywall reveal">
          <p class="eyebrow">🔒 ${offre.name}</p>
          <h2>La suite est réservée aux abonnés.</h2>
          <p>${why}</p>
          <div class="actions">
            <a class="pill-btn blue lg" href="#/abonnement">Découvrir ${offre.name} · ${euros(PRIX.mensuel)} / mois</a>
            <a class="pill-btn outline lg" href="#/abonnement">J'ai un code</a>
          </div>
        </div>
      </section>`;
  }

  const freeLeft = () => Math.max(0, offre.freeListens - listened.length);
  const canListen = (ep) => isPlus() || ep.free || listened.includes(ep.id) || freeLeft() > 0;
  function recordListen(id) {
    if (listened.includes(id)) return;
    const ep = podcast.find((e) => e.id === id);
    if (ep && ep.free) return;
    listened.push(id);
    try { localStorage.setItem(LISTEN_KEY, JSON.stringify(listened)); } catch (e) {}
    refreshLocks();
  }
  const lockHTML = () => `
    <div class="ep-lock">
      <p><b>🔒 Réservé aux abonnés ${offre.name}.</b> Tu as écouté tes ${offre.freeListens} épisodes offerts.</p>
      <a class="pill-btn blue" href="#/abonnement">Découvrir ${offre.name}</a>
    </div>`;
  function refreshLocks() {
    document.querySelectorAll(".episode[data-ep]").forEach((el) => {
      const ep = podcast.find((e) => e.id === el.dataset.ep);
      const slot = el.querySelector(".ep-audio");
      if (!ep || !slot || !ep.audio) return;
      const open = canListen(ep);
      if (open && !slot.querySelector("audio")) { slot.innerHTML = `<audio controls preload="none" src="${ep.audio}"></audio>`; bindAudio(el); }
      if (!open && slot.querySelector("audio") && slot.querySelector("audio").paused) slot.innerHTML = lockHTML();
    });
    document.querySelectorAll(".free-left").forEach((el) => { el.innerHTML = freeBanner(); });
  }
  function bindAudio(root) {
    (root || document).querySelectorAll(".episode[data-ep] audio").forEach((a) => {
      if (a.dataset.bound) return;
      a.dataset.bound = "1";
      a.addEventListener("play", () => recordListen(a.closest(".episode").dataset.ep));
    });
  }
  const freeBanner = () => podcast.length ? (isPlus() ? `✓ ${offre.name} actif : tous les épisodes sont ouverts.` : freeLeft() > 0
    ? `🎁 ${offre.freeListens} épisodes offerts : il t'en reste <b>${freeLeft()}</b>. Ensuite, <a href="#/abonnement">${offre.name}</a>.`
    : `Tes épisodes offerts sont écoutés. Tous les épisodes avec <a href="#/abonnement">${offre.name}</a>.`) : "";
  const cases = etudes.cas || [];
  const app = document.getElementById("app");
  const THEMES = { eco: "Économie", geo: "Géopolitique", fin: "Finance", mix: "Éco & Géopo" };

  // ---------- Progression (dossiers lus), gardée sur l'appareil ----------
  const STORE_KEY = "geoco.read";
  let readSet = new Set();
  try { readSet = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || "[]")); } catch (e) {}
  function markRead(id) {
    readSet.add(id);
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...readSet])); } catch (e) {}
  }

  const byId = (list, id) => list.find((x) => x.id === id);
  let homeFilter = "all";

  const formatDate = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  // Les actus de la région du lecteur passent en premier (à date égale).
  const isNear = (n) => n.region === I18N.region;
  // Échelles d'importance (demande de l'auteur, 31 oct. 2026) : à date égale, une actu monte si elle se passe dans la
  // zone du lecteur (Europe, Amérique du Nord, Amérique latine, Asie, Océanie, Moyen-Orient, Afrique), si elle la touche
  // (champ `zones`), si elle a un effet mondial (`impact: "monde"`, ex. Ormuz) ou si elle concerne une grande puissance
  // ou un grand voisin (pour l'Europe : États-Unis, Chine… ; pour l'Amérique latine : États-Unis…). Le reste descend.
  const NEIGHBOURS = { "Europe": ["Amérique du Nord", "Asie"], "Amérique du Nord": ["Europe", "Asie", "Amérique latine"], "Amérique latine": ["Amérique du Nord", "Europe"],
    "Asie": ["Amérique du Nord", "Océanie", "Europe"], "Océanie": ["Asie", "Amérique du Nord"], "Moyen-Orient": ["Europe", "Asie"], "Afrique": ["Europe", "Moyen-Orient"] };
  const POWERS = /États-Unis|Washington|Chine|Pékin|Japon|Tokyo|Inde|New Delhi|Russie|Moscou|Allemagne|Berlin|Royaume-Uni|Londres|Bruxelles|Canada|Ottawa/;
  const zoneAt = (n, g) => {
    const [lng, lat] = g.coords || [0, 0];
    if (n.region === "Amériques") return lat > 24 ? "Amérique du Nord" : "Amérique latine";
    if (n.region === "Asie" && lat < -10 && lng > 110) return "Océanie";
    return n.region;
  };
  const homeZones = (n) => new Set((n.geo && n.geo.length ? n.geo.map((g) => zoneAt(n, g)) : [n.region]).filter(Boolean));
  function relevance(n, Z = I18N.zone || I18N.region) {
    const home = homeZones(n);
    let s = 0;
    if (home.has(Z)) s += 4;
    if ((n.zones || []).includes(Z)) s += 3;
    if (n.impact === "monde") s += 4;
    if ((NEIGHBOURS[Z] || []).some((z) => home.has(z) || (n.zones || []).includes(z))) s += 1;
    if ((n.geo || []).some((g) => POWERS.test(g.name || ""))) s += 1;
    if ((n.level || 1) >= 2) s -= 3; // les brèves passent après les actus principales
    if (isBreaking(n)) s += 10; // « Dernière minute » : en tête du fil
    return s;
  }
  const nearFirst = (list) => list.map((n, i) => [n, i, relevance(n)]).sort((a, b) => (b[0].date > a[0].date) - (b[0].date < a[0].date) || b[2] - a[2] || a[1] - b[1]).map((x) => x[0]);

  // « Dernière minute » (demande de l'auteur, 1er nov. 2026) : actu majeure publiée en cours de journée par les
  // passages de 13 h et 19 h ; champ `breaking: "HH:MM"` (heure de Paris). La pastille reste jusqu'au surlendemain midi (60 h après minuit du jour de l'actu).
  const isBreaking = (n) => !!n.breaking && Date.now() - Date.parse(n.date + "T00:00:00") < 60 * 3600 * 1000;
  // « Mis à jour à HH:MM » (champ `updated`, mis par les passages qui complètent une actu qui évolue).
  const updBadge = (n) => n.updated ? ` · <span class="upd-badge">${I18N.t("Mis à jour à {h}").replace("{h}", I18N.lang === "fr" ? String(n.updated).replace(":", " h ") : n.updated)}</span>` : "";
  const brkBadge = (n, short) => isBreaking(n) ? `<span class="brk-badge"><i aria-hidden="true"></i>${I18N.t("Dernière minute")}${short ? "" : " · " + (I18N.lang === "fr" ? String(n.breaking).replace(":", " h ") : n.breaking)}</span>` : "";

  // Pastille de thème des actus : orange = économie, bleu-violet = géopolitique, les deux couleurs = les deux.
  const themeChip = (t) => `<span class="theme-chip ${t}"><i aria-hidden="true"></i>${THEMES[t]}</span>`;

  function newsCard(n) {
    return `
      <a class="news-card ${n.theme} reveal${isNear(n) ? " near" : ""}" href="#/actu/${n.id}">
        <p class="eyebrow">${brkBadge(n, true)}${themeChip(n.theme)}${isNear(n) ? ` <span class="near-badge">📍 Près de chez toi</span>` : ""}${n.region ? ` · ${n.region}` : ""}${n.deep ? ` · <span class="deep-badge">＋ ${I18N.t("Approfondi")}</span>` : ""}${n.verify ? ` · <span class="verify-badge">⚠️ ${I18N.t("Source à vérifier")}</span>` : ""}${finLocked(n) ? " · " + plusTag() : ""}${episodesFor("news", n.id).length ? ` · <span class="pod-badge">🎙️ En podcast</span>` : ""}</p>
        <h3>${n.title}</h3>
        <p class="summary">${n.summary}</p>
        <span class="more">Comprendre en 2 min ›</span>
      </a>`;
  }

  // Accueil façon Euronews / franceinfo (demande de l'auteur, 30 nov. 2026 : « de l'illustration sur la page
  // d'accueil ») : les 5 premières actus du jour en grille d'images (2 grandes puis 3 plus petites), photo libre
  // si l'actu en a une, sinon son illustration dessinée ; le titre dessous, la légende sur la page de l'actu.
  function homeGrid(list) {
    if (!list.length) return "";
    let prev = "";
    return `<div class="hgrid">${list.map((n, i) => {
      const big = i < 2;
      // L'illustration dessinée est toujours là, sous la photo : si la photo ne charge pas, elle reprend sa place.
      let pic = "";
      if (window.GeocoIllus) {
        const kind = window.GeocoIllus.pick ? window.GeocoIllus.pick(n, prev) : undefined;
        prev = kind || prev;
        pic = `<div class="hg-ill">${window.GeocoIllus.svg(n, kind, false)}</div>`;
      }
      if (n.image && n.image.src) {
        pic += `<img src="${n.image.src}" alt="${(n.image.alt || n.image.caption || "").replace(/"/g, "&quot;")}" loading="${i < 2 ? "eager" : "lazy"}" onerror="this.remove()">`;
      }
      return `<a class="hcard ${big ? "big" : ""} ${n.theme}${isBreaking(n) ? " breaking" : ""}" href="#/actu/${n.id}">
        <div class="hg-pic">${pic}</div>
        <p class="hg-meta">${brkBadge(n, true)}<i class="mc-dot ${n.theme}"></i>${n.region || ""}${finLocked(n) ? ` <span class="plus-lock">🔒</span>` : ""}</p>
        <h3>${n.title}</h3>
      </a>`;
    }).join("")}</div>`;
  }

  // Mosaïque des actus (demande de l'auteur, 30 oct. 2026) : un fil continu de cartes de tailles différentes
  // (grande, haute, de côté, texte seul), chacune avec une illustration tirée de ses chiffres et lieux (illus.js),
  // sans grand titre par jour : la date est une petite mention sur la carte.
  const MOSAIC = ["big", "tall", "tall", "side", "side", "tall", "text", "tall", "side", "tall"];
  function mosaicCard(n, size, kind) {
    // Photo d'illustration si l'actu en a une (demande de l'auteur, 5 nov. 2026 : « des images de bonne qualité
    // comme Euronews, avec la source ») : photo libre (Wikimedia Commons), crédit en petit sur la photo.
    // L'illustration dessinée reste sous la photo : si la photo ne charge pas, elle s'affiche à la place.
    const drawn = size !== "text" && window.GeocoIllus ? window.GeocoIllus.svg(n, kind, size === "side") : "";
    const photo = n.image && n.image.src && size !== "text"
      ? `<div class="mc-ill mc-photo">${drawn}<img src="${n.image.src}" alt="${(n.image.alt || "").replace(/"/g, "&quot;")}" loading="lazy" onerror="this.remove()"></div>` : "";
    const ill = photo || (drawn ? `<div class="mc-ill">${drawn}</div>` : "");
    return `
      <a class="news-card mcard m-${size} ${n.theme}${isNear(n) ? " near" : ""}${isBreaking(n) ? " breaking" : ""}" href="#/actu/${n.id}" data-kind="${size === "text" ? "" : kind}">
        ${ill}
        <div class="mc-body">
          <p class="mc-meta">${brkBadge(n, true)}<i class="mc-dot ${n.theme}" title="${THEMES[n.theme]}"></i>${relDay(n.date)}${n.region ? ` · ${n.region}` : ""}${n.updated ? ` · <span class="upd-badge">${I18N.t("Mis à jour")}</span>` : ""}${n.verify ? ` <span class="verify-badge" title="${I18N.t("Source à vérifier")}">⚠️</span>` : ""}${finLocked(n) ? ` <span class="plus-lock" title="${offre.name}">🔒</span>` : ""}</p>
          <h3>${n.title}</h3>
          ${size === "big" || size === "text" ? `<p class="summary">${n.summary}</p>` : ""}
        </div>
      </a>`;
  }
  function mosaicHTML(list, from = 0) {
    // Jamais la même forme d'illustration que les deux grandes cartes d'avant (demande de l'auteur : varier).
    const seen = [];
    return list.map((n, i) => {
      const size = MOSAIC[(from + i) % MOSAIC.length];
      const kind = window.GeocoIllus ? window.GeocoIllus.pick(n, seen.slice(-2)) : null;
      if (size === "big" || size === "tall") seen.push(kind);
      return mosaicCard(n, size, kind);
    }).join("");
  }

  function cultureTile(c) {
    return `
      <a class="tile ${c.theme}" href="#/articles/${c.id}">
        <div>
          <p class="eyebrow">${c.kind || "Article"} · ${THEMES[c.theme]}${articleLocked(c) ? " · " + plusTag() : ""}</p>
          <h3>${c.title}</h3>
        </div>
        <p class="stat-label">${c.hook}</p>
        <span class="plus" aria-hidden="true">+</span>
      </a>`;
  }

  // Bloc « chiffres » avec sélecteur segmenté, partagé entre dossiers et actus.
  function figuresBlock(figures) {
    return `
      <section class="section center">
        <div class="wrap">
          <h2 class="title reveal">Les chiffres.</h2>
          <div class="reveal">${segmented(figures.map((f, i) => [String(i), f.value]), "0", "fig")}</div>
          <div class="figure-display" id="figure"></div>
        </div>
      </section>`;
  }
  function bindFigures(figures, theme, sources) {
    const box = app.querySelector("#figure");
    function show(i) {
      const f = figures[i];
      const src = f.src && sources && sources[f.src - 1];
      box.innerHTML = `<div class="fade"><div class="bigstat grad ${theme}">${f.value}</div><p>${f.label}</p>
        ${src ? `<p class="fig-src">Source : <a href="${src.url}" target="_blank" rel="noopener">${src.short || src.name}</a></p>` : ""}</div>`;
      app.querySelectorAll("[data-fig]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.fig === String(i)));
    }
    app.querySelectorAll("[data-fig]").forEach((b) => b.addEventListener("click", () => show(Number(b.dataset.fig))));
    show(0);
  }

  // Liste numérotée des sources, en bas de page.
  function sourcesBlock(sources) {
    if (!sources || !sources.length) return "";
    return `
      <section class="section">
        <div class="wrap">
          <p class="eyebrow">Sources</p>
          <ol class="source-list">
            ${sources.map((s, i) => `<li id="src-${i + 1}"><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a></li>`).join("")}
          </ol>
        </div>
      </section>`;
  }

  // Les [n] du texte deviennent « (Nom de la source) », avec un lien vers l'article.
  // Sources discrètes : dans un même bloc (une partie d'article, l'enjeu de la semaine…), chaque source
  // n'est nommée qu'à sa première mention. citeBlock() ouvre un nouveau bloc, citeFree() revient à la normale.
  let citeSeen = null;
  const citeBlock = () => { citeSeen = new Set(); return ""; };
  const citeFree = () => { citeSeen = null; return ""; };
  // Texte sans les [n] (résumés, chiffres clés : la source est donnée dans le texte qui suit).
  const noCite = (text) => cite(text.replace(/\s*\[\d+\]/g, ""), []);
  function cite(text, sources) {
    // Espaces insécables dans les nombres (« 322 544 ») pour qu'ils ne soient jamais coupés en fin de ligne.
    text = text.replace(/(\d) (?=\d{3}\b)/g, "$1\u00a0");
    // ==passage== : mis en relief (surligné).
    text = text.replace(/==(.+?)==/g, '<mark class="hl">$1</mark>');
    return text.replace(/\s*\[(\d+)\]/g, (m, n) => {
      const src = sources && sources[Number(n) - 1];
      if (!src) return "";
      if (citeSeen) { if (citeSeen.has(src.url)) return ""; citeSeen.add(src.url); }
      return ` <a class="cite" href="${src.url}" target="_blank" rel="noopener">(${src.short || src.name})</a>`;
    });
  }

  // Texte d'un paragraphe : première phrase en gras, puis sources citées.
  const para = (text, sources) => cite(leadIn(text), sources);

  // Bloc des visuels interactifs (cartes, graphiques).
  function visualsBlock(visuals, alt) {
    if (!visuals || !visuals.length || !window.GeocoViz) return "";
    return `
      <section class="section ${alt ? "alt" : ""}">
        <div class="wrap">
          <h2 class="title reveal">Voir pour comprendre.</h2>
          <div class="reveal">${window.GeocoViz.html(visuals)}</div>
        </div>
      </section>`;
  }
  const mountVisuals = (visuals) => window.GeocoViz && window.GeocoViz.mountAll(visuals);

  // Photo d'en-tête facultative : { src, alt, credit }.
  // Curseur de défilement au bord droit du globe et de la voiture : on attrape la pastille et on la fait
  // glisser vers le bas ou le haut, la page suit (au lieu de faire tourner la 3D) ; un toucher descend juste
  // après la zone, ou remonte en haut de la zone si on l'a déjà presque quittée (les flèches se retournent).
  const scrollRail = () => `<button type="button" class="scroll-rail" aria-label="Descendre"><span class="rail-thumb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 6l5 5 5-5M7 13l5 5 5-5"/></svg></span></button>`;
  const RAIL_TOP = 72;
  // Progression de la zone (0 = son haut sous la barre, 1 = on l'a quittée) et position du défilement qui y correspond.
  const railP = (host) => Math.min(1, Math.max(0, (RAIL_TOP - host.top) / Math.max(1, host.height - RAIL_TOP)));
  function updateRails() {
    document.querySelectorAll(".scroll-rail").forEach((rail) => {
      if (railDrag && railDrag.rail === rail) return; // pendant le glissé, la pastille suit le doigt
      const p = railP(rail.parentElement.getBoundingClientRect());
      rail.style.setProperty("--rail-p", p.toFixed(3));
      const up = p > 0.5;
      if (rail.classList.contains("up") !== up) {
        rail.classList.toggle("up", up);
        rail.setAttribute("aria-label", I18N.t(up ? "Remonter" : "Descendre"));
      }
    });
  }
  window.addEventListener("scroll", updateRails, { passive: true });
  const glideTo = (y) => {
    // Animation maison : un scroll « smooth » natif est parfois annulé juste après un toucher.
    const from = window.scrollY, dist = y - from, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 600);
      window.scrollTo(0, from + dist * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  // Glisser le curseur. Au doigt, on passe par les évènements tactiles (touchmove bloqué) : sur iPhone et iPad,
  // les évènements « pointer » laissent Safari faire défiler la page en même temps, d'où des sauts.
  // Dès qu'on le touche, le curseur se fige à l'écran ; la pastille reste exactement sous le doigt (27 nov. 2026 :
  // avant, elle avançait 3 fois moins vite que le doigt quand la zone n'était pas encore en haut de l'écran),
  // et la page défile en proportion : pastille en haut = haut de la zone, pastille en bas = juste après la zone.
  let railDrag = null, railDragged = false, railFrame = 0;
  function railStart(rail, y) {
    const track = Math.max(40, rail.clientHeight * 0.68 - 58);
    const host = rail.parentElement.getBoundingClientRect(), r = rail.getBoundingClientRect();
    const s0 = window.scrollY, top = s0 + host.top - RAIL_TOP, end = top + host.height - RAIL_TOP;
    const t0 = railP(host) * track;
    railDrag = { rail, y, s0, t0, track, top: Math.min(top, s0), end: Math.max(end, s0), moved: false, to: s0 };
    railDragged = false;
    Object.assign(rail.style, { position: "fixed", top: r.top + "px", left: r.left + "px", width: r.width + "px", height: r.height + "px", right: "auto", bottom: "auto" });
  }
  function railMove(y) {
    if (!railDrag) return;
    const d = railDrag, dy = y - d.y;
    if (!d.moved && Math.abs(dy) < 6) return;
    d.moved = true;
    d.rail.classList.add("dragging");
    const t = Math.max(0, Math.min(d.track, d.t0 + dy));
    // Vers le bas : de la position de départ jusqu'à la fin de la zone ; vers le haut : jusqu'à son début.
    const to = t >= d.t0
      ? d.s0 + (d.track - d.t0 > 0.5 ? (t - d.t0) / (d.track - d.t0) : 0) * (d.end - d.s0)
      : d.s0 - (d.t0 > 0.5 ? (d.t0 - t) / d.t0 : 0) * (d.s0 - d.top);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    d.to = Math.max(0, Math.min(max, to));
    d.rail.style.setProperty("--rail-p", (t / d.track).toFixed(3));
    const up = t / d.track > 0.5;
    d.rail.classList.toggle("up", up);
    // Une seule mise à jour par image, pour rester fluide.
    if (!railFrame) railFrame = requestAnimationFrame(() => { railFrame = 0; if (railDrag) window.scrollTo(0, railDrag.to); });
  }
  function railEnd() {
    if (!railDrag) return;
    railDragged = railDrag.moved;
    setTimeout(() => { railDragged = false; }, 400);
    railDrag.rail.classList.remove("dragging");
    ["position", "top", "left", "width", "height", "right", "bottom"].forEach((k) => (railDrag.rail.style[k] = ""));
    railDrag = null;
    updateRails();
  }
  document.addEventListener("touchstart", (e) => {
    const rail = e.target.closest && e.target.closest(".scroll-rail");
    if (rail && e.touches.length === 1) railStart(rail, e.touches[0].clientY);
  }, { passive: true });
  document.addEventListener("touchmove", (e) => {
    if (!railDrag) return;
    e.preventDefault();
    railMove(e.touches[0].clientY);
  }, { passive: false });
  document.addEventListener("touchend", railEnd);
  document.addEventListener("touchcancel", railEnd);
  // Souris et stylet.
  document.addEventListener("pointerdown", (e) => {
    const rail = e.pointerType !== "touch" && e.button === 0 && e.target.closest && e.target.closest(".scroll-rail");
    if (!rail) return;
    railStart(rail, e.clientY);
    try { rail.setPointerCapture(e.pointerId); } catch (err) { /* rien */ }
  });
  document.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") railMove(e.clientY); });
  document.addEventListener("pointerup", (e) => { if (e.pointerType !== "touch") railEnd(); });
  document.addEventListener("pointercancel", (e) => { if (e.pointerType !== "touch") railEnd(); });
  document.addEventListener("click", (e) => {
    const rail = e.target.closest && e.target.closest(".scroll-rail");
    if (!rail) return;
    if (railDragged) { railDragged = false; return; }
    const host = rail.parentElement.getBoundingClientRect();
    glideTo(rail.classList.contains("up") ? window.scrollY + host.top - 64 : window.scrollY + host.bottom - 64);
  });

  // Légende sous la photo, comme Euronews ou franceinfo (demande de l'auteur, 30 nov. 2026) : ce qu'on voit,
  // le lieu et la date (champ `caption`), puis le crédit (auteur, licence, « via Wikimedia Commons »).
  function heroImage(img) {
    if (!img) return "";
    const cap = [img.caption, img.credit].filter(Boolean).join(" · ");
    return `<figure class="hero-img reveal"><img src="${img.src}" alt="${(img.alt || img.caption || "").replace(/"/g, "&quot;")}" loading="lazy" onerror="this.closest('figure').remove()">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
  }

  // Façon Apple : la première phrase en blanc et en gras, la suite en gris.
  function leadIn(text) {
    const m = text.match(/^(.{8,140}?[.!?])\s+(.*)$/s);
    return m ? `<strong>${m[1]}</strong> ${m[2]}` : text;
  }

  // ---------- Animations d'apparition au défilement ----------
  let observer = null;
  function watchReveals() {
    if (observer) observer.disconnect();
    const els = app.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); observer.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => observer.observe(el));
  }

  function segmented(items, current, attr) {
    return `<div class="segmented" role="group">
      ${items.map(([k, label]) => `<button class="seg-${k}" data-${attr}="${k}" aria-pressed="${current === k}">${label}</button>`).join("")}
    </div>`;
  }

  // ---------- Accueil ----------
  // ---------- Accueil : le globe, puis le fil ----------
  let currentGlobe = null;

  function dossierTiles() {
    return dossiers
      .filter((d) => homeFilter === "all" || d.theme === homeFilter || (d.theme === "mix" && homeFilter !== "fin"))
      .map((d) => {
        const f = d.figures[0];
        return `
        <a class="tile ${d.theme}" href="#/cours/${d.id}">
          <div>
            <p class="eyebrow">${THEMES[d.theme]} · ${d.minutes} min · ${pisteTag(d)}${readSet.has(d.id) ? ' · <span class="done">Lu</span>' : ""}${courseLocked(d) ? " · " + plusTag() : ""}</p>
            <h3>${d.title}</h3>
          </div>
          <div>
            <div class="stat grad ${d.theme}">${f.value}</div>
            <p class="stat-label">${f.label}</p>
          </div>
          <span class="plus" aria-hidden="true">+</span>
        </a>`;
      }).join("");
  }

  // Bandeau d'infos défilant, comme à la télévision : dernières actus et derniers chiffres.
  function tickerHTML() {
    const items = nearFirst(news.slice(0, 14)).map((n) => {
      const where = (n.geo && n.geo[0] && (n.geo[0].label || n.geo[0].name)) || n.region || "";
      return `<a class="tk-item ${n.theme}" href="#/actu/${n.id}"><b>${where}</b>${n.title}</a>`;
    });
    const nums = ((window.GEOCO.indicators && window.GEOCO.indicators.latest) || []).map((x) =>
      `<a class="tk-item tk-num" href="${x.link}"><b>${x.value}</b>${x.label}</a>`);
    // Anecdotes historiques « Le saviez-vous ? » : une sélection qui change chaque jour.
    const day = Math.floor(Date.now() / 864e5);
    const facts = anecdotes.length ? Array.from({ length: Math.min(5, anecdotes.length) }, (_, k) => anecdotes[(day * 5 + k) % anecdotes.length]) : [];
    const factItems = facts.map((a) => `<a class="tk-item tk-fact" href="#/anecdotes/${a.id}"><b>💡 Le saviez-vous ?</b>${a.text}</a>`);
    // Après chaque groupe de trois actus : un chiffre, puis une anecdote, en alternance.
    const mixed = [];
    let turn = 0;
    items.forEach((it, i) => {
      mixed.push(it);
      if (i % 3 === 2) {
        const extra = (turn++ % 2 === 0 ? nums.shift() : factItems.shift()) || nums.shift() || factItems.shift();
        if (extra) mixed.push(extra);
      }
    });
    const run = mixed.join('<span class="tk-sep" aria-hidden="true">•</span>');
    const secs = Math.max(40, mixed.length * 7);
    return `
      <div class="ticker" role="region" aria-label="Les dernières infos">
        <span class="tk-label">EN CE MOMENT</span>
        <div class="tk-viewport">
          <div class="tk-track" style="animation-duration:${secs}s">
            <div class="tk-run">${run}<span class="tk-sep" aria-hidden="true">•</span></div>
            <div class="tk-run" aria-hidden="true">${run}<span class="tk-sep">•</span></div>
          </div>
        </div>
      </div>`;
  }

  function renderHome() {
    const readCount = dossiers.filter((d) => readSet.has(d.id)).length;
    // « Aujourd'hui » = le dernier jour qui compte au moins 3 actus : une actu seule ajoutée à une date plus récente
    // (dernière minute de la nuit, actu ajoutée à la main) ne doit pas cacher toutes celles de la veille.
    const perDay = {};
    news.forEach((n) => { perDay[n.date] = (perDay[n.date] || 0) + 1; });
    const today = news.length ? (Object.keys(perDay).sort().reverse().find((d) => perDay[d] >= 3) || news[0].date) : null;
    const todays = nearFirst(news.filter((n) => n.date >= today));
    // Sur le globe : toutes les actus des deux dernières semaines (plus de points partout dans le monde).
    const weekAgo = today ? new Date(new Date(today + "T12:00:00") - 15 * 864e5).toISOString().slice(0, 10) : null;
    const onGlobe = news.filter((n) => n.geo && n.geo.length && (!weekAgo || n.date >= weekAgo));

    app.innerHTML = `
      <section class="globe-hero" aria-label="Globe de l'actualité">
        <div class="globe" id="globe"></div>
        <div class="globe-overlay">
          <p class="eyebrow">${today ? formatDate(today) : "Geonomix"}</p>
          <h1 class="headline">Le monde, <span class="grad mix">aujourd'hui.</span></h1>
          <p class="globe-hint"><span class="hint-long">${onGlobe.length} actus des deux dernières semaines. Touche un point lumineux pour comprendre ce qui s'y passe.</span><span class="hint-short">${onGlobe.length} actus · touche un point lumineux</span></p>
          <form class="globe-search" role="search" autocomplete="off">
            <svg class="gs-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
            <input type="search" class="gs-input" enterkeyhint="search" aria-label="${I18N.t("Chercher un pays ou un événement")}" placeholder="${I18N.t("Un pays ou un événement (ex. Canada, pétrole)")}">
            <div class="gs-suggest" role="listbox" hidden></div>
          </form>
        </div>
        <div class="globe-fallback">
          ${onGlobe.map((n) => `<a class="tagpill" href="#/actu/${n.id}">${n.geo[0].name} · ${n.title}</a>`).join("")}
        </div>
        <div class="globe-sheet" hidden></div>
        <div class="swipe-band l" aria-hidden="true"></div><div class="swipe-band r" aria-hidden="true"></div>
        ${scrollRail()}
        <a class="scroll-hint" href="#/" data-scroll="feed"><span>Toute l'actu</span><span class="arrow" aria-hidden="true">↓</span></a>
        ${tickerHTML()}
      </section>

      <div id="feed"></div>
      ${todays.length ? `
      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">L'actu du jour</p>
          <h2 class="title reveal">Aujourd'hui.</h2>
          <p class="near-note reveal">📍 En premier : les actus de ta région, <b>${I18N.regionName(I18N.region)}</b>. <a href="#/reglages">Changer</a></p>
          ${homeGrid(todays.slice(0, 5))}
          ${lettreCard()}
          ${todays.slice(5).map(newsCard).join("")}
          <p class="reveal" style="margin-top:20px"><a href="#/actu">Toutes les actus ›</a></p>
        </div>
      </section>` : ""}

      ${auteur ? `<section class="section alt" id="qui"><div class="wrap">${auteurBlock(true)}</div></section>` : ""}


      ${focusList.length ? `
      <section class="section alt">
        <div class="wrap">
          <p class="eyebrow reveal">Focus industrie · ${focusList[0].week}</p>
          <h2 class="title reveal">${focusList[0].industry}.</h2>
          <a class="news-card eco reveal focus-teaser" href="#/focus/${focusList[0].id}">
            <h3>${focusList[0].title}</h3>
            ${focusList[0].weekly ? `<p class="badge">${focusList[0].weekly.label}</p><p class="teaser-q">${focusList[0].weekly.question}</p>` : ""}
            <p class="summary">${focusList[0].hook}</p>
            <span class="more">Explorer en 3D ›</span>
          </a>
        </div>
      </section>` : ""}

      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">Comprendre les enjeux</p>
          <h2 class="title reveal">Cours.</h2>
          <div class="reveal">${segmented([["all", "Tout"], ["eco", "Économie"], ["geo", "Géopolitique"], ["fin", "Finance"]], homeFilter, "filter")}</div>
          <div class="carousel" id="dossier-tiles">${dossierTiles()}</div>
          <p class="reveal" style="margin-top:20px"><a href="#/cours">Tous les cours ›</a></p>
        </div>
      </section>

      ${culture.length ? `
      <section class="section alt">
        <div class="wrap">
          <p class="eyebrow reveal">Analyses et recherches</p>
          <h2 class="title reveal">Articles.</h2>
          <p class="copy reveal">Les sujets dont on parle peu, mais qui expliquent beaucoup.</p>
          <div class="carousel">${culture.map(cultureTile).join("")}</div>
          <p class="reveal" style="margin-top:20px"><a href="#/articles">Tous les articles ›</a></p>
        </div>
      </section>` : ""}

      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">À toi de jouer</p>
          <h2 class="title reveal">Teste-toi.</h2>
          <div class="grid-2">
            <a class="panel mix reveal play" href="#/quiz/tout">
              <p class="eyebrow">Le grand quiz</p>
              <p>${dossiers.reduce((k, d) => k + d.quiz.length, 0)} questions sur tout ce qu'il faut savoir.</p>
              <span class="pill-btn blue">Jouer</span>
            </a>
            <div class="panel geo reveal">
              <p class="eyebrow">Ta progression</p>
              <div class="bigstat grad mix">${readCount}/${dossiers.length}</div>
              <p class="bigstat-label">dossiers lus</p>
              <div class="bar"><div style="width:${(readCount / dossiers.length) * 100}%"></div></div>
            </div>
          </div>
          <a class="panel eco reveal play duel-panel" href="duel.html" style="margin-top:20px">
            <p class="eyebrow">Geonomix Duel</p>
            <p>Avant ou après ? Affronte un ami sur des dates surprenantes, et relève le défi du jour.</p>
            <span class="pill-btn blue">Lancer un duel</span>
          </a>
          <div class="group reveal" style="margin-top:20px">
            <a class="row" href="#/lexique">
              <div class="row-main"><div class="row-title">Lexique</div><div class="row-sub">${glossary.length} mots de l'actu, expliqués</div></div>
              <span class="chev" aria-hidden="true">›</span>
            </a>
            <a class="row" href="#/chiffres">
              <div class="row-main"><div class="row-title">Les chiffres du monde</div><div class="row-sub">Inflation, chômage et croissance sur un globe</div></div>
              <span class="chev" aria-hidden="true">›</span>
            </a>
            <a class="row" href="#/quiz">
              <div class="row-main"><div class="row-title">Quiz par dossier</div><div class="row-sub">Vérifie ce que tu as retenu</div></div>
              <span class="chev" aria-hidden="true">›</span>
            </a>
          </div>
        </div>
      </section>
    `;

    app.querySelectorAll("[data-filter]").forEach((btn) =>
      btn.addEventListener("click", () => {
        homeFilter = btn.dataset.filter;
        app.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
        app.querySelector("#dossier-tiles").innerHTML = dossierTiles();
      })
    );

    app.querySelector("[data-scroll]").addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("feed").scrollIntoView({ behavior: "smooth" });
    });

    const tk = app.querySelector(".ticker");
    if (tk) {
      // Défilement automatique qu'on peut reprendre au doigt : on fait glisser le bandeau dans
      // les deux sens pour relire une info, on touche une info pour l'ouvrir ; il repart tout seul ensuite.
      const vp = tk.querySelector(".tk-viewport");
      const run = tk.querySelector(".tk-run");
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let pos = 0, last = 0, holdUntil = 0, hover = false;
      const SPEED = 45; // pixels par seconde
      const hold = (ms) => { holdUntil = performance.now() + ms; };
      // Deux copies des infos à la suite : arrivé au bout d'une copie (dans un sens ou dans l'autre), on saute d'une copie.
      const wrap = () => {
        const w = run.offsetWidth;
        if (w && vp.scrollLeft >= w) vp.scrollLeft -= w;
        else if (w && vp.scrollLeft <= 0) vp.scrollLeft += w;
      };
      vp.addEventListener("pointerdown", () => hold(4000), { passive: true });
      vp.addEventListener("touchstart", () => hold(4000), { passive: true });
      vp.addEventListener("touchend", () => hold(2500), { passive: true });
      vp.addEventListener("wheel", () => hold(2500), { passive: true });
      // Un défilement qui ne vient pas de l'animation (écart avec la position prévue) vient du doigt.
      vp.addEventListener("scroll", () => { if (Math.abs(vp.scrollLeft - Math.floor(pos)) > 3) { hold(2500); wrap(); pos = vp.scrollLeft; } }, { passive: true });
      tk.addEventListener("mouseenter", () => { hover = true; });
      tk.addEventListener("mouseleave", () => { hover = false; });
      // Fluidité (27 nov. 2026) : le défilement ne connaît que des pixels entiers, donc à 45 px/s il avançait par
      // à-coups ; on défile de la partie entière et on décale le reste (moins d'un pixel) par transform.
      // La largeur d'une copie est mise en cache (la relire à chaque image forçait un recalcul de la page).
      const track = tk.querySelector(".tk-track");
      let w = run.offsetWidth;
      window.addEventListener("resize", () => { w = run.offsetWidth; }, { passive: true });
      let frac = 0;
      const step = (t) => {
        if (!document.body.contains(tk)) return;
        const dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
        last = t;
        if (!reduce && !hover && t > holdUntil && !document.hidden) {
          pos += SPEED * dt;
          if (w && pos >= w) pos -= w;
          const whole = Math.floor(pos);
          if (vp.scrollLeft !== whole) vp.scrollLeft = whole;
          const f = pos - whole;
          if (Math.abs(f - frac) > 0.01) { frac = f; track.style.transform = `translate3d(${-f}px,0,0)`; }
        } else if (frac) { frac = 0; track.style.transform = ""; }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      // Quand on descend vers les actus, le bandeau reste accroché en haut, sous la barre de menu.
      const hero = app.querySelector(".globe-hero");
      const stick = () => {
        if (!document.body.contains(tk)) return window.removeEventListener("scroll", stick);
        const nav = document.querySelector(".navbar-inner");
        const top = nav ? nav.getBoundingClientRect().bottom + 6 : 0;
        const stuck = hero.getBoundingClientRect().bottom - tk.offsetHeight <= top;
        tk.classList.toggle("stuck", stuck);
        tk.style.top = stuck ? top + "px" : "";
      };
      window.addEventListener("scroll", stick, { passive: true });
      stick();
    }
    // Le globe 3D se met en route derrière l'écran d'ouverture, avant que l'animation démarre
    // (intro.js attend « geoco:home-ready ») : ni l'animation ni l'appli ne saccadent ensuite.
    // Prêt = la Terre est dessinée une première fois (shaders compilés, image envoyée à la carte graphique).
    const homeReady = () => dispatchEvent(new Event("geoco:home-ready"));
    // Fond d'espace derrière le globe (iPad et ordinateur), si le lecteur en a choisi un (#/fond/…).
    if (window.GeocoEspace) { try { window.GeocoEspace.mount(app.querySelector(".globe-hero")); } catch (e) {} }
    mountHomeGlobe(onGlobe).finally(() => {
      let n = 0;
      const wait = () => {
        let ok = true;
        try { const m = currentGlobe && currentGlobe.world.globeMaterial().map; ok = !currentGlobe || (m && m.image && m.image.complete); } catch (e) {}
        if (!ok && n++ < 40) return setTimeout(wait, 100);
        requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(() => {
          // Le globe ne tourne pas sous l'écran d'ouverture (il prendrait des images à l'animation).
          const w = document.getElementById("intro") && currentGlobe && currentGlobe.world;
          if (w) { try { w.pauseAnimation(); } catch (e) {} addEventListener("geoco:intro-done", () => { try { w.resumeAnimation(); } catch (e) {} }, { once: true }); }
          homeReady();
        }, 80)));
      };
      wait();
    });
  }

  // ---------- Recherche sur le globe de l'accueil ----------
  // On tape un pays ou un événement. Pays : son nom glisse de la barre jusqu'au globe, la caméra file vers lui,
  // il monte en relief au premier plan et ses actus apparaissent ville par ville (points lumineux à toucher).
  // Événement : les actus qui en parlent, et un toucher amène sur leur point.
  const foldS = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’'`-]/g, " ").replace(/\s+/g, " ").trim();
  let countryIdx = null;
  function countriesIndex() {
    if (countryIdx) return countryIdx;
    const feats = (window.GEOCO_COUNTRIES && window.GEOCO_COUNTRIES.features) || [];
    const iso2 = window.GEOCO_ISO2 || {}, indNames = (window.GEOCO.indicators && window.GEOCO.indicators.names) || {};
    let dn = null, dnFr = null;
    try { dn = new Intl.DisplayNames([I18N.lang || "fr"], { type: "region" }); dnFr = new Intl.DisplayNames(["fr"], { type: "region" }); } catch (e) {}
    const EXTRA = { US: ["usa", "amerique", "etats unis"], GB: ["royaume uni", "angleterre", "uk"], AE: ["emirats", "eau"], CD: ["rdc", "congo kinshasa"], CG: ["congo brazzaville"], KR: ["coree du sud", "coree"], KP: ["coree du nord"], CZ: ["tchequie", "republique tcheque"], MM: ["birmanie", "myanmar"], NL: ["pays bas", "hollande"], CI: ["cote d ivoire"], SA: ["arabie saoudite", "arabie"], RU: ["russie"], TW: ["taiwan"] };
    countryIdx = feats.map((f) => {
      const a2 = iso2[String(Number(f.id))] || iso2[f.id] || "";
      const name = (a2 && dn && dn.of(a2)) || indNames[String(Number(f.id))] || f.properties.name;
      const keys = [name, f.properties.name, a2 && dnFr && dnFr.of(a2), indNames[String(Number(f.id))], ...(EXTRA[a2] || [])].filter(Boolean).map(foldS);
      const flag = /^[A-Z]{2}$/.test(a2) ? String.fromCodePoint(...[...a2].map((c) => 127397 + c.charCodeAt(0))) : "🌍";
      return { f, id: String(Number(f.id)), a2, name, keys: [...new Set(keys)], flag, news: [], related: [] };
    });
    // Rattache chaque actu à ses pays : le lieu tombe dans le pays, ou le nom du pays est dans le lieu ou le titre.
    const contains = window.GeocoGlobe && window.GeocoGlobe.contains;
    // Chaque pays garde, pour chaque actu, seulement les lieux qui sont chez lui (sinon un point au centre du pays).
    news.forEach((n) => {
      const hit = new Map();
      // Dans le pays, chaque point porte le nom de sa ville (« Washington » plutôt que « États-Unis »).
      const add = (x, g) => { if (!hit.has(x)) hit.set(x, []); if (g) hit.get(x).push(Object.assign({}, g, { label: g.name.split(",")[0].trim() })); };
      (n.geo || []).forEach((g) => {
        const c = contains && countryIdx.find((x) => contains(x.f, g.coords[0], g.coords[1]));
        if (c) add(c, g);
        const gn = foldS(g.name);
        countryIdx.forEach((x) => { if (x !== c && x.keys.some((k) => k.length > 3 && gn.includes(k))) add(x, null); });
      });
      hit.forEach((geos, x) => x.news.push(Object.assign({}, n, { geo: geos })));
      // Ailleurs, mais ça le concerne : le pays est cité dans le titre, le résumé ou l'explication.
      const body = " " + foldS([n.title, n.summary, ...(n.points || []), ...(n.why || [])].join(" ")) + " ";
      countryIdx.forEach((x) => { if (!hit.has(x) && x.keys.some((k) => k.length > 3 && body.includes(" " + k + " "))) x.related.push(n); });
    });
    return countryIdx;
  }

  // Régions cherchables (une région → les mots qui la désignent : sa capitale, ses grandes villes).
  const REGIONS_OF = { "Québec": ["quebec", "montreal", "laval", "gatineau"], "Ontario": ["ontario", "toronto", "ottawa"], "Catalogne": ["catalogne", "catalunya", "barcelone"],
    "Bavière": ["baviere", "munich"], "Écosse": ["ecosse", "edimbourg", "glasgow"], "Californie": ["californie", "los angeles", "san francisco", "silicon valley"], "Texas": ["texas", "houston", "corpus christi", "austin"],
    "Kurdistan": ["kurdistan", "erbil"], "Cisjordanie": ["cisjordanie", "ramallah"], "Sibérie": ["siberie"], "Donbass": ["donbass", "donetsk", "louhansk"], "Crimée": ["crimee", "sebastopol"] };
  function globeSearch(globe, { hero, el }) {
    const form = hero.querySelector(".globe-search");
    if (!form) return;
    const input = form.querySelector(".gs-input"), box = form.querySelector(".gs-suggest");
    let results = [];
    const dateShort = (d) => new Date(d + "T12:00:00").toLocaleDateString(LOCALE, { day: "numeric", month: "short" });

    // Villes et régions (demande de l'auteur, 31 oct. 2026 : « je cherche Montréal, ça m'emmène au Canada ») : chaque lieu
    // des actus (« Montréal » de « Montréal, Canada ») et quelques régions connues deviennent cherchables ; on ouvre alors
    // la recherche précise sur ce lieu, pas la page du pays.
    const textOf = (n) => foldS([n.title, n.summary, ...(n.points || []), ...(n.geo || []).map((g) => g.name)].join(" "));
    let placeIdx = null;
    function placesIndex() {
      if (placeIdx) return placeIdx;
      const m = new Map();
      news.forEach((n) => (n.geo || []).forEach((g) => {
        const parts = String(g.name || "").split(",").map((x) => x.trim()).filter(Boolean);
        if (parts.length < 2) return;
        const city = parts[0], key = foldS(city);
        if (!m.has(key)) m.set(key, { name: city, country: parts[parts.length - 1], keys: [key] });
      }));
      Object.entries(REGIONS_OF).forEach(([name, keys]) => { const k = foldS(name); if (!m.has(k)) m.set(k, { name, country: "", keys: keys.map(foldS) }); else m.get(k).keys.push(...keys.map(foldS)); });
      placeIdx = [...m.values()].map((p) => Object.assign(p, { count: news.filter((n) => p.keys.some((k) => textOf(n).includes(k))).length })).filter((p) => p.count);
      return placeIdx;
    }

    function suggest() {
      const q = foldS(input.value);
      if (q.length < 2) { box.hidden = true; results = []; return; }
      const idx = countriesIndex();
      const countries = idx.filter((c) => c.keys.some((k) => k.startsWith(q) || (q.length > 3 && k.includes(q))))
        .sort((a, b) => (b.keys.some((k) => k.startsWith(q)) - a.keys.some((k) => k.startsWith(q))) || (b.news.length + b.related.length) - (a.news.length + a.related.length)).slice(0, 4);
      const words = q.split(" ").filter((w) => w.length > 1);
      const events = news.filter((n) => { const t = foldS(n.title + " " + n.summary + " " + (n.geo || []).map((g) => g.name).join(" ")); return words.every((w) => t.includes(w)); }).slice(0, 5);
      const cityHits = placesIndex().filter((p) => p.keys.some((k) => k.startsWith(q) || (q.length > 3 && k.includes(q)))
        && !countries.some((c) => c.keys.includes(foldS(p.name)))).slice(0, 3);
      results = [...cityHits.map((p) => ({ kind: "place", p })), ...countries.map((c) => ({ kind: "country", c })), ...events.map((n) => ({ kind: "news", n }))];
      // Rien dans l'appli : on propose la recherche dans l'actualité du web.
      results.push({ kind: "web", q: input.value.trim() });
      box.innerHTML = results.length ? results.map((r, i) => r.kind === "place"
        ? `<button type="button" class="gs-item" data-i="${i}" role="option"><span class="gs-flag">📍</span><span class="gs-main"><b>${r.p.name}</b><small>${I18N.t("{n} actus").replace("{n}", r.p.count)}${r.p.country ? ` · ${r.p.country}` : ""}</small></span><span class="gs-go">›</span></button>`
        : r.kind === "web"
        ? `<a class="gs-item gs-web" data-i="${i}" role="option" href="https://news.google.com/search?q=${encodeURIComponent(r.q)}&hl=${I18N.lang || "fr"}" target="_blank" rel="noopener"><span class="gs-flag">🌐</span><span class="gs-main"><b>${I18N.t("Chercher « {q} » dans l'actualité du web").replace("{q}", r.q.replace(/</g, "&lt;"))}</b><small>${I18N.t("Ouvre Google Actualités dans un nouvel onglet")}</small></span><span class="gs-go">↗</span></a>`
        : r.kind === "country"
        ? `<button type="button" class="gs-item" data-i="${i}" role="option"><span class="gs-flag">${r.c.flag}</span><span class="gs-main"><b>${r.c.name}</b><small>${r.c.news.length + r.c.related.length ? I18N.t("{n} actus").replace("{n}", r.c.news.length + r.c.related.length) : I18N.t("Pas d'actu récente")}</small></span><span class="gs-go">›</span></button>`
        : `<button type="button" class="gs-item news ${r.n.theme}" data-i="${i}" role="option"><span class="gs-flag">📰</span><span class="gs-main"><b>${r.n.title}</b><small>${(r.n.geo && r.n.geo[0] && r.n.geo[0].name) || ""} · ${dateShort(r.n.date)}</small></span><span class="gs-go">›</span></button>`).join("")
        : `<p class="gs-none">${I18N.t("Rien trouvé. Essaie un pays (Canada, Ghana…) ou un mot (pétrole, taux…).")}</p>`;
      box.hidden = false;
    }

    // Le nom choisi « glisse » de la barre vers le globe pendant que la caméra part.
    function fly(text) {
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const from = input.getBoundingClientRect(), to = el.getBoundingClientRect();
      const chip = document.createElement("div");
      chip.className = "gs-fly"; chip.textContent = text;
      document.body.appendChild(chip);
      const x0 = from.left + from.width / 2, y0 = from.top + from.height / 2;
      const x1 = to.left + to.width / 2, y1 = to.top + to.height * 0.42;
      chip.style.left = x0 + "px"; chip.style.top = y0 + "px";
      const a = chip.animate([
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1, filter: "blur(0)" },
        { transform: `translate(calc(-50% + ${(x1 - x0) * 0.6}px), calc(-50% + ${(y1 - y0) * 0.75}px)) scale(1.15)`, opacity: 1, offset: 0.6 },
        { transform: `translate(calc(-50% + ${x1 - x0}px), calc(-50% + ${y1 - y0}px)) scale(.4)`, opacity: 0, filter: "blur(4px)" },
      ], { duration: 1100, easing: "cubic-bezier(.45,0,.2,1)" });
      a.onfinish = () => chip.remove();
    }

    // Pays choisi : son nom glisse vers le globe, puis sa page s'ouvre (le globe y zoome sur lui).
    function pickCountry(c) {
      box.hidden = true; input.blur();
      fly(`${c.flag} ${c.name}`);
      setTimeout(() => { location.hash = "#/pays/" + c.id; }, 350);
    }

    // Ville ou région : la recherche précise sur ce lieu (ses actus d'abord, puis le pays).
    function pickPlace(p) {
      box.hidden = true; input.blur();
      fly(`📍 ${p.name}`);
      setTimeout(() => { location.hash = "#/recherche/" + encodeURIComponent(p.name); }, 350);
    }

    function pickNews(n) {
      box.hidden = true; input.blur();
      const g = n.geo && n.geo[0];
      const p = g && globe.places.find((x) => x.items.some((it) => it.news.id === n.id));
      if (!p) { location.hash = "#/actu/" + n.id; return; }
      fly(g.label || g.name);
      globe.focus(p);
    }

    input.addEventListener("input", suggest);
    input.addEventListener("focus", () => { if (input.value) suggest(); });
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".gs-item");
      if (!b) return;
      const r = results[Number(b.dataset.i)];
      if (r.kind === "web") return;
      r.kind === "place" ? pickPlace(r.p) : r.kind === "country" ? pickCountry(r.c) : pickNews(r.n);
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      suggest();
      const r = results[0];
      if (r && r.kind !== "web") r.kind === "place" ? pickPlace(r.p) : r.kind === "country" ? pickCountry(r.c) : pickNews(r.n);
    });
    document.addEventListener("pointerdown", (e) => { if (!form.contains(e.target)) box.hidden = true; });
  }

  async function mountHomeGlobe(items) {
    const el = app.querySelector("#globe");
    const hero = app.querySelector(".globe-hero");
    const sheet = app.querySelector(".globe-sheet");
    if (!el || !window.GeocoGlobe) return hero && hero.classList.add("no-webgl");

    const { openSheet } = globeSheet(hero, sheet, () => currentGlobe && currentGlobe.reset());
    // Téléphone : le globe commence sous la barre de recherche, avec un peu d'air (avant, il passait dessous).
    const ov = hero.querySelector(".globe-overlay");
    if (ov && hero.clientWidth < 600) {
      const top = Math.round(ov.offsetTop + ov.offsetHeight + 12);
      el.style.top = top + "px";
      const rail = hero.querySelector(".scroll-rail");
      if (rail) rail.style.top = top + "px";
      // Globe plus petit sur téléphone (demande de l'auteur, 8 déc. 2026 : « qu'il ne gêne pas pour descendre ») :
      // la page d'accueil ne fait plus tout l'écran ; on voit la suite dessous et on descend en touchant ailleurs.
      // Le globe n'occupe plus que le carré de la Terre : tout autour (côtés, dessous), le doigt fait défiler la page.
      const g = Math.round(Math.min(hero.clientWidth * 0.8, 340));
      Object.assign(el.style, { width: g + "px", height: g + "px", left: "50%", right: "auto", bottom: "auto", marginLeft: -g / 2 + "px" });
      hero.classList.add("phone-globe");
      hero.style.height = (top + g + 70) + "px";
      hero.style.minHeight = "0";
      if (rail) rail.style.bottom = "auto", rail.style.height = g + "px";
    }

    try {
      currentGlobe = await window.GeocoGlobe.mount(el, items, { onOpen: openSheet, region: I18N.region });
    } catch (e) {
      currentGlobe = null;
    }
    if (!currentGlobe) { hero.classList.add("no-webgl"); return; }
    globeSearch(currentGlobe, { hero, el });
    pauseOffscreen(hero);
  }

  // Volet d'actus qui s'ouvre quand on touche un point du globe (accueil et page d'un pays).
  function globeSheet(hero, sheet, onClose) {
    // Un toucher ailleurs que sur une actu (globe, fond du volet, reste de la page) referme le volet,
    // pour pouvoir manipuler le globe librement (demande de l'auteur, 31 oct. 2026).
    const outside = (e) => {
      if (sheet.hidden || !document.body.contains(sheet)) return document.removeEventListener("click", outside, true);
      if (e.target.closest(".sheet-item, .globe-pin, .globe-zoom")) return;
      closeSheet();
    };
    function closeSheet() {
      document.removeEventListener("click", outside, true);
      sheet.hidden = true;
      hero.classList.remove("sheet-open");
      if (onClose) onClose();
    }
    function openSheet(place) {
      const multi = place.names.length > 1;
      sheet.innerHTML = `
        <div class="sheet-head">
          <p class="eyebrow">${place.title}</p>
          <button class="sheet-close" aria-label="Fermer">×</button>
        </div>
        ${place.empty ? `<p class="summary sheet-empty">${place.empty}</p>` : ""}
        ${place.items.map(({ news: n, place: where }) => `
          <a class="sheet-item" href="#/actu/${n.id}">
            <p class="sheet-place">${multi ? `${where} · ` : ""}${new Date(n.date + "T12:00:00").toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long" })}</p>
            <h3>${n.title}</h3>
            <p class="summary">${n.summary}</p>
            <span class="more">Lire l'article ›</span>
          </a>`).join("")}`;
      sheet.hidden = false;
      hero.classList.add("sheet-open");
      sheet.querySelector(".sheet-close").addEventListener("click", closeSheet);
      document.removeEventListener("click", outside, true);
      setTimeout(() => { if (!sheet.hidden) document.addEventListener("click", outside, true); }, 0);
    }
    return { openSheet, closeSheet };
  }

  function pauseOffscreen(hero) {
    // Le globe ne tourne que lorsqu'il est visible : économise la batterie.
    // On garde une référence à CE globe : après un changement de page, l'observateur s'arrête
    // au lieu de mettre en pause le globe d'une autre page.
    const homeGlobe = currentGlobe;
    if (homeGlobe && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(([entry]) => {
        if (currentGlobe !== homeGlobe || !document.body.contains(hero)) return io.disconnect();
        entry.isIntersecting ? (!document.getElementById("intro") && homeGlobe.world.resumeAnimation()) : homeGlobe.world.pauseAnimation();
      });
      io.observe(hero);
    }
  }

  // ---------- Page d'un pays (#/pays/<code ISO numérique>) ----------
  // En haut, le globe zoomé sur le pays en relief, ses actus en points lumineux ville par ville ; dessous,
  // ses actus rangées par jour (aujourd'hui, hier, il y a 2 jours…), puis celles d'ailleurs qui le concernent,
  // et ses derniers chiffres. Les longues listes s'affichent par paquets (« Voir plus »).
  const relDay = (d) => {
    const n = Math.round((Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(d)) / 864e5);
    return n <= 0 ? I18N.t("Aujourd'hui") : n === 1 ? I18N.t("Hier") : n < 7 ? I18N.t("Il y a {n} jours").replace("{n}", n) : formatDate(d);
  };
  function dayGroups(list, key) {
    const seen = new Set(), uniq = list.filter((n) => !seen.has(n.id) && seen.add(n.id)).sort((a, b) => (a.date < b.date ? 1 : -1));
    const days = [...new Set(uniq.map((n) => n.date))];
    let shown = 0;
    const html = days.map((d) => {
      const items = uniq.filter((n) => n.date === d);
      const block = `<div class="day-group${shown >= 5 ? " later" : ""}" ${shown >= 5 ? "hidden" : ""} data-more="${key}">
          <p class="day-label">${relDay(d)}${relDay(d) !== formatDate(d) ? ` <span>${formatDate(d)}</span>` : ""}</p>
          ${items.map(newsCard).join("")}
        </div>`;
      shown += items.length;
      return block;
    }).join("");
    return html + (shown > 5 && days.length > 1 ? `<button type="button" class="more-btn day-more" data-key="${key}">${I18N.t("Voir les jours d'avant")} ›</button>` : "");
  }

  async function renderCountry(id) {
    const c = countriesIndex().find((x) => x.id === String(Number(id)));
    if (!c) return renderNotFound();
    const ind = window.GEOCO.indicators;
    const figs = ind ? ind.list.map((x) => ({ x, v: x.values[c.id] })).filter((o) => o.v) : [];
    const local = c.news.length, far = c.related.length;
    app.innerHTML = `
      <section class="globe-hero country-hero" aria-label="${c.name}">
        <div class="globe" id="globe"></div>
        <button type="button" class="back-arrow" aria-label="${I18N.t("Revenir en arrière")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <div class="country-head country-head-title">
          <h1 class="title"><span class="country-flag">${c.flag}</span> ${c.name}</h1>
          <p class="country-sub">${local ? I18N.t("{n} actus dans le pays").replace("{n}", local) : I18N.t("Pas d'actu récente dans le pays")}${far ? ` · ${I18N.t("{n} ailleurs qui le concernent").replace("{n}", far)}` : ""}</p>
        </div>
        <div class="globe-sheet" hidden></div>
        <div class="swipe-band l" aria-hidden="true"></div><div class="swipe-band r" aria-hidden="true"></div>
        ${scrollRail()}
      </section>

      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">${I18N.t("Dans le pays")}</p>
          <h2 class="title reveal">${I18N.t("Ce qui s'y passe.")}</h2>
          ${local ? dayGroups(c.news, "local") : `<p class="copy">${I18N.t("Pas d'actu récente ici pour l'instant.")}</p>`}
        </div>
      </section>

      ${far ? `
      <section class="section alt">
        <div class="wrap">
          <p class="eyebrow reveal">${I18N.t("Ailleurs, mais ça le concerne")}</p>
          <h2 class="title reveal">${I18N.t("Les conséquences du reste du monde.")}</h2>
          ${dayGroups(c.related, "far")}
        </div>
      </section>` : ""}

      ${figs.length ? `
      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">${I18N.t("Ses chiffres")}</p>
          <div class="country-figs">
            ${figs.map(({ x, v }) => `<a class="latest reveal ${x.id === "croissance" ? "eco" : "geo"}" href="#/chiffres/${x.id}/${c.id}"><span class="latest-group">${x.title}</span><span class="latest-value">${String(v.v).replace(".", ",")} ${x.unit}</span><span class="latest-meta">${v.d || ""}</span></a>`).join("")}
          </div>
        </div>
      </section>` : ""}`;
    app.querySelectorAll(".day-more").forEach((b) => b.addEventListener("click", () => {
      app.querySelectorAll(`.day-group.later[data-more="${b.dataset.key}"]`).forEach((g) => { g.hidden = false; g.querySelectorAll(".reveal").forEach((r) => r.classList.add("in")); });
      b.remove();
    }));

    const hero = app.querySelector(".country-hero"), el = app.querySelector("#globe");
    if (!window.GeocoGlobe) return hero.classList.add("no-webgl");
    // Toucher un point ouvre ses actus ; en fermant, on reste sur le pays.
    let g = null, view = null;
    const { openSheet } = globeSheet(hero, app.querySelector(".globe-sheet"), () => g && view && g.world.pointOfView(view, 1000));
    try { g = await window.GeocoGlobe.mount(el, [], { onOpen: openSheet, region: I18N.region }); } catch (e) { g = null; }
    if (!g || !document.body.contains(el)) return hero.classList.add("no-webgl");
    currentGlobe = g;
    g.focusCountry(c.f, c.news, c.name);
    setTimeout(() => { view = g.world.pointOfView(); }, 1800);
    pauseOffscreen(hero);
  }

  // ---------- Dossier ----------
  function renderDossier(id) {
    const d = byId(dossiers, id);
    if (!d) return renderNotFound();
    if (courseLocked(d)) {
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="#/cours">‹ Cours</a>
          <p class="eyebrow reveal">${THEMES[d.theme]} · ${d.minutes} min · ${pisteTag(d)} · ${plusTag()}</p>
          <h1 class="title reveal">${d.title}</h1>
          <p class="lead reveal">${d.hook}</p>
        </section>
        <section class="section alt">
          <div class="wrap">
            <p class="eyebrow reveal">L'essentiel en 30 secondes</p>
            ${d.tldr.map((t) => `<p class="statement reveal">${cite(t, d.sources)}</p>`).join("")}
          </div>
        </section>
        ${paywall("Ce cours fait partie des cours d'approfondissement. Les cours pour débuter restent gratuits.")}`;
      return;
    }
    const terms = d.terms.map((t) => byId(glossary, t)).filter(Boolean);

    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/cours">‹ Cours</a>
        <p class="eyebrow reveal">${THEMES[d.theme]} · ${d.minutes} min · ${pisteTag(d)}</p>
        ${pisteNote(d)}
        ${d.inspiredBy ? `<p class="reveal">${harvardTag(d)}</p>` : ""}
        <h1 class="title reveal">${d.title}</h1>
        <p class="lead reveal">${d.hook}</p>
        ${ficheBtn(d)}
        ${heroImage(d.image)}
      </section>

      <div class="course-dense">
      <section class="section alt">
        <div class="wrap">
          <p class="eyebrow reveal">L'essentiel en 30 secondes</p>
          <ul class="tldr-list">${d.tldr.map((t) => `<li class="reveal">${para(t, d.sources)}</li>`).join("")}</ul>
        </div>
      </section>

      ${visualsBlock(d.visuals)}

      ${d.sections.map((s, i) => `
        <section class="section">
          <div class="wrap">
            <p class="eyebrow part-num">${I18N.t("Partie {n}").replace("{n}", i + 1)}</p>
            <h2 class="title reveal">${s.title}</h2>
            ${s.paragraphs.map((p) => `<p class="copy reveal">${para(p, d.sources)}</p>`).join("")}
            ${s.diagram && window.GeocoISLM ? `<div class="reveal">${window.GeocoISLM.html(s.diagram)}</div>` : ""}
            ${s.plain ? `<div class="plain-chain reveal"><p class="eyebrow">${I18N.t("En clair")}${s.plain.title ? " · " + s.plain.title : ""}</p><ol>${s.plain.steps.map((t) => `<li>${cite(t, d.sources)}</li>`).join("")}</ol></div>` : ""}
            ${s.example ? `<aside class="art-box example reveal"><p class="eyebrow">${I18N.t("Exemple concret")}</p><h3>${s.example.title}</h3><p>${cite(s.example.text, d.sources)}</p></aside>` : ""}
          </div>
        </section>
      `).join("")}
      </div>

      <section class="wrap">
        <div class="panel ${d.theme} reveal">
          <p class="eyebrow">Et moi, dans tout ça ?</p>
          <p>${d.forMe}</p>
        </div>
      </section>

      ${figuresBlock(d.figures)}

      <section class="section alt">
        <div class="wrap">
          <h2 class="title reveal">Les mots pour comprendre.</h2>
          <div class="feature-pills">
            ${terms.map((g) => `
              <button class="fpill reveal" aria-expanded="false">
                <span class="ico" aria-hidden="true">+</span>
                <span>
                  <span class="fpill-label">${g.term}</span>
                  <span class="fpill-body"><strong>${g.term}.</strong> ${g.def}</span>
                </span>
              </button>`).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <h2 class="title reveal">Tu as tout compris ?</h2>
          <p class="copy reveal">Deux questions pour vérifier. Ça prend trente secondes.</p>
          <div class="actions reveal">
            <a class="pill-btn blue lg" href="#/quiz/${d.id}" data-markread>Tester mes connaissances</a>
            <button class="pill-btn outline lg" data-markread>${readSet.has(d.id) ? "Déjà lu" : "Marquer comme lu"}</button>
          </div>
        </div>
      </section>

      ${sourcesBlock(d.sources)}
    `;

    bindFigures(d.figures, d.theme, d.sources);
    mountVisuals(d.visuals);
    if (window.GeocoISLM) window.GeocoISLM.mountAll(app);

    app.querySelectorAll(".fpill").forEach((p) =>
      p.addEventListener("click", () => p.setAttribute("aria-expanded", p.getAttribute("aria-expanded") !== "true"))
    );

    app.querySelectorAll("[data-markread]").forEach((el) =>
      el.addEventListener("click", () => {
        markRead(d.id);
        if (el.tagName === "BUTTON") el.textContent = "Déjà lu";
      })
    );
  }

  // ---------- Actu du jour ----------
  // Trois rideaux (choix de l'auteur, 31 oct. 2026) : Économie, Géopolitique, Finance (Geonomix+). Les actus « éco et
  // géopo » sont dans les deux premiers. Chaque rideau s'ouvre sur une carte du monde où ses pays s'allument.
  const CURTAINS = [["eco", "Économie"], ["geo", "Géopolitique"], ["fin", "Finance"]];
  let actuTheme = "eco", actuRegion = "all";
  const inCurtain = (n, t) => n.theme === t || (n.theme === "mix" && t !== "fin");
  function curtainCover(list, t) {
    if (!window.GEOCO_COUNTRIES || !window.GeocoGlobe) return "";
    const W = 360, H = 170, X = (lon) => (lon + 180) / 360 * W, Y = (lat) => (78 - Math.max(-58, Math.min(78, lat))) / 136 * H;
    curtainCover.land = curtainCover.land || window.GEOCO_COUNTRIES.features.filter((f) => f.id !== "010" && f.id !== "AQ" && !/antarct/i.test(f.properties.name || "")).map((f) => [f,
      (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).map((p) => p[0].map(([x, y], i, r) => (i && Math.abs(x - r[i - 1][0]) > 180 ? "M" : i ? "L" : "M") + `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join("")).join("")]);
    const pts = list.flatMap((n) => n.geo || []).map((g) => g.coords).filter(Boolean);
    const lit = new Set(curtainCover.land.filter(([f]) => pts.some(([x, y]) => window.GeocoGlobe.contains(f, x, y))).map(([f]) => f.id));
    const label = CURTAINS.find((c) => c[0] === t)[1];
    return `<div class="cur-cover ${t}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${I18N.t(label)}">
      ${curtainCover.land.map(([f, d]) => `<path class="cl${lit.has(f.id) ? " on" : ""}" d="${d}"/>`).join("")}
      ${pts.map(([x, y]) => `<circle class="halo" cx="${X(x)}" cy="${Y(y)}" r="4"/><circle class="pt" cx="${X(x)}" cy="${Y(y)}" r="1.6"/>`).join("")}</svg>
      <p class="cur-cap"><b>${I18N.t(label)}</b><span>${I18N.t("{n} actus").replace("{n}", list.length)} · ${I18N.t("{n} pays").replace("{n}", lit.size)}</span></p></div>`;
  }
  const REGIONS = ["Europe", "Amériques", "Moyen-Orient", "Afrique", "Asie"];

  // Onglet Finance de l'Actu (demande de l'auteur, 31 oct. 2026) : « Comprendre les marchés », les mots de la
  // Bourse expliqués simplement (mots du lexique avec cat: "fin", data/content.js), en cartes qu'on ouvre d'un toucher.
  function marchesHTML() {
    const terms = glossary.filter((g) => g.cat === "fin");
    if (!terms.length) return "";
    return `
      <div class="marches">
        <p class="eyebrow"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span></p>
        <h3 class="marches-title">${I18N.t("Comprendre les marchés.")}</h3>
        <p class="marches-lead">${I18N.t("Action, obligation, ETF, indice… les mots de la Bourse, sans jargon. Touche un mot pour l'ouvrir.")}</p>
        <div class="marches-grid">${terms.map((g) => `
          <button class="mterm" type="button" data-term="${g.id}" aria-pressed="false">
            <b>${g.term}</b>
            <span class="mterm-def">${g.def}</span>
          </button>`).join("")}</div>
        <div class="marches-detail" aria-live="polite" hidden></div>
        <a class="more-link" href="#/lexique">${I18N.t("Tout le lexique")} ›</a>
      </div>
      <h3 class="marches-title marches-news">${I18N.t("Les actus finance.")}</h3>`;
  }
  function bindMarches(box) {
    const detail = box.querySelector(".marches-detail");
    box.querySelectorAll(".mterm").forEach((b) => b.addEventListener("click", () => {
      const open = b.getAttribute("aria-pressed") !== "true", g = glossary.find((x) => x.id === b.dataset.term);
      box.querySelectorAll(".mterm").forEach((x) => x.setAttribute("aria-pressed", x === b && open));
      detail.hidden = !open;
      if (open && g) detail.innerHTML = `<b>${g.term}</b><p>${g.def}</p>${g.example ? `<p class="mterm-ex">${g.example}</p>` : ""}`;
    }));
  }

  // Résultats d'entreprises (Geonomix+, demande de l'auteur du 15 nov. 2026 : « les dates à venir, les bilans, les
  // objectifs des entreprises, si c'est mieux que prévu ou moins bien ») : data/resultats.js. Calendrier des
  // publications à venir (avec ce qu'attendent les analystes), puis les résultats publiés, comparés aux attentes,
  // avec les objectifs de l'entreprise (relevés, maintenus, abaissés) et la réaction de l'action.
  const resultats = window.GEOCO.resultats || [];
  const resOut = (r) => !!r.verdict || (r.lines || []).some((l) => l.act != null);
  const RES_VERDICT = { mieux: ["Mieux que prévu", "up"], conforme: ["Conforme aux attentes", "flat"], moins: ["Moins bien que prévu", "down"], mitige: ["Mitigé", "mix"] };
  const RES_GUIDE = { releve: ["↑", "Objectif relevé", "up"], maintenu: ["→", "Objectif maintenu", "flat"], abaisse: ["↓", "Objectif abaissé", "down"], attendu: ["◎", "L'objectif de l'entreprise", "flat"] };
  const resFlag = (c) => /^[A-Z]{2}$/.test(c || "") ? String.fromCodePoint(...[...c].map((x) => 127397 + x.charCodeAt(0))) : "🌍";
  const resNum = (v, unit) => `${Number(v).toLocaleString(LOCALE, { maximumFractionDigits: 2 })}${unit ? ` ${unit}` : ""}`;
  const resDays = (d) => Math.round((Date.parse(d) - Date.parse(new Date().toISOString().slice(0, 10))) / 864e5);
  const resWhen = (r) => { const d = resDays(r.date); return d < 0 ? "" : d === 0 ? I18N.t("Aujourd'hui") : d === 1 ? I18N.t("Demain") : I18N.t("Dans {n} jours").replace("{n}", d); };
  const resTime = (r) => r.time === "open" ? I18N.t("avant l'ouverture") : r.time === "close" ? I18N.t("après la clôture") : "";
  const resDate = (d, o) => new Date(d + "T12:00:00").toLocaleDateString(LOCALE, o);
  const resGap = (l) => (l.exp != null && l.act != null && l.exp !== 0) ? ((l.act - l.exp) / Math.abs(l.exp)) * 100 : null;
  const resGapTxt = (g) => `${g > 0 ? "+" : g < 0 ? "−" : ""}${Math.abs(g).toLocaleString(LOCALE, { maximumFractionDigits: 1 })} %`;
  const resUpcoming = () => resultats.filter((r) => !resOut(r) && resDays(r.date) >= 0).sort((a, b) => (a.date < b.date ? -1 : 1));
  const resPublished = () => resultats.filter(resOut).sort((a, b) => (a.date < b.date ? 1 : -1));
  const resChip = (r) => { const v = RES_VERDICT[r.verdict]; return v ? `<span class="res-verdict ${v[1]}">${I18N.t(v[0])}</span>` : ""; };
  function resRow(r, locked) {
    const out = resOut(r), main = (r.lines || []).find((l) => resGap(l) != null);
    const g = main ? resGap(main) : null;
    return `
      <a class="res-row${locked ? " locked" : ""}" href="#/resultats/${r.id}">
        <span class="res-date"><b>${resDate(r.date, { day: "numeric" })}</b>${resDate(r.date, { month: "short" })}</span>
        <span class="res-main">
          <span class="res-co">${resFlag(r.country)} ${r.company} <small>${r.ticker || ""}</small></span>
          <span class="res-sub">${out ? r.period : `${resWhen(r)}${resTime(r) ? ` · ${resTime(r)}` : ""}`}${r.sector ? ` · ${r.sector}` : ""}</span>
        </span>
        <span class="res-side">${locked ? "🔒" : out ? `${resChip(r)}${g != null ? `<small class="${g >= 0 ? "up" : "down"}">${main.label} ${resGapTxt(g)}</small>` : ""}` : (r.lines || []).length ? `<small>${I18N.t("Attendu")} : ${resNum(r.lines[0].exp, r.lines[0].unit)}</small>` : ""}</span>
      </a>`;
  }
  // Bloc du rideau Finance : 4 publications à venir et les 4 derniers résultats ; pour les non-abonnés, les noms
  // et les dates seulement (le reste est verrouillé).
  function resultsHTML() {
    if (!resultats.length) return "";
    const up = resUpcoming().slice(0, 4), done = resPublished().slice(0, 4), lock = !isPlus();
    return `
      <div class="res-block">
        <p class="eyebrow"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span>${lock ? ` ${plusTag()}` : ""}</p>
        <h3 class="marches-title">${I18N.t("Résultats d'entreprises.")}</h3>
        <p class="marches-lead">${I18N.t("Le calendrier des publications, ce qu'attendent les analystes, et si c'est mieux ou moins bien que prévu.")}</p>
        ${up.length ? `<p class="ag-bucket">${I18N.t("À venir")}</p><div class="res-list">${up.map((r) => resRow(r, lock)).join("")}</div>` : ""}
        ${done.length ? `<p class="ag-bucket">${I18N.t("Publiés")}</p><div class="res-list">${done.map((r) => resRow(r, lock)).join("")}</div>` : ""}
        ${lock ? `<a class="pill-btn blue" href="#/abonnement">${I18N.t("Débloquer avec")} ${offre.name}</a>` : `<a class="more-link" href="#/resultats">${I18N.t("Tout le calendrier des résultats")} ›</a>`}
      </div>`;
  }
  function resLines(r) {
    const lines = r.lines || [];
    if (!lines.length) return "";
    return `<div class="res-lines reveal">${lines.map((l) => {
      const g = resGap(l), ref = l.exp != null ? l.exp : l.prev, refLabel = l.exp != null ? I18N.t("Attendu") : I18N.t("Il y a un an");
      const bars = ref != null && l.act != null && ref >= 0 && l.act >= 0;
      const max = bars ? Math.max(ref, l.act) || 1 : 1, cls = g == null ? (l.prev != null && l.act != null ? (l.act >= l.prev ? "up" : "down") : "") : g >= 0 ? "up" : "down";
      return `
        <div class="res-line">
          <p class="res-line-head"><b>${l.label}</b>${g != null ? `<span class="res-gap ${cls}">${resGapTxt(g)} ${I18N.t("par rapport aux attentes")}</span>` : l.note ? `<span class="res-gap">${l.note}</span>` : ""}</p>
          ${bars ? `
          <div class="res-bar"><span>${refLabel}</span><i style="width:${(ref / max) * 100}%"></i><b>${resNum(ref, l.unit)}</b></div>
          <div class="res-bar act ${cls}"><span>${I18N.t("Publié")}</span><i style="width:${(l.act / max) * 100}%"></i><b>${resNum(l.act, l.unit)}</b></div>` : `
          <p class="res-vals">${ref != null ? `<span>${refLabel} : <b>${resNum(ref, l.unit)}</b></span>` : ""}${l.act != null ? `<span>${I18N.t("Publié")} : <b class="${cls}">${resNum(l.act, l.unit)}</b></span>` : ""}</p>`}
        </div>`;
    }).join("")}</div>`;
  }
  function renderResultats(id) {
    const r = id && resultats.find((x) => x.id === id);
    if (id && !r) return renderNotFound();
    if (!r) {
      const up = resUpcoming(), done = resPublished(), lock = !isPlus();
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="#/actu">‹ Actu</a>
          <p class="eyebrow reveal"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span>${lock ? ` ${plusTag()}` : ""}</p>
          <h1 class="title reveal">${I18N.t("Résultats d'entreprises.")}</h1>
          <p class="lead reveal">${I18N.t("Le calendrier des publications, ce qu'attendent les analystes, et si c'est mieux ou moins bien que prévu.")}</p>
        </section>
        <section class="wrap">
          ${up.length ? `<p class="ag-bucket">${I18N.t("À venir")}</p><div class="res-list">${up.map((x) => resRow(x, lock)).join("")}</div>` : ""}
          ${done.length ? `<p class="ag-bucket">${I18N.t("Publiés")}</p><div class="res-list">${done.map((x) => resRow(x, lock)).join("")}</div>` : ""}
          <p class="mkt-note">${I18N.t("Pour comprendre, pas un conseil pour acheter ou vendre.")}</p>
        </section>
        ${lock ? paywall(I18N.t("Les résultats d'entreprises sont compris dans l'abonnement : chiffres publiés face aux attentes, objectifs relevés ou abaissés, réaction de l'action.")) : ""}`;
      return;
    }
    const out = resOut(r), src = r.sources, g = RES_GUIDE[r.guidance && r.guidance.dir];
    const head = `
        <section class="wrap hero">
          <a class="back" href="#/resultats">‹ ${I18N.t("Résultats d'entreprises")}</a>
          <p class="eyebrow reveal"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span> ${r.sector || ""}${isPlus() ? "" : ` · ${plusTag()}`}</p>
          <h1 class="title reveal">${resFlag(r.country)} ${r.company} <span class="res-ticker">${r.ticker || ""}</span></h1>
          <p class="res-when reveal">${r.period} · ${resDate(r.date, { weekday: "long", day: "numeric", month: "long" })}${resTime(r) ? ` · ${resTime(r)}` : ""}${!out && resWhen(r) ? ` · <b>${resWhen(r)}</b>` : ""}</p>
          ${out && isPlus() ? `<p class="reveal">${resChip(r)}</p>` : ""}`;
    if (!isPlus() && out) {
      app.innerHTML = head + `</section>${paywall(I18N.t("Les résultats d'entreprises sont compris dans l'abonnement : chiffres publiés face aux attentes, objectifs relevés ou abaissés, réaction de l'action."))}`;
      return;
    }
    if (!isPlus()) {
      app.innerHTML = head + `<p class="lead reveal">${noCite(r.summary)}</p></section>${paywall(I18N.t("Les résultats d'entreprises sont compris dans l'abonnement : chiffres publiés face aux attentes, objectifs relevés ou abaissés, réaction de l'action."))}`;
      return;
    }
    app.innerHTML = head + `
          <p class="lead reveal">${cite(r.summary, src)}</p>
        </section>
        <section class="section">
          <div class="wrap">
            <h2 class="title reveal">${out ? I18N.t("Publié face aux attentes.") : I18N.t("Ce qu'attendent les analystes.")}</h2>
            ${resLines(r) || `<p class="copy reveal">${I18N.t("Pas encore de consensus publié.")}</p>`}
            ${r.move ? `<p class="res-move reveal"><span class="mkt-move ${/^\s*[-−–]/.test(r.move.value) ? "down" : "up"}">${r.move.value}</span> ${I18N.t("pour l'action")} ${cite(r.move.text, src)}</p>` : ""}
          </div>
        </section>
        ${r.guidance ? `
        <section class="section">
          <div class="wrap">
            <div class="res-guide ${g ? g[2] : ""} reveal">
              <span class="res-guide-ico" aria-hidden="true">${g ? g[0] : "◎"}</span>
              <div><p class="eyebrow">${I18N.t(g ? g[1] : "L'objectif de l'entreprise")}</p><p>${cite(r.guidance.text, src)}</p></div>
            </div>
          </div>
        </section>` : ""}
        <section class="section">
          <div class="wrap">
            <h2 class="title reveal">${out ? I18N.t("Ce qu'il faut retenir.") : I18N.t("Ce qu'on va regarder.")}</h2>
            <ul class="res-points reveal">${(r.points || []).map((p) => `<li>${cite(p, src)}</li>`).join("")}</ul>
            <p class="mkt-note reveal">${I18N.t("Pour comprendre, pas un conseil pour acheter ou vendre.")} <a href="#/lexique">${I18N.t("Les mots de la Bourse")} ›</a></p>
          </div>
        </section>
        ${sourcesBlock(src)}`;
  }

  // « À venir » (demande de l'auteur, 31 oct. 2026 : les dates qui comptent demain, dans la semaine, dans le mois) :
  // data/agenda.js, rangé par échéance (Demain, Cette semaine, Ce mois-ci, Plus tard), avec le compte à rebours.
  // Un toucher ouvre le pourquoi et les sources.
  const agenda = window.GEOCO.agenda || [];
  function agendaHTML(max = 0) {
    const t0 = Date.parse(new Date().toISOString().slice(0, 10));
    const days = (d) => Math.round((Date.parse(d) - t0) / 864e5);
    const items = agenda.filter((a) => days(a.end || a.date) >= 0).sort((a, b) => (a.date < b.date ? -1 : 1));
    if (!items.length) return "";
    const bucket = (a) => { const d = days(a.date); return d <= 0 ? I18N.t("En cours") : d === 1 ? I18N.t("Demain") : d <= 7 ? I18N.t("Cette semaine") : d <= 31 ? I18N.t("Ce mois-ci") : I18N.t("Plus tard"); };
    const when = (a) => { const d = days(a.date); return d <= 0 ? I18N.t("En cours") : d === 1 ? I18N.t("Demain") : I18N.t("Dans {n} jours").replace("{n}", d); };
    const fmt = (d, o) => new Date(d + "T12:00:00").toLocaleDateString(LOCALE, o);
    // « week » (page Actu, demande de l'auteur du 27 nov. 2026 : « juste cette semaine, puis un bouton, pour moins
    // d'entrave aux news ») : les rendez-vous des 7 prochains jours (6 au plus ; sinon les 2 prochains), puis « Tout l'agenda ».
    const week = max === "week";
    // Réduit à 3 rendez-vous le 10 déc. 2026 (l'auteur : « réduis un peu, un bouton pour tout afficher, les actus en priorité »).
    const list = week ? items.slice(0, 3)
      : max ? items.slice(0, max) : items;
    let last = "";
    return `
      <div class="agenda${week ? " ag-compact" : ""}">
        ${list.map((a) => {
          const b = bucket(a), head = b !== last ? `<p class="ag-bucket">${b}</p>` : ""; last = b;
          return `${head}
          <button class="ag-item ${a.theme}" type="button" aria-expanded="false">
            <span class="ag-date"><b>${fmt(a.date, { day: "numeric" })}</b>${fmt(a.date, { month: "short" })}</span>
            <span class="ag-main">
              <span class="ag-meta"><span class="ag-when"><i class="mc-dot ${a.theme}"></i>${when(a)}</span>${a.end ? ` · ${I18N.t("jusqu'au")} ${fmt(a.end, { day: "numeric", month: "long" })}` : ""}${a.place ? ` · ${a.place}` : ""}${a.verify ? ` · ⚠️` : ""}</span>
              <span class="ag-title">${a.title}</span>
              <span class="ag-why"><span>${cite(a.why, a.sources)}</span>${a.verify ? `<span class="ag-verify">⚠️ ${a.verify}</span>` : ""}
                <span class="ag-src">${a.sources.map((s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.short}</a>`).join(" · ")}</span>
                ${a.news ? `<a class="ag-news" href="#/actu/${a.news}">${I18N.t("L'actu liée")} ›</a>` : ""}</span>
            </span>
          </button>`;
        }).join("")}
        ${max && items.length > list.length ? `<button class="more-btn ag-more" type="button">${I18N.t("Tout afficher")} (${items.length})</button>` : ""}
      </div>`;
  }
  function bindAgenda(root) {
    const more = root.querySelector(".ag-more");
    if (more) more.addEventListener("click", () => {
      const box = more.closest("#ag-box") || more.parentElement.parentElement;
      box.innerHTML = agendaHTML() + `<button class="more-btn ag-less" type="button">${I18N.t("Réduire")}</button>`;
      bindAgenda(box);
      box.querySelector(".ag-less").addEventListener("click", () => { box.innerHTML = agendaHTML("week"); bindAgenda(box); box.scrollIntoView({ block: "nearest" }); });
    });
    root.querySelectorAll(".ag-item").forEach((b) => b.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true");
    }));
  }

  // Question de la position (demande de l'auteur, 31 oct. 2026) : posée une fois, sur la page Actu. On n'utilise la
  // position que pour savoir la zone (Europe, Amérique latine…) ; elle reste sur le téléphone. Sinon : choisir sa zone.
  function zoneAskHTML() {
    if (I18N.zoneAsked) return "";
    return `
      <div class="zone-ask reveal" id="zone-ask">
        <p class="eyebrow">📍 ${I18N.t("Tes actus selon où tu es")}</p>
        <p>${I18N.t("Geonomix peut utiliser ta position une seule fois pour savoir ta zone (Europe, Amérique latine, Asie…) et mettre en premier les actus qui te touchent. Seule la zone est gardée, sur ton téléphone ; rien n'est envoyé.")}</p>
        <div class="zone-btns">
          <button class="pill-btn blue" type="button" data-zone-go>${I18N.t("Utiliser ma position")}</button>
          <a class="pill-btn outline" href="#/reglages">${I18N.t("Choisir ma zone")}</a>
          <button class="more-btn" type="button" data-zone-no>${I18N.t("Non merci")}</button>
        </div>
        <p class="zone-msg" aria-live="polite"></p>
      </div>`;
  }
  function bindZoneAsk(rerender) {
    const box = app.querySelector("#zone-ask");
    if (!box) return;
    const msg = box.querySelector(".zone-msg");
    box.querySelector("[data-zone-no]").addEventListener("click", () => { I18N.skipZone(); box.remove(); });
    box.querySelector("[data-zone-go]").addEventListener("click", () => {
      msg.textContent = I18N.t("Un instant…");
      I18N.locate().then((z) => { msg.textContent = I18N.t("Ta zone : {z}. Les actus sont rangées pour toi.").replace("{z}", I18N.t(z)); setTimeout(rerender, 1400); })
        .catch(() => { msg.innerHTML = `${I18N.t("Position refusée ou indisponible.")} <a href="#/reglages">${I18N.t("Choisir ma zone")} ›</a>`; });
    });
  }

  // Maquettes de la page Actu (demande de l'auteur, 26 nov. 2026 : « garde les pages Éco / Géopo / Finance et la
  // mosaïque, mets-les juste plus haut ») : #/maquette/1 à 5 montrent la vraie page dans un autre ordre, avec un
  // sélecteur en bas de l'écran ; #/actu reste la page actuelle (maquette 0) tant que l'auteur n'a pas choisi.
  let actuVariant = 0;
  const MAQUETTES = [
    ["Actuelle", "Comme aujourd'hui"],
    ["1", "Les actus tout en haut, le reste dessous"],
    ["2", "Titre court, puis les actus"],
    ["3", "Les actus en haut, « À venir » en une ligne au-dessus"],
    ["4", "Les actus, avec lettre et dates après les 6 premières"],
    ["5", "Les actus, onglets qui restent en haut, lettre et dates côte à côte"],
  ];
  function renderActuIndex(variant) {
    const V = actuVariant = variant || 0;
    const heroShort = `<section class="wrap hero hero-short"><p class="eyebrow reveal">Actu</p><h1 class="title reveal">L'actu éco et géopo. <span class="grad mix">Expliquée.</span></h1></section>`;
    const lettreHTML = lettres.length ? `<section class="wrap lettre-wrap">${lettreCard()}</section>` : "";
    const agendaBlock = agenda.length ? `<section class="wrap agenda-wrap ag-first" aria-labelledby="ag-title">
        <h2 class="title reveal" id="ag-title">${I18N.t("À venir.")}</h2>
        <div class="reveal" id="ag-box">${agendaHTML("week")}</div>
      </section>` : "";
    // « À venir » en une ligne (maquette 3) : le prochain rendez-vous, un toucher mène à l'agenda complet plus bas.
    const nextAg = agenda.filter((a) => (a.end || a.date) >= new Date().toISOString().slice(0, 10)).sort((a, b) => (a.date < b.date ? -1 : 1))[0];
    const agendaLine = nextAg ? `<a class="ag-line reveal" href="#ag-title" data-agline><b>${I18N.t("À venir")}</b><span>${new Date(nextAg.date + "T12:00:00").toLocaleDateString(LOCALE, { day: "numeric", month: "short" })} · ${nextAg.title}</span><i>›</i></a>` : "";
    const newsHTML = `
      <section class="wrap actu-days${V ? " actu-top" : ""}${V === 5 ? " cur-stick" : ""}">
        ${zoneAskHTML()}
        ${V === 3 ? agendaLine : ""}
        ${V === 2 ? "" : `<h2 class="title reveal">L'actu.</h2>`}
        <div class="filters reveal">
          <div class="curtains" role="tablist" aria-label="${I18N.t("Rubriques")}">
            ${CURTAINS.map(([k, l]) => `<button role="tab" class="cur-${k}" data-atheme="${k}" aria-selected="${actuTheme === k}"><i aria-hidden="true"></i>${I18N.t(l)}${k === "fin" && !isPlus() ? " 🔒" : ""}<small></small></button>`).join("")}
            <span class="cur-bar" aria-hidden="true"></span>
          </div>
          <div class="chips-row" role="group" aria-label="Filtrer par région">
            ${[["all", "Monde"], ...REGIONS.map((r) => [r, r])].map(([k, l]) => `<button class="chip-btn" data-aregion="${k}" aria-pressed="${actuRegion === k}">${l}</button>`).join("")}
          </div>
        </div>
        <div id="actu-list"></div>
      </section>`;
    const pair = `<section class="wrap actu-pair">${lettres.length ? `<div>${lettreCard()}</div>` : ""}${agenda.length ? `<div class="agenda-wrap"><h2 class="title reveal" id="ag-title">${I18N.t("À venir.")}</h2><div class="reveal" id="ag-box">${agendaHTML("week")}</div></div>` : ""}</section>`;
    const switcher = V || location.hash.startsWith("#/maquette") ? `<nav class="maq-switch" aria-label="Maquettes de la page Actu"><span class="maq-t">${MAQUETTES[V][1]}</span><span class="maq-b">${MAQUETTES.map(([l], i) => `<a href="#/maquette/${i}" aria-current="${i === V}">${l}</a>`).join("")}</span></nav>` : "";
    const ORDER = {
      // Page Actu (l'auteur, 10 déc. 2026) : plus de podcast ni d'étude de cas ; titre court, « À venir » réduit
      // (3 dates + « Tout afficher »), puis les actus tout de suite ; la lettre du matin après.
      0: [agendaBlock, newsHTML, lettreHTML],
      1: [newsHTML, agendaBlock, lettreHTML],
      2: [heroShort, newsHTML, agendaBlock, lettreHTML],
      3: [newsHTML, agendaBlock, lettreHTML],
      4: [newsHTML],
      5: [newsHTML, pair],
    };
    app.innerHTML = ORDER[V].join("") + switcher;
    bindAgenda(app);
    bindZoneAsk(() => renderActuIndex(V));
    const agl = app.querySelector("[data-agline]");
    if (agl) agl.addEventListener("click", (e) => { e.preventDefault(); const t = app.querySelector("#ag-title"); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); });
    function drawList() {
      const list = news.filter((n) => inCurtain(n, actuTheme) && (actuRegion === "all" || n.region === actuRegion));
      const tabs = app.querySelectorAll(".curtains [data-atheme]");
      tabs.forEach((b, i) => {
        b.setAttribute("aria-selected", b.dataset.atheme === actuTheme);
        b.querySelector("small").textContent = news.filter((n) => inCurtain(n, b.dataset.atheme) && n.date === (news[0] || {}).date).length || "";
        if (b.dataset.atheme === actuTheme) app.querySelector(".cur-bar").style.transform = `translateX(${i * 100}%)`;
      });
      app.querySelector(".cur-bar").className = `cur-bar ${actuTheme}`;
      const sorted = nearFirst(list), STEP = 24;
      const box = app.querySelector("#actu-list");
      const today = news.filter((n) => inCurtain(n, actuTheme) && n.date === (news[0] || {}).date);
      const intro = curtainCover(today.length ? today : list.slice(0, 15), actuTheme) + (actuTheme === "fin" ? resultsHTML() + marchesHTML() : "");
      if (!sorted.length) { box.innerHTML = intro + `<p class="empty">${I18N.t("Aucune actu pour ce filtre.")}</p>`; bindMarches(box); return; }
      if (actuVariant === 4) {
        // Maquette 4 : la lettre et les dates arrivent entre les 6 premières actus et les suivantes.
        const mid = `<div class="actu-mid">${lettres.length ? lettreCard() : ""}${agenda.length ? `<div class="agenda-wrap"><h2 class="title" id="ag-title">${I18N.t("À venir.")}</h2><div id="ag-box">${agendaHTML("week")}</div></div>` : ""}</div>`;
        box.innerHTML = intro + `<div class="mosaic">${mosaicHTML(sorted.slice(0, 6))}</div>${mid}<div class="mosaic">${mosaicHTML(sorted.slice(6, STEP), 6)}</div>${sorted.length > STEP ? `<p class="mosaic-more"><button class="more-btn" type="button">${I18N.t("Voir les actus d'avant")}</button></p>` : ""}`;
        bindAgenda(box);
      } else
      box.innerHTML = intro + `<div class="mosaic">${mosaicHTML(sorted.slice(0, STEP))}</div>${sorted.length > STEP ? `<p class="mosaic-more"><button class="more-btn" type="button">${I18N.t("Voir les actus d'avant")}</button></p>` : ""}`;
      let shown = STEP;
      const more = box.querySelector(".mosaic-more button");
      if (more) more.onclick = () => {
        [...box.querySelectorAll(".mosaic")].pop().insertAdjacentHTML("beforeend", mosaicHTML(sorted.slice(shown, shown + STEP), shown));
        shown += STEP; if (shown >= sorted.length) more.parentElement.remove();
      };
      app.querySelectorAll("#actu-list .reveal").forEach((el) => el.classList.add("in"));
      bindMarches(box);
    }
    const goCurtain = (k) => { actuTheme = k; drawList(); };
    app.querySelectorAll("[data-atheme]").forEach((b) => b.addEventListener("click", () => goCurtain(b.dataset.atheme)));
    // Glisser l'écran sur le côté pour changer de rideau (pas sur ce qui défile déjà de côté).
    let sx = null, sy = null;
    const listBox = app.querySelector("#actu-list");
    listBox.addEventListener("touchstart", (e) => { if (e.target.closest(".marches-grid, .chips-row")) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    listBox.addEventListener("touchend", (e) => {
      if (sx == null) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      const i = CURTAINS.findIndex((c) => c[0] === actuTheme), j = Math.max(0, Math.min(CURTAINS.length - 1, i + (dx < 0 ? 1 : -1)));
      if (j !== i) { goCurtain(CURTAINS[j][0]); app.querySelector(".curtains").scrollIntoView({ block: "nearest" }); }
    }, { passive: true });
    app.querySelectorAll("[data-aregion]").forEach((b) => b.addEventListener("click", () => {
      actuRegion = b.dataset.aregion;
      app.querySelectorAll("[data-aregion]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      drawList();
    }));
    drawList();
  }

  // ---------- La lettre du matin (PDF) ----------
  function lettreCard() {
    const l = lettres[0];
    if (!l) return "";
    return `
      <a class="lettre-card reveal" href="${l.file}" download="Geonomix-lettre-${l.date}.pdf" target="_blank" rel="noopener">
        <span class="lettre-icon" aria-hidden="true">PDF</span>
        <span class="lettre-body">
          <span class="lettre-kicker">La lettre du matin · ${formatDate(l.date)}</span>
          <span class="lettre-title">L'essentiel du jour sur une page, à lire ou à imprimer.</span>
        </span>
        <span class="lettre-cta">Télécharger</span>
      </a>
      ${l.fileDark ? `<a class="more-link lettre-dark" href="${l.fileDark}" download="Geonomix-lettre-${l.date}-sombre.pdf" target="_blank" rel="noopener">Version sombre (PDF) ›</a>` : ""}
      ${lettres.length > 1 ? `<a class="more-link" href="#/lettres">Les lettres précédentes (${lettres.length - 1}) ›</a>` : ""}`;
  }

  // Offre « Membres fondateurs » : les premiers abonnés (data/plus.js, fondateurs).
  function founderCard() {
    const F = PLUS.fondateurs;
    if (!F || !F.ouvert) return "";
    const taken = F.places - F.restantes;
    const full = F.restantes <= 0;
    return `
      <div class="founder reveal">
        <div class="founder-head">
          <p class="eyebrow">⭐ Membres fondateurs · les ${F.places} premiers</p>
          <p class="founder-left">${full ? "Complet" : `${F.restantes} place${F.restantes > 1 ? "s" : ""} restante${F.restantes > 1 ? "s" : ""}`}</p>
        </div>
        <h2>${F.essaiMois} mois offerts, puis ${euros(PRIX.fondateur)} par mois à vie.</h2>
        <p class="founder-sub">Au lieu de ${euros(PRIX.mensuel)}, tant que tu restes abonné. Avec le badge « Membre fondateur » et ton avis sur les prochaines rubriques.</p>
        <div class="founder-bar" role="img" aria-label="${taken} places prises sur ${F.places}"><i style="width:${Math.min(100, (taken / F.places) * 100)}%"></i></div>
        ${full ? "" : RC && RC.paquets && RC.paquets.fondateurs
          ? `<button class="pill-btn blue lg" type="button" data-rc-buy="fondateurs">Devenir membre fondateur</button>`
          : F.paiement
          ? `<a class="pill-btn blue lg" href="${F.paiement}" target="_blank" rel="noopener">Devenir membre fondateur</a>`
          : `<button class="pill-btn blue lg" type="button" disabled>Ouverture au lancement</button>`}
        <p class="founder-small">Carte bancaire demandée à l'inscription, rien n'est prélevé pendant ${F.essaiMois} mois. Un rappel t'est envoyé 7 jours avant la fin de l'essai. Résiliable à tout moment.</p>
      </div>`;
  }

  function renderAbonnement() {
    const yearSave = Math.round((PRIX.mensuel * 12 - PRIX.annuel) / PRIX.mensuel);
    const buy = (k) => RC
      ? `<button class="pill-btn blue" type="button" data-rc-buy="${k}">S'abonner</button>`
      : PLUS.paiement && PLUS.paiement[k]
      ? `<a class="pill-btn blue" href="${PLUS.paiement[k]}" target="_blank" rel="noopener">S'abonner</a>`
      : `<button class="pill-btn blue" type="button" disabled>Bientôt disponible</button>`;
    const perks = `
      <ul>
        <li>Les cours d'approfondissement et leurs quiz</li>
        <li>Tous les épisodes du podcast, en illimité</li>
        <li>Un article de presse sur deux, en entier</li>
        <li>La fiche de révision de chaque article et de chaque cours en PDF : idées, dates, notions, qui est qui, questions</li>
        <li>Le rideau Finance : toutes les actus des marchés, « Côté marchés » et les exemples du passé</li>
        <li>Les résultats d'entreprises : le calendrier des publications, les chiffres face aux attentes, les objectifs relevés ou abaissés</li>
        <li>Les archives : Focus industrie, études de cas, lettres du matin</li>
        <li>Bientôt : flashcards et mode Concours</li>
      </ul>`;
    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/actu">‹ Actu</a>
        <p class="eyebrow reveal">Abonnement</p>
        <h1 class="title reveal">${offre.name}.<br><span class="grad mix">Pour aller plus loin.</span></h1>
        <p class="lead reveal">L'actu, le globe, les cours et la lettre du matin restent gratuits. ${offre.name} débloque tout le reste.</p>
        <div id="plus-status"></div>
        ${isPlus() ? "" : `<p class="intro-demo"><button class="more-btn" type="button" id="plus-demo">▶ Voir la bienvenue des abonnés</button></p>`}
        ${founderCard()}
        <div class="plans plans-3">
          <div class="plan reveal">
            <p class="eyebrow">Gratuit</p>
            <p class="plan-price">${euros(0).replace(/[.,]00/, "")}</p>
            <ul>
              <li>L'actu du jour, expliquée et sourcée</li>
              <li>Le globe, les conflits, les chiffres</li>
              <li>Les cours pour débuter et la lettre du matin</li>
              <li>Un article de presse sur deux</li>
              <li>Le Focus de la semaine et la dernière étude de cas</li>
              <li>${offre.freeListens} épisodes du podcast offerts</li>
            </ul>
          </div>
          <div class="plan plan-plus reveal">
            <p class="eyebrow">${offre.name} · Mensuel</p>
            <p class="plan-price" data-rc-price="mensuel">${euros(PRIX.mensuel)}<small> / mois</small></p>
            <p class="plan-note">Sans engagement, résiliable à tout moment.</p>
            ${perks}
            ${buy("mensuel")}
          </div>
          <div class="plan plan-plus plan-best reveal">
            <p class="plan-badge">${yearSave} mois offerts</p>
            <p class="eyebrow">${offre.name} · Annuel</p>
            <p class="plan-price" data-rc-price="annuel">${euros(PRIX.annuel)}<small> / an</small></p>
            <p class="plan-note">Soit ${euros(PRIX.annuel / 12)} par mois.</p>
            ${perks}
            ${buy("annuel")}
          </div>
        </div>
        <p class="plus-msg" id="rc-msg" aria-live="polite"></p>
        ${RC || (PLUS.paiement && (PLUS.paiement.mensuel || PLUS.paiement.annuel)) ? `<p class="viz-cap" style="margin-top:18px">Paiement sécurisé par carte. L'abonnement se renouvelle automatiquement chaque mois ou chaque année au même prix, jusqu'à ce que tu le résilies ; tu peux résilier à tout moment, l'accès reste ouvert jusqu'à la fin de la période payée. Le prix total, taxes comprises, est affiché avant de payer, et une confirmation t'est envoyée par courriel. En t'abonnant, tu acceptes les <a href="#/cgu">conditions d'utilisation</a>.</p>` : `<p class="viz-cap" style="margin-top:18px">Le paiement sera ouvert au lancement public.</p>`}
        ${DEVISE === "USD" ? `<p class="viz-cap">Prix en dollars hors d'Europe. Les taxes de ton pays peuvent s'ajouter au moment du paiement.</p>` : DEVISE === "CAD" ? `<p class="viz-cap">Prix en dollars canadiens. La TPS et la TVQ (ou la TVH selon ta province) peuvent s'ajouter au moment du paiement.</p>` : ""}

        <form class="panel geo reveal plus-guest" id="code-form" autocomplete="off">
          <p class="eyebrow">Tu es un invité ?</p>
          <p>Entre le code qu'on t'a donné : il débloque ${offre.name} sans carte bancaire.</p>
          <div class="plus-field"><input id="code-input" type="text" placeholder="Ton code d'invité" aria-label="Code d'invité" autocapitalize="characters" spellcheck="false"><button class="pill-btn blue" type="submit">Valider</button></div>
          <p class="plus-msg" id="code-msg" aria-live="polite"></p>
        </form>
      </section>`;

    app.querySelectorAll("[data-rc-buy]").forEach((b) => b.addEventListener("click", async () => {
      const msg = app.querySelector("#rc-msg");
      msg.textContent = ""; b.disabled = true;
      const ok = await rcBuy(b.dataset.rcBuy, msg);
      b.disabled = false;
      if (ok) { msg.textContent = "Bienvenue ! Tout est débloqué."; msg.className = "plus-msg good"; drawStatus(); welcomePlus(); }
      else if (msg.textContent) msg.className = "plus-msg bad";
    }));
    const demo = app.querySelector("#plus-demo");
    if (demo) demo.addEventListener("click", welcomePlus);
    rcPrices();
    const status = app.querySelector("#plus-status");
    function drawStatus() {
      status.innerHTML = isPlus() ? `
        <div class="plus-active reveal in">
          <span aria-hidden="true">✓</span>
          <div><b>${offre.name} est actif sur cet appareil.</b>${plusInfo().fondateur ? ` <span class="founder-badge">⭐ Membre fondateur</span>` : ""}<br><span>${plusInfo().label}${plusInfo().jusqua ? ` · jusqu'au ${formatDate(plusInfo().jusqua)}` : ""}</span></div>
          <button class="more-btn" type="button" id="plus-intro">▶ Revoir la bienvenue</button>
          ${plusInfo().via === "revenuecat" || plusInfo().via === "ouvert" ? "" : `<button class="more-btn" type="button" id="plus-off">Désactiver</button>`}
        </div>` : "";
      const off = status.querySelector("#plus-off");
      if (off) off.addEventListener("click", () => { setPlus(null); drawStatus(); refreshLocks(); });
      const again = status.querySelector("#plus-intro");
      if (again) again.addEventListener("click", welcomePlus);
    }
    drawStatus();

    // Réserve un code à usage unique (demande de l'auteur, 11 nov. 2026) : une seule personne peut l'utiliser.
    // Table Supabase codes_utilises (contenu/supabase-codes.sql) ; même joueur anonyme que le Duel et les notifications.
    // Renvoie "ok" (réservé par cet appareil, ou déjà par lui), "pris" (par quelqu'un d'autre) ou "erreur".
    async function claimOnce(h) {
      try {
        const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm");
        const sb = createClient("https://xnwaiyhquydhpcqnovtc.supabase.co", "sb_publishable_paIqtOPDAYGDFnq7DTFQyA_VpZKx33t",
          { auth: { persistSession: true, autoRefreshToken: true, storageKey: "geoco.duel.auth" } });
        let { data } = await sb.auth.getSession();
        if (!data.session) { const r = await sb.auth.signInAnonymously(); if (r.error) return "erreur"; }
        const ins = await sb.from("codes_utilises").insert({ h });
        if (!ins.error) return "ok";
        if (ins.error.code !== "23505") return "erreur";
        const mine = await sb.from("codes_utilises").select("h").eq("h", h).maybeSingle();
        return mine.data ? "ok" : "pris";
      } catch (e) { return "erreur"; }
    }

    async function check(form, input, msg, find, ok, ko) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const v = input.value.trim();
        if (!v) return;
        const hit = await find(v);
        if (hit && hit.unique && (!hit.jusqua || hit.jusqua >= today())) {
          // Code à usage unique : on le réserve dans Supabase (table codes_utilises) avant de l'accepter.
          msg.textContent = "Vérification du code…"; msg.className = "plus-msg";
          const r = await claimOnce(hit.h);
          if (r !== "ok") {
            msg.textContent = r === "pris" ? "Ce code a déjà été utilisé." : "Vérification impossible pour l'instant. Vérifie ta connexion et réessaie.";
            msg.className = "plus-msg bad";
            return;
          }
        }
        if (hit && (!hit.jusqua || hit.jusqua >= today())) {
          // Code à durée (ex. 2 mois offerts) ou code fondateur : l'accès dure ce nombre de mois, à partir d'aujourd'hui.
          let until = hit.jusqua || null;
          const months = hit.mois || (hit.fondateur ? (PLUS.fondateurs && PLUS.fondateurs.essaiMois) || 2 : 0);
          if (months) {
            const d = new Date(); d.setMonth(d.getMonth() + months);
            until = d.toISOString().slice(0, 10);
          }
          // Code de quelques jours (--jours 2) : aujourd'hui compte comme le 1er jour.
          if (hit.jours) {
            const d = new Date(); d.setDate(d.getDate() + hit.jours - 1);
            until = d.toISOString().slice(0, 10);
          }
          setPlus({ via: ok, label: hit.label, jusqua: until, fondateur: !!hit.fondateur });
          msg.textContent = "Bienvenue ! Tout est débloqué.";
          msg.className = "plus-msg good";
          drawStatus();
          refreshLocks();
          welcomePlus();
        } else {
          msg.textContent = hit ? "Ce code a expiré." : ko;
          msg.className = "plus-msg bad";
        }
      });
    }
    check(app.querySelector("#code-form"), app.querySelector("#code-input"), app.querySelector("#code-msg"),
      async (v) => { const h = await hashCode(v); return (PLUS.codes || []).find((c) => c.h === h); }, "code", "Ce code n'existe pas.");
  }

  function renderAnecdotes(focusId) {
    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/">‹ Accueil</a>
        <p class="eyebrow reveal">Le saviez-vous ?</p>
        <h1 class="title reveal">L'histoire méconnue.<br><span class="grad geo">De l'économie et du monde.</span></h1>
        <p class="lead reveal">Des faits historiques peu connus qui éclairent l'actualité d'aujourd'hui. Chacun est vérifié et sourcé.</p>
        <div class="anec-list">
          ${anecdotes.map((a) => `
            <article class="anec reveal${a.id === focusId ? " focus" : ""}" id="a-${a.id}">
              <p class="eyebrow">${[a.era, a.region].filter(Boolean).join(" · ")}</p>
              <p class="anec-text">${a.text}</p>
              ${a.more ? `<p class="summary">${a.more}</p>` : ""}
              ${a.source ? `<p class="fig-src">Source : <a href="${a.source.url}" target="_blank" rel="noopener">${a.source.name || a.source.short}</a></p>` : ""}
            </article>`).join("") || '<p class="empty">Bientôt.</p>'}
        </div>
      </section>`;
    if (focusId) setTimeout(() => { const el = document.getElementById("a-" + focusId); if (el) el.scrollIntoView({ block: "center" }); }, 50);
  }

  function renderLettres() {
    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/actu">‹ Actu</a>
        <p class="eyebrow reveal">Actu</p>
        <h1 class="title reveal">La lettre du matin.<br><span class="grad mix">Une page, chaque jour.</span></h1>
        <p class="lead reveal">Chaque matin, l'essentiel de l'actu éco et géopo, le chiffre du jour, le point conflits et les derniers chiffres, sur une seule page en PDF.</p>
        <p class="viz-cap reveal">Les 7 dernières lettres sont gratuites ; les plus anciennes sont dans ${offre.name}.</p>
        <div class="lettre-list">
          ${lettres.map((l, i) => i >= 7 && !isPlus() ? `
            <a class="news-card reveal locked" href="#/abonnement">
              <p class="eyebrow">🔒 PDF · ${formatDate(l.date)}</p>
              <h3>${l.titles[0] || "La lettre du matin"}</h3>
              <span class="more">Les archives sont réservées aux abonnés ${offre.name} ›</span>
            </a>` : `
            <a class="news-card reveal" href="${l.file}" download="Geonomix-lettre-${l.date}.pdf" target="_blank" rel="noopener">
              <p class="eyebrow">PDF · ${formatDate(l.date)}</p>
              <h3>${l.titles[0] || "La lettre du matin"}</h3>
              ${l.titles.length > 1 ? `<p class="summary">Aussi : ${l.titles.slice(1).join(" · ")}</p>` : ""}
              <span class="more">Télécharger ›</span>
            </a>
            ${l.fileDark ? `<p style="margin:6px 0 0 6px"><a href="${l.fileDark}" download="Geonomix-lettre-${l.date}-sombre.pdf" target="_blank" rel="noopener">Version sombre ›</a></p>` : ""}`).join("") || '<p class="empty">Première lettre bientôt.</p>'}
        </div>
      </section>`;
  }

  // ---------- Étude de cas : podcast + études écrites ----------
  // Un épisode peut traiter une étude de cas et/ou des actus du jour.
  function episodeCard(ep, opts = {}) {
    const linkedCase = ep.cas && byId(cases, ep.cas);
    const linkedNews = (ep.news || []).map((id) => byId(news, id)).filter(Boolean);
    const kinds = [linkedCase && "Étude de cas", linkedNews.length && "Actu"].filter(Boolean).join(" · ");
    const links = [
      linkedCase && !opts.fromCase ? `<a class="more" href="#/etudes/${linkedCase.id}">Lire l'étude de cas ›</a>` : "",
      ...linkedNews.filter((n) => n.id !== opts.fromNews).map((n) => `<a class="more" href="#/actu/${n.id}">${n.title} ›</a>`)
    ].filter(Boolean);
    return `
      <article class="episode reveal" id="ep-${ep.id}" data-ep="${ep.id}">
        <p class="eyebrow">🎙️ Épisode ${ep.number || ""}${kinds ? ` · ${kinds}` : ""} · ${formatDate(ep.date)}${ep.duration ? ` · ${ep.duration}` : ""}</p>
        <h3>${ep.title}</h3>
        ${ep.summary ? `<p class="summary">${ep.summary}</p>` : ""}
        ${ep.free ? `<p class="byline">Épisode gratuit</p>` : ""}
        <div class="ep-audio">${!ep.audio ? `<p class="byline">Audio bientôt disponible.</p>` : canListen(ep) ? `<audio controls preload="none" src="${ep.audio}"></audio>` : lockHTML()}</div>
        ${links.length ? `<div class="episode-links">${links.join("")}</div>` : ""}
      </article>`;
  }
  const episodesFor = (key, id) => podcast.filter((ep) => key === "cas" ? ep.cas === id : (ep.news || []).includes(id));

  function caseCard(c) {
    return `
      <a class="news-card case-card ${c.theme} reveal" href="#/etudes/${c.id}">
        <p class="eyebrow">Étude de cas · ${formatDate(c.date)}${caseLocked(c) ? " · " + plusTag() : ""}</p>
        <h3>${c.title}</h3>
        <p class="summary">${c.hook}</p>
        ${c.author ? `<p class="byline">Par ${c.author}</p>` : ""}
      </a>`;
  }

  const podcastEmpty = `
    <div class="episode empty-episode reveal">
      <p class="eyebrow">Le podcast</p>
      <h3>Premier épisode bientôt.</h3>
      <p class="summary">Ici, je décrypte à voix haute l'actu et mes études de cas, épisode après épisode.</p>
    </div>`;

  // Bloc « Étude de cas » en tête de la page Actu. `full` : page complète (#/etudes).
  function etudesBlock(full) {
    const eps = full ? podcast : podcast.slice(0, 1);
    const list = full ? cases : cases.slice(0, 2);
    return `
      <div class="etudes-grid">
        <div class="etudes-col">
          <h2 class="subhead reveal">🎙️ Le podcast · actus et études de cas</h2>
          ${podcast.length ? `<p class="free-left reveal">${freeBanner()}</p>` : ""}
          ${eps.length ? eps.map(episodeCard).join("") : podcastEmpty}
          ${!full && podcast.length > 1 ? `<a class="more-link" href="#/etudes">Tous les épisodes (${podcast.length}) ›</a>` : ""}
        </div>
        <div class="etudes-col">
          <h2 class="subhead reveal">🔎 Les études de cas</h2>
          ${list.length ? list.map(caseCard).join("") : '<p class="empty">Première étude de cas bientôt.</p>'}
          ${!full && cases.length > 2 ? `<a class="more-link" href="#/etudes">Toutes les études de cas (${cases.length}) ›</a>` : ""}
        </div>
      </div>`;
  }

  function renderEtudesIndex() {
    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/actu">‹ Actu</a>
        <p class="eyebrow reveal">Actu</p>
        <h1 class="title reveal">Étude de cas.<br><span class="grad mix">Une actu, décortiquée.</span></h1>
        <p class="lead reveal">On prend un événement et on remonte toute la chaîne : ce qui s'est passé, pourquoi, qui gagne, qui perd, et ce que ça change pour toi. À écouter ou à lire.</p>
        ${etudesBlock(true)}
      </section>`;
  }

  function renderCase(id) {
    const c = byId(cases, id);
    if (!c) return renderNotFound();
    if (caseLocked(c)) {
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="#/etudes">‹ Étude de cas</a>
          <p class="eyebrow reveal">Étude de cas · ${THEMES[c.theme] || ""} · ${plusTag()}</p>
          <h1 class="title reveal">${c.title}</h1>
          <p class="lead reveal">${c.hook}</p>
          ${c.question ? `<p class="statement reveal">${c.question}</p>` : ""}
        </section>
        ${paywall("La dernière étude de cas est gratuite ; les précédentes sont dans les archives des abonnés.")}`;
      return;
    }
    const linkedNews = (c.news || []).map((nid) => byId(news, nid)).filter(Boolean);
    const eps = episodesFor("cas", c.id);
    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/etudes">‹ Étude de cas</a>
        <p class="eyebrow reveal">Étude de cas · ${THEMES[c.theme] || ""}</p>
        ${c.author ? `<p class="byline reveal">Par ${c.author} · ${formatDate(c.date)}</p>` : ""}
        <h1 class="title reveal">${c.title}</h1>
        <p class="lead reveal">${c.hook}</p>
        ${heroImage(c.image)}
      </section>

      ${eps.length ? `<section class="wrap">${eps.map((ep) => episodeCard(ep, { fromCase: true })).join("")}</section>` : ""}

      ${c.chain && c.chain.length ? `
      <section class="section alt">
        <div class="wrap">
          ${c.question ? `<p class="eyebrow reveal">La question</p><h2 class="title reveal">${c.question}</h2>` : ""}
          <ol class="chain">
            ${c.chain.map((st) => `
              <li class="reveal"><span class="chain-label">${st.label}</span><p>${cite(st.text, c.sources)}</p></li>`).join("")}
          </ol>
        </div>
      </section>` : ""}

      ${(c.sections || []).map((sec, i) => `
        <section class="section ${i % 2 ? "alt" : ""}">
          <div class="wrap">
            <h2 class="title reveal">${sec.title}</h2>
            ${sec.paragraphs.map((p) => `<p class="copy reveal">${para(p, c.sources)}</p>`).join("")}
          </div>
        </section>
        ${i === 0 ? visualsBlock(c.visuals) : ""}
      `).join("")}

      ${c.takeaways && c.takeaways.length ? `
      <section class="wrap">
        <div class="panel ${c.theme} reveal">
          <p class="eyebrow">Ce qu'il faut retenir</p>
          <ul class="takeaways">${c.takeaways.map((t) => `<li>${cite(t, c.sources)}</li>`).join("")}</ul>
        </div>
      </section>` : ""}

      ${linkedNews.length ? `
      <section class="section alt">
        <div class="wrap">
          <h2 class="title reveal">Les actus du dossier.</h2>
          ${linkedNews.map(newsCard).join("")}
        </div>
      </section>` : ""}

      ${sourcesBlock(c.sources)}
    `;
    mountVisuals(c.visuals);
  }

  // Les cours liés à une actu : ceux choisis par la rédaction, plus ceux que son sujet appelle
  // (une actu sur les taux renvoie toujours au cours sur l'inflation et les taux, etc.).
  const COURSE_TOPICS = [
    ["inflation-taux", /taux directeur|taux d.interet|banque centrale|inflation|politique monetaire|central bank|interest rate|policy rate|banco central|tipos? de interes|tasa de interes/],
    ["droits-de-douane", /droits? de douane|tarifs? douanier|protectionnisme|tariffs?\b|aranceles?/],
    ["routes-maritimes", /ormuz|suez|malacca|bab el-mandeb|mer rouge|canal de panama|detroit/],
    ["semi-conducteurs", /semi-conducteur|puces? electronique|tsmc/],
    ["sanctions", /sanction|embargo/],
    ["dollar", /monnaie de reserve|devalu|taux de change|\bdevises?\b/],
  ];
  // Une question d'accroche par cours, pour donner envie de cliquer.
  const COURSE_HOOK = {
    "inflation-taux": "C'est quoi un taux directeur, et pourquoi la banque centrale le change ?",
    "droits-de-douane": "Les droits de douane : qui paie vraiment ?",
    "routes-maritimes": "Pourquoi quelques détroits tiennent toute l'économie mondiale ?",
    "semi-conducteurs": "Pourquoi les puces électroniques sont devenues un enjeu de puissance ?",
    "sanctions": "Les sanctions économiques, ça marche vraiment ?",
    "dollar": "Pourquoi le dollar domine le monde ?",
  };
  function coursesFor(n) {
    const text = fold([n.title, n.summary, ...(n.points || [])].join(" "));
    const auto = COURSE_TOPICS.filter(([, re]) => re.test(text)).map(([id]) => id);
    return [...new Set([...auto, ...(n.dossiers || [])])].map((x) => byId(dossiers, x)).filter(Boolean);
  }
  function learnCard(d) {
    return `
      <a class="learn-card ${d.theme} reveal" href="#/cours/${d.id}">
        <span class="learn-icon" aria-hidden="true">📘</span>
        <span class="learn-body">
          <span class="learn-kicker">Le cours pour comprendre · ${d.minutes} min${courseLocked(d) ? " · " + plusTag() : ""}</span>
          <span class="learn-title">${COURSE_HOOK[d.id] || d.title}</span>
        </span>
        <span class="chev" aria-hidden="true">›</span>
      </a>`;
  }

  // « Pour aller plus loin » sous une actu (champ `deep` de data/news.js) : des blocs facultatifs, rendus dans
  // l'ordre où ils sont écrits, pour varier d'une actu à l'autre : contexte, positions des acteurs côte à côte,
  // échéances à surveiller, encadré « comment ça marche », chiffres de fond.
  function deepBlock(n) {
    const d = n.deep;
    if (!d) return "";
    const src = n.sources, words = JSON.stringify(d).split(/\s+/).length;
    const blocks = Object.entries(d).map(([kind, b]) => {
      if (kind === "context") return `
        <div class="deep-part"><p class="eyebrow">${I18N.t("Le contexte")}</p>${b.title ? `<h3>${b.title}</h3>` : ""}
          ${b.paragraphs.map((t) => `<p class="copy">${para(t, src)}</p>`).join("")}</div>`;
      if (kind === "sides") return `
        <div class="deep-part"><p class="eyebrow">${I18N.t("Les positions")}</p>${b.title ? `<h3>${b.title}</h3>` : ""}
          <div class="deep-sides">${b.items.map((x, i) => `<div class="deep-side s${i % 4}"><b>${x.who}</b><p>${cite(x.says, src)}</p></div>`).join("")}</div></div>`;
      if (kind === "watch") return `
        <div class="deep-part"><p class="eyebrow">${I18N.t("À surveiller")}</p>${b.title ? `<h3>${b.title}</h3>` : ""}
          <ol class="deep-watch">${b.items.map((x) => `<li><span class="deep-when">${x.when}</span><span>${cite(x.what, src)}</span></li>`).join("")}</ol></div>`;
      if (kind === "explainer") return `
        <aside class="art-box deep-part"><p class="eyebrow">${I18N.t("Comment ça marche")}</p>${b.title ? `<h3>${b.title}</h3>` : ""}
          ${(Array.isArray(b.text) ? b.text : [b.text]).map((t) => `<p>${cite(t, src)}</p>`).join("")}</aside>`;
      if (kind === "numbers") return `
        <div class="deep-part"><p class="eyebrow">${I18N.t("Les chiffres de fond")}</p>${b.title ? `<h3>${b.title}</h3>` : ""}
          <div class="deep-numbers ${n.theme}">${b.items.map((x) => `<div><span class="grad ${n.theme}">${x.value}</span><p>${cite(x.label, src)}</p></div>`).join("")}</div></div>`;
      return "";
    }).join("");
    return `
      <section class="section deep">
        <div class="wrap">
          <p class="eyebrow reveal">${I18N.t("Pour aller plus loin")} · ${I18N.t("{n} min de lecture").replace("{n}", Math.max(2, Math.round(words / 200)))}</p>
          <div class="reveal">${blocks}</div>
        </div>
      </section>`;
  }

  // « Côté marchés » (demande de l'auteur, 31 oct. 2026 : le côté finance d'une actu) : champ `markets` de
  // data/news.js { text?, items: [{ name, ticker?, move?, why }] } : les entreprises touchées et ce qu'en dit la Bourse,
  // sourcé comme le reste. Pour comprendre, jamais un conseil d'achat.
  // Encadré verrouillé (Finance) : le titre et un avant-goût, puis le lien vers l'abonnement.
  function finTeaser(title, hint) {
    return `
      <section class="section">
        <div class="wrap">
          <div class="fin-teaser reveal">
            <p class="eyebrow"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span> ${plusTag()}</p>
            <h2>${title}</h2>
            ${hint ? `<p class="fin-hint">${hint}</p>` : ""}
            <a class="pill-btn blue" href="#/abonnement">${I18N.t("Débloquer avec")} ${offre.name}</a>
          </div>
        </div>
      </section>`;
  }

  // « Ça s'est déjà passé » (demande de l'auteur, 31 oct. 2026 : un maximum d'exemples passés en finance) : champ
  // `past` de data/news.js { title?, items: [{ when, what, lesson? }] } : des précédents datés et sourcés, avec ce qu'ils
  // ont donné pour les marchés ou les investisseurs.
  function pastBlock(n) {
    const p = n.past;
    if (!p || !(p.items || []).length) return "";
    if (!isPlus()) return finTeaser(I18N.t("Ça s'est déjà passé."), p.items.map((x) => x.when).join(" · "));
    const src = n.sources;
    return `
      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span></p>
          <h2 class="title reveal">${I18N.t("Ça s'est déjà passé.")}</h2>
          ${p.title ? `<p class="copy reveal">${p.title}</p>` : ""}
          <ol class="past reveal">${p.items.map((x) => `
            <li><span class="past-when">${x.when}</span><div><p>${cite(x.what, src)}</p>${x.lesson ? `<p class="past-lesson">${cite(x.lesson, src)}</p>` : ""}</div></li>`).join("")}</ol>
        </div>
      </section>`;
  }

  // « L'analyse Geonomix » (demande de l'auteur, 10 déc. 2026 : « développer les actus finance, faire l'analyse : ce que
  // valait l'action, TRI, VAN… comme les sites de finance ») : champ `analyse` de data/news.js, blocs facultatifs :
  //   intro, cours {name, unit, points [{d, v, src}], ref? {label, v, src}, note?}, valo [{value, label, src}],
  //   calc {title?, text?, unit, price, priceLabel, base, baseLabel, years, rate, growth, conv, exit, hyp [], scenarios
  //   [{name, tone, what, set {rate, growth, conv, exit}}]}, avis [{who, what}], risques [].
  // Le calcul (VAN, TRI, délai de récupération) se refait en direct dans la page ; ses réglages de départ sont des
  // hypothèses Geonomix, toujours écrites comme telles ; les chiffres de départ (prix, Ebitda) sont sourcés.
  const fmtN = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString(I18N.lang || "fr", { minimumFractionDigits: d, maximumFractionDigits: d });
  function anCompute(c, s) {
    const N = c.years || 10, flows = [];
    let e = c.base;
    for (let t = 1; t <= N; t++) { if (t > 1) e *= 1 + s.growth / 100; flows.push(e * s.conv / 100 + (t === N && s.exit ? e * s.exit : 0)); }
    const npv = (r) => flows.reduce((a, f, i) => a + f / (1 + r) ** (i + 1), -c.price);
    let lo = -0.9, hi = 1.5, irr = null;
    if (npv(lo) > 0 && npv(hi) < 0) { for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; npv(m) > 0 ? (lo = m) : (hi = m); } irr = (lo + hi) / 2; }
    let cum = -c.price, back = null; const path = [cum];
    flows.forEach((f, i) => { cum += f / (1 + s.rate / 100) ** (i + 1); path.push(cum); if (back === null && cum >= 0) back = i + 1; });
    return { van: npv(s.rate / 100), irr, back, path, N };
  }
  function anPaint(box) {
    const c = JSON.parse(box.dataset.calc), s = {};
    box.querySelectorAll("input[type=range]").forEach((i) => { s[i.name] = +i.value; const o = box.querySelector(`[data-out="${i.name}"]`); if (o) o.textContent = fmtN(+i.value, i.step < 1 ? 1 : 0) + (i.name === "exit" ? " ×" : " %"); });
    const r = anCompute(c, s), u = c.unit;
    const van = box.querySelector(".an-van b"), irr = box.querySelector(".an-irr b"), back = box.querySelector(".an-back b");
    van.textContent = (r.van >= 0 ? "+" : "−") + fmtN(Math.abs(r.van), Math.abs(r.van) < 1 ? 2 : 1) + " " + u;
    van.parentNode.className = "an-res an-van " + (r.van >= 0 ? "up" : "down");
    irr.textContent = r.irr === null ? "—" : fmtN(r.irr * 100) + " %";
    irr.parentNode.className = "an-res an-irr " + (r.irr !== null && r.irr * 100 >= s.rate ? "up" : "down");
    back.textContent = r.back ? I18N.t("{n} ans").replace("{n}", r.back) : I18N.t("pas en {n} ans").replace("{n}", r.N);
    const W = 320, H = 120, P = 6, mn = Math.min(...r.path, 0), mx = Math.max(...r.path, 0), y = (v) => P + (H - 2 * P) * (mx - v) / (mx - mn || 1), x = (i) => P + (W - 2 * P) * i / r.N;
    const d = r.path.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
    box.querySelector(".an-curve").innerHTML = `<line x1="${P}" x2="${W - P}" y1="${y(0)}" y2="${y(0)}" class="an-zero"/><path d="${d}" class="${r.van >= 0 ? "up" : "down"}"/>${r.path.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="2.4" class="${v >= 0 ? "up" : "down"}"/>`).join("")}`;
    box.querySelectorAll(".an-scn").forEach((b) => b.setAttribute("aria-pressed", String(Object.entries(JSON.parse(b.dataset.set)).every(([k, v]) => s[k] === v))));
  }
  if (!window.__anBound) {
    window.__anBound = true;
    document.addEventListener("input", (e) => { const b = e.target.closest && e.target.closest(".an-calc"); if (b) anPaint(b); });
    document.addEventListener("click", (e) => {
      const sc = e.target.closest && e.target.closest(".an-scn"); if (!sc) return;
      const b = sc.closest(".an-calc"); Object.entries(JSON.parse(sc.dataset.set)).forEach(([k, v]) => { const i = b.querySelector(`input[name="${k}"]`); if (i) i.value = v; });
      anPaint(b);
    });
  }
  // Vraies courbes de Bourse (Yahoo Finance, data/cours.js fabriqué par la GitHub Action « Cours de Bourse »).
  // Demande de l'auteur (10 déc. 2026) : « des courbes sur l'évolution de l'action, de l'obligation, sur 1 an, 5 mois, 5 ans… comme les pros ».
  // Champ `analyse.graph` : [{ sym, name?, bench?, kind?: "rate", at?: "AAAA-MM-JJ", why? }].
  const AN_D0 = Date.UTC(2000, 0, 1), AN_DAY = 86400000;
  const AN_PER = [["1M", 31], ["6M", 183], ["1A", 366], ["5A", 1830]];
  let anCoursWait = null;
  function anNeedCours() {
    if (window.GEOCO.cours) return Promise.resolve(window.GEOCO.cours);
    if (!anCoursWait) anCoursWait = new Promise((ok) => {
      const s = document.createElement("script"); s.src = "data/cours.js";
      s.onload = () => ok(window.GEOCO.cours || null); s.onerror = () => { anCoursWait = null; ok(null); };
      document.head.appendChild(s);
    });
    return anCoursWait;
  }
  function anSeries(sym) {
    const c = window.GEOCO.cours, s = c && c.data && c.data[sym]; if (!s) return null;
    if (!s._d) { let d = 0; s._d = s.t.map((x) => (d += x)); }
    return s;
  }
  const anDate = (day, o) => new Date(AN_D0 + day * AN_DAY).toLocaleDateString(I18N.lang || "fr", Object.assign({ timeZone: "UTC" }, o || { day: "numeric", month: "short", year: "numeric" }));
  const anDay = (iso) => Math.round((Date.parse(iso) - AN_D0) / AN_DAY);
  function anGraph(g, n, src) {
    const rate = g.kind === "rate";
    return `
      <div class="an-card an-graph${rate ? " rate" : ""}" data-sym="${g.sym}" data-bench="${g.bench || ""}" data-at="${g.at || n.date}" data-per="${g.per || (rate ? "1A" : "6M")}" data-rate="${rate ? 1 : ""}">
        <div class="ag-top">
          <h3>${g.name || g.sym}<small>${g.sym.replace(/^\^/, "")}</small></h3>
          <p class="ag-now"><b></b><span></span></p>
        </div>
        <div class="ag-bar">
          <div class="ag-per" role="group">${AN_PER.map(([k]) => `<button type="button" data-p="${k}">${I18N.t(k)}</button>`).join("")}</div>
          ${g.bench ? `<button type="button" class="ag-cmp" aria-pressed="false">${I18N.t("Comparer à")} <span></span></button>` : ""}
        </div>
        <div class="ag-plot"><svg class="ag-svg" role="img" aria-label="${g.name || g.sym}"></svg><p class="ag-tip" hidden></p><p class="ag-wait">${I18N.t("Courbe en cours de chargement…")}</p></div>
        <div class="ag-stats"></div>
        ${g.why ? `<p class="an-small">${cite(g.why, src)}</p>` : ""}
        <p class="an-src ag-src"></p>
      </div>`;
  }
  function anStats(d, v, rate) {
    const first = v[0], last = v[v.length - 1];
    let hi = -Infinity, lo = Infinity, peak = -Infinity, dd = 0; const r = [];
    for (let i = 0; i < v.length; i++) {
      hi = Math.max(hi, v[i]); lo = Math.min(lo, v[i]); peak = Math.max(peak, v[i]);
      if (!rate) dd = Math.min(dd, v[i] / peak - 1);
      if (i && !rate) r.push(Math.log(v[i] / v[i - 1]));
    }
    let vol = null;
    if (r.length > 5) {
      const m = r.reduce((a, b) => a + b, 0) / r.length, sd = Math.sqrt(r.reduce((a, b) => a + (b - m) ** 2, 0) / (r.length - 1));
      vol = sd * Math.sqrt(365.25 / ((d[d.length - 1] - d[0]) / r.length));
    }
    return { chg: rate ? last - first : (last / first - 1) * 100, hi, lo, dd: dd * 100, vol: vol === null ? null : vol * 100 };
  }
  function anGraphPaint(box) {
    const s = anSeries(box.dataset.sym), wait = box.querySelector(".ag-wait");
    if (!s) { wait.textContent = I18N.t("Courbe pas encore disponible : elle arrive avec la prochaine mise à jour des cours."); return; }
    wait.hidden = true;
    const rate = !!box.dataset.rate, per = box.dataset.per, days = (AN_PER.find((p) => p[0] === per) || AN_PER[1])[1];
    const end = s._d[s._d.length - 1], from = end - days;
    let i0 = s._d.findIndex((d) => d >= from); if (i0 < 0) i0 = 0; if (i0 > 0) i0--;
    const D = s._d.slice(i0), V = s.v.slice(i0);
    const b = box.dataset.bench && anSeries(box.dataset.bench), cmp = b && box.querySelector(".ag-cmp").getAttribute("aria-pressed") === "true";
    if (b) box.querySelector(".ag-cmp span").textContent = b.n;
    let Y = V, BY = null;
    if (cmp) {
      const at = (day) => { let k = 0; while (k + 1 < b._d.length && b._d[k + 1] <= day) k++; return b.v[k]; };
      const b0 = at(D[0]); Y = V.map((x) => (x / V[0]) * 100); BY = D.map((d) => (at(d) / b0) * 100);
    }
    const all = BY ? Y.concat(BY) : Y; let mn = Math.min(...all), mx = Math.max(...all); const pad = (mx - mn) * 0.08 || 1; mn -= pad; mx += pad;
    const svgEl = box.querySelector(".ag-svg"), W = Math.max(280, Math.round(svgEl.getBoundingClientRect().width || box.clientWidth - 36)), H = W < 480 ? 190 : 240, L = 4, R = 52, T = 12, B = 26;
    svgEl.setAttribute("viewBox", `0 0 ${W} ${H}`); svgEl.setAttribute("height", H);
    const x = (d) => L + (W - L - R) * (d - D[0]) / ((D[D.length - 1] - D[0]) || 1), y = (v) => T + (H - T - B) * (mx - v) / (mx - mn);
    const st = anStats(D, V, rate), up = st.chg >= 0, cls = up ? "up" : "down";
    const path = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(D[i]).toFixed(1)},${y(v).toFixed(1)}`).join("");
    const unit = rate ? " %" : " " + (s.c === "USD" ? "$" : s.c === "EUR" ? "€" : s.c);
    const fmtV = (v) => cmp ? fmtN(v, 1) : fmtN(v, Math.abs(v) >= 1000 ? 0 : 2);
    let grid = "";
    for (let k = 0; k <= 3; k++) { const v = mn + pad + (mx - mn - 2 * pad) * k / 3; grid += `<line x1="${L}" x2="${W - R}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" class="ag-grid"/><text x="${W - R + 6}" y="${(y(v) + 4).toFixed(1)}" class="ag-yl">${fmtV(v)}</text>`; }
    const nx = W < 480 ? 3 : 4; let xl = "";
    for (let k = 0; k < nx; k++) { const d = D[0] + (D[D.length - 1] - D[0]) * (k + 0.5) / nx; xl += `<text x="${x(d).toFixed(1)}" y="${H - 7}" text-anchor="middle" class="ag-xl">${anDate(d, days > 400 ? { year: "numeric" } : days > 40 ? { month: "short", year: "2-digit" } : { day: "numeric", month: "short" })}</text>`; }
    const atD = anDay(box.dataset.at); const mark = atD >= D[0] && atD <= D[D.length - 1] ? `<line x1="${x(atD)}" x2="${x(atD)}" y1="${T}" y2="${H - B}" class="ag-mark"/><text x="${x(atD) - 4}" y="${T + 10}" text-anchor="end" class="ag-markt">${I18N.t("L'actu")}</text>` : "";
    const area = `${path(Y)}L${x(D[D.length - 1]).toFixed(1)},${H - B}L${x(D[0]).toFixed(1)},${H - B}Z`;
    box.querySelector(".ag-svg").innerHTML = `${grid}${xl}<path d="${area}" class="ag-area ${cls}"/>${BY ? `<path d="${path(BY)}" class="ag-bench"/>` : ""}<path d="${path(Y)}" class="ag-line ${cls}"/>${mark}<line class="ag-x" y1="${T}" y2="${H - B}" x1="-9" x2="-9"/><circle class="ag-dot" r="4" cx="-9" cy="-9"/>`;
    const now = box.querySelector(".ag-now");
    now.querySelector("b").textContent = fmtN(V[V.length - 1], Math.abs(V[V.length - 1]) >= 1000 ? 0 : 2) + unit;
    const chgTxt = rate ? `${up ? "+" : "−"}${fmtN(Math.abs(st.chg) * 100, 0)} ${I18N.t("pb")}` : `${up ? "+" : "−"}${fmtN(Math.abs(st.chg))} %`;
    now.querySelector("span").className = cls; now.querySelector("span").textContent = `${chgTxt} · ${I18N.t(per)}`;
    const cell = (k, v, c) => `<div><small>${k}</small><b class="${c || ""}">${v}</b></div>`;
    const bst = BY ? (BY[BY.length - 1] / 100 - 1) * 100 : null;
    box.querySelector(".ag-stats").innerHTML =
      cell(I18N.t("Variation"), chgTxt, cls) +
      cell(I18N.t("Plus haut"), fmtN(st.hi, st.hi >= 1000 ? 0 : 2) + unit) + cell(I18N.t("Plus bas"), fmtN(st.lo, st.lo >= 1000 ? 0 : 2) + unit) +
      (rate ? "" : cell(I18N.t("Volatilité (an)"), st.vol === null ? "–" : fmtN(st.vol, 0) + " %")) +
      (rate ? "" : cell(I18N.t("Pire baisse"), "−" + fmtN(Math.abs(st.dd), 1) + " %", "down")) +
      (bst !== null ? cell(b.n, `${bst >= 0 ? "+" : "−"}${fmtN(Math.abs(bst))} %`, bst >= 0 ? "up" : "down") : "");
    const c = window.GEOCO.cours;
    box.querySelector(".ag-src").innerHTML = `${I18N.t("Cours de clôture")} : <a href="${c.source.url}" target="_blank" rel="noopener">${c.source.short}</a> · ${I18N.t("dernier cours le {d}").replace("{d}", anDate(anDay(s.u)))}`;
    box.querySelectorAll(".ag-per button").forEach((bt) => bt.setAttribute("aria-pressed", String(bt.dataset.p === per)));
    box._ag = { D, Y, V, x, y, cmp, unit, W };
  }
  function anGraphMove(box, ev) {
    const g = box._ag; if (!g) return;
    const svg = box.querySelector(".ag-svg"), r = svg.getBoundingClientRect();
    const px = ((ev.clientX - r.left) / r.width) * g.W;
    let k = 0, best = Infinity; g.D.forEach((d, i) => { const dx = Math.abs(g.x(d) - px); if (dx < best) { best = dx; k = i; } });
    const X = g.x(g.D[k]), Yp = g.y(g.Y[k]);
    const ln = svg.querySelector(".ag-x"), dot = svg.querySelector(".ag-dot");
    ln.setAttribute("x1", X); ln.setAttribute("x2", X); dot.setAttribute("cx", X); dot.setAttribute("cy", Yp);
    const tip = box.querySelector(".ag-tip"); tip.hidden = false;
    tip.textContent = `${anDate(g.D[k])} · ${fmtN(g.V[k], Math.abs(g.V[k]) >= 1000 ? 0 : 2)}${g.unit}`;
    tip.style.left = Math.min(Math.max((X / g.W) * 100, 22), 78) + "%";
  }
  function anGraphsMount(root) {
    const boxes = root.querySelectorAll(".an-graph"); if (!boxes.length) return;
    anNeedCours().then(() => boxes.forEach((b) => b.isConnected && anGraphPaint(b)));
  }
  if (!window.__agBound) {
    window.__agBound = true;
    document.addEventListener("click", (e) => {
      const t = e.target.closest && e.target.closest(".ag-per button, .ag-cmp"); if (!t) return;
      const box = t.closest(".an-graph");
      if (t.dataset.p) box.dataset.per = t.dataset.p; else t.setAttribute("aria-pressed", String(t.getAttribute("aria-pressed") !== "true"));
      anGraphPaint(box);
    });
    document.addEventListener("pointermove", (e) => { const p = e.target.closest && e.target.closest(".ag-plot"); if (p) anGraphMove(p.closest(".an-graph"), e); });
    document.addEventListener("pointerdown", (e) => { const p = e.target.closest && e.target.closest(".ag-plot"); if (p) anGraphMove(p.closest(".an-graph"), e); });
  }
  // « Ce qu'en disent les pros » : champ `analyse.pros` = { consensus?: {buy, hold, sell, text?, src}, lecture?, items: [{who, role?, stance: achat (colonne « confiants ») | neutre | vente (« prudents »), rating? (pastille, ex. « Neutre · objectif 45 $ »), what, record?}] }.
  function anPros(p, src) {
    if (!p || !(p.items || []).length) return "";
    const item = (x) => `<div class="pro ${x.stance}"><p class="pro-h"><b>${x.who}</b>${x.role ? `<small>${x.role}</small>` : ""}${x.rating ? `<span class="pro-st ${x.stance}">${x.rating}</span>` : ""}</p><p>${cite(x.what, src)}</p>${x.record ? `<p class="pro-rec">${cite(x.record, src)}</p>` : ""}</div>`;
    const bulls = p.items.filter((x) => x.stance === "achat"), bears = p.items.filter((x) => x.stance !== "achat");
    const c = p.consensus, tot = c ? (c.buy || 0) + (c.hold || 0) + (c.sell || 0) : 0;
    return `
      <div class="an-card an-pros reveal">
        <h3>${I18N.t("Ce qu'en disent les pros")}</h3>
        ${c && tot ? `<div class="pro-cons"><div class="pro-bar">${[["buy", "achat"], ["hold", "neutre"], ["sell", "vente"]].map(([k, s]) => c[k] ? `<i class="${s}" style="flex:${c[k]}">${c[k]}</i>` : "").join("")}</div><p class="an-small">${cite(c.text || "", src)}</p></div>` : ""}
        <div class="pro-cols">
          ${bulls.length ? `<div><p class="pro-side up">${I18N.t("Les plus confiants")}</p>${bulls.map(item).join("")}</div>` : ""}
          ${bears.length ? `<div><p class="pro-side down">${I18N.t("Les plus prudents")}</p>${bears.map(item).join("")}</div>` : ""}
        </div>
        ${p.lecture ? `<p class="pro-lect"><b>${I18N.t("Comment les lire")}</b> ${cite(p.lecture, src)}</p>` : ""}
      </div>`;
  }
  function anCours(k, src) {
    const p = k.points || []; if (p.length < 2) return "";
    const W = 340, H = 150, L = 8, R = 8, T = 22, B = 30, vals = p.map((x) => x.v).concat(k.ref ? [k.ref.v] : []);
    let mn = Math.min(...vals), mx = Math.max(...vals); const pad = (mx - mn) * 0.15 || 1; mn -= pad; mx += pad;
    const x = (i) => L + (W - L - R) * i / (p.length - 1), y = (v) => T + (H - T - B) * (mx - v) / (mx - mn);
    const chg = (p[p.length - 1].v / p[0].v - 1) * 100, cls = chg >= 0 ? "up" : "down";
    const d = p.map((q, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(q.v).toFixed(1)}`).join("");
    const cites = [...new Set(p.map((q) => q.src).concat(k.ref ? [k.ref.src] : []).filter(Boolean))].map((n) => `[${n}]`).join("");
    return `
      <div class="an-card an-cours">
        <h3>${I18N.t("Ce que valait l'action")}${k.name ? ` · ${k.name}` : ""}</h3>
        <p class="an-chg ${cls}">${chg >= 0 ? "+" : "−"}${fmtN(Math.abs(chg))} %<small> ${p[0].d} → ${p[p.length - 1].d}</small></p>
        <svg viewBox="0 0 ${W} ${H}" class="an-svg" role="img" aria-label="${I18N.t("Ce que valait l'action")}">
          ${k.ref ? `<line x1="${L}" x2="${W - R}" y1="${y(k.ref.v)}" y2="${y(k.ref.v)}" class="an-ref"/><text x="${L}" y="${y(k.ref.v) - 6}" text-anchor="start" class="an-reft">${k.ref.label} : ${fmtN(k.ref.v, 2)} ${k.unit}</text>` : ""}
          <path d="${d}" class="${cls}"/>
          ${p.map((q, i) => `<circle cx="${x(i)}" cy="${y(q.v)}" r="3.5" class="${cls}"/><text x="${x(i)}" y="${H - 8}" text-anchor="${i === 0 ? "start" : i === p.length - 1 ? "end" : "middle"}" class="an-d">${q.d}</text><text x="${x(i)}" y="${y(q.v) - 8}" text-anchor="${i === 0 ? "start" : i === p.length - 1 ? "end" : "middle"}" class="an-v">${fmtN(q.v, 2)}</text>`).join("")}
        </svg>
        ${k.note ? `<p class="an-small">${cite(k.note, src)}</p>` : ""}
        <p class="an-src">${cite(cites, src)}</p>
      </div>`;
  }
  function anCalc(c, src) {
    const sl = (name, label, min, max, step) => c[name] === undefined ? "" : `
      <label class="an-sl"><span>${label}</span><output data-out="${name}"></output>
        <input type="range" name="${name}" min="${min}" max="${max}" step="${step}" value="${c[name]}"></label>`;
    const calc = { price: c.price, base: c.base, years: c.years || 10, unit: c.unit };
    return `
      <div class="an-card an-calc" data-calc='${JSON.stringify(calc)}'>
        <h3>${c.title || I18N.t("Le calcul Geonomix : VAN et TRI")}</h3>
        ${c.text ? `<p class="an-small">${cite(c.text, src)}</p>` : ""}
        <div class="an-in">
          <div><small>${c.priceLabel}</small><b>${fmtN(c.price)} ${c.unit}</b></div>
          <div><small>${c.baseLabel}</small><b>${fmtN(c.base, 2)} ${c.unit}</b></div>
          <div><small>${I18N.t("Prix payé / Ebitda")}</small><b>${fmtN(c.price / c.base)} ×</b></div>
        </div>
        ${(c.scenarios || []).length ? `<div class="an-scns">${c.scenarios.map((s) => `<button type="button" class="an-scn ${s.tone || ""}" data-set='${JSON.stringify(s.set)}' title="${(s.what || "").replace(/"/g, "&quot;")}">${s.name}</button>`).join("")}</div>` : ""}
        ${sl("rate", I18N.t("Taux d'actualisation (le rendement exigé)"), 4, 14, 0.5)}
        ${sl("growth", I18N.t("Croissance de l'Ebitda par an"), -5, 30, 0.5)}
        ${sl("conv", I18N.t("Part de l'Ebitda qui reste en cash"), 20, 90, 5)}
        ${sl("exit", I18N.t("Revente au bout de {n} ans, en fois l'Ebitda").replace("{n}", c.years || 10), 0, 30, 0.5)}
        <div class="an-out">
          <p class="an-res an-van"><small>${I18N.t("VAN")}</small><b></b></p>
          <p class="an-res an-irr"><small>${I18N.t("TRI")}</small><b></b></p>
          <p class="an-res an-back"><small>${I18N.t("Mise récupérée en")}</small><b></b></p>
        </div>
        <svg viewBox="0 0 320 120" class="an-svg an-curve" aria-hidden="true"></svg>
        <p class="an-small an-legend">${I18N.t("La courbe : l'argent mis au départ, puis ce qui revient chaque année, ramené à aujourd'hui. Elle passe au-dessus du trait quand la mise est remboursée.")}</p>
        <details class="an-how"><summary>${I18N.t("Comment lire VAN et TRI")}</summary>
          <p>${I18N.t("La VAN (valeur actuelle nette) additionne tout ce que l'achat rapporte, chaque année ramenée à aujourd'hui avec le taux d'actualisation, moins le prix payé. Positive : l'achat crée de la valeur pour ce rendement exigé. Négative : il en détruit.")}</p>
          <p>${I18N.t("Le TRI (taux de rendement interne) est le taux qui met la VAN à zéro : le rendement annuel de l'achat. On le compare au rendement exigé : au-dessus, c'est une bonne affaire.")}</p>
        </details>
        ${(c.hyp || []).length ? `<ul class="an-hyp">${c.hyp.map((h) => `<li>${cite(h, src)}</li>`).join("")}</ul>` : ""}
        <p class="an-src">${I18N.t("Hypothèses Geonomix pour comprendre, pas des prévisions de l'entreprise ni un conseil.")}</p>
      </div>`;
  }
  function analyseBlock(n) {
    const a = n.analyse;
    if (!a) return "";
    if (!isPlus()) return finTeaser(I18N.t("L'analyse Geonomix."), [a.graph && I18N.t("Les courbes sur 5 ans"), a.cours && I18N.t("Ce que valait l'action"), a.pros && I18N.t("Ce qu'en disent les pros"), a.calc && I18N.t("VAN et TRI"), a.avis && I18N.t("Ce qu'en disent les analystes")].filter(Boolean).join(" · "));
    const src = n.sources;
    return `
      <section class="section analyse">
        <div class="wrap">
          <p class="eyebrow reveal"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span></p>
          <h2 class="title reveal">${I18N.t("L'analyse Geonomix.")}</h2>
          ${[].concat(a.intro || []).map((t) => `<p class="copy reveal">${para(t, src)}</p>`).join("")}
          ${[].concat(a.graph || []).map((g) => `<div class="reveal">${anGraph(g, n, src)}</div>`).join("")}
          <div class="an-grid reveal">
            ${a.cours ? anCours(a.cours, src) : ""}
            ${(a.valo || []).length ? `<div class="an-card an-valo"><h3>${I18N.t("Les chiffres qui font le prix")}</h3>${a.valo.map((v) => `<div class="an-kv"><b>${v.value}</b><span>${cite(v.label, src)}</span></div>`).join("")}</div>` : ""}
          </div>
          ${a.calc ? `<div class="reveal">${anCalc(a.calc, src)}</div>` : ""}
          ${anPros(a.pros, src)}
          ${(a.avis || []).length ? `<div class="an-card reveal"><h3>${I18N.t("Ce qu'en disent les analystes")}</h3>${a.avis.map((v) => `<p class="an-avis"><b>${v.who}</b> ${cite(v.what, src)}</p>`).join("")}</div>` : ""}
          ${(a.risques || []).length ? `<div class="an-card reveal"><h3>${I18N.t("Ce qui peut tout changer")}</h3><ul class="an-risk">${a.risques.map((r) => `<li>${cite(r, src)}</li>`).join("")}</ul></div>` : ""}
          <p class="mkt-note reveal">${I18N.t("Pour comprendre, pas un conseil pour acheter ou vendre.")}</p>
        </div>
      </section>`;
  }

  function marketsBlock(n) {
    const m = n.markets;
    if (!m || !(m.items || []).length) return "";
    if (!isPlus()) return finTeaser(I18N.t("Côté marchés."), m.items.map((x) => x.name).join(" · "));
    const src = n.sources, dir = (v) => (/^\s*[-−–]/.test(v || "") ? "down" : /^\s*\+/.test(v || "") ? "up" : "");
    return `
      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal"><span class="theme-chip fin"><i aria-hidden="true"></i>${I18N.t("Finance")}</span></p>
          <h2 class="title reveal">${I18N.t("Côté marchés.")}</h2>
          ${[].concat(m.text || []).map((t) => `<p class="copy reveal">${para(t, src)}</p>`).join("")}
          <div class="mkt reveal">${m.items.map((x) => `
            <div class="mkt-row">
              <div class="mkt-co"><b>${x.name}</b>${x.ticker ? `<small>${x.ticker}</small>` : ""}</div>
              ${x.move ? `<span class="mkt-move ${dir(x.move)}">${x.move}</span>` : ""}
              <p>${cite(x.why, src)}</p>
            </div>`).join("")}</div>
          <p class="mkt-note reveal">${I18N.t("Pour comprendre, pas un conseil pour acheter ou vendre.")} <a href="#/lexique">${I18N.t("Les mots de la Bourse")} ›</a></p>
        </div>
      </section>`;
  }

  function renderNews(id) {
    const n = byId(news, id);
    if (!n) return renderNotFound();
    const cult = (n.culture || []).map((c) => byId(culture, c)).filter(Boolean);
    const doss = coursesFor(n);
    // Actus Finance plus serrées (demande de l'auteur, 10 déc. 2026 : « moins d'espace entre les textes et les paragraphes »).
    app.classList.toggle("dense-fin", n.theme === "fin");
    if (finLocked(n)) {
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="#/actu">‹ Actu</a>
          <p class="eyebrow reveal">${themeChip(n.theme)} ${formatDate(n.date)} · ${plusTag()}</p>
          <h1 class="title reveal">${n.title}</h1>
          <p class="lead reveal">${n.summary}</p>
          ${!n.image && window.GeocoIllus ? `<figure class="news-illus reveal">${window.GeocoIllus.svg(n)}</figure>` : ""}
        </section>
        ${paywall(I18N.t("Le rideau Finance est compris dans l'abonnement : toutes les actus des marchés, ce qu'en dit la Bourse et les exemples du passé pour comprendre."))}`;
      return;
    }

    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/actu">‹ Actu</a>
        <p class="eyebrow reveal">${brkBadge(n)}${themeChip(n.theme)} ${formatDate(n.date)}${updBadge(n)}</p>
        <h1 class="title reveal">${n.title}</h1>
        <p class="lead reveal">${n.summary}</p>
        ${!n.image && window.GeocoIllus ? `<figure class="news-illus reveal">${window.GeocoIllus.svg(n)}</figure>` : ""}
        ${n.verify ? `<p class="verify-note reveal"><b>⚠️ ${I18N.t("Source à vérifier")}</b> ${n.verify} <a href="#src-1">${I18N.t("Voir les sources")} ›</a></p>` : ""}
        ${doss[0] ? learnCard(doss[0]) : ""}
        ${heroImage(n.image)}
      </section>

      ${episodesFor("news", n.id).length ? `<section class="wrap">${episodesFor("news", n.id).map((ep) => episodeCard(ep, { fromNews: n.id })).join("")}</section>` : ""}

      <section class="section alt">
        <div class="wrap">
          <p class="eyebrow reveal">Ce qui s'est passé</p>
          ${n.points.map((t) => `<p class="statement reveal">${cite(t, n.sources)}</p>`).join("")}
        </div>
      </section>

      ${visualsBlock(n.visuals)}

      <section class="section">
        <div class="wrap">
          <h2 class="title reveal">Pourquoi c'est important.</h2>
          ${n.why.map((p) => `<p class="copy reveal">${para(p, n.sources)}</p>`).join("")}
        </div>
      </section>

      ${n.next ? `<section class="wrap"><div class="next-box reveal"><p class="eyebrow">${I18N.t("Et après ?")}</p>${[].concat(n.next).map((x) => `<p><b>${x.when}</b> ${cite(x.what, n.sources)}</p>`).join("")}</div></section>` : ""}

      ${marketsBlock(n)}

      ${analyseBlock(n)}

      ${pastBlock(n)}

      ${deepBlock(n)}

      <section class="wrap">
        <div class="panel ${n.theme} reveal">
          <p class="eyebrow">Et moi, dans tout ça ?</p>
          <p>${n.forMe}</p>
        </div>
      </section>

      ${figuresBlock(n.figures)}

      ${cult.length ? `
      <section class="section alt">
        <div class="wrap">
          <h2 class="title reveal">À lire aussi.</h2>
          <p class="copy reveal">Pour aller plus loin que l'actu.</p>
          <div class="carousel">${cult.map(cultureTile).join("")}</div>
        </div>
      </section>` : ""}

      ${doss.length ? `
      <section class="section">
        <div class="wrap">
          <h2 class="title reveal">Les cours pour comprendre.</h2>
          <div class="group reveal">
            ${doss.map((d) => `
              <a class="row" href="#/cours/${d.id}">
                <span class="dot ${d.theme}"></span>
                <div class="row-main"><div class="row-title">${d.title}</div><div class="row-sub">${d.minutes} min · ${pisteTag(d)}</div></div>
                <span class="chev" aria-hidden="true">›</span>
              </a>`).join("")}
          </div>
        </div>
      </section>` : ""}

      ${sourcesBlock(n.sources)}
    `;
    bindFigures(n.figures, n.theme, n.sources);
    mountVisuals(n.visuals);
  }

  // ---------- Focus industrie ----------
  function focusLink([kind, id, label]) {
    const href = kind === "actu" ? `#/actu/${id}` : `#/cours/${id}`;
    return `<a class="tagpill" href="${href}">${label} ›</a>`;
  }

  // « L'enjeu de la semaine » : bloc partagé par la page Focus et les archives.
  // `between` : un bloc glissé juste sous « Pour aller plus loin » (le schéma de la chaîne dans le Focus), avant « À suivre ».
  function weeklyBlock(f, w, week, between = "") {
    return `
      <section class="section alt weekly">
        <div class="wrap">
          ${citeBlock()}<p class="eyebrow reveal weekly-label">${w.label || "L'enjeu de la semaine"} · ${week}</p>
          <h2 class="title reveal">${w.question}</h2>
          <div class="weekly-figs reveal">
            ${(w.figures || []).map((x) => `<div><div class="bigstat grad eco">${x.value}</div><p class="bigstat-label">${x.label}${x.src && f.sources[x.src - 1] ? ` <a class="cite" href="${f.sources[x.src - 1].url}" target="_blank" rel="noopener">(${f.sources[x.src - 1].short})</a>` : ""}</p></div>`).join("")}
          </div>
          ${w.paragraphs.map((p, i) => `<p class="copy reveal" style="margin-top:22px">${para(p, f.sources)}</p>${(w.refs || []).filter((r) => r.p === i).map((r) => { const a = byId(culture, r.article); const sec = a && a.sections[r.part - 1]; return a ? `<a class="weekly-ref reveal" href="#/articles/${a.id}/${r.part}"><span>Lire la suite dans l'article</span><b>${sec ? sec.title : a.title} ›</b></a>` : ""; }).join("")}`).join("")}
          ${(w.articles || []).map((id) => byId(culture, id)).filter(Boolean).map((a) => `<a class="news-card eco reveal weekly-article" href="#/articles/${a.id}"><p class="eyebrow">Pour aller plus loin · ${a.kind || "Article"}</p><h3>${a.title}</h3><span class="more">Lire l'analyse ›</span></a>`).join("")}
          ${w.article && byId(culture, w.article) ? `<a class="news-card eco reveal weekly-article" href="#/articles/${w.article}"><p class="eyebrow">Pour aller plus loin · ${byId(culture, w.article).kind || "Article"}</p><h3>${byId(culture, w.article).title}</h3><span class="more">Lire l'analyse ›</span></a>` : ""}
          ${citeFree()}${between ? `</div></section>${between}<section class="section alt weekly"><div class="wrap">` : ""}${w.toWatch && w.toWatch.length ? `
          <div class="towatch reveal">
            <p class="eyebrow">À suivre</p>
            <ol>
              ${w.toWatch.map((x) => `<li><span class="towatch-when">${x.when}</span><span class="towatch-what">${cite(x.text, f.sources)}</span></li>`).join("")}
            </ol>
          </div>` : ""}
        </div>
      </section>`;
  }

  // Archives des enjeux : les enjeux passés de chaque Focus (`pastWeekly`), puis l'enjeu des Focus
  // précédents. L'enjeu en cours (Focus le plus récent) n'y figure pas. Index 0 = `weekly`, k = pastWeekly[k-1].
  function archivedEnjeux() {
    const out = [];
    focusList.forEach((f, fi) => {
      if (f.weekly && fi > 0) out.push({ f, w: f.weekly, week: f.week, key: `${f.id}/0` });
      (f.pastWeekly || []).forEach((w, k) => out.push({ f, w, week: w.week, key: `${f.id}/${k + 1}` }));
    });
    return out;
  }
  const enjeuLocked = () => !isPlus();

  function renderEnjeux(fid, idx) {
    const list = archivedEnjeux();
    if (fid) {
      const e = list.find((x) => x.key === `${fid}/${idx}`);
      if (!e) return renderNotFound();
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="#/enjeux">‹ Enjeux passés</a>
          <p class="eyebrow reveal">Focus ${e.f.industry} · ${e.week}${enjeuLocked() ? " · " + plusTag() : ""}</p>
          <h1 class="title reveal">${e.w.question}</h1>
        </section>
        ${enjeuLocked() ? paywall("L'enjeu de la semaine est gratuit ; les enjeux des semaines passées sont dans les archives des abonnés.") : `
        ${weeklyBlock(e.f, e.w, e.week)}
        <section class="wrap" style="padding-bottom:8px">
          <a class="row reveal" href="#/focus/${e.f.id}"><div class="row-main"><div class="row-title">Le Focus ${e.f.industry}</div><div class="row-sub">${e.f.title}</div></div><span class="chev" aria-hidden="true">›</span></a>
        </section>
        ${sourcesBlock(e.f.sources)}`}`;
      return;
    }
    const cur = focusList[0];
    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/focus">‹ Focus</a>
        <p class="eyebrow reveal">Archives</p>
        <h1 class="title reveal">Les enjeux des semaines passées.</h1>
        <p class="lead reveal">Chaque semaine, le Focus pose une question d'actualité. Retrouve ici celles des semaines précédentes, avec leurs chiffres et leurs sources.</p>
      </section>
      ${cur && cur.weekly ? `
      <section class="wrap">
        <p class="eyebrow reveal">Cette semaine</p>
        <div class="group reveal">
          <a class="row" href="#/focus/${cur.id}"><div class="row-main"><div class="row-title">${cur.weekly.question}</div><div class="row-sub">Focus ${cur.industry} · ${cur.week}</div></div><span class="chev" aria-hidden="true">›</span></a>
        </div>
      </section>` : ""}
      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">Semaines passées</p>
          ${list.length ? `
          <div class="group reveal">
            ${list.map((e) => `<a class="row" href="#/enjeux/${e.key}"><div class="row-main"><div class="row-title">${e.w.question}</div><div class="row-sub">Focus ${e.f.industry} · ${e.week}${enjeuLocked() ? " · " + plusTag() : ""}</div></div><span class="chev" aria-hidden="true">›</span></a>`).join("")}
          </div>` : `<p class="copy reveal">Les enjeux des semaines passées seront rangés ici, semaine après semaine.</p>`}
        </div>
      </section>`;
  }

  // Carte du Focus : les [n] des textes deviennent des liens vers les sources (même objet à chaque appel).
  const focusMaps = new WeakMap();
  function focusMap(f) {
    if (!f.map) return null;
    if (!focusMaps.has(f)) {
      const withCites = (list) => (list || []).map((x) => ({ ...x, text: cite(x.text, f.sources) }));
      const m = { ...f.map };
      if (m.points) m.points = withCites(m.points);
      if (m.layers) m.layers = m.layers.map((l) => ({ ...l, points: withCites(l.points), flows: withCites(l.flows) }));
      focusMaps.set(f, m);
    }
    return focusMaps.get(f);
  }

  // « Face-à-face » : modèles concurrents d'un même segment, avec leurs prix en barres.
  function rivalsBlock(f) {
    const r = f.rivals;
    if (!r) return "";
    const nf = (v) => v.toLocaleString(LOCALE);
    return `
      <section class="section rivals">
        <div class="wrap">
          <p class="eyebrow reveal">Concurrence</p>
          <h2 class="title reveal">${r.title}</h2>
          <p class="lead reveal">${r.intro}</p>
          <div class="rivals-grid">
            ${r.groups.map((g) => {
              const max = Math.max(1, ...g.items.map((x) => x.value));
              return `
              <article class="rival-card reveal">
                <p class="rival-concept">${g.concept}</p>
                <h3>${g.title}</h3>
                ${g.items.length ? `<ul class="rival-bars">
                  ${g.items.map((x) => `<li>
                    <div class="rival-row"><span class="rival-name">${x.name}</span><span class="rival-val">${x.label || nf(x.value) + " " + g.unit}</span></div>
                    <div class="rival-track"><span style="width:${Math.max(4, (x.value / max) * 100).toFixed(1)}%"></span></div>
                    <span class="rival-origin">${x.origin}</span>
                  </li>`).join("")}
                </ul>` : ""}
                <p class="rival-text">${cite(g.text, f.sources)}</p>
              </article>`;
            }).join("")}
          </div>
        </div>
      </section>`;
  }

  // Schéma « De la mine au client » : étapes cliquables reliées par des flèches + globe aux flux animés.
  function chainBlock(f) {
    const c = f.chain;
    if (!c) return "";
    return `
      <section class="section supply">
        <div class="wrap">
          <p class="eyebrow reveal">La chaîne de production</p>
          <h2 class="title reveal">${c.title}</h2>
          <p class="lead reveal">${c.intro}</p>
          <div class="chain-modes reveal">
            <button type="button" class="chain-mode" data-mode="key" aria-pressed="true">L'essentiel</button>
            <button type="button" class="chain-mode" data-mode="all" aria-pressed="false">Tout voir</button>
            <button type="button" class="chain-mode tour" data-tour aria-pressed="false">▶ Visite guidée</button>
          </div>
          <ol class="chain-steps reveal" role="tablist">
            ${c.steps.map((s, i) => `<li><button type="button" class="chain-step" data-step="${s.id}" style="--c:${s.color}" aria-pressed="false"><span class="chain-n">${i + 1}</span><span class="chain-name">${s.label}</span></button></li>`).join("")}
          </ol>
          <div class="chain-globe-wrap reveal">
            <div class="chain-globe" id="chain-globe"></div>
            <div class="chain-card" id="chain-card"></div>
          </div>
        </div>
      </section>`;
  }
  function mountChain(f) {
    const c = f.chain;
    const el = app.querySelector("#chain-globe");
    if (!c || !el || !window.GeocoGlobe) return;
    const card = app.querySelector("#chain-card");
    const hasKey = !!(c.essentials && c.essentials.length);
    let flows = null, view = hasKey ? "key" : "all", tour = null;
    // view : "key" (l'essentiel), "all" (tout voir) ou l'id d'une étape.
    function select(id) {
      view = id;
      const s = c.steps.find((x) => x.id === id);
      app.querySelectorAll(".chain-step").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.step === id)));
      app.querySelectorAll(".chain-mode[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === id)));
      card.innerHTML = s ? `
        <p class="eyebrow" style="color:${s.color}">Étape ${c.steps.indexOf(s) + 1} · ${s.label}</p>
        <h3>${s.title}</h3>
        <p>${cite(s.text, f.sources)}</p>
        ${s.links && s.links.length ? `<div class="pills">${s.links.map(focusLink).join("")}</div>` : ""}` :
        id === "key" ? `<p class="eyebrow">L'essentiel</p><p>${c.keyIntro || ""}</p>` :
        `<p class="chain-all">Toutes les étapes sont affichées. Touche une étape pour suivre ses flux.</p>`;
      if (flows) flows.show(id);
    }
    function stopTour() {
      if (!tour) return;
      clearInterval(tour); tour = null;
      const b = app.querySelector("[data-tour]");
      if (b) { b.setAttribute("aria-pressed", "false"); b.textContent = I18N.t("▶ Visite guidée"); }
    }
    function startTour() {
      let i = 0;
      const b = app.querySelector("[data-tour]");
      b.setAttribute("aria-pressed", "true"); b.textContent = I18N.t("■ Arrêter la visite");
      select(c.steps[0].id);
      tour = setInterval(() => {
        if (!document.body.contains(el)) return stopTour();
        i++;
        if (i >= c.steps.length) { stopTour(); select(hasKey ? "key" : "all"); return; }
        select(c.steps[i].id);
      }, 3800); // 3,8 s par étape (demande de l'auteur, 1er nov. 2026 : avant 6,5 s, « trop long entre chaque »)
    }
    app.querySelectorAll(".chain-step").forEach((b) => b.addEventListener("click", () => { stopTour(); select(b.getAttribute("aria-pressed") === "true" ? (hasKey ? "key" : "all") : b.dataset.step); }));
    app.querySelectorAll(".chain-mode[data-mode]").forEach((b) => b.addEventListener("click", () => { stopTour(); select(b.dataset.mode); }));
    const tb = app.querySelector("[data-tour]");
    if (tb) tb.addEventListener("click", () => (tour ? stopTour() : startTour()));
    el.addEventListener("pointerdown", stopTour);
    if (!hasKey) { const kb = app.querySelector('.chain-mode[data-mode="key"]'); if (kb) kb.remove(); }
    select(view);
    // Le globe ne se charge qu'à l'approche de la section (économise la batterie).
    const start = () => window.GeocoGlobe.mountFlows(el, c.steps, { essentials: c.essentials || [] }).then((g) => { flows = g; if (g) g.show(view); });
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: "300px" });
      io.observe(el);
    } else start();
  }

  function renderFocus(id) {
    const f = id ? byId(focusList, id) : focusList[0];
    if (!f) return renderNotFound();
    if (focusLocked(f)) {
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="#/focus">‹ Focus</a>
          <p class="eyebrow reveal">Focus industrie · ${f.week} · ${plusTag()}</p>
          <h1 class="title reveal">${f.industry}.<br><span class="grad eco">${f.title}</span></h1>
          <p class="lead reveal">${f.hook}</p>
        </section>
        ${paywall("Le Focus de la semaine est gratuit ; les Focus précédents sont dans les archives des abonnés.")}`;
      return;
    }
    const others = focusList.filter((x) => x !== f);

    app.innerHTML = `
      <section class="focus-hero">
        <div class="focus-head wrap">
          <p class="eyebrow">Focus industrie · ${f.week}</p>
          <h1 class="title">${f.industry}.<br><span class="grad eco">${f.title}</span></h1>
          <a class="enjeux-pill" href="#/enjeux"><span aria-hidden="true">🗂</span> Archives : les enjeux des semaines passées ›</a>
        </div>
        <div class="car-stage" id="car-stage">
          ${f.model.poster ? `<img class="car-poster" id="car-poster" src="${f.model.poster}" alt="${f.industry} : la voiture du Focus">` : ""}
          <p class="car-loading" id="car-loading">Chargement de la voiture 3D…</p>
          <p class="car-hint" id="car-hint" aria-hidden="true"><span class="car-hint-icon">⟲</span> Glisse pour faire tourner · touche un point</p>
          <div class="car-card" id="car-card" hidden></div>
          <div class="swipe-band l" aria-hidden="true"></div><div class="swipe-band r" aria-hidden="true"></div>
        ${scrollRail()}
        </div>
        <div class="wrap focus-controls">
          ${f.paints ? `<div>${segmented(f.paints, f.paints[0][0], "paint")}</div>` : ""}
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <p class="lead reveal">${f.hook}</p>
        </div>
      </section>

      ${f.weekly ? weeklyBlock(f, f.weekly, f.week, chainBlock(f)) : chainBlock(f)}
      ${archivedEnjeux().length ? `
      <section class="wrap" style="padding-bottom:8px">
        <a class="row enjeux-link reveal" href="#/enjeux"><div class="row-main"><div class="row-title">Les enjeux des semaines passées</div><div class="row-sub">${archivedEnjeux().length} enjeu${archivedEnjeux().length > 1 ? "x" : ""} archivé${archivedEnjeux().length > 1 ? "s" : ""}</div></div><span class="chev" aria-hidden="true">›</span></a>
      </section>` : `
      <section class="wrap" style="padding-bottom:8px">
        <a class="row enjeux-link reveal" href="#/enjeux"><div class="row-main"><div class="row-title">Les enjeux des semaines passées</div><div class="row-sub">Chaque semaine, l'enjeu précédent est rangé dans les archives</div></div><span class="chev" aria-hidden="true">›</span></a>
      </section>`}

      ${figuresBlock(f.figures)}

      ${f.sections.map((sec, i) => `
        <section class="section ${i % 2 === 0 ? "alt" : ""}">
          <div class="wrap">
            <h2 class="title reveal">${sec.title}</h2>
            ${sec.paragraphs.map((p) => `<p class="copy reveal">${para(p, f.sources)}</p>`).join("")}
          </div>
        </section>
        ${i === 1 ? visualsBlock([f.chart].filter(Boolean)) : ""}
        ${i === 3 ? visualsBlock([focusMap(f)].filter(Boolean), true) + rivalsBlock(f) : ""}
      `).join("")}

      <section class="wrap">
        <div class="panel eco reveal">
          <p class="eyebrow">Et moi, dans tout ça ?</p>
          <p>${f.forMe}</p>
        </div>
      </section>

      ${f.quiz && f.quiz.length ? `
      <section class="section">
        <div class="wrap">
          <h2 class="title reveal">Tu as tout compris ?</h2>
          <div class="actions reveal"><a class="pill-btn blue lg" href="#/quiz/focus-${f.id}">Faire le quiz</a></div>
        </div>
      </section>` : ""}

      ${others.length ? `
      <section class="section alt">
        <div class="wrap">
          <h2 class="title reveal">Les autres focus.</h2>
          <div class="group reveal">
            ${others.map((o) => `<a class="row" href="#/focus/${o.id}"><div class="row-main"><div class="row-title">${o.industry} : ${o.title}</div><div class="row-sub">${o.week}${focusLocked(o) ? " · " + plusTag() : ""}</div></div><span class="chev" aria-hidden="true">›</span></a>`).join("")}
          </div>
        </div>
      </section>` : ""}

      <section class="section">
        <div class="wrap">
          <p class="viz-cap">${f.model.credit}</p>
        </div>
      </section>
      ${sourcesBlock(f.sources)}
    `;

    bindFigures(f.figures, "eco", f.sources);
    mountVisuals([f.chart, focusMap(f)].filter(Boolean));
    mountChain(f);

    const stage = app.querySelector("#car-stage");
    const card = app.querySelector("#car-card");
    function showSpot(h) {
      card.hidden = false;
      card.innerHTML = `
        <button class="sheet-close" aria-label="Fermer">×</button>
        <p class="eyebrow">${h.label}</p>
        <h3>${h.title}</h3>
        ${h.eco || h.geo ? `
        <div class="spot-facets">
          ${h.eco ? `<div class="spot-facet eco"><span class="spot-facet-tag">Économie</span><p>${cite(h.eco, f.sources)}</p></div>` : ""}
          ${h.geo ? `<div class="spot-facet geo"><span class="spot-facet-tag">Géopolitique</span><p>${cite(h.geo, f.sources)}</p></div>` : ""}
        </div>` : `<p>${cite(h.text, f.sources)}</p>`}
        ${h.links && h.links.length ? `<div class="pills">${h.links.map(focusLink).join("")}</div>` : ""}`;
      card.querySelector(".sheet-close").addEventListener("click", () => { card.hidden = true; if (carView) carView.resetView(); });
    }
    let carView = null;

    import("./car3d.js")
      .then((m) => m.mountCar(stage, { src: f.model.src, hotspots: f.hotspots, onHotspot: showSpot,
        onProgress: (r) => { const l = app.querySelector("#car-loading"); if (l) l.textContent = I18N.t("Chargement de la voiture 3D…") + " " + Math.round(r * 100) + " %"; } }))
      .then((car) => {
        const loading = app.querySelector("#car-loading");
        if (loading) loading.remove();
        if (!car || !document.body.contains(stage)) { if (car) car.destroy(); return; }
        stage.classList.add("car-ready");
        currentGlobe = car;
        carView = car;
        app.querySelectorAll("[data-paint]").forEach((b) => b.addEventListener("click", () => {
          app.querySelectorAll("[data-paint]").forEach((x) => x.setAttribute("aria-pressed", x === b));
          car.setPaint(b.dataset.paint);
        }));
      })
      .catch((err) => {
        // Pas de 3D (appareil trop ancien, WebGL bloqué…) : on garde la photo et on liste les pièces.
        console.error("Voiture 3D :", err);
        const loading = app.querySelector("#car-loading");
        if (loading) loading.remove();
        if (!document.body.contains(stage)) return;
        stage.classList.add("car-static");
        const list = document.createElement("div");
        list.className = "car-spots-static";
        list.innerHTML = (f.hotspots || []).map((h, i) => `<button class="chip-btn" type="button" data-spot="${i}">${h.label}</button>`).join("");
        list.querySelectorAll("[data-spot]").forEach((b) => b.addEventListener("click", () => showSpot(f.hotspots[Number(b.dataset.spot)])));
        stage.appendChild(list);
        const why = document.createElement("p");
        why.className = "car-error";
        why.textContent = "3D indisponible sur cet appareil (" + String((err && (err.message || err.type)) || err).slice(0, 160) + ")";
        stage.appendChild(why);
      });
  }

  // ---------- Cours ----------
  // Cours inspirés d'un cours de Harvard (demande de l'auteur, 2 nov. 2026 : « tu mets oui ce sont des cours
  // d'Harvard, mais tu ne dis pas qu'ils sont disponibles en ligne gratuitement ») : simple mention, sans lien.
  // Formulation voulue par l'auteur (2 nov. 2026) : « Inspiré des cours de Harvard de <professeur> ».
  // Difficulté des cours en étoiles : plus il y en a, plus c'est dur (demande de l'auteur, 9 nov. 2026 ; avant, pistes de ski).
  const ETOILES = [null,
    "Aucune notion requise : on part de zéro.",
    "Quelques notions de base suffisent ; tout est expliqué en route.",
    "Plus technique : des mécanismes à suivre pas à pas.",
    "Pour aller au fond : schémas et débats d'économistes, idéal après les autres cours."];
  function pisteTag(d) {
    const n = d.etoiles;
    if (!ETOILES[n]) return "";
    const lab = I18N.t("Difficulté : {n} sur 4").replace("{n}", n);
    return `<span class="stars" title="${lab} · ${I18N.t(ETOILES[n])}" aria-label="${lab}">${"★".repeat(n)}<i aria-hidden="true">${"★".repeat(4 - n)}</i></span>`;
  }
  function pisteNote(d) {
    return ETOILES[d.etoiles] ? `<p class="piste-note reveal">${I18N.t(ETOILES[d.etoiles])}</p>` : "";
  }
  const harvardTag = (d) => d.inspiredBy ? `<span class="harvard-tag">🎓 ${I18N.t("Inspiré des cours de Harvard de {nom}").replace("{nom}", d.inspiredBy)}</span>` : "";

  function renderCoursIndex() {
    const readCount = dossiers.filter((d) => readSet.has(d.id)).length;
    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow reveal">Cours</p>
        <h1 class="title reveal">Comprendre les enjeux.<br><span class="grad eco">De fond en comble.</span></h1>
        <p class="lead reveal">Les mécanismes à connaître pour décrypter l'actu : inflation, droits de douane, routes maritimes, sanctions, dollar… Chaque cours se termine par un quiz.</p>
        <div class="reveal" style="margin-top:28px">${segmented([["all", "Tout"], ["eco", "Économie"], ["geo", "Géopolitique"], ["fin", "Finance"]], homeFilter, "filter")}</div>
        <div class="carousel" id="dossier-tiles">${dossierTiles()}</div>
      </section>

      <section class="section">
        <div class="wrap">
          <h2 class="title reveal">Tous les cours.</h2>
          <p class="eyebrow reveal">${readCount}/${dossiers.length} lus</p>
          <div class="group reveal">
            ${dossiers.map((d) => `
              <a class="row" href="#/cours/${d.id}">
                <span class="dot ${d.theme}"></span>
                <div class="row-main"><div class="row-title">${d.title}</div><div class="row-sub">${THEMES[d.theme]} · ${d.minutes} min · ${pisteTag(d)}${courseLocked(d) ? " · " + plusTag() : ""}</div>${d.inspiredBy ? `<div class="row-sub">${harvardTag(d)}</div>` : ""}</div>
                ${readSet.has(d.id) ? '<span class="check">Lu</span>' : ""}
                <span class="chev" aria-hidden="true">›</span>
              </a>`).join("")}
          </div>
        </div>
      </section>

      <section class="section alt">
        <div class="wrap">
          <h2 class="title reveal">S'entraîner.</h2>
          <div class="group reveal">
            <a class="row" href="#/quiz"><div class="row-main"><div class="row-title">Quiz</div><div class="row-sub">Un quiz par cours, ou le grand mélange</div></div><span class="chev" aria-hidden="true">›</span></a>
            <a class="row" href="#/lexique"><div class="row-main"><div class="row-title">Lexique</div><div class="row-sub">${glossary.length} mots de l'actu, expliqués simplement</div></div><span class="chev" aria-hidden="true">›</span></a>
            <a class="row" href="#/chiffres"><div class="row-main"><div class="row-title">Les chiffres du monde</div><div class="row-sub">Inflation, chômage et croissance sur un globe</div></div><span class="chev" aria-hidden="true">›</span></a>
          </div>
        </div>
      </section>
    `;
    app.querySelectorAll("[data-filter]").forEach((btn) =>
      btn.addEventListener("click", () => {
        homeFilter = btn.dataset.filter;
        app.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
        app.querySelector("#dossier-tiles").innerHTML = dossierTiles();
      })
    );
  }

  // ---------- Articles ----------
  // Illustrations dessinées des articles (champ `cover` de data/culture.js), en traits sur un fond aux couleurs du thème.
  const COVER_ART = {
    voiture: `
      <path class="ln" d="M0 142h400"/>
      <path class="ln" d="M96 128V92l18-34h78l14 34h46c12 0 20 8 20 18v18"/>
      <path class="ln" d="M114 58h78M150 58v34M106 92h166"/>
      <circle class="ln" cx="132" cy="130" r="17"/><circle class="ln" cx="244" cy="130" r="17"/>
      <circle class="ac-f" cx="132" cy="130" r="4"/><circle class="ac-f" cx="244" cy="130" r="4"/>
      <path class="ac" d="M272 112c34 0 30-46 62-46s26 30 40 30"/>
      <rect class="ac" x="352" y="84" width="22" height="24" rx="4"/><path class="ac" d="M358 84v-8M368 84v-8"/>
      <path class="ac-f" d="M206 64l-14 20h10l-6 16 16-22h-10l6-14z"/>`,
    barils: `
      <path class="ln" d="M0 142h400"/>
      ${[96, 168, 240].map((x, i) => `
        <ellipse class="ln" cx="${x}" cy="${78 + (i % 2) * 8}" rx="28" ry="8"/>
        <path class="ln" d="M${x - 28} ${78 + (i % 2) * 8}v${64 - (i % 2) * 8}M${x + 28} ${78 + (i % 2) * 8}v${64 - (i % 2) * 8}"/>
        <path class="ln" d="M${x - 28} ${102 + (i % 2) * 4}c10 6 46 6 56 0M${x - 28} ${122 + (i % 2) * 2}c10 6 46 6 56 0"/>`).join("")}
      <path class="ac" d="M290 150h90v-8"/><path class="ac-f" d="M336 46c10 14 16 22 16 30a16 16 0 0 1-32 0c0-8 6-16 16-30z"/>
      <path class="ln dim" d="M300 112h70M300 124h50"/>`,
    cables: `
      <path class="ln" d="M0 46c25-10 50 10 75 0s50 10 75 0 50 10 75 0 50 10 75 0 50 10 75 0 50 10 75 0"/>
      <path class="ln dim" d="M0 60c25-8 50 8 75 0s50 8 75 0 50 8 75 0 50 8 75 0 50 8 75 0"/>
      <path class="ln" d="M0 150c60-20 120 6 200-6s140-20 200-4"/>
      <path class="ac" d="M0 128c70-18 130 14 200 0s130-22 200-6"/>
      ${[70, 160, 250, 340].map((x) => `<circle class="ac-f" cx="${x}" cy="${x === 70 ? 121 : x === 160 ? 131 : x === 250 ? 121 : 119}" r="5"/>`).join("")}
      <path class="ln dim" d="M120 88c10-8 22-8 30 0-8 8-20 8-30 0zm30 0l8-6v12z"/>`,
    // Pétrodollar : un tanker sur la mer, un baril, et le signe dollar qui remonte vers le soleil.
    petrodollar: `
      <path class="ln" d="M0 142h400"/>
      <path class="ln" d="M40 120h170l-14 18H56z"/><path class="ln dim" d="M70 120v-10h40v10M130 120v-16h22v16"/>
      <path class="ac" d="M0 150c40-6 80 6 120 0s80-6 120 0 80 6 160 0"/>
      <ellipse class="ln" cx="282" cy="86" rx="24" ry="7"/><path class="ln" d="M258 86v50M306 86v50"/><path class="ln dim" d="M258 104c8 5 40 5 48 0M258 120c8 5 40 5 48 0"/>
      <circle class="ac" cx="352" cy="46" r="22"/>
      <path class="ac-f" d="M347 33h10v4h-10zM347 55h10v4h-10z"/><path class="ac" d="M358 38c-2-3-12-4-13 1s13 6 13 11-11 5-13 1M352 30v34"/>`,
    // Reaganomics : les trois taux d'impôt qui baissent (70, 50, 28 %) et la dette qui grimpe.
    reaganomics: `
      <path class="ln" d="M0 142h400"/>
      <path class="ln" d="M70 142V54h40v88M140 142V84h40v58M210 142v-48h40v48"/>
      <path class="ln dim" d="M76 66h28M146 96h28M216 106h28"/>
      <path class="ac" d="M40 128c60-4 120-14 180-36s100-46 150-78"/><path class="ac-f" d="M370 14l-14 2 8 10z"/>
      <circle class="ac" cx="330" cy="112" r="18"/><path class="ac" d="M336 104c-2-3-11-4-12 1s12 5 12 10-10 5-12 1M330 98v28"/>`,
    barrage: `
      <circle class="ac" cx="330" cy="46" r="18"/>
      <path class="ln" d="M150 142l22-96h40l22 96"/><path class="ln dim" d="M160 100h64M166 74h52"/>
      <path class="ac" d="M20 74c14-6 28 6 42 0s28 6 42 0 28 6 46 0"/>
      <path class="ln dim" d="M20 92c14-6 28 6 42 0s28 6 42 0 28 6 42 0"/>
      <path class="ac" d="M234 128c30 0 40 10 80 10s60-8 86-8"/>
      <path class="ln" d="M0 142h150M234 142h166"/>`,
  };
  function articleCover(c, big, solo) {
    const art = COVER_ART[c.cover];
    if (!art) return "";
    return `<div class="art-cover ${c.theme}${big ? " big" : ""}${solo ? " solo" : ""}" aria-hidden="true">
      <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid meet">${art}</svg>
    </div>`;
  }
  // Temps de lecture approximatif (200 mots par minute) et nombre de parties.
  function articleMeta(c) {
    const words = c.sections.reduce((n, s) => n + s.paragraphs.join(" ").split(/\s+/).length, 0);
    return `<span>${c.sections.length} parties</span><span>${Math.max(2, Math.round(words / 200))} min de lecture</span>`;
  }

  function renderArticlesIndex() {
    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow reveal">Articles</p>
        <h1 class="title reveal">Analyses et recherches.<br><span class="grad geo">Pour aller plus loin.</span></h1>
        <p class="lead reveal">Des articles plus personnels sur les coulisses de l'actu : l'histoire, les ressources, les infrastructures et les rivalités qu'on voit rarement à la une.</p>
        <div class="article-list">
          ${culture.map((c, i) => `
            <a class="art-card ${c.theme}${i === 0 ? " featured" : ""} reveal" href="#/articles/${c.id}">
              ${articleCover(c, i === 0)}
              <div class="art-card-body">
                <p class="art-tags"><span class="kind-chip">${c.kind || "Article"}</span><span class="theme-tag">${THEMES[c.theme]}</span>${articleLocked(c) ? plusTag() : ""}</p>
                <h3>${c.title}</h3>
                <p class="summary">${c.hook}</p>
                <p class="art-meta">${articleMeta(c)}</p>
              </div>
            </a>`).join("")}
        </div>
      </section>

      <section class="section alt" id="idees">
        <div class="wrap">
          <div class="idea-box reveal">
            <p class="eyebrow">Proposer un sujet</p>
            <h2 class="title">Des idées de sujets à traiter ?<br><span class="grad mix">Contactez-moi !</span></h2>
            <p class="copy">Un pays dont on ne parle jamais, une question sur l'actu, un mécanisme économique à expliquer : envoyez-moi votre idée, je lis tout.</p>
            <form class="idea-form" id="idea-form">
              <label>Votre prénom <span class="opt">(facultatif)</span><input name="nom" type="text" autocomplete="given-name" maxlength="60"></label>
              <label>Votre idée de sujet<textarea name="idee" rows="4" required maxlength="1500" placeholder="Ex. : pourquoi le prix du cacao a-t-il explosé en Côte d'Ivoire ?"></textarea></label>
              <label>Un lien ou une source <span class="opt">(facultatif)</span><input name="lien" type="url" placeholder="https://"></label>
              <button class="pill-btn blue" type="submit" ${auteur && auteur.contact ? "" : "disabled"}>Envoyer mon idée</button>
              <p class="viz-cap" id="idea-note">${auteur && auteur.contact ? "Le bouton ouvre votre messagerie avec le message prêt à envoyer." : "Le formulaire sera ouvert très bientôt."}</p>
            </form>
          </div>
        </div>
      </section>
    `;
    const form = app.querySelector("#idea-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!auteur || !auteur.contact) return;
      const f = new FormData(form);
      const idee = String(f.get("idee") || "").trim();
      if (!idee) return;
      const body = `${idee}\n\n${f.get("lien") ? "Lien : " + f.get("lien") + "\n" : ""}${f.get("nom") ? "— " + f.get("nom") : ""}`;
      location.href = `mailto:${auteur.contact}?subject=${encodeURIComponent("Idée de sujet pour Geonomix")}&body=${encodeURIComponent(body)}`;
      app.querySelector("#idea-note").textContent = "Merci ! Votre messagerie s'ouvre avec le message prêt à envoyer.";
    });
  }

  // Fiche de révision en PDF (Geonomix+, demande de l'auteur du 1er nov. 2026) : fiches/<id>.pdf, fabriquée par
  // tools/build-fiches.mjs (idées partie par partie, dates, chiffres, notions, qui est qui, questions et réponses).
  function ficheBtn(c) {
    if (!(window.GEOCO.fiches || []).includes(c.id)) return "";
    return isPlus()
      ? `<a class="fiche-btn reveal" href="fiches/${c.id}.pdf" target="_blank" rel="noopener" download><span aria-hidden="true">📄</span><span><b>${I18N.t("Fiche de révision")}</b><small>${I18N.t("PDF à imprimer : idées, dates, notions, qui est qui, questions")}</small></span></a>`
      : `<a class="fiche-btn locked reveal" href="#/abonnement"><span aria-hidden="true">🔒</span><span><b>${I18N.t("Fiche de révision")} · ${offre.name}</b><small>${I18N.t("PDF à imprimer : idées, dates, notions, qui est qui, questions")}</small></span></a>`;
  }

  function renderCulture(id, part) {
    const c = byId(culture, id);
    if (!c) return renderNotFound();
    if (articleLocked(c)) {
      const first = c.sections[0];
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="#/articles">‹ Articles</a>
          <p class="art-tags reveal"><span class="kind-chip">${c.kind || "Article"}</span><span class="theme-tag">${THEMES[c.theme]}</span>${plusTag()}</p>
          <h1 class="title reveal">${c.title}</h1>
          <p class="lead reveal">${c.hook}</p>
          ${c.author ? `<p class="byline reveal">Par ${c.author}</p>` : ""}
          <div class="reveal">${articleCover(c, true, true)}</div>
        </section>
        ${first ? `
        <section class="section alt">
          <div class="wrap">
            <h2 class="title reveal">${first.title}</h2>
            <p class="copy reveal">${para(first.paragraphs[0], c.sources)}</p>
          </div>
        </section>` : ""}
        ${paywall("Un article sur deux est réservé aux abonnés. Les autres restent gratuits.")}`;
      return;
    }
    const linked = news.filter((n) => (n.culture || []).includes(c.id));

    app.innerHTML = `
      <section class="wrap hero">
        <a class="back" href="#/articles">‹ Articles</a>
        <p class="art-tags reveal"><span class="kind-chip">${c.kind || "Article"}</span><span class="theme-tag">${THEMES[c.theme]}</span></p>
        <h1 class="title reveal">${c.title}</h1>
        <p class="lead reveal">${c.hook}</p>
        ${c.author ? `<p class="byline reveal">Par ${c.author}</p>` : ""}
        <p class="art-meta reveal">${articleMeta(c)}</p>
        ${ficheBtn(c)}
        ${c.image ? heroImage(c.image) : `<div class="reveal">${articleCover(c, true, true)}</div>`}
      </section>

      ${c.tldr || c.keyFigures ? `
      <section class="section alt">
        <div class="wrap">
          ${c.tldr ? `<p class="eyebrow reveal">L'essentiel en 30 secondes</p>
          ${c.tldr.map((t) => `<p class="statement reveal">${noCite(t)}</p>`).join("")}` : ""}
          ${c.keyFigures ? statGrid(c.keyFigures.map((f) => Object.assign({}, f, { src: null })), c.sources, c.theme) : ""}
        </div>
      </section>` : ""}

      ${c.sections.map((sec, i) => `
        ${citeBlock()}<section class="section ${(i + (c.tldr || c.keyFigures ? 1 : 0)) % 2 === 0 ? "alt" : ""}" id="part-${i + 1}">
          <div class="wrap">
            <p class="part-num reveal">${String(i + 1).padStart(2, "0")} / ${String(c.sections.length).padStart(2, "0")}</p>
            <h2 class="title reveal">${sec.title}</h2>
            ${sec.quote ? `<p class="pull ${c.theme} reveal">${cite(sec.quote, c.sources)}</p>` : ""}
            ${sec.paragraphs.map((p) => `<p class="copy reveal">${para(p, c.sources)}</p>`).join("")}
            ${sec.visual != null && c.visuals && c.visuals[sec.visual] && window.GeocoViz ? `<div class="art-viz reveal">${window.GeocoViz.html([c.visuals[sec.visual]])}</div>` : ""}
            ${sec.box ? `<aside class="art-box ${sec.box.kind || ""} reveal"><p class="eyebrow">${sec.box.label}</p>${sec.box.title ? `<h3>${sec.box.title}</h3>` : ""}${(Array.isArray(sec.box.text) ? sec.box.text : [sec.box.text]).map((t) => `<p>${cite(t, c.sources)}</p>`).join("")}</aside>` : ""}
          </div>
        </section>
        ${i === 0 && c.timeline ? `${citeBlock()}
        <section class="section timeline-band">
          <div class="wrap">
            <p class="eyebrow reveal">${c.timelineTitle || "Les dates clés"}</p>
            <ol class="art-timeline">${c.timeline.map((t) => `<li class="reveal"><span class="tl-when">${t.when}</span><span class="tl-what">${cite(t.text, c.sources)}</span></li>`).join("")}</ol>
          </div>
        </section>` : ""}
        ${i === 0 && !c.sections.some((x) => x.visual != null) ? visualsBlock(c.visuals) : ""}
      `).join("")}

      <section class="section">
        <div class="wrap">
          <div class="panel ${c.theme} reveal">
            <p class="eyebrow">Le saviez-vous ?</p>
            <p>${citeFree()}${cite(c.didYouKnow, c.sources)}</p>
          </div>
        </div>
      </section>

      ${linked.length ? `
      <section class="section alt">
        <div class="wrap">
          <h2 class="title reveal">Dans l'actu.</h2>
          ${linked.map(newsCard).join("")}
        </div>
      </section>` : ""}

      ${sourcesBlock(c.sources)}
    `;
    mountVisuals(c.visuals);
  }

  // Grille de chiffres clés, chacun avec sa source.
  // Ramène le globe à l'écran seulement s'il n'y est pas déjà en entier (sinon la page ne bouge pas).
function showStage() {
  const st = document.querySelector(".ind-stage");
  if (!st) return;
  const r = st.getBoundingClientRect();
  if (r.top < 60 || r.bottom > window.innerHeight) st.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function statGrid(figures, sources, theme = "geo") {
    return `<div class="stat-grid">${figures.map((f) => {
      const src = f.src && sources && sources[f.src - 1];
      return `<div class="stat reveal"><div class="bigstat grad ${theme}">${f.value}</div><p>${f.label}</p>${src ? `<a class="cite" href="${src.url}" target="_blank" rel="noopener">(${src.short || src.name})</a>` : ""}</div>`;
    }).join("")}</div>`;
  }

  // « Les derniers chiffres » : économie, conflits et défense en un coup d'œil.
  function latestBlock() {
    const latest = (window.GEOCO.indicators && window.GEOCO.indicators.latest) || [];
    if (!latest.length) return "";
    return `
      <section class="wrap hero latest-hero">
          <p class="eyebrow reveal">Chiffres · Tableau de bord</p>
          <h1 class="title reveal">Les derniers chiffres.<br><span class="grad mix">Économie, conflits, défense.</span></h1>
          <div class="latest-grid">
            ${latest.map((x) => `
              <a class="latest reveal ${x.group === "Économie" ? "eco" : "geo"}" href="${x.link}">
                <span class="latest-group">${x.group}</span>
                <span class="latest-value">${x.value}</span>
                <span class="latest-label">${x.label}</span>
                <span class="latest-meta">${x.date} · ${x.source.short}</span>
              </a>`).join("")}
          </div>
          <p class="viz-cap">Touche un chiffre pour comprendre d'où il vient. Les sources sont citées sur chaque page.</p>
      </section>`;
  }

  // ---------- Conflits : guerre, paix et économie de la défense ----------
  let confLayer = "conflits";
  function renderConflits(layerParam, pays) {
    const C = conflits;
    const features = window.GEOCO_COUNTRIES && window.GEOCO_COUNTRIES.features;
    if (!C || !features) return renderNotFound();
    const B = C.barometre, U = C.ucdp, A = C.acled, S = C.sipri;
    // Ancien format (une seule carte) : on le transforme en une couche.
    if (!C.layers && C.map) {
      C.layers = [{ id: "conflits", label: "Conflits armés", legend: C.map.legend,
        countries: Object.fromEntries(Object.entries(C.map.countries).map(([iso, d]) => [iso, Object.assign({ name: C.map.names[iso] }, d,
          { text: ((B.worse.concat(B.alerts)).find((x) => x.iso === iso) || {}).text || d.t })])) }];
    }
    if (layerParam && C.layers && C.layers.some((l) => l.id === layerParam)) confLayer = layerParam;
    const countryRow = (x, kind) => `
      <button class="conflict-row ${kind} reveal" data-iso="${x.iso}">
        <span class="conflict-name">${x.name}</span>
        <span class="conflict-text">${cite(x.text, C.sources)}</span>
      </button>`;

    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow reveal">Conflits</p>
        <h1 class="title reveal">Guerre et paix.<br><span class="grad geo">Ce qui se joue dans le monde.</span></h1>
        <p class="lead reveal">Les conflits redessinent les routes du pétrole, les prix et les budgets des États. Chaque mois, on fait le point avec quatre sources de référence : CrisisWatch, l'université d'Uppsala, ACLED et le SIPRI.</p>
      </section>

      <section class="wrap">
        <div class="reveal">${segmented(C.layers.map((l) => [l.id, l.label]), confLayer, "layer")}</div>
        <p class="copy" id="layer-intro" style="margin-top:14px"></p>
        <div class="ind-stage" style="margin-top:18px">
          <div class="ind-globe" id="conf-globe"></div>
          <div class="ind-card" id="conf-card" hidden></div>
          <div class="swipe-band l" aria-hidden="true"></div><div class="swipe-band r" aria-hidden="true"></div>
        ${scrollRail()}
        </div>
        <div class="legend" id="conf-legend"></div>
        <p class="viz-cap">Touche un pays coloré pour savoir ce qui s'y passe.</p>
        <details class="layer-list">
          <summary id="layer-count"></summary>
          <div id="layer-rows"></div>
        </details>
      </section>

      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">Le baromètre du mois · ${B.month}</p>
          <h2 class="title reveal">Ce qui s'aggrave.</h2>
          <div class="baro-counts reveal">
            <div class="baro worse"><b>${B.counts.worse}</b><span>situations s'aggravent</span></div>
            <div class="baro better"><b>${B.counts.better}</b><span>s'améliorent</span></div>
            <div class="baro alert"><b>${B.counts.alerts}</b><span>alertes pour le mois suivant</span></div>
          </div>
          <p class="copy reveal">${cite(B.intro, C.sources)}</p>
          <div class="conflict-list">${B.worse.map((x) => countryRow(x, "worse")).join("")}</div>
          <h3 class="subhead reveal" style="margin-top:32px">Sous alerte</h3>
          <div class="conflict-list">${B.alerts.map((x) => countryRow(x, "alert")).join("")}</div>
          <div class="panel eco reveal" style="margin-top:32px"><p>${B.economy}</p></div>
        </div>
      </section>

      <section class="section alt">
        <div class="wrap">
          <p class="eyebrow reveal">Depuis 1946 · Université d'Uppsala</p>
          <h2 class="title reveal">Un monde plus conflictuel.</h2>
          <p class="statement reveal">${cite(U.statement, C.sources)}</p>
          ${statGrid(U.figures, C.sources)}
          <div class="reveal" style="margin-top:36px">${window.GeocoViz ? window.GeocoViz.html([U.chart]) : ""}</div>
          ${U.text.map((t) => `<p class="copy reveal" style="margin-top:18px">${para(t, C.sources)}</p>`).join("")}
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">À surveiller en 2026 · ACLED</p>
          <h2 class="title reveal">Les zones à risque.</h2>
          <p class="copy reveal">${cite(A.intro, C.sources)}</p>
          <div class="pills reveal" style="margin-top:18px">${A.watchlist.map((w) => `<span class="tagpill">${w}</span>`).join("")}</div>
          <p class="copy reveal" style="margin-top:18px">${cite(A.note, C.sources)}</p>
        </div>
      </section>

      <section class="section alt">
        <div class="wrap">
          <p class="eyebrow reveal">Guerre et économie · SIPRI</p>
          <h2 class="title reveal">Le prix des armes.</h2>
          <p class="statement reveal">${cite(S.statement, C.sources)}</p>
          ${statGrid(S.figures, C.sources, "eco")}
          ${S.compare && S.compare.length ? `
          <div class="panel geo reveal compare-panel" style="margin-top:32px">
            <p class="eyebrow">Pour se rendre compte</p>
            <ul class="takeaways">${S.compare.map((t) => `<li>${cite(t, C.sources)}</li>`).join("")}</ul>
          </div>` : ""}
          <div class="reveal" style="margin-top:36px">${window.GeocoViz ? window.GeocoViz.html([S.spendChart]) : ""}</div>
          ${S.text.map((t) => `<p class="copy reveal" style="margin-top:18px">${para(t, C.sources)}</p>`).join("")}
          <div class="reveal" style="margin-top:36px">${window.GeocoViz ? window.GeocoViz.html([S.armsChart]) : ""}</div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <p class="eyebrow reveal">Méthode</p>
          <h2 class="title reveal">D'où viennent ces chiffres.</h2>
          <div class="method-grid">
            <div class="method reveal"><b>CrisisWatch</b><span>International Crisis Group</span><p>Le suivi mensuel d'environ 70 situations de crise : ce qui s'aggrave, ce qui s'améliore, les alertes.</p><small>Chaque mois</small></div>
            <div class="method reveal"><b>UCDP</b><span>Université d'Uppsala</span><p>La base de référence des conflits armés depuis 1946, et des morts événement par événement depuis 1989.</p><small>Chaque année, en juin</small></div>
            <div class="method reveal"><b>ACLED</b><span>Armed Conflict Location & Event Data</span><p>Combats, attentats et manifestations, recensés un par un dans le monde entier.</p><small>Chaque semaine</small></div>
            <div class="method reveal"><b>SIPRI</b><span>Institut de Stockholm</span><p>Dépenses militaires depuis 1949, ventes d'armes depuis 1950, arsenaux nucléaires.</p><small>Chaque année, au printemps</small></div>
          </div>
        </div>
      </section>

      ${sourcesBlock(C.sources)}
    `;
    if (window.GeocoViz) window.GeocoViz.mountAll([U.chart, S.spendChart, S.armsChart]);

    const card = app.querySelector("#conf-card");
    const layerOf = () => C.layers.find((l) => l.id === confLayer) || C.layers[0];
    function showCard(iso) {
      const L = layerOf();
      const d = iso && L.countries[iso];
      if (!d) { card.hidden = true; return; }
      const leg = L.legend.find((l) => l.v === d.v) || L.legend[0];
      card.hidden = false;
      card.innerHTML = `
        <button class="sheet-close" aria-label="Fermer">×</button>
        <p class="eyebrow" style="color:${leg.color}">${leg.label}</p>
        <h3>${d.name || iso}</h3>
        <p>${cite(d.text || d.t, d.sources || C.sources)}</p>`;
      card.querySelector(".sheet-close").addEventListener("click", () => { card.hidden = true; });
      const go = card.querySelector(".cmp-go");
      if (go) go.addEventListener("click", () => { card.hidden = true; cmp.add(id); });
    }

    let globe = null;
    const names = Object.assign({}, (window.GEOCO.indicators && window.GEOCO.indicators.names) || {});
    C.layers.forEach((L) => Object.entries(L.countries).forEach(([iso, d]) => { if (d.name) names[iso] = d.name; }));
    const layerInd = (L) => {
      const vs = [...new Set(L.legend.map((l) => l.v))].sort((a, b) => a - b);
      return {
        unit: "", empty: L.empty || "Rien de signalé ici",
        bins: vs.slice(1).map((v) => v - 0.5),
        colors: vs.map((v) => L.legend.find((l) => l.v === v).color),
        values: Object.fromEntries(Object.entries(L.countries).map(([iso, d]) => [iso, { v: d.v, t: d.t, d: "" }]))
      };
    };
    function drawLayer() {
      const L = layerOf();
      app.querySelectorAll("[data-layer]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.layer === L.id));
      app.querySelector("#layer-intro").innerHTML = cite(L.intro || "", L.sources || C.sources);
      app.querySelector("#conf-legend").innerHTML = L.legend.map((l) => `<span class="legend-item"><i style="background:${l.color}"></i>${l.label}</span>`).join("");
      const rows = Object.entries(L.countries).sort((a, b) => b[1].v - a[1].v || (a[1].name || "").localeCompare(b[1].name || "", LOCALE));
      app.querySelector("#layer-count").textContent = `Voir la liste des ${rows.length} pays`;
      app.querySelector("#layer-rows").innerHTML = rows.map(([iso, d]) => {
        const leg = L.legend.find((l) => l.v === d.v) || L.legend[0];
        return `<button class="conflict-row" data-iso="${iso}" style="--dot:${leg.color}"><span class="conflict-name">${d.name || iso}</span><span class="conflict-text">${cite(d.text || d.t, d.sources || C.sources)}</span></button>`;
      }).join("");
      bindRows(app.querySelectorAll("#layer-rows .conflict-row"));
      card.hidden = true;
      if (globe) globe.setIndicator(layerInd(L));
    }
    function bindRows(list) {
      list.forEach((b) => b.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        showStage();
        if (globe) globe.selectById(b.dataset.iso); else showCard(b.dataset.iso);
      }));
    }
    // Les lignes du baromètre montrent toujours la couche « Conflits armés ».
    app.querySelectorAll(".conflict-list .conflict-row").forEach((b) => b.addEventListener("click", () => {
      if (confLayer !== "conflits" && C.layers.some((l) => l.id === "conflits")) { confLayer = "conflits"; drawLayer(); }
    }));
    bindRows(app.querySelectorAll(".conflict-list .conflict-row"));
    app.querySelectorAll("[data-layer]").forEach((b) => b.addEventListener("click", () => { confLayer = b.dataset.layer; drawLayer(); }));
    drawLayer();
    if (pays && layerOf().countries[pays]) showCard(pays);

    window.GeocoGlobe.mountIndicators(app.querySelector("#conf-globe"), {
      features, names,
      onSelect: (f) => showCard(f && f.id)
    }).then((g) => {
      if (!g) { app.querySelector(".ind-stage") && app.querySelector(".ind-stage").classList.add("no-webgl"); return; }
      globe = g;
      currentGlobe = g;
      g.setIndicator(layerInd(layerOf()));
      g.world.pointOfView({ lat: 22, lng: 35, altitude: 2.3 });
      if (pays) { showStage(); g.selectById(pays); }
    }).catch(() => app.querySelector(".ind-stage") && app.querySelector(".ind-stage").classList.add("no-webgl"));
  }

  // ---------- Chiffres du monde ----------
  let indicatorId = "inflation";

  function renderChiffres(param, pays) {
    const data = window.GEOCO.indicators;
    const features = window.GEOCO_COUNTRIES && window.GEOCO_COUNTRIES.features;
    if (!data || !features) return renderNotFound();
    if (param && data.list.some((i) => i.id === param)) indicatorId = param;
    const names = data.names || {};
    const nameOf = (id) => names[id] || (features.find((f) => f.id === id) || { properties: { name: id } }).properties.name;
    const fmtV = (v) => v.toLocaleString(LOCALE, { maximumFractionDigits: 1 });

    app.innerHTML = `
      <div id="cmp-root"></div>

      <section class="wrap hero">
        <p class="eyebrow reveal">Chiffres · Le monde</p>
        <h2 class="title reveal">L'économie mondiale.<br><span class="grad mix">En un coup d'œil.</span></h2>
        <div class="reveal">${segmented(data.list.map((i) => [i.id, i.label]), indicatorId, "ind")}</div>
        <p class="lead" id="ind-explain"></p>
      </section>

      <section class="wrap">
        <div class="ind-stage">
          <div class="ind-globe" id="ind-globe"></div>
          <div class="ind-card" id="ind-card" hidden></div>
          <div class="swipe-band l" aria-hidden="true"></div><div class="swipe-band r" aria-hidden="true"></div>
        ${scrollRail()}
        </div>
        <div class="legend" id="legend"></div>
        <p class="viz-cap">Touche un pays pour voir son chiffre. Plus un pays est clair et « haut », plus la valeur est élevée.</p>
      </section>

      <section class="section">
        <div class="wrap">
          <h2 class="title" id="rank-title"></h2>
          <div class="rank" id="rank"></div>
          <p class="copy ind-note" id="ind-note"></p>
        </div>
      </section>

      <div id="ind-sources"></div>

      ${latestBlock()}

      ${(data.focus || []).map((z) => `
      <section class="section alt focus" id="focus-${z.id}">
        <div class="wrap">
          <p class="eyebrow reveal">${z.eyebrow}</p>
          <h2 class="title reveal">${z.title}</h2>
          <p class="statement reveal">${cite(z.statement, z.sources)}</p>
          ${z.text.map((t) => `<p class="copy reveal" style="margin-top:22px">${para(t, z.sources)}</p>`).join("")}
          <div class="reveal" style="margin-top:36px">${window.GeocoViz ? window.GeocoViz.html([z.chart]) : ""}</div>
          ${z.compare ? `
          <div class="panel geo reveal" style="margin-top:36px">
            <p class="eyebrow">${z.compare.title}</p>
            <p>${cite(z.compare.text, z.sources)}</p>
            <div class="focus-figs">
              ${z.compare.figures.map((f) => `<div><div class="bigstat grad geo">${f.value}</div><p class="bigstat-label">${f.label}${f.src && z.sources[f.src - 1] ? ` <a class="cite" href="${z.sources[f.src - 1].url}" target="_blank" rel="noopener">(${z.sources[f.src - 1].short})</a>` : ""}</p></div>`).join("")}
            </div>
          </div>` : ""}
        </div>
      </section>
      ${sourcesBlock(z.sources)}`).join("")}
    `;
    if (window.GeocoViz) window.GeocoViz.mountAll((data.focus || []).map((z) => z.chart));
    // « Chez toi » : les chiffres du pays du lecteur, comparés dans le temps (compare.js).
    const flagOf = (id) => { const a2 = (window.GEOCO_ISO2 || {})[id] || ""; return /^[A-Z]{2}$/.test(a2) ? String.fromCodePoint(...[...a2].map((c) => 127397 + c.charCodeAt(0))) : "🌍"; };
    const cmp = window.GeocoCompare ? window.GeocoCompare.mount(app.querySelector("#cmp-root"), { data, nameOf, locale: LOCALE, unitSep, flag: flagOf }) : null;

    let globe = null;
    const card = app.querySelector("#ind-card");

    function showCard(id, d, name) {
      if (!id) { card.hidden = true; return; }
      const ind = data.list.find((i) => i.id === indicatorId);
      card.hidden = false;
      card.innerHTML = `
        <button class="sheet-close" aria-label="Fermer">×</button>
        <p class="eyebrow">${ind.label}</p>
        <h3>${name}</h3>
        ${d ? `<div class="bigstat grad mix">${fmtV(d.v)}${unitSep}${ind.unit}</div><p class="ind-date">${d.d}</p>` : `<p class="ind-date">Pas de donnée pour l'instant.</p>`}
        ${cmp ? `<button type="button" class="more cmp-go">Comparer dans le temps ›</button>` : ""}
        ${(data.focus || []).filter((z) => z.country === id).map((z) => `<a class="more focus-link" href="#/chiffres" data-focus="${z.id}">${z.eyebrow} ›</a>`).join("")}`;
      card.querySelectorAll("[data-focus]").forEach((a) => a.addEventListener("click", (e) => {
        e.preventDefault();
        document.getElementById("focus-" + a.dataset.focus).scrollIntoView({ behavior: "smooth" });
      }));
      card.querySelector(".sheet-close").addEventListener("click", () => { card.hidden = true; });
      const go = card.querySelector(".cmp-go");
      if (go) go.addEventListener("click", () => { card.hidden = true; cmp.add(id); });
    }

    function draw() {
      const ind = data.list.find((i) => i.id === indicatorId);
      app.querySelector("#ind-explain").textContent = ind.explain;
      app.querySelectorAll("[data-ind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ind === ind.id));

      // Légende : une pastille par classe de couleur
      const edges = [null, ...ind.bins, null];
      app.querySelector("#legend").innerHTML = ind.colors.map((c, i) => {
        const lo = edges[i], hi = edges[i + 1];
        const label = lo == null ? `< ${fmtV(hi)}${unitSep}%` : hi == null ? `≥ ${fmtV(lo)}${unitSep}%` : `${fmtV(lo)}–${fmtV(hi)}${unitSep}%`;
        return `<span class="legend-item"><i style="background:${c}"></i>${label}</span>`;
      }).join("") + `<span class="legend-item"><i class="none"></i>Pas de donnée</span>`;

      // Classement
      const rows = Object.entries(ind.values).map(([id, d]) => ({ id, ...d, name: nameOf(id) })).sort((a, b) => b.v - a.v);
      // Échelle des barres : on ignore les valeurs extrêmes (ex. inflation à 500 %) pour garder des barres lisibles.
      const sorted = rows.map((r) => r.v).sort((a, b) => a - b);
      const max = Math.max(1, sorted[Math.floor(sorted.length * 0.95)] || sorted[sorted.length - 1]);
      app.querySelector("#rank-title").textContent = ind.title + ".";
      app.querySelector("#rank").innerHTML = rows.map((r) => `
        <button class="rank-row" data-iso="${r.id}">
          <span class="rank-name">${r.name}</span>
          <span class="rank-bar"><i style="width:${Math.min(100, Math.max(2, (r.v / max) * 100))}%;background:${ind.colors[window.GeocoGlobe.classOf(r.v, ind.bins)]}"></i></span>
          <span class="rank-val">${fmtV(r.v)}${unitSep}%<small>${r.d}</small></span>
        </button>`).join("");
      app.querySelectorAll(".rank-row").forEach((b) => b.addEventListener("click", () => {
        showStage();
        if (globe) globe.selectById(b.dataset.iso);
        else showCard(b.dataset.iso, ind.values[b.dataset.iso], nameOf(b.dataset.iso));
      }));

      app.querySelector("#ind-note").innerHTML = cite(ind.note, ind.sources);
      app.querySelector("#ind-sources").innerHTML = sourcesBlock(ind.sources);
      if (globe) globe.setIndicator(ind);
      card.hidden = true;
    }

    app.querySelectorAll("[data-ind]").forEach((b) => b.addEventListener("click", () => {
      indicatorId = b.dataset.ind;
      try { history.replaceState(null, "", "#/chiffres/" + indicatorId); } catch (e) {}
      draw();
    }));

    draw();
    if (pays) { const ind = data.list.find((i) => i.id === indicatorId); showCard(pays, ind.values[pays], nameOf(pays)); }

    window.GeocoGlobe.mountIndicators(app.querySelector("#ind-globe"), {
      features, names,
      onSelect: (f, d, name) => showCard(f && f.id, d, name)
    }).then((g) => {
      if (!g) { app.querySelector(".ind-stage") && app.querySelector(".ind-stage").classList.add("no-webgl"); return; }
      globe = g;
      currentGlobe = g;
      g.setIndicator(data.list.find((i) => i.id === indicatorId));
      if (pays) { showStage(); g.selectById(pays); }
    }).catch(() => app.querySelector(".ind-stage") && app.querySelector(".ind-stage").classList.add("no-webgl"));
  }

  // ---------- Lexique ----------
  let lexCat = "all";
  function renderLexique(focusId) {
    const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term, LOCALE));
    const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow reveal">Lexique</p>
        <h1 class="title reveal">Les mots de l'actu.<br><span class="grad geo">Sans le jargon.</span></h1>
        <input class="search" type="search" placeholder="Rechercher" aria-label="Chercher un mot">
        <div class="filters">${segmented([["all", "Tout"], ["fin", "Finance"]], lexCat, "lcat")}</div>
        <div class="group" id="terms"></div>
      </section>
    `;

    const input = app.querySelector(".search");
    const list = app.querySelector("#terms");

    function draw(q) {
      const nq = normalize(q.trim());
      const matches = sorted.filter((g) => (lexCat === "all" || g.cat === lexCat) && (!nq || normalize(g.term + " " + g.def).includes(nq)));
      list.innerHTML = matches.length
        ? matches.map((g) => `
            <div class="row term ${g.id === focusId ? "highlight" : ""}" id="term-${g.id}">
              <div class="row-main">
                <h3>${g.term}</h3>
                <p>${g.def}</p>
                ${g.example ? `<p class="example">${g.example}</p>` : ""}
              </div>
            </div>`).join("")
        : `<p class="empty">Aucun résultat.</p>`;
    }

    input.addEventListener("input", () => draw(input.value));
    app.querySelectorAll("[data-lcat]").forEach((b) => b.addEventListener("click", () => {
      lexCat = b.dataset.lcat;
      app.querySelectorAll("[data-lcat]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      draw(input.value);
    }));
    draw("");

    if (focusId) {
      const el = document.getElementById("term-" + focusId);
      if (el) el.scrollIntoView({ block: "start" });
    }
  }

  // ---------- Quiz ----------
  function renderQuizIndex() {
    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow reveal">Quiz</p>
        <h1 class="title reveal">Mets-toi<br><span class="grad eco">à l'épreuve.</span></h1>
        <p class="lead reveal" style="margin-bottom:36px">Vérifie ce que tu as retenu, dossier par dossier, ou tente le grand mélange.</p>
        <div class="group reveal">
          <a class="row" href="#/quiz/tout">
            <span class="dot mix"></span>
            <div class="row-main"><div class="row-title">Le grand quiz</div><div class="row-sub">Toutes les questions, dans le désordre</div></div>
            <span class="chev" aria-hidden="true">›</span>
          </a>
          ${focusList.filter((f) => f.quiz && f.quiz.length).map((f) => `
            <a class="row" href="#/quiz/focus-${f.id}">
              <span class="dot eco"></span>
              <div class="row-main"><div class="row-title">Focus : ${f.industry}</div><div class="row-sub">${f.quiz.length} questions · ${f.week}</div></div>
              <span class="chev" aria-hidden="true">›</span>
            </a>`).join("")}
          ${dossiers.map((d) => `
            <a class="row" href="#/quiz/${d.id}">
              <span class="dot ${d.theme}"></span>
              <div class="row-main"><div class="row-title">${d.title}</div><div class="row-sub">${d.quiz.length} questions${courseLocked(d) ? " · " + plusTag() : ""}</div></div>
              <span class="chev" aria-hidden="true">›</span>
            </a>`).join("")}
        </div>
      </section>
    `;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderQuiz(id) {
    let questions, title, backHref, theme;
    if (id && id.startsWith("focus-")) {
      const f = byId(focusList, id.slice(6));
      if (!f) return renderNotFound();
      questions = f.quiz;
      title = "Focus : " + f.industry;
      backHref = "#/focus/" + f.id;
      theme = "eco";
    } else if (id === "tout") {
      questions = shuffle(dossiers.filter((d) => !courseLocked(d)).flatMap((d) => d.quiz));
      title = "Le grand quiz";
      backHref = "#/quiz";
      theme = "mix";
    } else {
      const d = byId(dossiers, id);
      if (!d) return renderNotFound();
      if (courseLocked(d)) { app.innerHTML = `<section class="wrap hero"><a class="back" href="#/quiz">‹ Quiz</a><h1 class="title">${d.title}</h1></section>${paywall("Le quiz de ce cours d'approfondissement est réservé aux abonnés.")}`; return; }
      questions = d.quiz;
      title = d.title;
      backHref = "#/cours/" + d.id;
      theme = d.theme;
    }

    let index = 0;
    let score = 0;

    function drawQuestion() {
      const q = questions[index];
      app.innerHTML = `
        <section class="wrap hero">
          <a class="back" href="${backHref}">‹ Retour</a>
          <div class="fade">
            <p class="q-count">Question ${index + 1} sur ${questions.length}</p>
            <h1 class="q-title">${q.q}</h1>
            <div class="options">
              ${q.options.map((o, i) => `<button class="option" data-i="${i}">${o}</button>`).join("")}
            </div>
            <div id="after"></div>
          </div>
        </section>
      `;

      app.querySelectorAll(".option").forEach((btn) =>
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.i);
          const ok = chosen === q.answer;
          if (ok) score++;
          app.querySelectorAll(".option").forEach((b, i) => {
            b.disabled = true;
            if (i === q.answer) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });
          const last = index === questions.length - 1;
          app.querySelector("#after").innerHTML = `
            <p class="explain fade"><strong>${ok ? "Bien vu." : "Pas tout à fait."}</strong> ${q.explain}</p>
            <div class="actions"><button class="pill-btn blue lg" id="next">${last ? "Voir mon score" : "Continuer"}</button></div>
          `;
          app.querySelector("#next").addEventListener("click", () => {
            index++;
            window.scrollTo(0, 0);
            index < questions.length ? drawQuestion() : drawScore();
          });
        })
      );
    }

    function drawScore() {
      const ratio = score / questions.length;
      const msg = ratio === 1 ? "Parfait. Tu maîtrises le sujet." : ratio >= 0.5 ? "Pas mal du tout. Encore un petit effort." : "Relis le dossier, ça va venir.";
      app.innerHTML = `
        <section class="wrap hero center score">
          <p class="eyebrow">${title}</p>
          <div class="bigstat grad ${theme} fade">${score}/${questions.length}</div>
          <p class="bigstat-label">${msg}</p>
          <div class="actions" style="justify-content:center">
            <a class="pill-btn blue lg" href="#/quiz/${id}" id="retry">Recommencer</a>
            <a class="pill-btn outline lg" href="#/">Autres dossiers</a>
          </div>
        </section>
      `;
      app.querySelector("#retry").addEventListener("click", (e) => { e.preventDefault(); renderQuiz(id); });
    }

    drawQuestion();
  }

  // ---------- À propos ----------
  function renderAbout() {
    const last = news.length ? formatDate(news[0].date) : "";
    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow">À propos</p>
        <h1 class="title">Le monde, sous une autre facette.<br><span class="grad mix">L'économie qui nous fait comprendre le monde.</span></h1>
        <p class="lead">Geonomix rend l'actualité économique et géopolitique accessible à tout le monde. Économie et géopolitique sont liées : un détroit bloqué fait flamber l'essence, une guerre commerciale change le prix d'un téléphone, une mine en Afrique fait tourner les voitures électriques d'Europe.</p>
      </section>

      ${auteur ? `<section class="wrap" id="qui" style="padding-bottom:24px">${auteurBlock(false)}</section>` : ""}

      <section class="section alt">
        <div class="wrap">
          <h2 class="title">Ce que tu trouves ici.</h2>
          <div class="group">
            <a class="row" href="#/actu"><div class="row-main"><div class="row-title">Actu</div><div class="row-sub">Chaque jour, les événements qui comptent, partout dans le monde, sur un globe 3D</div></div><span class="chev" aria-hidden="true">›</span></a>
            <a class="row" href="#/focus"><div class="row-main"><div class="row-title">Focus</div><div class="row-sub">Chaque semaine, une industrie décryptée, en 3D, avec l'enjeu de la semaine</div></div><span class="chev" aria-hidden="true">›</span></a>
            <a class="row" href="#/cours"><div class="row-main"><div class="row-title">Cours</div><div class="row-sub">Les mécanismes à connaître, en trois minutes, avec quiz et lexique</div></div><span class="chev" aria-hidden="true">›</span></a>
            <a class="row" href="#/articles"><div class="row-main"><div class="row-title">Articles</div><div class="row-sub">Analyses et recherches sur les sujets dont on parle peu</div></div><span class="chev" aria-hidden="true">›</span></a>
            <a class="row" href="#/chiffres"><div class="row-main"><div class="row-title">Chiffres</div><div class="row-sub">Inflation, chômage et croissance, pays par pays</div></div><span class="chev" aria-hidden="true">›</span></a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <h2 class="title">Notre méthode.</h2>
          <p class="copy"><strong>Chaque fait est sourcé.</strong> Le nom de la source apparaît entre parenthèses dans le texte, avec un lien vers l'article ou le rapport d'origine, et la liste complète est en bas de chaque page.</p>
          <p class="copy"><strong>Des sources fiables.</strong> Agences de presse, médias économiques, institutions internationales (FMI, Agence internationale de l'énergie), banques centrales et instituts de statistique comme l'Insee ou Eurostat.</p>
          <p class="copy"><strong>Préparé avec l'aide d'une intelligence artificielle, vérifié avant publication.</strong> Les actus sont rassemblées et rédigées avec un assistant d'IA à partir des sources citées, contrôlées automatiquement (sources, chiffres, liens), puis relues.</p>
          <p class="copy"><strong>Neutre.</strong> On explique les enjeux et les arguments ; on ne prend pas parti.</p>
          ${last ? `<p class="ind-date" style="margin-top:24px">Dernière mise à jour de l'actu : ${last}.</p>` : ""}
        </div>
      </section>

      <section class="section alt">
        <div class="wrap">
          <h2 class="title">Crédits.</h2>
          <ol class="source-list">
            <li>Images de la Terre : NASA Blue Marble, relief et nuages (domaine public), via le projet three-globe.</li>
            <li>Contours des pays et fonds de carte : Natural Earth (domaine public).</li>
            <li>Voiture 3D : « Car Concept » d'Eric Chadwick (Darmstadt Graphics Group), d'après un modèle de Unity Fan, licence CC BY 4.0, Khronos glTF Sample Assets.</li>
            <li>Globe 3D : globe.gl (licence MIT). Rendu 3D : three.js (licence MIT).</li>
            <li>Polices : Inter (licence OFL) et Tinos (licence Apache 2.0), via Google Fonts.</li>
            <li>Données : FMI, Insee, Agence internationale de l'énergie, instituts statistiques nationaux (via Trading Economics) et les sources citées dans chaque page.</li>
          </ol>
        </div>
      </section>
    `;
  }

  // ---------- Recherche ----------
  // Cherche dans tout le contenu (dans la langue affichée) : actus, pays, cours, articles, lexique…
  // Sans accents ni majuscules ; tous les mots tapés doivent apparaître.
  const fold = (x) => String(x || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s*\[\d+\]/g, "").replace(/[’'`«»"]/g, " ");
  const plain = (x) => String(x || "").replace(/\s*\[\d+\]/g, "");
  const flat = (x) => (Array.isArray(x) ? x.map(flat).join(" ") : x && typeof x === "object" ? Object.values(x).map(flat).join(" ") : typeof x === "string" ? x.replace(/==/g, "") : "");
  let searchIndex = null;
  function buildSearchIndex() {
    const E = [];
    const add = (kind, title, sub, href, body, extra) => E.push(Object.assign({ kind, title, sub, href, t: fold(title), h: fold(title + " " + body) }, extra));
    news.forEach((n) => add("news", n.title, n.summary, `#/actu/${n.id}`,
      [n.summary, flat(n.points), flat(n.why), n.forMe, n.region, flat((n.geo || []).map((g) => [g.name, g.label])), flat((n.figures || []).map((f) => f.label))].join(" "), { date: n.date, n }));
    dossiers.forEach((d) => add("cours", d.title, d.hook, `#/cours/${d.id}`, [d.hook, flat(d.tldr), flat(d.sections)].join(" ")));
    culture.forEach((c) => add("articles", c.title, c.hook, `#/articles/${c.id}`, [c.hook, flat(c.sections)].join(" ")));
    cases.forEach((c) => add("etudes", c.title, c.hook, `#/etudes/${c.id}`, [c.hook, c.question, flat(c.chain), flat(c.sections)].join(" ")));
    focusList.forEach((f) => add("focus", f.title, f.hook, `#/focus/${f.id}`, [f.industry, f.hook, flat(f.sections), flat(f.weekly)].join(" ")));
    archivedEnjeux().forEach((e) => add("focus", e.w.question, `Enjeu · Focus ${e.f.industry} · ${e.week}`, `#/enjeux/${e.key}`, flat(e.w)));
    glossary.forEach((g) => add("lexique", g.term, g.def, `#/lexique/${g.id}`, [g.def, g.example].join(" ")));
    anecdotes.forEach((a) => add("anecdotes", plain(a.text), a.more, `#/anecdotes/${a.id}`, [a.more, a.region].join(" ")));
    // Pays : nom affiché (et nom français, pour chercher « Allemagne » même en anglais).
    const I = window.GEOCO.indicators || {};
    const names = Object.assign({}, I.names || {});
    ((conflits && conflits.layers) || []).forEach((L) => Object.entries(L.countries).forEach(([iso, d]) => { if (!names[iso] && d.name) names[iso] = d.name; }));
    const fr = I.namesFr || {};
    Object.entries(names).forEach(([iso, name]) => E.push({ kind: "pays", iso, title: name, t: fold(name), alt: fr[iso] && fr[iso] !== name ? fold(fr[iso]) : "" }));
    return E;
  }
  function searchAll(q) {
    if (!searchIndex) searchIndex = buildSearchIndex();
    const toks = fold(q).split(/[^a-z0-9%]+/).filter((x) => x.length > 1 || /\d/.test(x));
    if (!toks.length) return null;
    const res = {};
    // Une région connue (« Québec ») trouve aussi les actus de ses villes (« Montréal »).
    const regionKeys = (Object.entries(REGIONS_OF).find(([name]) => fold(name) === toks.join(" ")) || [, null])[1];
    searchIndex.forEach((e) => {
      let score = 0;
      if (regionKeys && e.kind !== "pays") {
        if (!regionKeys.some((k) => e.h.includes(k))) return;
        (res[e.kind] = res[e.kind] || []).push([(e.date ? e.date.replace(/-/g, "") / 1e8 : 0) + 5, e]);
        return;
      }
      if (e.kind === "pays") {
        // Pays : chaque mot tapé doit être le début d'un mot du nom (« mar » → Maroc, pas Danemark).
        const words = (e.t + " " + (e.alt || "")).split(/[^a-z0-9]+/);
        if (!toks.every((tk) => words.some((w) => w.startsWith(tk)))) return;
        score = e.t === toks.join(" ") ? 100 : 50 - e.t.length / 10;
      } else {
        if (!toks.every((tk) => e.h.includes(tk))) return;
        score = toks.reduce((k, tk) => k + (e.t.includes(tk) ? 5 : 1), 0);
        if (e.date) score += e.date.replace(/-/g, "") / 1e8;
      }
      (res[e.kind] = res[e.kind] || []).push([score, e]);
    });
    Object.keys(res).forEach((k) => { res[k] = res[k].sort((a, b) => b[0] - a[0]).map((x) => x[1]); });
    return res;
  }
  // Fiche d'un pays : ses chiffres, les couches de Conflits et ses actus.
  function countryCard(e) {
    const I = window.GEOCO.indicators || {};
    const fmt = (v) => v.toLocaleString(LOCALE, { maximumFractionDigits: 1 });
    const figs = (I.list || []).filter((ind) => ind.values[e.iso]).map((ind) => {
      const d = ind.values[e.iso];
      return `<a class="cc-fig" href="#/chiffres/${ind.id}/${e.iso}"><b>${fmt(d.v)}${unitSep}${ind.unit}</b><span>${ind.label} · ${d.d}</span></a>`;
    });
    const layers = ((conflits && conflits.layers) || []).filter((L) => L.countries[e.iso]).map((L) =>
      `<a class="cc-fig" href="#/conflits/${L.id}/${e.iso}"><b>${L.countries[e.iso].t}</b><span>${L.label}</span></a>`);
    const nm = fold(e.title);
    const related = news.filter((n) => (n.geo || []).some((g) => fold(g.label) === nm || fold(g.name) === nm) || fold(n.title).includes(nm));
    return `
      <div class="country-card">
        <h3>${e.title}</h3>
        ${figs.length || layers.length ? `<div class="cc-figs">${figs.join("")}${layers.join("")}</div>` : `<p class="row-sub">Pas encore de chiffres pour ce pays.</p>`}
        ${related.length ? `<p class="cc-news-title">${related.length} actu${related.length > 1 ? "s" : ""}</p>${related.slice(0, 3).map((n) => `<a class="cc-news" href="#/actu/${n.id}">${n.title}</a>`).join("")}` : ""}
      </div>`;
  }
  function renderSearch(q) {
    const recentPlaces = [...new Set(news.slice(0, 30).map((n) => n.geo && n.geo[0] && (n.geo[0].label || n.geo[0].name)).filter(Boolean))].slice(0, 7);
    const ideas = recentPlaces.concat(glossary.slice(0, 5).map((g) => g.term));
    app.innerHTML = `
      <section class="wrap hero search-hero">
        <p class="eyebrow">Recherche</p>
        <h1 class="title">Chercher une info.</h1>
        <form class="search-box" role="search" onsubmit="return false">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
          <input type="search" id="search-input" placeholder="Un pays, un sujet, un mot…" aria-label="Rechercher" autocomplete="off" enterkeyhint="search" value="${q.replace(/"/g, "&quot;")}">
        </form>
        <div class="chips-row search-ideas" aria-label="Idées de recherche">${ideas.map((x) => `<button class="chip-btn" data-q="${x.replace(/"/g, "&quot;")}">${x}</button>`).join("")}</div>
      </section>
      <section class="wrap search-results" id="search-results" aria-live="polite"></section>`;
    const input = app.querySelector("#search-input");
    const out = app.querySelector("#search-results");
    const GROUPS = [["pays", "Pays"], ["news", "Actus"], ["etudes", "Études de cas"], ["cours", "Cours"], ["articles", "Articles"], ["focus", "Focus"], ["lexique", "Lexique"], ["anecdotes", "Le saviez-vous ?"]];
    const LIMIT = { pays: 3, news: 12 };
    function draw() {
      const val = input.value.trim();
      try { history.replaceState(null, "", "#/recherche" + (val ? "/" + encodeURIComponent(val) : "")); } catch (e) {}
      const res = searchAll(val);
      if (!res) { out.innerHTML = ""; return; }
      const total = Object.values(res).reduce((k, l) => k + l.length, 0);
      if (!total) { out.innerHTML = `<p class="empty">Aucun résultat. Essaie un autre mot, ou le nom d'un pays.</p>`; return; }
      out.innerHTML = `<p class="search-count">${total} résultat${total > 1 ? "s" : ""}</p>` + GROUPS.filter(([k]) => res[k]).map(([k, label]) => {
        const list = res[k], lim = LIMIT[k] || 6;
        const item = (e) => k === "pays" ? countryCard(e) : k === "news" ? newsCard(e.n) : `
          <a class="row" href="${e.href}"><div class="row-main"><div class="row-title">${e.title}</div>${e.sub ? `<div class="row-sub">${plain(e.sub).slice(0, 160)}${plain(e.sub).length > 160 ? "…" : ""}</div>` : ""}</div><span class="chev" aria-hidden="true">›</span></a>`;
        const wrap = (html) => (k === "pays" || k === "news" ? html : `<div class="group">${html}</div>`);
        return `
          <div class="search-group">
            <h2 class="search-h">${label} <span>${list.length}</span></h2>
            ${wrap(list.slice(0, lim).map(item).join(""))}
            ${list.length > lim ? `<div class="search-more" hidden>${wrap(list.slice(lim).map(item).join(""))}</div><button class="more-btn" data-more>Voir les ${list.length - lim} autres</button>` : ""}
          </div>`;
      }).join("");
      out.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
      out.querySelectorAll("[data-more]").forEach((b) => b.addEventListener("click", () => { b.previousElementSibling.hidden = false; b.remove(); }));
    }
    let timer = null;
    input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(draw, 120); });
    app.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { input.value = b.dataset.q; draw(); input.focus(); }));
    draw();
    // Sur ordinateur, on peut taper tout de suite ; sur téléphone, pas de clavier qui surgit sans qu'on le demande.
    if (!q && !matchMedia("(pointer: coarse)").matches) input.focus();
  }

  // ---------- Langue et région ----------
  // ---------- Temps de lecture par domaine (pour la page Profil) ----------
  // Demande de l'auteur (3 nov. 2026) : un profil avec un graphique « où je passe mon temps » (Éco, Géopo, Finance).
  // On compte les secondes passées sur une actu, un cours ou un article (selon son thème ; « mix » = moitié Éco,
  // moitié Géopo), seulement quand la page est visible et que le lecteur a bougé depuis moins de 90 s.
  // Tout reste sur l'appareil (geoco.temps), rien n'est envoyé.
  const TIME_KEY = "geoco.temps";
  let timeData = {};
  try { timeData = JSON.parse(localStorage.getItem(TIME_KEY) || "{}") || {}; } catch (e) { timeData = {}; }
  if (!timeData.d || typeof timeData.d !== "object") timeData.d = {};
  if (!timeData.lu || typeof timeData.lu !== "object") timeData.lu = {};
  let timeTheme = null, lastMove = Date.now();
  ["scroll", "pointerdown", "pointermove", "keydown", "touchstart", "wheel"].forEach((ev) =>
    window.addEventListener(ev, () => { lastMove = Date.now(); }, { passive: true }));
  function timeSave() {
    const days = Object.keys(timeData.d).sort();
    while (days.length > 120) delete timeData.d[days.shift()];
    try { localStorage.setItem(TIME_KEY, JSON.stringify(timeData)); } catch (e) {}
  }
  function timeTrack(section, param) {
    timeTheme = null;
    if (!param) return;
    let item = null, kind = "";
    if (section === "actu") { item = byId(news, param); kind = "actus"; }
    else if (section === "cours" || section === "dossier") { item = byId(dossiers, param); kind = "cours"; }
    else if (section === "articles" || section === "culture") { item = byId(culture, param); kind = "articles"; }
    if (!item || !item.theme) return;
    timeTheme = item.theme;
    const list = timeData.lu[kind] || (timeData.lu[kind] = []);
    if (!list.includes(item.id)) { list.push(item.id); if (list.length > 3000) list.shift(); timeSave(); }
  }
  setInterval(() => {
    if (!timeTheme || document.hidden || Date.now() - lastMove > 90000) return;
    const day = timeData.d[today()] || (timeData.d[today()] = { eco: 0, geo: 0, fin: 0 });
    if (timeTheme === "mix") { day.eco += 2.5; day.geo += 2.5; }
    else if (day[timeTheme] !== undefined) day[timeTheme] += 5;
    timeSave();
  }, 5000);
  function timeTotals(nDays) {
    const out = { eco: 0, geo: 0, fin: 0 };
    const from = nDays ? new Date(Date.now() - (nDays - 1) * 864e5).toISOString().slice(0, 10) : "";
    Object.entries(timeData.d).forEach(([d, v]) => { if (d >= from) ["eco", "geo", "fin"].forEach((k) => { out[k] += v[k] || 0; }); });
    return out;
  }
  const fmtMin = (s) => {
    const m = Math.round(s / 60);
    if (m < 1) return s > 0 ? "< 1 min" : "0 min";
    return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`;
  };

  // ---------- Page Profil (#/profil) ----------
  function renderProfil() {
    const DOM = [["eco", "Économie", "var(--c-eco)"], ["geo", "Géopolitique", "var(--c-geo)"], ["fin", "Finance", "var(--c-fin)"]];
    let pseudo = "";
    try { pseudo = (localStorage.getItem("geoco.duel.pseudo") || "").trim(); } catch (e) {}
    let duel = null;
    try { duel = JSON.parse(localStorage.getItem("geoduel-v3") || "null"); } catch (e) {}
    const st = isPlus() ? (plusInfo() || {}) : null;
    const lu = timeData.lu || {};
    const initial = (pseudo || "G").slice(0, 1).toUpperCase();

    const subCard = st ? `
        <div class="pf-sub is-plus">
          <p class="pf-sub-name">${offre.name}${st.fondateur ? ` <span class="pf-star" title="Membre fondateur">★</span>` : ""}</p>
          <p class="pf-sub-meta">${st.label || "Abonnement"}${st.jusqua ? ` · jusqu'au ${formatDate(st.jusqua)}` : ""}</p>
          ${st.fondateur ? `<p class="pf-founder">⭐ Membre fondateur</p>` : ""}
          <a class="more-btn" href="#/abonnement">Gérer mon abonnement ›</a>
        </div>` : `
        <div class="pf-sub">
          <p class="pf-sub-name">Formule gratuite</p>
          <p class="pf-sub-meta">L'actu, le globe, les cours pour débuter et la lettre du matin.</p>
          <a class="pill-btn blue" href="#/abonnement">Découvrir ${offre.name}</a>
        </div>`;

    app.innerHTML = `
      <section class="wrap hero pf">
        <p class="eyebrow reveal">Mon profil</p>
        <div class="pf-head reveal">
          <div class="pf-avatar${st ? " is-plus" : ""}${st && st.fondateur ? " founder" : ""}" aria-hidden="true">${initial}${st && st.fondateur ? `<span class="pf-avatar-star">★</span>` : ""}</div>
          <div>
            <h1 class="title pf-name">${pseudo || "Lecteur Geonomix"}</h1>
            <p class="pf-region">📍 ${I18N.regionName(I18N.region)} · <a href="#/reglages">Changer</a></p>
          </div>
        </div>
        ${subCard}

        <div class="pf-block reveal">
          <div class="pf-block-head">
            <h2>Où passe ton temps</h2>
            <div class="segmented pf-range" role="group" aria-label="Période">
              <button type="button" data-days="7" aria-pressed="true">7 jours</button>
              <button type="button" data-days="30" aria-pressed="false">30 jours</button>
              <button type="button" data-days="0" aria-pressed="false">Tout</button>
            </div>
          </div>
          <div id="pf-time"></div>
          <div id="pf-week"></div>
        </div>

        <div class="pf-stats reveal">
          <div><b>${(lu.actus || []).length}</b><span>actus lues</span></div>
          <div><b>${(lu.cours || []).length}</b><span>cours ouverts</span></div>
          <div><b>${(lu.articles || []).length}</b><span>articles lus</span></div>
        </div>

        <div class="pf-block reveal" id="pf-notifs"></div>

        <a class="pf-duel reveal" href="duel.html">
          <span>⚔ Duel</span>
          <span>${duel && duel.points ? `${duel.points} points · ${duel.wins || 0} V · ${duel.draws || 0} N · ${duel.losses || 0} D` : "Pas encore joué"}</span>
          <span aria-hidden="true">›</span>
        </a>

        <p class="viz-cap">Ces chiffres restent sur ton appareil : rien n'est envoyé.</p>
      </section>`;

    const box = app.querySelector("#pf-time");
    function draw(nDays) {
      const t = timeTotals(nDays);
      const total = t.eco + t.geo + t.fin;
      if (total < 30) {
        box.innerHTML = `<p class="empty">Lis quelques actus, cours ou articles : ton graphique se remplira tout seul.</p>`;
        return;
      }
      // Anneau en trois parts (SVG, sans bibliothèque).
      const R = 54, C = 2 * Math.PI * R;
      let off = 0;
      const arcs = DOM.map(([k, , col]) => {
        const len = (t[k] / total) * C;
        const a = len > 0.5 ? `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${col}" stroke-width="18" stroke-dasharray="${Math.max(0, len - 2)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"/>` : "";
        off += len;
        return a;
      }).join("");
      const top = DOM.slice().sort((a, b) => t[b[0]] - t[a[0]])[0];
      box.innerHTML = `
        <div class="pf-donut">
          <svg viewBox="0 0 140 140" role="img" aria-label="Temps passé par domaine">
            <circle r="${R}" cx="70" cy="70" fill="none" stroke="var(--hairline)" stroke-width="18"/>
            ${arcs}
            <text x="70" y="66" text-anchor="middle" class="pf-donut-big">${fmtMin(total)}</text>
            <text x="70" y="86" text-anchor="middle" class="pf-donut-small">de lecture</text>
          </svg>
          <ul class="pf-legend">
            ${DOM.map(([k, name, col]) => `<li><i style="background:${col}"></i><span>${name}</span><b>${Math.round((t[k] / total) * 100)} %</b><em>${fmtMin(t[k])}</em></li>`).join("")}
          </ul>
        </div>
        <p class="pf-top">Ton domaine de prédilection : <b style="color:${top[2]}">${top[1]}</b></p>`;
    }
    // Les 7 derniers jours en barres empilées.
    (function week() {
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(Date.now() - i * 864e5);
        const key = d.toISOString().slice(0, 10);
        const v = timeData.d[key] || {};
        days.push({ d, v, sum: (v.eco || 0) + (v.geo || 0) + (v.fin || 0) });
      }
      const max = Math.max(60, ...days.map((x) => x.sum));
      if (!days.some((x) => x.sum >= 30)) return;
      app.querySelector("#pf-week").innerHTML = `
        <p class="pf-week-title">Cette semaine</p>
        <div class="pf-week">${days.map(({ d, v, sum }) => `
          <div class="pf-day" title="${fmtMin(sum)}">
            <div class="pf-col">${DOM.map(([k, , col]) => v[k] ? `<i style="height:${(v[k] / max) * 100}%;background:${col}"></i>` : "").join("")}</div>
            <span>${d.toLocaleDateString(LOCALE, { weekday: "short" }).replace(".", "")}</span>
          </div>`).join("")}
        </div>`;
    })();
    // Notifications (notifs.js) : peu nombreuses, chacune réglable.
    (function notifBlock() {
      const box = app.querySelector("#pf-notifs");
      const N = window.GeocoNotifs;
      if (!box || !N) return;
      const KINDS = [["duel", "⚔️ C'est à toi de jouer au Duel"], ["classement", "📉 Quelqu'un te dépasse au classement (top 20)"], ["flash", "🔴 Dernière minute : un fait majeur"]];
      function draw(msg) {
        const st = N.status(), pr = N.prefs();
        const head = `<div class="pf-block-head"><h2>Notifications</h2></div>`;
        let body = "";
        if (st === "bientot") body = `<p class="pf-note">Bientôt : les notifications arrivent dans les prochains jours.</p>`;
        else if (st === "ios-ecran") body = `<p class="pf-note">Sur iPhone et iPad, ajoute d'abord Geonomix à ton écran d'accueil : touche <b>Partager</b> puis <b>Sur l'écran d'accueil</b>, et ouvre l'appli depuis son icône.</p>`;
        else if (st === "non") body = `<p class="pf-note">Ton navigateur ne permet pas les notifications.</p>`;
        else if (st === "refuse") body = `<p class="pf-note">Tu as refusé les notifications. Pour les réactiver, autorise-les pour ce site dans les réglages de ton navigateur.</p>`;
        else if (st === "inactif") body = `<p class="pf-note">Très peu de notifications : seulement quand c'est à toi de jouer, quand on te dépasse, ou pour un fait vraiment majeur.</p><button class="pill-btn blue" type="button" id="nf-on">Activer les notifications</button>`;
        else body = `<ul class="pf-toggles">${KINDS.map(([k, l]) => `<li><label><input type="checkbox" data-nf="${k}"${pr[k] !== false ? " checked" : ""}> ${l}</label></li>`).join("")}</ul><button class="more-btn" type="button" id="nf-off">Désactiver les notifications</button>`;
        box.innerHTML = head + body + (msg ? `<p class="pf-note">${msg}</p>` : "");
        const on = box.querySelector("#nf-on");
        if (on) on.addEventListener("click", async () => { on.disabled = true; try { await N.enable(); draw(); } catch (e) { draw(N.status() === "refuse" ? "" : "Impossible d'activer les notifications pour le moment."); } });
        const off = box.querySelector("#nf-off");
        if (off) off.addEventListener("click", async () => { await N.disable(); draw(); });
        box.querySelectorAll("[data-nf]").forEach((c) => c.addEventListener("change", () => N.setPref(c.dataset.nf, c.checked)));
      }
      draw();
    })();
    app.querySelectorAll(".pf-range button").forEach((b) => b.addEventListener("click", () => {
      app.querySelectorAll(".pf-range button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      draw(Number(b.dataset.days));
    }));
    draw(7);
  }

  function renderSettings() {
    const L = I18N.LANGS || {};
    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow">Réglages</p>
        <h1 class="title">Langue et région.</h1>
        <p class="lead">Par défaut, Geonomix s'affiche dans la langue de ton téléphone et met en avant les actus de ta zone, devinée d'après ton fuseau horaire. Tu peux aussi la choisir, ou laisser ta position la trouver : seule la zone est gardée, sur ton téléphone.</p>
      </section>
      <section class="wrap settings">
        <h2 class="search-h">Langue</h2>
        <div class="chips-row" role="group" aria-label="Langue">
          ${Object.entries(L).map(([k, name]) => `<button class="chip-btn" data-lang="${k}" aria-pressed="${I18N.lang === k}" lang="${k}">${name}</button>`).join("")}
        </div>
        ${I18N.lang !== "fr" && !(window.GEOCO_I18N && window.GEOCO_I18N.content) ? `<p class="row-sub settings-note">Les menus sont traduits ; les articles sont encore en français.</p>` : ""}
        <h2 class="search-h">${I18N.t("Ma zone")}</h2>
        <p class="row-sub">${I18N.t("Ses actus et celles qui la touchent passent en premier, et le globe s'ouvre sur elle.")}</p>
        <div class="chips-row" role="group" aria-label="${I18N.t("Ma zone")}">
          ${(I18N.ZONES || []).map((z) => `<button class="chip-btn" data-zone="${z}" aria-pressed="${I18N.zone === z}">${I18N.t(z)}</button>`).join("")}
        </div>
        <p class="zone-btns"><button class="pill-btn outline" type="button" data-zone-locate>📍 ${I18N.t("Utiliser ma position")}</button></p>
        <p class="row-sub zone-msg" aria-live="polite"></p>
      </section>`;
    app.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => I18N.setLang(b.dataset.lang)));
    const zmark = () => app.querySelectorAll("[data-zone]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.zone === I18N.zone));
    app.querySelectorAll("[data-zone]").forEach((b) => b.addEventListener("click", () => { I18N.setZone(b.dataset.zone); zmark(); }));
    const zl = app.querySelector("[data-zone-locate]"), zmsg = app.querySelector(".zone-msg");
    if (zl) zl.addEventListener("click", () => {
      zmsg.textContent = I18N.t("Un instant…");
      I18N.locate().then((z) => { zmark(); zmsg.textContent = I18N.t("Ta zone : {z}. Les actus sont rangées pour toi.").replace("{z}", I18N.t(z)); })
        .catch(() => { zmsg.textContent = I18N.t("Position refusée ou indisponible."); });
    });
  }

  // Conditions générales d'utilisation : texte dans data/cgu.js.
  function renderCgu() {
    const c = window.GEOCO.cgu;
    if (!c) return renderNotFound();
    app.innerHTML = `
      <section class="wrap hero">
        <p class="eyebrow">${I18N.t("Conditions d'utilisation")}</p>
        <h1 class="title">Conditions générales d'utilisation</h1>
        <p class="lead">Les règles du jeu, en clair : ce que propose Geonomix, ce que tu peux en faire, et ce que deviennent tes données.</p>
        <p class="row-sub">Mise à jour : ${formatDate(c.maj)}</p>
      </section>
      <section class="wrap cgu">
        ${c.sections.map((s) => `<h2 class="search-h">${s.titre}</h2>${s.texte.map((t) => `<p class="copy">${t}</p>`).join("")}`).join("")}
      </section>`;
  }

  function renderNotFound() {
    app.innerHTML = `<section class="wrap hero"><p class="empty">Cette page n'existe pas. <a href="#/">Retour à l'accueil</a></p></section>`;
  }

  // ---------- Routeur ----------
  function route() {
    if (currentGlobe) { currentGlobe.destroy(); currentGlobe = null; }
    citeFree();
    const [, section, param, extra] = (location.hash || "#/").split("/").map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
    const tab = { dossier: "cours", culture: "articles", quiz: "cours", lexique: "cours", etudes: "actu", resultats: "actu", lettres: "actu", maquette: "actu", abonnement: "actu", enjeux: "focus" }[section] || section;
    document.querySelectorAll("[data-tab]").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
    const activeTab = document.querySelector("[data-tab].active");
    if (activeTab && activeTab.parentElement.scrollWidth > activeTab.parentElement.clientWidth) {
      const bar = activeTab.parentElement;
      bar.scrollLeft = activeTab.offsetLeft - (bar.clientWidth - activeTab.offsetWidth) / 2;
    }

    if (window.GeocoEspace) window.GeocoEspace.stop();
    app.classList.remove("dense-fin");
    // Démo des fonds d'espace de l'accueil : #/fond/etoiles, #/fond/trounoir, #/fond/aucun.
    if (section === "fond") { if (window.GeocoEspace) window.GeocoEspace.set(param); location.replace("#/"); return; }
    if (section === "cours" || section === "dossier") param ? renderDossier(param) : renderCoursIndex();
    else if (section === "actu") param ? renderNews(param) : renderActuIndex();
    else if (section === "maquette") renderActuIndex(Math.max(0, Math.min(5, parseInt(param, 10) || 0)));
    else if (section === "etudes") param ? renderCase(param) : renderEtudesIndex();
    else if (section === "resultats") renderResultats(param);
    else if (section === "articles" || section === "culture") param ? renderCulture(param, extra) : renderArticlesIndex();
    else if (section === "chiffres") renderChiffres(param, extra);
    else if (section === "conflits") renderConflits(param, extra);
    else if (section === "recherche") renderSearch(param || "");
    else if (section === "reglages") renderSettings();
    else if (section === "profil") renderProfil();
    else if (section === "lettres") renderLettres();
    else if (section === "abonnement") { renderAbonnement(); if (param && param.startsWith("bienv")) welcomePlus(); }
    else if (section === "anecdotes") renderAnecdotes(param);
    else if (section === "focus") renderFocus(param);
    else if (section === "enjeux") renderEnjeux(param, extra);
    else if (section === "apropos") renderAbout();
    else if (section === "cgu") renderCgu();
    else if (section === "pays") renderCountry(param);
    else if (section === "lexique") renderLexique(param);
    else if (section === "quiz") param ? renderQuiz(param) : renderQuizIndex();
    else renderHome();

    bindAudio();
    if (!((section === "lexique" || section === "anecdotes") && param)) window.scrollTo(0, 0);
    requestAnimationFrame(updateRails);
    // Lien direct vers une partie d'article : #/articles/<id>/<n° de partie>.
    if ((section === "articles" || section === "culture") && param && extra) {
      const target = document.getElementById("part-" + extra);
      if (target) setTimeout(() => { target.scrollIntoView({ behavior: "smooth", block: "start" }); target.classList.add("flash"); }, 120);
    }
    document.querySelector(".nav-search") && document.querySelector(".nav-search").classList.toggle("active", section === "recherche");
    document.querySelector(".nav-profile") && document.querySelector(".nav-profile").classList.toggle("active", section === "profil");
    // Logo entouré sur l'accueil (demande de l'auteur, 5 nov. 2026 : « bien montrer qu'on est dessus »).
    document.querySelector(".brand") && document.querySelector(".brand").classList.toggle("active", !section);
    // Sur l'accueil, le logo sans le double filet du dessous (demande de l'auteur, 17 nov. 2026) ; ailleurs et dans les PDF, on le garde.
    const brandLogo = document.querySelector(".brand-logo");
    if (brandLogo) brandLogo.src = section ? "assets/logo-sombre.png" : "assets/logo-sombre-accueil.png";
    timeTrack(section, param);
    groupCites(app);
    app.querySelectorAll(".an-calc").forEach(anPaint);
    anGraphsMount(app);
    watchReveals();
  }

  // Sources regroupées (demande de l'auteur, 2 nov. 2026 : « beaucoup trop de sources collées, mets-les en dessous
  // de 2-3 paragraphes ») : les petites mentions (Reuters) ne restent plus au fil des phrases ; elles sont réunies,
  // sans doublon, dans une ligne discrète « Sources : … » après chaque groupe de 3 paragraphes (ou une liste entière).
  // Les citations (pull) et chiffres clés gardent leur mention en place.
  function groupCites(root) {
    const KEEP = ".stat, .pull, .stat-grid, .ag-src, .source-list, .cite-group, .an-card";
    const units = new Map(); // bloc (p ou liste) -> ses mentions
    root.querySelectorAll("a.cite").forEach((a) => {
      if (a.closest(KEEP)) return;
      const li = a.closest("li");
      const unit = li ? li.closest("ul, ol") : a.closest("p");
      if (!unit || !unit.parentElement) return;
      if (!units.has(unit)) units.set(unit, []);
      units.get(unit).push(a);
    });
    const done = new Set();
    units.forEach((_, unit) => {
      const box = unit.parentElement;
      if (done.has(box)) return;
      done.add(box);
      let buf = [], last = null, count = 0;
      const flush = () => {
        if (!buf.length || !last) return;
        const seen = new Set(), links = [];
        buf.forEach((a) => { if (!seen.has(a.href)) { seen.add(a.href); links.push(`<a href="${a.href}" target="_blank" rel="noopener">${a.textContent.replace(/^\(|\)$/g, "")}</a>`); } });
        last.insertAdjacentHTML("afterend", `<p class="cite-group${last.classList.contains("reveal") ? " reveal" : ""}"><span>${I18N.t("Sources")}</span> ${links.join(" · ")}</p>`);
        buf = []; last = null; count = 0;
      };
      [...box.children].forEach((child) => {
        const cites = units.get(child);
        if (cites) {
          cites.forEach((a) => { const sp = a.previousSibling; if (sp && sp.nodeType === 3) sp.textContent = sp.textContent.replace(/\s+$/, ""); a.remove(); buf.push(a); });
          last = child; count++;
          if (count >= 3 || child.matches("ul, ol")) flush();
        } else if (buf.length && !child.matches("p")) flush();
      });
      flush();
    });
  }

  // Geonomix Duel : sur claude.ai, on ouvre la version en ligne (classement commun à jour) ; ailleurs, la page duel.html.
  const DUEL_ONLINE = "https://claude.ai/artifact/Kg6VKz8e5mH1mDVf3Uu3dK";
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href="duel.html"]');
    if (!a || typeof (window.claude && window.claude.use) !== "function") return;
    e.preventDefault();
    // Si le nouvel onglet est bloqué (appli mobile), on ouvre la page du jeu dans l'appli : claude.ai ne peut pas s'afficher ici.
    const w = window.open(DUEL_ONLINE, "_blank");
    if (w) w.opener = null; else location.href = "duel.html";
  });
  rcSync();
  // ---------- Statistiques de visite (GoatCounter, sans cookie) ----------
  // Actif quand `goatcounter` est rempli dans data/auteur.js, et jamais dans l'aperçu claude.ai.
  // Chaque page de l'appli (#/actu, #/pays/124…) compte comme une page vue ; on compte aussi les installations
  // sur l'écran d'accueil et les ouvertures depuis l'appli installée.
  const GC = auteur && auteur.goatcounter && !window.claude ? auteur.goatcounter : "";
  const gcQueue = [];
  function stat(path, title, event) {
    if (!GC) return;
    const send = () => window.goatcounter.count({ path, title: title || path, event: !!event });
    window.goatcounter && window.goatcounter.count ? send() : gcQueue.push(send);
  }
  if (GC) {
    window.goatcounter = { no_onload: true };
    const sc = document.createElement("script");
    sc.async = true; sc.src = "https://gc.zgo.at/count.js";
    sc.dataset.goatcounter = `https://${GC}.goatcounter.com/count`;
    sc.onload = () => gcQueue.splice(0).forEach((f) => f());
    document.head.appendChild(sc);
    const standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
    if (standalone) stat("ouverture-appli-installee", "Ouverture depuis l'appli installée", true);
    window.addEventListener("appinstalled", () => stat("installation", "Appli installée", true));
    window.addEventListener("hashchange", () => stat("/" + (location.hash.replace(/^#\/?/, "") || "")));
    stat("/" + (location.hash.replace(/^#\/?/, "") || ""));
  }

  // Nombre de pages vues dans l'appli : la flèche de retour revient à la page d'avant s'il y en a une.
  let pagesSeen = 0;
  window.addEventListener("hashchange", () => { pagesSeen++; });
  document.addEventListener("click", (e) => {
    if (!(e.target.closest && e.target.closest(".back-arrow"))) return;
    pagesSeen > 0 && history.length > 1 ? history.back() : (location.hash = "#/");
  });
  window.addEventListener("hashchange", route);
  route();
  I18N.watch();
  // « / » ouvre la recherche (ordinateur).
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); location.hash = "#/recherche"; }
  });

  // ---------- Mode hors-ligne (PWA) ----------
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
