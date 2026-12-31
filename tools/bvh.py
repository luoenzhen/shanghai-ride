"""CMU motion capture -> loopable walk cycles as per-bone world rotations (y up, facing +z, left = +x)."""
import numpy as np
def rot(ax,a):
    c,s = np.cos(a),np.sin(a); R = np.zeros(a.shape+(3,3)); i,j = {"X":(1,2),"Y":(2,0),"Z":(0,1)}[ax]; k = {"X":0,"Y":1,"Z":2}[ax]
    R[...,k,k] = 1; R[...,i,i] = c; R[...,j,j] = c; R[...,i,j] = -s; R[...,j,i] = s; return R
def load(p):
    J = []; st = []; lines = open(p).read().split("\n"); i = 0
    for i,l in enumerate(lines):
        t = l.split()
        if not t: continue
        if t[0] in ("ROOT","JOINT"): J.append(dict(name=t[1],par=st[-1] if st else -1,ch=[])); cur = len(J)-1
        elif t[0] == "End": J.append(dict(name=J[st[-1]]["name"]+"_end",par=st[-1],ch=[])); cur = len(J)-1
        elif t[0] == "{": st.append(cur)
        elif t[0] == "}": st.pop()
        elif t[0] == "OFFSET": J[cur]["off"] = np.array([float(x) for x in t[1:4]])
        elif t[0] == "CHANNELS": J[cur]["ch"] = t[2:]
        elif t[0] == "MOTION": break
    n = int(lines[i+1].split()[1]); ft = float(lines[i+2].split()[2]); D = np.array([[float(x) for x in l.split()] for l in lines[i+3:i+3+n] if l.strip()]); c = 0; G = {}; P = {}
    for j in J:
        R = np.tile(np.eye(3),(len(D),1,1)); T = np.tile(j["off"],(len(D),1))
        for h in j["ch"]:
            v = D[:,c]; c += 1
            if h.endswith("position"): T[:,"XYZ".index(h[0])] = v+(0 if j["par"] >= 0 else 0)
            else: R = R @ rot(h[0],np.radians(v))
        if j["par"] < 0: G[j["name"]] = R; P[j["name"]] = T
        else: q = J[j["par"]]["name"]; G[j["name"]] = G[q] @ R; P[j["name"]] = P[q]+np.einsum("nij,nj->ni",G[q],T)
    return J, G, P, ft
def sl(A,B,t):
    M = A+(B-A)*t; u,_,v = np.linalg.svd(M); return u @ v
def cycle(p, N=32, lo=.8, hi=1.55):
    J,G,P,ft = load(p); hip = P["Hips"]; F = len(hip); L,R = P["LeftFoot"],P["RightFoot"]
    v = hip[-1]-hip[0]; a = np.linalg.norm(np.diff(hip[::12],axis=0)[:,[0,2]],axis=1); sp = np.convolve(a,np.ones(5)/5,"same")
    # local heading over a second of motion, step signal = left foot ahead of right foot
    k = int(.5/ft); hd = np.array([hip[min(F-1,i+k)]-hip[max(0,i-k)] for i in range(F)]); hd[:,1] = 0; hd /= np.linalg.norm(hd,axis=1,keepdims=True)+1e-9
    s = np.einsum("ni,ni->n",L-R,hd); s = np.convolve(s,np.ones(9)/9,"same"); pk = [i for i in range(20,F-20) if s[i] == s[max(0,i-40):i+40].max() and s[i] > s.max()*.6]
    best = None
    for x,y in zip(pk,pk[1:]):
        T = (y-x)*ft
        if not lo < T < hi or x < 25 or hd[x]@hd[y] < .985: continue
        e = sum(np.linalg.norm(G[b][x]-G[b][y]) for b in ("LeftUpLeg","RightUpLeg","LeftArm","RightArm","Spine1","LeftLeg","RightLeg"))
        if best is None or e < best[0]: best = (e,x,y)
    if not best: return None
    e,x,y = best; T = y-x; h = hip[y]-hip[x]; an = np.arctan2(h[0],h[2]); H = rot("Y",np.array(-an)); out = {}; hp = []; fr = [x+T*i/N for i in range(N)]
    at = lambda b,f: sl(G[b][int(f)],G[b][min(F-1,int(f)+1)],f%1)
    for j in J:
        b = j["name"]; q = []
        for i,f in enumerate(fr):
            M = at(b,f); w = max(0,(i/N-.72)/.28); w = w*w*(3-2*w)
            if w > 0 and f-T >= 0: M = sl(M,at(b,f-T),w)
            q.append(H @ M)
        out[b] = np.array(q)
    for i,f in enumerate(fr): q = hip[int(f)]-(hip[x]+h*(f-x)/T); hp.append(H @ q)
    hp = np.array(hp); hp -= hp.mean(0); leg = np.linalg.norm(next(j for j in J if j["name"]=="LeftLeg")["off"])+np.linalg.norm(next(j for j in J if j["name"]=="LeftFoot")["off"]); off = {}
    for j in J:
        c = [k for k in J if k["par"] >= 0 and J[k["par"]] is j and np.linalg.norm(k["off"]) > 1e-3]
        pick = {"Hips":"LowerBack","Spine1":"Neck"}.get(j["name"]); d = next((k for k in c if k["name"] == pick),c[0] if c else None)
        if d is None or np.linalg.norm(d["off"]) < 1e-3: off[j["name"]] = np.array([0,1.,0])
        else: off[j["name"]] = d["off"]/np.linalg.norm(d["off"])
    return dict(R=out,hip=hp/leg,dur=T*ft,stride=np.hypot(h[0],h[2])/leg,off=off,err=e)
if __name__ == "__main__":
    import glob
    for f in sorted(glob.glob("/home/claude/w/rawmotion/raw/*.bvh")):
        try: c = cycle(f); print(f[-9:-4], c and "%.2fs stride %.2f legs -> %.2f m/s err %.2f"%(c["dur"],c["stride"],c["stride"]*.83/c["dur"],c["err"]))
        except Exception as e: print(f[-9:-4],"x",e)
