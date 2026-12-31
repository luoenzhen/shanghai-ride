"""Raster of how much sky each spot sees (R at street level, G at 15 m, B = local roof height/2.5) for soft ambient shading."""
import pickle, numpy as np, cv2
from osm import *
res, water = pickle.load(open("/home/claude/w/bake/res.pkl","rb"))
P = 4.0; W, H = int((X1-X0)/P), int((Y1-Y0)/P); hm = np.zeros((H*2,W*2),np.float32)
q = lambda c: np.array([[(x-X0)/P*2,(Y1-y)/P*2] for x,y in c],np.float32).round().astype(np.int32)
for p,s,h,mh in sorted(res, key=lambda r: r[2]):
    if mh < 6: cv2.fillPoly(hm,[q(p.exterior.coords)],float(h))
hm = cv2.resize(hm,(W,H),interpolation=cv2.INTER_AREA)
def vis(z):
    acc = np.zeros((H,W),np.float32); D = 16
    for k in range(D):
        a = 2*np.pi*(k+.5)/D; best = np.zeros((H,W),np.float32)
        for r in (1.4,2.6,4,6,9,13,19,28,42):
            M = np.float32([[1,0,-np.cos(a)*r],[0,1,-np.sin(a)*r]]); sh = cv2.warpAffine(hm,M,(W,H)); best = np.maximum(best,(sh-z)/(r*P))
        acc += 1/(1+best*best)
    return acc/D
v0, v1 = vis(0.), vis(15.); hb = cv2.GaussianBlur(hm,(0,0),6)
occ = hm > 3   # push open-air values under the buildings so walls do not pick up indoor darkness
for v in (v0,v1):
    w = cv2.GaussianBlur((~occ).astype(np.float32),(0,0),2)+1e-4; b = cv2.GaussianBlur(np.where(occ,0,v),(0,0),2)/w; v[occ] = np.clip(b,0,1)[occ]
im = np.dstack([np.clip(hb*2.5,0,255), cv2.GaussianBlur(v1,(0,0),.8)*255, cv2.GaussianBlur(v0,(0,0),.8)*255]).astype(np.uint8)
cv2.imwrite("../site/data/sky.webp", im, [cv2.IMWRITE_WEBP_QUALITY, 92]); print(im.shape, v0.mean())
