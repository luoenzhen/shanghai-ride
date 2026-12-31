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
RN = {}
for r,n in zip(roads,rn):
    if n[1] and n[0] not in ("service","footway"): RN.setdefault(n[1],[]).append(r)
RN = {k: STRtree(v) for k,v in RN.items()}; RNg = {k: t.geometries for k,t in RN.items()}
def onStreet(st,q): return RNg[st][RN[st].nearest(Point(q))].distance(Point(q)) if st in RN else None
def latin(s): return re.sub(r"[^a-z]","",re.sub(r"\b(road|rd|street|st|avenue|ave|lu|no|middle|central|east|west|south|north|m|e|w|s|n|dong|xi|zhong)\b","",s.lower().replace("'","")))
LAT = collections.defaultdict(set)
for n in rn:
    if n[1] and n[2]: LAT[latin(n[2])].add(n[1])
def gcj2wgs(lon,lat):   # undo the Chinese map offset
    def d(x,y):
        a = -100+2*x+3*y+.2*y*y+.1*x*y+.2*math.sqrt(abs(x)); b = 300+x+2*y+.1*x*x+.1*x*y+.1*math.sqrt(abs(x)); p = math.pi
        c = (20*math.sin(6*x*p)+20*math.sin(2*x*p))*2/3; a += c+(20*math.sin(y*p)+40*math.sin(y/3*p))*2/3+(160*math.sin(y/12*p)+320*math.sin(y*p/30))*2/3; b += c+(20*math.sin(x*p)+40*math.sin(x/3*p))*2/3+(150*math.sin(x/12*p)+300*math.sin(x/30*p))*2/3
        r = lat/180*p; m = math.sin(r); m = 1-.00669342162296594323*m*m; q = math.sqrt(m); return a*180/((6378245*(1-.00669342162296594323))/(m*q)*p), b*180/(6378245/q*math.cos(r)*p)
    a,b = d(lon-105,lat-35); return lon-b, lat-a
units = {}; out = []; miss = 0; SEEN = collections.defaultdict(list)
def edges(k):
    p = res[k][0]; c = list(p.exterior.coords)[:-1]; c = c if p.exterior.is_ccw else c[::-1]; return [(a,b) for a,b in zip(c,c[1:]+c[:1]) if math.dist(a,b) > 3]
SH = {8:3.06,9:3.66,0:2.86,1:2.96,2:3.66,3:3.7,4:4.06,5:4.16,6:3.5,7:3.2}
rank = lambda e: 0 if "shop" in e["tags"] else 1 if e["tags"].get("amenity") in ("restaurant","cafe","bank","fast_food","bar") else 2
def clean(nm, en=""):
    nm = nm.strip(); m = re.match(r"^(.*?)\s*[（(]([^()（）]*)[)）]?\s*(.*)$", nm)
    if m and m[1]:
        a,b = m[1].strip(),m[2].strip()
        if CJK.search(a) and not CJK.search(b): nm,en = a, en or (b if re.search("[A-Za-z]{3}",b) and not re.search(r"\b(Store|Branch|Rd|Road|Lu)\b",b) else "")
        elif not CJK.search(a) and CJK.search(b) and not re.search("(店|路|层|楼|号|广场|中心|机场)$",b): nm,en = b,en or a
        else: nm = a
    nm = re.sub(r"\s*[-–—|·/]\s*[^-–—|/]*(店|Store|Branch)$","",nm).strip()
    if CJK.search(nm) and re.search("[A-Za-z]{3}",nm):
        z = "".join(re.findall(r"[\u3400-\u9fff0-9·]+",nm)); l = re.sub(r"[\u3400-\u9fff]+"," ",nm).strip(" -|/·,")
        if len(z) > 1 and len(l) > 2: nm,en = z,en or l
    return nm, "" if en == nm else re.sub(r"\s+"," ",en)
OK = {"food_and_drink","shopping","lodging","arts_and_entertainment","lifestyle_services","health_care","sports_and_recreation","services_and_business"}; EXT = []; fixed = dropped = 0; numAt = {}
for e in A:
    t = e["tags"]; q = xy(e); m = num_(t.get("addr:housenumber",""))
    if q and m and t.get("addr:street") in RN: numAt[t["addr:street"],int(m[1])] = q
for l in gzip.open("/home/claude/w/rawplaces/raw/places.jsonl.gz","rt"):
    if not l.strip(): continue
    p = json.loads(l.strip().lstrip("\x1e")); g = p["properties"]; tx = (g.get("taxonomy") or {}); hi = tx.get("hierarchy") or [""]; c = tx.get("primary") or ""; cf = g.get("confidence") or 0
    if g.get("operating_status") == "permanently_closed" or cf < .5: continue
    ll = p["geometry"]["coordinates"]; src = g["sources"][0]["dataset"]; q = pr(*(gcj2wgs(*ll) if src in ("AllThePlaces","Microsoft") else ll)); ff = " ".join((a.get("freeform") or "") for a in (g.get("addresses") or [])); st = n_ = None
    m = re.search(r"([\u4e00-\u9fff]{2,9}?(?:路|街|大道|东路|西路|南路|北路|中路))\s*(\d{1,4})(?!\d)\s*(号|弄|$|[^\d])",ff)
    if m:
        for cut in range(0,len(m[1])-2):
            if m[1][cut:] in RN: st,n_ = m[1][cut:],int(m[2]); lane = m[3] == "弄"; break
    if not st:
        m = re.search(r"\b(\d{1,4})\s+([A-Z][A-Za-z' ]+?)\s*(?:\(?[MEWSN]\.?\)?\s*)?(?:Rd|Road|Lu|St|Street|Ave|Avenue)\b",ff)
        if m:
            k = LAT.get(latin(m[2]),set()); k = [x for x in k if x in RN and onStreet(x,q) < 90]
            if len(k) == 1: st,n_,lane = k[0],int(m[1]),False
    if st:
        d = onStreet(st,q)
        if d > 75:
            w = pr(*gcj2wgs(*ll))
            if onStreet(st,w) < 60: q = w; fixed += 1
            elif (st,n_) in numAt: q = numAt[st,n_]; fixed += 1
            else: dropped += 1; continue
        elif (st,n_) in numAt and math.dist(q,numAt[st,n_]) > 70: q = numAt[st,n_]; fixed += 1
        if n_ and cf >= .7 and not lane and onStreet(st,q) < 45: numAt.setdefault((st,n_),q)
    if not hi or hi[0] not in OK: continue
    if hi[0] == "services_and_business" and not re.search("bank|salon|laundry|photo|print|travel|real_estate|courier",c): continue
    if hi[0] == "health_care" and not re.search("pharm|dent|clinic|optic",c): continue
    if hi[0] == "arts_and_entertainment" and not re.search("cinema|movie|theat|karaoke|club|arcade|music|escape|bar",c): continue
    nm,en = clean(g["names"]["primary"]); cat = {"lodging":3,"shopping":5}.get(hi[0]); cat = cat if cat is not None else 4 if "bank" in c else 1 if re.search("coffee|cafe|bakery|tea|dessert",c) else 2 if re.search("bar|pub|club|karaoke|cinema|movie|theat|lounge",c) else 0 if hi[0] == "food_and_drink" else 6
    if hi[0] == "shopping" and "pharm" in c: cat = 6
    EXT.append(dict(q=q,nm=nm,en=en,cat=cat,cf=cf,st=st,tags={"name":nm,"shop":"x"}))
print("Overture used",len(EXT),"moved to their address",fixed,"dropped as contradictory",dropped)
import difflib
T2S = str.maketrans("樂館廳灣龍門東國華銀樓麵撈紅飯愛風車館廣場蘭記點藝術書學車壽慶園聖誕歐鐘鍾錶會貓魚雞鴨麗絲寶與豐興","乐馆厅湾龙门东国华银楼面捞红饭爱风车馆广场兰记点艺术书学车寿庆园圣诞欧钟钟表会猫鱼鸡鸭丽丝宝与丰兴"); CELL = collections.defaultdict(list)
def near(a,b):   # the same business written two ways
    a,b = a.translate(T2S),b.translate(T2S); s,l = sorted((a,b),key=len)
    if bool(CJK.search(s)) != bool(CJK.search(l)): return False
    return (len(s) >= (3 if CJK.search(s) else 5) and l.startswith(s)) or (len(s) >= 4 and difflib.SequenceMatcher(None,s,l).ratio() > (.74 if CJK.search(s) else .86))
for e in sorted(P,key=rank)+sorted(EXT,key=lambda e:-e["cf"]):
    t = e["tags"]; q = e["q"] if "q" in e else xy(e); strt = e.get("st") or t.get("addr:street")
    if not q: continue
    if not ("shop" in t or t.get("amenity") in AM or t.get("tourism") in ("hotel","hostel","museum","gallery","guest_house") or "office" in t or "craft" in t or "healthcare" in t): continue
    nm = (t.get("name:zh") or t.get("name") or "").strip(); en = (t.get("name:en") or "").strip(); base = t["name"].strip()
    if not CJK.search(nm) and CJK.search(base): nm = base
    m = re.match(r"^([\u3400-\u9fff（）()·\d\s]+?)[\s/|·-]*([A-Za-z][\w\s&'’.,!+-]*)$", nm)
    if m and len(m[1].strip()) > 1: nm, en = m[1].strip(), en or m[2].strip()
    nm = re.sub(r"\s*[（(].*?[)）]\s*$","",nm).strip() or nm; en = re.sub(r"\s*\(.*?\)\s*$","",en).strip()
    if "q" in e: nm,en = e["nm"],e["en"]
    if en == nm: en = ""
    nm = re.sub(r"^China (?=[A-Z])","",nm)
    if re.search(r"(研究所|有限公司|股份|集团|事务所|小学|中学|幼儿园|大学|学院|学校|居委|派出所|[路街]口|办事处|管理处|工作站)",nm) or re.search(r"[\u4e00-\u9fff]{2,}(路|街)$",nm) or re.search(r"\b(Office|School|University|Kindergarten|Co\.? ?,? ?Ltd|Limited|Institute|Consulting)\b",nm): continue
    if len(nm) > 24 or len(nm) < 2 or re.search(r"(街道|地铁|车站|停车|公寓楼|号楼|小区|大厦[A-Z]?栋)",nm): continue
    ky = re.sub(r"[\s·'’.&-]","",nm.lower()); ek = re.sub(r"[\s·'’.&-]","",en.lower())
    if any((abs(a-q[0]) < 85 and abs(b-q[1]) < 85) for k_ in (ky,ek) if len(k_) > 1 for a,b in SEEN[k_]): continue
    if any(near(k_,o) for k_ in (ky,ek) if len(k_) > 1 for i_ in (-1,0,1) for j_ in (-1,0,1) for o,p_ in CELL[int(q[0]//60)+i_,int(q[1]//60)+j_] if math.dist(p_,q) < 60): continue
    CELL[int(q[0]//60),int(q[1]//60)] += [(k_,q) for k_ in (ky,ek) if len(k_) > 1]
    SEEN[ky].append(q); ek and SEEN[ek].append(q); pt = Point(q); best = None
    for k in bt.query(pt.buffer(34)):
        if res[k][3] > 1 or res[k][0].distance(pt) > 30: continue
        for a,b in edges(k):
            L = math.dist(a,b); l = LineString([a,b]); d = l.distance(pt); n = ((b[1]-a[1])/L,-(b[0]-a[0])/L); mid = l.interpolate(l.project(pt)); f = Point(mid.x+n[0]*7,mid.y+n[1]*7); i = MT.nearest(f); rd = roads[main[i]].distance(f); cost = d+res[k][0].distance(pt)*.6+max(0,rd-7)*1.5+(6 if L < 4.5 else 0)+(16 if strt and strt in RN and rn[main[i]][1] != strt else 0)
            if all((k,a,i_) in units for i_ in range(max(1,math.floor(L/6.2+.3)))): cost += 45
            if any(res[j][0].contains(Point(mid.x+n[0]*1.2,mid.y+n[1]*1.2)) for j in bt.query(Point(mid.x+n[0]*1.2,mid.y+n[1]*1.2))): cost += 60
            if best is None or cost < best[0]: best = (cost,k,a,b,L,n,l.project(pt))
    if best is None or best[0] > 75: miss += 1; continue
    _,k,a,b,L,n,s = best; c = max(1,math.floor(L/6.2+.3)); w = L/c; i0 = min(c-1,int(s/w)); 
    for i in sorted(range(c),key=lambda i:abs(i-i0)):
        if (k,a,i) not in units: units[k,a,i] = 1; break
    else: miss += 1; continue
    u = (i+.5)*w; ov = e.get("cat"); x,y = a[0]+(b[0]-a[0])*u/L, a[1]+(b[1]-a[1])*u/L; cat = 0 if t.get("amenity") in ("restaurant","fast_food","food_court","ice_cream") else 1 if t.get("amenity") in ("cafe",) or t.get("shop") in ("bakery","coffee","tea") else 2 if t.get("amenity") in ("bar","pub","nightclub","karaoke_box","cinema","theatre") else 3 if t.get("tourism") in ("hotel","hostel") else 4 if t.get("amenity") == "bank" else 5 if "shop" in t else 6
    out.append([round(x,1),round(-y,1),round(math.atan2(n[0],-n[1]),3),round(min(w*.94,9),2),SH[res[k][1]],cat if ov is None else ov,nm,en,round(min(99,res[k][2]))])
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
have = {(a[2],a[3]) for a in AD}; AD += [[round(q[0],1),round(-q[1],1),s_,str(n)] for (s_,n),q in numAt.items() if (s_,str(n)) not in have]
print("addresses",len(AD),AD[:4]); st = sorted({a[2] for a in AD}); ix = {s:i for i,s in enumerate(st)}
json.dump(dict(shops=out,streets=st,addr=[[a[0],a[1],ix[a[2]],a[3]] for a in AD]),open("../site/data/places.json","w"),ensure_ascii=False,separators=(",",":"))
