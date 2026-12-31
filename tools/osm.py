"""Shared loading of the raw OSM extract into local metres (x east, y north; origin = People's Square)."""
import json, gzip, math
from shapely.geometry import Polygon, MultiPolygon, LineString
from shapely.ops import polygonize, unary_union
LAT0, LON0 = 31.2304, 121.4737
KX, KY = 111320*math.cos(math.radians(LAT0))*1.0011, 110860.0
S, W, N, E = 31.185, 121.420, 31.265, 121.545
pr = lambda lon, lat: ((lon-LON0)*KX, (lat-LAT0)*KY)
X0, Y0 = pr(W, S); X1, Y1 = pr(E, N)
RAW = "/home/claude/w/rawmap/raw/osm/"
def load(n): return json.load(gzip.open(RAW+n+".json.gz"))
def line(e): return [pr(p["lon"], p["lat"]) for p in e["geometry"] if p]
def polys(e):
    """Polygon list for a closed way or multipolygon relation."""
    if e["type"] == "way":
        c = line(e)
        if len(c) < 4 or c[0] != c[-1]: return []
        p = Polygon(c)
    else:
        o, i = [], []
        for m in e.get("members", []):
            if m["type"] == "way" and m.get("geometry"):
                l = [pr(p["lon"], p["lat"]) for p in m["geometry"] if p]
                if len(l) > 1: (i if m.get("role") == "inner" else o).append(LineString(l))
        if not o: return []
        p = unary_union(list(polygonize(unary_union(o))))
        if i: p = p.difference(unary_union(list(polygonize(unary_union(i)))))
    if not p.is_valid: p = p.buffer(0)
    if p.is_empty: return []
    return [q for q in (p.geoms if hasattr(p, "geoms") else [p]) if q.geom_type == "Polygon" and q.area > 4]
def num(s):
    try: return float(str(s).replace("m", "").strip().split(";")[0])
    except: return None
