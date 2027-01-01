"""Buildings that are modelled one by one (src/heritage.js): take their outline from the game's own map, work out which sides face a street and
which are party walls, and hand both to the game. Marks them in buildings.bin so that the city worker keeps their walls solid but draws nothing.
Run after bake_city.py:  python3 heritage.py"""
import struct, gzip, json, math, sys
from shapely.geometry import Polygon, Point, LineString
from shapely import STRtree
OUT = "../site/data/"; M = json.load(open(OUT+"meta.json")); X0, Y0 = M["x0"], M["y0"]
# key: OpenStreetMap id (or lon,lat inside the outline)
T = dict(asia=178410323, club=178410325, union=178408816, nisshin=178408821, tongshang=178408827, telegraph=178408810, merchants=178408820, hsbc='上海浦东发展银行', customs=178407318, comm=178405872, russo=178405875,
 taiwan=1196704496, ncdn=1196704497, chartered=1196704498, palace=177998982, peace=2376366, boc=177995050, specie=177993356, yangtze=177931019, jardine=177930855, glen=177930858, indosuez=177930859, consulate=160152535,
 astor=293504494, russia=24476069, broadway=488961017, riverside=15676167, metropole=232498681, hamilton=380340010, jianshe=447017703,
 wingon=51317420, sincere=490267531, sunsun=(121.47216,31.23753), sunco=490270437, pacific=369342492, grand=369342598,
 wukang=293434151, cathay=445267150, grosvenor=292719673, paramount=206349164, concert=133465370, blackstone=884027232, huaihai=495913753,
 metrocity=225521733, zikawei=293862126, bundcenter=10726438, hknew=65254415, aurora=164970992, convention=40778072, stock=(121.51154,31.23757),
 plaza66=(121.44952,31.22990), magnolia=(121.49362,31.25127), exhibition=7469147)
KX, KY = M["kx"], M["ky"]; at = lambda lo, la: ((lo-M["lon0"])*KX, (la-M["lat0"])*KY)
b = open(OUT+"buildings.bin","rb").read(); b = bytearray(gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b); n = struct.unpack("<I", b[:4])[0]; o = 4; R = []
for k in range(n):
    x, y, h, mh, s, nv, cu, sd = struct.unpack("<iiHHBBBB", b[o:o+16]); p = [(x/100+X0+a/50, y/100+Y0+c/50) for a, c in struct.iter_unpack("<hh", b[o+16:o+16+nv*4])]; R.append(dict(o=o, P=p, H=h/20, M=mh/20, st=s, cu=cu, sd=sd)); o += 16+nv*4+nv+(4-nv % 4) % 4
if o != len(b): sys.exit("format")
G = [Polygon(r["P"]).buffer(0) for r in R]; tree = STRtree(G)
# sheds the satellites took for blocks on the Bund promenade (it is an open terrace), and the base of the heroes' monument
GONE = [(1208,801),(1200,1282),(1173,1308),(1189,1286),(1259,1543),(1269,1542),(1263,1533)]
if "dry" not in sys.argv:
    keep = [r for r, g in zip(R, G) if not any(g.centroid.distance(Point(q)) < 4 for q in GONE)]; ends = {r["o"]: (R[i+1]["o"] if i+1 < len(R) else len(b)) for i, r in enumerate(R)}
    if len(keep) < len(R):
        nb_ = bytearray(struct.pack("<I", len(keep)))
        for r in keep: q = b[r["o"]:ends[r["o"]]]; r["o"] = len(nb_); nb_ += q
        print("removed", len(R)-len(keep)); gone = [g for r, g in zip(R, G) if r not in keep]; b = nb_; R = keep; G = [Polygon(r["P"]).buffer(0) for r in R]; tree = STRtree(G)
osm = {}; names = {}
for e in json.load(gzip.open("/home/claude/w/rawmap/raw/osm/buildings.json.gz")):
    if e.get("tags",{}).get("name") and e.get("bounds"): names.setdefault(e["tags"]["name"], []).append((e["bounds"]["minlon"], e["id"]))
    if "geometry" in e: osm[e["id"]] = Polygon([at(q["lon"], q["lat"]) for q in e["geometry"]]).buffer(0)
    elif e.get("members"):
        L = [Polygon([at(q["lon"], q["lat"]) for q in m["geometry"]]).buffer(0) for m in e["members"] if m.get("role") == "outer" and len(m.get("geometry", [])) > 3]
        if L: osm[e["id"]] = max(L, key=lambda g: g.area)
def simp(g, t):
    q = g.simplify(t); return q if q.geom_type == "Polygon" and q.is_valid else g
res = {}; old = json.load(open(OUT+"heritage.json")) if "again" in sys.argv else {}
for key, t in T.items():
    if isinstance(t, str): t = next(i for lo, i in names[t] if 121.48 < lo < 121.49)
    keep = key in ("metrocity",)
    if isinstance(t, tuple):
        c = Point(at(*t)); cand = [int(i) for i in tree.query(c.buffer(12)) if G[i].distance(c) < 12]
        if not cand: print("??", key); continue
        g = G[min(cand, key=lambda i: (G[i].distance(c), -G[i].area))]
    else:
        if t not in osm: print("no osm", key); continue
        g = osm[t]
    ins = [int(i) for i in tree.query(g) if G[i].intersection(g).area > .6*G[i].area]
    if not ins: print("no record", key); continue
    m = max(ins, key=lambda i: G[i].area); P = simp(G[m], .7); c = list(P.exterior.coords)[:-1]
    if not P.exterior.is_ccw: c = c[::-1]
    nb = [(G[i], R[i]["H"]) for i in tree.query(P.buffer(3)) if i not in ins]; E = []
    for a, q in zip(c, c[1:]+c[:1]):
        L = math.dist(a, q); nx, ny = (q[1]-a[1])/max(L, .01), -(q[0]-a[0])/max(L, .01); hid = 0.
        for k in range(1, 8):
            f = k/8; pt = Point(a[0]+(q[0]-a[0])*f+nx*1.3, a[1]+(q[1]-a[1])*f+ny*1.3); hs = [h for g2, h in nb if g2.contains(pt)]; hid += (max(hs) if hs else 0)/7
        E.append(round(hid, 1))
    res[key] = dict(P=[[round(x, 2), round(y, 2)] for x, y in c], E=E, H=R[m]["H"], sd=R[m]["sd"], top=[[round(R[i]["H"], 1), round(R[i]["M"], 1), round(G[i].area), [[round(x, 1), round(y, 1)] for x, y in list(G[i].exterior.coords)[:-1]]] for i in ins if i != m and G[i].area > 120])
    for i in ins if not keep else []: b[R[i]["o"]+14] = 50
    print(key, "H%.0f A%.0f parts %d" % (R[m]["H"], P.area, len(ins)), "centre %.0f,%.0f" % (P.centroid.x, P.centroid.y), " ".join("%.0f%s%s" % (math.dist(a, q), "ESWN"[0] if False else ("E" if (q[1]-a[1]) > .7*math.dist(a, q) else "W" if (q[1]-a[1]) < -.7*math.dist(a, q) else "S" if q[0] > a[0] else "N"), "" if e < 2 else "|%.0f" % e) for a, q, e in zip(c, c[1:]+c[:1], E) if math.dist(a, q) > 3), [(t_[0], t_[1], t_[2]) for t_ in res[key]["top"]])
res["heroes"] = dict(P=[[1256,1531],[1270,1531],[1270,1545],[1256,1545]], E=[0,0,0,0], H=60, sd=1, top=[])
json.dump(res, open(OUT+"heritage.json", "w"), separators=(",", ":")); "dry" in sys.argv or open(OUT+"buildings.bin", "wb").write(gzip.compress(bytes(b), 9)); print(len(res))
# signs: none on the banks and consulates, none where a shed has gone
Z = json.load(open(OUT+"places.json")); bare = [Polygon(res[k]["P"]) for k in ("asia club union nisshin tongshang telegraph merchants hsbc customs comm russo taiwan ncdn chartered palace peace boc specie yangtze jardine glen indosuez consulate astor russia broadway concert exhibition wukang zikawei convention stock heroes").split() if k in res]
T2 = STRtree(G); ok = lambda a: not any(g.distance(Point(a[0], -a[1])) < 2.2 for g in bare) and any(G[i].distance(Point(a[0], -a[1])) < 3 for i in T2.query(Point(a[0], -a[1]).buffer(3)))
n0 = len(Z["shops"]); Z["shops"] = [a for a in Z["shops"] if ok(a)]; print("signs", n0, "->", len(Z["shops"])); "dry" in sys.argv or json.dump(Z, open(OUT+"places.json", "w"), ensure_ascii=False, separators=(",", ":"))
