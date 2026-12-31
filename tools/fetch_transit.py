"""Metro lines and stations, and which bus routes serve which stop, from OpenStreetMap (ODbL)."""
import json, sys, time, urllib.request, urllib.parse, gzip, os
B = "31.185,121.420,31.265,121.545"; C = "31.180,121.413,31.270,121.552"
Q = {"metro": f'[out:json][timeout:300];rel["route"~"^(subway|light_rail)$"]({B})->.r;.r out body;node(r.r)({C});out body;nwr["station"="subway"]({C});out center tags;nwr["public_transport"~"stop_area|station"]["name"]({C});out center body;node["railway"="subway_entrance"]({B});out body;', "bus": f'[out:json][timeout:300];rel["route"~"^(bus|trolleybus)$"]({B})->.r;.r out body;node(r.r)({B});out body;'}
H = ["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://overpass.private.coffee/api/interpreter"]
os.makedirs(sys.argv[1], exist_ok=True)
for n,q in Q.items():
    for i in range(9):
        try:
            r = urllib.request.Request(H[i%3], urllib.parse.urlencode({"data":q}).encode(), {"User-Agent":"shanghai-ride/1.0"}); d = json.loads(urllib.request.urlopen(r,timeout=400).read())
            if d.get("remark"): raise RuntimeError(d["remark"])
            print(n,len(d["elements"]),flush=True); gzip.open(f"{sys.argv[1]}/{n}.json.gz","wt").write(json.dumps(d["elements"],ensure_ascii=False)); break
        except Exception as e: print("retry",e,flush=True); time.sleep(15)
    else: sys.exit("failed "+n)
