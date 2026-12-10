/* Ouverture de l'appli : le logo Geonomix se construit (le globe se dessine, les rayons
   s'allument, la courbe rouge monte, puis les lettres arrivent une à une), puis il glisse
   à sa place dans l'en-tête et l'appli apparaît. Une fois par session (rouvrir l'appli la
   rejoue, changer de page non). Un toucher passe l'animation. */
(function () {
  const el = document.getElementById("intro");
  if (!el) return;
  let seen = false;
  try { seen = sessionStorage.getItem("geoco.intro") === "1"; sessionStorage.setItem("geoco.intro", "1"); } catch (e) {}
  if (seen) { el.remove(); return; }

  const SUB = { fr: "Comprendre le monde", en: "Understand the world", es: "Entender el mundo",
    de: "Die Welt verstehen", it: "Capire il mondo", pt: "Entender o mundo" };
  let lang = "fr";
  try { lang = (localStorage.getItem("geoco.lang") || navigator.language || "fr").slice(0, 2); } catch (e) {}
  const sub = el.querySelector(".isub");
  if (sub && SUB[lang]) sub.textContent = SUB[lang];

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let t0 = performance.now();
  const MIN = reduced ? 700 : 2800;
  let ready = document.readyState !== "loading", done = false, skipped = false;

  // La courbe rouge se trace en même temps que les rayons, avec une pointe lumineuse qui la dessine.
  const curve = el.querySelector(".icurve"), tip = el.querySelector(".itip"), flash = el.querySelector(".iflash");
  const C0 = 800, CD = 600, len = curve.getTotalLength();
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const end = curve.getPointAtLength(len);
  flash.setAttribute("cx", end.x); flash.setAttribute("cy", end.y);
  const drawCurve = () => {
    const t = performance.now() - t0;
    const p = reduced || skipped ? 1 : Math.min(1, Math.max(0, (t - C0) / CD));
    const e = ease(p);
    curve.style.strokeDashoffset = 1 - e;
    curve.style.opacity = p > 0 ? 1 : 0; // bout arrondi : sinon un point rouge attend avant le tracé
    const pt = curve.getPointAtLength(len * e);
    tip.setAttribute("cx", pt.x); tip.setAttribute("cy", pt.y);
    tip.style.opacity = p > 0 && p < 1 ? 1 : 0;
    const f = (t - C0 - CD) / 500; // éclat au bout de la courbe
    flash.style.opacity = f > 0 && f < 1 && !reduced ? Math.sin(f * Math.PI) : 0;
    if (!done && (f < 1 || p < 1)) requestAnimationFrame(drawCurve);
  };
  // Les animations ne démarrent qu'une fois la page lue et l'accueil construit : sinon,
  // le chargement des actus (3 Mo) et la construction de la page tombent en plein milieu
  // et l'animation saccade. Le globe 3D de l'accueil attend la fin (geoco:intro-done).
  let started = false;
  const start = () => {
    if (started) return; started = true;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      t0 = performance.now();
      el.classList.add("go");
      requestAnimationFrame(drawCurve);
      setTimeout(tryEnd, MIN);
      tryEnd();
    }));
  };

  const gone = () => { el.remove(); dispatchEvent(new Event("geoco:intro-done")); };
  const finish = () => {
    if (done) return; done = true;
    const wrap = el.querySelector(".iwrap");
    const logo = document.querySelector(".brand-logo");
    el.classList.add("fly", "out");
    wrap.style.transformOrigin = "0 0";
    const a = wrap.getBoundingClientRect();
    const b = logo && logo.getBoundingClientRect();
    if (!reduced && b && b.width > 20 && b.top > -10 && b.top < innerHeight) {
      // Le nom va se poser exactement sur le logo de l'en-tête (même image) : on cache
      // celui de l'en-tête pendant le trajet, puis on le remontre à l'arrivée, sans saut.
      const s = b.width / a.width;
      logo.style.visibility = "hidden";
      wrap.style.transition = "transform .95s cubic-bezier(.6,0,.15,1) .12s";
      wrap.getBoundingClientRect();
      wrap.style.transform = `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${s})`;
      let landed = false;
      const land = () => { if (landed) return; landed = true; logo.style.visibility = ""; gone(); };
      wrap.addEventListener("transitionend", (e) => { if (e.propertyName === "transform") land(); });
      setTimeout(land, 1300);
    } else {
      wrap.style.transition = "opacity .45s ease, transform .45s ease";
      wrap.style.opacity = "0";
      wrap.style.transformOrigin = "50% 50%";
      wrap.style.transform = "scale(1.06)";
      setTimeout(gone, 900);
    }
  };
  const tryEnd = () => { if (started && ready && (skipped || performance.now() - t0 >= MIN)) finish(); };
  const skip = () => {
    if (skipped) return; skipped = true;
    el.classList.add("skip", "go");
    setTimeout(tryEnd, 120);
  };

  el.addEventListener("pointerdown", skip);
  addEventListener("keydown", skip, { once: true });
  // On attend la page lue, puis, sur l'accueil, le globe 3D en place (sa mise en route est la plus lourde).
  // Au plus 2,5 s d'attente pour le globe ; l'animation se joue toujours en entier.
  let home = false;
  addEventListener("geoco:home-ready", () => { home = true; if (ready) start(); }, { once: true });
  const onReady = () => {
    ready = true;
    if (home || !document.getElementById("globe")) start();
    else setTimeout(start, 2500);
  };
  if (ready) onReady();
  else document.addEventListener("DOMContentLoaded", onReady);
  setTimeout(() => { ready = true; start(); }, 6000); // filet de sécurité
})();
