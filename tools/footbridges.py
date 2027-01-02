"""Footbridges (天桥) as they are built: one level deck, stairs or a ramp down to the pavement at every end, slim piers that keep off the carriageway.
bake_city.py climbs all bridges by the same gentle slope, which left ring bridges at 1.7 m on one side and 5.2 m on the other. Run once, after bake_city.py:  python3 footbridges.py"""
import struct, gzip, json, math, collections, sys
from shapely.geometry import LineString, Point
from shapely import STRtree
D = "../site/data/"; M = json.load(open(D+"meta.json")); X0, Y0 = M["x0"], M["y0"]; LEVEL = 5.1
rd = lambda f: (lambda b: gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b)(open(f, "rb").read())
s = rd(D+"strips.bin"); n, nc = struct.unpack_from("<II", s); o = 8; S = []
for k in range(n):
    c, w, cl, fl, e0, e1 = struct.unpack_from("<HHBBBB", s, o); o += 8; p = [[a/100, b/100, h/100] for a, b, h in (struct.unpack_from("<iiH", s, o+10*i) for i in range(c))]; o += 10*c; S.append([w, cl, fl, e0, e1, p])
cols = s[o:]; key = lambda p: (round(p[0], 1), round(p[1], 1)); foot = [k for k, q in enumerate(S) if q[1] in (11, 12, 13, 14)]; at = collections.defaultdict(list)
for k, q in enumerate(S):
    for p in q[5]: at[key(p)].append(k)
up = {k: k for k in foot}
def find(k):
    while up[k] != k: k = up[k]
    return k
for l in at.values():
    f = [k for k in l if k in up]
    for a in f[1:]: up[find(a)] = find(f[0])
C = collections.defaultdict(list)
for k in foot: C[find(k)].append(k)
g = rd(D+"graph.bin"); nn, nw, ns = struct.unpack_from("<III", g); P = [struct.unpack_from("<iiH", g, 12+10*i) for i in range(nn)]; road, half = [], []; q = 12+10*nn
for k in range(nw):
    nm, c, f, ln, w = struct.unpack_from("<HBBBB", g, q); ids = struct.unpack_from("<%dI" % ln, g, q+6); q += 6+4*ln
    if c <= 9:
        for a, b in zip(ids, ids[1:]):
            if a != b and P[a][2] < 30 and P[b][2] < 30 and P[a][:2] != P[b][:2]: road.append(LineString([(P[a][0]/100, P[a][1]/100), (P[b][0]/100, P[b][1]/100)])); half.append(w/16)
RT = STRtree(road); onroad = lambda x, y, m: any(road[i].distance(Point(x, y)) < half[i]+m for i in RT.query(Point(x, y).buffer(20)))
def median(x, y):   # between the two halves of a divided road: real footbridges step over it from pavement to pavement
    P_ = Point(x, y); v = []
    for i in RT.query(P_.buffer(22)):
        q = road[i].interpolate(road[i].project(P_)); d = q.distance(P_)
        if half[i] > 2.4 and .01 < d < half[i]+7: v.append(((q.x-x)/d, (q.y-y)/d))
    return any(a[0]*b[0]+a[1]*b[1] < -.75 for a in v for b in v)
length = lambda p: sum(math.dist(a[:2], b[:2]) for a, b in zip(p, p[1:])); new = {}; stat = collections.Counter(); add = b""; na = 0
def dense(p, d):
    out = []
    for a, b in zip(p, p[1:]):
        m = max(1, int(math.dist(a[:2], b[:2])//d))
        for i in range(m): out.append([a[0]+(b[0]-a[0])*i/m, a[1]+(b[1]-a[1])*i/m, 0])
    return out+[[*p[-1][:2], 0]]
for comp in C.values():
    top = max(h for k in comp for _, _, h in S[k][5]); touch = any(x not in comp for k in comp for p in S[k][5] for x in at[key(p)])
    if top < 2.2 or top > 8 or touch: stat["left alone"] += 1; continue
    lines = [LineString([p[:2] for p in S[k][5]]) for k in comp if len(S[k][5]) > 1]; over = any(road[i].intersects(l) for l in lines for i in RT.query(l))
    if not over and not any(S[k][1] == 14 for k in comp): stat["over water or gardens: left alone"] += 1; continue
    stat["bridges made level"] += 1; ends = collections.Counter(key(p) for k in comp for p in (S[k][5][0], S[k][5][-1])); closed = {k for k in comp if key(S[k][5][0]) == key(S[k][5][-1])}
    free = lambda k, p: k not in closed and len([x for x in at[key(p)] if x != k]) == 0 and p[2] < 1.2
    for k in comp:
        q = S[k]; p0 = [list(e) for e in q[5]]; L = length(p0); a, b = free(k, p0[0]), free(k, p0[-1])
        if q[1] == 14 and not (a or b): a = p0[0][2] < p0[-1][2] and ends[key(p0[0])] == 1 and p0[0][2] < 2.5; b = not a and ends[key(p0[-1])] == 1 and p0[-1][2] < 2.5
        if q[1] != 14 and L < 9: a = b = False   # a landing, not a way down
        if q[1] == 14 and (a or b) and L < 9:   # drawn shorter than the flight really is: lengthen it at the foot where the pavement allows
            i, j = (0, 1) if a else (-1, -2); ux, uy = p0[i][0]-p0[j][0], p0[i][1]-p0[j][1]; m = math.hypot(ux, uy) or 1; e = 9.5-L
            while e > .5 and onroad(p0[i][0]+ux/m*e, p0[i][1]+uy/m*e, .4): e -= .5
            p0[i][0] += ux/m*max(0, e); p0[i][1] += uy/m*max(0, e); L = length(p0)
        p = dense(p0, .7 if q[1] == 14 or L < 40 and (a or b) else 3 if (a or b) else 14); t = [0.]
        for u, v in zip(p, p[1:]): t.append(t[-1]+math.dist(u[:2], v[:2]))
        L = t[-1]; land = 1.5 if q[1] == 14 else 0; n_ = (1 if a else 0)+(1 if b else 0); run = max(1., (L-land*(2-n_)) / max(1, n_)) if q[1] == 14 or L < 30 else min(L/max(1, n_)*.48, max(LEVEL/.12, L*.25)); stat["stairs" if q[1] == 14 else "deck"] += 1
        for i, e in enumerate(p):
            h = LEVEL
            if a: h = min(h, LEVEL*t[i]/run)
            if b: h = min(h, LEVEL*(L-t[i])/run)
            e[2] = h
        if not (a or b) or q[1] != 14: q[0] = max(q[0], 300)
        q[5] = p; 
        for i, e in enumerate(p): new[key(e)] = max(new.get(key(e), 0), e[2])
        # piers under the level part, off the carriageway
        d = 5.
        while d < L-3:
            i = next(j for j in range(1, len(t)) if t[j] >= d); f = (d-t[i-1])/max(.01, t[i]-t[i-1]); u, v = p[i-1], p[i]; x, y, h = (u[j]+(v[j]-u[j])*f for j in range(3))
            if h > 3.4 and not onroad(x, y, 1.3) and not median(x, y): add += struct.pack("<iiHhBBH", round(x*100), round(y*100), round(h*100), round(math.atan2(v[1]-u[1], v[0]-u[0])*10000), min(255, q[0]*8//100), 2, 0); na += 1; d += 13
            else: d += 1.5
print(dict(stat), "piers", na); steep = [max((abs(a[2]-b[2])/max(.05, math.dist(a[:2], b[:2])) for a, b in zip(q[5], q[5][1:])), default=0) for q in S if q[1] > 10]; print("steepest", sorted(round(v, 2) for v in steep)[-8:])
open(D+"strips.bin", "wb").write(gzip.compress(struct.pack("<II", len(S), nc+na)+b"".join(struct.pack("<HHBBBB", len(p), w, cl, fl, e0, e1)+b"".join(struct.pack("<iiH", round(x*100), round(y*100), round(h*100)) for x, y, h in p) for w, cl, fl, e0, e1, p in S)+cols+add, 9))
g = bytearray(g); m = 0
for i, (x, y, h) in enumerate(P):
    v = new.get((round(x/100, 1), round(y/100, 1)))
    if v is not None and h > 0 or v is not None and v > .5: struct.pack_into("<H", g, 12+10*i+8, round(v*100)); m += 1
open(D+"graph.bin", "wb").write(gzip.compress(bytes(g), 9)); print("graph heights", m)
