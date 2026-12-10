/* Fond d'espace derrière le globe de l'accueil (iPad et ordinateur seulement, demande de l'auteur, 10 déc. 2026).
   Deux propositions, choisies par le lecteur (localStorage « geoco.fond ») :
   - « etoiles »  : l'immensité de l'espace, des étoiles lointaines à peine visibles, une Voie lactée très pâle,
                    deux galaxies minuscules ;
   - « trounoir » : la même chose, plus un trou noir assez proche, calculé et non dessiné : on suit chaque rayon
                    de lumière autour d'un trou noir de Schwarzschild (accélération −1,5·h²·r⃗/r⁵, unités où le rayon
                    de l'horizon vaut 1). Ce qu'on voit en découle tout seul : l'ombre, l'anneau de photons,
                    le disque d'accrétion vu par-dessus ET par-dessous l'ombre (sa face arrière, courbée par la gravité),
                    le côté qui vient vers nous plus clair et plus bleu (effet Doppler, adouci comme dans Interstellar),
                    le bord intérieur rougi (décalage gravitationnel), les étoiles du fond déformées autour.
   Rendu WebGL dans un seul canvas : le fond entier une fois, puis seulement le carré du trou noir ≈ 30 fois par seconde.
   En pause quand la page est cachée, quand l'accueil n'est plus à l'écran et pendant l'animation d'ouverture. */
(function () {
  "use strict";
  const KEY = "geoco.fond";
  const MODES = ["etoiles", "trounoir"];
  // Étoiles par défaut (choix de l'auteur, 10 déc. 2026) ; « aucun » est gardé comme choix explicite.
  const get = () => { try { const v = localStorage.getItem(KEY); return MODES.includes(v) ? v : v === "aucun" ? "" : "etoiles"; } catch (e) { return "etoiles"; } };
  const set = (v) => { try { localStorage.setItem(KEY, MODES.includes(v) ? v : "aucun"); } catch (e) {} };
  const PHONE = () => Math.min(screen.width, screen.height) < 600;
  const LIGHT = (() => { try { return matchMedia("(pointer: coarse)").matches || /iPad|iPhone|Android/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform)); } catch (e) { return true; } })();

  const VS = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
  const FS = `
precision highp float;
uniform vec2 uRes;   // taille du canvas en pixels
uniform vec2 uC;     // centre du trou noir (pixels, origine en bas à gauche)
uniform float uK;    // tangente d'angle par pixel
uniform float uT;    // temps (s)
uniform float uBH;   // 1 = trou noir, 0 = étoiles seules
uniform vec3 uCam, uF, uR, uU; // caméra : position, avant, droite, haut

const float D_RIN = 3.0;   // dernière orbite stable (3 rayons d'horizon)
const float D_ROUT = 11.0;
const float BMAX = 14.0;   // au-delà, déviation calculée d'un coup (champ faible)

float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * noise(p); p = p * 2.03 + 1.7; a *= 0.5; } return s; }

// Ciel lointain : étoiles (2 couches), Voie lactée très pâle, deux petites galaxies.
vec3 sky(vec3 d){
  vec3 c = vec3(0.0);
  vec3 bn = normalize(vec3(0.35, 1.0, 0.25));
  float bd = dot(d, bn);
  float band = exp(-bd * bd * 16.0);
  for (int l = 0; l < 2; l++){
    float fl = float(l);
    float s = 150.0 + fl * 140.0;
    vec3 q = d * s; vec3 id = floor(q); vec3 f = fract(q) - 0.5;
    float h = hash(id + fl * 31.0);
    float th = 0.88 - band * 0.1;
    if (h > th){
      vec3 o = (vec3(hash(id + 1.3), hash(id + 2.7), hash(id + 4.1)) - 0.5) * 0.6;
      float dd = length(f - o);
      float b = pow(hash(id + 7.9), 7.0) * 1.1 + 0.07;
      vec3 tint = mix(vec3(1.0, 0.82, 0.62), vec3(0.72, 0.82, 1.0), hash(id + 9.2));
      c += tint * b * smoothstep(0.24, 0.0, dd);
    }
  }
  float neb = fbm(d * 3.0) * fbm(d * 7.0 + 3.0);
  c += band * (vec3(0.30, 0.33, 0.50) * neb * 0.09 + vec3(0.010, 0.012, 0.020));
  vec3 g1 = normalize(vec3(-0.75, 0.35, 0.56));
  vec3 g2 = normalize(vec3(-0.30, -0.42, 0.86));
  float a1 = acos(clamp(dot(d, g1), -1.0, 1.0)), a2 = acos(clamp(dot(d, g2), -1.0, 1.0));
  if (a1 < 0.02){ vec3 t = normalize(cross(g1, vec3(0.0, 1.0, 0.0))); float x = dot(d - g1, t), y = length(d - g1 - t * x); c += vec3(0.75, 0.7, 0.9) * 0.10 * exp(-(x * x / 0.000025 + y * y / 0.000004)); }
  if (a2 < 0.02){ vec3 t = normalize(cross(g2, vec3(0.3, 1.0, 0.0))); float x = dot(d - g2, t), y = length(d - g2 - t * x); c += vec3(0.95, 0.85, 0.75) * 0.07 * exp(-(x * x / 0.000012 + y * y / 0.000005)); }
  return c;
}

// Couleur d'un gaz chaud selon sa température (1 = la plus chaude du disque) : orange profond → blanc → bleuté.
vec3 heat(float t){
  vec3 c = mix(vec3(0.75, 0.16, 0.02), vec3(1.0, 0.48, 0.12), smoothstep(0.1, 0.55, t));
  c = mix(c, vec3(1.0, 0.80, 0.52), smoothstep(0.6, 1.15, t));
  return mix(c, vec3(0.86, 0.90, 1.0), smoothstep(1.3, 2.0, t));
}

// Texture du gaz : filaments qui tournent à la vitesse de Kepler (plus vite près du trou),
// deux échantillons décalés qui se relaient pour que l'étirement ne s'accumule jamais.
float gas(float rr, float phi){
  // Le gaz tourne à la vitesse de Kepler (plus vite près du trou noir).
  float w = 3.2 * pow(rr, -1.5);
  float P = 10.0;
  float t1 = mod(uT, P), t2 = mod(uT + P * 0.5, P);
  float k1 = 1.0 - abs(2.0 * t1 / P - 1.0);
  float a1 = phi - w * t1, a2 = phi - w * t2;
  float n1 = fbm(vec3(cos(a1) * 2.4, sin(a1) * 2.4, rr * 1.7)) * 0.65 + noise(vec3(cos(a1) * 8.0, sin(a1) * 8.0, rr * 6.0)) * 0.35;
  float n2 = fbm(vec3(cos(a2) * 2.4, sin(a2) * 2.4, rr * 1.7)) * 0.65 + noise(vec3(cos(a2) * 8.0, sin(a2) * 8.0, rr * 6.0)) * 0.35;
  float n = mix(n2, n1, k1);
  // Amas de gaz brûlants qui font le tour en s'étirant un peu.
  float hot = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float rc = 3.6 + fi * 1.55;
    float ac = fi * 2.3 + 3.2 * pow(rc, -1.5) * uT;
    float da = atan(sin(phi - ac), cos(phi - ac));
    float dr = rr - rc;
    hot += exp(-dr * dr * 5.0 - da * da * (9.0 - fi * 1.5)) * (0.75 - fi * 0.1);
  }
  return n + hot;
}

// Fond derrière l'accueil (même dégradé que le CSS de .globe-hero).
vec3 base(vec2 fc){
  vec2 q = vec2((fc.x - 0.5 * uRes.x) / (0.9 * uRes.x), (fc.y - 0.45 * uRes.y) / (0.6 * uRes.y));
  return mix(vec3(0.039, 0.102, 0.2), vec3(0.0), smoothstep(0.0, 0.7, length(q)));
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 o = (fc - uC) * uK;
  vec3 v = normalize(uF + o.x * uR + o.y * uU);
  vec3 bg = base(fc);
  if (uBH < 0.5){ gl_FragColor = vec4(bg + sky(v), 1.0); return; }

  vec3 pos = uCam;
  float b = length(cross(pos, v));
  if (b >= BMAX){
    // Champ faible : la lumière qui passe loin est juste un peu déviée vers le trou noir.
    float tca = -dot(pos, v);
    vec3 cp = pos + v * tca;
    float alpha = (1.0 / b) * (1.0 + tca / sqrt(tca * tca + b * b));
    vec3 v2 = normalize(v - alpha * cp / length(cp));
    gl_FragColor = vec4(bg + sky(v2), 1.0);
    return;
  }

  float h2 = b * b;
  vec3 col = vec3(0.0); float al = 0.0; float glow = 0.0;
  bool caught = false, esc = false;
  for (int i = 0; i < 260; i++){
    float r = length(pos);
    float dt = r < 5.0 ? 0.045 * r : 0.11 * r;
    vec3 a = -1.5 * h2 * pos / (r * r * r * r * r);
    vec3 p0 = pos;
    pos += v * dt + 0.5 * a * dt * dt;
    float r1 = length(pos);
    vec3 a1 = -1.5 * h2 * pos / (r1 * r1 * r1 * r1 * r1);
    v += 0.5 * (a + a1) * dt;

    // Halo léger au-dessus du disque (gaz chaud diffus).
    float rp = length(pos.xz);
    if (rp > D_RIN && rp < D_ROUT + 3.0) glow += exp(-abs(pos.y) * 3.5) * smoothstep(D_ROUT + 3.0, D_RIN + 1.0, rp) * dt;

    if (p0.y * pos.y <= 0.0){
      vec3 q = mix(p0, pos, p0.y / (p0.y - pos.y));
      float rq = length(q.xz);
      if (rq > D_RIN && rq < D_ROUT){
        float phi = atan(q.z, q.x);
        vec3 n = -normalize(v);                      // vers nous
        vec3 tdir = vec3(-q.z, 0.0, q.x) / rq;       // sens de rotation du gaz
        float beta = sqrt(0.5 / (rq - 1.0));          // vitesse orbitale locale (fraction de c)
        float gam = 1.0 / sqrt(1.0 - beta * beta);
        float g = (1.0 / (gam * (1.0 - beta * dot(tdir, n)))) * sqrt(1.0 - 1.0 / rq);
        float tn = pow(max(1.0 - sqrt(D_RIN / rq), 0.0) / (rq * rq * rq), 0.25) / 0.2141;
        float ng = gas(rq, phi);
        float prof = smoothstep(D_RIN, D_RIN + 0.35, rq) * (1.0 - smoothstep(D_ROUT - 4.5, D_ROUT, rq));
        float ca = clamp(prof * (0.62 + 0.8 * ng * ng), 0.0, 0.97);
        float bright = 2.6 * pow(g, 2.0) * (0.18 + tn * tn) * (0.5 + 1.0 * ng);
        col += (1.0 - al) * ca * heat(tn * pow(g, 0.8)) * bright;
        al += (1.0 - al) * ca;
        if (al > 0.985) break;
      }
    }
    if (r1 < 1.0){ caught = true; break; }
    if (r1 > 34.0 && dot(pos, v) > 0.0){ esc = true; break; }
  }
  vec3 back = esc ? bg + sky(normalize(v)) : vec3(0.0);
  vec3 e = col + (1.0 - al) * vec3(1.0, 0.52, 0.18) * glow * 0.03;
  vec3 c = (1.0 - exp(-e * 1.15)) + (1.0 - al) * back;
  gl_FragColor = vec4(c, 1.0);
}`;

  let cur = null;

  function stop() {
    if (!cur) return;
    const s = cur; cur = null;
    cancelAnimationFrame(s.raf);
    try { s.io && s.io.disconnect(); } catch (e) {}
    removeEventListener("resize", s.onResize);
    document.removeEventListener("visibilitychange", s.onVis);
    try { const x = s.gl.getExtension("WEBGL_lose_context"); x && x.loseContext(); } catch (e) {}
    s.cv.remove();
  }

  function mount(hero) {
    stop();
    const mode = get();
    if (!mode || !hero || PHONE()) return;
    const cv = document.createElement("canvas");
    cv.className = "space-bg";
    cv.setAttribute("aria-hidden", "true");
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, depth: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
    if (!gl) return;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return;
    const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {}; ["uRes", "uC", "uK", "uT", "uBH", "uCam", "uF", "uR", "uU"].forEach((n) => (U[n] = gl.getUniformLocation(pr, n)));
    hero.insertBefore(cv, hero.firstChild);

    const BH = mode === "trounoir";
    const s = { cv, gl, raf: 0, visible: true, box: null, t0: performance.now(), last: 0 };
    cur = s;

    // Caméra à 30 rayons d'horizon, un peu au-dessus du plan du disque, légèrement penchée.
    const D = 30, INC = 0.13, ROLL = -0.21;
    const cam = [0, D * Math.sin(INC), -D * Math.cos(INC)];
    const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]); return a.map((x) => x / l); };
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const F = norm(cam.map((x) => -x));
    let R = norm(cross(F, [0, 1, 0])); let Up = cross(R, F);
    const cr = Math.cos(ROLL), sr = Math.sin(ROLL);
    const R2 = R.map((x, i) => x * cr + Up[i] * sr), U2 = Up.map((x, i) => -R[i] * sr + x * cr);
    R = R2; Up = U2;

    function layout() {
      const w = hero.clientWidth, h = hero.clientHeight;
      const sc = LIGHT ? 1 : Math.min(devicePixelRatio || 1, 1.25);
      cv.width = Math.round(w * sc); cv.height = Math.round(h * sc);
      gl.viewport(0, 0, cv.width, cv.height);
      // Trou noir à droite du globe, assez grand pour être « pas trop loin » ; plus haut quand l'écran est en portrait.
      const portrait = h > w;
      const cx = (portrait ? 0.78 : 0.83) * w, cy = (portrait ? 0.285 : 0.36) * h;
      const Rpx = (portrait ? 0.045 : 0.05) * Math.min(Math.max(w, h) * 0.62, h) * sc;
      const C = [cx * sc, cv.height - cy * sc];
      const K = BH ? Math.tan(Math.asin(2.598 / D)) / Rpx : 1.15 / cv.height;
      gl.uniform2f(U.uRes, cv.width, cv.height);
      gl.uniform2f(U.uC, BH ? C[0] : cv.width / 2, BH ? C[1] : cv.height / 2);
      gl.uniform1f(U.uK, K);
      gl.uniform1f(U.uBH, BH ? 1 : 0);
      gl.uniform3fv(U.uCam, cam); gl.uniform3fv(U.uF, F); gl.uniform3fv(U.uR, R); gl.uniform3fv(U.uU, Up);
      // Carré où la lumière est suivie pas à pas (impact < 14) : seul redessiné à chaque image.
      const half = Math.ceil(Math.tan(Math.asin(14 / D)) / K) + 4;
      s.box = [Math.max(0, Math.floor(C[0] - half)), Math.max(0, Math.floor(C[1] - half)), 0, 0];
      s.box[2] = Math.min(cv.width, Math.ceil(C[0] + half)) - s.box[0];
      s.box[3] = Math.min(cv.height, Math.ceil(C[1] + half)) - s.box[1];
      draw(true);
    }

    function draw(full) {
      gl.uniform1f(U.uT, (performance.now() - s.t0) / 1000 + 8);
      if (full || !BH) { gl.disable(gl.SCISSOR_TEST); }
      else { gl.enable(gl.SCISSOR_TEST); gl.scissor(s.box[0], s.box[1], Math.max(0, s.box[2]), Math.max(0, s.box[3])); }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    const FPS = LIGHT ? 24 : 30;
    function loop(now) {
      s.raf = 0;
      if (cur !== s || !cv.isConnected) return stop();
      if (now - s.last >= 1000 / FPS - 2) { s.last = now; draw(false); }
      run();
    }
    function run() {
      if (!BH || s.raf || cur !== s) return;
      if (document.hidden || !s.visible || document.getElementById("intro")) return;
      s.raf = requestAnimationFrame(loop);
    }
    s.onVis = () => (document.hidden ? (cancelAnimationFrame(s.raf), (s.raf = 0)) : run());
    let rt = 0;
    s.onResize = () => { clearTimeout(rt); rt = setTimeout(() => cur === s && cv.isConnected ? layout() : stop(), 150); };
    document.addEventListener("visibilitychange", s.onVis);
    addEventListener("resize", s.onResize);
    if ("IntersectionObserver" in window) {
      s.io = new IntersectionObserver((es) => { s.visible = es[0].isIntersecting; if (!s.visible) { cancelAnimationFrame(s.raf); s.raf = 0; } else run(); });
      s.io.observe(hero);
    }
    const go = () => { if (cur === s) { layout(); run(); } };
    // Pendant l'animation d'ouverture, on ne prend rien à la carte graphique.
    if (document.getElementById("intro")) addEventListener("geoco:intro-done", () => setTimeout(go, 300), { once: true });
    else go();
  }

  window.GeocoEspace = { mount, stop, get, set, MODES };
})();
