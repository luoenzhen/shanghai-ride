"""One-off repair of site/assets/rider.bin: the cloth simulation threw a patch of the left trouser knee forward as a stiff slab.
Finds the patch and refills it with a smooth surface held by the cloth around it (run once; a second run finds nothing to do)."""
import gzip, json, struct, numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
f = "site/assets/rider.bin"; d = gzip.open(f).read(); n = struct.unpack("<I",d[12:16])[0]; j = json.loads(d[20:20+n]); o0 = 20+n+8; B = bytearray(d[o0:])
CT = {5121:np.uint8,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC = {"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4}
def acc(i):
    a = j["accessors"][i]; v = j["bufferViews"][a["bufferView"]]; t = CT[a["componentType"]]; c = NC[a["type"]]; return np.frombuffer(B,t,a["count"]*c,v.get("byteOffset",0)+a.get("byteOffset",0)).reshape(a["count"],c)
p = next(p for m in j["meshes"] for p in m["primitives"] if "suit" in j["materials"][p["material"]]["name"]); A = p["attributes"]
P, N, C, I = acc(A["POSITION"]), acc(A["NORMAL"]), acc(A["COLOR_0"]), acc(p["indices"]).reshape(-1,3).astype(int)
_, idx, inv = np.unique(P.round(5), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); Q = P[idx].astype(float); K = C[idx].astype(float); T = inv[I]; m = len(Q)
bad = (Q[:,0] > .02)&(Q[:,1] > .385)&(Q[:,1] < .585)&(Q[:,2] > -.022); print("slab vertices", bad.sum())
if bad.sum():
    e = np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); e = np.concatenate([e,e[:,::-1]]); G = sp.coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(m,m)).tocsr(); G.data[:] = 1
    for _ in range(3): bad = bad|((G@bad.astype(float)) > 0)
    L = sp.diags(np.asarray(G.sum(1)).ravel())-G; H = (L@L).tocsr(); u, k = np.where(bad)[0], np.where(~bad)[0]
    X = sl.spsolve(H[u][:,u].tocsc(), -H[u][:,k]@Q[k]); Kx = sl.spsolve(L[u][:,u].tocsc(), -L[u][:,k]@K[k]); Q[u] = X; K[u] = Kx
    q = bad[inv]; P[q] = Q[inv][q]; C[q] = np.clip(K[inv][q],0,65535)
    fn = np.cross(Q[T[:,1]]-Q[T[:,0]],Q[T[:,2]]-Q[T[:,0]]); vn = np.zeros((m,3)); [np.add.at(vn,T[:,i],fn) for i in range(3)]; vn /= np.linalg.norm(vn,axis=1,keepdims=True)+1e-12; N[q] = vn[inv][q]
    gzip.GzipFile(f,"wb",9,mtime=0).write(d[:o0]+bytes(B)); print("repaired", q.sum())
