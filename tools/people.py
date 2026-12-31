"""Pedestrians: CC0 MakeHuman bodies, simulated clothing, baked shading, motion-capture gaits. Skinned on the GPU."""
import sys; sys.path.insert(0,".")
from mh import *
from cloth import *
from bvh import cycle, sl
import numpy as np, struct, gzip, cv2, glob, random
from mathutils.bvhtree import BVHTree
MO = "/home/claude/w/rawmotion/raw/"
S = [dict(g=1,cl="male_casualsuit05",sh="shoes02",hair="short02",skin="young_asian_male",age=.46,w=.45,h=.55,clip="02_01",m=.55),
 dict(g=0,cl="male_casualsuit05",sh="shoes06",hair="ponytail01",skin="young_asian_female",age=.42,w=.38,h=.52,clip="35_01",m=.4),
 dict(g=1,cl="male_elegantsuit01",sh="shoes03",hair="short04",skin="young_asian_male",age=.5,w=.48,h=.6,clip="07_01",m=.5),
 dict(g=0,cl="female_elegantsuit01",sh="shoes03",hair="bob01",skin="young_asian_female",age=.46,w=.38,h=.5,clip="16_15",m=.4),
 dict(g=1,cl="male_casualsuit01",sh="shoes04",hair="short01",skin="middleage_asian_male",age=.66,w=.58,h=.45,clip="114_13",m=.45),
 dict(g=0,cl="male_casualsuit03",sh="shoes05",hair="long01",skin="young_asian_female",age=.4,w=.36,h=.55,clip="43_01",m=.4),
 dict(g=1,cl="male_casualsuit03",sh="shoes06",hair="short03",skin="young_asian_male",age=.42,w=.42,h=.62,clip="136_21",m=.6),
 dict(g=0,cl="male_casualsuit01",sh="shoes02",hair="bob01",skin="middleage_asian_female",age=.62,w=.52,h=.42,clip="08_04",m=.4)]
MAP = {"pelvis":"Hips","spine_01":"LowerBack","spine_02":"Spine","spine_03":"Spine1","neck_01":"Neck1","head":"Head"}
for s,L in (("l","Left"),("r","Right")): MAP.update({"clavicle_"+s:L+"Shoulder","upperarm_"+s:L+"Arm","lowerarm_"+s:L+"ForeArm","hand_"+s:L+"Hand","thigh_"+s:L+"UpLeg","calf_"+s:L+"Leg","foot_"+s:L+"Foot","ball_"+s:L+"ToeBase"})
CH = {"pelvis":"spine_01","spine_01":"spine_02","spine_02":"spine_03","spine_03":"neck_01","neck_01":"head"}
for s in "lr": CH.update({"clavicle_"+s:"upperarm_"+s,"upperarm_"+s:"lowerarm_"+s,"lowerarm_"+s:"hand_"+s,"thigh_"+s:"calf_"+s,"calf_"+s:"foot_"+s,"foot_"+s:"ball_"+s})
YUP = np.array([[1,0,0],[0,0,1],[0,-1,0]],float); N = 32
def short(a,b):
    a = a/np.linalg.norm(a); b = b/np.linalg.norm(b); v = np.cross(a,b); c = a@b; K = np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c+1e-9)
def ax(k,d):
    a = math.radians(d); c,s = math.cos(a),math.sin(a); return np.array({"x":[[1,0,0],[0,c,-s],[0,s,c]],"y":[[c,0,s],[0,1,0],[-s,0,c]],"z":[[c,-s,0],[s,c,0],[0,0,1]]}[k])
def pin(rest, o):
    z = rest[:,2]; w = np.zeros(len(z)); zn = pin.neck; zw = pin.waist; w[z > zn-.012] = 1; w = np.maximum(w, np.clip(1-np.abs(z-zw)/.05,0,1)*.9); w = np.maximum(w, np.clip(1-(z-pin.ank)/.05,0,1)*.7)
    w = np.maximum(w, np.clip((z-pin.neck+.10)/.09,0,1)*.6); arm = np.abs(rest[:,0]) > pin.wrist; w[arm] = np.maximum(w[arm],.8); return np.maximum(w,.045)
def bakeAO(objs, rig, rays=40, dist=.42):
    V, F = [], []; P = {}
    for o in objs:
        p = coords(o); b = len(V); P[o.name] = p; V += [tuple(x) for x in p]; F += [tuple(b+i for i in f.vertices) for f in o.data.polygons]
    T = BVHTree.FromPolygons(V,F); r = random.Random(1); D = []
    while len(D) < rays:
        v = Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1)))
        if v.length > .1: D.append(v.normalized())
    out = {}
    for o in objs:
        a = np.zeros(len(o.data.vertices),np.float32)
        for v in o.data.vertices:
            n = v.normal; q = v.co+n*.0035; s = t = 0.
            for d in D:
                c = d.dot(n)
                if c < 0: d,c = -d,-c
                t += c; h = T.ray_cast(q,d,dist)[3]
                s += c*(1. if h is None else (h/dist)**.8)
            a[v.index] = s/max(t,1e-4)
        out[o.name] = a
    return out
def finger_curl(rig, H, deg):
    bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode="POSE")
    from mathutils import Quaternion
    for pb in rig.pose.bones:
        n = pb.name
        if any(k in n for k in ("index","middle","ring","pinky")):
            side = 1 if n.endswith("_l") else -1; j = int([c for c in n if c.isdigit()][-1]); i1 = rig.data.bones["index_01_"+n[-1]].head_local; p1 = rig.data.bones["pinky_01_"+n[-1]].head_local
            axw = (p1-i1).normalized()*side; pb.rotation_mode = "QUATERNION"; pb.rotation_quaternion = Quaternion(pb.bone.matrix_local.to_3x3().inverted() @ axw, math.radians(deg[j-1]+(4 if "pinky" in n else 0)))
    bpy.ops.object.mode_set(mode="OBJECT")
    for o in H:
        bpy.context.view_layer.objects.active = o; m = next(m for m in o.modifiers if m.type=="ARMATURE"); bpy.ops.object.modifier_copy(modifier=m.name); bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode="POSE"); bpy.ops.pose.armature_apply(); bpy.ops.object.mode_set(mode="OBJECT")
def set_world(rig, D):
    """Apply world-space rotation deltas (Blender axes) down the chain."""
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
    for b in rig.data.bones:
        if b.name in D:
            pb = rig.pose.bones[b.name]; h = pb.matrix.translation.copy(); R = Matrix(D[b.name].tolist()) @ b.matrix_local.to_3x3(); pb.matrix = Matrix.Translation(h) @ R.to_4x4(); bpy.context.view_layer.update()
def add_brows(b, brow):
    o = [HumanService.add_mhclo_asset(f"{A}/eyebrows/{brow}/{brow}.mhclo", b, asset_type="Eyebrows", subdiv_levels=0, material_type="GAMEENGINE"), HumanService.add_mhclo_asset(f"{A}/eyelashes/eyelashes02/eyelashes02.mhclo", b, asset_type="Eyelashes", subdiv_levels=0, material_type="GAMEENGINE")]; return o
def imgs(o):
    r = {}
    for m in o.data.materials:
        for n in m.node_tree.nodes:
            if n.type == "TEX_IMAGE" and n.image: r["n" if "normal" in n.image.name.lower() else "c"] = bpy.path.abspath(n.image.filepath)
    return r
def preview(parts, rig, f):
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = 20; sc.cycles.use_denoising = False; sc.render.resolution_x = 1200; sc.render.resolution_y = 760
    w = bpy.data.worlds.get("w") or bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.6,.68,.8,1); w.node_tree.nodes["Background"].inputs[1].default_value = .8
    L = bpy.data.objects.new("L", bpy.data.lights.new("L","SUN")); L.data.energy = 3.2; L.rotation_euler = (.9,.2,.9); sc.collection.objects.link(L); cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 62; out = []
    for k,p in enumerate(((1.3,-3.6,1.25),(1.2,3.6,1.3))):
        cam.location = p; cam.rotation_euler = (Vector((0,0,.86))-cam.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath = f+str(k)+".png"; bpy.ops.render.render(write_still=True); out.append(cv2.imread(f+str(k)+".png")[:,250:950])
    cv2.imwrite(f+".jpg", np.hstack(out)); [bpy.data.objects.remove(x) for x in (L,cam)]
def main(only=None):
    for idx,s in enumerate(S):
        if only is not None and idx not in only: continue
        for o in list(bpy.data.objects): bpy.data.objects.remove(o)
        b, rig, obs = human(gender=s["g"],age=s["age"],muscle=s["m"],weight=s["w"],height=s["h"],clothes=(s["cl"],s["sh"]),hair=s["hair"],skin=s["skin"]); br = add_brows(b,"eyebrow00%d"%(1+idx%8)); parts = dict(body=obs[0],top=obs[1],shoe=obs[2],hair=obs[3],eye=obs[4],brow=br[0],lash=br[1])
        for o in parts.values(): freeze(o)
        finger_curl(rig, parts.values(), (16,26,14)); B = {x.name: np.array(x.head_local) for x in rig.data.bones}; names = [n for n in MAP]
        # neutral standing pose with the arms hanging, used for the cloth simulation
        up = {}
        for sd,sg in (("l",1),("r",-1)): 
            R = ax("y",sg*29); R2 = ax("x",-6) @ R
            for n in ("upperarm_","lowerarm_","hand_"): up[n+sd] = R2
            up["lowerarm_"+sd] = ax("x",4) @ R2; up["hand_"+sd] = up["lowerarm_"+sd]
        set_world(rig, up); pin.neck = B["neck_01"][2]-.015; pin.waist = B["pelvis"][2]+.075; pin.ank = .075; pin.wrist = abs(B["hand_l"][0])-.035
        top = drape(parts["top"], rig, parts["body"], sub=0 if len(parts["top"].data.vertices) > 6000 else 1, frames=22, loose=.022, pin=pin)
        for sm in range(1): bpy.context.view_layer.objects.active = parts["body"]
        for o in parts.values():
            for p in o.data.polygons: p.use_smooth = True
            o.data.update()
        # shade in the hanging-arm pose, stored on the vertices
        P0 = {k: coords(o).copy() for k,o in parts.items()}; Ms = {k: skin_mats(o,rig) for k,o in parts.items()}
        for k,o in parts.items(): o.data.vertices.foreach_set("co", np.einsum("nij,nj->ni",Ms[k],np.c_[P0[k],np.ones(len(P0[k]))])[:,:3].astype(np.float32).ravel()); o.data.update()
        ao = bakeAO([parts[k] for k in ("body","top","shoe","hair")], rig)
        for k,o in parts.items():
            o.data.vertices.foreach_set("co", P0[k].astype(np.float32).ravel()); o.data.update(); at = o.data.attributes.new("ao","FLOAT","POINT"); at.data.foreach_set("value", ao.get(o.name, np.full(len(o.data.vertices),.9,np.float32)))
        if 'render' in sys.argv: preview(parts, rig, f'/home/claude/w/bake/person{idx}')
        if 'stop' in sys.argv: continue
        # texture atlas: colour, and normal.xy + tint mask
        A_ = np.zeros((1536,2048,4),np.uint8); Nn = np.zeros((1536,2048,3),np.uint8); Nn[:] = (128,128,0); SL = dict(body=(0,0,1024),top=(1024,0,1024),shoe=(0,1024,512),hair=(512,1024,512),brow=(1024,1024,256),lash=(1280,1024,256),eye=(1536,1024,256))
        for k,o in parts.items():
            f = imgs(o); x,y,z = SL[k]; im = cv2.imread(f["c"],cv2.IMREAD_UNCHANGED); im = im if im.shape[2] == 4 else np.dstack([im,np.full(im.shape[:2],255,np.uint8)]); im = cv2.resize(im,(z,z),interpolation=cv2.INTER_AREA); mask = np.zeros((z,z),np.float32)
            if k == "top":
                c = im[...,:3].astype(np.float32)/255; B_,G_,R_ = c[...,0],c[...,1],c[...,2]; lum = c.mean(2); V_,U_ = np.mgrid[0:z,0:z]/z
                if "casualsuit05" in s["cl"]: mask = ((B_ < G_*1.06)&(abs(R_-G_) < .06)&(lum < .5)&(V_ < 1)).astype(np.float32)
                elif "casualsuit03" in s["cl"]: mask = ((R_ > B_*.9)&(lum < .62)&~((B_ > R_*1.15))).astype(np.float32)
                elif "female_elegant" in s["cl"]: mask = (V_ > -1).astype(np.float32)
                elif "casualsuit01" in s["cl"]: mask = (B_ > R_*1.05).astype(np.float32)*.8
                else: mask = np.ones((z,z),np.float32)*.8
                mask = cv2.GaussianBlur(mask,(0,0),1.2); g = lum/max(.02,(lum*mask).sum()/max(1,mask.sum()))*.42; im[...,:3] = np.clip((c*(1-mask[...,None])+np.repeat(g[...,None],3,2)*mask[...,None])*255,0,255)
                j = im[...,:3].astype(np.float32)/255; jl = j.mean(2); jm = ((j[...,0] > j[...,2]*1.03)&(mask < .3)); dk = [.62,.42,.8,.8,.5,.36,.55,.42][idx]; jj = j*(dk*(jl/.42+.05)**-.45)[...,None]; im[...,:3][jm] = np.clip(jj*255,0,255)[jm]
                aof = glob.glob(f"{A}/clothes/{s['cl']}/*ao*.png")
                if aof and "03" not in s["cl"] and "05" not in s["cl"]: a = cv2.resize(cv2.imread(aof[0]),(z,z),interpolation=cv2.INTER_AREA).astype(np.float32)/255; im[...,:3] = im[...,:3]*(.55+.45*np.maximum(a,.35))
                im[...,3] = 255
            if k == "hair":
                c = im[...,:3].astype(np.float32); l = c.mean(2,keepdims=True); t = np.array([(20,17,16),(24,20,19),(18,17,17),(30,24,22),(74,74,76),(34,26,22),(22,19,18),(40,36,36)][idx],np.float32); im[...,:3] = np.clip(l/max(4,l[im[...,3]>90].mean())*t,0,255)
            if k == "shoe": c = im[...,:3].astype(np.float32); l = c.mean(2,keepdims=True); im[...,:3] = np.clip((l+(c-l)*.25)*(.62 if idx%2 else .85),0,255)
            if k in ("body","shoe"): im[...,3] = 255
            A_[y:y+z,x:x+z] = im; 
            nf = f.get("n") or next(iter(glob.glob(os.path.dirname(f["c"])+"/*normal*")),None)
            if nf and k in ("top","shoe"): n = cv2.resize(cv2.imread(nf),(z,z),interpolation=cv2.INTER_AREA); hole = n[...,0] < 60; n[hole] = (255,128,128); Nn[y:y+z,x:x+z,2] = n[...,2]; Nn[y:y+z,x:x+z,1] = n[...,1]
            Nn[y:y+z,x:x+z,0] = (mask*255).astype(np.uint8)
        cv2.imwrite(f"../site/assets/p{idx}_c.webp",A_,[cv2.IMWRITE_WEBP_QUALITY,84]); cv2.imwrite(f"../site/assets/p{idx}_n.webp",cv2.resize(Nn,(1536,1152),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,86])
        # meshes: full detail and a light version for the distance
        bi = {n:i for i,n in enumerate(names)}; bi["Root"] = 0
        def bone(n):
            if n in bi: return bi[n]
            return bi["hand_"+n[-1]] if n[-2:] in ("_l","_r") else None
        blob = b""; info = []
        for lod in (0,1):
            pos, nor, uv_, sk, wt, sh, tr = [], [], [], [], [], [], []
            for k,o in parts.items():
                if lod:
                    if k in ("brow","lash"): continue
                    n = len(o.data.polygons)*2; goal = dict(body=1100,top=2000,shoe=420,hair=560,eye=40)[k]; bpy.context.view_layer.objects.active = o; m = o.modifiers.new("d","DECIMATE"); m.ratio = min(1,goal/n); bpy.ops.object.modifier_move_to_index(modifier="d",index=0); bpy.ops.object.modifier_apply(modifier="d")
                me = o.data; me.calc_loop_triangles(); U = me.uv_layers.active.data; x,y,z = SL[k]; seen = {}; G = {g.index:bone(g.name) for g in o.vertex_groups}; A0 = me.attributes["ao"].data; W = []
                for v in me.vertices:
                    d = {}
                    for g in v.groups:
                        if G[g.group] is not None: d[G[g.group]] = d.get(G[g.group],0)+g.weight
                    t = sorted(d.items(),key=lambda q:-q[1])[:4] or [(bi["head"],1.)]; q = sum(w for _,w in t) or 1; W.append(([i for i,_ in t]+[0]*(4-len(t)),[w/q for _,w in t]+[0]*(4-len(t))))
                for t in me.loop_triangles:
                    for li in t.loops:
                        vi = me.loops[li].vertex_index; u,vv = U[li].uv; key = (vi,round(u,4),round(vv,4))
                        if key not in seen:
                            seen[key] = len(pos); v = me.vertices[vi]; nn = me.corner_normals[li].vector if k != "hair" else v.normal; pos.append((v.co.x,v.co.z,-v.co.y)); nor.append((nn.x,nn.z,-nn.y)); uv_.append(((x+(u%1.0001)*z)/2048,(y+(1-vv%1.0001)*z)/1536)); sk.append(W[vi][0]); wt.append(W[vi][1]); a = A0[vi].value if vi < len(A0) else 1; sh.append(min(1,max(0,a)))
                        tr.append(seen[key])
            nv = len(pos); P_ = np.round(np.array(pos)*15000).astype(np.int16); W_ = np.round(np.array(wt)*255).astype(int); W_[:,0] += 255-W_.sum(1); kind = 0
            d = P_.tobytes()+np.array(np.array(sh)*32767,np.int16).tobytes(); 
            raw = np.zeros(nv,dtype=[("p","<i2",4),("n","i1",4),("u","<u2",2),("s","u1",4),("w","u1",4)]); raw["p"][:,:3] = P_; raw["p"][:,3] = (np.array(sh)*32767).astype(np.int16); raw["n"][:,:3] = np.round(np.clip(np.array(nor),-1,1)*127); raw["u"] = np.round(np.clip(np.array(uv_),0,1)*65535); raw["s"] = np.array(sk); raw["w"] = np.clip(W_,0,255)
            ix = np.array(tr,np.uint32); info.append((nv,len(ix))); blob += raw.tobytes()+ix.tobytes()
        # motion: walk, walk with umbrella, stand with phone
        c = cycle(MO+s["clip"]+".bvh",N); rh = {n: YUP@B[n] for n in names}; dt = {n: (rh[CH[n]]-rh[n]) if n in CH else {"head":np.array([0,1.,.1]),"hand_l":rh["hand_l"]-rh["lowerarm_l"],"hand_r":rh["hand_r"]-rh["lowerarm_r"]}.get(n, np.array([0,-.05,1.])) for n in names}
        par = {b.name: b.parent.name if b.parent else None for b in rig.data.bones}; leg = np.linalg.norm(rh["thigh_l"]-rh["calf_l"])+np.linalg.norm(rh["calf_l"]-rh["foot_l"]); clips = []
        AL = {n: short(dt[n],c["off"][MAP[n]]) for n in names}
        for n in ("pelvis","spine_01","spine_02","spine_03","neck_01","head","clavicle_l","clavicle_r","foot_l","foot_r","ball_l","ball_r"): AL[n] = np.eye(3)
        # marker-based arms read as over-flexed on a clothed body: relax elbows, wrists and shoulders towards neutral
        for L in ("Left","Right"):
            sp,sh,ua,fo,ha = (c["R"][k].copy() for k in ("Spine1",L+"Shoulder",L+"Arm",L+"ForeArm",L+"Hand"))
            for f in range(N):
                S1 = sp[f]@sl(np.eye(3),sp[f].T@sh[f],.35); U1 = sl(ua[f],S1@(sh[f].T@ua[f]),.5); F1 = U1@sl(np.eye(3),ua[f].T@fo[f],.44); H1 = F1@sl(np.eye(3),fo[f].T@ha[f],.25); c["R"][L+"Shoulder"][f],c["R"][L+"Arm"][f],c["R"][L+"ForeArm"][f],c["R"][L+"Hand"][f] = S1,U1,F1,H1
        for sd in "lr": AL["hand_"+sd] = AL["lowerarm_"+sd]   # the capture has no hand direction of its own
        base = {n: np.array([c["R"][MAP[n]][f] @ AL[n] for f in range(N)]) for n in names}
        # remove any constant lean or twist that is only marker placement
        for n in ("pelvis","spine_01","spine_02","spine_03","neck_01","head"):
            m = base[n].mean(0); u,_,v = np.linalg.svd(m); fix = (u@v).T; keep = ax("x",{"spine_03":3,"neck_01":5,"head":1}.get(n,1)); base[n] = np.array([keep @ fix @ r for r in base[n]])
        stand = {}
        for n in names: u,_,v = np.linalg.svd(base[n].mean(0)); stand[n] = u@v
        for sd in "lr": stand["thigh_"+sd] = short(dt["thigh_"+sd],np.array([(.045 if sd=="l" else -.045),-1,.02])); stand["calf_"+sd] = short(dt["calf_"+sd],np.array([(.03 if sd=="l" else -.03),-1,-.05])); stand["foot_"+sd] = ax("y",9 if sd=="l" else -12); stand["ball_"+sd] = stand["foot_"+sd]
        hold = lambda S_,sd,u,f: {("upperarm_"+sd): S_ @ short(dt["upperarm_"+sd],np.array(u)), ("lowerarm_"+sd): S_ @ short(dt["lowerarm_"+sd],np.array(f)), ("hand_"+sd): S_ @ short(dt["hand_"+sd],np.array(f))}
        hands = []
        for ci in range(3):
            fr = []
            for f in range(N):
                D = {n: base[n][f] for n in names} if ci < 2 else dict(stand); t = 2*math.pi*f/N
                if ci == 1: D.update(hold(sl(np.eye(3),D["spine_03"],.5),"r",(-.30,-.88,.30),(.16,.80,.58)))
                if ci == 2:
                    sw = ax("z",1.2*math.sin(t)) @ ax("x",.8*math.sin(2*t)); 
                    for n in ("spine_01","spine_02","spine_03","neck_01","clavicle_l","clavicle_r","upperarm_l","lowerarm_l","hand_l"): D[n] = sw @ D[n]
                    D["head"] = sw @ ax("x",24+2*math.sin(t)) @ ax("y",5*math.sin(t)); D["neck_01"] = ax("x",12) @ D["neck_01"]; D.update(hold(sw,"r",(-.24,-.93,.26),(.30,.42,.85)))
                pos = {}; 
                for b in rig.data.bones:
                    n = b.name
                    if n not in bi or n == "Root": continue
                    q = par[n]
                    pos[n] = rh[n]+(np.array([c["hip"][f][0]*.9,0,0])*leg if ci < 2 else 0) if q not in pos else pos[q]+D[q]@(rh[n]-rh[q])
                low = min(min(pos["ball_"+sd][1]-rh["ball_"+sd][1], pos["foot_"+sd][1]-rh["foot_"+sd][1]) for sd in "lr"); fr.append((D,pos,low))
            lows = np.array([x[2] for x in fr]); lows = np.convolve(np.r_[lows[-1:],lows,lows[:1]],[.2,.6,.2],"valid"); hands.append(np.mean([x[1]["hand_r"]-np.array([0,l,0]) for x,l in zip(fr,lows)],0))
            for (D,pos,_),lo in zip(fr,lows):
                m = np.zeros((len(names),3,4),np.float32)
                for n in names: m[bi[n],:,:3] = D[n]; m[bi[n],:,3] = pos[n]-np.array([0,lo,0])-D[n]@rh[n]
                clips.append(m)
        M_ = np.array(clips,np.float32).astype(np.float16); hd = struct.pack("<8I",info[0][0],info[0][1],info[1][0],info[1][1],len(names),N,3,0)+struct.pack("<8f",c["dur"],c["stride"]*leg,*hands[1],*hands[2])
        open(f"../site/assets/p{idx}.bin","wb").write(gzip.compress(hd+blob+M_.tobytes(),9)); print("PERSON",idx,info,"dur %.2f speed %.2f"%(c["dur"],c["stride"]*leg/c["dur"]),hands[1].round(2),flush=True)
        bpy.ops.wm.save_as_mainfile(filepath=f"/home/claude/w/p{idx}.blend")
main([int(x) for x in sys.argv[1].split(",")] if len(sys.argv) > 1 else None)
