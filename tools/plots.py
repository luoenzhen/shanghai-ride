"""What stands on the open ground between the buildings. Land mapped as a construction site gets a hoarding, rising concrete frames and cranes; the other empty
plots, which the map leaves as bare paving, get what such plots have in Shanghai: hedges and trees along the street, lawns with paths between, a few parked cars.
Adds to the ground tiles and writes site/data/plots.json. Run after everything else that touches the tiles; running it again replaces its own work:  python3 plots.py"""
import struct, gzip, json, math, random, pickle, glob, collections, numpy as np, cv2
from shapely.geometry import Polygon, Point, box, LineString
from shapely.ops import unary_union
from shapely import affinity, STRtree, prepare
import mapbox_earcut as earcut
from osm import load, polys
D = "../site/data/"; M = json.load(open(D+"meta.json")); TS, NX, NY, x0, y0 = M["ts"], M["nx"], M["ny"], M["x0"], M["y0"]; MARK = 77; BED, KERB = 6, 2
res, _ = pickle.load(open("/home/claude/w/bake/res.pkl", "rb")); T = {}
def read(i, j):
    d = gzip.decompress(open(f"{D}t/{i}_{j}.bin", "rb").read()); nv, ni, ns, nm, np_ = struct.unpack_from("<5I", d); o = 20
    V = np.frombuffer(d, np.uint16, nv*2, o).reshape(-1, 2); o += nv*4; I = np.frombuffer(d, np.uint32, ni, o).reshape(-1, 3); o += ni*4; K = np.frombuffer(d, np.uint8, nv, o); o += nv+(4-nv % 4) % 4
    S = np.frombuffer(d, np.dtype("<u2,<u2,<u2,<u2,<u4"), ns, o); o += ns*12; mk = d[o:o+36*nm]; o += 36*nm; P = np.frombuffer(d, np.uint8, np_*8, o).reshape(-1, 8)
    b = np.flatnonzero(K == BED); n0 = b[0] if len(b) else nv   # what an earlier run added is always at the end
    return [V[:n0], I[I[:, 0] < n0], K[:n0], S[S["f4"] < KERB], nm, mk, P[P[:, 7] != MARK] if len(P) else P]
W, H = NX*TS, NY*TS; K = np.full((H, W), 255, np.uint8)
for i in range(NX):
    for j in range(NY):
        t = T[i, j] = read(i, j); v = t[0].astype(float)*TS/65535; sub = np.full((TS, TS), 255, np.uint8)
        for c in range(6):
            for q in (v[t[1][t[2][t[1][:, 0]] == c]]*16-8).astype(np.int32): cv2.fillConvexPoly(sub, q, c, cv2.LINE_8, 4)
        K[j*TS:j*TS+TS, i*TS:i*TS+TS] = sub
px = lambda c: np.round((np.array(c)-[x0, y0])*16-8).astype(np.int32)
B = np.zeros((H, W), np.uint8)
for p, *_ in res: cv2.fillPoly(B, [px(p.exterior.coords)], 1, cv2.LINE_8, 4)
ell = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2*r+1, 2*r+1)); far = lambda m: cv2.distanceTransform((~m).astype(np.uint8), cv2.DIST_L2, 5)
street = np.isin(K, (0, 1, 4)); off = np.zeros((H, W), np.uint8)
def dot(x, y, r): cv2.circle(off, (round(x-x0), round(y-y0)), r, 1, -1)
for e in json.load(open(D+"metro.json"))["exits"]: dot(e[0], -e[1], 9)
for e in json.load(open(D+"stops.json")): dot(e[0], -e[1], 7)
s = gzip.decompress(open(D+"strips.bin", "rb").read()); o = 8   # footbridges, ramps and low decks
for k in range(struct.unpack_from("<I", s)[0]):
    c, w, cl = struct.unpack_from("<HHB", s, o); o += 8; q = [struct.unpack_from("<iiH", s, o+10*i) for i in range(c)]; o += 10*c
    for a, b in zip(q, q[1:]):
        if min(a[2], b[2]) < 480 or cl >= 10: cv2.line(off, (round(a[0]/100), round(a[1]/100)), (round(b[0]/100), round(b[1]/100)), 1, round(w/100+3))
cv2.rectangle(off, (round(1060-x0), round(-420-y0)), (round(1440-x0), round(-60-y0)), 1, -1)   # Yu Garden has its own ground
bd = json.load(open(D+"bund.json")); cv2.fillPoly(off, [np.round(np.array(Polygon([(a[0], -a[1]) for a in bd["edge"]]+[(a[2]-26, -a[3]) for a in bd["pave"][::-1]]).buffer(6).exterior.coords)-[x0, y0]).astype(np.int32)], 1)
def regions(m, lo, tol=.7):
    cs, hi = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); out = []
    for i, c in enumerate(cs):
        if hi[0][i][3] >= 0 or len(c) < 8 or cv2.contourArea(c) < lo: continue
        hs = []; k = hi[0][i][2]
        while k >= 0:
            if len(cs[k]) > 8 and cv2.contourArea(cs[k]) > 6: hs.append(cs[k][:, 0]+[x0+.5, y0+.5])
            k = hi[0][k][0]
        p = Polygon(c[:, 0]+[x0+.5, y0+.5], hs).buffer(0).simplify(tol)
        out += [q for q in (p.geoms if hasattr(p, "geoms") else [p]) if q.geom_type == "Polygon" and q.area > lo]
    return out
def axis(p):
    r = list(p.minimum_rotated_rectangle.exterior.coords); a, b = math.dist(r[0], r[1]), math.dist(r[1], r[2]); e = (r[0], r[1]) if a > b else (r[1], r[2]); return math.atan2(e[1][1]-e[0][1], e[1][0]-e[0][0]), max(a, b), min(a, b)
parts = lambda g: [q for q in (g.geoms if hasattr(g, "geoms") else [g]) if q.geom_type == "Polygon" and not q.is_empty]
# ---------- construction sites ----------
cm = np.zeros((H, W), np.uint8)
for e in load("areas"):
    if e.get("tags", {}).get("landuse") in ("construction", "brownfield"):
        for p in polys(e):
            if p.contains(Point(-1578, 234)): continue   # finished long ago, a small garden in street view
            m = np.zeros((H, W), np.uint8) if False else None; x, y, X, Y = [int(v) for v in (p.bounds[0]-x0, p.bounds[1]-y0, p.bounds[2]-x0+1, p.bounds[3]-y0+1)]; x, y = max(0, x), max(0, y); X, Y = min(W, X), min(H, Y)
            if X-x < 8 or Y-y < 8: continue
            s_ = np.zeros((Y-y, X-x), np.uint8); cv2.fillPoly(s_, [np.round(np.array(p.exterior.coords)-[x0+x, y0+y]).astype(np.int32)], 1); a = s_.sum()
            if a < 700 or (s_ & B[y:Y, x:X]).sum() > .35*a: continue   # already built up
            cm[y:Y, x:X] |= s_
cm &= ((K == 3) & (cv2.dilate(B, ell(1)) == 0) & (off == 0)).astype(np.uint8); cm = cv2.erode(cv2.morphologyEx(cm, cv2.MORPH_OPEN, ell(4)), ell(1)); sites = []
for p in regions(cm, 600, .9):
    p = p.buffer(-1.5).buffer(1.5); p = max(parts(p), key=lambda q: q.area, default=None)
    if p is None or p.area < 600: continue
    an, L, S_ = axis(p); c = p.centroid; r = random.Random(round(c.x*7+c.y)); inn = p.buffer(-7); q = affinity.rotate(p, -an, origin=c, use_radians=True); bx = q.bounds; bl, cr = [], []
    w, d = (34, 15) if p.area > 5000 else (22, 13); lv = r.randint(9, 24) if p.area > 2500 else r.randint(3, 7); gx, gy = w+14, d+20; nx_ = max(1, int((bx[2]-bx[0]-10)//gx)); ny_ = max(1, int((bx[3]-bx[1]-8)//gy))
    for a in range(nx_):
        for b in range(ny_):
            X, Y = (bx[0]+bx[2])/2+(a-(nx_-1)/2)*gx, (bx[1]+bx[3])/2+(b-(ny_-1)/2)*gy; u = affinity.rotate(box(X-w/2, Y-d/2, X+w/2, Y+d/2), an, origin=c, use_radians=True)
            if not inn.contains(u) or r.random() < .12: continue
            k = u.centroid; f = max(1, round(lv*r.choice((.12, .35, .6, .8, 1, 1)))); bl.append([round(k.x, 1), round(-k.y, 1), w, d, round(an, 3), f])
            if (a+b) % 2 == 0 and len(cr) < 5:
                z = affinity.rotate(Point(X+w/2+4.5, Y+d/2-3), an, origin=c, use_radians=True)
                if p.buffer(-2).contains(z): cr.append([round(z.x, 1), round(-z.y, 1), round(f*3.1+r.randint(14, 24)), round(r.random()*6.28, 2)])
    sites.append(dict(p=[round(v, 1) for x, y in list(p.exterior.coords)[:-1] for v in (x, -y)], b=bl, c=cr, k=r.randrange(4)))
print("construction sites", len(sites), "frames", sum(len(s["b"]) for s in sites), "cranes", sum(len(s["c"]) for s in sites))
json.dump(dict(sites=sites), open(D+"plots.json", "w"), separators=(",", ":"))
# ---------- gardens, trees and parked cars ----------
Ds = far(street); m = ((K == 3) & (off == 0) & (cv2.dilate(cm, ell(4)) == 0) & (far(B > 0) > 3.6) & (far(K != 3) > 1.3)).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, ell(3)); m[Ds > 46] = 0; del street
beds = collections.defaultdict(list); props = collections.defaultdict(list); n = collections.Counter(); at = lambda x, y: (min(NX-1, int((x-x0)//TS)), min(NY-1, int((y-y0)//TS)))
def put(x, y, ty, rot, sc): props[at(x, y)].append((x, y, ty, rot, sc)); n[ty] += 1
near = lambda x, y: Ds[min(H-1, max(0, int(y-y0))), min(W-1, max(0, int(x-x0)))]
for R in regions(m, 70):
    an, L, S_ = axis(R); c = R.centroid; r = random.Random(round(c.x*13+c.y*5)); big = R.area > 700; q = affinity.rotate(R, -an, origin=c, use_radians=True); b = q.bounds; cells = []
    if not big: cells = parts(q)
    else:
        prepare(q); cw, ch = r.choice(((19, 13), (24, 14), (16, 16))); ax = np.arange(b[0], b[2], cw+3.2); ay = np.arange(b[1], b[3], ch+3.2)
        for X in ax:
            for Y in ay:
                u = box(X, Y, X+cw, Y+ch)
                if q.intersects(u): cells += parts(q.intersection(u))
    for u in cells:
        if u.area < 26: continue
        v = affinity.rotate(u, an, origin=c, use_radians=True); k = v.representative_point(); ds = near(k.x, k.y); z = r.random()
        if big and ds > 13 and z < .17 and u.area > 150:   # a row of parking bays
            e = u.bounds; w, h = e[2]-e[0], e[3]-e[1]; al = w >= h; cnt = int((max(w, h)-1)//2.6)
            for i in range(cnt):
                if r.random() < .34: continue
                t = -(cnt-1)*1.3+i*2.6; f = affinity.rotate(Point((e[0]+e[2])/2+(t if al else 0), (e[1]+e[3])/2+(0 if al else t)), an, origin=c, use_radians=True)
                if v.buffer(-1).contains(f): put(f.x, f.y, 10, (an+(math.pi/2 if al else 0)+(math.pi if r.random() < .3 else 0)) % (2*math.pi), 1)
            continue
        if big and ds > 13 and z > .86: continue           # left paved
        g = v.buffer(-.9, quad_segs=3).buffer(.9, quad_segs=3).simplify(.22)
        for v in parts(g):
            if v.area < 20: continue
            i0, j0 = at(v.bounds[0], v.bounds[1]); i1, j1 = at(v.bounds[2], v.bounds[3]); n["bed"] += 1
            for i in range(i0, i1+1):
                for j in range(j0, j1+1): beds[i, j] += [(w, v) for w in parts(v.intersection(box(x0+i*TS, y0+j*TS, x0+i*TS+TS, y0+j*TS+TS))) if w.area > .3]
            inn = v.buffer(-1.3); pts = []; x, y, X, Y = v.bounds
            for _ in range(int(v.area/16)+4):
                if len(pts) >= max(1, v.area/(62 if ds < 30 else 95)) or inn.is_empty: break
                P = (r.uniform(x, X), r.uniform(y, Y))
                if inn.contains(Point(P)) and all(math.dist(P, a) > 4.6 for a in pts): pts.append(P); put(*P, 1, r.random()*6.28, r.uniform(.62, 1.0))
print("gardens", dict(n)); json.dump([[round(v.centroid.x), round(-v.centroid.y), round(v.area)] for l in beds.values() for w, v in l if v.area > 180][::97], open("/home/claude/w/bedspots.json", "w"))
cw_ = cv2.dilate(cm, ell(6)); sf_ = np.zeros((H, W), np.uint8)
for a in json.load(open(D+"places.json"))["shops"]:
    nx_, ny_, hw = math.sin(a[2]), -math.cos(a[2]), a[3]/2+1.5; c_ = [(a[0]+nx_*f-ny_*l, -a[1]+ny_*f+nx_*l) for f, l in ((-1, -hw), (-1, hw), (15, hw), (15, -hw))]; cv2.fillPoly(sf_, [np.round(np.array(c_)-[x0, y0]).astype(np.int32)], 1)
q16 = lambda x, o: max(0, min(65535, round((x-o)/TS*65535))); size = 0
for (i, j), (V, I, Kk, S, nm, mk, P) in T.items():
    ox, oy = x0+i*TS, y0+j*TS; v_, i_, s_ = [], [], []; nv = len(V)
    for p, whole in beds.get((i, j), []):
        rs = [np.array(a.coords)[:-1] for a in [p.exterior, *p.interiors]]; v = np.concatenate(rs); t = earcut.triangulate_float64(v, np.cumsum([len(a) for a in rs]).astype(np.uint32)).reshape(-1, 3)
        A, Bb, Cc = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; cr = (Bb[:, 0]-A[:, 0])*(Cc[:, 1]-A[:, 1])-(Bb[:, 1]-A[:, 1])*(Cc[:, 0]-A[:, 0]); t[cr < 0] = t[cr < 0][:, ::-1]; i_.append(t+nv+len(v_)); v_ += [(q16(a, ox), q16(b, oy)) for a, b in v]
        for a in [p.exterior, *p.interiors]:
            c = list(a.coords); c = c if a.is_ccw != (a is p.exterior) else c[::-1]   # the paving lies to the left
            for e, f in zip(c, c[1:]):
                if not any(abs(e[k]-w) < .05 and abs(f[k]-w) < .05 for k, w in ((0, ox), (0, ox+TS), (1, oy), (1, oy+TS))) and math.dist(e, f) > .1: s_.append((q16(e[0], ox), q16(e[1], oy), q16(f[0], ox), q16(f[1], oy), KERB+int(near((e[0]+f[0])/2, (e[1]+f[1])/2) < 9)))   # 3: with a hedge, along a street
    V2 = np.concatenate([V, np.array(v_, np.uint16).reshape(-1, 2)]); I2 = np.concatenate([I]+[t.astype(np.uint32) for t in i_]); K2 = bytes(Kk)+bytes([BED])*len(v_); S2 = S.tobytes()+b"".join(struct.pack("<HHHHI", *a) for a in s_)
    if len(P): X_, Y_ = [(np.clip((ox if k == 0 else oy)-(x0 if k == 0 else y0)+P[:, 2*k].astype(int)/65535*TS+P[:, 2*k+1].astype(int)*256/65535*TS, 0, (W if k == 0 else H)-1)).astype(int) for k in (0, 1)]; P = P[~((P[:, 4] == 5) & ((cw_[Y_, X_] > 0) | (sf_[Y_, X_] > 0)))]   # no garden wall in front of a hoarding or between a shop and its street
    P2 = P.tobytes()+b"".join(struct.pack("<HHBBBB", q16(x, ox), q16(y, oy), ty, int(r_ % (2*math.pi)/(2*math.pi)*255), min(255, int(sc*150)), MARK) for x, y, ty, r_, sc in props.get((i, j), []))
    d = struct.pack("<5I", len(V2), I2.size, len(S2)//12, nm, len(P2)//8)+V2.astype(np.uint16).tobytes()+I2.astype(np.uint32).tobytes()+K2+b"\0"*((4-len(K2) % 4) % 4)+S2+mk+P2; z = gzip.compress(d, 9, mtime=0); size += len(z); open(f"{D}t/{i}_{j}.bin", "wb").write(z)
print("tiles %.1f MB" % (size/1e6))
