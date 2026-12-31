"""Rider off-bike motion from CMU captures: get up from the ground, walk, stand. Written as world rotations per bone."""
import sys, json, math, numpy as np; sys.path.insert(0,".")
import bpy
from bvh import load, cycle, sl, rot
bpy.ops.wm.open_mainfile(filepath="/home/claude/w/rider2.blend"); rig = next(o for o in bpy.data.objects if o.type == "ARMATURE")
sys.argv = ["x"]; src = open("people.py").read(); ns = {"np":np,"math":math}
exec(src[src.index("MAP = {"):src.index("def pin(")], ns); MAP,CH,YUP,short,ax = (ns[k] for k in ("MAP","CH","YUP","short","ax"))
names = list(MAP); B = {b.name: np.array(b.head_local) for b in rig.data.bones}; rh = {n: YUP@B[n] for n in names}; par = {b.name: b.parent.name if b.parent else None for b in rig.data.bones}
dt = {n: rh[CH[n]]-rh[n] if n in CH else np.array([0,1.,.1]) for n in names}; leg = np.linalg.norm(rh["thigh_l"]-rh["calf_l"])+np.linalg.norm(rh["calf_l"]-rh["foot_l"])
AL = lambda off: {n: np.eye(3) if n.split("_")[0] in ("pelvis","spine","neck","head","clavicle","foot","ball") else short(dt[n] if "hand" not in n else dt["lowerarm_"+n[-1]], off[MAP[n]]) for n in names}
def relax(R, k=.44):
    for L in ("Left","Right"):
        sp,sh,ua,fo,ha = (R[q].copy() for q in ("Spine1",L+"Shoulder",L+"Arm",L+"ForeArm",L+"Hand"))
        for f in range(len(sp)):
            S1 = sp[f]@sl(np.eye(3),sp[f].T@sh[f],.35); U1 = sl(ua[f],S1@(sh[f].T@ua[f]),.5); F1 = U1@sl(np.eye(3),ua[f].T@fo[f],k); H1 = F1@sl(np.eye(3),fo[f].T@ha[f],.4); R[L+"Shoulder"][f],R[L+"Arm"][f],R[L+"ForeArm"][f],R[L+"Hand"][f] = S1,U1,F1,H1
RAD = {"pelvis":.115,"spine_02":.12,"spine_03":.125,"head":.10,"hand_l":.035,"hand_r":.035,"foot_l":rh["foot_l"][1],"foot_r":rh["foot_r"][1],"ball_l":rh["ball_l"][1],"ball_r":rh["ball_r"][1],"calf_l":.055,"calf_r":.055,"lowerarm_l":.05,"lowerarm_r":.05}
def quat(M):
    q = __import__("mathutils").Matrix(M.tolist()).to_quaternion(); return [round(v,4) for v in (q.x,q.y,q.z,q.w)]
def bake(R, off, hip, fix=True):
    al = AL(off); F = len(hip); base = {n: np.array([R[MAP[n]][f]@al[n] for f in range(F)]) for n in names}
    if fix:
        for n in ("pelvis","spine_01","spine_02","spine_03","neck_01","head"): u,_,v = np.linalg.svd(base[n].mean(0)); fx = (u@v).T; base[n] = np.array([ax("x",{"spine_03":3,"neck_01":5}.get(n,1))@fx@r for r in base[n]])
    q, p, low = [], [], []
    for f in range(F):
        pos = {}
        for b in rig.data.bones:
            n = b.name
            if n in MAP: pos[n] = hip[f] if par[n] not in pos else pos[par[n]]+base[par[n]][f]@(rh[n]-rh[par[n]])
        low.append(min(pos[k][1]-r for k,r in RAD.items())); q.append([quat(base[n][f]) for n in names]); p.append(hip[f])
    low = np.convolve(np.pad(low,3,"edge"),np.ones(7)/7,"valid"); return dict(q=q,p=[[round(float(v),4) for v in (x-np.array([0,l,0]))] for x,l in zip(p,low)])
out = dict(names=names)
c = cycle("/home/claude/w/rawmotion/raw/02_01.bvh"); relax(c["R"]); hp = c["hip"]*leg*np.array([.9,1,0]); hp[:,1] += rh["pelvis"][1]; out["walk"] = dict(**bake(c["R"],c["off"],hp),stride=c["stride"]*leg)
J,GR,P,ft = load("/home/claude/w/rawmotion2/raw/77_16.bvh"); off = c["off"]; a,b = 150,585; fr = np.arange(a,b,1/30/ft)
# face forward at the end, finish on the spot
lh = P["LeftUpLeg"][b]-P["RightUpLeg"][b]; yaw = math.atan2(-lh[2],lh[0]); H = rot("Y",np.array(-yaw)); ll = np.linalg.norm(next(j for j in J if j["name"]=="LeftLeg")["off"])+np.linalg.norm(next(j for j in J if j["name"]=="LeftFoot")["off"]); s = leg/ll
R = {j["name"]: np.array([H@sl(GR[j["name"]][int(f)],GR[j["name"]][int(f)+1],f%1) for f in fr]) for j in J}; hip = np.array([H@((P["Hips"][int(f)]-P["Hips"][b])*np.array([1,0,1])+P["Hips"][int(f)]*np.array([0,1,0]))*s for f in fr]); relax(R,.9); out["getup"] = bake(R,off,hip,False)
J,GR,P,ft = load("/home/claude/w/rawmotion2/raw/111_28.bvh"); f = 900; lh = P["LeftUpLeg"][f]-P["RightUpLeg"][f]; H = rot("Y",np.array(-math.atan2(-lh[2],lh[0]))); R = {j["name"]: np.array([H@GR[j["name"]][f]]) for j in J}; relax(R); out["idle"] = bake(R,off,np.array([rh["pelvis"]]))
json.dump(out,open("../site/assets/riderclips.json","w"),separators=(",",":")); print({k:(len(v["q"]),v["p"][0],v["p"][-1]) for k,v in out.items() if k != "names"})
