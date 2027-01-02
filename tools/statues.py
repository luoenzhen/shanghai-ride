"""Street statues: our own figures, sculpted from CC0 MakeHuman bodies (posed, dressed, fused into one skin like a casting) and
guardian lions modelled from blended solids. Nothing here copies a sculptor's work; only the places are real.
Usage: python3 statues.py [names...]   ->  w/statues/<name>.npz ;  python3 statues.py pack  ->  ../site/assets/statues.bin"""
import sys, os, struct, gzip, math; sys.path.insert(0, ".")
import numpy as np
OUT = "/home/claude/w/statues/"; os.makedirs(OUT, exist_ok=True)
ORDER = ["marshal", "conductor", "scholar", "busta", "bustb", "pair", "ride", "reader", "camera", "pinwheel", "lion", "bigcat", "bull"]
if sys.argv[1:] == ["pack"]:
    b = bytearray(struct.pack("<I", len(ORDER)))
    for n in ORDER:
        z = np.load(OUT+n+".npz")
        for k in "01":
            p, m, a, f = z["p"+k], z["n"+k], z["a"+k], z["f"+k]; s = float(abs(p).max()); b += struct.pack("<IIf", len(p), len(f)*3, s)
            b += np.c_[np.round(p/s*32767), np.round(a*32767)].astype("<i2").tobytes() + np.c_[np.round(m*127), np.zeros(len(m))].astype("i1").tobytes() + f.astype("<u2").tobytes(); b += b"\0"*(-len(b) % 4)
    d = gzip.compress(bytes(b), 9); open("../site/assets/statues.bin", "wb").write(d); print(len(b), len(d)); sys.exit()
from mh import *
from cloth import *
from bike import rbox, tube
from people import finger_curl, set_world, pin
from mathutils import Vector, Matrix, noise
from mathutils.bvhtree import BVHTree
import random
V = Vector
def rot(a, b):
    a, b = np.array(a, float), np.array(b, float); a /= np.linalg.norm(a); b /= np.linalg.norm(b); v = np.cross(a, b); c = a@b; K = np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c+1e-9)
def ax(k, d): a = math.radians(d); c, s = math.cos(a), math.sin(a); return np.array({"x":[[1,0,0],[0,c,-s],[0,s,c]],"y":[[c,0,s],[0,1,0],[-s,0,c]],"z":[[c,-s,0],[s,c,0],[0,0,1]]}[k])
def mesh(name, vs, fs):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, v)) for v in vs], [], [tuple(map(int, f)) for f in fs]); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o
def mod(o, t, **k):
    bpy.context.view_layer.objects.active = o; m = o.modifiers.new(t, t); [setattr(m, a, b) for a, b in k.items()]; bpy.ops.object.modifier_apply(modifier=m.name)
def figure(cfg, pose):
    """A dressed body in a pose. pose: {bone: direction}, 'lean','turn','head' angles. Returns world-space meshes and joints."""
    b, rig, obs = human(gender=cfg.get("g",1), age=cfg["age"], muscle=.55, weight=cfg.get("w",.5), height=cfg.get("h",.55), asian=cfg.get("asian",1.), clothes=(cfg["cl"], cfg.get("sh","shoes03")), hair=cfg["hair"], skin="young_asian_male")
    parts = dict(body=obs[0], top=obs[1], shoe=obs[2], hair=obs[3], eye=obs[4]); [freeze(o) for o in parts.values()]; finger_curl(rig, parts.values(), cfg.get("curl", (16,26,14)))
    B = {x.name: np.array(x.head_local) for x in rig.data.bones}; D = {}
    base = ax("z", pose.get("turn",0)) @ ax("x", pose.get("lean",0)); sp = ["spine_01","spine_02","spine_03","neck_01","head"]
    for i, n in enumerate(sp[:3]): D[n] = ax("z", pose.get("turn",0)*(i+1)/3) @ ax("x", pose.get("lean",0)*(i+1)/3)
    D["neck_01"] = D["spine_03"]; h = pose.get("head", (0,0,0)); D["head"] = ax("z", h[1]) @ ax("x", h[0]) @ ax("y", h[2])
    nx = dict(upperarm="lowerarm", lowerarm="hand", hand="middle_01", thigh="calf", calf="foot")
    for sd in "lr":
        D["clavicle_"+sd] = D["spine_03"]; prev = D["spine_03"]
        for k in ("upperarm","lowerarm","hand"):
            d = pose.get(k+"_"+sd); r0 = B[nx[k]+"_"+sd]-B[k+"_"+sd]
            if d is not None: tw = pose.get("tw_"+k+"_"+sd, 0); R = rot(prev@r0, d) @ prev; u = np.array(d, float); u /= np.linalg.norm(u); prev = np.array(Matrix.Rotation(math.radians(tw), 3, V(u))) @ R
            D[k+"_"+sd] = prev
        prev = np.eye(3)
        for k in ("thigh","calf"):
            d = pose.get(k+"_"+sd); r0 = B[nx[k]+"_"+sd]-B[k+"_"+sd]
            if d is not None: prev = rot(prev@r0, d) @ prev
            D[k+"_"+sd] = prev
        D["foot_"+sd] = pose.get("foot_"+sd, ax("z", 8 if sd == "l" else -8))
    set_world(rig, D); pin.neck = B["neck_01"][2]-.015; pin.waist = B["pelvis"][2]+.075; pin.ank = .13 if cfg["age"] < .2 else .075; pin.wrist = abs(B["hand_l"][0])-.035; pin.low = .22 if cfg["age"] < .2 else .06
    top = drape(parts["top"], rig, parts["body"], sub=0 if len(parts["top"].data.vertices) > 6000 else 1, frames=18, loose=.014, pin=pin); J = {p.name: np.array(p.matrix.translation) for p in rig.pose.bones}; Mh = np.array(rig.pose.bones["head"].matrix)@np.linalg.inv(np.array(rig.data.bones["head"].matrix_local)); out = []
    hb = coords(parts["body"]); G = {g.index: g.name for g in parts["body"].vertex_groups}; hw = np.array([sum(g.weight for g in v.groups if G[g.group] == "head") for v in parts["body"].data.vertices])
    for k, o in parts.items():
        M = skin_mats(o, rig); p = np.einsum("nij,nj->ni", M, np.c_[coords(o), np.ones(len(M))])[:,:3]; q = mesh(k, p, [f.vertices for f in o.data.polygons])
        if k == "body":   # keep the head and hands: the rest is under the clothes
            hd = p[hw > .6]; J["_head"] = hd; keep = hw > .02
            keep |= np.array([sum(g.weight for g in v.groups if any(s in G[g.group] for s in ("hand","index","middle","ring","pinky","thumb","neck"))) for v in o.data.vertices]) > .3
            nr = np.array([v.normal[:] for v in q.data.vertices])*np.where(keep,0,.014)[:,None]; q.data.vertices.foreach_set("co",(p-nr).astype(np.float32).ravel()); q.data.update()
            import bmesh
            bm = bmesh.new(); bm.from_mesh(q.data); bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(q.data); bm.free();
        if k == "hair": J["_hair"] = p
        if k == "top": J["_top"] = p
        if k == "eye":   # eyeballs a little large, so that they seal the lids
            c = [p[p[:,0] > p[:,0].mean()], p[p[:,0] <= p[:,0].mean()]]; u = p.copy()
            for g, sl in ((c[0], p[:,0] > p[:,0].mean()), (c[1], p[:,0] <= p[:,0].mean())): m_ = (g.max(0)+g.min(0))/2; u[sl] = m_+(p[sl]-m_)*1.13+np.array(Mh[:3,:3])@np.array([0,.0022,0])
            q.data.vertices.foreach_set("co", u.astype(np.float32).ravel()); q.data.update()
        if k == "hair": mod(q, "SOLIDIFY", thickness=.016, offset=0.)
        elif k in ("top","shoe"): mod(q, "SOLIDIFY", thickness=.010, offset=-1.)
        out.append(q)
    for o in [rig]+list(parts.values()): bpy.data.objects.remove(o)
    zmin = min(np.array([v.co.z for v in q.data.vertices]).min() for q in out if q.name.startswith("shoe")); return out, J, zmin
def skirt(J, z1, z0, front=0., rx=(.20,.29), ry=(.165,.25), fold=.018, back=0., wind=0., seed=0, c=None):
    """Hanging cloth from the waist: an oval that widens, with folds that deepen towards the hem."""
    c = J["pelvis"] if c is None else c; n, m = 120, 40; vs, fs = [], []; T_ = J["_top"]; T_ = T_[(abs(T_[:,2]-z1) < .035) & (abs(T_[:,0]-c[0]) < .215)]; an = np.arctan2(T_[:,0]-c[0], -(T_[:,1]-c[1])); rd = np.hypot(T_[:,0]-c[0], T_[:,1]-c[1]); bn = np.array([np.percentile(np.r_[rd[abs((an-b+math.pi)%(2*math.pi)-math.pi) < .16], .12], 70) for b in np.linspace(0, 2*math.pi, 72, endpoint=False)]); bn = sum(np.roll(bn, k) for k in range(-3,4))/7
    r = random.Random(seed); ph = [(r.randint(5,8), r.random()*6.3), (r.randint(9,13), r.random()*6.3)]
    for i in range(m+1):
        t = i/m; g = front*(.35+.65*t); z = z1+(z0-z1)*t; A = rx[0]+(rx[1]-rx[0])*t**.8; Bb = ry[0]+(ry[1]-ry[0])*t**.8
        for j in range(n+1):
            a = g+(2*math.pi-2*g)*j/n; f = fold*t**.9*(math.sin(a*ph[0][0]+ph[0][1]+t*.6)+.5*math.sin(a*ph[1][0]+ph[1][1]-t*.9)); s = math.sin(a); k = -math.cos(a)
            e = min(1, t/.55); e = e*e*(3-2*e); w0 = bn[int(a/(2*math.pi)*72) % 72]*.95; A_ = w0*(1-e)+A*e; Bc = w0*(1-e)+Bb*e; vs.append((c[0]+s*(A_+f)+wind*t*t*(.5+.5*s), c[1]+k*(Bc+f)+back*t*t*(k > 0)*k, z))
    for i in range(m):
        for j in range(n): a = i*(n+1)+j; fs.append((a, a+n+1, a+n+2, a+1))
    if front == 0: fs = [f for f in fs]
    o = mesh("skirt", vs, fs); mod(o, "SOLIDIFY", thickness=.020, offset=0.); return o
def lump(c, r, amp=.006, fr=60., seed=0, n=40):
    vs, fs = [], []
    for i in range(n+1):
        for j in range(n): a, b = math.pi*i/n, 2*math.pi*j/n; d = V((math.sin(a)*math.cos(b), math.sin(a)*math.sin(b), math.cos(a))); k = 1+amp/min(r)*noise.noise(V((d.x*r[0], d.y*r[1], d.z*r[2]*.35))*fr+V((seed*7.1,0,0))); vs.append(V(c)+V((d.x*r[0]*k, d.y*r[1]*k, d.z*r[2]*k)))
    for i in range(n):
        for j in range(n): fs.append((i*n+j, (i+1)*n+j, (i+1)*n+(j+1)%n, i*n+(j+1)%n))
    return mesh("lump", vs, fs)
def face(J): h = J["_head"]; lo = h[h[:,2] < h[:,2].min()+.35*(h[:,2].max()-h[:,2].min())]; chin = lo[np.argmin(lo[:,1])]; return chin, (h.max(0)+h.min(0))/2, h.max(0)-h.min(0)
def beard(J, L=.13, w=.062, seed=1):
    c, m, s = face(J); return [lump(c+np.array([0,.030,-L*.38]), (w,.044,L*.72), .010, 55, seed), lump(c+np.array([w*.95,.062,.030]), (.024,.036,.055), .006, 60, seed+1), lump(c+np.array([-w*.95,.062,.030]), (.024,.036,.055), .006, 60, seed+2)]
def mane(J, k=1.10, seed=3, back=.02): c, m, s = face(J); return [lump(m+np.array([0,.030+back,.030]), (s[0]*.5*k, s[1]*.43*k, s[2]*.42*k), .012, 45, seed)]
def curls(J):
    c, m, s = face(J); r = random.Random(4); out = []
    for i in range(70):
        a, b = r.uniform(-2.45,2.45), r.uniform(-.25,1.45); d = np.array([math.sin(a)*math.cos(b), math.cos(a)*math.cos(b), math.sin(b)])
        if d[1] < -.62 and d[2] < .62: continue
        out.append(lump(m+np.array([0,.022,.028])+d*np.array([s[0]*.50,s[1]*.46,s[2]*.42]), (r.uniform(.020,.028),)*3, .004, 70, i, 12))
    for sg in (1,-1):
        for k in range(4): out.append(lump(m+np.array([sg*(s[0]*.445-.004*k),-.012-.010*k,-.018-.022*k]), (.013,.018,.018), .003, 70, k, 12))
    return out
box = lambda c, s, r=.012, R=None: rbox(tuple(c), s, bpy.data.materials.new("x"), r, rot=R)
bar = lambda P, r, seg=10: tube([V(p) for p in P], r, bpy.data.materials.new("x"), seg)
def move(L, d, yaw=0):
    M = Matrix.Translation(V(d)) @ Matrix.Rotation(math.radians(yaw), 4, "Z"); [o.data.transform(M) for o in L]; return lambda p: np.array(M @ V(p))
def fuse(L, vox, name, smooth=1, tri=(13000,1800), cut=None, stone=0., hair=(), heads=(), thin=.9):
    """Everything becomes one closed surface, as if cast; then shaded and thinned out."""
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in L:
        o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.join(); o = bpy.context.object; mod(o, "REMESH", mode="VOXEL", voxel_size=vox, adaptivity=0.)
    mod(o, "SMOOTH", factor=.5, iterations=smooth)
    c = o.copy(); c.data = o.data.copy(); bpy.context.scene.collection.objects.link(c); mod(c, "SMOOTH", factor=.5, iterations=int(.00045/vox**2)); a = coords(o); d = a-coords(c); bpy.data.objects.remove(c)   # crisp edges, as a chisel leaves them
    l = np.linalg.norm(d, axis=1, keepdims=True); hd = np.zeros(len(a))
    for h in heads: hd = np.maximum(hd, np.clip(1-(np.linalg.norm(a-h[None], axis=1)-.10)/.03, 0, 1))
    a += d*np.minimum(1, .005/np.maximum(l, 1e-6))*(.75+.65*hd[:,None]); o.data.vertices.foreach_set("co", a.astype(np.float32).ravel()); o.data.update(); g = o.vertex_groups.new(name="thin")
    for w in range(6): ix = np.where(np.abs(np.round(1-hd*.8, 1)-(1-w*.16)) <= .081)[0]; len(ix) and g.add([int(i) for i in ix], 1-w*.16, "REPLACE")
    hairs(o, hair)
    if cut is not None:
        for co, no in (((0,0,cut),(0,0,-1)), ((.175,0,cut+.03),(.78,0,-.62)), ((-.175,0,cut+.03),(-.78,0,-.62))): mod_cut(o, co, no)
    finish(o, name, tri, stone, thin)
def hairs(o, sets):
    from mathutils.kdtree import KDTree
    for P, chin in sets:
        t = KDTree(len(P)); [t.insert(V(p), i) for i, p in enumerate(P)]; t.balance(); c = V(P.mean(0))
        for v in o.data.vertices:
            d = t.find(v.co)[2]
            if d < .016:
                q = v.co-c; a = math.atan2(q.x, -q.y); w = noise.noise(V((q.x*9, q.y*9, q.z*9)))*1.6; g = math.sin(a*17+q.z*30+w*5)+.6*math.sin(a*31-q.z*22+w*7); v.co += v.normal*.0030*g*(1-d/.016)**.5
def mod_cut(o, co, no):
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:]+bm.edges[:]+bm.faces[:], plane_co=co, plane_no=no, clear_outer=True); bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary]); bm.to_mesh(o.data); bm.free()
def finish(o, name, tri, stone=0., thin=.9):
    # drop loose crumbs
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); seen = set(); isl = []
    for v in bm.verts:
        if v.index in seen: continue
        st, g = [v], []; seen.add(v.index)
        while st:
            a = st.pop(); g.append(a)
            for e in a.link_edges:
                q = e.other_vert(a)
                if q.index not in seen: seen.add(q.index); st.append(q)
        isl.append(g)
    def vol(g): S_ = {a for a in g}; F_ = {f for a in g for f in a.link_faces}; return sum(f.verts[0].co.dot(f.verts[i].co.cross(f.verts[i+1].co)) for f in F_ for i in range(1, len(f.verts)-1))
    big = max(map(len, isl)); bmesh.ops.delete(bm, geom=[v for g in isl if len(g) < big*.004 or vol(g) < 0 for v in g], context="VERTS")   # crumbs, and the hollows inside; bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free()
    z = min(v.co.z for v in o.data.vertices); o.data.transform(Matrix.Translation((0,0,-z))); res = {}; n0 = len(o.data.polygons)
    if stone:
        for v in o.data.vertices: v.co += v.normal*stone*noise.noise(v.co*18)
    for k, t in enumerate(tri):
        c = o.copy(); c.data = o.data.copy(); bpy.context.scene.collection.objects.link(c); [mod(c, "DECIMATE", ratio=t/len(c.data.polygons), vertex_group="thin" if k == 0 and "thin" in c.vertex_groups else "", vertex_group_factor=thin) for _ in range(3) if len(c.data.polygons) > t*1.1]; bm = bmesh.new(); bm.from_mesh(c.data); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(c.data); bm.free(); c.data.validate()
        me = c.data; nv = len(me.vertices); p = np.array([v.co[:] for v in me.vertices]); q = np.array([v.normal[:] for v in me.vertices]); f = np.array([f.vertices[:] for f in me.polygons]); T = BVHTree.FromPolygons(p.tolist(), f.tolist()); r = random.Random(1); D = []; H = p[:,2].max(); a = np.ones(nv)
        while len(D) < 64: v = V((r.gauss(0,1), r.gauss(0,1), r.gauss(0,1))); v.length > .1 and D.append(v.normalized())
        for i in range(nv):
            n = V(q[i]); o_ = V(p[i])+n*.006; s = t_ = 0
            for d in D:
                w = d.dot(n); d2 = d if w > 0 else -d; w = abs(w); t_ += w; h = T.ray_cast(o_, d2, .5*H/1.8)[3]; s += w*(1 if h is None else (h/(.5*H/1.8))**.7)
            a[i] = s/t_ if t_ else 1.
        g = np.c_[p[:,0], p[:,2], -p[:,1]]; m = np.c_[q[:,0], q[:,2], -q[:,1]]; res.update({f"p{k}": g.astype(np.float32), f"n{k}": m.astype(np.float32), f"a{k}": a.astype(np.float32), f"f{k}": f.astype(np.uint16)}); 
        if k: bpy.data.objects.remove(c)
        else: keep = c
    np.savez(OUT+name+".npz", **res); print("STATUE", name, [len(res["p"+k]) for k in "01"], [len(res["f"+k]) for k in "01"], "height %.2f" % res["p0"][:,1].max(), "ao %.2f" % res["a0"].mean(), flush=True); bpy.data.objects.remove(o); shot(keep, name)
def shot(o, name):
    import cv2
    for p in o.data.polygons: p.use_smooth = True
    m = bpy.data.materials.new("br"); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (.23,.14,.07,1); b.inputs["Metallic"].default_value = .75; b.inputs["Roughness"].default_value = .42; o.data.materials.clear(); o.data.materials.append(m)
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = 14; sc.cycles.use_denoising = False; sc.render.resolution_x = 520; sc.render.resolution_y = 640; w = bpy.data.worlds.get("w") or bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.6,.68,.8,1); w.node_tree.nodes["Background"].inputs[1].default_value = 1.
    L = bpy.data.objects.new("L", bpy.data.lights.new("L","SUN")); L.data.energy = 4; L.rotation_euler = (.8,.3,.7); sc.collection.objects.link(L); C = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(C); sc.camera = C; C.data.lens = 60; P = np.array([v.co[:] for v in o.data.vertices]); c = (P.max(0)+P.min(0))/2; R = np.linalg.norm(P.max(0)-P.min(0))*1.75; im = []
    for a in (.35, 1.7): C.location = V(c)+V((math.sin(a)*R, -math.cos(a)*R, R*.12)); C.rotation_euler = (V(c)-C.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath = OUT+"_"+name+".png"; bpy.ops.render.render(write_still=True); im.append(cv2.imread(OUT+"_"+name+".png")[:,:,:3])
    cv2.imwrite(OUT+name+".jpg", np.hstack(im))
STAND = dict(thigh_l=(.07,-.03,-1), calf_l=(.03,.03,-1), thigh_r=(-.10,-.10,-1), calf_r=(-.06,.10,-1))
SIT = dict(thigh_l=(.16,-1,-.10), calf_l=(.02,.06,-1), thigh_r=(-.14,-1,-.08), calf_r=(-.03,-.12,-1))
SUIT = dict(cl="male_elegantsuit01", sh="shoes03")
def marshal():
    L, J, z = figure(dict(age=.70, w=.58, h=.6, hair="short02", **SUIT), dict(STAND, head=(4,14,0), lean=-3, upperarm_l=(.42,.34,-1), lowerarm_l=(-.55,.42,-.62), hand_l=(-.8,.15,-.35), upperarm_r=(-.42,.34,-1), lowerarm_r=(.55,.40,-.70), hand_r=(.8,.10,-.45)))
    w = J["pelvis"][2]+.13; L += [skirt(J, w, .30, front=.22, rx=(.20,.285), ry=(.17,.25), fold=.024, back=.09, seed=4), skirt(J, w-.02, .33, front=.22, rx=(.20,.275), ry=(.17,.24), fold=.024, back=.09, seed=4)]; L += [box((0, J["pelvis"][1], z-.03), (.62,.56,.06), .01)]; fuse(L, .0062, "marshal", hair=[(J["_hair"],0)], heads=[face(J)[1]])
def conductor():
    L, J, z = figure(dict(age=.44, w=.42, h=.58, hair="short04", curl=(10,20,12), **SUIT), dict(STAND, thigh_r=(-.12,-.20,-1), calf_r=(-.08,.10,-1), head=(-6,-10,0), lean=4, upperarm_r=(-.62,-.62,.28), lowerarm_r=(.05,-.50,.92), hand_r=(.12,-.55,.80), upperarm_l=(.80,-.62,-.22), lowerarm_l=(.10,-.78,.62), hand_l=(.05,-.9,.45)))
    h = J["middle_01_r"]; L += [bar([h+np.array([-.02,.04,-.05]), h+np.array([.10,-.20,.26])], .0075)]; L += [box((0, J["pelvis"][1], z-.03), (.62,.60,.06), .01)]; fuse(L, .0062, "conductor", hair=[(J["_hair"],0)], heads=[face(J)[1]])
def scholar():
    L, J, z = figure(dict(age=.80, w=.44, h=.5, hair="short01", **SUIT), dict(SIT, head=(8,-8,0), lean=2, upperarm_l=(.24,-.28,-1), lowerarm_l=(-.18,-1,-.10), hand_l=(-.1,-1,-.12), upperarm_r=(-.26,-.12,-1), lowerarm_r=(.08,-1,-.28), hand_r=(.05,-.8,-.6)))
    P = J["pelvis"]; k = (J["calf_l"]+J["calf_r"])/2; n, m = 60, 30; vs, fs = [], []   # the gown: over the lap, then straight down
    for i in range(m+1):
        t = i/m; s = min(1, t/.45); q = max(0, (t-.45)/.55); y = P[1]-.02+(k[1]-.075-P[1])*s-.02*q; zt = P[2]+.10+(k[2]+.075-P[2]-.10)*s
        for j in range(n+1): a = (j/n-.5)*2; r = .235+.035*q; f = .012*(1+q)*math.sin(j*.9+i*.05)+.008*math.sin(j*1.7+2); drop = .055*(1-math.cos(abs(a)*1.25))+(.30*max(0, abs(a)-.86)/.14 if q == 0 else 0); vs.append((a*r, y+(.055*a*a if q else 0)-(f if q else 0), zt-drop+(f if not q else 0)-q*(zt-.10)))
    for i in range(m):
        for j in range(n): a = i*(n+1)+j; fs.append((a, a+1, a+n+2, a+n+1))
    vs = [(x_, y_, max(z_, z-.02)) for x_, y_, z_ in vs]; g = mesh("gown", vs, fs); mod(g, "SOLIDIFY", thickness=.022, offset=0.); h = J["middle_01_l"]; bk = box(h+np.array([-.09,-.02,.035]), (.17,.23,.024), .004); L += [g, bk, box((0, (P[1]+k[1])/2-.03, (P[2]+z)/2-.02), (.47,abs(P[1]-k[1])+.06,P[2]-z-.06), .03)]
    L += beard(J, .075, .034, 5); sz = P[2]-.10; L += [box((0, P[1]+.05, (z+sz)/2), (.56,.50,sz-z), .02), box((0, (P[1]+k[1])/2-.05, z-.03), (.74,1.0,.06), .012)]; fuse(L, .0062, "scholar", hair=[(J["_hair"],0)], heads=[face(J)[1]])
def bust(name, cfg, pose, extra):
    L, J, z = figure(dict(SUIT, **cfg), dict(STAND, upperarm_l=(.30,.05,-1), lowerarm_l=(.05,-.15,-1), upperarm_r=(-.30,.05,-1), lowerarm_r=(-.05,-.15,-1), **pose)); L += extra(J); c = J["spine_03"]; [mod_cut(o, (0,0,c[2]-.13), (0,0,-1)) for o in L]; fuse(L, .0045, name, cut=c[2]-.05, tri=(12000,1600), thin=.45, hair=[(J["_hair"],0)], heads=[face(J)[1]])
def busta(): bust("busta", dict(age=.72, w=.5, h=.5, hair="short02"), dict(head=(2,8,0)), lambda J: [])
def bustb(): bust("bustb", dict(age=.50, w=.42, h=.5, hair="short04", asian=0.), dict(head=(-4,-14,0)), lambda J: curls(J))
def pair():
    A, Ja, z = figure(dict(age=.72, w=.70, h=.58, hair="short03", asian=0., **SUIT), dict(STAND, head=(0,10,0), upperarm_l=(.24,.06,-1), lowerarm_l=(.05,-.30,-1), upperarm_r=(-.30,.02,-1), lowerarm_r=(.62,-.62,-.05), hand_r=(.9,-.3,.05))); A += beard(Ja, .17, .078, 1)+mane(Ja, 1.20, 2)+[skirt(Ja, Ja["pelvis"][2]+.10, .22, front=.16, rx=(.22,.30), ry=(.19,.25), fold=.016, seed=11)]; fa = move(A, (.27,0,0), 6)(face(Ja)[1])
    C, Jc, z = figure(dict(age=.68, w=.46, h=.66, hair="short02", asian=0., **SUIT), dict(STAND, head=(0,-8,0), upperarm_l=(.22,.10,-1), lowerarm_l=(.0,-.12,-1), upperarm_r=(-.22,.10,-1), lowerarm_r=(-.02,-.16,-1))); C += beard(Jc, .20, .062, 4)+[skirt(Jc, Jc["pelvis"][2]+.10, .20, front=.16, rx=(.20,.27), ry=(.17,.23), fold=.016, seed=12)]; fc = move(C, (-.29,.07,0), -5)(face(Jc)[1])
    fuse(A+C+[box((0,.12,.30), (1.15,.62,.75), .05), box((0,.02,z), (1.25,.85,.16), .03)], .0125, "pair", heads=[fa, fc], smooth=2, tri=(15000,2200), stone=.004)
def ride():
    A, J, z = figure(dict(age=.52, w=.5, h=.62, cl="male_casualsuit05", sh="shoes02", hair="short03"), dict(STAND, thigh_r=(-.10,-.28,-1), calf_r=(-.06,.16,-1), head=(6,0,0), lean=2, upperarm_l=(.42,-.42,-.72), lowerarm_l=(-.36,-.42,.86), hand_l=(-.45,-.1,.8), upperarm_r=(-.42,-.42,-.72), lowerarm_r=(.36,-.42,.86), hand_r=(.45,-.1,.8)))
    C, K, _ = figure(dict(g=0, age=.10, w=.46, h=.5, cl="male_casualsuit02", sh="shoes06", hair="ponytail01"), dict(thigh_l=(.42,-1,-.10), calf_l=(-.10,-.16,-1), thigh_r=(-.42,-1,-.10), calf_r=(.10,-.16,-1), head=(-8,16,0), lean=5, foot_l=ax("x",25), foot_r=ax("x",25), upperarm_l=(.95,-.10,.50), lowerarm_l=(.55,-.20,.85), hand_l=(.3,-.2,.9), upperarm_r=(-.30,-.62,-.50), lowerarm_r=(.36,-.62,-.42), hand_r=(.5,-.7,-.2)))
    n = J["neck_01"]; mv = move(C, n-K["pelvis"]+np.array([0,.085,.115])); ch = K["_hair"]+(mv(face(K)[1])-face(K)[1]); fuse(A+C+[box((0,0,z-.025), (.62,.72,.05), .01)], .0065, "ride", tri=(17000,2200), hair=[(J["_hair"],0),(ch,0)], heads=[face(J)[1], mv(face(K)[1])])
def reader():
    L, J, z = figure(dict(age=.86, w=.5, h=.46, cl="male_casualsuit03", sh="shoes04", hair="short01"), dict(SIT, head=(16,0,0), lean=4, upperarm_l=(.30,-.42,-1), lowerarm_l=(-.05,-.90,.28), hand_l=(-.2,-.9,.3), upperarm_r=(-.30,-.42,-1), lowerarm_r=(.05,-.90,.28), hand_r=(.2,-.9,.3)))
    hl, hr = J["middle_01_l"], J["middle_01_r"]; c = (hl+hr)/2; vs, fs = [], []; n = 24
    for i in range(n+1):
        for j in range(17): u = i/n*2-1; vs.append((c[0]+u*.27, c[1]-.02-.07*(1-abs(u))**1.4+.012*math.sin(j*.5+u*4), c[2]-.13+j/16*.36+.012*math.cos(u*5)))
    for i in range(n):
        for j in range(16): a = i*17+j; fs.append((a, a+17, a+18, a+1))
    p = mesh("paper", vs, fs); mod(p, "SOLIDIFY", thickness=.013, offset=0.); P = J["pelvis"]; s = P[2]-.115; y = P[1]+.02
    L += [p]+[box((0, y+d, s), (1.35,.115,.045), .008) for d in (-.17,-.04,.09)]+[box((0, y+.20+k*.03, s+.20+k*.14), (1.35,.04,.105), .008) for k in (0,1)]
    for x in (-.55,.55): L += [box((x, y-.03, (s+z)/2), (.055,.40,s-z), .01), box((x, y+.22, s+.15), (.05,.05,.50), .01)]
    fuse(L, .0066, "reader", tri=(15000,2100), hair=[(J["_hair"],0)], heads=[face(J)[1]])
def camera():
    L, J, z = figure(dict(g=0, age=.40, w=.38, h=.52, cl="male_casualsuit05", sh="shoes06", hair="ponytail01"), dict(STAND, thigh_l=(.08,-.26,-1), calf_l=(.02,.18,-1), thigh_r=(-.10,.08,-1), calf_r=(-.05,.16,-1), head=(-3,6,0), lean=-2, upperarm_l=(.24,-.80,-.62), lowerarm_l=(-.36,-.52,.98), hand_l=(-.55,-.35,.6), upperarm_r=(-.34,-.72,-.62), lowerarm_r=(.40,-.50,.98), hand_r=(.55,-.35,.6)))
    c = (J["middle_01_l"]+J["middle_01_r"])/2+np.array([0,-.03,.02]); L += [box(c, (.135,.060,.088), .010), box(c+np.array([0,0,.052]), (.05,.05,.03), .006), bar([c, c+np.array([0,-.105,0])], .036, 24)]; s = J["clavicle_l"]; p = J["pelvis"]
    L += [bar([s+np.array([.03,-.075,.0]), p+np.array([-.10,-.145,.20]), p+np.array([-.20,-.03,.02])], .011), bar([s+np.array([.03,.085,.0]), p+np.array([-.08,.16,.22]), p+np.array([-.20,.03,.02])], .011), box(p+np.array([-.235,.0,-.10]), (.10,.27,.22), .02), box((0,-.02,z-.025), (.56,.66,.05), .01)]; fuse(L, .0062, "camera", hair=[(J["_hair"],0)], heads=[face(J)[1]])
def pinwheel():
    L, J, z = figure(dict(age=.135, w=.45, h=.5, cl="male_casualsuit05", sh="shoes02", hair="short03"), dict(thigh_l=(.05,-.72,-1), calf_l=(.02,.62,-1), thigh_r=(-.06,.42,-1), calf_r=(-.02,1.0,-.42), foot_l=ax("x",4), foot_r=ax("x",-58), lean=10, head=(-14,10,0), upperarm_r=(-.36,-.72,.55), lowerarm_r=(-.05,-.62,.90), hand_r=(0,-.5,.9), upperarm_l=(.50,.72,-.52), lowerarm_l=(.35,-.30,-.70), hand_l=(.2,-.5,-.6)))
    h = J["middle_01_r"]; t = h+np.array([.0,-.06,.24]); L += [bar([h+np.array([0,.03,-.10]), t], .009)]; vs, fs = [], []
    for k in range(4):
        a = k*math.pi/2; e = np.array([math.cos(a),0,math.sin(a)]); q = np.array([-math.sin(a),0,math.cos(a)]); f = np.array([0,-1,0]); b = len(vs); vs += [t+f*.014, t+e*.115+q*.005, t+e*.105+q*.085+f*.035, t+e*.045+q*.062+f*.05, t+f*.03+e*.01]; fs += [(b,b+1,b+2),(b,b+2,b+3),(b,b+3,b+4)]
    w = mesh("wheel", vs, fs); mod(w, "SOLIDIFY", thickness=.013, offset=0.); L += [w]; f = J["foot_l"]; L += [box((f[0], f[1]-.05, z-.02), (.46,.62,.05), .012)]; fuse(L, .0052, "pinwheel", tri=(11000,1600), hair=[(J["_hair"],0)], heads=[face(J)[1]])
# ---- lions: blended solids on a grid ----
def solid(name, f, lo, hi, h, tri, stone):
    from skimage.measure import marching_cubes
    X = [np.arange(a, b, h, dtype=np.float32) for a, b in zip(lo, hi)]; g = np.meshgrid(*X, indexing="ij"); d = f(*g); v, t, _, _ = marching_cubes(d, 0.); o = mesh(name, v*h+np.array(lo), t[:, ::-1]); mod(o, "SMOOTH", factor=.5, iterations=2); 
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free(); finish(o, name, tri, stone)
smin = lambda a, b, k: (lambda h: b*(1-h)+a*h-k*h*(1-h))(np.clip(.5+.5*(b-a)/k, 0, 1))
def ell(x, y, z, c, r): q = np.sqrt(((x-c[0])/r[0])**2+((y-c[1])/r[1])**2+((z-c[2])/r[2])**2); g = np.sqrt(((x-c[0])/r[0]**2)**2+((y-c[1])/r[1]**2)**2+((z-c[2])/r[2]**2)**2); return q*(q-1)/np.maximum(g, 1e-6)
def cap(x, y, z, a, b, r0, r1=None):
    a, b = np.array(a), np.array(b); r1 = r0 if r1 is None else r1; d = b-a; t = np.clip(((x-a[0])*d[0]+(y-a[1])*d[1]+(z-a[2])*d[2])/(d@d), 0, 1); return np.sqrt((x-a[0]-t*d[0])**2+(y-a[1]-t*d[1])**2+(z-a[2]-t*d[2])**2)-(r0+(r1-r0)*t)
def slab(x, y, z, c, s, r=.02): q = [np.abs(v-a)-b/2+r for v, a, b in zip((x,y,z), c, s)]; return np.sqrt(sum(np.maximum(v, 0)**2 for v in q))+np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0)-r
def lion():
    """Seated temple guardian, one paw on a ball: curled mane, open mouth, bell on the chest. Faces -y."""
    def f(x, y, z):
        ax_ = np.abs(x); d = ell(x,y,z,(0,.20,.40),(.27,.33,.34)); d = smin(d, ell(x,y,z,(0,-.05,.66),(.25,.24,.33)), .12); d = smin(d, ell(ax_,y,z,(.24,.20,.25),(.14,.27,.23)), .05)
        d = smin(d, cap(ax_,y,z,(.25,.05,.10),(.25,-.17,.07),.085,.08), .04); d = smin(d, cap(x,y,z,(.17,-.15,.60),(.18,-.27,.09),.105,.082), .05); d = smin(d, cap(x,y,z,(.18,-.27,.075),(.18,-.37,.065),.085,.078), .03); d = smin(d, cap(x,y,z,(-.17,-.15,.60),(-.20,-.34,.36),.105,.085), .05); d = smin(d, cap(x,y,z,(-.20,-.34,.36),(-.20,-.45,.33),.082,.075), .03)
        for k in (-1,0,1):
            for c in ((.18,-.435,.05),(-.20,-.50,.31)): d = smin(d, ell(x,y,z,(c[0]+k*.052,c[1],c[2]),(.032,.045,.04)), .012)
            d = smin(d, ell(ax_,y,z,(.25+k*.052,-.235,.05),(.032,.045,.04)), .012)
        d = np.minimum(d, ell(x,y,z,(-.20,-.42,.145),(.145,.145,.145)) - .006*np.sin(x*70)*np.sin(z*70))
        d = smin(d, ell(x,y,z,(0,-.18,1.03),(.27,.25,.25)), .08)   # head
        d = smin(d, slab(x,y,z,(0,-.38,.985),(.30,.20,.13),.055), .05); d = smin(d, ell(x,y,z,(0,-.47,1.055),(.085,.06,.05)), .03); d = smin(d, ell(ax_,y,z,(.075,-.455,1.02),(.075,.055,.045)), .02)
        d = np.maximum(d, -slab(x,y,z,(0,-.45,.935),(.23,.22,.055),.02)); d = np.minimum(d, slab(x,y,z,(0,-.37,.880),(.24,.19,.055),.025)); d = np.minimum(d, ell(ax_,y,z,(.085,-.455,.930),(.018,.018,.034))); d = np.minimum(d, ell(x,y,z,(0,-.39,.918),(.07,.09,.02)))
        d = smin(d, ell(ax_,y,z,(.105,-.375,1.115),(.055,.045,.05)), .012); d = smin(d, cap(ax_,y,z,(.03,-.40,1.155),(.19,-.33,1.195),.028,.034), .015); d = smin(d, ell(ax_,y,z,(.265,-.14,1.13),(.05,.10,.075)), .02)
        u = d
        for i in range(5):   # rows of snail-shell curls
            a = .55+.42*i; n = [9,11,12,11,9][i]
            for j in range(n):
                t = (j/(n-1)-.5)*4.4; r = .285+(.02 if i > 1 else 0); c = (math.sin(t)*r*math.sin(a), -.10+math.cos(t)*r*math.sin(a)*.95+.02*i, 1.03+r*math.cos(a)-.02*i)
                if c[1] < -.24: continue
                q = np.sqrt((x-c[0])**2+(y-c[1])**2+(z-c[2])**2); m = q < .10; s = np.where(m, q-.058-.006*np.sin(q*230), 9.); u = np.where(m, smin(u, s, .012), u)
        d = u; d = smin(d, cap(x,y,z,(0,.46,.30),(0,.50,.72),.075,.10), .05); 
        for sg in (-1,0,1): d = smin(d, ell(x,y,z,(sg*.09,.50,.80-abs(sg)*.08),(.075,.075,.11)), .02)
        t = np.sqrt(x**2+(y+.10)**2); d = smin(d, np.sqrt((np.sqrt(x**2+((y+.08)*1.02)**2)-.255)**2+(z-.755-.25*(y+.08))**2)-.024, .008); d = np.minimum(d, ell(x,y,z,(0,-.355,.66),(.055,.055,.06)))
        return np.minimum(d, slab(x,y,z,(0,.02,-.035),(.78,1.18,.11),.012))
    solid("lion", f, (-.46,-.66,-.10), (.46,.68,1.42), .0125, (12000,2000), .003)
def bigcat():
    """A resting lion, forepaws out, head up: the kind that lies outside a bank. Faces -y."""
    def f(x, y, z):
        ax_ = np.abs(x); d = ell(x,y,z,(0,.35,.42),(.33,.78,.34)); d = smin(d, ell(x,y,z,(0,-.22,.52),(.35,.40,.42)), .14); d = smin(d, ell(ax_,y,z,(.29,.72,.30),(.19,.42,.29)), .07); d = smin(d, cap(ax_,y,z,(.38,.82,.10),(.36,.30,.085),.10,.085), .05)
        d = smin(d, cap(ax_,y,z,(.27,-.22,.42),(.27,-.05,.13),.15,.125), .07); d = smin(d, cap(ax_,y,z,(.27,-.06,.11),(.25,-.92,.095),.12,.095), .06); d = smin(d, ell(ax_,y,z,(.25,-1.0,.085),(.12,.15,.088)), .04)
        for k in (-1.5,-.5,.5,1.5): d = smin(d, ell(ax_,y,z,(.25+k*.05,-1.10,.065),(.03,.06,.055)), .012); d = smin(d, ell(ax_,y,z,(.36+k*.045,.18,.055),(.028,.055,.05)), .012)
        d = smin(d, cap(x,y,z,(0,-.35,.70),(0,-.50,.95),.27,.24), .10); d = smin(d, ell(x,y,z,(0,-.62,1.06),(.205,.235,.215)), .05); d = smin(d, slab(x,y,z,(0,-.82,.985),(.17,.21,.13),.055), .07); d = smin(d, ell(x,y,z,(0,-.915,1.052),(.050,.040,.022)), .012); d = smin(d, cap(x,y,z,(0,-.90,1.06),(0,-.74,1.17),.040,.050), .05); d = smin(d, slab(x,y,z,(0,-.80,.895),(.15,.17,.07),.03), .03)
        d = smin(d, ell(ax_,y,z,(.055,-.90,.965),(.058,.045,.045)), .015); d = np.maximum(d, -slab(x,y,z,(0,-.90,.925),(.15,.10,.014),.006)); d = smin(d, cap(ax_,y,z,(.045,-.80,1.155),(.13,-.755,1.175),.030,.028), .025); d = np.maximum(d, -ell(ax_,y,z,(.085,-.822,1.115),(.034,.022,.017))); d = smin(d, ell(ax_,y,z,(.18,-.55,1.235),(.055,.035,.06)), .02)
        # mane: overlapping locks combed back from the face
        th = np.arctan2(x, z-.98); r = np.sqrt(x**2+(z-.98)**2); s = (y+.45); m = np.sqrt((x/.36)**2+((y+.38)/.30)**2+((z-.88)/.44)**2)-1; lock = .020*np.sin(th*13+s*9)+.013*np.sin(th*23-s*15+1.3)+.012*np.sin(s*26+np.sin(th*7)*2); lock = lock*np.clip((.42-y-.10)/.25,.0,1.)*np.clip(1.15-abs(s-.05)*.9,.2,1); d = smin(d, m*.30-lock, .05)
        d = smin(d, cap(x,y,z,(.10,1.10,.16),(.44,1.02,.07),.05,.045), .03); d = smin(d, cap(x,y,z,(.44,1.02,.07),(.50,.62,.07),.045,.045), .02); d = smin(d, ell(x,y,z,(.50,.50,.08),(.07,.13,.07)), .03)
        return np.minimum(d, slab(x,y,z,(0,0,-.045),(1.16,2.46,.13),.015))
    solid("bigcat", f, (-.64,-1.30,-.12), (.64,1.30,1.46), .017, (12000,2000), 0.)
def bull():
    """A bull standing its ground: weight on the hind legs, near forefoot set ahead, head up and a little to the side. Our own animal. Faces -y."""
    def f(x, y, z):
        ax_ = np.abs(x); d = ell(x,y,z,(0,.30,1.02),(.36,.80,.40)); d = smin(d, ell(x,y,z,(0,-.50,1.02),(.37,.46,.50)), .16); d = smin(d, ell(x,y,z,(0,-.42,1.43),(.19,.42,.20)), .16)   # barrel, chest, crest
        d = smin(d, ell(ax_,y,z,(.19,.88,1.08),(.24,.34,.40)), .12); d = smin(d, ell(x,y,z,(0,.62,1.36),(.20,.44,.10)), .12); d = smin(d, ell(ax_,y,z,(.26,-.52,.98),(.17,.27,.36)), .09); d = smin(d, ell(ax_,y,z,(.16,1.14,1.16),(.12,.12,.16)), .08)
        # legs: shoulder, knee, cannon, hoof; the pairs stand differently
        for sg, fk, ff, bk, bf in ((1, (.235,-.74,.52), (.235,-.80,.16), (.25,1.10,.56), (.25,.98,.17)), (-1, (-.235,-.52,.50), (-.235,-.47,.16), (-.25,.88,.55), (-.25,.84,.17))):
            d = smin(d, cap(x,y,z,(sg*.25,-.55,.86),fk,.155,.098), .07); d = smin(d, cap(x,y,z,fk,(ff[0],ff[1],.22),.086,.060), .035); d = smin(d, ell(x,y,z,(fk[0],fk[1]-.02,fk[2]-.02),(.088,.085,.10)), .03); d = smin(d, ell(x,y,z,(ff[0],ff[1]-.01,.20),(.070,.072,.055)), .02); d = smin(d, cap(x,y,z,(ff[0],ff[1]-.03,.14),(ff[0],ff[1]-.060,.02),.066,.098), .02)
            d = smin(d, cap(x,y,z,(sg*.24,.92,.98),(sg*.25,.90 if sg > 0 else .70,.74),.20,.145), .08); d = smin(d, cap(x,y,z,(sg*.25,.90 if sg > 0 else .70,.74),bk,.135,.078), .05); d = smin(d, cap(x,y,z,bk,(bf[0],bf[1],.22),.072,.058), .03); d = smin(d, ell(x,y,z,(bk[0],bk[1]+.02,bk[2]+.01),(.062,.085,.095)), .03); d = smin(d, ell(x,y,z,(bf[0],bf[1]-.01,.20),(.068,.070,.055)), .02); d = smin(d, cap(x,y,z,(bf[0],bf[1]-.03,.14),(bf[0],bf[1]-.060,.02),.064,.096), .02)
            for h_ in (ff, bf): d = np.maximum(d, -slab(x,y,z,(h_[0],h_[1]-.15,.05),(.012,.10,.12),.004))   # cloven
        # neck and head, turned a little to its left
        d = smin(d, cap(x,y,z,(0,-.62,1.28),(.03,-1.02,1.50),.33,.235), .13); w = .030*np.sin(y*26+z*9); d = smin(d, cap(x,y,z,(.02,-.98,1.18),(0,-.72,.72),.055,.085)-w*.25, .11)   # dewlap
        c, s_ = math.cos(.30), math.sin(.30); u = (x-.04)*c+(y+1.08)*s_; v = -(x-.04)*s_+(y+1.08)*c; q = z-1.56; c2, s2 = math.cos(.52), math.sin(.52); V_ = v*c2-q*s2*-1.; Q_ = -v*s2*-1.+q*c2; V_, Q_ = v*c2+q*s2, -v*s2+q*c2; A = np.abs(u)   # head frame: V_ back along the face, Q_ up from it
        h = ell(A,V_,Q_,(0,-.06,.02),(.185,.215,.185)); h = smin(h, cap(u,V_,Q_,(0,-.16,-.01),(0,-.47,-.05),.150,.108), .08); h = smin(h, ell(u,V_,Q_,(0,-.52,-.055),(.118,.080,.092)), .05); h = smin(h, slab(A,V_,Q_,(0,-.20,.125),(.20,.20,.03),.014), .07); h = smin(h, ell(A,V_,Q_,(.115,-.20,.075),(.055,.070,.045)), .03)
        h = smin(h, ell(A,V_,Q_,(.135,-.10,-.09),(.065,.15,.10)), .05); h = np.minimum(h, ell(A,V_,Q_,(.142,-.215,.045),(.022,.030,.022))); h = smin(h, ell(A,V_,Q_,(.058,-.572,-.030),(.040,.034,.036)), .016); h = np.maximum(h, -ell(A,V_,Q_,(.064,-.605,-.030),(.017,.022,.013))); h = np.maximum(h, -slab(A,V_,Q_,(0,-.57,-.100),(.17,.13,.010),.004))
        for i, (a_, b_, e_) in enumerate([(-.07,-.02,.17),(0,.0,.185),(.07,-.02,.17),(-.04,-.09,.175),(.045,-.09,.175),(0,-.155,.155)]): h = smin(h, ell(u,V_,Q_,(a_,b_,e_),(.050,.055,.040))-.006*np.sin(u*90+i)*np.sin(V_*80), .018)   # curls on the poll
        h = smin(h, cap(A,V_,Q_,(.15,.02,.06),(.30,.06,.03),.040,.050), .03); h = smin(h, ell(A,V_,Q_,(.31,.06,.02),(.095,.030,.058)), .03); h = np.maximum(h, -ell(A,V_,Q_,(.32,.030,.022),(.065,.018,.034)))
        for a_, b_, r0, r1 in (((.13,-.01,.13),(.27,-.01,.17),.064,.058), ((.27,-.01,.17),(.40,-.05,.255),.058,.045), ((.40,-.05,.255),(.455,-.11,.385),.045,.029), ((.455,-.11,.385),(.440,-.155,.495),.029,.010)): h = smin(h, cap(A,V_,Q_,a_,b_,r0,r1), .018)
        d = smin(d, h, .05)
        # folds of the neck, ribs, the line of the flank
        d = d+.010*np.sin((y*1.0+z*.55)*34)*np.clip((-.55-y)/.3,0,1)*np.clip((z-.9)/.3,0,1)*np.clip((y+1.02)/.15,0,1)+.009*np.sin(y*27+z*4)*np.clip((.55-np.abs(y-.15))/.3,0,1)*np.clip((ax_-.18)/.1,0,1)
        t = [(0,1.02,1.37),(.02,1.24,1.36),(.03,1.345,1.27),(.05,1.40,1.08),(.03,1.37,.84),(.05,1.40,.64)]   # tail
        for a_, b_ in zip(t, t[1:]): d = smin(d, cap(x,y,z,a_,b_,.036,.030), .03)
        d = d-.0+.014*np.exp(-((y+.30-(z-1.0)*.25)/.035)**2)*np.clip((ax_-.2)/.08,0,1)*np.clip((1.5-z)/.3,0,1)+.012*np.exp(-((y-.60-(z-1.)*.3)/.05)**2)*np.clip((ax_-.2)/.08,0,1); d = smin(d, ell(x,y,z,(.055,1.405,.54),(.062,.062,.15))-.010*np.sin(z*40+np.arctan2(x-.055,y-1.405)*3), .03); d = smin(d, ell(x,y,z,(0,.78,.66),(.075,.085,.105)), .03); return np.maximum(d, .004-z)
    solid("bull", f, (-.72,-1.85,-.06), (.72,1.52,2.25), .0175, (17000,2600), .0015)
if __name__ == "__main__":
    for n in sys.argv[1:] or ORDER:
        for o in list(bpy.data.objects): bpy.data.objects.remove(o)
        globals()[n]()
