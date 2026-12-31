"""Street furniture: modelled lamps, signals, railings, share bikes; decimated CC0 Poly Haven props."""
import sys; sys.path.insert(0,".")
import bpy, math
bpy.ops.wm.read_factory_settings(use_empty=True)
from bike import *
import bike
P = "/home/claude/w/rawassets/raw/models/"; OUT = []
def imp(n, name, tris, size, scale=1.):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=P+f"{n}/{n}.gltf"); obs = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
    if name in ("shrub","shrub2"): obs = obs[:1]
    for o in obs: o.data.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4)
    o = join(obs, name); c = sum(len(p.vertices)-2 for p in o.data.polygons); bpy.context.view_layer.objects.active = o
    if c > tris: m = o.modifiers.new("d","DECIMATE"); m.ratio = tris/c; bpy.ops.object.modifier_apply(modifier="d")
    b = [V(v) for v in o.bound_box]; cx = (min(v.x for v in b)+max(v.x for v in b))/2; cy = (min(v.y for v in b)+max(v.y for v in b))/2; z = min(v.z for v in b)
    o.data.transform(Matrix.Scale(scale,4) @ Matrix.Translation((-cx,-cy,-z))); print("PROP", name, c, "->", sum(len(p.vertices)-2 for p in o.data.polygons), [round((max(v[i] for v in b)-min(v[i] for v in b))*scale,2) for i in range(3)])
    for m in o.data.materials:
        if m and m.node_tree:
            for n_ in m.node_tree.nodes:
                if n_.type == "TEX_IMAGE" and n_.image and max(n_.image.size) > size: n_.image.scale(size,size); n_.image.pack()
    OUT.append(o)
imp("utility_box_01","ubox",900,512); imp("metal_trash_can","bin",1400,256)
pole = mat("pole",(.16,.17,.18),.45,.7); gl = mat("lampglass",(1,.9,.75),.3); white = mat("railwhite",(.72,.73,.72),.45); blk = mat("sigblack",(.015,.015,.016),.5)
# modern lamp: tapered pole, two arms; the road side is -Y
L = [tube([(0,0,0),(0,0,8.6)],[.095,.055],pole,12), lathe([(0,.17),(.35,.15),(.42,.1)],(0,0,0),(0,0,1),pole,16), tube([(0,0,8.1),(0,-.5,8.75),(0,-1.5,9.0),(0,-2.1,9.02)],[.045,.035],pole,8,sm=5), rbox((0,-2.35,9.02),(.26,.72,.075),pole,.03), rbox((0,-2.37,8.975),(.2,.56,.02),gl,.004),
     tube([(0,0,4.7),(0,.35,4.95),(0,.75,5.0)],[.03,.025],pole,8,sm=5), rbox((0,.95,5.0),(.18,.46,.06),pole,.025), rbox((0,.96,4.966),(.13,.34,.015),gl,.003)]
OUT.append(join(L,"lamp"))
# signal: pole with mast arm across the road (+X along road axis, arm to -Y)
S = [tube([(0,0,0),(0,0,6.3)],[.11,.085],pole,12), tube([(0,0,5.95),(0,-5.2,6.25)],[.075,.045],pole,10)]
r,a,g = mat("sigred",(1,.05,.03),.3), mat("sigamber",(1,.5,.03),.3), mat("siggreen",(.05,1,.35),.3)
for (y,z) in ((-4.6,6.2),(-.0,3.0)):
    S.append(rbox((-.14,y,z),(.2,.36,1.02),blk,.03))
    for k,m in enumerate((r,a,g)): S += [lathe([(0,0),(.012,.12)],(-.252,y,z+.32-.32*k),(-1,0,0),m,16)]
OUT.append(join(S,"signal"))
R = [tube([(0,-1,0),(0,-1,1.08)],.028,white,8), tube([(0,-1,1.0),(0,1,1.0)],.022,white,8), tube([(0,-1,.18),(0,1,.18)],.022,white,8), lathe([(0,.13),(.05,.12),(.06,.0)],(0,-1,0),(0,0,1),white,12)]+[tube([(0,-1+.2*k,.18),(0,-1+.2*k,1.0)],.0085,white,5) for k in range(1,10)]
OUT.append(join(R,"rail"))
stone = mat("fencestone",(.42,.40,.37),.85); iron = mat("fenceiron",(.02,.022,.022),.5,.5)
W_ = [rbox((0,0,.32),(.24,4.0,.64),stone,.012,seg=1), rbox((0,0,.66),(.30,4.02,.07),stone,.012,seg=1), rbox((0,-1.98,1.05),(.36,.36,2.1),stone,.015,seg=1), rbox((0,-1.98,2.13),(.46,.46,.09),stone,.02,seg=1), rbox((0,0,.86),(.035,3.7,.045),iron,.004,seg=1), rbox((0,0,1.82),(.035,3.7,.045),iron,.004,seg=1)]
for k in range(24): W_ += [tube([(0,-1.72+.15*k,.68),(0,-1.72+.15*k,1.98)],[.0095,.0095],iron,5), tube([(0,-1.72+.15*k,1.98),(0,-1.72+.15*k,2.07)],[.017,.001],iron,5,cap=False)]
OUT.append(join(W_,"fence"))
bike.MATS.clear(); B = bike.build(); b = join(B,"sharebike"); c = sum(len(p.vertices)-2 for p in b.data.polygons); bpy.context.view_layer.objects.active = b
m = b.modifiers.new("d","DECIMATE"); m.ratio = 3600/c; bpy.ops.object.modifier_apply(modifier="d"); OUT.append(b); print("sharebike",c)
for x in bpy.context.selected_objects: x.select_set(False)
for o in OUT: o.select_set(True)
bpy.ops.export_scene.gltf(filepath="../site/assets/props.glb", use_selection=True, export_format="GLB", export_image_format="WEBP", export_image_quality=80, export_apply=True, export_animations=False)
