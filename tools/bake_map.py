"""Dark map image used for the minimap and the full-screen map (3 m per pixel)."""
import pickle, numpy as np, cv2
from osm import *
res, water = pickle.load(open("/home/claude/w/bake/res.pkl","rb")); s = 1/3; W,H = int((X1-X0)*s), int((Y1-Y0)*s); im = np.full((H,W,3),(34,29,26),np.uint8)
P = lambda c: np.array([[(x-X0)*s*8,(Y1-y)*s*8] for x,y in c],np.int32)
def fill(p,c): cv2.fillPoly(im,[P(p.exterior.coords)]+[P(r.coords) for r in p.interiors],c,cv2.LINE_AA,3)
for e in load("areas"):
    t = e.get("tags",{})
    if t.get("leisure") in ("park","garden") or t.get("landuse") in ("grass","forest"):
        for p in polys(e): fill(p,(44,52,36))
for p in water.geoms: fill(p,(78,56,34))
for p,st,h,mh in res: fill(p,(50,44,40) if h < 60 else (74,66,58))
L = {"trunk":(5,(70,120,170)),"trunk_link":(3,(70,110,150)),"primary":(5,(150,146,140)),"secondary":(4,(134,130,124)),"tertiary":(3,(120,115,110)),"residential":(2,(100,95,90)),"unclassified":(2,(100,95,90)),"living_street":(2,(92,88,84)),"pedestrian":(3,(110,130,150)),"cycleway":(1,(90,110,80)),"footway":(1,(72,68,64))}
H_ = load("highways")
for k in ("footway","cycleway","living_street","unclassified","residential","pedestrian","tertiary","secondary","primary","trunk_link","trunk"):
    for e in H_:
        if e["tags"]["highway"] == k and e["tags"].get("tunnel") != "yes": cv2.polylines(im,[P(line(e))],False,L[k][1],L[k][0],cv2.LINE_AA,3)
cv2.imwrite("../site/assets/map.webp",im,[cv2.IMWRITE_WEBP_QUALITY,80]); print(im.shape)
