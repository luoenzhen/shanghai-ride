"""Attach real OpenStreetMap shops and house numbers to the building fronts they belong to."""
import json, gzip, pickle, re, math, collections
from osm import *
from shapely.geometry import Point, LineString
from shapely.strtree import STRtree
R = "/home/claude/w/rawpoi/raw/"; P = json.load(gzip.open(R+"poi.json.gz")); A = json.load(gzip.open(R+"addr.json.gz")); res,_ = pickle.load(open("/home/claude/w/bake/res.pkl","rb"))
xy = lambda e: pr(e["lon"],e["lat"]) if "lon" in e else pr(e["center"]["lon"],e["center"]["lat"]) if "center" in e else None
AM = "restaurant cafe bank fast_food bar pub pharmacy cinema theatre ice_cream hospital clinic dentist library post_office nightclub karaoke_box police kindergarten school marketplace food_court arts_centre community_centre car_rental bureau_de_change fuel".split()
CJK = re.compile(r"[\u3400-\u9fff]"); num_ = lambda s: re.match(r"\s*(\d+)",str(s))
roads = []; rn = []
for e in load("highways"):
    t = e["tags"]
    if t["highway"] in ("primary","secondary","tertiary","residential","unclassified","living_street","pedestrian","service","footway") and t.get("tunnel") != "yes": roads.append(LineString(line(e))); rn.append((t["highway"],t.get("name:zh") or t.get("name") or "",t.get("name:en") or ""))
RT = STRtree(roads); main = [i for i,n in enumerate(rn) if n[0] not in ("service","footway")]; MT = STRtree([roads[i] for i in main]); bt = STRtree([r[0] for r in res]); pref = {"primary":0,"secondary":0,"tertiary":0,"residential":1,"unclassified":1,"living_street":1,"pedestrian":0}
units = {}; out = []; miss = 0; seen = set()
def edges(k):
    p = res[k][0]; c = list(p.exterior.coords)[:-1]; c = c if p.exterior.is_ccw else c[::-1]; return [(a,b) for a,b in zip(c,c[1:]+c[:1]) if math.dist(a,b) > 3]
SH = {0:2.86,1:2.96,2:3.66,3:3.7,4:4.06,5:4.16,6:3.5,7:3.2}
rank = lambda e: 0 if "shop" in e["tags"] else 1 if e["tags"].get("amenity") in ("restaurant","cafe","bank","fast_food","bar") else 2
for e in sorted(P,key=rank):
    t = e["tags"]; q = xy(e)
    if not q: continue
    if not ("shop" in t or t.get("amenity") in AM or t.get("tourism") in ("hotel","hostel","museum","gallery","guest_house") or "office" in t or "craft" in t or "healthcare" in t): continue
    nm = (t.get("name:zh") or t.get("name") or "").strip(); en = (t.get("name:en") or "").strip(); base = t["name"].strip()
    if not CJK.search(nm) and CJK.search(base): nm = base
    m = re.match(r"^([\u3400-\u9fff（）()·\d\s]+?)[\s/|·-]*([A-Za-z][\w\s&'’.,!+-]*)$", nm)
    if m and len(m[1].strip()) > 1: nm, en = m[1].strip(), en or m[2].strip()
    nm = re.sub(r"\s*[（(].*?[)）]\s*$","",nm).strip() or nm; en = re.sub(r"\s*\(.*?\)\s*$","",en).strip()
    if en == nm: en = ""
    if (nm,round(q[0]/12),round(q[1]/12)) in seen or len(nm) > 26: continue
    seen.add((nm,round(q[0]/12),round(q[1]/12))); pt = Point(q); best = None
    for k in bt.query(pt.buffer(34)):
        if res[k][3] > 1 or res[k][0].distance(pt) > 30: continue
        for a,b in edges(k):
            L = math.dist(a,b); l = LineString([a,b]); d = l.distance(pt); n = ((b[1]-a[1])/L,-(b[0]-a[0])/L); mid = l.interpolate(l.project(pt)); f = Point(mid.x+n[0]*7,mid.y+n[1]*7); i = MT.nearest(f); rd = roads[main[i]].distance(f); cost = d+res[k][0].distance(pt)*.6+max(0,rd-7)*1.5+(6 if L < 4.5 else 0)
            if any(res[j][0].contains(Point(mid.x+n[0]*1.2,mid.y+n[1]*1.2)) for j in bt.query(Point(mid.x+n[0]*1.2,mid.y+n[1]*1.2))): cost += 60
            if best is None or cost < best[0]: best = (cost,k,a,b,L,n,l.project(pt))
    if best is None or best[0] > 75: miss += 1; continue
    _,k,a,b,L,n,s = best; c = max(1,math.floor(L/6.2+.3)); w = L/c; i0 = min(c-1,int(s/w)); 
    for i in sorted(range(c),key=lambda i:abs(i-i0)):
        if (k,a,i) not in units: units[k,a,i] = 1; break
    else: miss += 1; continue
    u = (i+.5)*w; x,y = a[0]+(b[0]-a[0])*u/L, a[1]+(b[1]-a[1])*u/L; cat = 0 if t.get("amenity") in ("restaurant","fast_food","food_court","ice_cream") else 1 if t.get("amenity") in ("cafe",) or t.get("shop") in ("bakery","coffee","tea") else 2 if t.get("amenity") in ("bar","pub","nightclub","karaoke_box","cinema","theatre") else 3 if t.get("tourism") in ("hotel","hostel") else 4 if t.get("amenity") == "bank" else 5 if "shop" in t else 6
    out.append([round(x,1),round(-y,1),round(math.atan2(n[0],-n[1]),3),round(min(w*.94,9),2),SH[res[k][1]],cat,nm,en,round(min(99,res[k][2]))])
print("shops placed",len(out),"without a front",miss,collections.Counter(o[5] for o in out))
AD = []
for e in A:
    t = e["tags"]; q = xy(e); h = t.get("addr:housenumber")
    if not q or not h or not num_(h): continue
    st = t.get("addr:street") or ""; f = Point(q); cand = None
    for i in RT.query(f.buffer(90)):
        n = rn[i]
        if not n[1] or n[0] in ("service","footway"): continue
        d = roads[i].distance(f); same = st and (st in (n[1],n[2]) or st.replace(" ","").lower() in (n[2].replace(" ","").lower(),))
        if st and not same: continue
        if cand is None or d < cand[0]: cand = (d,n)
    if cand is None or (not st and cand[0] > 38): continue
    h = re.sub(r"[号號]$","",str(h).strip()); h = re.split(r"[;,，、]",h)[0].strip()
    if re.match(r"^\d{5,}",h): continue   # mistyped entries such as 15151
    if len(h) < 10: AD.append([round(q[0],1),round(-q[1],1),cand[1][1],h])
print("addresses",len(AD),AD[:4]); st = sorted({a[2] for a in AD}); ix = {s:i for i,s in enumerate(st)}
json.dump(dict(shops=out,streets=st,addr=[[a[0],a[1],ix[a[2]],a[3]] for a in AD]),open("../site/data/places.json","w"),ensure_ascii=False,separators=(",",":"))
