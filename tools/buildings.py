"""Every building in the game comes from mapped footprints: OpenStreetMap first (names, types, sometimes heights), then 3D-GloBFP
(satellite-traced parts with an estimated height each, CC BY 4.0) wherever OSM has nothing. Nothing is invented any more."""
import gzip, json, math, random, collections, re, numpy as np
from shapely.geometry import shape, Point, Polygon, box
from shapely.ops import unary_union
from shapely import STRtree, affinity, prepare
from osm import KX, KY, LON0, LAT0, X0, Y0, X1, Y1, load, polys, num
RAW = "/home/claude/w/rawb/raw/"; LJZ = (2550,800)
OLD = {"武康大楼","和平饭店南楼","大世界","上海邮政总局大楼","徐家汇圣依纳爵主教座堂","基督教沐恩堂","圣三一堂","兰心大戏院"}
FH = {9:3.75,0:3.15,1:2.95,2:2.95,3:3.9,4:4.1,5:4.3,6:3.7,7:5.,8:3.6}
CAL = ([5,8,10,13,16,20,25,33,40,50,62,80,95,110,140,175,200],[4.5,6.6,7.6,9.6,12.4,18,23.5,32,41,53,66,98,122,150,180,220,255])   # estimate -> true, fitted on tagged buildings
def parts(p): return [q for q in (p.geoms if hasattr(p,"geoms") else [p]) if q.geom_type == "Polygon"]
def simp(p, t=.45):
    q = p.simplify(t); return q if q.is_valid and not q.is_empty and q.geom_type == "Polygon" else p
def mrr(p):
    r = p.minimum_rotated_rectangle
    if r.geom_type != "Polygon": return 1,1,0
    c = list(r.exterior.coords); a = math.dist(c[0],c[1]); b = math.dist(c[1],c[2]); return max(a,b),min(a,b),p.area/max(1,r.area)
def glob():
    out = []
    for f in json.load(gzip.open(RAW+"globfp.geojson.gz"))["features"]:
        g = affinity.affine_transform(shape(f["geometry"]),[KX,0,0,KY,-LON0*KX,-LAT0*KY]); g = g if g.is_valid else g.buffer(0)
        for q in parts(g):
            if q.area > 13 and X0 < q.centroid.x < X1 and Y0 < q.centroid.y < Y1: out.append([Polygon(q.exterior),f["properties"]["Height"]])
    return out
def align(G, O):
    """The satellite outlines sit a few metres off, differently from place to place. Vote for the local shift against OSM and undo it."""
    pts = [(g.centroid.x,g.centroid.y,g.area) for g,_ in G]; T = STRtree([Point(x,y) for x,y,_ in pts]); V = collections.defaultdict(list); S = 320
    for p in O:
        if not 90 < p.area < 6000: continue
        c = p.centroid
        for i in T.query(c.buffer(19)):
            x,y,a = pts[i]
            if .72 < a/p.area < 1.38 and math.dist((x,y),(c.x,c.y)) < 19: V[int(x//S),int(y//S)].append((x-c.x,y-c.y))
    F = {}
    for k in V:
        d = np.array([v for i in (-1,0,1) for j in (-1,0,1) for v in V.get((k[0]+i,k[1]+j),[])])
        if len(d) < 14: continue
        n = np.array([(np.hypot(*(d-q).T) < 2.2).sum() for q in d]); b = d[np.argmax(n)]; F[k] = (*d[np.hypot(*(d-b).T) < 2.5].mean(0),n.max())
    print("local shifts",len(F),"mean |shift| %.1f m"%np.mean([math.hypot(a,b) for a,b,_ in F.values()])); K = np.array([((k[0]+.5)*S,(k[1]+.5)*S) for k in F]); D = np.array([v[:2] for v in F.values()]); Wt = np.array([v[2] for v in F.values()],float)
    for q in G:
        c = q[0].centroid; w = Wt/((K[:,0]-c.x)**2+(K[:,1]-c.y)**2+150**2)**1.5; s = (D*w[:,None]).sum(0)/w.sum(); q[0] = affinity.translate(q[0],-s[0],-s[1])
    return G
KNOWN = {"中银大厦":258,"恒生银行大厦":203,"交银金融大厦":265,"新上海国际大厦":168,"金穗大厦":138,"国家开发银行大厦":160,"渣打银行大厦":135,"未来资产大厦":180,"中国平安金融大厦":170,"浦东发展银行大厦":150,"中国保险大厦":196,"中国民生银行大厦":152,"正大广场":50,"华能联合大厦":188,"上海证券交易所":109,"上海银行大厦":230,"汇亚大厦":155,"世界金融大厦":189,"华夏银行大厦":150,
 "世纪金融大厦":150,"国际饭店":84,"上海大剧院":40,"上海博物馆":29,"上海展览中心":28,"中华艺术宫":63,"上海当代艺术博物馆":50,"上海火车站":24,"浦东海关大楼":110,"联谊大厦":107,"上海世博展览馆":24,"武康大楼":31,"上海世茂广场":48,"上海浦东发展银行":27,"明天广场":46,"上海城市规划展示馆":43,"大世界":22,"上海邮政总局大楼":27,"上海大厦":77}
SOLO = {"上海浦东发展银行":10,"国际饭店":11,"上海博物馆":12,"上海大剧院":13,"上海城市规划展示馆":14,"大世界":15,"上海大厦":17,"上海邮政总局大楼":18,"明天广场":19,"上海世茂广场":21,"徐家汇圣依纳爵主教座堂":22,"中国银行大楼":23,"基督教沐恩堂":24}
def build(B, asphU, waterU, custom, noRoof=()):
    areas = load("areas"); res_, com_, cons = [], [], []
    for e in areas:
        l = e.get("tags",{}).get("landuse")
        if l == "residential": res_ += polys(e)
        elif l in ("commercial","retail","office"): com_ += polys(e)
        elif l in ("construction","brownfield"): cons += polys(e)
    Tr, Tc, Tk = STRtree(res_), STRtree(com_), STRtree(cons); has = lambda T,L,c: any(L[i].contains(c) for i in T.query(c))
    shops = json.load(open("../site/data/places.json"))["shops"]; Ts = STRtree([Point(a[0],-a[1]) for a in shops]); dens = lambda c,r=70: len(Ts.query(c.buffer(r)))
    old = Polygon([(700,300),(1250,300),(1750,0),(1900,-600),(1650,-1150),(900,-1250),(550,-900),(520,-300)])   # the walled city round Yu Garden
    G = align(glob(),[b[0] for b in B]); print("satellite parts",len(G)); Tg = STRtree([g for g,_ in G]); used = set(); out = []; st = collections.Counter()
    cal = lambda h: float(np.interp(h,*CAL)); snap = lambda h,s: max(1,round(h/FH[s]))*FH[s]
    from shapely.geometry import LineString
    from osm import line
    hw_ = unary_union([LineString(line(e)) for e in load("highways") if e["tags"].get("name") in ("淮海中路","陕西南路","茂名南路","南京西路","四川北路") and len(e["geometry"]) > 1])
    def style(p, h, t, nm=""):
        """0 lane house, 1 walk-up slab, 2 residential tower, 3 glass office, 4 commercial, 5 historic stone, 6 institutional, 7 shed, 8 Chinese timber hall"""
        c = p.centroid; x,y = c.x,c.y; L,D,f = mrr(p); A = p.area; k = t.get("building",""); bund = 560 < x < 1290 and 250 < y < 1480; ljz = math.dist((x,y),LJZ) < 1050 and x > 1880; r = has(Tr,res_,c); q = has(Tc,com_,c) or (not r and dens(c) > 9); home = k in ("apartments","residential","house","dormitory") or (r and not q)
        if (1190 < x < 1425 and -345 < y < -60 and h < 30) or (re.search("寺|庙|道观|白云观",nm) and h < 30) or t.get("religion") in ("buddhist","taoist"): return 8
        rn = random.Random(int(x*3.1+y*7.7)).random()
        if nm in OLD: return 5 if nm in ("上海邮政总局大楼","大世界") else 9
        if bund and 12 < h < 62 and A > 190: return 5 if rn < .74 else 9          # stone, or brick with stone dressings
        if 13 < h < 42 and A > 170 and ((40 < x < 1290 and 200 < y < 1750) or (-3900 < x < 500 and hw_.distance(c) < 42)) and rn < .62: return 5 if rn < .36 else 9
        if k in ("industrial","warehouse","transportation","roof","hut","shed","garage"): return 7
        if bund and h < 62: return 5 if A > 190 else 0
        if k in ("school","kindergarten","hospital","university","college"): return 6
        if h > 48: return 3 if ljz or k in ("office","commercial") or (not home and (q or A > 1000)) else 2
        if h > 24: return 2 if home or (L/D > 1.7 and D < 19 and not q) else 4
        if k in ("commercial","retail","office","hotel") and A > 260: return 4
        if h < 12.8 and (D < 17 or f < .7 or r or old.contains(c)): return 0
        if D < 17.5 and L/D > 1.35: return 1 if h > 12.8 else 0
        if A < 330: return 0 if h < 14.5 else 1
        return 4 if q or dens(c,45) > 3 else 1 if home else 6
    for p,t,isp in B:
        if t.get("building") == "roof" and not isp: continue
        nm = t.get("name") or ""; p0 = p
        if asphU.intersects(p):
            q = p.difference(asphU.intersection(p.buffer(1)).buffer(1.2))
            if q.is_empty or q.area < p.area*.55: st["osm on road"] += 1; continue
            p = max(parts(q),key=lambda g:g.area)
        p = simp(p); hit = []
        if p.area < 9: continue
        touch = []
        for i in Tg.query(p0):
            g,h = G[i]; a = g.intersection(p0).area; touch.append((a,h))
            if a > .45*g.area: used.add(i); hit.append((g,cal(h),a))
        h = KNOWN.get(nm) or num(t.get("height")); lv = num(t.get("building:levels")); k = t.get("building",""); est = False
        if not h and lv: h = lv*(3.0 if k in ("apartments","residential","house") else 3.7)
        if isp:
            h = num(t.get("height")) or (lv or 3)*3.7; mh = num(t.get("min_height")) or (num(t.get("building:min_level")) or 0)*3.6
            if mh < h: out.append((p,3 if h > 60 else 4,float(h),float(mh),nm,0))
            continue
        top = None
        if hit:
            A = sum(a for *_,a in hit); hs = sorted(hit,key=lambda q:q[1]); hw = sum(q[1]*q[2] for q in hit)/A; hi = max(hit,key=lambda q:q[1]*(q[2] > 60))
            # a tall part on a low base: keep the base outline from OSM and raise the tower out of it
            if p.area > 900 and hi[1] > 34 and hi[0].area < .62*p.area and nm not in SOLO:
                low = [q for q in hit if q[1] < hi[1]*.62]; pod = sum(q[1]*q[2] for q in low)/sum(q[2] for q in low) if low else 18.; pod = min(pod,34); tw = [q for q in hit if q[1] > max(30,hi[1]*.62)]; top = [(q[0].intersection(p.buffer(-1.)),(h*q[1]/hi[1] if h and h > 45 else q[1])) for q in tw]; h = max(9.,pod); st["podium and tower"] += 1
            elif not h: h = hw; est = True
        if not h and sum(a for a,_ in touch) > .12*p.area: h = cal(sum(a*q for a,q in touch)/sum(a for a,_ in touch)); est = True; st["height from overlap"] += 1
        if not h: h = {"house":7,"school":14,"kindergarten":10,"retail":14}.get(k,8.5 if p.area < 260 else 15.); est = True; st["no height"] += 1
        s = style(p,h,t,nm); h = snap(h,s) if est else h; h = max(h,4.6) if s == 8 else max(h,3.); cu = custom.get(nm,0) if custom.get(nm,0) >= 5 else SOLO.get(nm,0); cu = 0 if cu == 10 and not 1000 < p.centroid.x < 1300 else 40 if s == 8 and math.dist((p.centroid.x,p.centroid.y),(-3160,-560)) < 80 else cu
        out.append((p,s,float(h),0.,nm,cu)); st["osm"] += 1
        for g,th in top or []:
            for q in parts(g):
                if q.area > 90: q = simp(q,.6); s2 = style(q,th,t); out.append((q,s2 if s2 in (2,3) else 4,snap(th,s2 if s2 in (2,3) else 4),0.,"",0))
    Ob = unary_union([b[0].buffer(.4) for b in B]); To = STRtree([b[0] for b in B]); Ol = [b[0] for b in B]; prepare(asphU); prepare(waterU)
    for i,(g,h) in enumerate(G):
        if i in used: continue
        c = g.centroid
        if waterU.contains(c) or has(Tk,cons,c): continue
        A0 = g.area; near = [Ol[j] for j in To.query(g)]
        if near:
            g = g.difference(unary_union([n.buffer(.35) for n in near if n.intersects(g)])) if any(n.intersects(g) for n in near) else g
        if not g.is_empty and asphU.intersects(g): g = g.difference(asphU.intersection(g.buffer(1)).buffer(1.6))
        P = parts(g); g = max(P,key=lambda q:q.area) if P else None
        if g is None or g.area < .5*A0 or g.area < 13: st["satellite part dropped"] += 1; continue
        g = simp(Polygon(g.exterior)); L,D,f = mrr(g)
        if D < 2.2: continue
        h = cal(h); s = style(g,h,{}); out.append((g,s,snap(h,s),0.,"",0)); st["satellite"] += 1
    print(dict(st)); print("styles",collections.Counter(o[1] for o in out)); return out
# ---------- one look per compound ----------
def s123(sd): f = lambda x: (math.sin(x)*43758.5453)%1; return f(sd/255*91.7+1),f(sd/255*57.3+4),f(sd/255*33.1+8)
def seeds(res, asphU):
    """Neighbours in the same block, of the same kind and height, were built together and share materials."""
    B = unary_union([asphU]); fr = box(X0-50,Y0-50,X1+50,Y1+50).difference(B); bl = parts(fr); T = STRtree(bl); g = {}; r = random.Random(5); out = []
    for p,s,h,mh,nm,cu in res:
        c = p.representative_point(); k = next((int(i) for i in T.query(c) if bl[i].contains(c)),-1); key = (k,s,round(h/(3 if s == 0 else 7)),int(c.x//160),int(c.y//160))
        if key not in g: g[key] = r.randrange(256)
        out.append(g[key] if r.random() < (.82 if s in (0,1,2) else .35) else r.randrange(256))
    return out
