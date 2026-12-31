"""Real bus stops with the routes that serve them, and metro entrances with station, exit number and lines -> site/data/stops.json, metro.json"""
import json, gzip, re, math, collections, os
from osm import pr
W = "/home/claude/w/"; R = W+"rawtransit/raw/"; OUT = "../site/data/"
B = json.load(gzip.open(R+"bus.json.gz")); M = json.load(gzip.open(R+"metro.json.gz")); P = json.load(gzip.open(W+"rawmap/raw/osm/points.json.gz"))
zh = lambda t: re.sub(r"[（(].*?[)）]","",t.get("name:zh") or t.get("name") or "").strip()
serve = collections.defaultdict(set)
for r in B:
    if r["type"] != "relation": continue
    ref = (r["tags"].get("ref") or "").strip(); ref = ref+"路" if re.fullmatch(r"\d+",ref) else ref
    if not ref or len(ref) > 7: continue
    for m in r["members"]:
        if "platform" in m["role"] or "stop" in m["role"]: serve[m["ref"]].add(ref)
num = lambda s: (int(re.match(r"\d+",s)[0]) if re.match(r"\d+",s) else 9999,s); out = []; n = 0
byname = collections.defaultdict(set)
stops = {e["id"]:e for e in P+B if e["type"] == "node" and e.get("tags",{}).get("highway") == "bus_stop" and zh(e["tags"])}
for i,e in stops.items():
    x,y = pr(e["lon"],e["lat"]); near = next((s for s in out if abs(s[0]-x)+abs(s[1]+y) < 14),None); r = serve.get(i,set())
    if near: near[4] |= r; continue
    en = e["tags"].get("name:en",""); out.append([round(x,1),round(-y,1),zh(e["tags"]),en if len(en) < 48 else "",set(r)])
for s in out: s[4] = " ".join(sorted(s[4],key=num)[:10]); n += bool(s[4])
json.dump(out,open(OUT+"stops.json","w"),ensure_ascii=False,separators=(",",":")); print(len(out),"stops,",n,"with routes",os.path.getsize(OUT+"stops.json"),[s[2:] for s in out if s[4]][:4])
node = {e["id"]:e for e in M if e["type"] == "node"}; col = {}; lines = collections.defaultdict(set); names = {}; pos = collections.defaultdict(list)
def at(e):
    c = e if "lon" in e else e.get("center"); return pr(c["lon"],c["lat"]) if c else None
for r in M:
    if r["type"] == "relation" and r["tags"].get("route") in ("subway","light_rail"):
        l = r["tags"].get("ref"); col[l] = r["tags"].get("colour","#666666")
        for m in r["members"]:
            e = node.get(m["ref"])
            if e and zh(e.get("tags",{})): k = re.sub(r"(地铁站|(?<!火车)站)$","",zh(e["tags"])); lines[k].add(l); pos[k].append(at(e)); names.setdefault(k,e["tags"].get("name:en",""))
for e in M:
    t = e.get("tags",{})
    if t.get("station") == "subway" and zh(t):
        k = re.sub(r"(地铁站|(?<!火车)站)$","",zh(t)); q = at(e); names[k] = names.get(k) or t.get("name:en","")
        if q: pos[k].append(q)
area = {}
for r in M:
    if r["type"] == "relation" and r["tags"].get("public_transport") == "stop_area" and zh(r["tags"]):
        k = re.sub(r"(地铁站|(?<!火车)站)$","",zh(r["tags"]))
        if k in lines:
            for m in r["members"]: area[m["ref"]] = k
ent = []; far = 0; how = collections.Counter()
for e in M:
    if e.get("tags",{}).get("railway") != "subway_entrance": continue
    q = at(e); ref = (e["tags"].get("ref") or e["tags"].get("name") or "").strip(); ref = ref if re.fullmatch(r"\d{1,2}[A-Z]?",ref) else ""
    k = area.get(e["id"]); how[bool(k)] += 1
    if not k:
        d,k = min((min(math.dist(q,p) for p in v),k) for k,v in pos.items() if k in lines)
        if d > 420: far += 1; continue
    ent.append([round(q[0],1),round(-q[1],1),k,ref])
use = sorted({e[2] for e in ent}); en = {k: re.sub(r"\s*(Metro )?Station$","",names.get(k,"")) for k in use}
json.dump(dict(lines=col,stations={k:[en[k],sorted(lines[k],key=lambda s:int(s) if s.isdigit() else 99)] for k in use},exits=ent),open(OUT+"metro.json","w"),ensure_ascii=False,separators=(",",":"))
print(len(ent),"exits at",len(use),"stations; too far",far,dict(how),os.path.getsize(OUT+"metro.json")); print([(k,en[k],sorted(lines[k])) for k in use])
