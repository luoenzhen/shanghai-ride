"""Real shops, restaurants, offices and house numbers from OpenStreetMap (ODbL)."""
import json, sys, time, urllib.request, urllib.parse, gzip, os
B = "31.185,121.420,31.265,121.545"
Q = {"poi": "".join(f'nwr["{k}"]["name"]({B});' for k in ("shop","amenity","tourism","office","leisure","craft","healthcare","historic","railway")), "addr": f'nwr["addr:housenumber"]({B});nwr["addr:interpolation"]({B});'}
H = ["https://overpass-api.de/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://overpass.private.coffee/api/interpreter"]
os.makedirs(sys.argv[1], exist_ok=True)
for n,q in Q.items():
    for i in range(9):
        try:
            r = urllib.request.Request(H[i%3], urllib.parse.urlencode({"data":f"[out:json][timeout:300];({q});out center tags;"}).encode(), {"User-Agent":"shanghai-ride/1.0"}); d = json.loads(urllib.request.urlopen(r,timeout=400).read())
            if d.get("remark"): raise RuntimeError(d["remark"])
            print(n,len(d["elements"]),flush=True); gzip.open(f"{sys.argv[1]}/{n}.json.gz","wt").write(json.dumps(d["elements"],ensure_ascii=False)); break
        except Exception as e: print("retry",e,flush=True); time.sleep(15)
    else: sys.exit("failed "+n)
