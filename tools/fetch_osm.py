"""Download OpenStreetMap data for central Shanghai (ODbL, (c) OpenStreetMap contributors)."""
import json, sys, time, urllib.request, urllib.parse, gzip, os
BBOX = "31.185,121.420,31.265,121.545"
Q = {
 "buildings": 'way["building"]({b});relation["building"]({b});way["building:part"]({b});relation["building:part"]({b});',
 "highways": 'way["highway"]({b});',
 "areas": 'way["natural"~"water|wood|grassland|scrub"]({b});relation["natural"~"water|wood"]({b});way["waterway"]({b});relation["waterway"]({b});way["leisure"~"park|garden|pitch|playground|stadium"]({b});relation["leisure"~"park|garden"]({b});way["landuse"]({b});relation["landuse"]({b});way["area:highway"]({b});way["man_made"~"bridge|pier"]({b});way["place"="square"]({b});',
 "points": 'node["natural"="tree"]({b});way["natural"="tree_row"]({b});node["highway"~"street_lamp|traffic_signals|crossing|bus_stop"]({b});node["railway"="subway_entrance"]({b});node["tourism"]({b});node["historic"]({b});way["tourism"]({b});way["historic"]({b});way["railway"]({b});way["barrier"~"wall|fence"]({b});',
}
HOSTS = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"]
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
for name, q in Q.items():
    body = urllib.parse.urlencode({"data": f"[out:json][timeout:600][maxsize:1500000000];({q.format(b=BBOX)});out body geom;"}).encode()
    for i in range(9):
        host = HOSTS[i % len(HOSTS)]
        try:
            r = urllib.request.Request(host, body, {"User-Agent": "shanghai-ride/1.0 (github.com/luoenzhen/shanghai-ride)"})
            d = json.loads(urllib.request.urlopen(r, timeout=700).read())
            if d.get("remark"): raise RuntimeError(d["remark"])
            print(name, len(d["elements"]), "from", host, flush=True)
            gzip.open(f"{out}/{name}.json.gz", "wt").write(json.dumps(d["elements"], ensure_ascii=False, separators=(",", ":")))
            break
        except Exception as e:
            print("retry", name, host, e, flush=True); time.sleep(20)
    else: sys.exit("failed " + name)
    time.sleep(8)
