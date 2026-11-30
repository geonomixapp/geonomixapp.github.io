import sys, random, math
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dessins import Dessin, W, H
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "dessins") + "/"

# 1. Yémen : le port de Ras Isa frappé la nuit
d = Dessin(seed=41, sky=("#0f1630", "#1f2a4f", "#5a3550", "#c2573a"), horizon=430)
for i in range(30): d.raw(f'<circle cx="{random.randint(30,1250)}" cy="{random.randint(30,260)}" r="{random.uniform(.8,2):.1f}" fill="#fff6d8" opacity="{random.uniform(.4,.9):.2f}"/>')
for x in (300, 820): d.raw(f'<path d="M{x} 60 L{x+180} 300" stroke="#ffd9a0" stroke-width="3" opacity=".55"/><circle cx="{x+180}" cy="300" r="5" fill="#fff0c0" opacity=".8"/>')
d.blob([(0, 430), (W, 425), (W, H), (0, H)], "#16233d", op=.95, grow=6)       # mer
for i in range(14): d.brush(random.randint(0, 1100), random.randint(470, 780), random.randint(80, 220), random.choice(["#2c4468", "#ff8a4a", "#1d2f52"]), width=random.randint(4, 9), op=.4)
d.blob([(380, 440), (1280, 432), (1280, 520), (380, 515)], "#3a3036", op=.95)   # quai
for i, x in enumerate(range(470, 1180, 120)):   # réservoirs
    d.blob(d.rect(x, 360, 90, 80), "#6d6060" if i != 2 else "#40302c", op=.95); d.blob(d.ell(x + 45, 360, 45, 10), "#857575", op=.9)
    d.outline(d.rect(x, 360, 90, 80))
for x in (420, 1210):   # grues
    d.blob([(x, 440), (x + 10, 440), (x + 10, 250), (x, 250)], "#c46a3a", op=.9, grow=1.5); d.blob([(x - 80, 250), (x + 60, 250), (x + 60, 262), (x - 80, 262)], "#c46a3a", op=.9, grow=1.5)
    d.stroke(x - 80, 256, x + 60, 256); d.stroke(x + 5, 440, x + 5, 250); d.stroke(x - 60, 256, x - 60, 330, w=1)
d.raw('<ellipse cx="760" cy="380" rx="230" ry="120" fill="#ff7a3a" opacity=".45"/>')
d.blob([(700, 440), (720, 330), (760, 360), (790, 300), (830, 370), (860, 340), (880, 440)], "#ff9a3c", op=.95)   # flammes
d.blob([(730, 440), (750, 370), (780, 390), (800, 350), (830, 440)], "#ffe08a", op=.9)
d.smoke(800, 220, n=10, spread=(380, 200), r=(50, 95), colors=("#2a2028", "#3b2e35", "#1f1a22"), op=.75)
d.blob([(150, 520), (330, 520), (310, 560), (170, 560)], "#2b2b33", op=.95); d.blob(d.rect(230, 480, 40, 40), "#3b3b45", op=.95)   # navire à quai
for k in range(9): d.brush(700+random.randint(-30,40), 530+k*26, random.randint(60,140), random.choice(["#ff9a4a","#ffd07a"]), width=random.randint(5,10), op=.55)
open(OUT + "2026-11-30-yemen-ras-isa-peinture.svg", "w").write(d.svg())

# 2. France : appel à la grève des fonctionnaires, défilé à Paris
d = Dessin(seed=52, sky=("#9fc0e0", "#c3d7ea", "#e9eef2", "#f3efe6"), horizon=430)
for i in range(8): d.brush(random.randint(0, 1000), random.randint(40, 220), random.randint(120, 260), "#ffffff", width=random.randint(14, 26), op=.5)
for x in range(-20, W, 175):   # immeubles haussmanniens
    d.blob(d.rect(x, 170, 165, 280), random.choice(["#e9dcc4", "#e3d2b6", "#efe2cc"]), op=.95)
    d.blob([(x - 4, 172), (x + 169, 172), (x + 150, 120), (x + 15, 120)], "#7e8a9a", op=.95)
    d.outline(d.rect(x, 170, 165, 280), w=1.1, op=.6)
    for fy in range(195, 420, 52):
        for fx in range(x + 18, x + 150, 38): d.blob(d.rect(fx, fy, 18, 30), "#4c5566", op=.85, grow=1.2)
        d.stroke(x + 5, fy + 34, x + 160, fy + 34, w=1.6, op=.6)
d.blob([(0, 450), (W, 446), (W, H), (0, H)], "#9a9490", op=.9, grow=6)
rows = [(470, .75, "#3d5a8a"), (520, .9, "#8a3a3a"), (575, 1.05, "#4a4f5a"), (640, 1.25, "#2f3a4f")]
d.crowd(rows, x0=-10, x1=W + 10, extra=("#d8d8d8", "#c94a3a", "#e0b13a", "#3a7a5a"))
for (x, y, c, t) in [(160, 560, "#c8302b", "POINT D'INDICE"), (620, 545, "#f2ead6", "FONCTION PUBLIQUE"), (1020, 560, "#2f5fa8", "NOS SALAIRES")]:
    d.stroke(x, y + 45, x - 4, y + 150, w=2.6, op=.9); d.stroke(x + 260, y + 40, x + 264, y + 150, w=2.6, op=.9)
    d.blob(d.rect(x, y, 260, 52), c, op=1, grow=2)
    d.raw(f'<text x="{x+130}" y="{y+34}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="22" text-anchor="middle" fill="{"#1a1a1a" if c=="#f2ead6" else "#ffffff"}" filter="url(#edge)">{t}</text>', "top")
for (x, y, c) in [(420, 330, "#e0453a"), (470, 300, "#f2c53a"), (880, 320, "#2f6fd0"), (930, 350, "#e0453a")]:
    d.blob(d.ell(x, y, 26, 32), c, op=.95, grow=1.5); d.stroke(x, y + 32, x + random.randint(-20, 20), y + 190, w=1, op=.6)
open(OUT + "2026-11-30-greve-fonction-publique-peinture.svg", "w").write(d.svg())

# 3. Chine : des usines au ralenti
d = Dessin(seed=63, sky=("#7d8ea3", "#a3b0bd", "#cfc8bc", "#e2d6c3"), horizon=450)
for i in range(6): d.brush(random.randint(0, 1000), random.randint(60, 260), random.randint(160, 300), "#c4c6c8", width=24, op=.5)
d.blob([(0, 450), (W, 446), (W, H), (0, H)], "#7c7a74", op=.9, grow=6)
for x in range(60, 900, 140):   # toits en dents de scie
    d.blob([(x, 450), (x, 330), (x + 70, 280), (x + 70, 330), (x + 140, 280), (x + 140, 450)], random.choice(["#8d9aa6", "#97a3ad", "#848f99"]), op=.95)
    d.outline([(x, 330), (x + 70, 280), (x + 70, 330), (x + 140, 280)], close=False)
    d.blob([(x + 72, 292), (x + 138, 292), (x + 138, 326), (x + 72, 326)], "#cfe0ea", op=.7, grow=1.5)
for x in (260, 560):   # cheminées
    d.blob(d.rect(x, 150, 30, 140), "#9a5a48", op=.95, grow=1.5); d.outline(d.rect(x, 150, 30, 140))
    d.smoke(x + 15, 120, n=3, spread=(60, 40), r=(18, 30), colors=("#e9e7e2", "#d9d6d0"), op=.5)
for i in range(4):   # conteneurs empilés
    for k in range(3 - (i % 2)):
        d.blob(d.rect(940 + i * 80, 430 - k * 34, 76, 32), random.choice(["#c8452f", "#2f6fa0", "#d89b2f", "#3f8a5a"]), op=.95, grow=1.2)
d.blob([(1180, 450), (1190, 450), (1190, 230), (1180, 230)], "#e0a63a", op=.95, grow=1.5); d.blob([(1060, 230), (1260, 230), (1260, 242), (1060, 242)], "#e0a63a", op=.95, grow=1.5)
d.stroke(1060, 236, 1260, 236); d.stroke(1185, 450, 1185, 230)
for (x, s) in [(300, .9), (340, .95), (700, 1.0)]: d.person(x, 520, s, random.choice(["#2f5fa8", "#e0a63a"]))
d.blob([(0, 640), (W, 630), (W, 700), (0, 712)], "#5f5d57", op=.85, grow=4)
for x in range(30, W, 110): d.blob(d.rect(x, 668, 60, 6), "#e8e2c8", op=.8, grow=1)
d.blob(d.rect(820, 590, 150, 60), "#3f6f9a", op=.95, grow=1.5); d.blob(d.rect(970, 610, 55, 40), "#2f5a80", op=.95, grow=1.5)
for x in (850, 1000): d.blob(d.ell(x, 652, 13, 13), "#1d1a22", op=1, grow=1)
d.outline(d.rect(820, 590, 150, 60))
for (x, s2) in [(500, .9), (540, .95)]: d.person(x, 560, s2, "#e0a63a")
open(OUT + "2026-11-30-chine-usines-peinture.svg", "w").write(d.svg())

# 4. OPEP+ et Ormuz : des pétroliers au coucher du soleil
d = Dessin(seed=74, sky=("#4a3a6e", "#b0607a", "#f19a5a", "#ffd08a"), horizon=440)
d.raw('<circle cx="900" cy="400" r="70" fill="#ffe7a8" opacity=".85"/>')
d.blob([(0, 440), (200, 380), (360, 410), (520, 360), (700, 430), (0, 445)], "#6a4a5e", op=.9)    # montagnes
d.blob([(760, 440), (980, 395), (1150, 420), (1280, 390), (1280, 445)], "#5a3f55", op=.85)
d.blob([(0, 440), (W, 436), (W, H), (0, H)], "#3a4f7a", op=.95, grow=6)
for i in range(16): d.brush(random.randint(0, 1150), random.randint(460, 780), random.randint(60, 200), random.choice(["#ffb070", "#2f416b", "#ffd08a"]), width=random.randint(3, 8), op=.45)
for k in range(12): d.brush(860+random.randint(-20,20)-k*3, 455+k*28, random.randint(50,90)+k*6, random.choice(["#ffd08a","#ffb070"]), width=random.randint(5,9), op=.6)
d.blob([(180, 560), (720, 560), (690, 610), (210, 612)], "#2a2a30", op=.98)    # pétrolier
d.blob(d.rect(600, 500, 80, 62), "#e8e2d8", op=.95, grow=1.5); d.blob(d.rect(630, 470, 16, 32), "#c8452f", op=.95, grow=1)
d.outline([(180, 560), (720, 560), (690, 610), (210, 612)])
for x in range(240, 580, 50): d.stroke(x, 560, x, 548, w=1.6)
d.blob([(1000, 470), (1180, 470), (1170, 492), (1010, 492)], "#2a2a30", op=.95)    # pétrolier touché au loin
d.blob([(1060, 470), (1080, 440), (1100, 470)], "#ff8a3a", op=.9, grow=1.5)
d.smoke(1090, 360, n=7, spread=(120, 150), r=(30, 55), colors=("#2f2a30", "#3f3640"), op=.75)
for x in (80, 120): d.blob(d.rect(x, 380, 12, 80), "#4a3a40", op=.95, grow=1)   # plateforme
d.blob(d.rect(60, 370, 90, 14), "#4a3a40", op=.95, grow=1); d.blob(d.ell(140, 352, 8, 14), "#ff9a3a", op=.9, grow=1)
open(OUT + "2026-11-30-opep-ormuz-peinture.svg", "w").write(d.svg())
print("ok")
