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
  const t0 = performance.now();
  const MIN = reduced ? 700 : 2650;
  let ready = document.readyState !== "loading", done = false, skipped = false;

  const finish = () => {
    if (done) return; done = true;
    const wrap = el.querySelector(".iwrap");
    const logo = document.querySelector(".brand-logo");
    el.classList.add("fly", "out");
    wrap.style.transformOrigin = "0 0";
    const a = wrap.getBoundingClientRect();
    const b = logo && logo.getBoundingClientRect();
    if (!reduced && b && b.width > 20 && b.top > -10 && b.top < innerHeight) {
      // Le logo de l'en-tête est la même image : on le rejoint exactement.
      const s = b.width / a.width;
      wrap.style.transition = "transform .7s cubic-bezier(.65,0,.25,1), opacity .25s ease .6s";
      wrap.getBoundingClientRect();
      wrap.style.transform = `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${s})`;
      wrap.style.opacity = "0";
    } else {
      wrap.style.transition = "opacity .45s ease, transform .45s ease";
      wrap.style.opacity = "0";
      wrap.style.transformOrigin = "50% 50%";
      wrap.style.transform = "scale(1.06)";
    }
    setTimeout(() => el.remove(), 900);
  };
  const tryEnd = () => { if (ready && (skipped || performance.now() - t0 >= MIN)) finish(); };
  const skip = () => {
    if (skipped) return; skipped = true;
    el.classList.add("skip");
    setTimeout(tryEnd, 120);
  };

  el.addEventListener("pointerdown", skip);
  addEventListener("keydown", skip, { once: true });
  document.addEventListener("DOMContentLoaded", () => { ready = true; tryEnd(); });
  setTimeout(tryEnd, MIN);
  setTimeout(() => { ready = true; tryEnd(); }, 7000); // filet de sécurité
})();
