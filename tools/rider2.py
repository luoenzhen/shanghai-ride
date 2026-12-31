import sys; sys.path.insert(0,".")
import bpy, math
bpy.ops.wm.open_mainfile(filepath="/home/claude/w/rider.blend")
from bike import *
rig = next(o for o in bpy.data.objects if o.type == "ARMATURE"); H = [o for o in bpy.data.objects if o.type == "MESH"]
# curl the fingers into a grip, then bake that as the rest pose
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode="POSE")
for pb in rig.pose.bones:
    n = pb.name
    if any(k in n for k in ("index","middle","ring","pinky")):
        side = 1 if n.endswith("_l") else -1; j = int([c for c in n if c.isdigit()][-1]) if any(c.isdigit() for c in n) else 1
        # rotate about the axis across the knuckles
        hand = rig.data.bones["hand_"+n[-1]]; i1 = rig.data.bones["index_01_"+n[-1]].head_local; p1 = rig.data.bones["pinky_01_"+n[-1]].head_local
        axw = (p1-i1).normalized()*side; axl = pb.bone.matrix_local.to_3x3().inverted() @ axw
        from mathutils import Quaternion
        pb.rotation_mode = "QUATERNION"; pb.rotation_quaternion = Quaternion(axl, math.radians({1:38,2:62,3:40}[j]))
bpy.ops.object.mode_set(mode="OBJECT")
for o in H:
    bpy.context.view_layer.objects.active = o; m = next(m for m in o.modifiers if m.type=="ARMATURE"); bpy.ops.object.modifier_copy(modifier=m.name); bpy.ops.object.modifier_apply(modifier=m.name)
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode="POSE"); bpy.ops.pose.armature_apply(); bpy.ops.object.mode_set(mode="OBJECT")
# drape the jacket and jeans in the riding pose, then carry the folds back to the rest pose
import json, numpy as np
from mathutils import Quaternion
from cloth import *
import people_util as PU
YUP = np.array([[1,0,0],[0,0,1],[0,-1,0]],float); PO = json.load(open("/home/claude/w/pose_out.json")); D = {k: YUP.T @ np.array(Quaternion((q[3],q[0],q[1],q[2])).to_matrix()) @ YUP for k,q in PO.items()}
PU.set_world(rig, D); body = next(o for o in H if o.name == "Human"); suit = next(o for o in H if "casualsuit" in o.name); Bz = {x.name: x.head_local for x in rig.data.bones}
def pin(rest, o):
    z = rest[:,2]; ln = lambda a,b,x: np.clip((x-a)/(b-a),0,1); w = np.zeros(len(z)); w[z > Bz["neck_01"].z-.02] = 1; w = np.maximum(w, np.clip(1-np.abs(z-(Bz["pelvis"].z+.075))/.05,0,1)*.9); w = np.maximum(w, np.clip(1-(z-.075)/.05,0,1)*.7); w = np.maximum(w, ln(Bz["neck_01"].z-.11,Bz["neck_01"].z-.02,z)*.6); a = np.abs(rest[:,0]) > abs(Bz["hand_l"].x)-.035; w[a] = np.maximum(w[a],.8); back = (rest[:,1] > .03)&(z > .98)&(np.abs(rest[:,0]) < .15); w[back] = np.maximum(w[back],.5); return np.maximum(w,.04)
drape(suit, rig, body, sub=2, frames=24, loose=.03, pin=pin, stiff=11.)
bpy.context.view_layer.objects.active = body; sm = body.modifiers.new("s","SUBSURF"); sm.levels = 1; bpy.ops.object.modifier_move_to_index(modifier="s",index=0); bpy.ops.object.modifier_apply(modifier="s")
for o in H:
    for p in o.data.polygons: p.use_smooth = True
M = mats(); shell = mat("helmet",(.78,.77,.73),.32); dark = mat("padding",(.02,.02,.022),.8); bagm = mat("bag",(.36,.19,.035),.8); strap = mat("strap",(.02,.02,.022),.85); refl = mat("reflective",(.75,.76,.78),.35)
def group(o, bone):
    g = o.vertex_groups.new(name=bone); g.add(range(len(o.data.vertices)), 1., "REPLACE"); m = o.modifiers.new("Armature","ARMATURE"); m.object = rig; o.parent = rig
# helmet: ellipsoid shell with a cut line and slots
hc = V((0,-.055,1.585)); a,b_,c = .098,.122,.115
body = next(o for o in H if o.name.startswith("Human") and "." not in o.name); hv = [v.co for v in body.data.vertices if v.co.z > 1.50]
top = max(v.z for v in hv); fy = min(v.y for v in hv if v.z > 1.6); by = max(v.y for v in hv if v.z > 1.56); wx = max(abs(v.x) for v in hv if v.z > 1.62)
hc = V((0,(fy+by)/2+.004,top-.10)); a,b_,c = wx+.024,(by-fy)/2+.026,.10+.026; print("head", top, fy, by, wx)
bpy.ops.mesh.primitive_uv_sphere_add(segments=56, ring_count=36, radius=1); h = bpy.context.object; me = h.data
import bmesh
bm = bmesh.new(); bm.from_mesh(me); dl = []
for v in bm.verts:
    p = v.co.copy(); ang = math.atan2(p.y,p.x); low = -.16-.20*max(0,p.y)+.10*max(0,-p.y); v.co = V((p.x*a, p.y*b_*(1.05 if p.y > 0 else 1.0), p.z*c)); 
    if p.z < low: dl.append(v)
bmesh.ops.delete(bm, geom=dl, context="VERTS"); 
slots = []
for f in bm.faces:
    q = f.calc_center_median(); u,vv,z = q.x/a, q.y/b_, q.z/c; r = abs(u)
    if z > .25 and -.72 < vv < .78 and (.13 < r < .24 or .42 < r < .53) and not (-.08 < vv < .02): slots.append(f)
bmesh.ops.delete(bm, geom=slots, context="FACES"); bm.to_mesh(me); bm.free()
md = h.modifiers.new("s","SOLIDIFY"); md.thickness = .014; md.offset = -1; md2 = h.modifiers.new("b","BEVEL"); md2.width = .003; md2.segments = 2; md2.limit_method = "ANGLE"
bpy.ops.object.modifier_apply(modifier="s"); bpy.ops.object.modifier_apply(modifier="b"); me.transform(Matrix.Translation(hc)); me.materials.append(shell)
for p in me.polygons: p.use_smooth = True
bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, radius=1); inn = bpy.context.object; bm = bmesh.new(); bm.from_mesh(inn.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -.02], context="VERTS"); bm.to_mesh(inn.data); bm.free()
inn.data.transform(Matrix.Translation(hc) @ Matrix.Diagonal((a-.013,b_-.013,c-.013,1))); inn.data.materials.append(dark)
st = [inn, rbox(hc+V((0,b_*1.02,-.004)), (.05,.012,.022), refl, .004)]
for s in (1,-1): st.append(tube([hc+V((s*(a-.008),-.01,-.01)), hc+V((s*(a-.022),-.035,-.085)), hc+V((s*.035,-.06,-.147)), hc+V((0,-.062,-.155))], .0035, strap, 6, sm=5, flat=2.))
hel = join([h]+st, "helmet"); group(hel, "head")
# backpack: roll-top commuter bag
jk = next(o for o in H if "casualsuit" in o.name); yb = max(v.co.y for v in jk.data.vertices if 1.0 < v.co.z < 1.3 and abs(v.co.x) < .1); print("back", yb)
c0 = V((0, yb+.062, 1.155)); bp = [rbox(c0, (.27,.13,.40), bagm, .045, seg=5), rbox(c0+V((0,.07,-.075)), (.215,.045,.19), bagm, .02, seg=4), rbox(c0+V((0,.02,.205)), (.24,.085,.05), bagm, .022, seg=4), rbox(c0+V((0,.094,-.02)), (.19,.004,.012), refl, .001), rbox(c0+V((0,.067,.10)), (.03,.006,.12), strap, .002), rbox(c0+V((0,.071,.10)), (.034,.006,.022), M["steel"], .002)]
for s in (1,-1):
    bp.append(tube([c0+V((s*.07,-.05,.17)), V((s*.085,-.02,1.395)), V((s*.10,-.135,1.29)), V((s*.13,-.13,1.16)), V((s*.165,-.03,1.05)), c0+V((s*.12,-.045,-.16))], .010, strap, 8, sm=7, flat=2.2))
    bp.append(rbox(c0+V((s*.136,.0,-.05)), (.012,.09,.16), bagm, .006))
bp.append(tube([c0+V((-.03,-.03,.225)), c0+V((-.02,-.03,.262)), c0+V((.02,-.03,.262)), c0+V((.03,-.03,.225))], .006, strap, 8, sm=5))
bag = join(bp, "backpack"); group(bag, "spine_03")
# soft fabric bulges on the bag so it does not look like a box
for v in bag.data.vertices:
    n = v.normal; q = v.co; k = math.sin(q.x*31+q.z*9)*math.sin(q.z*24-q.x*6)+.5*math.sin(q.z*57+q.x*21)*math.sin(q.x*49); v.co += n*.0021*k
PU.shade([body,suit,next(o for o in H if "shoes" in o.name),next(o for o in H if "short04" in o.name),hel,bag], rig)
for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
bpy.context.view_layer.update()
B = build()
bpy.ops.wm.save_as_mainfile(filepath="/home/claude/w/rider2.blend")
if "render" in sys.argv:
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.render.resolution_x = 1100; sc.render.resolution_y = 800
    rig.location = (1.1,0,0); w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.7,.75,.8,1); w.node_tree.nodes["Background"].inputs[1].default_value = .9
    L = bpy.data.objects.new("L", bpy.data.lights.new("L","SUN")); L.data.energy = 3; L.rotation_euler = (.8,.3,.5); sc.collection.objects.link(L)
    cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (2.6,2.3,1.5); cam.data.lens = 40
    cam.rotation_euler = (V((.5,0,.75))-cam.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath = "/home/claude/w/bake/rider.png"; bpy.ops.render.render(write_still=True)
if "export" in sys.argv:
    import numpy as np
    def tex(o, size, gain=1., sat=1.):
        """Shrink textures and keep only the ones the game uses."""
        for m in o.data.materials:
            for n in m.node_tree.nodes:
                if n.type == "TEX_IMAGE" and n.image and not n.image.get("done"):
                    im = n.image; im["done"] = 1; im.scale(size,size)
                    if "diffuse" in im.name and (gain != 1 or sat != 1):
                        a = np.array(im.pixels[:]).reshape(-1,4); g = a[:,:3].mean(1,keepdims=True); a[:,:3] = np.clip((g+(a[:,:3]-g)*sat)*gain,0,1); im.pixels[:] = a.ravel()
                    im.pack()
    for o in H: tex(o, 2048 if "casual" in o.name else 1024 if "." not in o.name else 512, .55 if "shoes" in o.name else 1., .1 if "shoes" in o.name else 1.)
    def ex(obs, f, **k):
        for x in bpy.context.selected_objects: x.select_set(False)
        for o in obs: o.select_set(True)
        bpy.ops.export_scene.gltf(filepath=f, use_selection=True, export_format="GLB", export_image_format="WEBP", export_image_quality=85, export_apply=False, export_animations=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, **k)
    ex([rig,hel,bag]+H, "../site/assets/rider.glb"); ex(B, "../site/assets/bike.glb")
