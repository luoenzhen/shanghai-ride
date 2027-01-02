"""The waterfront of the Bund: everything between the kerb of Zhongshan Road and the river wall, laid out along the real river line.
Writes site/data/bund.json (paving, flower wall, planted beds, lamps, benches, places to stand at the rail, pontoons, the boats' fairway),
adds trees to the ground tiles and a broad walk to graph.bin. Run once, after signals.py."""
import json, gzip, struct, math, pickle, glob, collections, random
import numpy as np
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union, nearest_points, substring
from shapely import STRtree
D = "../site/data/"; M = json.load(open(D+"meta.json")); X0, Y0, TS = M["x0"], M["y0"], M["ts"]; random.seed(7)
ll = lambda lo, la: ((lo-M["lon0"])*M["kx"], (la-M["lat0"])*M["ky"])
_, water = pickle.load(open("/home/claude/w/bake/res.pkl", "rb")); win = box(1000, 150, 1700, 1650)
W_ = unary_union([p for p in water.geoms if p.intersects(win)]).intersection(box(900, 0, 1800, 1700)); W_ = max(W_.geoms, key=lambda g: g.area) if W_.geom_type != "Polygon" else W_
b = gzip.decompress(open(D+"graph.bin", "rb").read()); nn, nw, ns = struct.unpack_from("<III", b); o = 12; N = []
for i in range(nn): x, y, h = struct.unpack_from("<iiH", b, o); o += 10; N.append((x/100+X0, y/100+Y0, h/100))
ways = []
for i in range(nw): nm, c, one, k, w = struct.unpack_from("<HBBBB", b, o); o += 6; ways.append([nm, c, one, w, list(struct.unpack_from("<%dI" % k, b, o))]); o += 4*k
sig = b[o:]; names = json.load(open(D+"names.json")); line = lambda w: LineString([N[j][:2] for j in w[4]])
road = unary_union([line(w).buffer(w[3]/16) for w in ways if w[1] <= 9 and len(w[4]) > 1 and max(N[j][2] for j in w[4]) < .3 and line(w).intersects(win)])
bb = gzip.decompress(open(D+"buildings.bin", "rb").read()); q = 4; B = []
for k in range(struct.unpack_from("<I", bb)[0]):
    x, y, h, mh, s, nv, cu, sd = struct.unpack_from("<iiHHBBBB", bb, q); p = [(x/100+X0+a/50, y/100+Y0+c/50) for a, c in struct.iter_unpack("<hh", bb[q+16:q+16+nv*4])]; q += 16+nv*4+nv+(4-nv % 4) % 4
    if win.contains(Point(p[0])): B.append(Polygon(p).buffer(0))
B = unary_union(B); ring = LineString(W_.exterior.coords); a, c = ring.project(Point(1243, 1470)), ring.project(Point(1412, 486)); parts = [substring(ring, min(a, c), max(a, c))]
E = parts[0]
if E.length > 1400: E = LineString(list(substring(ring, max(a, c), ring.length).coords)+list(substring(ring, 0, min(a, c)).coords)[1:])
if E.coords[0][1] < E.coords[-1][1]: E = LineString(E.coords[::-1])
E = E.simplify(.8); L = E.length; print("river line", round(L), E.coords[0], E.coords[-1])
# frame: s metres from the north, t metres in from the water; directions smoothed so that rows run in clean curves
def raw(s): return E.interpolate(max(0, min(L, s)))
S = np.arange(0, L, 1.); C = np.array([[raw(s).x, raw(s).y] for s in S]); k_ = np.ones(25)/25; pad = lambda v: np.convolve(np.pad(v, 12, mode="edge"), k_, mode="valid"); Cs = np.stack([pad(C[:, 0]), pad(C[:, 1])], 1)
Tn = np.gradient(Cs, axis=0); Tn /= np.linalg.norm(Tn, axis=1)[:, None]; In = np.stack([Tn[:, 1], -Tn[:, 0]], 1)   # travelling south the city lies on the right
def at(s, t):
    i = int(max(0, min(len(S)-1, round(s)))); return (C[i, 0]+In[i, 0]*t, C[i, 1]+In[i, 1]*t)
ang = lambda s: math.atan2(-In[int(max(0, min(len(S)-1, round(s))))][1], -In[int(max(0, min(len(S)-1, round(s))))][0])   # towards the river
def reach(s):
    l = LineString([at(s, 1.), at(s, 90)]); d = 90
    for g in (road, B):
        r = l.intersection(g)
        if not r.is_empty: d = min(d, r.distance(Point(at(s, 0))))
    return d
R = np.array([reach(s) for s in S]); med = lambda v, n: np.array([np.median(v[max(0, i-n):i+n+1]) for i in range(len(v))]); R = np.minimum(R, med(R, 6)); print("width, every 50 m:", [round(v) for v in R[::50]])
P = pad(np.clip(R*.46, 5, 21)); P = np.minimum(P, R-1.2)
ST = [ll(lo, la) for lo, la in json.load(open("/home/claude/w/bund_statues.json"))]
far = lambda p, r: all(math.dist(p, q) > r for q in ST)
ok = lambda p, r=.3: not road.buffer(.9).intersects(Point(p).buffer(r)) and not B.buffer(.3).intersects(Point(p).buffer(r)) and not W_.intersects(Point(p).buffer(r)) and far(p, 3.4+r)
foot = [line(w) for w in ways if w[1] in (11, 12) and len(w[4]) > 1 and line(w).intersects(win)]
gaps = []; s = 24.
while s < L-15: gaps.append(s); s += 46+random.random()*10
sb = int(np.argmin(abs(C[:, 1]-700))); BULL = at(sb, R[sb]*.60); ST.append(BULL); gaps = sorted([g for g in gaps if abs(g-sb) > 26]+[sb-5, sb, sb+5])   # the bronze bull stands in a clearing of its own, open to the walk
gap = lambda s, r: any(abs(s-g) < r for g in gaps)
J = dict(edge=[], pave=[], wall=[], bed=[], lamp=[], bench=[], pot=[], ball=[], scope=[], kiosk=[], bin=[], stand=[], pier=[], path=[]); rr = lambda p: [round(p[0], 2), round(-p[1], 2)]; yaw = lambda a: round(math.atan2(math.cos(a), -math.sin(a)), 3)
for i in range(0, len(S), 3): J["pave"].append([*rr(at(S[i], .30)), *rr(at(S[i], P[i]))]); J["edge"].append([*rr(at(S[i], .17)), yaw(ang(S[i]))])
trees = []; wall_at = []
i = 4
while i < len(S)-8:   # flower wall and planted beds in runs between the openings
    if gap(i, 3.8) or R[i] < 30: i += 1; continue
    j = i
    while j < len(S)-8 and not gap(j, 3.8) and R[j] >= 30: j += 1
    for u in range(i, j, 12):
        e = min(u+12, j)
        if e-u < 5: continue
        run = [at(v, P[v]+.5) for v in range(u, e+1, 2)]
        if all(ok(p, .5) for p in run): J["wall"].append([rr(p) for p in run]); wall_at.append((u, e))
        v = list(range(u, e, 2))+[e]; lo = lambda x: P[x]+2.9; hi = lambda x: R[x]-6.5; depth = min(hi(x)-lo(x) for x in v)
        for A, Z in ([(0, .5), (.5, 1)] if depth > 17 else [(0, 1)]):   # deep ground gets two belts with a path between them
            a_ = lambda x: lo(x)+(hi(x)-lo(x))*A+(2.3 if A else 0); z_ = lambda x: lo(x)+(hi(x)-lo(x))*Z-(2.3 if Z < 1 else 0); inner = [at(x, a_(x)) for x in v]; outer = [at(x, z_(x)) for x in v]; poly = Polygon(inner+outer[::-1])
            if depth < 2.5 or not poly.is_valid or poly.intersects(road.buffer(3)) or poly.intersects(B.buffer(1.5)) or any(poly.distance(Point(q)) < 9 for q in ST): continue
            J["bed"].append([[rr(p) for p in inner], [rr(p) for p in outer]])
            for x in range(u+3, e-1, 7): trees.append((*at(x, (a_(x)+z_(x))/2+random.uniform(-1, 1)), 1))
            for x in range(u+2, e, 4): J["ball"].append([*rr(at(x, z_(x)-1.35)), round(random.uniform(.62, .95), 2)])
    i = j+1
i = 6
for s in np.arange(8, L-8, 21):   # lamps in two rows
    for t, d in ((1.9, 0), (None, 10.5)):
        x = s+d; k = int(min(x, len(S)-1)); t_ = t or P[k]-1.4
        if P[k] > 6 and ok(at(x, t_), .3): J["lamp"].append([*rr(at(x, t_)), yaw(ang(x))])
for s in np.arange(14, L-10, 9.5):   # benches with their back to the flowers
    k = int(s)
    if not gap(s, 5) and P[k] > 8 and ok(at(s, P[k]-1.0), 1.0) and not any(math.dist(rr(at(s, P[k]-1.0)), q[:2]) < 1.5 for q in J["lamp"]): J["bench"].append([*rr(at(s, P[k]-.85)), yaw(ang(s))])
for s in np.arange(18, L-10, 27):   # planters with a seat round them, in the middle of the walk
    k = int(s)
    if P[k] > 14 and ok(at(s, P[k]*.56), 2.4): J["pot"].append([*rr(at(s, P[k]*.56)), yaw(ang(s))])
for s in np.arange(40, L-20, 62): ok(at(s, 1.1), .3) and J["scope"].append([*rr(at(s, 1.15)), yaw(ang(s))])
for s in np.arange(70, L-20, 175):
    k = int(s); g = min(gaps, key=lambda v: abs(v-s)); s = g+7; k = int(min(s, len(S)-1))
    if P[k] > 13 and ok(at(s, P[k]-3.6), 2): J["kiosk"].append([*rr(at(s, P[k]-3.6)), yaw(ang(s))])
J["bench"] = [v for v in J["bench"] if all(math.dist(v[:2], q[:2]) > 4 for q in J["kiosk"])]; J["lamp"] = [v for v in J["lamp"] if all(math.dist(v[:2], q[:2]) > 3 for q in J["kiosk"]+J["pot"])]
for s in np.arange(20, L-10, 38): k = int(s); P[k] > 8 and ok(at(s+4, P[k]-.9), .4) and all(math.dist(rr(at(s+4, P[k]-.9)), q[:2]) > 1.6 for q in J["bench"]+J["lamp"]) and J["bin"].append([*rr(at(s+4, P[k]-.7)), yaw(ang(s))])
for s in np.arange(5, L-5, .9): ok(at(s, .78), .2) and all(math.dist(rr(at(s, .78)), q[:2]) > .8 for q in J["scope"]) and J["stand"].append([*rr(at(s, .78)), yaw(ang(s))])
# pontoons as mapped
for e in json.load(gzip.open("/home/claude/w/rawmap/raw/osm/areas.json.gz")):
    if e.get("tags", {}).get("man_made") != "pier" or len(e.get("geometry", [])) < 4: continue
    p = Polygon([ll(g["lon"], g["lat"]) for g in e["geometry"]]).buffer(0)
    if not p.is_empty and box(1000, 100, 1800, 1700).contains(p.centroid):
        r = p.minimum_rotated_rectangle; c_ = list(r.exterior.coords); l1, l2 = math.dist(c_[0], c_[1]), math.dist(c_[1], c_[2]); q0, q1 = (c_[0], c_[1]) if l1 > l2 else (c_[1], c_[2]); J["pier"].append([*rr(r.centroid.coords[0]), yaw(math.atan2(q1[1]-q0[1], q1[0]-q0[0])), round(max(l1, l2), 1), round(min(l1, l2), 1)])
# the fairway: as far from both banks as the river allows
from scipy.ndimage import distance_transform_edt
import cv2, heapq
g_ = 10; gx, gy = int(M["nx"]*TS/g_), int(M["ny"]*TS/g_); im = np.zeros((gy, gx), np.uint8)
for p in water.geoms:
    if p.area > 2e5: cv2.fillPoly(im, [np.array([[(x-X0)/g_, (y-Y0)/g_] for x, y in p.exterior.coords], np.int32)], 1); [cv2.fillPoly(im, [np.array([[(x-X0)/g_, (y-Y0)/g_] for x, y in r.coords], np.int32)], 0) for r in p.interiors]
im = np.pad(im, 1, mode="edge"); d_ = distance_transform_edt(np.pad(im, 30, mode="edge"))[31:-31, 31:-31]; im = im[1:-1, 1:-1]
rim = [(x, y) for x in range(gx) for y in (0, gy-1) if im[y, x]]+[(x, y) for y in range(gy) for x in (0, gx-1) if im[y, x]]; src = max(rim, key=lambda p: d_[p[1], p[0]]+(0 if p[1] > gy/2 else -999)); cost = {src: 0}; prev = {}; H = [(0, src)]
while H:
    c0, (x, y) = heapq.heappop(H)
    if c0 > cost[(x, y)]: continue
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1)):
        u, v = x+dx, y+dy
        if 0 <= u < gx and 0 <= v < gy and im[v, u]:
            n_ = c0+math.hypot(dx, dy)/max(.5, d_[v, u])**1.5
            if n_ < cost.get((u, v), 1e18): cost[(u, v)] = n_; prev[(u, v)] = (x, y); heapq.heappush(H, (n_, (u, v)))
dst = max((p for p in rim if p in cost and p[1] < gy*.5), key=lambda p: d_[p[1], p[0]]); pa = [dst]
while pa[-1] != src: pa.append(prev[pa[-1]])
xy = np.array([[X0+(x+.5)*g_, Y0+(y+.5)*g_] for x, y in pa[::-1]]); k9 = np.ones(21)/21; sm = lambda v: np.convolve(np.pad(v, 10, mode="edge"), k9, mode="valid"); xy = np.stack([sm(sm(xy[:, 0])), sm(sm(xy[:, 1]))], 1)[::5]; J["path"] = [[round(x, 1), round(-y, 1), round(float(d_[int(min(gy-1, max(0, (y-Y0)/g_))), int(min(gx-1, max(0, (x-X0)/g_)))]*g_), 0)] for x, y in xy]
J["bull"] = [*rr(BULL), round(yaw(ang(sb))+math.pi, 3)]; print({k: len(v) for k, v in J.items()}, "trees", len(trees), "fairway", [J["path"][0], J["path"][len(J["path"])//2], J["path"][-1]]); json.dump(J, open(D+"bund.json", "w"), separators=(",", ":"))
# the walk itself in the street graph, instead of the thin lines drawn there
zone = Polygon([at(s, -2) for s in range(0, len(S), 10)]+[at(s, max(6, R[s]-5)) for s in range(0, len(S), 10)][::-1]).buffer(0); kill = [i for i, w in enumerate(ways) if w[1] in (11, 12) and len(w[4]) > 1 and max(N[j][2] for j in w[4]) < .3 and line(w).intersection(zone).length > .6*line(w).length]
ways = [w for i, w in enumerate(ways) if i not in set(kill)]; nm = next((i for i, n in enumerate(names) if n[0] == "外滩"), None)
if nm is None: nm = len(names); names.append(["外滩", "The Bund"]); json.dump(names, open(D+"names.json", "w"), ensure_ascii=False, separators=(",", ":"))
new = []
def node(p): new.append((p[0], p[1], 0.)); return nn+len(new)-1
st = [int(s) for s in range(6, len(S)-6, 20)]; mainw = []
for s in st: mainw.append(node(at(s, P[s]*.5)))
for a_ in range(0, len(mainw)-1, 12): ids = mainw[a_:a_+13]; w_ = float(np.median([P[s] for s in st[a_:a_+13]])); len(ids) > 1 and ways.append([nm, 12, 0, min(255, int((w_-3.4)*8)), ids])
for g in gaps:
    k = int(g)
    if R[k] > 24: j_ = min(range(len(st)), key=lambda z: abs(st[z]-g)); ways.append([nm, 12, 0, 40, [mainw[j_], node(at(g, P[k]+1)), node(at(g, R[k]-4))]])
open(D+"graph.bin", "wb").write(gzip.compress(struct.pack("<III", nn+len(new), len(ways), ns)+b[12:12+nn*10]+b"".join(struct.pack("<iiH", round((x-X0)*100), round((y-Y0)*100), 0) for x, y, _ in new)+b"".join(struct.pack("<HBBBB", w[0], w[1], w[2], len(w[4]), w[3])+struct.pack("<%dI" % len(w[4]), *w[4]) for w in ways)+sig, 9)); print("ways replaced", len(kill), "added nodes", len(new))
cell = collections.defaultdict(list)
for x, y, ty in trees: cell[int((x-X0)//TS), int((y-Y0)//TS)].append((x, y, ty))
for (i, j), l in cell.items():
    f = D+f"t/{i}_{j}.bin"; d = gzip.decompress(open(f, "rb").read()); h = list(struct.unpack_from("<IIIII", d)); ox, oy = X0+i*TS, Y0+j*TS; h[4] += len(l); q16 = lambda v, o_: max(0, min(65535, round((v-o_)/TS*65535)))
    open(f, "wb").write(gzip.compress(struct.pack("<IIIII", *h)+d[20:]+b"".join(struct.pack("<HHBBBB", q16(x, ox), q16(y, oy), ty, random.randrange(256), random.randrange(95, 135), 0) for x, y, ty in l), 9))
