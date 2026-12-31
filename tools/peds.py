"""Pedestrians: CC0 MakeHuman people with a baked walk cycle (vertex animation)."""
import sys; sys.path.insert(0,".")
from mh import *
import numpy as np, struct, gzip, cv2, json
SPEC = [dict(gender=1,clothes=("male_casualsuit03","shoes04"),hair="short02",skin="middleage_asian_male",age=.55,weight=.55),
 dict(gender=0,clothes=("female_casualsuit01","shoes05"),hair="ponytail01",skin="young_asian_female",age=.4,weight=.4),
 dict(gender=1,clothes=("male_elegantsuit01","shoes03"),hair="short04",skin="young_asian_male",age=.45,weight=.45),
 dict(gender=0,clothes=("female_elegantsuit01","shoes03"),hair="bob01",skin="young_asian_female",age=.45,weight=.42),
 dict(gender=1,clothes=("male_casualsuit01","shoes02"),hair="short01",skin="old_asian_male",age=.75,weight=.55),
 dict(gender=0,clothes=("male_casualsuit05","shoes02"),hair="long01",skin="young_asian_female",age=.42,weight=.42)]
F = 24; meta = []
for idx, s in enumerate(SPEC):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    sp = dict(s); sp.setdefault("height",.5); b, rig, obs = human(**sp)
    imgs = []
    for k,o in enumerate(obs):
        freeze(o); im = next(n.image for m in o.data.materials for n in m.node_tree.nodes if n.type=="TEX_IMAGE" and n.image and ("diffuse" in n.image.name or "eye" in n.image.name))
        p = np.array(im.pixels[:],np.float32).reshape(im.size[1],im.size[0],4)[::-1]; imgs.append(p)
        n = len(o.data.vertices); goal = {0:1500,1:1100,2:360}.get(k,420 if k==3 else 60)
        if n > goal:
            m = o.modifiers.new("d","DECIMATE"); m.ratio = goal/n; bpy.context.view_layer.objects.active = o
            bpy.ops.object.modifier_move_to_index(modifier="d", index=0); bpy.ops.object.modifier_apply(modifier="d")
    AT = np.zeros((1024,1024,4),np.float32); slot = [(0,0,512),(512,0,512),(0,512,512),(512,512,512),(0,0,512)]
    for k,p in enumerate(imgs[:4]):
        x,y,z = slot[k]; q = cv2.resize(p,(z,z),interpolation=cv2.INTER_AREA)
        if k == 3 and len(obs) < 5: q[...,3] = 1
        if k < 3: q[...,3] = 1
        AT[y:y+z,x:x+z] = q
    if idx == 1: # plain top instead of the printed one
        t = AT[0:512,512:1024,:3]; blue = (t[...,2] > t[...,0]*1.5)&(t[...,2]>.35); t[blue] = (t[blue].mean(1,keepdims=True)*np.array([1.5,1.05,.9]))
        orange = (t[...,0] > .55)&(t[...,2] < .35); t[orange] = (.5,.38,.33)
    cv2.imwrite(f"../site/assets/ped{idx}.webp", (np.clip(AT[...,[2,1,0,3]],0,1)*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY,82])
    # merged topology (split by UV)
    pos_i, uvs, tris, own = [], [], [], []
    for k,o in enumerate(obs):
        if k == 4 or (k == len(obs)-1): sk = 0
        else: sk = k
        x,y,z = slot[sk]; me = o.data; me.calc_loop_triangles(); uv = me.uv_layers.active.data; seen = {}
        for t in me.loop_triangles:
            for li in t.loops:
                vi = me.loops[li].vertex_index; u,v = uv[li].uv; u%=1.00001; v%=1.00001; key = (k,vi,round(u,4),round(v,4))
                if key not in seen: seen[key] = len(uvs); uvs.append(((x+u*z)/1024,(y+(1-v)*z)/1024)); own.append((k,vi))
                tris.append(seen[key])
    def rot(name, ax, deg):
        pb = rig.pose.bones[name]; h = pb.matrix.translation.copy(); pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(deg),4,ax) @ Matrix.Translation(-h) @ pb.matrix; bpy.context.view_layer.update()
    P = np.zeros((F,len(own),3),np.float32); N = np.zeros_like(P); st = 23 if s["gender"] else 20
    for f in range(F):
        for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
        bpy.context.view_layer.update(); ph = 2*math.pi*f/F
        rot("pelvis","Z",5*math.sin(ph)); rot("spine_02","Z",-9*math.sin(ph)); rot("spine_01","X",3)
        for sd,sg in (("l",1),("r",-1)):
            a = ph+(0 if sg>0 else math.pi); th = st*math.sin(a)+4; kn = 8+50*max(0,math.sin(a+1.15))**2*(1 if math.cos(a) > -.35 else .5)
            rot("thigh_"+sd,"Y",-sg*4.5); rot("thigh_"+sd,"X",-th); rot("calf_"+sd,"X",kn); rot("foot_"+sd,"X",-(kn-th)*.55-(6 if math.sin(a)>.6 else 0))
            rot("upperarm_"+sd,"Y",sg*33); rot("upperarm_"+sd,"X",st*.8*math.sin(a)); rot("lowerarm_"+sd,"X",10+st*.35*math.sin(a))
        dg = bpy.context.evaluated_depsgraph_get(); ev = [o.evaluated_get(dg).data for o in obs]
        co = [np.array([v.co for v in e.vertices],np.float32) for e in ev]; no = [np.array([v.normal for v in e.vertices],np.float32) for e in ev]
        P[f] = [co[k][i] for k,i in own]; N[f] = [no[k][i] for k,i in own]; P[f,:,2] -= P[f,:,2].min()
    # to y-up, facing +z
    P = np.stack([P[...,0],P[...,2],-P[...,1]],-1); N = np.stack([N[...,0],N[...,2],-N[...,1]],-1)
    d = struct.pack("<III",len(own),len(tris),F)+np.round(P*15000).astype(np.int16).tobytes()+np.round(np.clip(N,-1,1)*127).astype(np.int8).tobytes()
    d += b"\0"*((4-len(d)%4)%4)+np.array(uvs,np.float32).tobytes()+np.array(tris,np.uint16).tobytes()
    open(f"../site/assets/ped{idx}.bin","wb").write(gzip.compress(d,9)); print("PED",idx,len(own),len(tris)//3,P.max(),flush=True)
