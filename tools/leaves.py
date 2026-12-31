"""Draw an original plane-tree leaf cluster (colour + alpha) and a rounder camphor cluster."""
import cv2, numpy as np, math
rng = np.random.default_rng(3); S = 2048
def leaf(img, al, c, r, a, col, kind):
    if kind == 0:
        lobes = [(-125,.62),(-62,.86),(0,1.0),(62,.86),(125,.62)]; P = [(-.06,-.16)]
        for i,(an,l) in enumerate(lobes):
            t = math.radians(an); 
            for d,q in ((-20,.60),(-13,.74),(-10,.70),(0,1.),(10,.70),(13,.74),(20,.60)): P.append((math.sin(t+math.radians(d))*l*q, math.cos(t+math.radians(d))*l*q))
            if i < 4: tm = math.radians((an+lobes[i+1][0])/2); P.append((math.sin(tm)*.40, math.cos(tm)*.40))
        P.append((.06,-.16))
    else: P = [(math.sin(t)*.36*(1-.25*math.cos(t)), -math.cos(t)*.9) for t in np.linspace(0,2*math.pi,26)]
    ca, sa = math.cos(a), math.sin(a); tr = lambda p: (c[0]+(p[0]*ca-p[1]*sa)*r, c[1]+(p[0]*sa+p[1]*ca)*r)
    poly = np.array([tr(p) for p in P],np.float32)
    cv2.fillPoly(img,[(poly*16).astype(np.int32)],col,cv2.LINE_AA,4); cv2.fillPoly(al,[(poly*16).astype(np.int32)],255,cv2.LINE_AA,4)
    lt = tuple(min(255,int(v*1.28+8)) for v in col)
    for an,l in ([(-125,.5),(-62,.7),(0,.85),(62,.7),(125,.5)] if kind == 0 else [(0,.8),(180,.7)]):
        t = math.radians(an); p,q = tr((0,0)), tr((math.sin(t)*l,math.cos(t)*l)); cv2.line(img,(int(p[0]*16),int(p[1]*16)),(int(q[0]*16),int(q[1]*16)),lt,max(1,int(r*.02)),cv2.LINE_AA,4)
for kind,name in ((0,"plane"),(1,"camphor")):
    base = np.array((38,92,74) if kind == 0 else (30,72,48),np.float32); img = np.zeros((S,S,3),np.uint8); img[:] = (30,70,55); al = np.zeros((S,S),np.uint8)
    for k in range(9): # twigs
        a = rng.uniform(-1.2,1.2); cv2.line(img,(S//2,S-30),(int(S/2+math.sin(a)*S*.42),int(S-30-math.cos(a)*S*.8)),(35,48,58),9,cv2.LINE_AA); cv2.line(al,(S//2,S-30),(int(S/2+math.sin(a)*S*.42),int(S-30-math.cos(a)*S*.8)),255,9,cv2.LINE_AA)
    n = 62 if kind == 0 else 210
    for i in range(n):
        rr = math.sqrt(rng.uniform(0,1))*S*.40; t = rng.uniform(0,6.283); c = (S/2+math.cos(t)*rr*1.02, S*.47+math.sin(t)*rr*.98); f = .55+.6*i/n+rng.uniform(-.1,.14)
        col = base*f*np.array((1,1,rng.uniform(.9,1.45))); leaf(img,al,c,rng.uniform(105,160) if kind == 0 else rng.uniform(72,104),rng.uniform(-1.5,1.5)+(0 if kind==0 else t),tuple(float(v) for v in np.clip(col,0,255)),kind)
    im = cv2.resize(np.dstack([img,al]),(1024,1024),interpolation=cv2.INTER_AREA); cv2.imwrite(f"../site/assets/tex/leaf_{name}.webp",im,[cv2.IMWRITE_WEBP_QUALITY,86])
