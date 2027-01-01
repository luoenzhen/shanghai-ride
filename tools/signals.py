"""One table of signalled junctions for everybody: lamps, cars, bicycles and the auto-ride all read it.
Reads graph.bin (streets, OpenStreetMap signal nodes), buildings.bin; writes signals.bin (one record per approach: the street edge, stop line, heading, place in the cycle),
replaces the signal poles in the ground tiles with one per approach, on the far side facing the traffic it is for, and paints a stop line where one is missing.
Run after bake_city.py and heritage.py:  python3 signals.py"""
import struct, gzip, json, math, glob, sys, collections
from shapely.geometry import Polygon, Point
from shapely import STRtree
D = "../site/data/"; M = json.load(open(D+"meta.json")); X0, Y0, TS = M["x0"], M["y0"], M["ts"]
CYCLE, UNIT = 54, .25
rd = lambda f: (lambda b: gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b)(open(f, "rb").read())
b = rd(D+"graph.bin"); nn, nw, ns = struct.unpack_from("<III", b); o = 12; P = []
for i in range(nn): x, y, h = struct.unpack_from("<iiH", b, o); o += 10; P.append((x/100+X0, y/100+Y0, h/100))
W = []; E = collections.defaultdict(list)
for i in range(nw):
    nm, c, one, n, w = struct.unpack_from("<HBBBB", b, o); o += 6; N = struct.unpack_from("<%dI" % n, b, o); o += 4*n; W.append((nm, c, one, w/8, N))
    if c <= 8:
        for u, v in zip(N, N[1:]):
            if max(P[u][2], P[v][2]) < .3 and u != v: E[u].append((v, i, 1)); E[v].append((u, i, 0 if one else 1))   # neighbour, way, may one drive there
SIG = [(x/100+X0, y/100+Y0) for x, y in struct.iter_unpack("<ii", b[o:o+8*ns])]
dist = lambda a, c: math.hypot(a[0]-c[0], a[1]-c[1]); head = lambda a, c: math.atan2(c[1]-a[1], c[0]-a[0]); wrap = lambda a: (a+math.pi) % (2*math.pi)-math.pi
names = json.load(open(D+"names.json"))
JN = [n for n, e in E.items() if len({v for v, _, _ in e}) >= 3]; JS = set(JN); T = STRtree([Point(P[n][:2]) for n in JN])
ids = {P_[:2]: i for i, P_ in enumerate(P)}
def near(n, lim):   # junction nodes within lim metres along the street
    seen = {n: 0}; q = [(0, n)]; out = {}
    while q:
        q.sort(reverse=True); d, u = q.pop()
        for v, _, _ in E[u]:
            e = d+dist(P[u], P[v])
            if e < lim and e < seen.get(v, 1e9): seen[v] = e; q.append((e, v)); v in JS and out.__setitem__(v, e)
    out.pop(n, None); return out
# which junctions have lights: the map marks either the junction itself or the stop lines round it
lit = set()
for s in SIG:
    c = [(Point(s).distance(Point(P[JN[i]][:2])), JN[i]) for i in T.query(Point(s).buffer(42))]; c = [(d, n) for d, n in c if d < 42 and len({W[w][0] for _, w, _ in E[n]}) >= 2]
    if c: lit.add(min(c)[1])
up = {n: n for n in JN}
def find(n):
    while up[n] != n: n = up[n]
    return n
nm_ = lambda n: {W[w][0] for _, w, _ in E[n] if names[W[w][0]][0]}
for n in list(lit):
    for m, d in near(n, 46).items():
        if (m in lit and len(nm_(m) & nm_(n)) >= 1 and d < 46) and (d < 24 or len(nm_(m) & nm_(n)) >= 2) or (d < 40 and len(nm_(m) & nm_(n)) >= 2): lit.add(m); up[find(m)] = find(n)
C = collections.defaultdict(list)
for n in lit: C[find(n)].append(n)
# solids
bb = rd(D+"buildings.bin"); n = struct.unpack_from("<I", bb)[0]; q = 4; G = []
for k in range(n):
    x, y, h, mh, s, nv, cu, sd = struct.unpack_from("<iiHHBBBB", bb, q); G.append(Polygon([(x/100+X0+a/50, y/100+Y0+c/50) for a, c in struct.iter_unpack("<hh", bb[q+16:q+16+nv*4])])); q += 16+nv*4+nv+(4-nv % 4) % 4
BT = STRtree(G)
from shapely.geometry import LineString
SG, SW = [], []
for nm, c, one, w, N in W:
    if c <= 9:
        for u, v in zip(N, N[1:]):
            if u != v and max(P[u][2], P[v][2]) < .3: SG.append(LineString([P[u][:2], P[v][:2]])); SW.append(w/2)
ST = STRtree(SG)
free = lambda x, y: not any(SG[i].distance(Point(x, y)) < SW[i]+.45 for i in ST.query(Point(x, y).buffer(16))) and not any(G[i].distance(Point(x, y)) < .35 for i in BT.query(Point(x, y).buffer(.5)))
out, poles, lines, stat = [], [], [], collections.Counter()
for root, N in C.items():
    S = set(N); arms = []
    for u in N:
        for v, w, go in E[u]:
            a, c, L, inner = u, v, dist(P[u], P[v]), v in S   # a lane that only leads to another corner of the same junction is not an approach
            while not inner and L < 46 and c not in JS:
                nx = [e[0] for e in E[c] if e[0] != a]
                if len(nx) != 1: break
                a, c = c, nx[0]; L += dist(P[a], P[c]); inner = c in S
            if inner: continue
            back = next(g for x, j, g in E[v] if x == u and j == w); arms.append((u, v, w, go, back, head(P[u], P[v])))   # go: one can leave this way, back: one can arrive
    App = []
    for u, v, w, go, back, an in arms:
        if not back: continue
        cross = max([W[j][3] for n2 in N for x, j, _ in E[n2] if dist(P[n2], P[u]) < 3 and abs(math.sin(head(P[n2], P[x])-an)) > .5] or [0])
        if cross < 4: stat["no cross street"] += 1; continue
        need = cross/2+8.4; a, c, L = u, v, dist(P[u], P[v]); seen = {u}
        while L < need:
            nx = [e for e in E[c] if e[0] != a and e[0] not in seen and abs(wrap(head(P[c], P[e[0]])-head(P[a], P[c]))) < .8]
            if c in JS or not nx: break
            seen.add(c); a, c = c, nx[0][0]; L += dist(P[a], P[c])
        l = dist(P[a], P[c]); t = max(.3, min(l-.5, need-(L-l)))   # metres from a towards c, a being the junction side
        h = head(P[c], P[a]); x, y = P[a][0]-math.cos(h)*t, P[a][1]-math.sin(h)*t; way = next(W[j] for x_, j, _ in E[a] if x_ == c); App.append(dict(u=u, a=c, b=a, x=x, y=y, h=h, w=way[3], one=way[2], cross=cross, t=t+L-l, need=need, c=way[1]))
    if len(App) < 2: stat["too few approaches"] += 1; continue
    main = max(App, key=lambda e: (e["w"], -e["c"]))["h"]; hs = math.sin(P[root][0]*12.9898+P[root][1]*78.233)*43758.5453; base = (hs-math.floor(hs))*CYCLE
    ax = {id(e): abs(math.cos(e["h"]-main)) > .707 for e in App}
    if len(set(ax.values())) < 2: stat["one direction only"] += 1
    stat["junctions"] += 1
    for e in App:
        off = (base+(0 if ax[id(e)] else CYCLE/2)) % CYCLE; e["off"] = int(off/UNIT); out.append(e); H = e["h"]; ch, sh = math.cos(H), math.sin(H); stat["approaches"] += 1
        if e["t"] >= e["need"]-1 or e["t"] > e["cross"]/2+3: lines.append(e)
        # the far side, on the right of the traffic it is for; straight ahead at a T; else beside the stop line
        cand = []
        fwd = sorted([(abs(wrap(z[5]-H))+abs((P[z[0]][0]-e["x"])*sh-(P[z[0]][1]-e["y"])*ch)*.02, z) for z in arms if z[3] and abs(wrap(z[5]-H)) < .6], key=lambda q: q[0])
        for _, z in fwd[:2]:
            wz = W[z[2]][3]; cr = max([W[j][3] for x_, j, _ in E[z[0]] if abs(math.sin(head(P[z[0]], P[x_])-z[5])) > .5] or [8]); cz, sz = math.cos(z[5]), math.sin(z[5])
            for d in (cr/2+6.6, cr/2+8.5, cr/2+4, cr/2+11, cr/2+2.2):
                for r in (wz/2+1, wz/2+1.8, wz/2+.7): cand.append((P[z[0]][0]+cz*d+sz*r, P[z[0]][1]+sz*d-cz*r))
        if not fwd:
            far = max(N, key=lambda n_: (P[n_][0]-e["x"])*ch+(P[n_][1]-e["y"])*sh); d0 = (P[far][0]-e["x"])*ch+(P[far][1]-e["y"])*sh
            for d in (d0+e["cross"]/2+1, d0+e["cross"]/2+1.8, d0+e["cross"]/2+.7):
                for r in (e["w"]/4+2, e["w"]/2+1, e["w"]/4, 0, e["w"]/2+3): cand.append((e["x"]+ch*d+sh*r, e["y"]+sh*d-ch*r))
        for d in (-.5, -2, 1, -4, -6):
            for r in (e["w"]/2+1, e["w"]/2+1.8, e["w"]/2+.7): cand.append((e["x"]+ch*d+sh*r, e["y"]+sh*d-ch*r))
        sp = next((p for p in cand if free(*p) and not any(dist(p, q_) < .8 for q_ in poles[-16:])), None)
        if sp: poles.append((*sp, H, e["off"])); stat["far" if cand.index(sp) < len(cand)-15 else "near"] += 1
        else: stat["no room for a pole"] += 1
print(dict(stat), "osm signals", ns)
if "dry" in sys.argv: sys.exit()
open(D+"signals.bin", "wb").write(gzip.compress(struct.pack("<I", len(out))+b"".join(struct.pack("<IIiihBB", e["a"], e["b"], round((e["x"]-X0)*100), round((e["y"]-Y0)*100), round(wrap(e["h"])*10000), e["off"], min(255, round(e["w"]*8))) for e in out), 9))
# ground tiles: same layout as in bake_city.py
cellP, cellL = collections.defaultdict(list), collections.defaultdict(list)
for p in poles: cellP[int((p[0]-X0)//TS), int((p[1]-Y0)//TS)].append(p)
def rect(x, y, an, l, w):
    c, s, u, v = math.cos(an)*l/2, math.sin(an)*l/2, -math.sin(an)*w/2, math.cos(an)*w/2; return [(x-c-u, y-s-v), (x+c-u, y+s-v), (x+c+u, y+s+v), (x-c+u, y-s+v)]
for e in lines:
    r = rect(e["x"], e["y"], e["h"], .35, e["w"]-1) if e["one"] else rect(e["x"]+math.sin(e["h"])*e["w"]/4, e["y"]-math.cos(e["h"])*e["w"]/4, e["h"], .35, e["w"]/2-.6); cellL[int((r[0][0]-X0)//TS), int((r[0][1]-Y0)//TS)].append(r)
old = new = pn = 0
for f in glob.glob(D+"t/*.bin"):
    i, j = map(int, f.split("/")[-1][:-4].split("_")); d = rd(f); nv, ni, sg, mk, pr = struct.unpack_from("<IIIII", d); ox, oy = X0+i*TS, Y0+j*TS; S_ = 65535
    hd = len(d)-pr*8-mk*36; A = [d[hd+k*36:hd+k*36+36] for k in range(mk)]; R = [d[len(d)-pr*8+k*8:len(d)-pr*8+k*8+8] for k in range(pr)]
    mid = [tuple(sum(struct.unpack_from("<8i", a)[q::2])/400 for q in (0, 1)) for a in A]; wid = [sorted(math.dist(*[struct.unpack_from("<ii", a, 8*k) for k in e]) for e in ((0, 1), (1, 2)))[0] for a in A]
    for r in cellL[i, j]:
        m = (sum(p[0] for p in r)/4-ox, sum(p[1] for p in r)/4-oy)
        if not any(abs(w-35) < 3 and math.dist(m, c) < 2.5 for w, c in zip(wid, mid)): A.append(b"".join(struct.pack("<ii", round((x-ox)*100), round((y-oy)*100)) for x, y in r)+struct.pack("<I", 0)); new += 1
    k0 = len(R); R = [r for r in R if r[4] != 3]; old += k0-len(R); q16 = lambda v, o_: max(0, min(65535, round((v-o_)/TS*65535)))
    R += [struct.pack("<HHBBBB", q16(x, ox), q16(y, oy), 3, int(h % (2*math.pi)/(2*math.pi)*255), 150, off) for x, y, h, off in cellP[i, j]]; pn += len(cellP[i, j])
    open(f, "wb").write(gzip.compress(struct.pack("<IIIII", nv, ni, sg, len(A), len(R))+d[20:hd]+b"".join(A)+b"".join(R), 9))
print("poles", old, "->", pn, "| stop lines added", new, "| approaches", len(out))
