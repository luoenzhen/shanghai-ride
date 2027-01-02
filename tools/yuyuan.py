"""Yu Garden and the bazaar round it: sorts the mapped buildings into bazaar blocks, garden halls, pavilions, temple halls and the teahouse, hands their
outlines to the game (src/chinese.js draws them), brings the bridges down to the water, and works out ponds, garden wall, gates, lanterns, rocks and crowds.
Run once, after bund.py:  python3 yuyuan.py"""
import struct, gzip, json, math, random, sys, collections
import numpy as np
from shapely.geometry import Polygon, Point, LineString, MultiPoint
from shapely.ops import unary_union
from shapely import STRtree
random.seed(5); D = "../site/data/"; RAW = "/home/claude/w/rawmap/raw/osm/"; M = json.load(open(D+"meta.json")); X0, Y0, TS, KX, KY = M["x0"], M["y0"], M["ts"], M["kx"], M["ky"]
ll = lambda lo, la: ((lo-M["lon0"])*KX, (la-M["lat0"])*KY); rd = lambda f: (lambda b: gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b)(open(f, "rb").read())
def osm(n):
    d = json.load(gzip.open(RAW+n+".json.gz")); return d.get("elements", d) if isinstance(d, dict) else d
A = {e["id"]: e for e in osm("areas") if e.get("geometry")}; poly = lambda e: Polygon([ll(g["lon"], g["lat"]) for g in e["geometry"]]).buffer(0)
ZONE = Polygon([ll(*p) for p in ((121.48602, 31.22700), (121.48890, 31.22700), (121.48890, 31.23006), (121.48590, 31.23006))]); GARDEN = poly(A[40036584])
TEMPLE = next((poly(e) for e in A.values() if e["id"] == 40036659), None) or Polygon([ll(*p) for p in ((121.4879, 31.2273), (121.4884, 31.2273), (121.4883, 31.2282), (121.4877, 31.2282))])
ponds = [poly(e) for e in A.values() if e.get("tags", {}).get("natural") == "water" and ZONE.contains(poly(e).centroid)]; 
for e in osm("areas"):   # one pond is mapped as a relation
    if e.get("members") and e.get("tags", {}).get("natural") == "water":
        for m in e["members"]:
            g = m.get("geometry") or []
            if m.get("role") == "outer" and len(g) > 3:
                p = Polygon([ll(q["lon"], q["lat"]) for q in g]).buffer(0)
                if p.area < 5000 and ZONE.contains(p.centroid): ponds.append(p)
POND = max(ponds, key=lambda p: p.area); print("ponds", [round(p.area) for p in ponds])
named = [(poly(e), e["tags"]["name"]) for e in osm("buildings") if e.get("geometry") and e.get("tags", {}).get("name") and len(e["geometry"]) > 3 and ZONE.distance(Point(ll(e["geometry"][0]["lon"], e["geometry"][0]["lat"]))) < 60]
# ---------- buildings
b = bytearray(rd(D+"buildings.bin")); n = struct.unpack_from("<I", b)[0]; o = 4; R = []
for k in range(n):
    x, y, h, mh, s, nv, cu, sd = struct.unpack_from("<iiHHBBBB", b, o); p = Polygon([(x/100+X0+a/50, y/100+Y0+c/50) for a, c in struct.iter_unpack("<hh", b[o+16:o+16+nv*4])]).buffer(0); R.append(dict(o=o, g=p, H=h/20, s=s)); o += 16+nv*4+nv+(4-nv % 4) % 4
G = [r["g"] for r in R]; T = STRtree(G); mine = [i for i, r in enumerate(R) if r["s"] == 8 and not G[i].is_empty and ZONE.buffer(3).contains(G[i].centroid)]; print("buildings", len(mine))
# heaps of overlapping boxes at one spot are one tower
B = []; used = set()
for i in sorted(mine, key=lambda i: -G[i].area):
    if i in used: continue
    grp = [i]+[j for j in mine if j != i and j not in used and G[j].intersection(G[i]).area > .55*G[j].area]; used.update(grp); B.append(dict(g=G[i], H=max(R[j]["H"] for j in grp), ids=grp))
def rect(g):
    r = list(g.minimum_rotated_rectangle.exterior.coords)[:4]; l1, l2 = math.dist(r[0], r[1]), math.dist(r[1], r[2]); u = (r[0], r[1]) if l1 >= l2 else (r[1], r[2]); c = g.minimum_rotated_rectangle.centroid
    return [round(c.x, 2), round(c.y, 2), round(max(l1, l2)/2, 2), round(min(l1, l2)/2, 2), round(math.atan2(u[1][1]-u[0][1], u[1][0]-u[0][0]), 4)]
out = []
for q in B:
    g = q["g"].simplify(.5); g = g if g.geom_type == "Polygon" and not g.is_empty else q["g"]; c = g.centroid; nm = next((t for p, t in named if p.intersection(q["g"]).area > .5*min(p.area, q["g"].area)), ""); rc = rect(g); full = g.area/max(1, 4*rc[2]*rc[3])
    kind = "huxin" if nm == "湖心亭" else "ting" if GARDEN.buffer(1).contains(c) and g.area < 46 else "hall" if GARDEN.buffer(1).contains(c) else "temple" if TEMPLE.buffer(2).contains(c) else "ting" if g.area < 40 and q["H"] < 8 else "shop"
    P = list(g.exterior.coords)[:-1]; P = P if g.exterior.is_ccw else P[::-1]; ids = set(q["ids"]); nb = [(G[i], R[i]["H"]) for i in T.query(g.buffer(3)) if i not in ids]; E = []
    for a, z in zip(P, P[1:]+P[:1]):
        L = math.dist(a, z); nx, ny = (z[1]-a[1])/max(L, .01), -(z[0]-a[0])/max(L, .01); hid = 0.
        for k in range(1, 8): f = k/8; pt = Point(a[0]+(z[0]-a[0])*f+nx*1.0, a[1]+(z[1]-a[1])*f+ny*1.0); hs = [h for g2, h in nb if g2.contains(pt)]; hid += (max(hs) if hs else 0)/7
        E.append(round(hid, 1))
    for i in q["ids"]: b[R[i]["o"]+14] = 50
    out.append(dict(k=kind, P=[[round(x, 2), round(y, 2)] for x, y in P], E=E, H=round(q["H"], 1), R=rc, f=round(full, 2), n=nm)); 
print(collections.Counter(q["k"] for q in out)); print([(q["k"], q["n"], q["H"], q["f"]) for q in out if q["n"]])
GP = collections.defaultdict(list)
for q in out: GP[(int(q["R"][0]//75), int(q["R"][1]//75))].append(q)
J = dict(G={})
for i, l in enumerate(GP.values()):
    hull = MultiPoint([p for q in l for p in q["P"]]).convex_hull; J["G"]["yy%d" % i] = dict(P=[[round(x, 1), round(y, 1)] for x, y in list(hull.exterior.coords)[:-1]], B=l)
open(D+"buildings.bin", "wb").write(gzip.compress(bytes(b), 9)); solid = unary_union([q["g"] for q in B]).buffer(0)
# ---------- bridges: a hand above the water, not overpasses
s = rd(D+"strips.bin"); ns, nc = struct.unpack_from("<II", s); o = 8; S = []; low = []
for k in range(ns):
    c, w, cl, fl, e0, e1 = struct.unpack_from("<HHBBBB", s, o); o += 8; p = [list(struct.unpack_from("<iiH", s, o+10*i)) for i in range(c)]; o += 10*c; L = LineString([(q[0]/100+X0, q[1]/100+Y0) for q in p])
    if cl == 12 and ZONE.contains(L.centroid):
        wet = any(L.intersects(z) for z in ponds)
        if not wet: continue
        if L.length > 25: w = 260
        elif L.length > 0: w = 170
        # a zigzag stays sharp: keep the mapped corners
        for i, q in enumerate(p): q[2] = 13
        low.append([L.length > 25, w/100, [[round(x, 2), round(-y, 2), q[2]/100] for (x, y), q in zip(L.coords, p)]])
    S.append((w, cl, fl, e0, e1, p))
open(D+"strips.bin", "wb").write(gzip.compress(struct.pack("<II", len(S), nc)+b"".join(struct.pack("<HHBBBB", len(p), w, cl, fl, e0, e1)+b"".join(struct.pack("<iiH", *q) for q in p) for w, cl, fl, e0, e1, p in S)+s[o:], 9)); print("strips", ns, "->", len(S), "bridges", [(a, w, len(p)) for a, w, p in low]); J["bridge"] = low
g = bytearray(rd(D+"graph.bin")); nn, nw, nsig = struct.unpack_from("<III", g); ch = 0
for i in range(nn):
    x, y, z = struct.unpack_from("<iiH", g, 12+i*10)
    if z and ZONE.contains(Point(x/100+X0, y/100+Y0)): struct.pack_into("<H", g, 12+i*10+8, 13); ch += 1
# mapped walks that run under a house: nobody may walk through a wall, so those pieces go
NN = [struct.unpack_from("<iiH", g, 12+i*10) for i in range(nn)]; NN = [(a/100+X0, c/100+Y0) for a, c, _ in NN]; o = 12+nn*10; W2 = b""; nw2 = 0; cut = 0; HT = STRtree([q["g"] for q in B])
for k in range(nw):
    nm, c, f, ln, w = struct.unpack_from("<HBBBB", g, o); ids = struct.unpack_from("<%dI" % ln, g, o+6); raw = bytes(g[o:o+6+4*ln]); o += 6+4*ln; parts = [list(ids)]
    if c >= 9 and any(ZONE.contains(Point(NN[i])) for i in ids):
        parts = [[ids[0]]]
        for a, z in zip(ids, ids[1:]):
            l = LineString([NN[a], NN[z]]) if NN[a] != NN[z] else None
            if l is not None and any(l.intersection(B[i]["g"]).length > .5 for i in HT.query(l)): parts.append([z]); cut += 1
            else: parts[-1].append(z)
        parts = [q for q in parts if len(q) > 1]
    if parts == [list(ids)]: W2 += raw; nw2 += 1
    else:
        for q in parts: W2 += struct.pack("<HBBBB", nm, c, f, len(q), w)+struct.pack("<%dI" % len(q), *q); nw2 += 1
open(D+"graph.bin", "wb").write(gzip.compress(struct.pack("<III", nn, nw2, nsig)+bytes(g[12:12+nn*10])+W2+bytes(g[o:]), 9)); print("graph nodes lowered", ch, "walk pieces cut", cut)
# ---------- ponds: the tall flood wall goes; a low stone edge with a balustrade takes its place
water = unary_union(ponds); dz = [0, 0]; left = []
for i in range(int((1140-X0)//TS), int((1460-X0)//TS)+1):
    for j in range(int((-460-Y0)//TS), int((0-Y0)//TS)+1):
        f = D+f"t/{i}_{j}.bin"; d = rd(f); nv, ni, nk, nm, np_ = struct.unpack_from("<IIIII", d); ox, oy = X0+i*TS, Y0+j*TS; o = 20+nv*4+ni*4+nv+(4-nv % 4) % 4; keep = b""; kk = 0
        for k in range(nk):
            r = d[o+12*k:o+12*k+12]; ax, ay, bx, by, wt = struct.unpack("<HHHHI", r); m = Point(ox+(ax+bx)/2/65535*TS, oy+(ay+by)/2/65535*TS)
            if wt and water.distance(m) < 2.5: dz[0] += 1; continue
            if wt and ZONE.contains(m): left.append((round(m.x), round(m.y)))
            keep += r; kk += 1
        o2 = o+12*nk; marks = d[o2:o2+36*nm]; pr = d[o2+36*nm:o2+36*nm+8*np_]; P2 = b""; c2 = 0
        for k in range(np_):
            r = pr[8*k:8*k+8]; x, y, ty = struct.unpack_from("<HHB", r); p = Point(ox+x/65535*TS, oy+y/65535*TS)
            if ZONE.contains(p) and (ty in (4, 5) or solid.distance(p) < (1.9 if ty < 2 else .3) or water.distance(p) < .8 or any(LineString([(a, -c) for a, c, _ in v[2]]).distance(p) < 2 for v in low)): dz[1] += 1; continue
            P2 += r; c2 += 1
        open(f, "wb").write(gzip.compress(struct.pack("<IIIII", nv, ni, kk, nm, c2)+d[20:o]+keep+marks+P2, 9))
print("left", left); print("flood wall pieces removed", dz[0], "props", dz[1])
ring = lambda p: [[round(x, 2), round(-y, 2)] for x, y in (list(p.exterior.coords)[:-1] if p.exterior.is_ccw else list(p.exterior.coords)[:-1][::-1])]
J["pond"] = [ring(p.simplify(.25)) for p in ponds]; J["big"] = ponds.index(POND)
# ---------- garden wall with gates where the mapped paths go through
paths = []
for e in osm("highways"):
    t = e.get("tags", {}); q = e.get("geometry")
    if q and t.get("highway") in ("path", "footway", "pedestrian", "steps") and t.get("area") != "yes":
        l = LineString([ll(a["lon"], a["lat"]) for a in q]); l.intersects(ZONE) and paths.append((l, t))
W = GARDEN.buffer(-.4).simplify(.4); rim = LineString(W.exterior.coords); gates = []
for l, t in paths:
    x = l.intersection(rim)
    for p in ([x] if x.geom_type == "Point" else getattr(x, "geoms", [])):
        if p.geom_type == "Point" and all(p.distance(z) > 7 for z in gates): gates.append(p)
main = Point(*ll(121.48737, 31.22901))   # the ticket gate north of the lake
mg = rim.interpolate(rim.project(main))
if all(mg.distance(z) > 7 for z in gates): gates.append(mg)
wall = rim.difference(unary_union([p.buffer(1.9) for p in gates])).difference(solid.buffer(.15)).difference(water.buffer(.6)); wl = [l for l in getattr(wall, "geoms", [wall]) if l.length > 1.2]
J["wall"] = [[[round(x, 2), round(-y, 2)] for x, y in l.coords] for l in wl]; J["gate"] = []
for p in gates:
    s0 = rim.project(p); a, c = rim.interpolate(s0-1), rim.interpolate(s0+1)
    if solid.distance(p) > 1.5: J["gate"].append([round(p.x, 2), round(-p.y, 2), round(math.atan2(c.y-a.y, c.x-a.x), 3), int(p.distance(mg) < 7)])
print("wall %.0f m, gates" % sum(l.length for l in wl), len(J["gate"]))
# ---------- open ground: streets and squares between the houses
free = ZONE.buffer(-2).difference(solid).difference(water.buffer(.7)); walk = free.difference(GARDEN.buffer(.6)); J["lantern"] = []; J["lion"] = []; J["rock"] = []; J["stand"] = []; J["lotus"] = []
big = [q for q in B if q["H"] > 6.5]; BT = STRtree([q["g"] for q in big]); ped = [(l, t) for l, t in paths if t["highway"] == "pedestrian" and l.length > 12]
done = []
for l, t in sorted(ped, key=lambda v: -v[0].length):   # strings of lanterns from eave to eave
    for s_ in np.arange(5, l.length-3, 9.0):
        p = l.interpolate(s_); a = l.interpolate(s_+.5); u = (a.x-p.x)/.5, (a.y-p.y)/.5
        if not ZONE.contains(p) or any(p.distance(z) < 7.5 for z in done) or not walk.contains(p): continue
        e = []
        for sg in (1, -1):
            ray = LineString([(p.x, p.y), (p.x-u[1]*sg*13, p.y+u[0]*sg*13)]); hit = [ray.intersection(big[i]["g"].exterior) for i in BT.query(ray) if ray.intersects(big[i]["g"])]; hit = [h for h in hit if not h.is_empty]
            e.append(min((p.distance(h) for h in hit), default=None))
        if None in e or not 5 < sum(e) < 19: continue
        done.append(p); J["lantern"].append([round(p.x-u[1]*e[0], 2), round(-(p.y+u[0]*e[0]), 2), round(p.x+u[1]*e[1], 2), round(-(p.y-u[0]*e[1]), 2)])
print("lantern strings", len(J["lantern"]))
def spots(area, n, d, clear):
    x0, y0, x1, y1 = area.bounds; L = []; k = 0
    while len(L) < n and k < n*200:
        k += 1; p = Point(random.uniform(x0, x1), random.uniform(y0, y1))
        if area.contains(p) and all(math.hypot(p.x-a, p.y-c) > d for a, c in L) and clear(p): L.append((p.x, p.y))
    return L
pl = unary_union([l.buffer(1.3) for l, t in paths]); hill = poly(A[428179947]) if 428179947 in A else None
for a, c in spots(GARDEN.buffer(-2).difference(solid.buffer(1)).difference(pl).difference(water.buffer(-.3)), 46, 4.2, lambda p: True): J["rock"].append([round(a, 2), round(-c, 2), round(random.uniform(.9, 1.9), 2), 0])
if hill is not None:
    for a, c in spots(hill.difference(solid.buffer(.8)).difference(pl), 26, 2.1, lambda p: True): J["rock"].append([round(a, 2), round(-c, 2), round(random.uniform(2.2, 4.2), 2), 1])
for a, c in spots(POND.buffer(-1.6).difference(unary_union([LineString([(x, -z) for x, z, _ in v[2]]).buffer(v[1]/2+.9) for v in low])).difference(solid.buffer(1)), 120, .9, lambda p: POND.exterior.distance(p) < 6 and math.sin(p.x*.21)+math.cos(p.y*.19) > .1): J["lotus"].append([round(a, 2), round(-c, 2), round(random.uniform(.5, 1.0), 2)])
# people standing: along the lake, on the squares, in front of the shops
sq = {t.get("name"): l for l, t in paths if t.get("place") == "square"}
e = LineString(POND.buffer(1.5).exterior.coords)
for s_ in np.arange(0, e.length, 1.25):
    p = e.interpolate(s_)
    if free.buffer(.4).contains(p) and not GARDEN.contains(p): c = POND.exterior.interpolate(POND.exterior.project(p)); J["stand"].append([round(p.x, 2), round(-p.y, 2), round(math.atan2(c.x-p.x, -(c.y-p.y)), 2), 0])
for a, c in spots(walk.buffer(-1.2), 150, 2.6, lambda p: True):
    p = Point(a, c); near = BT.nearest(p); w = big[near]["g"].exterior; z = w.interpolate(w.project(p)); J["stand"].append([round(a, 2), round(-c, 2), round(math.atan2(z.x-a, -(z.y-c)), 2), 1])
br = max(low, key=lambda v: len(v[2]))[2]; bl = LineString([(x, -z) for x, z, _ in br])
for s_ in np.arange(1.5, bl.length-1, 1.9):
    p, a = bl.interpolate(s_), bl.interpolate(min(bl.length, s_+.3)); u = (a.x-p.x, a.y-p.y); m = math.hypot(*u) or 1; sg = 1 if int(s_/1.9) % 2 else -1; q = (p.x-u[1]/m*sg*.85, p.y+u[0]/m*sg*.85)
    if solid.distance(Point(q)) > .5: J["stand"].append([round(q[0], 2), round(-q[1], 2), round(math.atan2(-u[1]/m*sg, -u[0]/m*sg), 2), 2])
lane_ = unary_union([l for l, t in ped]); n_ = len(J["stand"]); J["stand"] = [s for s in J["stand"] if s[3] == 2 or lane_.distance(Point(s[0], -s[1])) > 2.1]; print("standing places off the riding line", n_, "->", len(J["stand"]))
print({k: len(v) for k, v in J.items() if isinstance(v, (list, dict))})
# ---------- shop signs: only on the bazaar; no sign on garden halls, the lake house or the plan boards
Z = json.load(open(D+"places.json")); SB = unary_union([Polygon(q["P"]).buffer(.0) for q in out if q["k"] == "shop" and q["H"] > 6.4]).buffer(1.2); bad = ("Yu Garden 40 Yuan", "Jardín Yuyuan", "上海市豫園", "湖心亭", "Lake-center Tea House", "湖滨美食楼", "全季酒店", "Shanghai Old Town", "上海豫園老街古城公園", "南翔饅頭店", "Lu Bo Lang")
n0 = len(Z["shops"]); Z["shops"] = [a for a in Z["shops"] if not ZONE.contains(Point(a[0], -a[1])) or (SB.contains(Point(a[0], -a[1])) and a[6] not in bad)]; 
for a in Z["shops"]:
    if ZONE.contains(Point(a[0], -a[1])): a[8] = min(a[8], 6); a.append(1)   # dark wooden boards with gold letters, no neon or screens
print("signs", n0, "->", len(Z["shops"])); json.dump(Z, open(D+"places.json", "w"), ensure_ascii=False, separators=(",", ":"))
g0 = J["gate"][0]; J["G"]["yyw"] = dict(P=[[round(x, 1), round(y, 1)] for x, y in list(GARDEN.convex_hull.simplify(4).exterior.coords)[:-1]], B=[dict(k="wall", L=[[[x, -z] for x, z in l] for l in J["wall"]], R=[0, 0, 0, 0, 0]), dict(k="gate", n="豫园", R0=[g0[0], -g0[1], g0[2]], R=[0, 0, 0, 0, 0])])
zb = ZONE.bounds; J["box"] = [round(zb[0], 1), round(zb[2], 1), round(-zb[3], 1), round(-zb[1], 1)]; json.dump(J, open(D+"yuyuan.json", "w"), ensure_ascii=False, separators=(",", ":")); print("size", len(json.dumps(J)))
