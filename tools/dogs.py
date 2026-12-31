"""Dogs seen on Shanghai pavements: toy poodle, corgi, shiba, golden retriever, border collie.
Each is a smooth blend of capsules (a signed distance field) turned into a mesh, with coat colours and gait weights per vertex.
Output: dogs.bin (gzip): json header length, json, then per breed positions (int16/8000), normals+shell length (int8), colours (uint8 rgba, a = fur length), gait (int8: leg phase, joint weights), indices.
Usage: python3 dogs.py out.bin [preview.png].  Metres; x left, y up, z forward; origin on the ground under the body."""
import numpy as np, sys, json, struct, gzip
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
A = lambda *v: np.array(v,float)
def cap(P,a,b,ra,rb,sq=1.):
    a,b = A(*a),A(*b); d = b-a; t = np.clip(((P-a)@d)/max(d@d,1e-9),0,1); q = P-a-t[...,None]*d; q = q*A(1/sq,1,1); return np.linalg.norm(q,axis=-1)-(ra+(rb-ra)*t)
def smin(a,b,k): h = np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def dog(o):
    """o: H shoulder height, L body length (chest to rump), ch chest radius, wa waist radius, leg radius lr, head: hr radius, mz (muzzle length, radius), nk neck length, hd head height above the shoulder"""
    H,L,ch,wa,lr = o["H"],o["L"],o["ch"],o["wa"],o["lr"]; zf,zb = L*.36,-L*.42; y0 = H-ch*.95; parts = []
    parts += [("body",[(0,y0,zf*.75),(0,y0+.01*H,0),ch,ch*.93,.86]),("body",[(0,y0+.01*H,0),(0,y0+.03*H,zb*.75),ch*.92,wa,.86]),("body",[(0,y0+.02*H,zb*.72),(0,y0-.01*H,zb*.95),wa*1.05,wa*.92,.92])]
    hx,hy,hz = 0,H+o["hd"],zf+o["nk"]; parts += [("neck",[(0,y0+ch*.25,zf*.80),(0,hy-o["hr"]*.35,hz-o["hr"]*.45),ch*.74,o["hr"]*.72,.9]),("head",[(0,hy,hz-.10*o["hr"]),(0,hy+.02*o["hr"],hz+.15*o["hr"]),o["hr"],o["hr"]*.96,.94])]
    ml,mr = o["mz"]; parts += [("muzzle",[(0,hy-.28*o["hr"],hz+o["hr"]*.55),(0,hy-.36*o["hr"],hz+o["hr"]*.75+ml),mr*1.15,mr*.80,.92])]
    legs = []
    for sx in (1,-1):
        for fr in (1,0):
            x = sx*ch*(.56 if fr else .60); z = zf*.62 if fr else zb*.82; hip = (x*.92,y0-(.02 if fr else -.01)*H,z); kn = (x,H*.30,z-(.03 if fr else -.02)*H) if fr else (x,H*.34,z-.10*H); pw = (x,.030*o.get("pw",1.),z+(.0 if fr else -.035*H/ .5*.5)); st = (x*.96,(hip[1]+kn[1])*.5,z+(0 if fr else .05*H))
            ph = {(1,1):0.,(1,0):.5,(-1,1):.5,(-1,0):0.}[(sx,fr)]; parts += [(f"leg{len(legs)}",[hip,st,lr*(1.9 if fr else 2.5),lr*(1.45 if fr else 1.9),.72]),(f"leg{len(legs)}",[st,kn,lr*(1.45 if fr else 1.8),lr*1.02,.85]),(f"leg{len(legs)}",[kn,(pw[0],pw[1]+.02,pw[2]),lr*1.0,lr*.92,1.]),(f"leg{len(legs)}",[pw,(pw[0],pw[1]-.006,pw[2]+lr*1.0),lr*1.02,lr*.90,1.1])]; legs.append((ph,hip[1],hip[2],kn[1],kn[2]))
    e = o["ear"]; er = o["hr"]
    for sx in (1,-1):
        if e == "up": parts += [("ear",[(sx*er*.52,hy+er*.62,hz-.12*er),(sx*er*.80,hy+er*o.get("eh",1.55),hz-.05*er),er*.36,er*.09,.75])]
        elif e == "flop": parts += [("ear",[(sx*er*.80,hy+er*.40,hz-.15*er),(sx*er*1.10,hy-er*.62,hz+.0*er),er*.26,er*.34,.42])]
        else: parts += [("ear",[(sx*er*.58,hy+er*.70,hz-.15*er),(sx*er*.98,hy+er*.92,hz-.05*er),er*.28,er*.15,.7]),("ear",[(sx*er*.98,hy+er*.92,hz-.05*er),(sx*er*1.12,hy+er*.55,hz+.18*er),er*.16,er*.08,.6])]
    ty,tz = y0+wa*.62,zb-wa*.55; t = o["tail"]; tp = {"pom":[(0,ty,tz),(0,ty+.35*ch,tz-.3*ch),(0,ty+.95*ch,tz-.42*ch)],"stub":[(0,ty,tz),(0,ty+.12*ch,tz-.30*ch)],"curl":[(0,ty,tz),(0,ty+.75*ch,tz-.55*ch),(0,ty+1.25*ch,tz-.05*ch),(0,ty+1.0*ch,tz+.55*ch)],"plume":[(0,ty,tz),(0,ty-.05*ch,tz-.9*ch),(0,ty+.10*ch,tz-1.9*ch),(0,ty+.35*ch,tz-2.7*ch)]}[t]; tr = {"pom":(.18,.42),"stub":(.32,.22),"curl":(.34,.26),"plume":(.24,.16)}[t]
    for i in range(len(tp)-1): f = i/(len(tp)-1); g = (i+1)/(len(tp)-1); parts.append(("tail",[tp[i],tp[i+1],ch*(tr[0]+(tr[1]-tr[0])*f),ch*(tr[0]+(tr[1]-tr[0])*g),1.]))
    res = o.get("res",H/33); pad = .08; lo = A(-ch-.12,-.02,min(p[1][1][2]-p[1][3] for p in parts)-pad); hi = A(ch+.12,hy+er*1.9+pad,hz+er+ml+pad); ax = [np.arange(lo[i],hi[i],res) for i in range(3)]; P = np.stack(np.meshgrid(*ax,indexing="ij"),-1)
    def field(P, want=None):
        F = {}; 
        for n,(a,b,ra,rb,sq) in parts: d = cap(P,a,b,ra,rb,sq); k = n; F[k] = d if k not in F else smin(F[k],d,.030*H/.4)
        if want: return F
        D = None
        for n,d in F.items(): D = d if D is None else smin(D,d,(.045 if n.startswith("leg") else .035 if n in ("neck","head","muzzle") else .012)*H/.4)
        # stop between the eyes, and eye sockets
        for sx in (1,-1): D = -smin(-D,cap(P,(sx*er*.44,hy+.16*er,hz+er*.86),(sx*er*.44,hy+.16*er,hz+er*.90),er*.13,er*.13),.01*H/.4*1.0) if False else D
        return D
    D = field(P); vs,fs,_,_ = marching_cubes(D,0.,spacing=(res,)*3); vs = vs+lo; e_ = 1e-3; N = np.stack([field(vs+A(*[(e_ if k == i else 0) for k in range(3)]))-field(vs-A(*[(e_ if k == i else 0) for k in range(3)])) for i in range(3)],-1); N /= np.linalg.norm(N,axis=1,keepdims=True)
    F = field(vs,1); names = list(F); own = np.array([np.clip(F[n],-1,1) for n in names]); near = own.argmin(0); part = np.array(names)[near]
    # gait: which leg, how far down it; how much of the tail, head
    W = np.zeros((len(vs),4),np.float32)  # leg phase, hip weight, knee weight, tail/head
    for i,(ph,hy_,hz_,ky,kz) in enumerate(legs):
        d = np.exp(-np.clip(F[f"leg{i}"],0,1)/(.018*H/.4)); s = np.sign((1,1,-1,-1)[i]); on = (d > .15)&(np.sign(vs[:,0]+1e-9) == s); w = np.clip((hy_-vs[:,1])/(hy_*.55),0,1)*d; m = on&(w > W[:,1]); W[m,0] = ph; W[m,1] = w[m]; W[m,2] = np.clip((ky+.02-vs[m,1])/(.06*H/.4),0,1)
    W[part == "tail",3] = np.clip((tz-vs[part == "tail",2]+vs[part == "tail",1]-ty)/(ch*2),0.02,1); hd = np.isin(part,("head","muzzle","ear")); W[hd,3] = -1.; nk = part == "neck"; W[nk,3] = -np.clip((vs[nk,2]-zf*.8)/(hz-zf*.8+1e-6),0,1)*.9
    col,fur = o["coat"](vs,part,dict(H=H,hy=hy,hz=hz,er=er,ch=ch,y0=y0,zf=zf,zb=zb,ml=ml,N=N)); vs2,N2,C2,W2,fs2 = [vs],[N],[np.c_[col,fur]],[W],[fs]; n = len(vs)
    # eyes and nose: small glossy balls
    def ball(c,r,cc):
        nonlocal n
        u,v = np.meshgrid(np.linspace(0,2*np.pi,11)[:-1],np.linspace(0,np.pi,7),indexing="ij"); q = np.stack([np.cos(u)*np.sin(v),np.cos(v),np.sin(u)*np.sin(v)],-1).reshape(-1,3); f = []
        for i in range(10):
            for j in range(6): a,b,c_,d = i*7+j,i*7+j+1,((i+1)%10)*7+j+1,((i+1)%10)*7+j; f += [(a,c_,b),(a,d,c_)]
        vs2.append(q*r+A(*c)); N2.append(q); C2.append(np.tile([*cc,0],(len(q),1))); W2.append(np.tile([0,0,0,-1.],(len(q),1))); fs2.append(np.array(f)+n); n += len(q)
    def hit(x,y):
        z = np.linspace(hz+er*2+ml,hz,400); d = field(np.stack([np.full(400,x),np.full(400,y),z],-1)); return z[np.argmax(d < 0)]
    for sx in (1,-1): x,y = sx*er*.40,hy+.10*er; ball((x,y,hit(x,y)-er*.02),er*.125,(.012,.008,.006))
    y = hy-.24*er; ball((0,y,hit(0,y)-mr*.06),mr*.36,(.010,.009,.010))
    V_ = np.concatenate(vs2); return V_,np.concatenate(N2),np.concatenate(C2),np.concatenate(W2),np.concatenate(fs2),dict(legs=[legs[0][1:],legs[1][1:]],neck=[hz,hy,zf*.8,y0],tail=[ty,tz],H=H,collar=[(hy-er*.35)*.55+(y0+ch*.25)*.45,(hz-er*.45)*.55+zf*.8*.45,er*.86],L=L)
sm = lambda a,b,x: np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1)); mix = lambda a,b,t: np.asarray(a)*(1-t[:,None])+np.asarray(b)*t[:,None]
def noise(v,s): return (np.sin(v[:,0]*s*1.3+v[:,1]*s*.7)+np.sin(v[:,1]*s*1.1-v[:,2]*s*.9+1.3)+np.sin(v[:,2]*s*1.7+v[:,0]*s*.5+2.1))/6+.5
def face(c,f,v,p,d,k=.35): z = (p == "muzzle"); f[z] *= k; f[p == "leg0"] *= .8; return c,f
def poodle(v,p,d):
    c = mix((.17,.068,.026),(.27,.12,.05),noise(v,40)); f = np.full(len(v),.92); f[p == "ear"] = 1.; f[p == "head"] = 1.; f[p == "muzzle"] = .55; return c,f
def corgi(v,p,d):
    o = mix((.42,.17,.045),(.54,.25,.08),noise(v,22)); w = np.maximum(sm(d["y0"]-.02,d["y0"]-.075,v[:,1]),0); w = np.where(np.char.startswith(p,"leg"),np.maximum(w,sm(.15,.10,v[:,1])),w); ch = sm(d["zf"]*.75,d["zf"]*1.05,v[:,2])*sm(d["y0"]+.10,d["y0"]+.02,v[:,1]); w = np.maximum(w,ch); hd = np.isin(p,("head","muzzle")); bl = sm(.022,.010,np.abs(v[:,0]))*hd*sm(d["hy"]+d["er"]*1.0,d["hy"]+d["er"]*.4,v[:,1]); w = np.where(hd,np.maximum(bl,sm(d["hy"]-.15*d["er"],d["hy"]-.5*d["er"],v[:,1])*sm(d["hz"],d["hz"]+d["er"],v[:,2])),w); f = np.full(len(v),.50); f[p == "muzzle"] = .10; f[p == "ear"] = .12; return mix(o,(.80,.77,.72),np.clip(w,0,1)),f
def shiba(v,p,d):
    o = mix((.45,.185,.05),(.56,.27,.095),noise(v,24)); w = sm(d["y0"]-.03,d["y0"]-.09,v[:,1])*~np.char.startswith(p,"leg"); w = np.where(np.char.startswith(p,"leg"),sm(.16,.07,v[:,1])*.8,w); hd = np.isin(p,("head","muzzle")); w = np.where(hd,sm(d["hy"]-.02*d["er"],d["hy"]-.40*d["er"],v[:,1])*sm(d["hz"]-.1,d["hz"]+d["er"]*.5,v[:,2]),w); w = np.maximum(w,sm(d["zf"]*.8,d["zf"]*1.1,v[:,2])*(p == "neck")*sm(d["hy"]-.02,d["hy"]-.12,v[:,1])); w = np.where(p == "tail",sm(d["zb"]-.02,d["zb"]+.05,v[:,2])*.8,w); f = np.full(len(v),.42); f[p == "muzzle"] = .08; f[p == "ear"] = .08; f[p == "tail"] = .9; return mix(o,(.76,.70,.60),np.clip(w,0,1)),f
def golden(v,p,d):
    c = mix((.46,.25,.095),(.62,.38,.17),noise(v,16)); w = sm(d["y0"],d["y0"]-.14,v[:,1])*.35; f = np.full(len(v),.42); f[p == "tail"] = 1.; f[p == "muzzle"] = .06; f[p == "head"] = .16; f[p == "ear"] = .30; f = np.where((p == "neck")|((p == "body")&(v[:,1] < d["y0"])),.75,f); lg = np.char.startswith(p,"leg"); f = np.where(lg,.10+.45*(d["N"][:,2] < -.3)*(v[:,1] > .12),f); return mix(c,(.72,.52,.30),w),f
def collie(v,p,d):
    k = np.tile([.016,.015,.017],(len(v),1)); w = np.zeros(len(v)); z = v[:,2]; w = np.maximum(w,np.where(np.isin(p,("neck","body")),sm(d["zf"]*.55,d["zf"]*.72,z)*sm(d["zf"]*1.35,d["zf"]*1.18,z),0)); w = np.maximum(w,np.where(np.char.startswith(p,"leg"),sm(.24,.18,v[:,1]),0)); hd = np.isin(p,("head","muzzle")); w = np.where(hd,np.maximum(sm(.026,.014,np.abs(v[:,0])),(p == "muzzle")*1.),w); w = np.maximum(w,np.where(p == "body",sm(d["y0"]-.08,d["y0"]-.13,v[:,1]),0)); w = np.where(p == "tail",sm(d["zb"]-.24,d["zb"]-.30,z),w); f = np.full(len(v),.55); f[p == "muzzle"] = .06; f[p == "head"] = .15; f[p == "ear"] = .25; f[p == "tail"] = 1.; f = np.where(np.char.startswith(p,"leg"),.14,f); return mix(k,(.78,.77,.74),np.clip(w,0,1)),f
B = dict(poodle=dict(H=.29,L=.33,ch=.088,wa=.074,lr=.021,hr=.070,mz=(.030,.031),nk=.055,hd=.085,ear="flop",tail="pom",pw=1.1,coat=poodle,fl=.030,kind=1),
 corgi=dict(H=.29,L=.50,ch=.108,wa=.098,lr=.024,hr=.080,mz=(.055,.033),nk=.10,hd=.085,ear="up",eh=1.75,tail="stub",coat=corgi,fl=.022,kind=0),
 shiba=dict(H=.39,L=.44,ch=.106,wa=.082,lr=.023,hr=.083,mz=(.055,.035),nk=.085,hd=.115,ear="up",eh=1.45,tail="curl",coat=shiba,fl=.022,kind=0),
 golden=dict(H=.57,L=.66,ch=.142,wa=.112,lr=.028,hr=.105,mz=(.085,.047),nk=.16,hd=.115,ear="flop",tail="plume",coat=golden,fl=.052,kind=0),
 collie=dict(H=.50,L=.60,ch=.118,wa=.090,lr=.026,hr=.086,mz=(.080,.036),nk=.135,hd=.10,ear="semi",tail="plume",coat=collie,fl=.050,kind=0))
def far(V_,N,C,W,F,k):
    """coarser copy: merge vertices on a grid"""
    q = np.round(V_/k).astype(int); _,ix,inv = np.unique(q,axis=0,return_index=True,return_inverse=True); inv = inv.reshape(-1); f = inv[F]; f = f[(f[:,0] != f[:,1])&(f[:,1] != f[:,2])&(f[:,0] != f[:,2])]; cnt = np.bincount(inv)[:,None]; av = lambda X: np.stack([np.bincount(inv,X[:,j]) for j in range(X.shape[1])],-1)/cnt; n = av(N); n /= np.linalg.norm(n,axis=1,keepdims=True)+1e-9; return av(V_),n,av(C),W[ix],f
if __name__ == "__main__":
    head,blob = [],b""; keep = {}
    for nm,o in B.items():
        M = dog(o); X = M[:5]; # orient triangles outwards
        def out(X):
            v,n,c,w,f = X; g = np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); s = (g*n[f[:,0]]).sum(1) < 0; f = f.copy(); f[s] = f[s][:,::-1]; return v,n,c,w,f
        lods = [out(X),out(far(*X,o["H"]/20))]; keep[nm] = lods[0]; h = dict(name=nm,fl=o["fl"],curly=o["kind"],**M[5],lods=[])
        for v,n,c,w,f in lods:
            h["lods"].append([len(v),len(f)*3]); g = np.zeros((len(v),4),np.int8); g[:,0] = (w[:,0]*2).round(); g[:,1:] = np.clip(w[:,1:]*127,-127,127).round(); n8 = np.zeros((len(v),4),np.int8); n8[:,:3] = (n*127).round(); p16 = np.zeros((len(v),4),np.int16); p16[:,:3] = (v*20000).round()
            blob += p16.tobytes()+n8.tobytes()+(np.clip(np.c_[np.sqrt(np.clip(c[:,:3],0,1)),c[:,3]],0,1)*255).round().astype(np.uint8).tobytes()+g.tobytes()+f.astype(np.uint32).tobytes()
        head.append(h); print(nm,h["lods"],"length %.2f"%(X[0][:,2].max()-X[0][:,2].min()))
    j = json.dumps(head).encode(); j += b" "*((-len(j))%4); open(sys.argv[1],"wb").write(gzip.compress(struct.pack("<I",len(j))+j+blob,9)); import os; print(os.path.getsize(sys.argv[1]))
    if len(sys.argv) > 2:
        import bpy; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; x = 0
        for nm,(v,n,c,w,f) in keep.items():
            me = bpy.data.meshes.new(nm); me.from_pydata([(a,-z,y) for a,y,z in v.tolist()],[],f.tolist()); at = me.color_attributes.new("c","FLOAT_COLOR","POINT"); at.data.foreach_set("color",np.c_[c[:,:3],np.ones(len(c))].astype(np.float32).ravel()); me.polygons.foreach_set("use_smooth",[True]*len(me.polygons)); ob = bpy.data.objects.new(nm,me); sc.collection.objects.link(ob); ob.location.x = x; ob.rotation_euler[2] = .95; x += .75
            m = bpy.data.materials.new(nm); m.use_nodes = True; a = m.node_tree.nodes.new("ShaderNodeVertexColor"); a.layer_name = "c"; m.node_tree.links.new(a.outputs[0],m.node_tree.nodes["Principled BSDF"].inputs["Base Color"]); m.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = .8; me.materials.append(m)
        bpy.ops.mesh.primitive_plane_add(size=30); wd = bpy.data.worlds.new("w"); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes["Background"].inputs[0].default_value = (.7,.75,.8,1); L = bpy.data.objects.new("L",bpy.data.lights.new("L","SUN")); L.data.energy = 3; L.rotation_euler = (.7,.3,.3); sc.collection.objects.link(L); cm = bpy.data.objects.new("C",bpy.data.cameras.new("C")); sc.collection.objects.link(cm); sc.camera = cm; cm.location = (1.5,-3.4,.95); cm.data.lens = 38; from mathutils import Vector; cm.rotation_euler = (Vector((1.5,0,.27))-cm.location).to_track_quat("-Z","Y").to_euler(); sc.render.engine = "CYCLES"; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.render.resolution_x = 1700; sc.render.resolution_y = 560; sc.render.filepath = sys.argv[2]; bpy.ops.render.render(write_still=True)
