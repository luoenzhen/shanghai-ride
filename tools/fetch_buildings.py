"""Runs in GitHub Actions: pulls the Shanghai part of 3D-GloBFP (CC BY 4.0) and keeps only the map area."""
import io, json, gzip, os, re, subprocess, sys, zipfile, glob, urllib.request
import geopandas as gpd, pandas as pd
from shapely.geometry import box, Point
BB = tuple(float(x) for x in os.environ["BBOX"].split(",")); os.makedirs("raw",exist_ok=True); UA = {"User-Agent":"Mozilla/5.0 (shanghai-ride open data fetch)"}
def get(u, f):
    print("GET",u,flush=True); subprocess.run(["curl","-sSL","--retry","4","--retry-delay","10","-A",UA["User-Agent"],"-o",f,u],check=True); print(f,os.path.getsize(f),flush=True)
for f in ("data_links.txt","readme.txt","world_grid.zip"): get(f"https://zenodo.org/records/15487037/files/{f}?download=1",f)
print(open("readme.txt",errors="ignore").read()); links = open("data_links.txt",errors="ignore").read(); print(links)
zipfile.ZipFile("world_grid.zip").extractall("grid"); G = gpd.read_file(glob.glob("grid/**/*.shp",recursive=True)[0]).to_crs(4326); print(G.columns.tolist(),len(G)); hit = G[G.intersects(box(*BB))]; print(hit.drop(columns="geometry").to_string()); 
open("raw/links.txt","w").write(links); open("raw/readme.txt","w").write(open("readme.txt",errors="ignore").read()); open("raw/hit.json","w").write(hit.to_json())
ids = set()
for c in hit.columns:
    if c != "geometry":
        for v in hit[c]:
            if re.fullmatch(r"\d+(\.0)?",str(v)): ids.add(int(float(v)))
print("grid ids",ids); done = []
for u in re.findall(r"https?://\S+",links):
    m = re.search(r"(?:articles/dataset/\S*?/|figshare\.)(\d{7,})",u); z = re.search(r"zenodo\.(?:org/records?/|)(\d+)",u); files = []
    try:
        if m: files = [(x["name"],x["download_url"]) for pg in (1,2,3,4,5) for x in json.load(urllib.request.urlopen(urllib.request.Request(f"https://api.figshare.com/v2/articles/{m[1]}/files?page_size=1000&page={pg}",headers=UA)))]
        elif z: files = [(x["key"],x["links"]["self"]) for x in json.load(urllib.request.urlopen(urllib.request.Request(f"https://zenodo.org/api/records/{z[1]}",headers=UA)))["files"]]
    except Exception as e: print("list failed",u,e)
    print(u,len(files),files[:3],flush=True)
    for n,d in files:
        q = re.findall(r"\d+",n)
        if any(int(x) in ids for x in q) and n not in done: done.append(n); get(d,n)
out = []
for n in done:
    try:
        if n.endswith(".zip"): os.makedirs("x_"+n,exist_ok=True); zipfile.ZipFile(n).extractall("x_"+n)
    except Exception as e: print("zip",n,e)
for s in glob.glob("x_*/**/*.shp",recursive=True)+glob.glob("*.shp"):
    try: g = gpd.read_file(s,bbox=BB)
    except Exception as e: print(s,e); continue
    print(s,len(g),g.columns.tolist(),g.crs,flush=True)
    if len(g): out.append(g.to_crs(4326))
if out:
    g = pd.concat(out); print(g.describe()); g.to_file("b.geojson",driver="GeoJSON",COORDINATE_PRECISION=7); gzip.open("raw/globfp.geojson.gz","wb").write(open("b.geojson","rb").read()); print("kept",len(g))
