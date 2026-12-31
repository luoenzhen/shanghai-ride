"""Pedestrians: CC0 MakeHuman bodies, simulated clothing, baked shading, motion-capture gaits. Skinned on the GPU."""
import sys; sys.path.insert(0,".")
from mh import *
from cloth import *
from clips import *
import numpy as np, struct, gzip, cv2, glob, random
from mathutils.bvhtree import BVHTree
S = [dict(g=1,cl="male_casualsuit05",sh="shoes02",hair="short02",skin="young_asian_male",age=.46,w=.45,h=.55,clip="02_01",m=.55),
 dict(g=0,cl="male_casualsuit05",sh="shoes06",hair="ponytail01",skin="young_asian_female",age=.42,w=.38,h=.52,clip="35_01",m=.4),
 dict(g=1,cl="male_elegantsuit01",sh="shoes03",hair="short04",skin="young_asian_male",age=.5,w=.48,h=.6,clip="07_01",m=.5),
 dict(g=0,cl="female_elegantsuit01",sh="shoes03",hair="bob01",skin="young_asian_female",age=.46,w=.38,h=.5,clip="16_15",m=.4),
 dict(g=1,cl="male_casualsuit01",sh="shoes04",hair="short01",skin="middleage_asian_male",age=.66,w=.58,h=.45,clip="114_13",m=.45),
 dict(g=0,cl="male_casualsuit03",sh="shoes05",hair="long01",skin="young_asian_female",age=.4,w=.36,h=.55,clip="43_01",m=.4),
 dict(g=1,cl="male_casualsuit03",sh="shoes06",hair="short03",skin="young_asian_male",age=.42,w=.42,h=.62,clip="136_21",m=.6),
 dict(g=0,cl="male_casualsuit01",sh="shoes02",hair="bob01",skin="middleage_asian_female",age=.62,w=.52,h=.42,clip="08_04",m=.4),
 # 8 security guard, 9 street sweeper, 10 schoolboy, 11 small girl, 12 grandfather, 13 grandmother
 dict(g=1,cl="male_casualsuit01",sh="shoes03",hair="short02",skin="young_asian_male",age=.54,w=.52,h=.58,clip="07_01",m=.58,dye=(.030,.036,.060),extra=("vest","peak"),still="ease",hc=(17,15,15),sd=.45),
 dict(g=1,cl="male_casualsuit01",sh="shoes04",hair="short01",skin="old_asian_male",age=.74,w=.5,h=.42,clip="114_13",m=.45,dye=(.040,.105,.235),extra=("vest2","cap"),still="sweep",hc=(80,80,82),sd=.6),
 dict(g=1,cl="male_casualsuit05",sh="shoes02",hair="short03",skin="young_asian_male",age=.135,w=.45,h=.5,clip="136_21",m=.45,extra=("bag",),bag=(.10,.22,.50),still="idle",hc=(16,14,14),dk=.5),
 dict(g=0,cl="male_casualsuit02",sh="shoes06",hair="ponytail01",skin="young_asian_female",age=.10,w=.46,h=.5,clip="35_01",m=.4,extra=("bag",),bag=(.62,.16,.27),still="idle",hc=(20,17,16),dk=.6),
 dict(g=1,cl="male_casualsuit03",sh="shoes04",hair="short04",skin="old_asian_male",age=.86,w=.5,h=.42,clip="114_13",m=.4,still="ease",walk="back",hc=(150,150,152),dk=.5),
 dict(g=0,cl="male_casualsuit01",sh="shoes06",hair="bob02",skin="old_asian_female",age=.84,w=.54,h=.40,clip="08_04",m=.38,still="ease",hc=(120,120,122),dk=.42)]
def pin(rest, o):
    z = rest[:,2]; w = np.zeros(len(z)); zn = pin.neck; zw = pin.waist; w[z > zn-.012] = 1; w = np.maximum(w, np.clip(1-np.abs(z-zw)/.05,0,1)*.9); w = np.maximum(w, np.clip(1-(z-pin.ank)/.05,0,1)*.7)
    w = np.maximum(w, np.clip((z-pin.neck+.10)/.09,0,1)*.6); arm = np.abs(rest[:,0]) > pin.wrist; w[arm] = np.maximum(w[arm],.8); return np.maximum(w,pin.low if hasattr(pin,'low') else .045)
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
    L = bpy.data.objects.new("L", bpy.data.lights.new("L","SUN")); L.data.energy = 3.2; L.rotation_euler = (.9,.2,.9); sc.collection.objects.link(L); cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50; out = []
    for k,p in enumerate(((1.3,-3.6,1.25),(1.2,3.6,1.3))):
        cam.location = p; cam.rotation_euler = (Vector((0,0,.86))-cam.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath = f+str(k)+".png"; bpy.ops.render.render(write_still=True); out.append(cv2.imread(f+str(k)+".png")[:,250:950])
    cv2.imwrite(f+".jpg", np.hstack(out)); [bpy.data.objects.remove(x) for x in (L,cam)]
def group(o, W):
    for n,f in W.items():
        g = o.vertex_groups.get(n) or o.vertex_groups.new(name=n)
        for v in o.data.vertices:
            w = f(v.co)
            if w > 0: g.add([v.index],w,"REPLACE")
def uvbox(o, f):
    U = o.data.uv_layers.active or o.data.uv_layers.new(name="UVMap")
    for p in o.data.polygons:
        for li in p.loop_indices: U.data[li].uv = f(o.data.vertices[o.data.loops[li].vertex_index].co, p.normal)
def extras(s, parts, rig, B):
    """Vests, caps and school bags, fitted to the finished body. Texture cell: left half vest (front, back), right half flat swatches."""
    from bike import rbox, tube
    import bmesh
    body, top, hair = parts["body"], parts["top"], parts["hair"]; col = {}; out = []
    im = np.zeros((512,512,3),np.float32); im[:] = .03; sw = lambda i: (lambda c,n: ((.5+(i%4+.5)/8),(1-(i//4+.5)/8)))
    def swatch(i,c): x,y = 256+(i%4)*64,(i//4)*64; im[y:y+64,x:x+64] = c[::-1]
    H = np.array([tuple(v.co) for v in body.data.vertices]); G = {g.index:g.name for g in body.vertex_groups}; hw = np.array([sum(g.weight for g in v.groups if G[g.group] == "head") for v in body.data.vertices]); hd = H[hw > .6]; tz = hd[:,2].max(); hh = tz-hd[:,2].min(); band = hd[abs(hd[:,2]-(tz-.36*hh)) < .035*hh+.004]; cy = (band[:,1].max()+band[:,1].min())/2; a = band[:,0].max()+.011; b = (band[:,1].max()-band[:,1].min())/2+.012; z0 = tz-.36*hh
    if any(e in ("peak","cap") for e in s["extra"]):
        pk = "peak" in s["extra"]; swatch(0,(.022,.026,.044) if pk else (.045,.11,.25)); swatch(1,(.012,.012,.014) if pk else (.035,.09,.21)); swatch(2,(.62,.63,.66)); n = 40
        prof = [(1.,-.004,0),(1.,.036,0),(1.015,.040,0),(1.24,.072,-.010),(1.27,.080,-.012),(1.22,.090,-.012),(.8,.094,-.008),(.3,.092,-.004),(.0,.092,-.004)] if pk else [(1.,-.006,0),(1.01,.02,0),(.99,.045,0),(.90,.070,0),(.70,.090,0),(.40,.102,0),(.0,.105,0)]
        vs,fs = [],[]; k_ = hh/.235
        for r,z,yo in prof:
            for i in range(n): t = 2*math.pi*i/n; lift = .022*max(0,-math.sin(t))*(r > 1.1) if pk else 0; vs.append((math.cos(t)*a*r, cy+yo+math.sin(t)*b*r, z0+z*k_*1.15+lift))
        for i in range(len(prof)-1):
            for j in range(n): l = (j+1)%n; fs.append((i*n+j,i*n+l,(i+1)*n+l,(i+1)*n+j))
        me = bpy.data.meshes.new("cap"); me.from_pydata(vs,[],fs); c = bpy.data.objects.new("cap",me); bpy.context.scene.collection.objects.link(c); uvbox(c,sw(0)); out.append(c)
        vs,fs = [],[]; m = 24; L_ = .058 if pk else .075   # visor
        for th in (0,1):
            for q in range(5):
                for i in range(m+1): t = math.pi*(1.10+.80*i/m); e = q/4*L_*(math.sin(math.pi*i/m)**.55); vs.append((math.cos(t)*(a+e*.35), cy+math.sin(t)*b-e, z0+.004-e*(.55 if pk else .30)-.006*(math.cos(t)**2)-th*.003))
        for th in (0,1):
            for q in range(4):
                for i in range(m): o_ = th*5*(m+1); p = (o_+q*(m+1)+i,o_+q*(m+1)+i+1,o_+(q+1)*(m+1)+i+1,o_+(q+1)*(m+1)+i); fs.append(p if th else p[::-1])
        me = bpy.data.meshes.new("vis"); me.from_pydata(vs,[],fs); c = bpy.data.objects.new("vis",me); bpy.context.scene.collection.objects.link(c); uvbox(c,sw(1)); out.append(c)
        if pk:
            mt = bpy.data.materials.new("x"); c = rbox((0,cy-b*1.10,z0+.058*k_),(.030,.008,.034),mt,.006); uvbox(c,sw(2)); out.append(c); c = tube([(math.cos(t)*(a+.002),cy+math.sin(t)*(b+.002),z0+.006) for t in [math.pi*(1.08+.84*i/14) for i in range(15)]],.0032,mt,6); uvbox(c,sw(2)); out.append(c)
        for c in out: group(c,{"head":lambda v:1.})
        bm = bmesh.new(); bm.from_mesh(hair.data); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z > z0+.012],context="VERTS"); bm.to_mesh(hair.data); bm.free()
    if any(e.startswith("vest") for e in s["extra"]):
        o = top.copy(); o.data = top.data.copy(); bpy.context.scene.collection.objects.link(o); GT = {g.index:g.name for g in o.vertex_groups}; arm = {}; tors = {}
        for v in o.data.vertices: arm[v.index] = sum(g.weight for g in v.groups if any(k in GT[g.group] for k in ("arm","hand"))); tors[v.index] = sum(g.weight for g in v.groups if any(k in GT[g.group] for k in ("spine","clav","pelvis")))
        zl, zh = B["pelvis"][2]+.055, B["neck_01"][2]-.012; bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); bm.normal_update()
        kill = [v for v in bm.verts if arm[v.index] > .42 or v.co.z < zl or v.co.z > zh or tors[v.index] < .4 or (v.co.y < B["spine_03"][1]+.02 and abs(v.co.x) < max(0,(v.co.z-(zh-.20))*.42))]
        for v in bm.verts: v.co += v.normal*.011
        bmesh.ops.delete(bm,geom=kill,context="VERTS"); bm.to_mesh(o.data); bm.free(); w_ = .23; ym = B["spine_02"][1]
        uvbox(o,lambda c,n:((.125 if n.y < 0 else .375)+max(-.12,min(.12,c.x/w_*.12)), .02+.96*(c.z-zl)/(zh-zl)*1.)); out.append(o); V_,U_ = np.mgrid[0:512,0:256]/511.; hv = (.50,.95,.03) if s["extra"][0] == "vest" else (.62,.92,.05); im[:,:256] = hv[::-1]; x = (U_*511/128)%1
        for y in (.52,.70): im[:,:256][abs(V_-y) < .036] = (.55,.56,.57)
        im[:,:256][(abs(abs(x-.5)-.27) < .045)&(V_ < .52)] = (.55,.56,.57); im[:,:256][(abs(x-.5) < .008)&(U_*511 < 128)] = (.05,.06,.05); im[:,:256][V_ > .965] = (.03,.03,.035)
        from PIL import Image, ImageDraw, ImageFont
        t = Image.new("L",(128,60)); ImageDraw.Draw(t).text((64,30),"保安" if s["extra"][0] == "vest" else "环卫",font=ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",44),fill=255,anchor="mm"); t = np.array(t)[...,None]/255.; im[170:230,128:256] = im[170:230,128:256]*(1-t)+np.array((.12,.05,.02))*t
    if "bag" in s["extra"]:
        swatch(4,s["bag"]); swatch(5,tuple(x*.6 for x in s["bag"])); swatch(6,(.6,.6,.58)); mt = bpy.data.materials.new("x"); zs = B["neck_01"][2]-.02; zp = B["pelvis"][2]+.03; h = (zs-zp)*.86; T = BVHTree.FromObject(top,bpy.context.evaluated_depsgraph_get()) if False else BVHTree.FromPolygons([tuple(v.co) for v in top.data.vertices],[tuple(p.vertices) for p in top.data.polygons])
        back = T.ray_cast(Vector((0,1,zs-h*.45)),Vector((0,-1,0)))[0].y; c0 = Vector((0,back+.052,zs-h*.52)); w = h*.80; pc = [(rbox(c0,(w,.105,h),mt,.036,seg=4),4),(rbox(c0+Vector((0,.058,-h*.20)),(w*.78,.045,h*.42),mt,.018,seg=3),5),(rbox(c0+Vector((0,.082,-h*.02)),(w*.62,.004,.012),mt,.001),6),(tube([c0+Vector((x*.028,-.03,h*.49+z)) for x,z in ((-1,0),(-.7,.03),(.7,.03),(1,0))],.005,mt,6,sm=4),5)]
        for sg in (1,-1):
            P = []; x = sg*abs(B["upperarm_l"][0])*.60
            for t in np.linspace(-.55,3.5,14):   # over the shoulder, from the back round to the lower front
                d = Vector((0,math.cos(t),math.sin(t))) if False else Vector((0,math.cos(t),math.sin(t))); o_ = Vector((x,B["spine_03"][1],zs-.10)); q = T.ray_cast(o_+d*.6,-d); P.append((q[0] if q[0] else o_+d*.1)+d*.007)
            pc.append((tube([c0+Vector((x,-.05,-h*.10))]+P[1:]+[c0+Vector((sg*w*.46,-.05,-h*.36))],.0035,mt,8,sm=3,flat=4.5),5))
        for o_,i in pc: uvbox(o_,sw(i)); group(o_,{"spine_03":lambda v:min(1,max(0,(v.z-B["spine_02"][2])/.08+.3)),"spine_02":lambda v:1-min(1,max(0,(v.z-B["spine_02"][2])/.08+.3))}); out.append(o_)
    for o_ in out:
        for l in list(o_.data.uv_layers):
            if l != o_.data.uv_layers.active: o_.data.uv_layers.remove(l)
        o_.data.uv_layers.active.name = "UVMap"
    for x in bpy.context.selected_objects: x.select_set(False)
    for o_ in out: o_.select_set(True)
    bpy.context.view_layer.objects.active = out[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = "ext"
    if not any(m.type == "ARMATURE" for m in o.modifiers): m = o.modifiers.new("a","ARMATURE"); m.object = rig
    o.parent = rig; return o, np.clip(np.clip(im,0,1)**(1/2.2)*255,0,255).astype(np.uint8)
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
        set_world(rig, up); pin.neck = B["neck_01"][2]-.015; pin.waist = B["pelvis"][2]+.075; pin.ank = .075; pin.wrist = abs(B["hand_l"][0])-.035; kid = s["age"] < .2; pin.low = .22 if kid else .045; pin.ank = .13 if kid else .075
        top = drape(parts["top"], rig, parts["body"], sub=0 if len(parts["top"].data.vertices) > 6000 else 1, frames=16 if kid else 22, loose=.008 if kid else .022, pin=pin)
        ext = None
        if s.get('extra'): parts['ext'],ext = extras(s,parts,rig,B)
        for sm in range(1): bpy.context.view_layer.objects.active = parts["body"]
        for o in parts.values():
            for p in o.data.polygons: p.use_smooth = True
            o.data.update()
        # shade in the hanging-arm pose, stored on the vertices
        P0 = {k: coords(o).copy() for k,o in parts.items()}; Ms = {k: skin_mats(o,rig) for k,o in parts.items()}
        for k,o in parts.items(): o.data.vertices.foreach_set("co", np.einsum("nij,nj->ni",Ms[k],np.c_[P0[k],np.ones(len(P0[k]))])[:,:3].astype(np.float32).ravel()); o.data.update()
        ao = bakeAO([parts[k] for k in ("body","top","shoe","hair","ext") if k in parts], rig)
        for k,o in parts.items():
            o.data.vertices.foreach_set("co", P0[k].astype(np.float32).ravel()); o.data.update(); at = o.data.attributes.new("ao","FLOAT","POINT"); at.data.foreach_set("value", ao.get(o.name, np.full(len(o.data.vertices),.9,np.float32)))
        if 'render' in sys.argv: preview(parts, rig, f'/home/claude/w/bake/person{idx}')
        if 'stop' in sys.argv: continue
        # texture atlas: colour, and normal.xy + tint mask
        A_ = np.zeros((1536,2048,4),np.uint8); Nn = np.zeros((1536,2048,3),np.uint8); Nn[:] = (128,128,0); SL = dict(body=(0,0,1024),top=(1024,0,1024),shoe=(0,1024,512),hair=(512,1024,512),brow=(1024,1024,256),lash=(1280,1024,256),eye=(1536,1024,256),ext=(1024,1280,256))
        for k,o in parts.items():
            if k == 'ext': A_[1280:1536,1024:1280,:3] = cv2.resize(ext,(256,256),interpolation=cv2.INTER_AREA); A_[1280:1536,1024:1280,3] = 255; continue
            f = imgs(o); x,y,z = SL[k]; im = cv2.imread(f["c"],cv2.IMREAD_UNCHANGED); im = im if im.shape[2] == 4 else np.dstack([im,np.full(im.shape[:2],255,np.uint8)]); im = cv2.resize(im,(z,z),interpolation=cv2.INTER_AREA); mask = np.zeros((z,z),np.float32)
            if k == "top":
                c = im[...,:3].astype(np.float32)/255; B_,G_,R_ = c[...,0],c[...,1],c[...,2]; lum = c.mean(2); V_,U_ = np.mgrid[0:z,0:z]/z
                if "casualsuit05" in s["cl"]: mask = ((B_ < G_*1.06)&(abs(R_-G_) < .06)&(lum < .5)&(V_ < 1)).astype(np.float32)
                elif "casualsuit02" in s["cl"]:   # plain jumper: the printed logo is painted out
                    q = (V_ < .405)|(U_ > .64); c[q] = np.median(c[q],axis=0)*(1+.10*(cv2.GaussianBlur(np.random.default_rng(1).normal(size=(z,z)).astype(np.float32),(0,0),9)*18)[q])[:,None]; lum = c.mean(2); mask = q.astype(np.float32)
                elif "casualsuit03" in s["cl"]: mask = ((R_ > B_*.9)&(lum < .62)&~((B_ > R_*1.15))).astype(np.float32)
                elif "female_elegant" in s["cl"]: mask = (V_ > -1).astype(np.float32)
                elif "casualsuit01" in s["cl"]: mask = (B_ > R_*1.05).astype(np.float32)*.8
                else: mask = np.ones((z,z),np.float32)*.8
                mask = cv2.GaussianBlur(mask,(0,0),1.2); g = lum/max(.02,(lum*mask).sum()/max(1,mask.sum()))*.42; im[...,:3] = np.clip((c*(1-mask[...,None])+np.repeat(g[...,None],3,2)*mask[...,None])*255,0,255)
                j = im[...,:3].astype(np.float32)/255; jl = j.mean(2); jm = ((j[...,0] > j[...,2]*1.03)&(mask < .3)); dk = s.get('dk') or [.62,.42,.8,.8,.5,.36,.55,.42][min(idx,7)]; jj = j*(dk*(jl/.42+.05)**-.45)[...,None]; im[...,:3][jm] = np.clip(jj*255,0,255)[jm]
                if s.get('dye'): bl = (abs(c[...,2]-c[...,0]*1.35) < .2)&(c[...,2] > c[...,0]*1.2); y_ = np.array(s['dye'][::-1],np.float32)**(1/2.2)*(.62+.38*np.clip(lum/max(.05,lum.mean()),0,1.8))[...,None]; im[...,:3] = np.clip(np.where(bl[...,None],c*.35,y_)*255,0,255); mask[:] = 0
                aof = glob.glob(f"{A}/clothes/{s['cl']}/*ao*.png")
                if aof and "03" not in s["cl"] and "05" not in s["cl"]: a = cv2.resize(cv2.imread(aof[0]),(z,z),interpolation=cv2.INTER_AREA).astype(np.float32)/255; im[...,:3] = im[...,:3]*(.55+.45*np.maximum(a,.35))
                im[...,3] = 255
            if k == "hair":
                c = im[...,:3].astype(np.float32); l = c.mean(2,keepdims=True); t = np.array([(20,17,16),(24,20,19),(18,17,17),(30,24,22),(74,74,76),(34,26,22),(22,19,18),(40,36,36)][min(idx,7)] if not s.get('hc') else s['hc'],np.float32); im[...,:3] = np.clip(l/max(4,l[im[...,3]>90].mean())*t,0,255)
            if k == "shoe": c = im[...,:3].astype(np.float32); l = c.mean(2,keepdims=True); im[...,:3] = np.clip((l+(c-l)*.25)*s.get('sd',.62 if idx%2 else .85),0,255)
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
                    n = len(o.data.polygons)*2; goal = dict(body=1100,top=2000,shoe=420,hair=560,eye=40,ext=520)[k]; bpy.context.view_layer.objects.active = o; m = o.modifiers.new("d","DECIMATE"); m.ratio = min(1,goal/n); bpy.ops.object.modifier_move_to_index(modifier="d",index=0); bpy.ops.object.modifier_apply(modifier="d")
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
        M_,kb,hd8 = clips(idx,s,B,{b.name: b.parent.name if b.parent else None for b in rig.data.bones},[b.name for b in rig.data.bones])
        write(idx,info,len(names),M_,hd8,blob,skull(parts["body"])+list(kb),B); print("PERSON",idx,info,flush=True); bpy.ops.wm.save_as_mainfile(filepath=f"/home/claude/w/p{idx}.blend")
def skull(body):
    """Where a helmet goes in the rest pose (game axes): centre, half width, half depth and height of head and hair above the eyebrows."""
    v = []; brow = None
    for o in bpy.data.objects:
        if o.type != "MESH" or o.name == "ext" or o.hide_render: continue
        G = {g.index for g in o.vertex_groups if g.name == "head"}; q = [tuple(x.co) for x in o.data.vertices if any(g.group in G and g.weight > .5 for g in x.groups)]
        if "eyebrow" in o.name: brow = max(c[2] for c in q)
        elif "eye" not in o.name and "low-poly" not in o.name: v += q
    v = np.array(v); v = v[v[:,2] > brow]; rim = brow+.010; h = (v[:,2].max()+.015-rim)/1.49; c = (v.max(0)+v.min(0))/2; r = (v.max(0)-v.min(0))/2
    return [float(c[0]),float(rim+.34*h),float(-c[1]),float(r[0]/1.08),float(r[1]/1.08),float(h)]
def hands(B):
    """How the fingers close: knuckles, finger direction, palm direction and first finger bone, for the left then the right hand (game axes)."""
    out = []; nm = lambda v: v/np.linalg.norm(v); Y = np.array([[1,0,0],[0,0,1],[0,-1,0]],float)
    for sd in "lr":
        q = lambda n: Y@np.array(B[n+"_"+sd],float); kn = (q("index_01")+q("middle_01")+q("ring_01")+q("pinky_01"))/4; K = nm(q("index_01")-q("pinky_01")); F = nm(q("middle_03")-q("middle_01")); F = nm(F-K*(F@K)); P = np.cross(K,F)
        if (q("middle_03")-q("middle_01")+q("thumb_03")-q("thumb_01"))@P < 0: P = -P
        out += [*kn,float(np.linalg.norm(q("middle_02")-q("middle_01"))),*F,float(np.linalg.norm(q("index_01")-q("pinky_01"))/2),*P,0.,*K]
    return [float(x) for x in out]
def write(idx, info, nb, M_, hd8, blob, ex, B):
    # an umbrella's pole runs through the hollow of the closed right hand
    h = np.array(hands(B)[15:]); hollow = h[:3]-.036*h[4:7]+.028*h[8:11]; r = list(MAP).index("hand_r"); A = np.asarray(M_,float).reshape(NC,N,nb,3,4); hd8 = list(hd8)
    for c,at in ((1,2),(5,5)): hd8[at:at+3] = [float(x) for x in np.mean([m[:,:3]@hollow+m[:,3] for m in A[c,:,r]],0)]
    open(f"../site/assets/p{idx}.bin","wb").write(gzip.compress(struct.pack("<8I",*info[0],*info[1],nb,N,NC,0)+struct.pack("<8f",*hd8)+blob+M_.tobytes()+struct.pack("<10f",*ex[:7],list(MAP).index("head"),*ex[7:])+struct.pack("<30f",*hands(B)),9))
def remotion(only):
    """Only redo the motion of people whose bodies are already built."""
    for idx in only:
        d = gzip.open(f"../site/assets/p{idx}.bin").read(); h = struct.unpack("<8I",d[:32]); n = (h[0]+h[2])*24+(h[1]+h[3])*4; bpy.ops.wm.open_mainfile(filepath=f"/home/claude/w/p{idx}.blend"); rig = next(o for o in bpy.data.objects if o.type == "ARMATURE")
        M_,kb,hd8 = clips(idx,S[idx],{x.name: np.array(x.head_local) for x in rig.data.bones},{b.name: b.parent.name if b.parent else None for b in rig.data.bones},[b.name for b in rig.data.bones]); body = bpy.data.objects.get("Human") or max((o for o in bpy.data.objects if o.type == "MESH" and any(g.name == "head" for g in o.vertex_groups) and any(g.name == "thigh_l" for g in o.vertex_groups) and not any(k in o.name for k in ("suit","shoe"))),key=lambda o:len(o.data.vertices)); print("  body",body.name); write(idx,[h[:2],h[2:4]],h[4],M_,hd8,d[64:64+n],skull(body)+list(kb),{x.name: np.array(x.head_local) for x in rig.data.bones})
if __name__ == "__main__":
    L = [int(x) for x in sys.argv[2].split(",")]; (remotion if sys.argv[1] == "motion" else main)(L)
