"""Cloth drape for character clothing: simulate in a pose, then carry the folds back to the rest pose."""
import bpy, numpy as np
from mathutils import Vector, Matrix
def coords(o, ev=False):
    m = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data if ev else o.data; a = np.empty(len(m.vertices)*3,np.float32); m.vertices.foreach_get("co",a); return a.reshape(-1,3)
def skin_mats(o, rig):
    """Blended bone matrix per vertex for the current pose."""
    G = {g.index:g.name for g in o.vertex_groups}; B = {b.name: np.array(b.matrix @ rig.data.bones[b.name].matrix_local.inverted()) for b in rig.pose.bones}; M = np.zeros((len(o.data.vertices),4,4)); W = np.zeros(len(M))
    for v in o.data.vertices:
        for g in v.groups:
            n = G[g.group]
            if n in B and g.weight > 1e-4: M[v.index] += B[n]*g.weight; W[v.index] += g.weight
    M[W < 1e-5] = np.eye(4); W[W < 1e-5] = 1; return M/W[:,None,None]
def drape(o, rig, body, sub=1, frames=28, loose=.035, pin=None, stiff=8., thick=.004, gravity=1.):
    """o: skinned garment. body: collision mesh. Result replaces the rest coordinates of a subdivided o."""
    sc = bpy.context.scene; bpy.context.view_layer.objects.active = o
    if sub: (lambda m: (setattr(m,"levels",sub), setattr(m,"uv_smooth","PRESERVE_BOUNDARIES"), bpy.ops.object.modifier_move_to_index(modifier="sub",index=0), bpy.ops.object.modifier_apply(modifier="sub")))(o.modifiers.new("sub","SUBSURF"))
    M = skin_mats(o, rig); rest = coords(o); posed = np.einsum("nij,nj->ni",M,np.c_[rest,np.ones(len(rest))])[:,:3]
    me = bpy.data.meshes.new("sim"); me.from_pydata(posed.tolist(),[],[list(p.vertices) for p in o.data.polygons]); s = bpy.data.objects.new("sim",me); sc.collection.objects.link(s)
    bm_ = body_posed(body, rig); c = bpy.data.objects.new("col",bm_); sc.collection.objects.link(c); cm = c.modifiers.new("c","COLLISION"); c.collision.thickness_outer = thick; c.collision.cloth_friction = 12
    w = pin(rest, o) if pin else np.zeros(len(rest)); g = s.vertex_groups.new(name="pin")
    for lv in np.unique(np.round(w,2)):
        if lv > 0: g.add([int(i) for i in np.where(np.abs(np.round(w,2)-lv) < 1e-6)[0]], float(lv), "REPLACE")
    k = s.modifiers.new("cloth","CLOTH"); q = k.settings; q.quality = 9; q.mass = .22; q.tension_stiffness = q.compression_stiffness = stiff; q.shear_stiffness = stiff*.6; q.bending_stiffness = .25; q.tension_damping = q.compression_damping = 5; q.air_damping = 2; q.shrink_min = -loose; q.vertex_group_mass = "pin"; q.pin_stiffness = 1.; q.effector_weights.gravity = gravity
    k.collision_settings.distance_min = thick*.6; k.collision_settings.collision_quality = 4; k.collision_settings.use_self_collision = False; k.point_cache.frame_start = 1; k.point_cache.frame_end = frames+2
    for f in range(1,frames+1): sc.frame_set(f)
    r = coords(s, True); d = np.linalg.norm(r-posed,axis=1); bad = ~np.isfinite(d) | (d > .28); r[bad] = posed[bad]; lim = .035; k2 = np.where(d > lim, (lim+.4*(d-lim))/np.maximum(d,1e-6), 1.); r = posed+(r-posed)*np.where(bad,0,k2)[:,None]; print("DRAPE", o.name, len(r), "move mean %.1fmm max %.1fmm bad %d"%(d[~bad].mean()*1000, d[~bad].max()*1000, bad.sum()), flush=True)
    inv = np.linalg.inv(M); back = np.einsum("nij,nj->ni",inv,np.c_[r,np.ones(len(r))])[:,:3]
    o.data.vertices.foreach_set("co", back.astype(np.float32).ravel()); o.data.update(); sc.frame_set(1)
    for x in (s,c): bpy.data.objects.remove(x)
    return o
def body_posed(body, rig):
    M = skin_mats(body, rig); p = np.einsum("nij,nj->ni",M,np.c_[coords(body),np.ones(len(M))])[:,:3]; me = bpy.data.meshes.new("b"); me.from_pydata(p.tolist(),[],[list(f.vertices) for f in body.data.polygons]); return me
