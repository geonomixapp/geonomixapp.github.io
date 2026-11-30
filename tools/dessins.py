"""Outils pour les dessins « peinture pas parfaite » de Geonomix (demande de l'auteur, 30 nov. 2026).

Un dessin = des aplats de couleur qui débordent (blob), quelques traits de crayon (stroke), une texture de papier.
Jamais la copie d'une photo : on peint une scène à partir des faits de l'actu.
Exemple : python3 tools/dessins.py  (refait les dessins d'exemple dans assets/dessins/)
"""
import math, random

W, H = 1280, 800
INK = "#2a2230"


class Dessin:
    def __init__(self, seed=1, sky=("#3d4a78", "#8a6a8e", "#e8946a", "#f2b47c"), horizon=480):
        random.seed(seed)
        self.paint, self.lines, self.top = [], [], []
        self.sky, self.horizon = sky, horizon

    # -- petits outils --
    def j(self, v, a=2.6):
        return round(v + random.uniform(-a, a), 1)

    def blob(self, pts, color, op=.88, grow=3):
        """Aplat de peinture : contour bosselé, deux couches qui ne se superposent pas pile."""
        for k in range(2):
            d = "M" + "L".join(f"{self.j(a, grow)} {self.j(b, grow)}" for a, b in pts) + "Z"
            self.paint.append(f'<path d="{d}" fill="{color}" opacity="{op * (1 if k == 0 else .45):.2f}"/>')

    def stroke(self, x1, y1, x2, y2, w=1.3, op=.75):
        """Trait de crayon un peu tremblé, qui dépasse aux extrémités."""
        dx, dy = x2 - x1, y2 - y1
        L = math.hypot(dx, dy) or 1
        ux, uy = dx / L, dy / L
        o1, o2 = random.uniform(-3, 6), random.uniform(-3, 8)
        a, b = (x1 - ux * o1, y1 - uy * o1), (x2 + ux * o2, y2 + uy * o2)
        mx, my = (a[0] + b[0]) / 2 + random.uniform(-2.5, 2.5), (a[1] + b[1]) / 2 + random.uniform(-2.5, 2.5)
        self.lines.append(f'<path d="M{self.j(a[0])} {self.j(a[1])}Q{mx:.1f} {my:.1f} {self.j(b[0])} {self.j(b[1])}" stroke-width="{w}" opacity="{op}"/>')

    def outline(self, pts, close=True, w=1.3, op=.75):
        seq = pts + ([pts[0]] if close else [])
        for a, b in zip(seq, seq[1:]):
            self.stroke(*a, *b, w=w, op=op)

    @staticmethod
    def rect(x, y, w, h):
        return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]

    @staticmethod
    def ell(cx, cy, rx, ry, n=18):
        return [(cx + math.cos(k / n * 6.283) * rx * (1 + random.uniform(-.1, .1)),
                 cy + math.sin(k / n * 6.283) * ry * (1 + random.uniform(-.1, .1))) for k in range(n)]

    def brush(self, x, y, w, color, width=18, op=.35):
        self.paint.append(f'<path d="M{x} {y}q{w / 2:.0f} {random.uniform(-14, 14):.0f} {w} {random.uniform(-8, 8):.0f}" '
                          f'stroke="{color}" stroke-width="{width}" stroke-linecap="round" fill="none" opacity="{op}"/>')

    def raw(self, svg, layer="paint"):
        getattr(self, layer).append(svg)

    # -- motifs qui reviennent --
    def skyline(self, colors=("#5c4f6e", "#6b5a73", "#4f4a68", "#76607a"), lit=("#ffcf7a", "#ffb85c", "#ffe29e"), base=470, hmin=60, hmax=165, density=.4, x0=0, x1=W):
        x = x0
        while x < x1:
            w, h = random.randint(50, 115), random.randint(hmin, hmax)
            top = base - h
            self.blob(self.rect(x, top, w, h), random.choice(colors), op=.9)
            self.stroke(x, base, x, top); self.stroke(x, top, x + w, top); self.stroke(x + w, top, x + w, base)
            for wy in range(top + 12, base - 15, 24):
                for wx in range(x + 9, x + w - 12, 20):
                    if random.random() < density:
                        self.blob(self.rect(wx, wy, 8, 11), random.choice(lit), op=.95, grow=1.2)
            x += w + random.randint(4, 16)

    def person(self, x, y, s, body, skin=("#c99a7c", "#a87a60", "#7a5444", "#d8b090")):
        self.blob([(x - 13 * s, y + 30 * s), (x - 12 * s, y - 12 * s), (x, y - 18 * s), (x + 12 * s, y - 12 * s), (x + 13 * s, y + 30 * s)], body, op=.95, grow=1.5)
        self.blob(self.ell(x, y - 28 * s, 9 * s, 9 * s, 12), random.choice(skin), op=.95, grow=1)

    def crowd(self, rows, x0=-10, x1=760, extra=("#6a4a4a", "#3f4a62", "#5a5040")):
        for (y, s, c) in rows:
            x = x0
            while x < x1:
                self.person(x + random.randint(-6, 6), y + random.randint(-5, 5), s, random.choice([c, c, c, *extra]))
                x += random.randint(18, 26) * s

    def smoke(self, cx, cy, n=8, spread=(300, 120), r=(34, 70), colors=("#f3eef0", "#e6e0ea", "#fbf7f2"), op=.6):
        for _ in range(n):
            x, y, rr = cx + random.randint(-spread[0] // 2, spread[0] // 2), cy + random.randint(-spread[1] // 2, spread[1] // 2), random.randint(*r)
            self.blob(self.ell(x, y, rr, rr * .7), random.choice(colors), op=op, grow=6)

    # -- sortie --
    def svg(self, text=None):
        s0, s1, s2, s3 = self.sky
        out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
               '<defs>'
               '<filter id="paint" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="12" result="d"/><feGaussianBlur in="d" stdDeviation=".7"/></filter>'
               '<filter id="edge"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter>'
               '<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="5"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .25  0 0 0 -1.1 1"/></filter>'
               '<filter id="brush"><feTurbulence type="fractalNoise" baseFrequency=".012 .09" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.05"/></filter>'
               f'<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{s0}"/><stop offset=".45" stop-color="{s1}"/><stop offset=".8" stop-color="{s2}"/><stop offset="1" stop-color="{s3}"/></linearGradient>'
               '</defs>',
               f'<rect width="{W}" height="{H}" fill="#f4efe6"/>',
               f'<g filter="url(#paint)"><path d="M{self.j(18, 8)} {self.j(20, 8)}L{self.j(1262, 8)} {self.j(16, 8)}L{self.j(1266, 8)} {self.horizon + 10}L{self.j(14, 8)} {self.horizon + 12}Z" fill="url(#sky)" opacity=".92"/></g>',
               '<g filter="url(#paint)">' + "".join(self.paint) + '</g>',
               f'<g filter="url(#edge)" fill="none" stroke="{INK}" stroke-linecap="round">' + "".join(self.lines) + '</g>',
               "".join(self.top)]
        if text:
            out.append(text)
        out.append(f'<rect width="{W}" height="{H}" filter="url(#brush)" opacity=".10"/><rect width="{W}" height="{H}" filter="url(#paper)" opacity=".18"/></svg>')
        return "".join(out)
