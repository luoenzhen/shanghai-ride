"""Make carriageways fit beside each other, as they do in the city. OpenStreetMap gives centre lines and, for half the main roads, lane counts; the rest was class defaults,
and the two halves of a divided road often came out lying on top of each other. Called by bake_city.py right after the ways are read."""
import math, collections
from shapely.geometry import LineString, Point
from shapely.strtree import STRtree
def fit(ways, pos, num):
    # open ramps that lead down into the river tunnels are not streets one can ride
    gone = [w for w in ways if ("隧道" in w.name or "地道" in w.name) and w.c <= 7]; ids = {id(w) for w in gone}; ways[:] = [w for w in ways if id(w) not in ids]; print("tunnel ramps taken off the street", len(gone))
    # a street keeps its lane count between two places where it was counted
    L = collections.defaultdict(list); ln = lambda w: sum(math.dist(a, b) for a, b in zip(w.p, w.p[1:]))
    for w in ways:
        l = num(w.t.get("lanes"))
        if l and w.c <= 8 and w.name: L[w.name, w.c, w.one].append((l, ln(w)))
    wide = lambda w, l: l*3.3+((5 if not w.one and not w.br else 2.8 if not w.br else 1) if w.c in (2, 4) else 1); filled = 0
    for w in ways:
        if w.c > 8 or w.area or num(w.t.get("lanes")) or (w.name, w.c, w.one) not in L: continue
        q = sorted(L[w.name, w.c, w.one]); t = sum(b for _, b in q)/2
        for l, b in q:
            t -= b
            if t <= 0: break
        w.w = wide(w, l); filled += 1
    print("lane counts filled from the same street", filled)
    R = [w for w in ways if w.c <= 7 and not w.area]; w0 = {id(w): w.w for w in R}; low = {id(w): min(w.w, (6.8 if (num(w.t.get("lanes")) or 2) > 1 else 4.2) if w.one else 7.0) for w in R}; home = dict(pos)
    def pairs():
        S, I = [], []
        for w in R:
            for k, (a, b) in enumerate(zip(w.n, w.n[1:])):
                if pos[a] != pos[b]: S.append(LineString([pos[a], pos[b]])); I.append((w, k))
        T = STRtree(S); ang = [math.atan2(s.coords[1][1]-s.coords[0][1], s.coords[1][0]-s.coords[0][0]) for s in S]; J = {id(w): {n for n in w.n} for w in R}
        for s, (w, k), a in zip(S, I, ang):
            m = max(1, round(s.length/10))
            for i in range(m):
                t = (i+.5)/m; p = s.interpolate(t, normalized=True); best = None
                for j in T.query(p.buffer(w.w/2+12)):
                    o, q = I[j]
                    if o is w or o.br != w.br or o.layer != w.layer or abs(math.sin(ang[j]-a)) > .25: continue
                    f = S[j].project(p)
                    if f <= .01 or f >= S[j].length-.01: continue
                    d = S[j].distance(p)
                    if (w.w+o.w)/2-d < .25 or any(math.dist(pos[n], (p.x, p.y)) < (w.w+o.w)*1.3+8 for n in J[id(w)] & J[id(o)]): continue
                    if best is None or d < best[0]: best = (d, o, q, f/S[j].length, S[j].interpolate(f))
                yield w, k, t, p, best
    tot = lambda: sum(1 for *_, b in pairs() if b)*10
    print("overlapping carriageway, m:", tot(), end="")
    for _ in range(3):   # narrower lanes first
        C = collections.defaultdict(list)
        for w, k, t, p, b in pairs(): C[id(w)].append(max(.3, (b[0]-.3)/((w.w+b[1].w)/2)) if b else 1.)
        for w in R:
            c = sorted(C.get(id(w), [])); r = c[int(len(c)*.25)] if c else 1.
            if r < 1: w.w = max(low[id(w)], w.w*r)
    print(" ->", tot(), end="")
    for it in range(14):   # then move the centre lines apart, the ends where they join stay
        D = collections.defaultdict(lambda: [0., 0., 0.])
        for w, k, t, p, b in pairs():
            if not b: continue
            d, o, q, f, c = b; v = (p.x-c.x, p.y-c.y); l = math.hypot(*v)
            if l < .05: h = math.atan2(pos[w.n[k+1]][1]-pos[w.n[k]][1], pos[w.n[k+1]][0]-pos[w.n[k]][0]); v = (math.sin(h), -math.cos(h)); l = 1.   # right of travel
            g = ((w.w+o.w)/2+.3-d)*.5
            for n, e in ((w.n[k], 1-t), (w.n[k+1], t)): D[n][0] += v[0]/l*g*e; D[n][1] += v[1]/l*g*e; D[n][2] += e
        if not D: break
        for n, (x, y, s) in D.items():
            X, Y = pos[n][0]+x/max(s, 1.)*.7, pos[n][1]+y/max(s, 1.)*.7; hx, hy = home[n]; l = math.dist((X, Y), (hx, hy)); k = min(1., 6/l) if l else 1; pos[n] = (hx+(X-hx)*k, hy+(Y-hy)*k)
    mv = [math.dist(pos[n], home[n]) for n in pos]; print(" ->", tot(), "| nodes moved", sum(m > .3 for m in mv), "mean %.1f max %.1f m" % (sum(m for m in mv if m > .3)/max(1, sum(m > .3 for m in mv)), max(mv)), "| ways narrowed", sum(w.w < w0[id(w)]-.3 for w in R))
    for w in ways: w.p = [pos[n] for n in w.n]
