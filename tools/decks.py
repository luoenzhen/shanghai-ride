"""How each bridge and expressway looks, from street view: colours of the footbridges looked up one by one, the orange rail of 延安高架, the green sound barriers of 南北高架,
and the corners of junctions, where kerbs are painted yellow. Only facts (colour, kind of railing) are taken from the photographs. Run after footbridges.py:  python3 decks.py"""
import struct, gzip, json, math, collections
from shapely.geometry import LineString, Point
from shapely import STRtree
D = "../site/data/"; RAW = "/home/claude/w/rawmap/raw/osm/"; M = json.load(open(D+"meta.json")); rd = lambda f: (lambda b: gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b)(open(f, "rb").read())
# looked up in Baidu street view on 2 January 2027 (pictures taken 2019 to 2021): centre of the bridge x, z -> colour
# colour: 0 turquoise, 1 royal blue, 2 teal green, 3 pale grey-green, 4 dark grey metal, 5 cream, 6 steel grey, 7 white, 8 red-brown, 9 beige stone
# form (hundreds): 0 open with railings, 1 white arches above, 2 glass corridor, 3 stone corridor with square windows, 4 dark metal corridor, 5 stone corridor with wide windows, 6 truss below, 7 solid parapet
SEEN = {(297, -2141): 0, (52, -2433): 1, (-2047, 523): 2, (-1429, 526): 2, (997, -2604): 4, (-679, -1811): 3, (18, -24): 5, (-3618, 3813): 4,
        (-3118, 841): 3, (4088, -1053): 6, (2372, 671): 4, (2647, -830): 6, (-4317, 1589): 3, (1123, 738): 107, (3737, 1974): 6, (-1011, 2583): 6, (-3197, 3502): 4, (-4603, 3897): 7,
        (1422, 711): 6, (-2341, 3091): 4, (-195, 4126): 107, (-635, 755): 6, (-598, 2278): 6, (6680, 3447): 6, (373, -1889): 4, (2437, -2260): 6, (-5037, 284): 5, (3602, 148): 6, (3674, 190): 6,
        (242, -3431): 204, (6399, 2862): 6, (-4849, 48): 8, (-314, 701): 309, (924, 844): 6, (-2065, -1937): 709, (5958, 1157): 607, (771, 4934): 204, (-1356, 1113): 509, (-449, 692): 509,
        (-332, 564): 404, (5764, 3395): 4, (5705, 3392): 4}
REST = [6, 4, 6, 3, 6, 5]   # those street view does not show: the commonest colours of the ones it does
s = rd(D+"strips.bin"); n, nc = struct.unpack_from("<II", s); o = 8; S = []
for k in range(n):
    c, w, cl, fl, e0, e1 = struct.unpack_from("<HHBBBB", s, o); o += 8; S.append((cl, [(a/100+M["x0"], -(b/100+M["y0"]), h/100) for a, b, h in (struct.unpack_from("<iiH", s, o+10*i) for i in range(c))])); o += 10*c
# a footbridge over the creek starts at the kerb, not in the middle of the road it leads off: its ends are drawn back out of the roadway (nothing is left to do on a second run)
g = rd(D+"graph.bin"); nn, nw, ns = struct.unpack_from("<III", g); P_ = [struct.unpack_from("<iiH", g, 12+i*10) for i in range(nn)]; P_ = [(a/100+M["x0"], -(b/100+M["y0"]), z) for a, b, z in P_]; o = 12+nn*10; R_ = []
for k in range(nw):
    nm, c, f_, ln, w = struct.unpack_from("<HBBBB", g, o); ids = struct.unpack_from("<%dI" % ln, g, o+6); o += 6+4*ln
    if 2 <= c <= 9: R_ += [LineString([P_[a][:2], P_[b][:2]]).buffer(w/16+.35, cap_style=1) for a, b in zip(ids, ids[1:]) if a != b and max(P_[a][2], P_[b][2]) < 30]
TR = STRtree(R_); road = lambda x, z: any(R_[i].contains(Point(x, z)) for i in TR.query(Point(x, z))); moved = 0
def back(p):
    n_ = 0
    while len(p) > 1 and p[0][2] < .6 and n_ < 56 and road(*p[0][:2]):
        d = math.dist(p[0][:2], p[1][:2]); t = .25/d if d > .25 else 1; n_ += 1
        p = [(p[0][0]+(p[1][0]-p[0][0])*t, p[0][1]+(p[1][1]-p[0][1])*t, 0.0)]+p[1:] if t < 1 else [(p[1][0], p[1][1], 0.0 if p[1][2] < .6 else p[1][2])]+p[2:]
    return p, n_ if n_ < 56 else -1
# the pavement of a road bridge is mapped as a path of its own: it lies beside the carriageway, at its height
wd = []; o = 8
for k in range(n): wd.append(struct.unpack_from("<H", s, o+2)[0]/200); o += 8+10*len(S[k][1])
RB = [(LineString([a[:2], b_[:2]]), a, b_, wd[k]) for k, (cl, p) in enumerate(S) if 2 <= cl <= 9 for a, b_ in zip(p, p[1:]) if math.dist(a[:2], b_[:2]) > .2]; TB = STRtree([q[0] for q in RB]); side = {}; wide = {}
def beside(k, x, z):
    best = None
    for i in TB.query(Point(x, z).buffer(14)):
        l, a, b_, hw = RB[i]; d = l.distance(Point(x, z))-hw-wd[k]
        if d < 4.2 and (best is None or d < best[0]): t = l.project(Point(x, z))/l.length; c_ = l.interpolate(t, normalized=True); e_ = l.distance(Point(x, z)) or 1; best = (d, a[2]+(b_[2]-a[2])*t, (c_.x-x)/e_, (c_.y-z)/e_)
    return best
for k, (cl, p) in enumerate(S):
    if cl < 11 or cl == 14 or max(q[2] for q in p) > 4.3: continue
    L_ = LineString([q[:2] for q in p]); m = max(2, round(L_.length/3)); q = [L_.interpolate(i/m, normalized=True) for i in range(m+1)]; hs = [beside(k, v.x, v.y) for v in q]; gap = sorted(h[0] for h in hs if h); gap = gap[len(gap)//2] if gap else 0; pull = gap/2+.05 if gap > .06 else 0; q = [Point(v.x+h[2]*pull, v.y+h[3]*pull) if h else v for v, h in zip(q, hs)]; hs = [h and h[1] for h in hs]; ok = [h for h in hs if h is not None]
    if len(ok) < .7*len(hs) or max(ok) < .6: continue
    f = [h if h is not None else 0 for h in hs]; side[k] = [(v.x, v.y, round(h+.13 if h > .02 else 0, 2)) for v, h in zip(q, f)]; wide[k] = round(200*wd[k]+200*pull)   # wide enough to meet the carriageway
B = bytearray(s[:8]); o = 8
for k, (cl, p) in enumerate(S):
    h = s[o:o+8]; old = s[o+8:o+8+10*len(p)]; o += 8+10*len(p)
    if k in side and max(abs(LineString([a[:2] for a in p]).length-LineString([a[:2] for a in side[k]]).length), abs(max(q[2] for q in p)-max(q[2] for q in side[k])), abs(len(p)-len(side[k]))) > .03:
        S[k] = (cl, side[k]); moved += 1; h = struct.pack("<HH", len(side[k]), wide[k])+h[4:]; old = b"".join(struct.pack("<iiH", round((x-M["x0"])*100), round((-z-M["y0"])*100), round(v*100)) for x, z, v in side[k])
    elif k not in side and cl >= 11 and cl != 14 and min(q[2] for q in p) < .3:
        q, a = back(p); q, b_ = back(q[::-1]); q = q[::-1]
        if a >= 0 and b_ >= 0 and a+b_ and len(q) > 1 and max(v[2] for v in q) > .9: S[k] = (cl, q); moved += 1; h = struct.pack("<H", len(q))+h[2:]; old = b"".join(struct.pack("<iiH", round((x-M["x0"])*100), round((-z-M["y0"])*100), round(v*100)) for x, z, v in q)
    B += h+old
B += s[o:]
if moved: raw_ = open(D+"strips.bin", "rb").read(2); open(D+"strips.bin", "wb").write(gzip.compress(bytes(B), 9, mtime=0) if raw_ == b"\x1f\x8b" else bytes(B))
print("ends drawn back to the kerb, or pavements laid level with their bridge", moved, "pavements", len(side))
foot = [k for k, q in enumerate(S) if q[0] >= 11]; up = {k: k for k in foot}; at = collections.defaultdict(list)
def f(k):
    while up[k] != k: k = up[k]
    return k
for k in foot:
    for p in S[k][1]: at[round(p[0], 1), round(p[1], 1)].append(k)
for l in at.values():
    for a in l[1:]: up[f(a)] = f(l[0])
C = collections.defaultdict(list)
for k in foot: C[f(k)].append(k)
st = [0]*n; seen = 0
for l in C.values():
    p = [q for k in l for q in S[k][1]]; x, z = sum(q[0] for q in p)/len(p), sum(q[1] for q in p)/len(p); hit = [c for _, c in sorted((math.hypot(a-x, b-z), c) for (a, b), c in SEEN.items()) if _ < 45]; seen += bool(hit)
    if max(q[2] for q in p) < 4.3: hit = [5]   # over the creek: stone
    for k in l: st[k] = 1+(hit[0] if hit else REST[int(abs(x*7+z*13)) % len(REST)])
L, V = [], []; raw = json.load(gzip.open(RAW+"highways.json.gz")); raw = raw.get("elements", raw) if isinstance(raw, dict) else raw
for e in raw:
    t = e.get("tags", {}); nm = t.get("name", "")
    if nm in ("延安高架路", "南北高架路", "内环高架路") and e.get("geometry"): L.append(LineString([((g["lon"]-M["lon0"])*M["kx"], -(g["lat"]-M["lat0"])*M["ky"]) for g in e["geometry"]])); V.append(nm)
T = STRtree(L); cnt = collections.Counter()
for k, (cl, p) in enumerate(S):
    if cl: continue
    q = Point(p[len(p)//2][:2]); h = [i for i in T.query(q.buffer(4)) if L[i].distance(q) < 4]
    if h: nm = V[min(h, key=lambda i: L[i].distance(q))]; st[k] = {"延安高架路": 51, "南北高架路": 52, "内环高架路": 50}[nm]; cnt[nm] += 1
sb = rd(D+"signals.bin"); K = []
for i in range(struct.unpack_from("<I", sb)[0]):
    a, b, x, y, h, _, _ = struct.unpack_from("<IIiihBB", sb, 4+20*i); h /= 1e4; x = x/100+M["x0"]+math.cos(h)*5; z = -(y/100+M["y0"])-math.sin(h)*5
    if all(math.hypot(x-q[0], z-q[1]) > 3 for q in K[-12:]): K.append((round(x, 1), round(z, 1)))
json.dump(dict(style=st, corner=K), open(D+"decks.json", "w"), separators=(",", ":")); print("footbridges", len(C), "seen in street view", seen, dict(cnt), "corners", len(K))
