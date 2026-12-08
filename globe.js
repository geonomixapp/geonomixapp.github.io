// Globe 3D de l'accueil : la Terre (images satellite NASA) avec les actus du jour.
// Bibliothèque : globe.gl (three.js), chargée seulement quand l'accueil est affiché.
(function () {
  "use strict";

  const LIB = "assets/vendor/globe.gl.min.js";
  const TEX = {
    // Chargement rapide (27 nov. 2026, « le globe est tellement lent ») : une Terre légère en 2K (320 Ko) s'affiche
    // d'abord, puis `crisp` la remplace par la 4K (1,5 Mo), et par la 8K sur ordinateur.
    earth: "assets/earth/earth-2k.jpg",
    earth4k: "assets/earth/earth-blue-marble.jpg",
    // 8K (terres NASA « Whole world - land and oceans », domaine public, Wikimedia Commons ; océans de l'image 4K) :
    // chargée après coup, seulement si la carte graphique accepte une texture de 8192 px.
    earthHD: "assets/earth/earth-8k.jpg",
    bump: "assets/earth/earth-topology.png",
    clouds: "assets/earth/clouds-alpha.jpg"
  };

  // Appareil tactile (iPhone, iPad, Android) : mémoire graphique limitée, Safari plante au-delà.
  // Ni Terre en 8K ni pièces d'image fine trop grandes (l'auteur, 26 nov. 2026 : « le globe bug tellement »).
  const LIGHT = (() => { try { return matchMedia("(pointer: coarse)").matches || /iPad|iPhone|Android/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)); } catch (e) { return true; } })();

  let libPromise = null;
  function loadLib() {
    if (window.Globe) return Promise.resolve();
    if (!libPromise) {
      libPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = LIB;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });
    }
    return libPromise;
  }

  function webglOK() {
    try {
      const c = document.createElement("canvas");
      return !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch (e) { return false; }
  }

  // Regroupe les actus par lieu, puis les lieux trop proches (moins de ~8°) en un seul point,
  // pour que les étiquettes ne se chevauchent pas. Chaque actu garde le nom de son lieu.
  // gap : écart minimal (en degrés) entre deux points ; plus petit quand on regarde un seul pays, pour que
  // chaque ville garde son point (Vancouver, Ottawa…).
  // Pays d'un lieu : la fin de son nom (« Paris, France » → france), sinon le nom entier.
  const countryKey = (g) => String(g.name || g.label || "").split(",").pop().trim().toLowerCase().replace(/[’']/g, "'");
  function placesFrom(news, gap = 8) {
    const spots = [];
    news.forEach((n) => (n.geo || []).forEach((g) => {
      const [lng, lat] = g.coords;
      // Jamais deux pays dans le même point (demande de l'auteur : Londres, Bruxelles et Paris chacun le leur).
      const country = countryKey(g);
      const near = spots.find((p) => {
        if (p.country !== country) return false;
        const dx = (lng - p.lng) * Math.cos((lat * Math.PI) / 180), dy = lat - p.lat;
        return Math.hypot(dx, dy) < gap;
      });
      const entry = { news: n, place: g.name };
      const short = g.label || g.name;
      if (near) {
        near.items.push(entry);
        if (!near.names.includes(g.name)) { near.names.push(g.name); near.labels.push(short); }
      } else {
        spots.push({ lng, lat, country, names: [g.name], labels: [short], items: [entry] });
      }
    }));
    spots.forEach((p) => {
      p.name = p.labels.length > 1 ? `${p.labels[0]} +${p.labels.length - 1}` : p.labels[0];
      p.title = p.names.join(", ");
      // Étiquette à gauche du point si un autre point est juste à sa droite, à la même hauteur.
      p.left = spots.some((q) => q !== p && q.lng > p.lng && q.lng - p.lng < 30 && Math.abs(q.lat - p.lat) < 6);
    });
    return spots;
  }

  // Toucher seulement l'objet pour le faire tourner (demande de l'auteur, 8 déc. 2026 : « il faut toucher le globe pour
  // que ça tourne ; si on touche autre part, c'est pour descendre » ; idem pour la voiture du Focus).
  // hit(x, y) dit si le doigt est sur l'objet (coordonnées dans el). Ailleurs, le geste est laissé à la page :
  // `touch-action: pan-y` partout dans el, et le pointerdown n'atteint pas les commandes de rotation (écouteur posé
  // sur window, il passe avant tous ceux de el). Sur l'objet, touchmove est annulé : la page ne bouge pas, l'objet tourne.
  // Un toucher sans glisser (point lumineux, bouton) reste un clic normal.
  function grabOnly(el, hit, skip) {
    let grab = false;
    const free = () => [el, ...el.querySelectorAll("canvas, canvas *")].forEach((n) => {
      for (let x = n; x && x !== el.parentNode; x = x.parentNode) if (x.style && x.style.touchAction !== "pan-y") x.style.touchAction = "pan-y";
    });
    free(); setTimeout(free, 500); setTimeout(free, 2000);
    const down = (e) => {
      if (!document.body.contains(el)) return window.removeEventListener("pointerdown", down, true);
      if (e.pointerType !== "touch" || !el.contains(e.target) || (skip && e.target.closest(skip))) return;
      if (grab) return; // deuxième doigt d'un geste déjà sur l'objet (pincer)
      const r = el.getBoundingClientRect();
      let ok = false;
      try { ok = hit(e.clientX - r.left, e.clientY - r.top, e); } catch (err) { ok = true; }
      if (ok) grab = true; else e.stopImmediatePropagation();
    };
    window.addEventListener("pointerdown", down, true);
    el.addEventListener("touchmove", (e) => { if (grab && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
    const end = (e) => { if (!e.touches.length) grab = false; };
    el.addEventListener("touchend", end, true);
    el.addEventListener("touchcancel", end, true);
  }
  // Sur un globe : la Terre elle-même, ou un point lumineux.
  const onEarth = (world) => (x, y, e) => !!e.target.closest(".globe-pin") || !!world.toGlobeCoords(x, y);

  // Zoom : pincement à deux doigts (même posés sur une étiquette) et double toucher sur mobile, Ctrl + molette (ou pincement du pavé tactile) sur
  // ordinateur, et boutons + / −. La molette seule continue de faire défiler la page.
  function addZoom(world, container, controls) {
    grabOnly(container, onEarth(world), ".globe-zoom, .scroll-rail, .swipe-band");
    controls.enableZoom = true;
    controls.minDistance = 125;
    controls.maxDistance = 480;
    container.addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !e.metaKey) e.stopPropagation();
    }, { capture: true });
    const box = document.createElement("div");
    box.className = "globe-zoom";
    // − en haut, + en bas (demande de l'auteur, 27 nov. 2026 : « les boutons doivent être inversés »).
    // Icônes dessinées (et non des caractères + / −, que chaque police place un peu plus haut ou plus bas) :
    // parfaitement au centre de leur rond (demande de l'auteur, 27 nov. 2026).
    const ico = (plus) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12${plus ? "M12 6v12" : ""}"/></svg>`;
    box.innerHTML = `<button type="button" data-z="1.4" aria-label="Dézoomer">${ico(false)}</button><button type="button" data-z="0.7" aria-label="Zoomer">${ico(true)}</button>`;
    box.addEventListener("pointerdown", (e) => e.stopPropagation());
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      e.stopPropagation();
      controls.autoRotate = false;
      const pov = world.pointOfView();
      const alt = clampAlt(pov.altitude * Number(b.dataset.z));
      world.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: alt }, 500);
    });
    container.appendChild(box);

    // Pincement fait par nous : globe.gl ne le voit pas quand un doigt se pose sur une étiquette
    // de pays (elles couvrent une bonne partie du globe sur téléphone). Double toucher : zoom sur ce point.
    const clampAlt = (a) => Math.min(3.8, Math.max(0.25, a));
    const pts = new Map();
    let pinch = null, lastTap = null;
    const spread = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
    container.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch" || e.target.closest(".globe-zoom")) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) {
        pinch = { d: spread(), alt: world.pointOfView().altitude };
        controls.autoRotate = false;
        controls.enabled = false;
        lastTap = null;
      }
    }, { capture: true });
    container.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (!pinch || pts.size < 2) return;
      const pov = world.pointOfView();
      world.pointOfView({ lat: pov.lat, lng: pov.lng, altitude: clampAlt(pinch.alt * pinch.d / spread()) });
    }, { capture: true });
    const lift = (e) => {
      if (!pts.delete(e.pointerId)) return;
      if (pinch && pts.size < 2) { pinch = null; setTimeout(() => { if (!pinch) controls.enabled = true; }, 60); return; }
      if (e.type !== "pointerup" || pts.size || e.target.closest(".globe-pin")) return;
      const now = Date.now();
      if (lastTap && now - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
        lastTap = null;
        const r = container.getBoundingClientRect();
        const g = world.toGlobeCoords(e.clientX - r.left, e.clientY - r.top);
        const pov = world.pointOfView();
        controls.autoRotate = false;
        world.pointOfView({ lat: g ? g.lat : pov.lat, lng: g ? g.lng : pov.lng, altitude: clampAlt(pov.altitude * 0.55) }, 450);
      } else lastTap = { t: now, x: e.clientX, y: e.clientY };
    };
    container.addEventListener("pointerup", lift, { capture: true });
    container.addEventListener("pointercancel", lift, { capture: true });
  }

  // Texture plus nette : filtrage anisotrope au maximum de la carte graphique (la Terre reste fine
  // vue en biais, vers les bords du globe) ; appliqué dès que les images sont chargées.
  function crisp(world) {
    let tries = 0;
    const go = () => {
      try {
        const r = world.renderer(), mat = world.globeMaterial();
        const max = Math.min(LIGHT ? 4 : 16, r.capabilities.getMaxAnisotropy ? r.capabilities.getMaxAnisotropy() : 1);
        const texs = [mat.map, mat.bumpMap].filter((t) => t && t.image);
        texs.forEach((t) => { if (t.anisotropy !== max) { t.anisotropy = max; t.needsUpdate = true; } });
        if ((!mat.map || !mat.map.image) && tries++ < 40) return setTimeout(go, 250);
        // Puis la Terre en 4K, et en 8K quand l'appareil peut l'afficher (ordinateur).
        const map = mat.map;
        if (map && map.image && !map.userData.hd && (map.image.src || "").includes("earth-2k")) {
          map.userData.hd = true;
          const swap = (src, next) => { const img = new Image(); img.onload = () => { map.image = img; map.needsUpdate = true; if (next) next(); }; img.src = src; };
          const want8k = !LIGHT && r.capabilities.maxTextureSize >= 8192;
          swap(TEX.earth4k, want8k ? () => swap(TEX.earthHD) : null);
        }
      } catch (e) { /* bonus : on s'en passe si ça échoue */ }
    };
    go();
  }

  // La sphère du globe n'existe qu'après le premier rendu de globe.gl : on l'attend (5 s au plus).
  function withGlobeMesh(world, cb, tries = 0) {
    let mesh = null;
    try {
      world.scene().traverse((o) => {
        if (!mesh && o.isMesh && o.geometry && o.geometry.type === "SphereGeometry" && o.material === world.globeMaterial()) mesh = o;
      });
    } catch (e) {}
    if (mesh) return cb(mesh);
    if (tries < 50) setTimeout(() => withGlobeMesh(world, cb, tries + 1), 100);
  }

  // Plus on zoome, plus on a de détails (demande de l'auteur, 26 nov. 2026) : quand on s'approche, une pièce
  // d'image satellite plus fine est posée sur la partie visible du globe. Tuiles NASA GIBS (Blue Marble avec
  // relief et fonds marins, domaine public, projection géographique : 512 px par tuile, niveau 0 = 180° par tuile).
  // L'image de base reste dessous : si une tuile manque ou que le réseau coupe, on voit simplement l'image 8K.
  const GIBS = "https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/BlueMarble_ShadedRelief_Bathymetry/default/500m/";
  const GIBS_MAX = 7;
  const tileCache = new Map();
  let gibsFails = 0, gibsOff = false;
  function tileImg(z, y, x) {
    const k = `${z}/${y}/${x}`;
    if (!tileCache.has(k)) {
      tileCache.set(k, new Promise((res) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => res(img);
        img.onerror = () => { tileCache.delete(k); res(null); };
        img.src = `${GIBS}${z}/${y}/${x}.jpeg`;
      }));
      if (tileCache.size > 400) tileCache.delete(tileCache.keys().next().value);
    }
    return tileCache.get(k);
  }
  // Pas sur tablette ni téléphone : fabriquer et envoyer ces images à la carte graphique fait saccader le globe
  // et le rend moins réactif au doigt (l'auteur, 27 nov. 2026 : « peu tactile et bug énormément »).
  function addDetail(world) { if (LIGHT) return; withGlobeMesh(world, (globeMesh) => detailOn(world, globeMesh)); }
  function detailOn(world, globeMesh) {
    try {
      const Material = world.globeMaterial().constructor;
      const R = globeMesh.geometry.parameters.radius;
      const maxTex = Math.min(LIGHT ? 2048 : 4096, world.renderer().capabilities.maxTextureSize || 4096);
      let patch = null, job = 0, shown = "", zCap = GIBS_MAX;
      const hide = () => { if (patch) patch.visible = false; shown = ""; };
      const update = () => update0().catch(() => {});
      const update0 = async () => {
        if (!document.body.contains(world.renderer().domElement)) return;
        const pov = world.pointOfView();
        if (gibsOff || !pov || pov.altitude > 1.25) return hide();
        // Étendue visible (en degrés) et niveau de tuiles qui donne au moins un pixel d'image par pixel d'écran.
        const el = world.renderer().domElement;
        const px = Math.max(el.width, el.height);
        const span = Math.min(170, pov.altitude * 62);
        let z = 0;
        while (z < zCap && 180 / (Math.pow(2, z) * 512) > span / px) z++;
        if (z <= 3) return hide(); // l'image 8K suffit à ce niveau
        const deg = 180 / Math.pow(2, z);            // degrés couverts par une tuile
        const nx = 2 * Math.pow(2, z), ny = Math.pow(2, z);
        const cosLat = Math.max(0.2, Math.cos(pov.lat * Math.PI / 180));
        const half = span * 0.85;
        let y0 = Math.floor((90 - Math.min(89.9, pov.lat + half)) / deg), y1 = Math.floor((90 - Math.max(-89.9, pov.lat - half)) / deg);
        let x0 = Math.floor((pov.lng - half / cosLat + 180) / deg), x1 = Math.floor((pov.lng + half / cosLat + 180) / deg);
        // Pas plus que la taille de texture permise.
        const maxT = Math.floor(maxTex / 512);
        while (x1 - x0 + 1 > maxT) { x0++; if (x1 - x0 + 1 > maxT) x1--; }
        while (y1 - y0 + 1 > maxT) { y0++; if (y1 - y0 + 1 > maxT) y1--; }
        y0 = Math.max(0, y0); y1 = Math.min(ny - 1, y1);
        const key = [z, x0, x1, y0, y1].join(",");
        if (key === shown) return;
        const my = ++job;
        const W = x1 - x0 + 1, H = y1 - y0 + 1;
        const tiles = [];
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) tiles.push(tileImg(z, y, ((x % nx) + nx) % nx).then((img) => ({ img, x, y })));
        const got = await Promise.all(tiles);
        if (my !== job) return;                       // un zoom plus récent a pris le relais
        if (got.some((t) => !t.img)) {                // tuile manquante : un niveau de moins, sinon l'image de base
          if (got.every((t) => !t.img) && ++gibsFails >= 2) gibsOff = true;   // le serveur ne répond pas : on arrête d'essayer
          if (!gibsOff && zCap > 4 && z > 4) { zCap = z - 1; shown = ""; return update0(); }
          return;
        }
        const c = document.createElement("canvas");
        c.width = W * 512; c.height = H * 512;
        const g = c.getContext("2d");
        got.forEach((t) => g.drawImage(t.img, (t.x - x0) * 512, (t.y - y0) * 512, 512, 512));
        const base = world.globeMaterial().map;
        const tex = new base.constructor(c);          // texture neuve (un clone partagerait l'image du globe)
        tex.colorSpace = base.colorSpace;
        tex.anisotropy = Math.min(16, world.renderer().capabilities.getMaxAnisotropy());
        tex.needsUpdate = true;
        const lonStart = x0 * deg - 180, latTop = 90 - y0 * deg;
        const seg = Math.max(8, Math.ceil(W * deg / 2)), segH = Math.max(8, Math.ceil(H * deg / 2));
        const geo = new globeMesh.geometry.constructor(R * 1.0006, seg, segH,
          (lonStart + 180) * Math.PI / 180, W * deg * Math.PI / 180,
          (90 - latTop) * Math.PI / 180, H * deg * Math.PI / 180);
        if (!patch) {
          patch = new globeMesh.constructor(geo, new Material({ map: tex }));
          globeMesh.parent.add(patch);
          patch.position.copy(globeMesh.position); patch.rotation.copy(globeMesh.rotation); patch.scale.copy(globeMesh.scale);
        } else {
          const old = patch.material.map; patch.geometry.dispose(); patch.geometry = geo;
          patch.material.map = tex; patch.material.needsUpdate = true; if (old) old.dispose();
        }
        patch.visible = true;
        shown = key;
      };
      let t = null;
      // Une vérification par seconde au plus (le globe tourne lentement en continu) ; l'image n'est refabriquée
      // que si les tuiles visibles changent (clé `shown`), pas à chaque petit mouvement.
      world.controls().addEventListener("change", () => { if (!t) t = setTimeout(() => { t = null; update(); }, 1000); });
    } catch (e) { /* bonus : l'image de base suffit si ça échoue */ }
  }

  // Ajoute une couche de nuages qui tourne lentement, en réutilisant les classes three.js du globe.
  function addClouds(world) { withGlobeMesh(world, (globeMesh) => cloudsOn(world, globeMesh)); }
  function cloudsOn(world, globeMesh) {
    try {
      const Material = world.globeMaterial().constructor;
      const img = new Image();
      img.onload = () => {
        const tex = world.globeMaterial().map;
        if (!tex) return;
        const alpha = new tex.constructor(img);       // texture neuve (un clone partagerait l'image du globe)
        alpha.needsUpdate = true;
        const mat = new Material({ color: 0xffffff, alphaMap: alpha, transparent: true, depthWrite: false, opacity: 0.85 });
        const clouds = new globeMesh.constructor(globeMesh.geometry, mat);
        clouds.scale.setScalar(1.006);
        globeMesh.parent.add(clouds);
        const spin = () => {
          if (!document.body.contains(world.renderer().domElement)) return;
          clouds.rotation.y += 0.00012;
          requestAnimationFrame(spin);
        };
        spin();
      };
      img.src = TEX.clouds;
    } catch (e) { /* les nuages sont un bonus : on s'en passe si ça échoue */ }
  }

  // Classe de couleur d'une valeur selon les seuils de l'indicateur (0 = plus faible).
  function classOf(v, bins) {
    let i = 0;
    while (i < bins.length && v >= bins[i]) i++;
    return i;
  }

  // Centre approximatif d'un pays (milieu de son plus grand polygone), pour y diriger la caméra.
  function centerOf(feature) {
    const polys = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    let best = polys[0], size = 0;
    polys.forEach((p) => { if (p[0].length > size) { size = p[0].length; best = p; } });
    let minX = 180, maxX = -180, minY = 90, maxY = -90;
    best[0].forEach(([x, y]) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); });
    return { lng: (minX + maxX) / 2, lat: (minY + maxY) / 2 };
  }

  // Le point (lng, lat) est-il dans le pays ? (test du rayon, trous compris)
  function inRing(ring, x, y) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  function contains(feature, x, y) {
    const polys = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    return polys.some((p) => inRing(p[0], x, y) && !p.slice(1).some((h) => inRing(h, x, y)));
  }

  async function mountIndicators(container, { features, names, onSelect }) {
    if (!webglOK()) { container.classList.add("no-webgl"); return null; }
    await loadLib();
    if (!document.body.contains(container)) return null;

    let ind = null, hovered = null, selected = null;
    const valueOf = (f) => ind && ind.values[f.id];
    const nameOf = (f) => (names && names[f.id]) || f.properties.name;
    // Les pays sont colorés selon leur classe et « montent » d'autant plus que la valeur est élevée.
    function capColor(f) {
      const d = valueOf(f);
      if (!d) return f === hovered ? "rgba(90,96,110,.9)" : "rgba(52,57,68,.85)";
      return ind.colors[classOf(d.v, ind.bins)];
    }
    function altitude(f) {
      const d = valueOf(f);
      const base = d ? 0.01 + classOf(d.v, ind.bins) * 0.012 : 0.004;
      return base + (f === hovered || f === selected ? 0.025 : 0);
    }

    // Océans sombres : une texture unie de 2 × 1 px, générée sur place (globe.gl a besoin d'une image).
    const ocean = document.createElement("canvas");
    ocean.width = 2; ocean.height = 1;
    const ctx = ocean.getContext("2d");
    ctx.fillStyle = "#0a1628"; ctx.fillRect(0, 0, 2, 1);

    const world = new window.Globe(container, { animateIn: true })
      .globeImageUrl(ocean.toDataURL())
      .backgroundColor("rgba(0,0,0,0)")
      .showAtmosphere(true)
      .atmosphereColor("#3b7fe0")
      .atmosphereAltitude(0.16)
      .width(container.clientWidth)
      .height(container.clientHeight)
      .polygonsData(features)
      .polygonCapColor((f) => capColor(f))
      .polygonSideColor((f) => (valueOf(f) ? capColor(f) + "b3" : "rgba(52,57,68,.6)"))
      .polygonStrokeColor(() => "rgba(255,255,255,0.28)")
      .polygonAltitude((f) => altitude(f))
      .polygonsTransitionDuration(500)
      .polygonLabel((f) => {
        const d = valueOf(f);
        return `<div class="globe-tip"><strong>${nameOf(f)}</strong>${d ? `<span>${d.t || `${String(d.v).replace(".", ",")} ${ind.unit} · ${d.d}`}</span>` : `<span>${ind.empty || "Pas de donnée"}</span>`}</div>`;
      })
      .onPolygonHover((f) => {
        hovered = f;
        container.style.cursor = f ? "pointer" : "grab";
        // Nouvelles fonctions = globe.gl recalcule couleurs et hauteurs.
        world.polygonAltitude((x) => altitude(x)).polygonCapColor((x) => capColor(x));
      })
      ;

    // Toucher / clic : globe.gl choisit le pays « survolé » mémorisé, qui n'est pas à jour au
    // moment d'un toucher (on obtenait le pays précédent). On cherche donc nous-mêmes le pays
    // exactement sous le doigt, et seulement si le geste est un vrai toucher (pas une rotation).
    let down = null;
    container.addEventListener("pointerdown", (e) => {
      down = e.isPrimary ? { x: e.clientX, y: e.clientY, t: Date.now() } : null;
    }, { capture: true });
    container.addEventListener("pointerup", (e) => {
      if (!down || !e.isPrimary || e.target.closest(".globe-zoom")) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const quick = Date.now() - down.t < 600;
      down = null;
      if (moved > 10 || !quick) return;
      const r = container.getBoundingClientRect();
      const g = world.toGlobeCoords(e.clientX - r.left, e.clientY - r.top);
      if (!g) return;
      const f = features.find((x) => contains(x, g.lng, g.lat));
      if (f) { hovered = null; select(f); }
    }, { capture: true });

    const controls = world.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    addZoom(world, container, controls);
    world.pointOfView({ lat: 25, lng: 15, altitude: 2.4 });

    // Recalcule couleurs et hauteurs sans reconstruire tous les pays (plus fluide).
    function refresh() {
      world.polygonAltitude((x) => altitude(x)).polygonCapColor((x) => capColor(x))
        .polygonSideColor((x) => (valueOf(x) ? capColor(x) + "b3" : "rgba(52,57,68,.6)"));
    }
    function select(f, fly = true) {
      selected = f;
      controls.autoRotate = false;
      if (f && fly) { const c = centerOf(f); world.pointOfView({ lat: c.lat, lng: c.lng, altitude: 1.6 }, 1200); }
      refresh();
      if (onSelect) onSelect(f, f && valueOf(f), f && nameOf(f));
    }

    const onResize = () => {
      if (!document.body.contains(container)) return window.removeEventListener("resize", onResize);
      world.width(container.clientWidth).height(container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return {
      world,
      setIndicator(next) { ind = next; refresh(); },
      selectById(id) { const f = features.find((x) => x.id === id); if (f) select(f); },
      destroy() { try { world.pauseAnimation(); world.renderer().dispose(); } catch (e) {} }
    };
  }

  // Chaîne de production : flux animés (flèches lumineuses) entre lieux, étape par étape.
  // steps : [{ id, color, places: [{ name, coords }], flows: [[[lng, lat], [lng, lat]], …] }]
  // Modes : "key" = l'essentiel (`essentials` : les grands mouvements, peu d'étiquettes), "all" = tout,
  // ou l'id d'une étape. essentials : [{ from, to, color, label, at: "from" | "to" }].
  async function mountFlows(container, steps, { essentials = [] } = {}) {
    if (!webglOK()) { container.classList.add("no-webgl"); return null; }
    await loadLib();
    if (!document.body.contains(container)) return null;
    const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
    let active = essentials.length ? "key" : "all";
    const visible = () => steps.filter((s) => active === "all" || s.id === active);
    const arcs = () => active === "key"
      ? essentials.map((e) => ({ startLng: e.from[0], startLat: e.from[1], endLng: e.to[0], endLat: e.to[1], color: e.color, w: 2.4 }))
      : visible().flatMap((s) => s.flows.map(([a, b]) => ({ startLng: a[0], startLat: a[1], endLng: b[0], endLat: b[1], color: s.color, w: 1.6 })));
    const places = () => {
      const seen = new Map();
      const add = (name, [lng, lat], color, key) => { const k = key || name; if (!seen.has(k)) seen.set(k, { name, lng, lat, color }); };
      if (active === "key") {
        // L'essentiel : une étiquette courte par grand mouvement, les autres bouts sont de simples points.
        essentials.forEach((e) => {
          const at = e.at === "from" ? e.from : e.to, other = e.at === "from" ? e.to : e.from;
          add(e.label || "", at, e.color, e.label ? null : at.join());
          add("", other, e.color, other.join());
        });
        // Un point sans nom ne doit pas masquer un point nommé au même endroit.
        const named = new Set([...seen.values()].filter((p) => p.name).map((p) => `${p.lng},${p.lat}`));
        return [...seen.values()].filter((p) => p.name || !named.has(`${p.lng},${p.lat}`));
      }
      visible().forEach((s) => s.places.forEach((p) => add(p.name, p.coords, s.color)));
      return [...seen.values()];
    };
    // Points d'arrivée : une onde y signale chaque flux qui arrive.
    const arrivals = () => arcs().map((a) => ({ lat: a.endLat, lng: a.endLng, color: a.color }));

    const world = new window.Globe(container, { animateIn: true })
      .backgroundColor("rgba(0,0,0,0)")
      .globeImageUrl(TEX.earth)
      .globeCurvatureResolution(LIGHT ? 4 : 3)
      .bumpImageUrl(LIGHT ? null : TEX.bump)
      .showAtmosphere(true)
      .atmosphereColor("#5aa9ff")
      .atmosphereAltitude(0.18)
      .width(container.clientWidth)
      .height(container.clientHeight)
      .arcColor((a) => [rgba(a.color, 0.55), rgba(a.color, 1)])
      .arcStroke((a) => a.w)
      .arcAltitudeAutoScale(0.45)
      .arcDashLength(0.4)
      .arcDashGap(0.08)
      .arcDashInitialGap(() => Math.random())
      .arcDashAnimateTime(2200)
      .arcsTransitionDuration(600)
      .ringLat("lat").ringLng("lng")
      .ringColor((r) => (t) => rgba(r.color, (1 - t) * 0.9))
      .ringMaxRadius(4.5)
      .ringPropagationSpeed(2.4)
      .ringRepeatPeriod(1100)
      .htmlLat("lat").htmlLng("lng").htmlAltitude(0.012)
      .htmlElement((p) => {
        // Élément de taille nulle : son centre est exactement le lieu ; le point et l'étiquette en partent.
        const el = document.createElement("div");
        el.className = "flow-pin";
        el.style.setProperty("--c", p.color);
        el.innerHTML = `<span class="flow-dot"></span>${p.name ? `<span class="flow-label">${p.name}</span>` : ""}`;
        return el;
      });
    function refresh() {
      world.arcsData(arcs()).ringsData(arrivals()).htmlElementsData(places());
    }
    refresh();
    const controls = world.controls();
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
    addZoom(world, container, controls);
    const alt = () => (container.clientWidth / Math.max(1, container.clientHeight) < 1.1 ? 2.25 : 2.1);
    world.pointOfView({ lat: 25, lng: 60, altitude: alt() });
    // Centre de la vue sur les lieux de l'étape choisie.
    function show(id) {
      active = id || "all";
      refresh();
      // Cadrage sur les lieux de l'étape et sur l'arrivée de ses flèches.
      const pts = [...places(), ...arcs().map((a) => ({ lat: a.endLat, lng: a.endLng }))];
      if (id && id !== "all" && id !== "key" && pts.length) {
        controls.autoRotate = false;
        const lat = pts.reduce((t, p) => t + p.lat, 0) / pts.length;
        const x = pts.reduce((t, p) => t + Math.cos((p.lng * Math.PI) / 180), 0), y = pts.reduce((t, p) => t + Math.sin((p.lng * Math.PI) / 180), 0);
        const lng = (Math.atan2(y, x) * 180) / Math.PI;
        const spread = Math.max(...pts.map((p) => Math.abs(((p.lng - lng + 540) % 360) - 180)));
        world.pointOfView({ lat: Math.max(-40, Math.min(50, lat)), lng, altitude: alt() * (spread > 90 ? 1.3 : spread < 25 ? 0.75 : 1) }, 1200);
      } else { controls.autoRotate = true; world.pointOfView({ lat: 25, lng: 60, altitude: alt() * (id === "key" ? 1.05 : 1) }, 1200); }
    }
    const onResize = () => {
      if (!document.body.contains(container)) return window.removeEventListener("resize", onResize);
      world.width(container.clientWidth).height(container.clientHeight);
    };
    window.addEventListener("resize", onResize);
    crisp(world);
    addDetail(world);
    return { world, show, destroy() { try { world.pauseAnimation(); world.renderer().dispose(); } catch (e) {} } };
  }

  window.GeocoGrab = grabOnly;
  window.GeocoGlobe = {
    mountIndicators,
    mountFlows,
    classOf,
    contains,
    // container : élément qui reçoit le globe ; onOpen(place) : appelé quand on touche un lieu.
    async mount(container, news, { onOpen, region } = {}) {
      if (!webglOK()) { container.classList.add("no-webgl"); return null; }
      await loadLib();
      if (!document.body.contains(container)) return null;

      // Brèves (`level: 2`, demande de l'auteur, 31 oct. 2026) : seulement quand on zoome sur une région ; vue de loin,
      // le globe garde les actus principales. Les points des brèves sont plus discrets (classe `brief`).
      const mainNews = news.filter((n) => (n.level || 1) < 2);
      const placesFar = placesFrom(mainNews), placesNear = placesFrom(news);
      placesNear.forEach((p) => { p.brief = p.items.every((it) => (it.news.level || 1) >= 2); });
      // « Dernière minute » : point rouge qui pulse (même durée que dans app.js).
      const brk = (x) => !!x.breaking && Date.now() - Date.parse(x.date + "T00:00:00") < 60 * 3600 * 1000;
      [...placesFar, ...placesNear].forEach((p) => { p.breaking = p.items.some((it) => brk(it.news)); });
      // Plus on zoome, plus il y a de points (demande de l'auteur, 8 déc. 2026 : « le globe d'abord plus petit, moins de
      // points lumineux ; plus on zoome, plus on en a ») : de loin, seulement les lieux les plus importants
      // (Dernière minute, actus récentes, effet mondial, plusieurs actus), puis de plus en plus en se rapprochant.
      const today = Date.parse(new Date().toISOString().slice(0, 10) + "T00:00:00");
      const weight = (p) => (p.breaking ? 100 : 0) + p.items.length * 2 + Math.max(...p.items.map(({ news: n }) =>
        Math.max(0, 14 - (today - Date.parse(n.date + "T00:00:00")) / 864e5) * 3 + (n.impact === "monde" ? 8 : 0)));
      const ranked = [...placesFar].sort((a, b) => weight(b) - weight(a));
      // Vu de loin, aucune région vide (demande de l'auteur, 8 déc. 2026 : « quand on dézoome, en Afrique il n'y a rien ;
      // mets un gros titre ») : chaque grande région a au moins son lieu le plus important, et au plus loin,
      // ce lieu porte le titre de son actu principale (« AFRIQUE · titre »), comme une carte de une de journal.
      const zoneOf = ({ lat, lng }) => lng < -30 ? (lat >= 24 ? "nam" : "lat")
        : lat < -10 && lng > 110 ? "oce"
        : lng >= 35 && lng <= 63 && lat >= 12 && lat <= 42 ? "mo"
        : lat >= 35 && lng >= -30 && lng <= 45 ? "eu"
        : lat < 37 && lng >= -20 && lng < 52 ? "af" : "as";
      const L = (document.documentElement.lang || "fr").slice(0, 2);
      const ZONE = {
        fr: { eu: "Europe", af: "Afrique", mo: "Moyen-Orient", as: "Asie", nam: "Amérique du Nord", lat: "Amérique latine", oce: "Océanie" },
        en: { eu: "Europe", af: "Africa", mo: "Middle East", as: "Asia", nam: "North America", lat: "Latin America", oce: "Oceania" },
        es: { eu: "Europa", af: "África", mo: "Oriente Medio", as: "Asia", nam: "América del Norte", lat: "América Latina", oce: "Oceanía" },
        de: { eu: "Europa", af: "Afrika", mo: "Nahost", as: "Asien", nam: "Nordamerika", lat: "Lateinamerika", oce: "Ozeanien" },
        it: { eu: "Europa", af: "Africa", mo: "Medio Oriente", as: "Asia", nam: "Nord America", lat: "America Latina", oce: "Oceania" },
        pt: { eu: "Europa", af: "África", mo: "Médio Oriente", as: "Ásia", nam: "América do Norte", lat: "América Latina", oce: "Oceânia" },
      }[L] || {};
      const MID = { eu: [50, 14], af: [4, 21], mo: [30, 49], as: [36, 100], nam: [43, -100], lat: [-12, -60], oce: [-25, 134] };
      const bestOfZone = new Map();
      ranked.forEach((p) => { const z = zoneOf(p); if (!bestOfZone.has(z)) bestOfZone.set(z, p); });
      const newsWeight = (n) => (brk(n) ? 100 : 0) + Math.max(0, 14 - (today - Date.parse(n.date + "T00:00:00")) / 864e5) * 3 + (n.impact === "monde" ? 8 : 0);
      // Copies des lieux de tête (objets à part : globe.gl leur fait leur propre étiquette, plus grande).
      const heads = [...bestOfZone].map(([z, p]) => {
        const top = [...p.items].sort((a, b) => newsWeight(b.news) - newsWeight(a.news))[0].news;
        // Posée au milieu de sa région (pas sur le lieu) : les « unes » se répartissent sur la Terre au lieu de se couvrir.
        const [lat, lng] = MID[z];
        return { ...p, lat, lng, left: false, head: { zone: ZONE[z] || "", title: top.title, theme: top.theme || "" } };
      });
      const spread = (n, withHeads) => {
        const out = [...(withHeads ? heads : []), ...bestOfZone.values()];
        const seen = new Set([...bestOfZone.values()]);
        const cap = n + (withHeads ? heads.length : 0);
        for (const p of ranked) { if (out.length >= cap) break; if (!seen.has(p)) { seen.add(p); out.push(p); } }
        return out;
      };
      // [altitude au-dessus de laquelle on montre ce palier, nombre de lieux]
      const TIERS = [[2.55, 10], [2.15, 18], [1.85, 30], [1.6, 55], [1.4, Infinity]];
      const rawTier = (alt) => { for (let i = 0; i < TIERS.length; i++) if (alt >= TIERS[i][0]) return i; return TIERS.length; };
      // Un peu de marge au passage d'un palier : les points ne vont pas et viennent quand on s'arrête pile à la limite.
      const tierOf = (alt, cur) => {
        const t = rawTier(alt);
        return t === cur || rawTier(alt + (t > cur ? 0.06 : -0.06)) === t ? t : cur;
      };
      const placesAt = (t) => (t >= TIERS.length ? placesNear : t === TIERS.length - 1 ? placesFar : spread(TIERS[t][1], t === 0));
      let tier = 0;
      let places = placesAt(0);
      let countryMode = null;
      const arcs = [];
      news.forEach((n) => (n.routes || []).forEach((r) => {
        const from = n.geo && n.geo[0];
        if (from) arcs.push({ startLng: from.coords[0], startLat: from.coords[1], endLng: r.to[0], endLat: r.to[1] });
      }));

      const ringsOf = (ps) => (LIGHT ? ps.filter((p) => p.breaking) : ps);
      const world = new window.Globe(container, { animateIn: true })
        .backgroundColor("rgba(0,0,0,0)")
        .globeImageUrl(TEX.earth)
        .globeCurvatureResolution(LIGHT ? 4 : 3)
        .bumpImageUrl(LIGHT ? null : TEX.bump)
        .showAtmosphere(true)
        .atmosphereColor("#5aa9ff")
        .atmosphereAltitude(0.2)
        .width(container.clientWidth)
        .height(container.clientHeight)
        // Ondes lumineuses sur chaque lieu d'actu (sur téléphone et tablette, seulement la Dernière minute :
        // 150 ondes recalculées à chaque image faisaient saccader le globe)
        .ringsData(ringsOf(places))
        .ringLat("lat").ringLng("lng")
        .ringColor(() => (t) => `rgba(245,200,107,${(1 - t) * 0.9})`)
        .ringMaxRadius(5)
        .ringPropagationSpeed(2.2)
        .ringRepeatPeriod(1600)
        // Routes (ex. le pétrole qui part d'Ormuz)
        .arcsData(arcs)
        .arcColor(() => ["rgba(245,200,107,0.95)", "rgba(90,169,255,0.5)"])
        .arcStroke(0.45)
        .arcAltitudeAutoScale(0.35)
        .arcDashLength(0.35)
        .arcDashGap(0.15)
        .arcDashAnimateTime(2600)
        // Étiquettes HTML cliquables
        .htmlElementsData(places)
        .htmlLat("lat").htmlLng("lng").htmlAltitude(0.015)
        .htmlElement((p) => {
          const el = document.createElement("button");
          el.className = (p.left ? "globe-pin left" : "globe-pin") + (p.brief ? " brief" : "") + (p.breaking ? " breaking" : "") + (p.head ? " head " + p.head.theme : "");
          el.dataset.n = p.head ? 1000 + p.items.length : p.items.length;
          if (p.head) {
            const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
            el.setAttribute("aria-label", `${p.head.zone} : ${p.head.title}`);
            el.innerHTML = `<span class="globe-dot"></span><span class="globe-label"><b>${esc(p.head.zone)}</b><span>${esc(p.head.title)}</span></span>`;
            el.addEventListener("click", (e) => { e.stopPropagation(); focus(p); });
            return el;
          }
          el.setAttribute("aria-label", `${p.title} : ${p.items.length} actu${p.items.length > 1 ? "s" : ""}`);
          el.innerHTML = `<span class="globe-dot"></span><span class="globe-label">${p.name}${p.items.length > 1 ? ` <em>${p.items.length}</em>` : ""}</span>`;
          el.addEventListener("click", (e) => { e.stopPropagation(); focus(p); });
          return el;
        });

      // Téléphone : écran ×3 sur iPhone = 9 fois plus de pixels à dessiner ; ×2 suffit, on ne voit pas la différence.
      if (LIGHT) try { world.renderer().setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); } catch (e) {}
      const controls = world.controls();
      // Zoom : paliers de points (TIERS) ; sous 1,4, les brèves apparaissent aussi ; en reculant, ils s'effacent.
      const lod = () => {
        if (countryMode) return;
        const t = tierOf(world.pointOfView().altitude, tier);
        if (t === tier) return;
        tier = t; places = placesAt(t);
        world.htmlElementsData(places).ringsData(ringsOf(places));
      };
      // « change » arrive à chaque image tant que le globe tourne : on vérifie au plus toutes les 150 ms (avant, une
      // attente qui repartait à chaque image ne se terminait jamais pendant la rotation).
      controls.addEventListener("change", () => { if (!lod.t) lod.t = setTimeout(() => { lod.t = 0; lod(); }, 150); });
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.45;
      addZoom(world, container, controls);
      controls.enableDamping = true;
      // Pays recherché : posé en relief au premier plan (vide tant qu'on n'a rien cherché).
      world.polygonsData([])
        .polygonAltitude((f) => f.__alt || 0)
        .polygonCapColor(() => "rgba(255,196,92,0.62)")
        .polygonSideColor(() => "rgba(255,150,50,0.45)")
        .polygonStrokeColor(() => "#ffe2a3")
        .polygonsTransitionDuration(1100);

            // Sur un écran étroit (téléphone), on recule pour voir toute la Terre.
      // Au départ, on voit la Terre entière, plus petite (demande de l'auteur, 8 déc. 2026) ; on zoome pour voir plus de points.
      const homeAlt = () => (container.clientWidth / Math.max(1, container.clientHeight) < 0.9 ? 3.6 : container.clientWidth < 600 ? 2.75 : 2.85);
      // Le globe s'ouvre sur la région du lecteur.
      const VIEWS = { "Europe": [38, 15], "Amériques": [12, -72], "Moyen-Orient": [27, 42], "Afrique": [6, 18], "Asie": [24, 100] };
      const [homeLat, homeLng] = VIEWS[region] || [28, 20];
      world.pointOfView({ lat: homeLat, lng: homeLng, altitude: homeAlt() });

      function focus(p) {
        controls.autoRotate = false;
        // Dans un pays, on se rapproche du point sans reculer.
        const alt = countryMode ? Math.min(world.pointOfView().altitude, 1.35) : 1.35;
        world.pointOfView({ lat: p.lat - (countryMode ? alt * 3 : 8), lng: p.lng, altitude: alt }, 1400);
        if (onOpen) onOpen(p);
      }

      // Nuages (addClouds) : jamais affichés jusqu'ici (la sphère n'était pas encore créée), laissés éteints
      // pour ne pas cacher les détails du zoom.
      crisp(world);
      addDetail(world);

      // Anti-chevauchement : plusieurs fois par seconde, on masque les étiquettes qui en recouvrent
      // une autre plus importante (plus d'actus). Les points lumineux restent toujours visibles.
      const declutter = () => {
        if (!document.body.contains(container)) return clearInterval(timer);
        if (document.hidden) return;
        // Toutes les lectures d'abord, puis toutes les écritures : lire une position juste après avoir changé
        // une classe oblige le navigateur à tout recalculer, étiquette par étiquette (saccades sur iPad).
        const box = container.getBoundingClientRect();
        // Téléphone (demande de l'auteur, 8 déc. 2026 : « plus d'espace, plus fluide, plus esthétique ») : moins d'étiquettes,
        // jamais coupées au bord de l'écran, jamais posées sur le point lumineux d'un autre lieu.
        const phone = box.width < 600;
        const pins = [...container.querySelectorAll(".globe-pin")]
          .filter((pin) => pin.style.opacity !== "0")
          .map((pin) => ({ pin, label: pin.querySelector(".globe-label"), dot: pin.querySelector(".globe-dot"), n: Number(pin.dataset.n) || 1 }));
        const dots = pins.map((x) => ({ pin: x.pin, r: x.dot ? x.dot.getBoundingClientRect() : null })).filter((d) => d.r && d.r.width);
        const labels = pins
          .filter((x) => x.label)
          .map((x) => ({ ...x, r: x.label.getBoundingClientRect() }))
          .filter((x) => x.r.width)
          // Les noms déjà affichés passent d'abord (puis les lieux aux plus d'actus) : la liste ne change pas à chaque passage.
          .map((x) => ({ ...x, on: !x.label.classList.contains("muted-label"), head: x.pin.classList.contains("head") }))
          // « Unes » d'abord, celles du milieu de la Terre avant celles du bord ; puis les noms déjà affichés.
          .map((x) => ({ ...x, mid: Math.hypot(x.r.left + x.r.width / 2 - box.left - box.width / 2, x.r.top + x.r.height / 2 - box.top - box.height / 2) }))
          .sort((a, b) => (b.head - a.head) || (a.head && b.head ? a.mid - b.mid : 0) || (b.on - a.on) || (b.n - a.n));
        const placed = [], hide = new Set(), max = phone ? 7 : Infinity, m = phone ? 8 : 4;
        const over = (r, q, pad) => r.left < q.right + pad && r.right + pad > q.left && r.top < q.bottom + pad / 2 && r.bottom + pad / 2 > q.top;
        let shown = 0;
        labels.forEach(({ pin, label, r, on, head }) => {
          // Marge plus large pour faire apparaître un nom que pour le garder (fini le clignotement à la limite).
          // Les « unes » de région peuvent déborder un peu du cadre du globe et passer sur des points.
          const k = (on ? 0 : 10) - (head ? 24 : 0);
          const out = r.left < box.left + 6 + k || r.right > box.right - (phone && !head ? 50 : 6) - k || r.top < box.top + 4 + k || r.bottom > box.bottom - 4 - k;
          const hit = out || (!head && shown >= max) || placed.some((q) => over(r, q, on ? m : m + 8))
            || (phone && !head && dots.some((d) => d.pin !== pin && over(r, d.r, on ? 0 : 4)));
          if (!hit && !head) shown++;
          if (hit) hide.add(label); else placed.push(r);
        });
        // Un nom ne change d'état qu'après deux passages de suite d'accord (0,5 s) : pas d'aller-retour.
        labels.forEach(({ label }) => {
          const h = hide.has(label);
          if (label.classList.contains("muted-label") === h) { label._flip = 0; return; }
          label._flip = (label._flip || 0) + 1;
          if (label._flip >= 2) { label._flip = 0; label.classList.toggle("muted-label", h); }
        });
      };
      const timer = setInterval(declutter, 250);

      const onResize = () => {
        if (!document.body.contains(container)) return window.removeEventListener("resize", onResize);
        world.width(container.clientWidth).height(container.clientHeight);
      };
      window.addEventListener("resize", onResize);

      return {
        world,
        places: placesNear,
        focus,
        reset() {
          world.pointOfView({ lat: homeLat, lng: homeLng, altitude: homeAlt() }, 1400);
          controls.autoRotate = true;
        },
        // Recherche d'un pays : la caméra file vers lui, il monte en relief, et ses actus s'affichent ville par ville.
        // feature : le pays (GeoJSON) ; list : ses actus. Renvoie les points affichés.
        focusCountry(feature, list, label) {
          countryMode = feature;
          controls.autoRotate = false;
          const polys = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
          // Centre et taille d'après la plus grande partie du pays (pas les îles lointaines).
          const area = (r) => Math.abs(r.reduce((a, [x, y], i) => { const [x2, y2] = r[(i + 1) % r.length]; return a + x * y2 - x2 * y; }, 0));
          const main = polys.map((p) => p[0]).sort((a, b) => area(b) - area(a))[0];
          const lats = main.map((c) => c[1]), cLat = (Math.min(...lats) + Math.max(...lats)) / 2;
          const sx = main.reduce((a, c) => a + Math.cos((c[0] * Math.PI) / 180), 0), sy = main.reduce((a, c) => a + Math.sin((c[0] * Math.PI) / 180), 0);
          const cLng = (Math.atan2(sy, sx) * 180) / Math.PI;
          const dl = (x) => { let d = x - cLng; while (d > 180) d -= 360; while (d < -180) d += 360; return d; };
          const lngs = main.map((c) => dl(c[0]));
          const extent = Math.max(Math.max(...lats) - Math.min(...lats), (Math.max(...lngs) - Math.min(...lngs)) * Math.cos((cLat * Math.PI) / 180));
          const portrait = container.clientWidth / Math.max(1, container.clientHeight) < 0.9;
          const alt = Math.min(2.2, Math.max(0.3, extent / 44 + (portrait ? 0.3 : 0.08)));
          world.pointOfView({ lat: cLat - extent * 0.08, lng: cLng, altitude: alt }, 1700);
          // Le pays sort du globe : il apparaît à plat puis monte doucement.
          feature.__alt = 0.002;
          world.polygonsData([feature]);
          setTimeout(() => { if (countryMode === feature) { feature.__alt = 0.035; world.polygonAltitude((f) => f.__alt || 0); } }, 650);
          // Une actu sans lieu précis dans le pays se place au centre du pays.
          const here = list.map((n) => (n.geo && n.geo.length ? n : Object.assign({}, n, { geo: [{ name: label || "", coords: [cLng, cLat] }] })));
          const pts = placesFrom(here, Math.max(0.6, extent / 12));
          // Ondes plus petites quand on est près du sol.
          world.ringMaxRadius(Math.max(0.5, Math.min(5, extent / 7))).htmlAltitude(0.045).htmlElementsData(pts).ringsData(pts);
          return pts;
        },
        clearCountry() {
          const f = countryMode;
          countryMode = null;
          if (f) { f.__alt = 0; world.polygonAltitude((x) => x.__alt || 0); setTimeout(() => { if (!countryMode) world.polygonsData([]); }, 1150); }
          world.ringMaxRadius(5).htmlAltitude(0.015).htmlElementsData(places).ringsData(ringsOf(places));
          this.reset();
        },
        destroy() {
          try { world.pauseAnimation(); world.renderer().dispose(); } catch (e) {}
        }
      };
    }
  };
})();
