"""Eigen letterbouw in de stijl van Jordy's logo.

Regels (afgeleid uit het logo):
- vaste lijndikte, platte (afgesneden) uiteinden;
- kommen zijn rond aan de linkerkant en lopen recht in een stok aan de rechterkant (a, d, g, c, e);
- bogen bovenaan zijn afgerond aan de rechterkant (n, m, h, r), onderaan aan de linkerkant (u, y, l, t, J);
- hoeken waar een lijn een stok raakt blijven vierkant.
Coördinaten: y omhoog, basislijn 0, x-hoogte H; uitvoer als SVG (y omlaag).
"""
import math

K = 0.5522847498


class Path:
    def __init__(s):
        s.d = []
        s.p = None

    def M(s, x, y):
        s.d.append(f"M{x:.2f} {-y:.2f}"); s.p = (x, y); return s

    def L(s, x, y):
        s.d.append(f"L{x:.2f} {-y:.2f}"); s.p = (x, y); return s

    def arc(s, cx, cy, r, a0, a1):
        # cirkelboog van hoek a0 naar a1 (graden, y omhoog), in stukken van max 90°
        n = max(1, math.ceil(abs(a1 - a0) / 90 - 1e-9))
        step = (a1 - a0) / n
        for i in range(n):
            t0 = math.radians(a0 + i * step); t1 = math.radians(a0 + (i + 1) * step)
            k = 4 / 3 * math.tan((t1 - t0) / 4)
            x0, y0 = cx + r * math.cos(t0), cy + r * math.sin(t0)
            x3, y3 = cx + r * math.cos(t1), cy + r * math.sin(t1)
            x1, y1 = x0 - k * r * math.sin(t0), y0 + k * r * math.cos(t0)
            x2, y2 = x3 + k * r * math.sin(t1), y3 - k * r * math.cos(t1)
            if s.p is None:
                s.M(x0, y0)
            s.d.append(f"C{x1:.2f} {-y1:.2f} {x2:.2f} {-y2:.2f} {x3:.2f} {-y3:.2f}")
            s.p = (x3, y3)
        return s

    def __str__(s):
        return " ".join(s.d)


class Font:
    def __init__(s, H=100, w=22, asc=48, desc=42):
        s.H, s.w, s.asc, s.desc = H, w, asc, desc
        s.c = w / 2
        s.yT, s.yB = H - s.c, s.c
        s.R = (s.yT - s.yB) / 2

    # elke glyph geeft (breedte, [paden])
    def g_a(s, W=None, up=0, down=0):
        c, R, H = s.c, s.R, s.H
        W = W or H * 1.0
        x = W - c
        bowl = Path().M(x, s.yT).L(c + R, s.yT).arc(c + R, H / 2, R, 90, 270).L(x, s.yB)
        stem = Path().M(x, 0 - down).L(x, H + up)
        return W, [bowl, stem]

    def g_d(s): return s.g_a(up=s.asc)

    def g_b(s):
        c, R, H = s.c, s.R, s.H
        W = H
        bowl = Path().M(c, s.yT).L(W - c - R, s.yT).arc(W - c - R, H / 2, R, 90, -90).L(c, s.yB)
        stem = Path().M(c, 0).L(c, H + s.asc)
        return W, [bowl, stem]

    def g_c(s):
        c, R, H = s.c, s.R, s.H
        W = H * 0.9
        return W, [Path().M(W - c, s.yT).L(c + R, s.yT).arc(c + R, H / 2, R, 90, 270).L(W - c, s.yB)]

    def g_o(s):
        c, R, H = s.c, s.R, s.H
        W = H * 1.0
        p = Path().M(c + R, s.yT).L(W - c - R, s.yT).arc(W - c - R, H / 2, R, 90, -90).L(c + R, s.yB).arc(c + R, H / 2, R, 270, 90)
        p.d.append("Z")
        return W, [p]

    def g_e(s):
        c, R, H = s.c, s.R, s.H
        W = H * 0.95
        x = W - c
        p = Path().M(c, H / 2).L(x, H / 2).arc(x - R, H / 2, R, 0, 90).L(c + R, s.yT).arc(c + R, H / 2, R, 90, 270).L(x, s.yB)
        return W, [p]

    def g_g(s):
        W, ps = s.g_a()
        c, R = s.c, s.R
        x = W - c
        r2 = R * 0.9
        ps[1] = Path().M(x, s.H).L(x, -s.desc + c + r2).arc(x - r2, -s.desc + c + r2, r2, 0, -90).L(c, -s.desc + c)
        return W, ps

    def arch(s, x0, x1, top, r):
        # stok links (x0) omhoog, boog afgerond rechtsboven, stok rechts (x1) omlaag
        return Path().M(x0, 0).L(x0, top).L(x1 - r, top).arc(x1 - r, top - r, r, 90, 0).L(x1, 0)

    def g_n(s):
        W = s.H * 0.95
        return W, [s.arch(s.c, W - s.c, s.yT, s.R)]

    def g_h(s):
        W, ps = s.g_n()
        ps.append(Path().M(s.c, s.H - 1).L(s.c, s.H + s.asc))
        return W, ps

    def g_m(s):
        W = s.H * 1.55
        xm = W / 2
        r = s.R * 0.75
        p1 = s.arch(s.c, xm, s.yT, r)
        p2 = Path().M(xm, s.yT).L(W - s.c - r, s.yT).arc(W - s.c - r, s.yT - r, r, 90, 0).L(W - s.c, 0)
        return W, [p1, p2]

    def g_u(s, down=0):
        c, R, H = s.c, s.R, s.H
        W = H * 0.95
        x = W - c
        bowl = Path().M(c, H).L(c, s.yB + R).arc(c + R, s.yB + R, R, 180, 270).L(x, s.yB)
        stem = Path().M(x, H).L(x, 0 - down)
        return W, [bowl, stem]

    def g_y(s):
        W, ps = s.g_u()
        c, R = s.c, s.R
        x = W - c
        r2 = R * 0.9
        ps[1] = Path().M(x, s.H).L(x, -s.desc + c + r2).arc(x - r2, -s.desc + c + r2, r2, 0, -90).L(c, -s.desc + c)
        return W, ps

    def g_r(s):
        W = s.H * 0.62
        r = s.R * 0.8
        p = Path().M(s.c, 0).L(s.c, s.yT).L(W - s.c - r, s.yT).arc(W - s.c - r, s.yT - r, r, 90, 0).L(W - s.c, s.yT - r - s.H * 0.08)
        return W, [p]

    def g_l(s):
        c = s.c
        r = s.R * 0.62
        W = c + r + s.H * 0.18
        p = Path().M(c, s.H + s.asc).L(c, s.yB + r).arc(c + r, s.yB + r, r, 180, 270).L(W, s.yB)
        return W, [p]

    def g_t(s):
        c = s.c
        r = s.R * 0.62
        x = c + s.H * 0.14
        W = x + r + s.H * 0.2
        stem = Path().M(x, s.H + s.asc * 0.5).L(x, s.yB + r).arc(x + r, s.yB + r, r, 180, 270).L(W, s.yB)
        bar = Path().M(0, s.yT).L(W, s.yT)
        return W, [stem, bar]

    def g_s(s):
        c, H = s.c, s.H
        W = H * 0.9
        r = (s.yT - s.yB) / 4
        m = H / 2
        p = (Path().M(W - c, s.yT).L(c + r, s.yT).arc(c + r, s.yT - r, r, 90, 180).arc(c + r, s.yT - r, r, 180, 270)
             .L(W - c - r, m).arc(W - c - r, m - r, r, 90, 0).arc(W - c - r, m - r, r, 0, -90).L(c, s.yB))
        return W, [p]

    def vee(s, W, top):
        c = s.c
        half = math.atan((W / 2 - c) / top)
        tip = c / math.sin(half) if half > 0 else c
        return Path().M(c, top).L(W / 2, tip).L(W - c, top)

    def g_v(s):
        W = s.H * 0.95
        return W, [s.vee(W, s.H)]

    def g_k(s):
        c, H = s.c, s.H
        W = H * 0.95
        stem = Path().M(c, 0).L(c, H + s.asc)
        arm = Path().M(W - c, H).L(c + H * 0.08, H * 0.36)
        leg = Path().M(c + H * 0.42, H * 0.6).L(W - c * 0.6, 0)
        return W, [stem, arm, leg]

    def g_J(s):
        c, R = s.c, s.R
        Hc = s.H + s.asc
        W = s.H * 0.7
        x = W - c
        return W, [Path().M(x, Hc).L(x, s.yB + R).arc(x - R, s.yB + R, R, 0, -90).L(c, s.yB)]

    def g_V(s):
        W = s.H * 1.15
        return W, [s.vee(W, s.H + s.asc)]

    def beta(s, bottom):
        """β: stok links van `bottom` omhoog, bovenaan rond overgaand in de bovenkom; de taille ligt op de x-hoogte,
        de onderkom heeft dezelfde straal als de a en blijft open aan de stok (zoals in het logo)."""
        c = s.c
        waist = s.yT
        Rb = s.R
        Rt = Rb * 0.85
        top = waist + 2 * Rt
        W = c + 2 * Rb + c
        p = (Path().M(c, bottom).L(c, top - Rt).arc(c + Rt, top - Rt, Rt, 180, -90)
             .L(c + Rb, waist).arc(c + Rb, waist - Rb, Rb, 90, -90).L(c + s.w * 1.1, s.yB))
        return W, [p]

    def glyph(s, ch):
        fn = getattr(s, 'g_' + ch, None)
        if fn is None:
            raise KeyError(ch)
        return fn()


def text_paths(font, text, x0, y0, track):
    """Zet tekst op basislijn y0 (y omhoog). Geeft (paden met offset, eindx)."""
    out = []
    x = x0
    for ch in text:
        if ch == ' ':
            x += font.H * 0.42
            continue
        W, ps = font.glyph(ch)
        out.append((x, y0, ps))
        x += W + track
    return out, x - track


def svg(groups, color, pad=10):
    # groups: lijst van (font, items)
    xs, ys, body = [], [], []
    for font, items in groups:
        for (x, y, ps) in items:
            for p in ps:
                body.append(f'<path transform="translate({x:.2f} {-y:.2f})" d="{p}" stroke-width="{font.w:.2f}"/>')
    return body
