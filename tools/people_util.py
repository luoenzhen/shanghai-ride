"""Pose and baked-shading helpers shared by the rider."""
import bpy, math, random, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from cloth import coords, skin_mats
def set_world(rig, D):
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
    for b in rig.data.bones:
        if b.name in D: pb = rig.pose.bones[b.name]; h = pb.matrix.translation.copy(); pb.matrix = Matrix.Translation(h) @ (Matrix(D[b.name].tolist()) @ b.matrix_local.to_3x3()).to_4x4(); bpy.context.view_layer.update()
def shade(objs, rig, rays=48, dist=.45):
    """Ray-cast soft shadowing in the current pose, stored as a vertex colour."""
    P0 = {o.name: coords(o).copy() for o in objs}; V, F = [], []
    for o in objs:
        M = skin_mats(o,rig); p = np.einsum("nij,nj->ni",M,np.c_[P0[o.name],np.ones(len(M))])[:,:3]; o.data.vertices.foreach_set("co",p.astype(np.float32).ravel()); o.data.update(); b = len(V); V += [tuple(x) for x in p]; F += [tuple(b+i for i in f.vertices) for f in o.data.polygons]
    T = BVHTree.FromPolygons(V,F); r = random.Random(2); D = []
    while len(D) < rays:
        v = Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1)))
        if v.length > .1: D.append(v.normalized())
    for o in objs:
        a = np.zeros(len(o.data.vertices),np.float32)
        for v in o.data.vertices:
            n = v.normal; q = v.co+n*.003; s = t = 0.
            for d in D:
                c = d.dot(n)
                if c < 0: d,c = -d,-c
                t += c; h = T.ray_cast(q,d,dist)[3]; s += c*(1. if h is None else (h/dist)**.8)
            a[v.index] = s/max(t,1e-4)
        o.data.vertices.foreach_set("co",P0[o.name].ravel()); o.data.update(); c = o.data.color_attributes.new("Col","FLOAT_COLOR","POINT"); a = np.clip(a*1.1,0,1); c.data.foreach_set("color",np.stack([a,a,a,np.ones_like(a)],1).astype(np.float32).ravel()); o.data.color_attributes.active_color = c; print("SHADE",o.name,len(a),a.mean())
