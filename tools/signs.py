"""What the streets tell you: name plates with both streets on every corner, direction boards, lane arrows, speed limits, one-way and no-entry signs.
Everything is worked out junction by junction from the street graph (OpenStreetMap), and every plate's compass letters are checked against the real bearing.
Reads graph.bin, names.json, signals.bin, buildings.bin; writes signs.json and paints arrows, solid lane lines and speed figures into the ground tiles.
Run once, last in the order:  python3 signs.py"""
import struct, gzip, json, math, sys, collections
from shapely.geometry import Polygon, Point, LineString
from shapely import STRtree
D = "../site/data/"; RAW = "/home/claude/w/rawmap/raw/osm/"; M = json.load(open(D+"meta.json")); X0, Y0, TS = M["x0"], M["y0"], M["ts"]; DRY = "dry" in sys.argv
rd = lambda f: (lambda b: gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b)(open(f, "rb").read())
b = rd(D+"graph.bin"); nn, nw, ns = struct.unpack_from("<III", b); o = 12; P = []
for i in range(nn): x, y, h = struct.unpack_from("<iiH", b, o); o += 10; P.append((x/100+X0, y/100+Y0, h/100))
W = []; E = collections.defaultdict(list)
for i in range(nw):
    nm, c, one, n, w = struct.unpack_from("<HBBBB", b, o); o += 6; N = struct.unpack_from("<%dI" % n, b, o); o += 4*n; W.append((nm, c, one, w/8, N))
    if 2 <= c <= 9 or c == 1 or c == 11:
        for u, v in zip(N, N[1:]):
            if max(P[u][2], P[v][2]) < .3 and u != v: E[u].append((v, i, 1)); E[v].append((u, i, 0 if one and c != 11 else 1))
names = json.load(open(D+"names.json")); zh = lambda k: names[k][0]
dist = lambda a, c: math.hypot(a[0]-c[0], a[1]-c[1]); head = lambda a, c: math.atan2(c[1]-a[1], c[0]-a[0]); wrap = lambda a: (a+math.pi) % (2*math.pi)-math.pi
car = lambda j: W[j][1] <= 9
# ---------- street axes: direction of each named street over its whole length, and what its own name says
ax = {}
for nm, c, one, w, N in W:
    if not zh(nm): continue
    e = ax.setdefault(zh(nm), [0., 0.])
    for u, v in zip(N, N[1:]): l = dist(P[u], P[v]); h = head(P[u], P[v]); e[0] += l*math.cos(2*h); e[1] += l*math.sin(2*h)
def axis(z):   # unit vector along the street, and whether plates on it say north-south
    e = ax[z]; h = math.atan2(e[1], e[0])/2; ns_ = abs(math.sin(h)) > abs(math.cos(h)); tail = z.rstrip("路街道")[-1:] if "中山" not in z else ""
    if abs(abs(math.sin(h))-abs(math.cos(h))) < .55: ns_ = True if tail in "南北" and tail else False if tail in "东西" and tail else ns_   # slanting streets: 四川北路 runs north-south, 南京东路 east-west
    u = (math.cos(h), math.sin(h)); return (u if (u[1] > 0 if ns_ else u[0] > 0) else (-u[0], -u[1])), ns_
CARD = dict(E=0., N=math.pi/2, W=math.pi, S=-math.pi/2); tally = collections.Counter()
def letter(z, a):   # which way does bearing a lead along this street?
    u, ns_ = axis(z); d = math.cos(a)*u[0]+math.sin(a)*u[1]; l = ("N" if d > 0 else "S") if ns_ else ("E" if d > 0 else "W")
    if abs(d) < .34 or abs(wrap(CARD[l]-a)) > 1.15: l = min(CARD, key=lambda k: abs(wrap(CARD[k]-a))); tally["bend: local direction used"] += 1
    return l
# ---------- solids
bb = rd(D+"buildings.bin"); n = struct.unpack_from("<I", bb)[0]; q = 4; G = []
for k in range(n):
    x, y, h, mh, s, nv, cu, sd = struct.unpack_from("<iiHHBBBB", bb, q); G.append(Polygon([(x/100+X0+a/50, y/100+Y0+c/50) for a, c in struct.iter_unpack("<hh", bb[q+16:q+16+nv*4])])); q += 16+nv*4+nv+(4-nv % 4) % 4
BT = STRtree(G); SG, SW = [], []
for nm, c, one, w, N in W:
    if c <= 9:
        for u, v in zip(N, N[1:]):
            if u != v and max(P[u][2], P[v][2]) < .3: SG.append(LineString([P[u][:2], P[v][:2]])); SW.append(w/2)
ST = STRtree(SG); near_ = lambda x, y, m: not any(SG[i].distance(Point(x, y)) < SW[i]+m for i in ST.query(Point(x, y).buffer(18)))
free = lambda x, y, m=.5, r=.35: near_(x, y, m) and not any(G[i].distance(Point(x, y)) < r for i in BT.query(Point(x, y).buffer(r+.1)))
# ---------- junctions
JN = [n for n, e in E.items() if len({v for v, _, _ in e}) >= 3]; JS = set(JN); nmset = lambda n: {W[j][0] for _, j, _ in E[n] if zh(W[j][0])}
sb = rd(D+"signals.bin"); SL = [struct.unpack_from("<IIiihBB", sb, 4+20*i) for i in range(struct.unpack_from("<I", sb)[0])]; lit = set()
def near(n, lim):
    seen = {n: 0}; q = [(0, n)]; out = {}
    while q:
        q.sort(reverse=True); d, u = q.pop()
        for v, j, _ in E[u]:
            e = d+dist(P[u], P[v])
            if e < lim and e < seen.get(v, 1e9): seen[v] = e; q.append((e, v)); v in JS and out.__setitem__(v, e)
    out.pop(n, None); return out
up = {n: n for n in JN}
def find(n):
    while up[n] != n: n = up[n]
    return n
for n in JN:
    a = nmset(n)
    for m, d in near(n, 46).items():
        k = len(a & nmset(m)); cap = max(W[j][3] for _, j, _ in E[n])*1.3+8
        if (k >= 2 and d < 46) or (k >= 1 and d < min(26, cap) and (len(a) > 1 or len(nmset(m)) > 1)) or d < 7: up[find(m)] = find(n)
C = collections.defaultdict(list)
for n in JN: C[find(n)].append(n)
def follow(a, c, L):   # walk on along a street from a through c for L metres; returns end point and the first name met
    l = dist(P[a], P[c]); w0 = next(j for v, j, _ in E[a] if v == c); nm = W[w0][0]; seen = {a, c}
    while l < L or (not zh(nm) and l < 90):
        nx = [(abs(wrap(head(P[c], P[v])-head(P[a], P[c]))), v, j) for v, j, _ in E[c] if v not in seen]
        if not nx: break
        t, v, j = min(nx)
        if t > 1.2: break
        if not zh(nm): nm = W[j][0]
        seen.add(v); a, c = c, v; l += dist(P[a], P[c])
        if l > 120: break
    return c, nm
J = {}; stat = collections.Counter(); posts, boards, rounds = [], [], []; AP = []
for root, N in C.items():
    S = set(N); arms = []
    for u in N:
        for v, j, go in E[u]:
            a, c, L, inner = u, v, dist(P[u], P[v]), v in S
            while not inner and L < 46 and c not in JS:
                nx = [e[0] for e in E[c] if e[0] != a]
                if len(nx) != 1: break
                a, c = c, nx[0]; L += dist(P[a], P[c]); inner = c in S
            if inner: continue
            back = next(g for x, i, g in E[v] if x == u and i == j); z, nm = follow(u, v, 24); L0 = dist(P[u], P[z])
            if L0 < 5: continue
            arms.append(dict(u=u, v=v, j=j, go=go, back=back, h=head(P[u], P[z]), nm=nm if zh(nm) else None, w=W[j][3], c=W[j][1]))
    if len({zh(a["nm"]) for a in arms if a["nm"] is not None}) < 1 or len(arms) < 2: continue
    cx, cy = sum(P[n][0] for n in N)/len(N), sum(P[n][1] for n in N)/len(N)
    # arms that leave side by side (the halves of a divided road, slip lanes) are one branch
    arms.sort(key=lambda a: a["h"]); B = []
    for a in arms:
        g = next((g for g in B if abs(wrap(g["h"]-a["h"])) < .5), None)
        if g: g["a"].append(a); t = sum(z["w"] for z in g["a"]); g["h"] = math.atan2(sum(math.sin(z["h"])*z["w"] for z in g["a"]), sum(math.cos(z["h"])*z["w"] for z in g["a"]))
        else: B.append(dict(h=a["h"], a=[a]))
    for g in B:
        ch, sh = math.cos(g["h"]), math.sin(g["h"]); k = collections.Counter()
        for a in g["a"]:
            if a["nm"] is not None: k[a["nm"]] += a["w"]*(1 if a["c"] != 1 else .2)
        g["nm"] = k.most_common(1)[0][0] if k else None; lat = [(-(P[a["u"]][0]-cx)*sh+(P[a["u"]][1]-cy)*ch, a["w"]/2) for a in g["a"]]; g["L"] = max(l+w for l, w in lat); g["R"] = -min(l-w for l, w in lat); g["go"] = any(a["go"] for a in g["a"]); g["w"] = g["L"]+g["R"]; g["c"] = min(a["c"] for a in g["a"])
    B.sort(key=lambda g: g["h"]); J[root] = (N, arms, B, cx, cy)
    # ---------- corners
    if len({g["nm"] for g in B if g["nm"] is not None}) >= 2:
        K = []
        for i, g in enumerate(B):
            q = B[(i+1) % len(B)]; d = (q["h"]-g["h"]) % (2*math.pi)
            if not .6 < d < 2.5 or g["nm"] is None or q["nm"] is None: continue
            for off in (1.1, 1.8, 2.6, 3.6, 5):
                # left of branch g and right of branch q
                a, c = g["L"]+off, -(q["R"]+off); n1, n2 = (-math.sin(g["h"]), math.cos(g["h"])), (-math.sin(q["h"]), math.cos(q["h"])); det = n1[0]*n2[1]-n1[1]*n2[0]
                if abs(det) < .2: break
                x = cx+(a*n2[1]-c*n1[1])/det; y = cy+(n1[0]*c-n2[0]*a)/det
                if math.hypot(x-cx, y-cy) > 60: break
                if free(x, y): K.append((x, y, g, q)); break
            else: stat["corner without room"] += 1
        big = max(g["w"] for g in B)
        if big < 13 and len(K) > 2:   # small crossings: two posts, diagonally opposite
            i, j = max(((i, j) for i in range(len(K)) for j in range(i)), key=lambda t: dist(K[t[0]], K[t[1]])); K = [K[i], K[j]]
        for x, y, g, q in K:
            if any(math.hypot(x-p[0], y-p[1]) < 6 for p in posts[-60:]): continue
            pl = []
            for z in sorted((g, q), key=lambda z: z["c"]):
                if any(zh(z["nm"]) == zh(p[0]) for p in pl): continue
                pl.append((z["nm"], z["h"], letter(zh(z["nm"]), z["h"])))
            posts.append((x, y, pl, 0 if big >= 13 else 1)); stat["posts"] += 1; stat["posts naming both streets"] += len(pl) > 1
    else: stat["junctions inside one street"] += 1
# ---------- approaches: what may one do from here?
root_of = {n: find(n) for n in JN}; stop = {(a, c): (x/100+X0, y/100+Y0, h/1e4) for a, c, x, y, h, _, _ in SL}
def reach(root, a, u):
    N, arms, B, _, _ = J[root]; S = set(N); out = []; seen = {u}; q = [(a, u, 0.)]; key = {(z["u"], z["v"]): z for z in arms}
    while q:
        p, n, l = q.pop(0)
        for v, j, go in E[n]:
            if v == p or not go or not car(j): continue
            z = key.get((n, v))
            if z: out.append(z); continue
            if v not in seen and l < 130: seen.add(v); q.append((n, v, l+dist(P[n], P[v])))
    return out
turn = lambda t: "S" if abs(t) < .62 else "L" if .62 <= t < 2.5 else "R" if -2.5 < t <= -.62 else "U"
def lanes(w, c, one):   # exactly the lanes the cars drive in (src/traffic.js)
    bike = 2.6 if c in (2, 4) else .4; inner = w-bike-.6 if one else w/2-bike-.3; n = max(1, int(inner/3.3+.5)); lw = inner/n; return n, lw, [-(w/2-.3-lw*(l+.5)) if one else max(1.06, lw*(l+.5)+.1) for l in range(n)]
AR = {}; seenA = set()
for root, (N, arms, B, cx, cy) in J.items():
    for a in arms:
        if not a["back"] or not car(a["j"]): continue
        R = reach(root, a["v"], a["u"]); H = wrap(a["h"]+math.pi); way = W[a["j"]]
        mv = collections.defaultdict(list)
        for z in R: mv[turn(wrap(z["h"]-H))].append(z)
        side = {}
        for g in B:
            if g["nm"] is None: continue
            t = turn(wrap(g["h"]-H)); z = [e for e in mv.get(t, []) if e in g["a"]]
            if t != "U" and (t not in side or (bool(z), g["w"]) > (side[t][1], side[t][2])): side[t] = (g["nm"], bool(z), g["w"])
        # the stop line on this approach, if there are lights
        u, v = a["u"], a["v"]; s = None; p, c, L = u, v, 0.
        for _ in range(8):
            if (c, p) in stop: s = stop[c, p]; break
            L += dist(P[p], P[c]); nx = [e for e in E[c] if e[0] != p]
            if len(nx) != 1 or L > 40: break
            p, c = c, nx[0][0]
        mvs = {k for k in mv if k != "U"}; AP.append(dict(u=u, v=v, e=(c, p) if s else (v, u), H=H, s=s, mv=mvs, side=side, nm=a["nm"], w=way[3], c=way[1], one=way[2], cross=max([g["w"] for g in B if abs(math.sin(g["h"]-H)) > .5] or [0]), root=root))
print("junctions", len(J), "approaches", len(AP), dict(stat)); print("plates", sum(len(p[2]) for p in posts), dict(tally))
# ---------- direction boards over the carriageway
def back_along(u, v, d):   # point d metres back from node u on the way towards v, with the heading of arriving traffic
    a, c, L = u, v, dist(P[u], P[v]); seen = {u, v}
    while L < d:
        nx = [(abs(wrap(head(P[c], P[z])-head(P[a], P[c]))), z, j) for z, j, _ in E[c] if z not in seen and car(j)]
        if not nx or min(nx)[0] > .6: return None
        a, c = c, min(nx)[1]; seen.add(c); L += dist(P[a], P[c])
    h = head(P[c], P[a]); t = L-d; j = next(j for z, j, _ in E[a] if z == c); return P[c][0]+math.cos(h)*t, P[c][1]+math.sin(h)*t, h, W[j], j, (c, a)
short = lambda z: z
def nextcross(root, u, v, own):   # the next street worth naming when one leaves this junction through u, v
    a, c, L = u, v, dist(P[u], P[v]); seen = {u, v}; second = None
    while L < 1100:
        q = find(c) if c in JS else None
        if q is not None and q != root and q in J:
            h = head(P[a], P[c]); X = [g for g in J[q][2] if g["nm"] is not None and zh(g["nm"]) != zh(own) and abs(math.sin(g["h"]-h)) > .55]
            big = [g for g in X if g["c"] <= 8 and not zh(g["nm"]).endswith(("弄", "里", "坊"))]
            if big:
                t = max(big, key=lambda g: g["w"])["nm"]; z = zh(t)
                for g in big:   # 茂名南路 on one side and 茂名北路 on the other: written 茂名南(北)路
                    y = zh(g["nm"])
                    if len(y) == len(z) and y != z and y[:-2] == z[:-2] and {y[-2], z[-2]} in ({"南", "北"}, {"东", "西"}): return [t, g["nm"]] if z[-2] in "南东" else [g["nm"], t]
                return t
            if X and second is None: second = max(X, key=lambda g: g["w"])["nm"]
        nx = [(abs(wrap(head(P[c], P[z])-head(P[a], P[c]))), z) for z, j, _ in E[c] if z not in seen and car(j)]
        if not nx or min(nx)[0] > .9: break
        a, c = c, min(nx)[1]; seen.add(c); L += dist(P[a], P[c])
    return second
def leads(A, t):
    G = [(g, z) for g in J[A["root"]][2] for z in g["a"] if turn(wrap(z["h"]-A["H"])) == t and z["nm"] is not None and car(z["j"])]
    if not G: return -1
    g, z = max(G, key=lambda q: (q[1]["go"], q[1]["w"])); r = nextcross(A["root"], z["u"], z["v"], z["nm"]); return -1 if r is None else r
bs = collections.Counter()
for A in AP:
    if A["c"] > 6 or A["w"] < 6.5 or A["nm"] is None: continue
    sd = {k: v for k, v in A["side"].items()}; 
    if "L" not in sd and "R" not in sd: continue
    if all(zh(sd[k][0]) == zh(A["nm"]) for k in sd): continue
    if A["cross"] < 5: continue
    done = False
    for d in (46, 38, 56, 30):
        q = back_along(A["u"], A["v"], d+A["cross"]/2)
        if not q: continue
        x, y, h, way, j, _ = q
        for r in (.95, 1.6, 2.4):
            X, Y = x+math.sin(h)*(way[3]/2+r), y-math.cos(h)*(way[3]/2+r)
            if free(X, Y, .45) and not any(abs(wrap(z[2]-h)) < .8 and math.hypot(z[0]-X, z[1]-Y) < 60 for z in boards): boards.append((X, Y, h, sd, A["nm"], [leads(A, t) for t in "LSR"])); done = True; break
        if done: break
    if done: bs["boards"] += 1; bs["left+right" if "L" in sd and "R" in sd else "one side"] += 1; bs["straight on"] += "S" in sd; bs["no entry shown"] += any(not v[1] for v in sd.values())
print(dict(bs))
if "boards" in sys.argv:   # only the boards, leaving painted tiles alone
    J_ = json.load(open(D+"signs.json")); r2 = lambda v: round(v, 2); J_["board"] = [[r2(x), r2(-y), round(h, 3), nm]+[([sd[k][0], int(sd[k][1])] if k in sd else 0) for k in "LSR"]+[letter(zh(nm), h)]+ld for x, y, h, sd, nm, ld in boards]
    json.dump(J_, open(D+"signs.json", "w"), separators=(",", ":")); print("boards", len(boards), "with a street ahead", sum(b[5][1] != -1 for b in boards), "left", sum(b[5][0] != -1 for b in boards), "right", sum(b[5][2] != -1 for b in boards)); k = min(boards, key=lambda b: math.hypot(b[0]+1429, b[1]+526+60)); print([zh(k[4])]+[(t, zh(k[3][t][0])) for t in k[3]]+[q if q == -1 else [zh(i) for i in q] if isinstance(q, list) else zh(q) for q in k[5]]); sys.exit()
# ---------- speed limits: as tagged; else as tagged elsewhere on the same street; else the usual figure for this class of street in the city
sp = collections.defaultdict(collections.Counter); raw = json.load(gzip.open(RAW+"highways.json.gz")); raw = raw.get("elements", raw) if isinstance(raw, dict) else raw; TG = []; TV = []
for e in raw:
    t = e.get("tags", {}); m = t.get("maxspeed", "")
    if m.isdigit() and e.get("geometry") and t.get("highway") not in ("motorway", "motorway_link") and not t.get("bridge") and not t.get("tunnel"):
        l = LineString([((g["lon"]-M["lon0"])*M["kx"], (g["lat"]-M["lat0"])*M["ky"]) for g in e["geometry"]]); TG.append(l); TV.append((t.get("name", ""), int(m))); sp[t.get("name", "")][int(m)] += l.length
TT = STRtree(TG); src = collections.Counter()
def speed(way, x, y):
    nm, c, one, w, N = way; z = zh(nm)
    for i in TT.query(Point(x, y).buffer(9)):
        if TV[i][0] == z and TG[i].distance(Point(x, y)) < 9: return TV[i][1], "map"
    if z and z in sp and c > 1: return sp[z].most_common(1)[0][0], "same street"
    return ({2: 50, 4: 40, 6: 40 if w >= 9 else 30, 1: 40}.get(c, 30)), "class"
# ---------- paint
quads = []; rot = lambda x, y, h, L: [(x+math.cos(h)*f-math.sin(h)*l, y+math.sin(h)*f+math.cos(h)*l) for f, l in L]; put = lambda x, y, h, L, col=0: quads.append((rot(x, y, h, L), col))
def arrow(x, y, h, m):   # 6 m figures as in GB 5768; x, y is the foot, forward is +, left is +
    w = .10
    if "S" in m: put(x, y, h, [(0, -w), (3.7, -w), (3.7, w), (0, w)]); put(x, y, h, [(3.6, -.36), (6, 0), (6, 0), (3.6, .36)])
    for k, s in (("L", 1), ("R", -1)):
        if k not in m: continue
        f = 1.1 if "S" in m else 2.5+(0 if len(m) == 1 else -.3)
        if "S" not in m: put(x, y, h, [(0, -w), (f+.3, -w), (f+.3, w), (0, w)])
        put(x, y, h, [(f-.35, 0), (f+1.35, s*.52), (f+2.0, s*.52), (f+.55, 0)]); put(x, y, h, [(f+.35, s*.50), (f+1.9, s*1.15), (f+1.9, s*1.15), (f+3.0, s*.50)])
SEG = {"0": "abcdef", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "8": "abcdefg"}
def figure(x, y, h, t):   # yellow figures, 4.5 m long, read by arriving traffic
    Ln, Wd, k, a = 4.5, .78, .15, .42; n = len(t)
    for i, c in enumerate(t):
        l0 = ((n-1)/2-i)*1.12+Wd/2; box = lambda f0, f1, q0, q1: put(x, y, h, [(f0, l0-q1), (f1, l0-q1), (f1, l0-q0), (f0, l0-q0)], 1)
        for s in SEG[c]: {"a": lambda: box(Ln-a, Ln, 0, Wd), "d": lambda: box(0, a, 0, Wd), "g": lambda: box(Ln/2-a/2, Ln/2+a/2, 0, Wd), "f": lambda: box(Ln/2, Ln, 0, k), "b": lambda: box(Ln/2, Ln, Wd-k, Wd), "e": lambda: box(0, Ln/2, 0, k), "c": lambda: box(0, Ln/2, Wd-k, Wd)}[s]()
ps = collections.Counter(); masks = {}
for A in AP:
    way = None; n, lw, off = lanes(A["w"], A["c"], A["one"]); m = A["mv"]
    if not m or A["cross"] < 5 or A["w"] < 5.5: continue
    if not A["s"] and (A["c"] > 6 or A["cross"] < 7): continue
    full = [k for k in "LSR" if k in m]
    if n == 1: la = ["".join(full)]
    elif "S" in m:
        la = ["S"]*n
        if "L" in m: la[0] = "L" if n >= 3 else "SL"
        if "R" in m: la[-1] = "R" if n >= 5 else "S"+"R" if n > 1 else la[-1]
    else: la = (["L"]*((n+1)//2)+["R"]*(n//2)) if m == {"L", "R"} else ["".join(full)]*n
    masks["%d,%d" % A["e"]] = la
    s0 = 0
    if A["s"]: d0 = math.hypot(A["s"][0]-P[A["u"]][0], A["s"][1]-P[A["u"]][1])
    else: d0 = A["cross"]/2+8.4
    for d in (d0+9, d0+42):
        q = back_along(A["u"], A["v"], d); q2 = back_along(A["u"], A["v"], d+4)
        if not q or not q2 or abs(wrap(q[2]-q2[2])) > .25 or q[3][3] < A["w"]-1.5: continue
        x, y, h, way, j, _ = q; n2, lw2, off2 = lanes(way[3], way[1], way[2])
        if n2 != n: continue
        for l in range(n): arrow(x+math.sin(h)*off2[l], y-math.cos(h)*off2[l], h, la[l]); ps["arrows"] += 1; ps[la[l]] += 1
    # the last stretch before the line: no changing lanes, solid lines
    if A["s"] and n > 1:
        f = d0+.6
        while f < d0+30:
            q, r = back_along(A["u"], A["v"], f), back_along(A["u"], A["v"], f+6)
            if not q or not r or r[3][3] < A["w"]-1.5: break
            for l in range(1, n):
                t = (-(A["w"]/2-.3-lw*l) if A["one"] else lw*l); a_, c_ = (r[0]+math.sin(r[2])*t, r[1]-math.cos(r[2])*t), (q[0]+math.sin(q[2])*t, q[1]-math.cos(q[2])*t); g = head(a_, c_); u_ = (-math.sin(g)*.07, math.cos(g)*.07)
                quads.append(([(a_[0]-u_[0], a_[1]-u_[1]), (c_[0]-u_[0], c_[1]-u_[1]), (c_[0]+u_[0], c_[1]+u_[1]), (a_[0]+u_[0], a_[1]+u_[1])], 0))
            f += 6; ps["solid line pieces"] += 1
# ---------- leaving a junction: speed limit on the road and on a post; one-way streets get their arrow, the wrong end its no-entry disc
def ahead(u, v, d):
    a, c, L = u, v, dist(P[u], P[v]); seen = {u, v}
    while L < d:
        nx = [(abs(wrap(head(P[c], P[z])-head(P[a], P[c]))), z, j) for z, j, _ in E[c] if z not in seen and car(j)]
        if not nx or min(nx)[0] > .6: return None
        a, c = c, min(nx)[1]; seen.add(c); L += dist(P[a], P[c])
    h = head(P[a], P[c]); t = d-(L-dist(P[a], P[c])); j = next(j for z, j, _ in E[a] if z == c); return P[a][0]+math.cos(h)*t, P[a][1]+math.sin(h)*t, h, W[j], j
last = collections.defaultdict(list)
def post(x, y, h, w, kind, sd=1, m=.5):
    for r in (.8, 1.3, 2.0):
        X, Y = x+math.sin(h)*(w/2+r)*sd, y-math.cos(h)*(w/2+r)*sd
        if free(X, Y, m) and not any(math.hypot(X-z[0], Y-z[1]) < 3 for z in rounds[-400:]): rounds.append((X, Y, h, kind)); return True
    return False
for root, (N, arms, B, cx, cy) in J.items():
    cr = max(g["w"] for g in B)/2
    for a in arms:
        if not car(a["j"]) or W[a["j"]][1] == 1: continue
        w = a["w"]; nm = a["nm"]; named = nm is not None
        if a["go"] and w >= 5:
            q = ahead(a["u"], a["v"], cr+22)
            if q and named:
                x, y, h, way, j = q; v, s = speed(way, x, y); key = (zh(nm), round(math.cos(h)), round(math.sin(h)))
                if all(math.hypot(x-e[0], y-e[1]) > (170 if e[2] == v else 40) for e in last[key]):
                    last[key].append((x, y, v)); src[s] += 1; post(x, y, h, way[3], v) and ps.update(["speed posts"]); n, lw, off = lanes(way[3], way[1], way[2])
                    for l in range(n if way[1] <= 6 else 0): figure(x+math.cos(h)*5+math.sin(h)*off[l], y+math.sin(h)*5-math.cos(h)*off[l], h, str(v)); ps["speed figures"] += 1
        if W[a["j"]][2] and W[a["j"]][1] >= 4 and len(arms) > 2:
            pair = any(z is not a and z["nm"] == nm and z["back"] != a["back"] and abs(wrap(z["h"]-a["h"])) < .5 for z in arms)   # half of a divided road
            if pair: continue
            q = ahead(a["u"], a["v"], cr+5)
            if not q: continue
            x, y, h, way, j = q
            if a["go"] and not a["back"]: post(x, y, h, way[3], 1) and ps.update(["one-way"])
            elif a["back"] and not a["go"]: post(x, y, h, way[3], 2) and ps.update(["no entry"])
print(dict(ps)); print("speed from", dict(src), "quads", len(quads))
# ---------- check every plate against the map
bad = 0
for x, y, pl, _ in posts:
    for nm, h, l in pl:
        if abs(wrap(CARD[l]-h)) > math.pi/2-.02: bad += 1
odd = {}
for z in ax:
    u, ns_ = axis(z); t = z.rstrip("路街道")[-1:]
    if z.endswith("路") and t and t in "东西南北" and (t in "南北") != ns_: odd[z] = "NS" if ns_ else "EW"
print("plates whose letter points away from the real bearing:", bad, "| streets whose axis differs from their name:", odd)
if DRY: sys.exit()
r2 = lambda v: round(v, 2); J_ = dict(post=[[r2(x), r2(-y), s]+[[nm, round(math.pi/2+h if False else h, 3), l] for nm, h, l in pl] for x, y, pl, s in posts], board=[[r2(x), r2(-y), round(h, 3), nm]+[([sd[k][0], int(sd[k][1])] if k in sd else 0) for k in "LSR"]+[letter(zh(nm), h)]+ld for x, y, h, sd, nm, ld in boards], round=[[r2(x), r2(-y), round(h, 3), k] for x, y, h, k in rounds], lanes=masks)
json.dump(J_, open(D+"signs.json", "w"), separators=(",", ":")); print("signs.json", len(json.dumps(J_))//1024, "KB")
cell = collections.defaultdict(list)
for r, col in quads: cell[int((r[0][0]-X0)//TS), int((r[0][1]-Y0)//TS)].append((r, col))
for (i, j), l in cell.items():
    if not (0 <= i < M["nx"] and 0 <= j < M["ny"]): continue
    f = D+f"t/{i}_{j}.bin"; d = rd(f); nv, ni, sg, mk, pr = struct.unpack_from("<IIIII", d); ox, oy = X0+i*TS, Y0+j*TS; cut = len(d)-pr*8
    add = b"".join(b"".join(struct.pack("<ii", round((x-ox)*100), round((y-oy)*100)) for x, y in r)+struct.pack("<I", col) for r, col in l)
    open(f, "wb").write(gzip.compress(struct.pack("<IIIII", nv, ni, sg, mk+len(l), pr)+d[20:cut]+add+d[cut:], 9))
print("painted tiles", len(cell))
