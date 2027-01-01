"""Bake the OSM extract into compact binary tiles for the game."""
import sys, struct, random, heapq, collections, re, pickle, os
import numpy as np
import shapely
from multiprocessing import Pool
from shapely.geometry import box, Point, LineString, Polygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely import affinity, prepare, set_precision
import mapbox_earcut as earcut
from osm import *
OUT = sys.argv[1]; os.makedirs(OUT+"/t", exist_ok=True)
TS = 400; NX = int((X1-X0)//TS)+1; NY = int((Y1-Y0)//TS)+1
rnd = random.Random(7)

# ---------- ways ----------
CLS = {"motorway":0,"trunk":0,"motorway_link":1,"trunk_link":1,"primary":2,"primary_link":3,"secondary":4,"secondary_link":5,"tertiary":6,"tertiary_link":7,
       "unclassified":8,"residential":8,"living_street":9,"service":10,"pedestrian":11,"footway":12,"path":12,"cycleway":13,"steps":14}
W2 = {0:16,1:8,2:18,3:7,4:14.5,5:7,6:11,7:6,8:7.5,9:6,10:4.5,11:9,12:2.6,13:3.2,14:3}
W1 = {0:12,1:7.5,2:13,4:10.5,6:8,8:6}
class Way: pass
ways = []; pos = {}
for e in load("highways"):
    t = e["tags"]; c = CLS.get(t["highway"])
    if c is None or t.get("tunnel") in ("yes","building_passage") or t.get("indoor") == "yes" or num(t.get("layer")) in (-1,-2,-3): continue
    w = Way(); w.id = e["id"]; w.c = c; w.t = t; w.n = e["nodes"]; w.p = line(e)
    w.area = t.get("area") == "yes" and w.n[0] == w.n[-1]
    w.one = t.get("oneway") == "yes"; w.br = t.get("bridge","no") != "no"; w.layer = num(t.get("layer")) or (1 if w.br else 0)
    l = num(t.get("lanes"))
    w.w = (W1.get(c, W2[c]) if w.one else W2[c])
    if l and c <= 8: w.w = max(w.w if c in (2,4) and w.one is False else 0, l*3.3 + (5 if c in (2,4) and not w.one and not w.br else 2.8 if c in (2,4) and not w.br else 1))
    w.name = t.get("name:zh") or t.get("name") or ""; w.en = t.get("name:en") or ""
    for n, p in zip(w.n, w.p): pos[n] = p
    if len(w.n) == len(w.p) > 1: ways.append(w)
print("ways", len(ways))
from fit_roads import fit; fit(ways, pos, num)

# ---------- areas ----------
water, parks, grass, pitch, noFill, plaza = [], [], [], [], [], []
for e in load("areas"):
    t = e.get("tags", {})
    if t.get("natural") == "water" or t.get("waterway") in ("dock","riverbank"): water += polys(e)
    elif t.get("leisure") in ("park","garden"): parks += polys(e)
    elif t.get("landuse") in ("grass","forest","meadow") or t.get("natural") in ("wood","grassland","scrub"): grass += polys(e)
    elif t.get("leisure") in ("pitch","playground","stadium"): pitch += polys(e)
    elif t.get("place") == "square" or t.get("area:highway"): plaza += polys(e)
    if t.get("landuse") in ("construction","railway","religious","military") or t.get("leisure") in ("pitch","stadium"): noFill += polys(e)
waterU = unary_union(water).buffer(0.5).buffer(-0.5)
river = max(waterU.geoms, key=lambda p: p.area); print("river km2", river.area/1e6)
greenU = unary_union(parks+grass)

# ---------- bridge and ramp heights ----------
HL = {1:9,2:15.5,3:22,4:28,5:34}
adj = collections.defaultdict(list); T = {}; ground = set()
for w in ways:
    if w.area: continue
    for a, b in zip(w.n, w.n[1:]):
        d = math.dist(pos[a], pos[b]); adj[a].append((b,d)); adj[b].append((a,d))
prepare(river)
overR = set()
for w in ways:
    if w.area: continue
    big = w.c <= 5 or w.c in (12,14)
    crossing = w.br and w.c <= 6 and LineString(w.p).intersection(river).length > 150
    for n in w.n:
        if w.br:
            h = 46 if crossing else HL.get(int(w.layer), 9 if w.layer < 1 else 34)
            if w.c > 5 and w.c not in (12,14): h = 5
            if w.c in (12,14): h = min(h, 6.2*max(1,w.layer))
            T[n] = max(T.get(n,0), h)
            if crossing: overR.add(n)
        elif w.c != 14: ground.add(n)
        elif n not in T: T[n] = 0 if w.layer < 1 else 6
# raise long approaches to the big river bridges
R = {n:46.0 for n in overR}; q = [(-46.0,n) for n in overR]; heapq.heapify(q)
while q:
    h, n = heapq.heappop(q); h = -h
    if h < R.get(n,0): continue
    for m, d in adj[n]:
        k = h - 0.045*d
        if k > 6 and m in T and m not in ground and k > R.get(m,0): R[m] = k; heapq.heappush(q,(-k,m))
# Decks keep clear of the streets they cross. The map often stops calling a slip road a bridge just past a crossing, and a plain slope
# limit would then bring it down in the middle of the street below. Give every crossing its own node with a least height, let slip roads
# stay up beyond the mapped end of the bridge, and where there is truly no room to come down, make the crossing level.
LINK = {0,1,3,5,7}; use_ = collections.defaultdict(set)
for w in ways:
    if not w.area:
        for n in w.n: use_[n].add((w.c,w.br))
hard = {n for n in ground if any(c not in LINK and not br for c,br in use_[n])}
elev = {n for n in pos if n in T and n not in ground}
cand = [w for w in ways if not w.area and any(n in elev for n in w.n)]; STEEP = {12:.42,14:.55,11:.18,13:.18}; low_ = [w for w in ways if not w.area and w.c <= 9 and not w.br and any(c not in LINK for c,_ in use_[w.n[0]]|use_[w.n[-1]]|{(w.c,0)})]
soft = [w for w in ways if not w.area and w.c in LINK and not w.br and w not in cand and any(n in {m for c in cand for m in c.n} for n in w.n)]
lowT = STRtree([LineString(w.p) for w in low_]); need = {}; newid = -1
for w in cand+soft:
    i = 0
    while i < len(w.n)-1:
        a,b = w.p[i],w.p[i+1]; seg = LineString([a,b]); hits = []
        for j in lowT.query(seg):
            f = low_[j]
            if f is w or w.n[i] in f.n or w.n[i+1] in f.n: continue
            X = seg.intersection(LineString(f.p))
            for q in ([X] if X.geom_type == "Point" else list(getattr(X,"geoms",[]))):
                if q.geom_type == "Point": hits.append((seg.project(q),f.w/2+w.w*.35))
        L_ = seg.length; hits.sort(); ins = []
        for d,r in hits:
            for k in (d-r,d,d+r):
                if 1.5 < k < L_-1.5 and all(abs(k-e) > 3 for e in ins): ins.append(k)
        ins.sort(); pts = [seg.interpolate(k) for k in ins]
        for q in pts: n = newid; newid -= 1; pos[n] = (q.x,q.y); i += 1; w.n = w.n[:i]+[n]+w.n[i:]; w.p = w.p[:i]+[(q.x,q.y)]+w.p[i:]; T[n] = max(T.get(w.n[i-1],0),T.get(w.n[i+1],0)); (ground.add(n) if not w.br else None)
        for m in w.n[max(0,i-len(pts)):i+2]:
            if any(abs(math.dist(a,pos[m])-d) <= r+1 for d,r in hits): need[m] = max(need.get(m,(0,0)),(5.9 if w.c <= 8 else 5.3,STEEP.get(w.c,.105)))
        i += 1
need = {n:v for n,v in need.items() if n not in hard}; print("clearances", len(need), "new nodes", -newid-1)
adj.clear()
for w in ways:
    if w.area: continue
    for a,b in zip(w.n,w.n[1:]): d = math.dist(pos[a],pos[b]); adj[a].append((b,d)); adj[b].append((a,d))
def reach(n):   # metres along the road to the nearest place that has to be at street level
    q = [(0.,n)]; seen = {n:0.}
    while q:
        d,m = heapq.heappop(q)
        if m in hard: return d
        if d > 130: return d
        for k,l in adj[m]:
            if d+l < seen.get(k,1e9): seen[k] = d+l; heapq.heappush(q,(d+l,k))
    return 999.
LOW = {}; level = 0
LEVEL = set()
for n,(v,smax) in need.items():
    d = reach(n)
    if v/max(d,1) > smax: LEVEL.add(n)
for n in LEVEL: hard.add(n)
for n,(v,smax) in need.items():
    d = reach(n)
    if n in LEVEL or v/max(d,1) > smax: ground.add(n); hard.add(n); LEVEL.add(n); T.pop(n,None); level += 1; continue
    sl = max(.07,min(smax,v/d)); q = [(-v,n)]
    while q:
        h,m = heapq.heappop(q); h = -h
        if m in hard or h <= LOW.get(m,0): continue
        LOW[m] = h
        for k,l in adj[m]:
            if h-sl*l > .05: heapq.heappush(q,(-(h-sl*l),k))
print("made level", level, "raised", len(LOW)); ground = {n for n in ground if n not in LOW or n in LEVEL}
for n in LEVEL: LOW.pop(n,None)
H = {n: (0.0 if n in ground else max(T.get(n,0), R.get(n,0))) for n in pos}
q = [(h,n) for n,h in H.items()]; heapq.heapify(q)
while q:
    h, n = heapq.heappop(q)
    if h > H[n]: continue
    for m, d in adj[n]:
        k = h + 0.062*d
        if k < H[m]: H[m] = k; heapq.heappush(q,(k,m))
for n,v in LOW.items(): H[n] = max(H[n],v)
strips = []; flat = []
for w in ways:
    hs = [H[n] for n in w.n]
    if (max(hs) > 0.05 or w.br) and not w.area:
        pts = []
        for (a,b,ha,hb) in zip(w.p, w.p[1:], hs, hs[1:]):
            k = max(1, int(math.dist(a,b)//14))
            for i in range(k): f = i/k; pts.append((a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f, ha+(hb-ha)*f))
        pts.append((*w.p[-1], hs[-1]))
        h = np.array([p[2] for p in pts])
        for _ in range(4):
            if len(h) > 4: h[1:-1] = h[1:-1]*.5 + (h[:-2]+h[2:])*.25
        # cap by the slope limit within the way itself (peak in the middle of short bridges)
        s = np.r_[0, np.cumsum([math.dist(a[:2],b[:2]) for a,b in zip(pts,pts[1:])])]
        if w.br and len(h) > 1:
            lim = np.minimum(h[0]+.062*s, h[-1]+.062*(s[-1]-s)); tgt = max(T.get(n,0) for n in w.n) if w.c not in (0,1) else None
            if tgt: h = np.minimum(np.maximum(h, np.minimum(lim, tgt*0.8)), lim)
        if any(n in LOW for n in w.n):   # smoothing may not eat into the clearance
            S_ = np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(w.p,w.p[1:])])]; h = np.maximum(h,np.interp(s*S_[-1]/max(s[-1],1e-6),S_,[LOW.get(n,0) for n in w.n])-.15)
        lv = [i for i,n in enumerate(w.n) if n in LEVEL]
        if lv: S_ = np.r_[0,np.cumsum([math.dist(a,b) for a,b in zip(w.p,w.p[1:])])]; q_ = s*S_[-1]/max(s[-1],1e-6); h = np.min([h]+[np.maximum(0,.09*(np.abs(q_-S_[i])-w.w*.2)) for i in lv],axis=0)
        w.s3 = [(p[0],p[1],float(z)) for p,z in zip(pts,h)]; strips.append(w)
    else: flat.append(w)
print("strips", len(strips), "flat", len(flat), "maxH", max(max(p[2] for p in w.s3) for w in strips))
def low_decks():
    """Count places where a deck hangs too low over a street (or a street runs into the side of a ramp)."""
    Q = [(w,a,b) for w in strips for a,b in zip(w.s3,w.s3[1:]) if math.dist(a[:2],b[:2]) > .1]; T_ = STRtree([LineString([a[:2],b[:2]]) for _,a,b in Q]); out = []; clear = 0
    for f in flat:
        if f.area or f.c > 9 or f.c < 2: continue
        for a,b in zip(f.p,f.p[1:]):
            l = LineString([a,b])
            for j in T_.query(l):
                X = l.intersection(T_.geometries[j])
                if X.geom_type != "Point": continue
                w,u,v = Q[j]; t = T_.geometries[j]; k = t.project(X)/t.length; h = u[2]+(v[2]-u[2])*k
                if h >= 4.4: clear += 1
                elif h > .35: out.append((f.name,f.c,w.c,w.name,round(h,1),round(X.x),round(X.y),w))
    print("street crossings clear", clear, "too low", len(out), collections.Counter(o[2] for o in out)); return out
bad_ = low_decks(); drop = {id(o[7]) for o in bad_ if o[2] >= 11}   # the last few footbridges with no room to climb become plain paths
if drop:
    for w in [w for w in strips if id(w) in drop]:
        strips.remove(w); w.br = False; flat.append(w)
        for n in w.n: H[n] = 0.
    bad_ = low_decks()
if os.environ.get("QUICK"): [print(b[:7]) for b in sorted(bad_,key=lambda o:o[2])[:int(os.environ["QUICK"])]]; sys.exit()

# ---------- asphalt / paving polygons ----------
asph, paved = [], []
for w in flat:
    g = Polygon(w.p).buffer(0) if w.area else LineString(w.p).buffer(w.w/2, cap_style="round", quad_segs=3)
    if g.is_empty: continue
    (asph if w.c <= 10 else paved).append((g, w))
for w in strips:   # the first metres of a ramp still need ground under them
    low = [p for p in w.s3 if p[2] < .2]
    if len(low) > 1 and w.c <= 10: asph.append((LineString([p[:2] for p in low]).buffer(w.w/2, cap_style="flat"), w))
# roads that are not bridges must never fall into mapped water
waterU = waterU.difference(unary_union([g for g,w in asph+paved if w.c <= 11 and not w.br]).buffer(1.2))
asphU = unary_union([g for g,_ in asph]).buffer(5, quad_segs=4).buffer(-5, quad_segs=4).difference(waterU)
asphT = STRtree([g for g,_ in asph])
print("asphalt km2", asphU.area/1e6)

# ---------- buildings ----------
KNOWN = {"中银大厦":258,"恒生银行大厦":203,"交银金融大厦":265,"新上海国际大厦":168,"金穗大厦":138,"国家开发银行大厦":160,"渣打银行大厦":135,"未来资产大厦":180,"中国平安金融大厦":170,
 "浦东发展银行大厦":150,"中国保险大厦":196,"中国民生银行大厦":152,"正大广场":50,"华能联合大厦":188,"上海证券交易所":109,"上海银行大厦":230,"汇亚大厦":155,"世界金融大厦":189,"华夏银行大厦":150,
 "世纪金融大厦":150,"国际饭店":84,"上海大剧院":40,"上海博物馆":29,"上海展览中心":28,"中华艺术宫":63,"上海当代艺术博物馆":50,"上海火车站":24,"浦东海关大楼":110,"联谊大厦":107,"上海世博展览馆":24}
CUSTOM = {"东方明珠电视塔":1,"上海中心大厦":2,"上海环球金融中心":3,"金茂大厦":4,"上海海关":5,"和平饭店":6,"上海展览中心":8}
raw = []; marks = {}
for e in load("buildings"):
    t = e.get("tags", {})
    for p in polys(e):
        raw.append([p, t, "building:part" in t and "building" not in t])
        k = CUSTOM.get(t.get("name")); 
        if k: marks[k] = p
custZones = unary_union([marks[k].buffer(6) for k in (1,2,3,4) if k in marks])
parts = [r for r in raw if r[2]]; partT = STRtree([r[0] for r in parts])
import buildings
whole = [r for r in raw if not r[2] and buildings.SOLO.get(r[1].get("name")) in (11,12,13,17,19,21,23)]; wholeU = unary_union([r[0].buffer(1) for r in whole]); prepare(wholeU)
B = []
for p, t, ispart in raw:
    if ispart and wholeU.contains(p.representative_point()): continue
    if not ispart and any(r[0] is p for r in whole): B.append([p, t, ispart]); continue
    if wholeU.contains(p): continue
    if p.centroid.within(custZones): continue
    if not ispart and p.area > 100:
        cover = sum(parts[i][0].intersection(p).area for i in partT.query(p) if parts[i][0].within(p.buffer(2)))
        if cover > p.area*.6: continue
    B.append([p, t, ispart])
roadsB = [LineString(w.p) for w in flat if w.c <= 8]; roadBT = STRtree(roadsB); roadBW = [w for w in flat if w.c <= 8]
prepare(asphU); prepare(waterU)
res = []
import buildings
res = buildings.build(B, asphU, waterU, CUSTOM); seedOf = buildings.seeds(res, asphU)
bt = STRtree([r[0] for r in res])

# ---------- write buildings ----------
shopW = [w for w in flat if (w.c <= 8 or w.c == 11) and not w.area]; shopL = [LineString(w.p) for w in shopW]; shopT = STRtree(shopL)
def ring(p):
    c = list(p.exterior.coords)[:-1]
    return c if p.exterior.is_ccw else c[::-1]
out = bytearray(); names = []; cnt = 0
for (p, s, h, mh, nm, cu), seed in zip(res, seedOf):
    c = ring(p)
    if len(c) > 250 or len(c) < 3: continue
    cx, cy = c[0]; fl = []
    for a, b in zip(c, c[1:]+c[:1]):
        L = math.dist(a,b); m = Point((a[0]+b[0])/2+(b[1]-a[1])/L*7, (a[1]+b[1])/2-(b[0]-a[0])/L*7) if L > .1 else None
        f = 0
        if L > 4 and mh < 1:
            k = shopT.nearest(m); d = shopL[k].distance(m); w = shopW[k]
            if d < w.w/2+(16 if w.c == 11 else 9): f = 1 if w.c <= 6 or w.c == 11 or random.Random(int(k)).random() < .55 else 2
        fl.append(f)
    off = [(round((x-cx)*50), round((y-cy)*50)) for x,y in c]
    if any(abs(v) > 32700 for o in off for v in o): continue
    out += struct.pack("<iiHHBBBB", round((cx-X0)*100), round((cy-Y0)*100), min(65535,round(h*20)), round(mh*20), s, len(c), cu, seed)
    out += b"".join(struct.pack("<hh",*o) for o in off) + bytes(fl)
    out += b"\0"*((4-len(fl)%4)%4); cnt += 1
open(OUT+"/buildings.bin","wb").write(struct.pack("<I",cnt)+out); print("buildings.bin", len(out)//1024, "KB", cnt)

# ---------- strips (bridges, ramps, elevated roads) ----------
deg = collections.Counter(n for w in strips for n in (w.n[0], w.n[-1]))
dirs = collections.defaultdict(list)
for w in strips:
    a, b = w.s3[0], w.s3[1]; dirs[w.n[0]].append((b[0]-a[0], b[1]-a[1], 1)); a, b = w.s3[-2], w.s3[-1]; dirs[w.n[-1]].append((b[0]-a[0], b[1]-a[1], -1))
def jdir(n):
    d = dirs[n]
    if len(d) != 2: return None
    v = [(x/math.hypot(x,y), y/math.hypot(x,y)) for x,y,_ in d]
    dot = v[0][0]*v[1][0]+v[0][1]*v[1][1]; sg = 1 if dot > 0 else -1
    return None if abs(dot) < .5 else (v[0][0]+sg*v[1][0], v[0][1]+sg*v[1][1])
sb = bytearray(); cols = bytearray(); nc = 0
for w in strips:
    s = w.s3; d0 = jdir(w.n[0]); d1 = jdir(w.n[-1])
    enc = lambda d: 255 if d is None else int((math.atan2(d[1],d[0])%math.pi)/math.pi*250)
    joinA = 1 if deg[w.n[0]] >= 2 else 0; joinB = 1 if deg[w.n[-1]] >= 2 else 0
    sb += struct.pack("<HHBBBB", len(s), round(w.w*100), w.c, joinA|joinB<<1|(4 if w.one else 0), enc(d0), enc(d1))
    for x,y,z in s: sb += struct.pack("<iiH", round((x-X0)*100), round((y-Y0)*100), round(z*100))
    if w.c <= 5:
        l = LineString([p[:2] for p in s]); D = 14.
        while D < l.length-6:
            P = l.interpolate(D); Q = l.interpolate(D+1); z = float(np.interp(D, np.r_[0,np.cumsum([math.dist(a[:2],b[:2]) for a,b in zip(s,s[1:])])], [p[2] for p in s]))
            if z > 5 and not waterU.contains(P):
                an = math.atan2(Q.y-P.y, Q.x-P.x)
                bad = lambda o: asphU.contains(Point(P.x-math.sin(an)*o, P.y+math.cos(an)*o).buffer(1.0))
                opts = [0] if not bad(0) else [o for o in (-w.w/2+1.2, w.w/2-1.2) if not bad(o)]
                for o in opts: cols += struct.pack("<iiHhBBH", round((P.x-math.sin(an)*o-X0)*100), round((P.y+math.cos(an)*o-Y0)*100), round(z*100), round(an*10000), min(255,round(w.w*8)), 1 if o else 0, 0); nc += 1
            D += 30
open(OUT+"/strips.bin","wb").write(struct.pack("<II",len(strips),nc)+sb+cols); print("strips", len(sb)//1024, "cols", nc)

# ---------- street graph for navigation, names, traffic ----------
nm = {}; nid = {}; gb = bytearray(); pb = bytearray(); gw = 0
def nidx(n):
    if n not in nid: nid[n] = len(nid); x,y = pos[n]; pb.extend(struct.pack("<iiH", round((x-X0)*100), round((y-Y0)*100), round(max(0,H[n])*100)))
    return nid[n]
for w in ways:
    if w.area or len(w.n) > 255: continue
    k = nm.setdefault((w.name,w.en), len(nm))
    gb += struct.pack("<HBBBB", k, w.c, 1 if w.one else 0, len(w.n), min(255,round(w.w*8))) + b"".join(struct.pack("<I", nidx(n)) for n in w.n); gw += 1
import json as J
J.dump([list(k) for k in nm], open(OUT+"/names.json","w"), ensure_ascii=False, separators=(",",":"))
sig = bytearray(); ns = 0
for e in load("points"):
    t = e.get("tags", {})
    if e["type"] == "node" and (t.get("highway") == "traffic_signals"):
        x,y = pr(e["lon"],e["lat"]); sig += struct.pack("<ii", round((x-X0)*100), round((y-Y0)*100)); ns += 1
open(OUT+"/graph.bin","wb").write(struct.pack("<III",len(nid),gw,ns)+pb+gb+sig); print("graph", len(nid), gw, ns)

# ---------- intersections, crossings ----------
use = collections.defaultdict(list)
for w in flat:
    if w.c <= 8 and not w.area:
        for i,n in enumerate(w.n): use[n].append((w,i))
JN = {n: u for n,u in use.items() if sum((1 if i in (0,len(w.n)-1) else 2) for w,i in u) >= 3}
jr = {n: max(w.w for w,_ in u)/2 for n,u in JN.items()}
zebra, stops = [], []
for n, u in JN.items():
    for w, i in u:
        for sg in (1,-1):
            pts = w.p[i:] if sg == 1 else w.p[:i+1][::-1]
            if len(pts) < 2 or w.c > 8: continue
            others = [o for o,_ in u if o is not w]
            cross = max([o.w for o in others if o.name != w.name or not o.name] or [0])
            if cross < 6: continue
            l = LineString(pts); D = cross/2+4.2
            if l.length < D+7: continue
            a = l.interpolate(D); b = l.interpolate(D+1); an = math.atan2(b.y-a.y, b.x-a.x)
            zebra.append((a.x,a.y,an,w.w,w.c,w)); 
            inbound = (sg == -1) if w.one else True
            if inbound: stops.append((a.x+math.cos(an)*4.2, a.y+math.sin(an)*4.2, an, w.w, w.one))
zT = STRtree([Point(z[0],z[1]) for z in zebra]); keep = []
for k,z in enumerate(zebra):
    p = Point(z[0],z[1]); bad = False
    for q in asphT.query(p):
        g,o = asph[q]
        if o is not z[5] and o.name != z[5].name and o.c <= 9 and g.contains(p): bad = True; break
    keep.append(not bad)
used = set()
for k in sorted(range(len(zebra)), key=lambda k: -zebra[k][3]):   # one crossing per corner: the widest wins
    if not keep[k]: continue
    z = zebra[k]; clash = [q for q in zT.query(Point(z[0],z[1]).buffer(8)) if q in used and math.dist(zebra[q][:2],z[:2]) < 7.5]
    if any(abs(math.sin(zebra[q][2]-z[2])) > .3 or math.dist(zebra[q][:2],z[:2]) < 3.2 for q in clash): keep[k] = False
    else: used.add(k)
jzone = unary_union([Point(pos[n]).buffer(jr[n]+7.5) for n in JN]); prepare(jzone)
print("junctions", len(JN), "zebra", sum(keep))
def rect(x,y,an,l,w): 
    c,s = math.cos(an)*l/2, math.sin(an)*l/2; u,v = -math.sin(an)*w/2, math.cos(an)*w/2
    return [(x-c-u,y-s-v),(x+c-u,y+s-v),(x+c+u,y+s+v),(x-c+u,y-s+v)]
quads = []   # (points, colour)
for k,(x,y,an,ww,c,w) in enumerate(zebra):
    if not keep[k]: continue
    n = int((ww-.8)//.95); 
    for i in range(n):
        o = (i-(n-1)/2)*.95; quads.append((rect(x-math.sin(an)*o, y+math.cos(an)*o, an, 3.6, .48), 0))
for x,y,an,ww,one in stops:
    if one: quads.append((rect(x,y,an,.35,ww-1),0))
    else: quads.append((rect(x+math.sin(an)*(-ww/4), y+math.cos(an)*ww/4, an, .35, ww/2-.6),0))
def dash(l, off, a, on, gap, wd, col):
    if l.length < 5: return
    try: o = l.offset_curve(off) if off else l
    except Exception: return
    if o.is_empty: return
    for g in (o.geoms if hasattr(o,"geoms") else [o]):
        s = a
        while s < g.length-.5:
            e = min(g.length, s+(on or 12)); P = g.interpolate(s); Q = g.interpolate(e); L = math.dist((P.x,P.y),(Q.x,Q.y))
            if L > .4: quads.append((rect((P.x+Q.x)/2,(P.y+Q.y)/2,math.atan2(Q.y-P.y,Q.x-P.x),L+(0 if on else .05),wd),col))
            s = e+gap
for w in flat:
    if w.area or w.c > 8 or w.w < 6.5: continue
    l = LineString(w.p).difference(jzone)
    for g in (l.geoms if hasattr(l,"geoms") else [l]):
        if g.is_empty or g.length < 8: continue
        bike = 2.6 if w.c in (2,4) else 0
        if w.one:
            half = w.w/2; right = -half+.25; left = half-.35
            dash(g, left, 0, 0, 0, .14, 1)
            inner = w.w-bike-.6; n = max(1, round(inner/3.3))
            for i in range(1,n): dash(g, half-.3-inner*i/n, 2, 4, 6, .14, 0)
            if bike: dash(g, -half+bike, 0, 0, 0, .16, 0)
        else:
            if w.c <= 6: dash(g, .13, 0,0,0,.12,1); dash(g,-.13,0,0,0,.12,1)
            else: dash(g, 0, 2, 4, 6, .13, 1)
            inner = w.w/2-bike-.3; n = max(1, round(inner/3.3))
            for sd in (1,-1):
                for i in range(1,n): dash(g, sd*inner*i/n, 2, 4, 6, .14, 0)
                if bike: dash(g, sd*(w.w/2-bike), 0,0,0,.16,0)
qT = STRtree([Point(q[0][0]) for q in quads]); print("marking quads", len(quads))

# ---------- street furniture ----------
nuse = collections.Counter(n for w in flat if w.c <= 13 and not w.area for n in set(w.n))   # every side opening, lane and path
openU = unary_union([Point(pos[n]).buffer(6.5) for n,k in nuse.items() if k > 1]); prepare(openU); pathW = unary_union([g for g,w in paved if w.c in (12,13)]).buffer(.8); prepare(pathW)
props = []  # x,y,type,rot,scale : 0 plane tree,1 park tree,2 lamp,3 signal,4 railing(2m),5 bollard,6 bikes,7 bin,8 hedge/shrub,9 utility box
bpre = bt; occ = set()
def freeSpot(x,y,r):
    P = Point(x,y)
    if asphU.contains(P) or waterU.contains(P): return False
    if asphU.distance(P) < r*.5: return False
    return all(res[i][0].distance(P) > r for i in bt.query(P.buffer(r)))
def once(x,y,g):
    k = (int(x//g),int(y//g))
    if k in occ: return False
    occ.add(k); return True
for w in flat:
    if w.area or w.c > 9: continue
    l = LineString(w.p); fc = l.length > 1 and -4400 < w.p[0][0] < 1200 and -3600 < w.p[0][1] < 1500
    r = random.Random(w.id)
    for sd in ((1,-1) if not (w.one and w.c in (2,4)) else (-1,1)):
        treeStep = 7.5 if w.c in (2,4,6) else 8.5
        if r.random() > (.88 if fc else .75): treeStep = 0
        s = 5+r.random()*4; k = 0
        while s < l.length-4:
            P = l.interpolate(s); Q = l.interpolate(min(l.length,s+.5)); O = l.interpolate(max(0,s-.5)); an = math.atan2(Q.y-O.y,Q.x-O.x)
            o = sd*(w.w/2+1.15); x = P.x-math.sin(an)*o; y = P.y+math.cos(an)*o; k += 1
            inz = jzone.contains(P)
            lamp = k % 4 == 2
            if lamp and w.c <= 8 and freeSpot(x,y,.8) and once(x,y,9): props.append((x,y,2,an+(-math.pi/2 if sd>0 else math.pi/2),1))
            elif treeStep and not inz and freeSpot(x,y,1.6) and once(x,y,5): props.append((x,y,0,r.random()*6.28,r.uniform(.8,1.12)))
            s += treeStep or 8.
    # white railings that split cars from bikes on main roads
    if w.c in (2,4):
        g = l.difference(jzone).difference(openU)
        for m in (g.geoms if hasattr(g,"geoms") else [g]):
            if m.is_empty or m.length < 24 or r.random() < .45: continue
            for sd in ((-1,) if w.one else (1,-1)):
                try: oc = m.offset_curve(sd*(w.w/2-2.6))
                except Exception: continue
                for q in (oc.geoms if hasattr(oc,"geoms") else [oc]):
                    s = 5
                    while s < q.length-7:
                        P = q.interpolate(s); Q = q.interpolate(s+2); props.append(((P.x+Q.x)/2,(P.y+Q.y)/2,4,math.atan2(Q.y-P.y,Q.x-P.x),1)); s += 2
    if w.c <= 8 and l.length > 30:
        for _ in range(int(l.length//70)+1):
            s = r.uniform(8,l.length-8); P = l.interpolate(s); Q = l.interpolate(s+.5); an = math.atan2(Q.y-P.y,Q.x-P.x); sd = r.choice((1,-1)); o = sd*(w.w/2+1.7)
            x,y = P.x-math.sin(an)*o, P.y+math.cos(an)*o
            if not jzone.contains(P) and freeSpot(x,y,1.2):
                ty = r.choice([6,6,6,7,9])
                if ty == 6:
                    for i in range(r.randint(3,11)):
                        X,Y = x+math.cos(an)*i*.62, y+math.sin(an)*i*.62
                        if freeSpot(X,Y,.8): props.append((X,Y,6,an+math.pi/2+r.uniform(-.13,.13),1))
                else: props.append((x,y,ty,an+(0 if sd>0 else math.pi),1))
# compound walls and railings where a block is open to the pavement
pedAll = unary_union([g for g,w in paved if w.c == 11]+plaza+parks).buffer(1); prepare(pedAll); wallT = 0; quay = river.buffer(150); prepare(quay)
for w in flat:
    if w.area or w.c > 9 or w.c < 2: continue
    l = LineString(w.p); r = random.Random(w.id+5)
    for sd in (1,-1):
        if r.random() < .16: continue
        s = 6.; o = sd*(w.w/2+(4.75 if w.c <= 6 else 3.35))
        while s < l.length-6:
            P = l.interpolate(s); A = l.interpolate(s-2); C_ = l.interpolate(s+2); an = math.atan2(C_.y-A.y, C_.x-A.x); f = lambda a,k: (P.x-math.sin(an)*(o+k*sd)+math.cos(an)*a, P.y+math.cos(an)*(o+k*sd)+math.sin(an)*a); s += 4.
            c = Point(f(0,0)); 
            if abs(math.dist((A.x,A.y),(C_.x,C_.y))-4) > .04 or jzone.contains(P) or pedAll.contains(c) or quay.contains(c) or pathW.intersects(LineString([f(-2,0),f(2,0)])): continue
            if any(asphU.contains(Point(f(a,k))) or waterU.contains(Point(f(a,k))) for a in (-2.6,0,2.6) for k in (-.6,1.5)): continue
            if any(res[i][0].distance(c) < 2.9 for i in bt.query(c.buffer(3))): continue
            props.append((c.x,c.y,5,an+(0 if sd>0 else math.pi),1)); wallT += 1
            if r.random() < .8:
                q = f(r.uniform(-1,1),1.35)
                if freeSpot(*q,1.0): props.append((*q,8 if r.random() < .8 else 1,r.random()*6.28,r.uniform(.75,1.05)))
print("wall panels", wallT)
for z,k in zip(zebra,keep):
    if not k or z[4] > 6: continue
    x,y,an,ww = z[:4]; o = ww/2+1.; X,Y = x-math.sin(an)*o, y+math.cos(an)*o
    if freeSpot(X,Y,.5) and once(X,Y,8): props.append((X,Y,3,an,1))   # replaced by signals.py
footU = unary_union([g for g,_ in paved]); prepare(footU)
for g in parks+grass:
    r = random.Random(int(g.area)); x0,y0,x1,y1 = g.bounds; prepare(g); n = min(4000,int(g.area/(62 if g.area > 3000 else 45)))
    for _ in range(n):
        x,y = r.uniform(x0,x1), r.uniform(y0,y1); P = Point(x,y)
        if g.contains(P) and not footU.contains(P) and freeSpot(x,y,2.2) and once(x,y,4.5): props.append((x,y,1 if r.random() < .72 else 8,r.random()*6.28,r.uniform(.7,1.2)))
# greenery between residential buildings
for i in range(0, len(res)):
    p,s = res[i][:2]
    if s not in (1,2,6): continue
    r = random.Random(i); q = p.buffer(5).exterior
    for _ in range(int(q.length//26)):
        P = q.interpolate(r.uniform(0,q.length))
        if freeSpot(P.x,P.y,2.4) and once(P.x,P.y,5): props.append((P.x,P.y,1 if r.random() < .55 else 8,r.random()*6.28,r.uniform(.5,.85)))
print("props", collections.Counter(p[2] for p in props))
pcell = collections.defaultdict(list)
for p in props:
    i,j = int((p[0]-X0)//TS), int((p[1]-Y0)//TS)
    if 0 <= i < NX and 0 <= j < NY: pcell[i,j].append(p)

# ---------- ground tiles ----------
swU = unary_union([LineString(w.p).buffer(w.w/2+(4.6 if w.c <= 6 else 3.2 if w.c <= 8 else 1.6), quad_segs=3) for w in flat if w.c <= 9 and not w.area])
pedU = unary_union([g for g,w in paved if w.c == 11]+plaza)
pathU = unary_union([g for g,w in paved if w.c != 11])
layerSrc = dict(asph=asphU, sw=swU, ped=pedU, path=pathU, green=greenU, pitch=unary_union(pitch) if pitch else Polygon(), water=waterU)
def cut0(a,b):
    try: return a.intersection(b)
    except Exception: return shapely.intersection(a.buffer(0),b,grid_size=.01)
def cells(g):
    """Pre-split big unions by tile so each tile only handles its own geometry."""
    out = {}
    gs = list(g.geoms) if hasattr(g,"geoms") else [g]
    def rec(q, i0,i1,j0,j1):
        if q.is_empty: return
        if i1-i0 == 1 and j1-j0 == 1: out.setdefault((i0,j0),[]).append(q); return
        if i1-i0 >= j1-j0:
            m = (i0+i1)//2; a,b = (i0,m,j0,j1),(m,i1,j0,j1)
        else:
            m = (j0+j1)//2; a,b = (i0,i1,j0,m),(i0,i1,m,j1)
        for c in (a,b): rec(cut0(q,box(X0+c[0]*TS,Y0+c[2]*TS,X0+c[1]*TS,Y0+c[3]*TS)), *c)
    for q in gs:
        x0,y0,x1,y1 = q.bounds
        rec(q, max(0,int((x0-X0)//TS)), min(NX,int((x1-X0)//TS)+1), max(0,int((y0-Y0)//TS)), min(NY,int((y1-Y0)//TS)+1))
    return {k: unary_union(v) for k,v in out.items()}
C = {k: cells(v) for k,v in layerSrc.items()}; print("split done", flush=True)
E0 = Polygon()
import shapely
def _safe(op):
    def f(a,b):
        try: return op(a,b)
        except Exception: return op(shapely.set_precision(a.buffer(0),.01), shapely.set_precision(b.buffer(0),.01), grid_size=.01)
    return f
sub, cut = _safe(shapely.difference), _safe(shapely.intersection)
def polysOf(g): return [q for q in (g.geoms if hasattr(g,"geoms") else [g]) if q.geom_type == "Polygon" and q.area > .05]
def tile(ij):
    i,j = ij; ox,oy = X0+i*TS, Y0+j*TS; b = box(ox,oy,ox+TS,oy+TS); g = {k: C[k].get(ij,E0) for k in C}
    a = g["asph"]; wt = g["water"]; rest = sub(sub(b,a),wt)
    ped = cut(g["ped"],rest); rest = sub(rest,ped)
    sw = cut(g["sw"],rest); rest = sub(rest,sw)
    path = cut(g["path"],rest); rest = sub(rest,path)
    gr = cut(g["green"],rest); rest = sub(rest,gr); pt = cut(g["pitch"],rest); rest = sub(rest,pt)
    V = []; I = []; K = []
    q16 = lambda x,o: max(0,min(65535,round((x-o)/TS*65535)))
    for kind, geo in ((0,a),(1,sw),(2,gr),(3,rest),(4,ped),(1,path),(5,pt)):
        for p in polysOf(geo.simplify(.04) if kind else geo.simplify(.03)):
            rs = [np.array(r.coords)[:-1] for r in [p.exterior,*p.interiors]]; v = np.concatenate(rs); e = np.cumsum([len(r) for r in rs])
            t = earcut.triangulate_float64(v, e.astype(np.uint32)); o = len(V)
            V += [(q16(x,ox),q16(y,oy)) for x,y in v]; K += [kind]*len(v)
            t = t.reshape(-1,3); A,Bb,Cc = v[t[:,0]],v[t[:,1]],v[t[:,2]]
            cr = (Bb[:,0]-A[:,0])*(Cc[:,1]-A[:,1])-(Bb[:,1]-A[:,1])*(Cc[:,0]-A[:,0]); t[cr<0] = t[cr<0][:,::-1]
            I += (t+o).ravel().tolist()
    # kerbs (asphalt edge) and river walls (water edge) as directed segments; left side is the low side
    seg = []
    for kind, geo in ((0,a),(1,wt)):
        for p in polysOf(geo.simplify(.03 if not kind else .3)):
            for r in [p.exterior,*p.interiors]:
                c = list(r.coords); ccw = r.is_ccw; c = c if ccw == (r is p.exterior) or (ccw and r is p.exterior) else c[::-1]
                if r is not p.exterior and r.is_ccw: c = list(r.coords)[::-1]
                elif r is not p.exterior: c = list(r.coords)
                for A,Bb in zip(c,c[1:]):
                    onb = any(abs(A[k]-e)<.05 and abs(Bb[k]-e)<.05 for k,e in ((0,ox),(0,ox+TS),(1,oy),(1,oy+TS)))
                    if not onb and math.dist(A,Bb) > .03: seg.append((q16(A[0],ox),q16(A[1],oy),q16(Bb[0],ox),q16(Bb[1],oy),kind))
    mk = [quads[k] for k in qT.query(b) ]
    mk = [q for q in mk if ox <= q[0][0][0] < ox+TS and oy <= q[0][0][1] < oy+TS]
    pr_ = pcell.get(ij, [])
    d = struct.pack("<IIIII", len(V), len(I), len(seg), len(mk), len(pr_))
    d += np.array(V,np.uint16).tobytes()+np.array(I,np.uint32).tobytes()+bytes(K)+b"\0"*((4-len(K)%4)%4)
    d += b"".join(struct.pack("<HHHHI",*s) for s in seg)
    d += b"".join(np.array([[round((x-ox)*100),round((y-oy)*100)] for x,y in q[0]],np.int32).astype(np.int32).tobytes()+struct.pack("<I",q[1]) for q in mk)
    d += b"".join(struct.pack("<HHBBBB",q16(x,ox),q16(y,oy),t,int(r%(2*math.pi)/(2*math.pi)*255),min(255,int(s*150)),0) for x,y,t,r,s in pr_)
    import gzip as gz
    open(f"{OUT}/t/{i}_{j}.bin","wb").write(gz.compress(d,9)); return len(V), len(d)
if __name__ == "__main__":
    pickle.dump(([(r[0],r[1],r[2],r[3]) for r in res], waterU), open("/home/claude/w/bake/res.pkl","wb"))
    with Pool(2) as P: S_ = P.map(tile, [(i,j) for i in range(NX) for j in range(NY)], chunksize=8)
    print("tiles", len(S_), "verts", sum(s[0] for s in S_), "bytes", sum(s[1] for s in S_)//1024)
    J.dump(dict(x0=X0,y0=Y0,x1=X1,y1=Y1,ts=TS,nx=NX,ny=NY,lat0=LAT0,lon0=LON0,kx=KX,ky=KY,marks={k:[round(v.centroid.x,1),round(v.centroid.y,1)] for k,v in marks.items()}), open(OUT+"/meta.json","w"))
    import gzip as gz
    for f in ("buildings","strips","graph"): d = open(f"{OUT}/{f}.bin","rb").read(); open(f"{OUT}/{f}.bin","wb").write(gz.compress(d,9))
