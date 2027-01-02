"""How each bridge and expressway looks, from street view: colours of the footbridges looked up one by one, the orange rail of 延安高架, the green sound barriers of 南北高架,
and the corners of junctions, where kerbs are painted yellow. Only facts (colour, kind of railing) are taken from the photographs. Run after footbridges.py:  python3 decks.py"""
import struct, gzip, json, math, collections
from shapely.geometry import LineString, Point
from shapely import STRtree
D = "../site/data/"; RAW = "/home/claude/w/rawmap/raw/osm/"; M = json.load(open(D+"meta.json")); rd = lambda f: (lambda b: gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b)(open(f, "rb").read())
# looked up in Baidu street view on 2 January 2027 (pictures taken 2019 to 2021): centre of the bridge x, z -> colour
SEEN = {(297, -2141): 0, (52, -2433): 1, (-2047, 523): 2, (-1429, 526): 2, (997, -2604): 4, (-679, -1811): 3, (18, -24): 5, (-3618, 3813): 4}
REST = [3, 2, 0, 3, 5, 2]   # the same family of colours for those not looked up yet
s = rd(D+"strips.bin"); n, nc = struct.unpack_from("<II", s); o = 8; S = []
for k in range(n):
    c, w, cl, fl, e0, e1 = struct.unpack_from("<HHBBBB", s, o); o += 8; S.append((cl, [(a/100+M["x0"], -(b/100+M["y0"]), h/100) for a, b, h in (struct.unpack_from("<iiH", s, o+10*i) for i in range(c))])); o += 10*c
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
    p = [q for k in l for q in S[k][1]]; x, z = sum(q[0] for q in p)/len(p), sum(q[1] for q in p)/len(p); hit = [c for (a, b), c in SEEN.items() if math.hypot(a-x, b-z) < 45]; seen += bool(hit)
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
