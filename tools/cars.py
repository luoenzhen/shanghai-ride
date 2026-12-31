"""Original, unbranded vehicles modelled in code: sedan, SUV, van, bus. Forward is -Y."""
import sys; sys.path.insert(0,".")
import bpy, math, numpy as np
bpy.ops.wm.read_factory_settings(use_empty=True)
from bike import *
from bike import MATS
def interp(x, xs, ys):  # smooth monotone-ish interpolation
    return float(np.interp(x, xs, ys))
def car(name, L, W, prof, wheels, R, sub=2, taxi=False):
    """prof: list of stations (y, belt z, roof z, halfwidth at shoulder, roof halfwidth, glass?)"""
    M = dict(body=mat("carpaint",(.5,.5,.5),.3,.2), glass=mat("carglass",(.012,.014,.016),.04,.0), dark=mat("cardark",(.02,.02,.022),.6), lamp=mat("headlight",(.9,.9,.9),.1), tail=mat("taillight",(.45,.008,.006),.18), rub=mat("rubber",(.014,.014,.015),.88), rim=mat("rim",(.45,.46,.48),.3,.9), plate=mat("plate",(.03,.28,.16),.5))
    ys = [p[0] for p in prof]; nS = len(prof); ring = []
    vs = []; fs = []; mi = []
    for (y,zb,zr,w,wr,g) in prof:
        cab = zr > zb+.12; e = 0 if 0 else 1
        row = [(w*.90,.20),(w*.975,.30),(w*1.0,.52),(w*.995,.70),(w*.955,zb-.015),(w*.93,zb+.02)]
        if cab: row += [(wr+(w*.93-wr)*.42, zb+(zr-zb)*.62),(wr,zr-.05),(wr*.55,zr-.008),(0,zr)]
        else: row += [(w*.80,zb+.035),(w*.62,zb+.05),(w*.35,zb+.06),(0,zb+.063)]
        row = [(0,.20)]+row; full = [(x,z) for x,z in row]+[(-x,z) for x,z in row[-2:0:-1]]
        for x,z in full: vs.append((x,y,z))
        nR = len(full)
    half = 11
    for i in range(nS-1):
        c0, c1 = prof[i][2] > prof[i][1]+.12, prof[i+1][2] > prof[i+1][1]+.12
        for k in range(nR):
            l = (k+1)%nR; fs.append((i*nR+k,(i+1)*nR+k,(i+1)*nR+l,i*nR+l)); kk = k if k < half-1 else nR-1-k; m = 0
            if c0 and c1 and kk in (6,7) and prof[i][5] and prof[i+1][5]: m = 1
            if c0 != c1 and kk in (6,7,8,9): m = 1
            if prof[i][5] == 2 and prof[i+1][5] == 2 and kk in (6,7,8,9): m = 1
            if kk == 0: m = 2
            mi.append(m)
    fs.append(tuple(range(nR))); mi.append(0); fs.append(tuple((nS-1)*nR+k for k in range(nR))[::-1]); mi.append(0)
    o = new(name, vs, fs, M["body"]); [o.data.materials.append(M[k]) for k in ("glass","dark")]
    for p,m in zip(o.data.polygons, mi): p.material_index = m
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    import bmesh; bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    cl = bm.edges.layers.float.get("crease_edge") or bm.edges.layers.float.new("crease_edge")
    for e in bm.edges:
        ms = {f.material_index for f in e.link_faces}
        if len(ms) > 1: e[cl] = .75
        if len(e.link_faces) == 2 and (len(e.link_faces[0].verts) > 4 or len(e.link_faces[1].verts) > 4): e[cl] = .35
    bm.to_mesh(o.data); bm.free()
    md = o.modifiers.new("s","SUBSURF"); md.levels = sub; bpy.ops.object.modifier_apply(modifier="s")
    parts = []
    for wy in wheels:       # arches cut into the body, dark liners inside
        bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=R+.055, depth=W*1.3, location=(0,wy,R+.01), rotation=(0,math.pi/2,0)); c = bpy.context.object
        c.data.materials.append(M["dark"]); md = o.modifiers.new("b","BOOLEAN"); md.object = c; md.operation = "DIFFERENCE"; md.solver = "EXACT"; md.material_mode = "TRANSFER"
        bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier="b"); bpy.data.objects.remove(c)
    for p in o.data.polygons: p.use_smooth = True
    md = o.modifiers.new("w","WEIGHTED_NORMAL"); md.keep_sharp = True
    zb0, zb1 = prof[1][1], prof[-2][1]; y0, y1 = ys[0], ys[-1]; hw = prof[1][3]
    for s in (1,-1):
        parts += [rbox((s*hw*.62, y0+.13, zb0-.095), (hw*.42,.20,.06), M["lamp"], .025, rot=Matrix.Rotation(-s*.30,3,"Z")), rbox((s*prof[-2][3]*.66, y1-.075, zb1-.09), (hw*.46,.13,.09), M["tail"], .025, rot=Matrix.Rotation(s*.16,3,"Z"))]
        my = next(p[0] for p in prof if p[2] > p[1]+.3); parts.append(rbox((s*(prof[4][3]+.07), my-.02, prof[4][1]+.08), (.16,.09,.11), M["body"], .03, sub=1))
        for wy in wheels:
            x = s*(W/2-.115); parts.append(lathe([(-.1,R*.62),(-.105,R*.9),(-.085,R),(.085,R),(.105,R*.9),(.1,R*.62)], (x,wy,R), (1,0,0), M["rub"], 36))
            parts.append(lathe([(s*.03,0),(s*.055,R*.16),(s*.05,R*.2),(s*.075,R*.55),(s*.1,R*.64),(s*.02,R*.62),(s*.0,R*.3),(s*.0,0)], (x,wy,R), (1,0,0), M["rim"], 36))
            for k in range(5):
                a = 2*math.pi*k/5; parts.append(rbox((x+s*.07, wy+math.cos(a)*R*.36, R+math.sin(a)*R*.36), (.03,R*.5,R*.15), M["rim"], .01, rot=Matrix.Rotation(a,3,"X")))
    parts += [rbox((0,y0+.0,.36), (hw*1.15,.05,.14), M["dark"], .02), rbox((0,y0-.02,.42), (.44,.012,.14), M["plate"], .003), rbox((0,y1+.012,.62), (.44,.012,.14), M["plate"], .003), rbox((0,y1-.02,.32), (hw*1.3,.06,.13), M["dark"], .02), rbox((0,y1-.03,zb1-.09), (hw*1.0,.05,.022), M["tail"], .006)]
    if taxi: parts.append(rbox((0,-.05,max(p[2] for p in prof)+.06), (.42,.14,.12), M["lamp"], .03))
    return join([o]+parts, name)
S = []
S.append(car("sedan",4.75,1.84,[(-2.36,.60,.60,.70,.5,0),(-2.26,.70,.70,.82,.5,0),(-1.85,.79,.79,.90,.5,0),(-1.05,.90,.90,.92,.5,0),(-.95,.91,.93,.92,.5,0),(-.12,.94,1.40,.92,.60,1),(.35,.95,1.47,.92,.62,1),(.95,.96,1.42,.92,.61,1),(1.72,.98,1.00,.90,.58,0),(2.1,.99,.99,.87,.5,0),(2.32,.93,.93,.80,.5,0),(2.38,.80,.80,.74,.5,0)],(-1.42,1.42),.335))
S.append(car("suv",4.65,1.90,[(-2.28,.72,.72,.74,.5,0),(-2.18,.86,.86,.86,.5,0),(-1.75,.96,.96,.93,.5,0),(-1.08,1.03,1.03,.95,.5,0),(-1.0,1.04,1.06,.95,.5,0),(-.30,1.06,1.58,.95,.66,1),(.30,1.07,1.66,.95,.68,1),(1.2,1.08,1.63,.95,.67,1),(1.85,1.09,1.52,.93,.64,1),(2.2,1.08,1.12,.90,.6,0),(2.32,.90,.90,.84,.5,0)],(-1.38,1.40),.37))
S.append(car("van",5.1,1.94,[(-2.5,.74,.74,.76,.5,0),(-2.42,.90,.90,.88,.5,0),(-2.05,1.03,1.03,.95,.5,0),(-1.75,1.08,1.10,.96,.5,0),(-.95,1.09,1.78,.97,.76,1),(-.2,1.09,1.88,.97,.79,1),(1.0,1.09,1.88,.97,.79,1),(2.1,1.09,1.82,.96,.78,1),(2.45,1.08,1.16,.94,.7,0),(2.55,.9,.9,.9,.5,0)],(-1.55,1.50),.35))
# bus
M = dict(body=mat("carpaint",(.5,.5,.5),.3,.2), glass=mat("carglass",(.012,.014,.016),.04), dark=mat("cardark",(.02,.02,.022),.6), lamp=mat("headlight",(.9,.9,.9),.1), tail=mat("taillight",(.45,.008,.006),.18), rub=mat("rubber",(.014,.014,.015),.88), rim=mat("rim",(.45,.46,.48),.3,.9), sign=mat("bussign",(.9,.35,.05),.4))
B = [rbox((0,0,1.72),(2.5,11.6,2.86),M["body"],.16,seg=5), rbox((0,0,1.98),(2.52,10.7,1.12),M["glass"],.03), rbox((0,-5.74,1.75),(2.2,.16,1.75),M["glass"],.06), rbox((0,5.76,2.2),(1.9,.1,.9),M["glass"],.04), rbox((0,.2,3.22),(1.9,7,.26),M["body"],.09), rbox((0,-5.8,2.86),(1.9,.1,.28),M["sign"],.02), rbox((0,0,.32),(2.4,11.2,.12),M["dark"],.03)]
for y in np.linspace(-4.6,4.6,8): B.append(rbox((0,float(y),1.98),(2.535,.07,1.14),M["body"],.01))
for s in (1,-1):
    B += [rbox((s*.92,-5.78,.72),(.42,.1,.2),M["lamp"],.03), rbox((s*1.08,5.78,1.2),(.16,.08,.5),M["tail"],.03), rbox((s*1.42,-5.7,2.35),(.1,.16,.42),M["dark"],.03)]
    for y in (-3.3,2.9):
        B += [lathe([(-.14,.3),(-.14,.47),(.14,.47),(.14,.3)], (s*1.13,y,.48), (1,0,0), M["rub"], 30), lathe([(s*.05,0),(s*.12,.12),(s*.06,.2),(s*.14,.3),(0,.3)], (s*1.13,y,.48), (1,0,0), M["rim"], 30), lathe([(s*.0,.0),(s*.128,.56),(s*.122,.0)], (s*1.13,y,.48), (1,0,0), M["dark"], 30)]
S.append(join(B,"bus"))
print("TRIS", [(o.name, sum(len(p.vertices)-2 for p in o.data.polygons)) for o in S])
if "render" in sys.argv:
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.render.resolution_x = 1300; sc.render.resolution_y = 640
    for i,o in enumerate(S): o.location.x = (0,2.9,5.9,9.6)[i]
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.7,.75,.8,1)
    bpy.ops.mesh.primitive_plane_add(size=60)
    Lg = bpy.data.objects.new("L", bpy.data.lights.new("L","SUN")); Lg.data.energy = 3; Lg.rotation_euler = (.8,-.5,.5); sc.collection.objects.link(Lg)
    cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (-5,-9,2.6); cam.data.lens = 34
    cam.rotation_euler = (V((3.4,0,.9))-cam.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath = "/home/claude/w/bake/cars.png"; bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(bpy.data.objects["Plane"])
for o in list(S):
    o.location.x = 0; c = o.copy(); c.data = o.data.copy(); c.name = o.name+"_lo"; bpy.context.scene.collection.objects.link(c); c.modifiers.clear(); bpy.context.view_layer.objects.active = c
    m = c.modifiers.new("d","DECIMATE"); m.ratio = .13 if o.name != "bus" else .4; S.append(c)
for o in S: o.select_set(True)
bpy.ops.export_scene.gltf(filepath="../site/assets/cars.glb", use_selection=True, export_format="GLB", export_apply=True, export_animations=False, export_texcoords=False)
