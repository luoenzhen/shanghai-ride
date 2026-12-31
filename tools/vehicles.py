"""Original, unbranded vehicles: lofted bodies, detail painted in metres on side / front / rear / roof views, separate turning wheels.
Usage: python3 vehicles.py out.glb outdir [render.png].  Forward is -Y in Blender (+Z in the game)."""
import sys, os, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh
bpy.ops.wm.read_factory_settings(use_empty=True)
from bike import *
from scipy.interpolate import PchipInterpolator
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT, DIR = sys.argv[1], sys.argv[2]
AW, AH, SS = 2048, 1024, 2
FONT = lambda s,b=True: ImageFont.truetype(f"/usr/share/fonts/opentype/noto/NotoSansCJK-{'Bold' if b else 'Regular'}.ttc", int(s))
pch = lambda pts: (lambda f: (lambda y: np.asarray(f(np.clip(y, pts[0][0], pts[-1][0])))))(PchipInterpolator([p[0] for p in pts],[p[1] for p in pts]))
ss = lambda a,b,x: np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
WHEEL = mat("wheelmat",(.5,.5,.5),.5)
def bodymat(name): m = bpy.data.materials.get("v_"+name) or mat("v_"+name,(.6,.6,.6),.4); return m
DARK = mat("vdark",(.018,.018,.02),.7)

# ---------- geometry ----------
class Body:
    """T: roof/bonnet centre line, S: shoulder height, B: underside, W: half width, R: half width of the roof."""
    def __init__(s, name, T, S, B, W, R, nose=.22, tail=.14, wheels=(), rad=.33, H=2.0):
        s.name=name; s.T,s.S,s.B,s.W,s.R = map(pch,(T,S,B,W,R)); s.y0,s.y1 = T[0][0],T[-1][0]; s.nose,s.tail = nose,tail; s.wheels,s.rad,s.H = wheels,rad,H; s.Wm = max(p[1] for p in W); s.L = max(-s.y0,s.y1)+.12; s.wm = s.Wm+.14
    def section(s, y, n):
        T,S,B,W,R = (float(f(y)) for f in (s.T,s.S,s.B,s.W,s.R)); S = min(S,T-.004); h = T-S; g = float(ss(.10,.40,h)); L = lambda a,b: a+(b-a)*g; d = S-B
        P = [(0,B),(.45*W,B),(.80*W,B+.005),(.935*W,B+.045*min(1,d/.3)),(.968*W,B+.18*d),(.972*W,B+.42*d),(.996*W,B+.70*d),(1.0*W,B+.84*d),(.985*W,S-.02*min(1,d/.3)),(L(.93*W,.965*W),L(S+.45*h,S+.03)),(L(.82*W,R+(.955*W-R)*.52),L(S+.78*h,S+.46*h)),(L(.62*W,R+.035),L(S+.93*h,T-.15*h)),(L(.45*W,R-.05),L(S+.975*h,T-.035)),(L(.25*W,R*.5),L(T-.002,T-.008)),(0,T)]
        P = np.array(P); q = np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1)**.5+1e-6)]; f = PchipInterpolator(q,P); wt = np.interp(np.linspace(0,1,n),np.linspace(0,1,len(q)),q); return f(wt)
    def mesh(s, ns, nr, arches=True):
        ys = s.y0+(s.y1-s.y0)*(lambda t: .55*t+.45*(1-np.cos(np.pi*t))/2)(np.linspace(0,1,ns)); vs=[]; half = nr
        for y in ys:
            c = s.section(y,half); x,z = c[:,0],c[:,1]; f = lambda d,k: k*np.clip(1-d/.95,0,1)**2
            yy = y+f(y-s.y0,s.nose)*(np.abs(x)/s.Wm)**2.4-f(s.y1-y,s.tail)*(np.abs(x)/s.Wm)**2.6
            for i in range(half): vs.append((x[i],yy[i],z[i]))
            for i in range(half-2,0,-1): vs.append((-x[i],yy[i],z[i]))
        n = 2*half-2; fs=[]
        for i in range(ns-1):
            for k in range(n): l=(k+1)%n; fs.append((i*n+k,i*n+l,(i+1)*n+l,(i+1)*n+k))
        fs.append(tuple(range(n))[::-1]); fs.append(tuple((ns-1)*n+k for k in range(n)))
        o = new(s.name+"_b",vs,fs,bodymat(s.name)); o.data.materials.append(DARK)
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
        if arches:
            for wy in s.wheels:
                for sd in (1,-1):
                    bpy.ops.mesh.primitive_cylinder_add(vertices=36, radius=s.rad+.055, depth=.62, location=(sd*(s.Wm+.02),wy,s.rad+.015), rotation=(0,math.pi/2,0)); c = bpy.context.object; c.data.materials.append(DARK)
                    md = o.modifiers.new("b","BOOLEAN"); md.object=c; md.operation="DIFFERENCE"; md.solver="EXACT"; md.material_mode="TRANSFER"; bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier="b"); bpy.data.objects.remove(c)
        for p in o.data.polygons: p.use_smooth = p.material_index == 0
        return o
def project(o, L, wm, H):
    """Texture coordinates by looking straight at each face: right side, left side, front, rear or roof."""
    me = o.data; uv = me.uv_layers.get("UVMap") or me.uv_layers.new(name="UVMap"); co = np.empty(len(me.vertices)*3); me.vertices.foreach_get("co",co); co = co.reshape(-1,3)
    for p in me.polygons:
        nx,ny,nz = p.normal; m = me.materials[p.material_index]
        if not m or not m.name.startswith("v_"): continue
        v = "t" if nz > (.78 if abs(nx) > abs(ny)*.95 else .50) else "s" if abs(nx) > abs(ny)*.95 else "e"
        for li in p.loop_indices:
            x,y,z = co[me.loops[li].vertex_index]
            if v == "t": u,w = 1024+(y+L)/(2*L)*1024, 640+(x+wm)/(2*wm)*384
            elif v == "s": u = (y+L)/(2*L)*2048 if nx > 0 else (L-y)/(2*L)*2048; w = (0 if nx > 0 else 320)+(1-z/H)*320
            else: u = ((x+wm)/(2*wm) if ny < 0 else 1+(wm-x)/(2*wm))*512; w = 640+(1-z/H)*384
            uv.data[li].uv = (u/AW, 1-w/AH)
def wheel(name, R, kind, w=.20):
    """One wheel standing at the origin, outer face to +X."""
    P = [lathe([(-w/2,R*.66),(-w/2-.004,R*.80),(-w/2+.012,R*.955),(-w*.32,R),(w*.32,R),(w/2-.012,R*.955),(w/2+.004,R*.80),(w/2,R*.66)],(0,0,0),(1,0,0),RUB,44)]
    if kind == "steel":
        P.append(lathe([(w*.30,0),(w*.42,R*.10),(w*.40,R*.18),(w*.10,R*.28),(w*.02,R*.46),(w*.30,R*.60),(w*.46,R*.66),(w*.40,R*.68),(-w*.4,R*.66)],(0,0,0),(1,0,0),RIM,36))
        for k in range(8): a = 2*math.pi*k/8; P.append(lathe([(w*.38,0),(w*.46,.012),(w*.38,.014)],(0,math.cos(a)*R*.23,math.sin(a)*R*.23),(1,0,0),RIM,8))
    else:
        P.append(lathe([(w*.44,R*.60),(w*.50,R*.655),(w*.46,R*.675),(-w*.45,R*.66),(-w*.45,R*.62),(w*.30,R*.60)],(0,0,0),(1,0,0),RIM,44)); P.append(lathe([(w*.02,0),(w*.02,R*.60)],(0,0,0),(1,0,0),DARK,24)); P.append(lathe([(-.03,R*.46),(.012,R*.46),(.012,R*.12)],(0,0,0),(1,0,0),RIM,28))
        P.append(lathe([(w*.34,0),(w*.36,R*.10),(w*.28,R*.15),(w*.1,R*.16)],(0,0,0),(1,0,0),RIM,20)); n = {"five":5,"twin":5,"aero":9}[kind]
        for k in range(n):
            for d in ((-.13,.13) if kind == "twin" else (0,)):
                a = 2*math.pi*k/n+d; c,sn = math.cos(a),math.sin(a); wd = {"five":.17,"twin":.075,"aero":.20}[kind]*R; b0,b1 = R*.12,R*.63; q=[]
                for r,hw,x0 in ((b0,wd*.62,w*.33),((b0+b1)/2,wd*.55,w*.36),(b1,wd*.80,w*.45)):
                    for sg,xx in ((-1,x0-.028),(-.72,x0),(.72,x0),(1,x0-.028)): q.append((xx,c*r-sn*hw*sg,sn*r+c*hw*sg))
                f=[(i*4+j,i*4+j+1,(i+1)*4+j+1,(i+1)*4+j) for i in range(2) for j in range(3)]; o = new("sp",q,f,RIM); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); 
                if sum(fc.normal.x for fc in bm.faces) < 0: [fc.normal_flip() for fc in bm.faces]
                bm.to_mesh(o.data); bm.free(); P.append(o)
    return join(P,name)
RUB = mat("rubber",(.014,.014,.015),.88); RIM = mat("rim",(.42,.43,.45),.3,.9)

# ---------- paint ----------
class Paint:
    """Draws in metres. Sheets: colour, then masks: painted, glass, lamp / tail, blinker, chrome."""
    def __init__(s, L, wm, H):
        s.L,s.wm,s.H = L,wm,H; s.c = Image.new("RGB",(AW*SS,AH*SS),(255,255,255)); s.m = {k: Image.new("L",(AW*SS,AH*SS),255 if k == "paint" else 0) for k in ("paint","glass","lamp","tail","blink","chrome")}; s.dc = ImageDraw.Draw(s.c); s.dm = {k: ImageDraw.Draw(v) for k,v in s.m.items()}; s.views = "rl"
    def px(s, v, a, b):
        if v == "r": x,y = (a+s.L)/(2*s.L)*2048, (1-b/s.H)*320
        elif v == "l": x,y = (s.L-a)/(2*s.L)*2048, 320+(1-b/s.H)*320
        elif v == "f": x,y = (a+s.wm)/(2*s.wm)*512, 640+(1-b/s.H)*384
        elif v == "b": x,y = 512+(a+s.wm)/(2*s.wm)*512, 640+(1-b/s.H)*384
        else: x,y = 1024+(a+s.L)/(2*s.L)*1024, 640+(b+s.wm)/(2*s.wm)*384
        return x*SS,y*SS
    def scale(s, v): return (2048/(2*s.L) if v in "rl" else 512/(2*s.wm) if v in "fb" else 1024/(2*s.L))*SS
    def each(s, v): return "rl" if v == "s" else v
    def poly(s, v, pts, col, kind=None, sym=False):
        """kind None keeps the car's colour (col then shades it); 'solid' covers it; glass / lamp / tail / blink / chrome also glow or shine"""
        for q in s.each(v):
            for sg in ((1,-1) if sym else (1,)):
                P = [s.px(q,(a*sg if v in "fb" else a),(b*sg if v == "t" else b)) for a,b in pts]; s.dc.polygon(P,fill=col)
                s.dm["paint"].polygon(P,fill=255 if kind is None else 0)
                for k in ("glass","lamp","tail","blink","chrome"): s.dm[k].polygon(P,fill=255 if k == kind else 0)
    def line(s, v, pts, col, w, kind=None, sym=False):
        for q in s.each(v):
            for sg in ((1,-1) if sym else (1,)):
                P = [s.px(q,(a*sg if v in "fb" else a),(b*sg if v == "t" else b)) for a,b in pts]; W = max(1,round(w*s.scale(q))); s.dc.line(P,fill=col,width=W,joint="curve")
                if kind:
                    s.dm["paint"].line(P,fill=0,width=W,joint="curve")
                    for k in ("glass","lamp","tail","blink","chrome"): s.dm[k].line(P,fill=255 if k == kind else 0,width=W,joint="curve")
    def text(s, v, a, b, t, h, col, kind="solid", bold=True):
        for q in s.each(v):
            f = FONT(h*320/s.H*SS if q in "rl" else h*384/s.H*SS if q in "fb" else 40,bold); x,y = s.px(q,a,b); sx = (2048/(2*s.L))/(320/s.H) if q in "rl" else (512/(2*s.wm))/(384/s.H) if q in "fb" else 1
            bb = f.getbbox(t); im = Image.new("L",(bb[2]-bb[0]+8,bb[3]-bb[1]+8),0); ImageDraw.Draw(im).text((4-bb[0],4-bb[1]),t,font=f,fill=255); im = im.resize((max(1,round(im.width*sx)),im.height),Image.LANCZOS); p = (round(x-im.width/2),round(y-im.height/2)); s.c.paste(Image.new("RGB",im.size,col),p,im); s.m["paint"].paste(0,p,im); s.m["glass"].paste(0,p,im)
    def shade(s, v, fn):
        """multiply the paint by fn(a, b) (both arrays in metres)"""
        for q in s.each(v):
            x0,y0,w,h = {"r":(0,0,2048,320),"l":(0,320,2048,320),"f":(0,640,512,384),"b":(512,640,512,384),"t":(1024,640,1024,384)}[q]; X,Y = np.meshgrid((np.arange(w*SS)+.5)/(w*SS),(np.arange(h*SS)+.5)/(h*SS))
            a = X*2*s.L-s.L if q in "rt" else s.L-X*2*s.L if q == "l" else X*2*s.wm-s.wm; b = Y*2*s.wm-s.wm if q == "t" else (1-Y)*s.H; k = np.clip(fn(a,b),0,1); box = (x0*SS,y0*SS,(x0+w)*SS,(y0+h)*SS); A = np.asarray(s.c.crop(box)).astype(float)*k[...,None]; s.c.paste(Image.fromarray(A.astype(np.uint8)),box)
    def save(s, name):
        c = s.c.resize((AW,AH),Image.LANCZOS); c.save(f"{DIR}/veh_{name}_c.webp",quality=86,method=6); f = lambda k: s.m[k].resize((AW//2,AH//2),Image.LANCZOS)
        m = Image.new("RGB",(AW//2,AH)); m.paste(Image.merge("RGB",(f("paint"),f("glass"),f("lamp"))),(0,0)); m.paste(Image.merge("RGB",(f("tail"),f("blink"),f("chrome"))),(0,AH//2)); m.save(f"{DIR}/veh_{name}_m.webp",quality=90,method=6)
K = (14,14,16); GL = (20,24,28); SEAM = (62,62,66); W_ = (236,238,240); RED = (150,10,12); AMB = (214,110,10); CH = (170,172,176)
def plate(p, v, a, b, nev, big=False):
    g = (28,120,70) if nev else (16,48,140); w,h = (.24,.075); p.poly(v,[(a-w,b-h),(a+w,b-h),(a+w,b+h),(a-w,b+h)],(200,204,206),"solid")
    if nev: p.poly(v,[(a-w+.008,b-h+.008),(a+w-.008,b-h+.008),(a+w-.008,b+h-.008),(a-w+.008,b+h-.008)],(150,205,170),"solid"); p.text(v,a,b,"沪A·D00000",.088,(16,20,18))
    else: p.poly(v,[(a-w+.008,b-h+.008),(a+w-.008,b-h+.008),(a+w-.008,b+h-.008),(a-w+.008,b+h-.008)],g,"solid"); p.text(v,a,b,"沪A·00000",.094,(236,238,240))
def people(p, y, z, s=1.0, driver=True):
    """dim shapes of seats and whoever is inside, just visible through the side glass"""
    c = (34,37,40); p.poly("s",[(y+.10*s,z-.02),(y+.12*s,z+.17*s),(y+.16*s,z+.20*s),(y+.24*s,z+.19*s),(y+.26*s,z-.02)],c,"glass")
    if driver:
        r=.085*s; p.poly("s",[(y-.02+math.cos(t)*r,z+.20*s+math.sin(t)*r*1.2) for t in np.linspace(0,6.28,16)],(58,48,43),"glass"); p.poly("s",[(y-.16*s,z-.02),(y-.12*s,z+.07*s),(y-.02,z+.11*s),(y+.12*s,z+.06*s),(y+.16*s,z-.02)],(44,47,54),"glass")
def carpaint(b, o, name=None, livery=None):
    """Everything on an ordinary car, placed from the body's own curves. o: options."""
    p = Paint(b.L,b.wm,b.H); y0,y1 = b.y0,b.y1; S,T = (lambda y: float(b.S(y))),(lambda y: float(b.T(y))); wf,wr = b.wheels; R = b.rad+.055; zc = b.rad+.015
    low = o.get("clad",.0); crease = o.get("crease",.80)
    p.shade("s",lambda a,z: 1-.30*ss(.42,.16,z)-.10*np.exp(-((z-(b.B(a)+(b.S(a)-b.B(a))*.70))/.03)**2)*(np.abs(a)<2.0)); p.shade("fb",lambda a,z: 1-.30*ss(.45,.18,z))
    arc = lambda wy,r,t0=0,t1=math.pi: [(wy-math.cos(t)*r,zc+math.sin(t)*r) for t in np.linspace(t0,t1,26)]
    if low:
        sill = [(wf+R,.0),(wf+R,low),(wr-R,low),(wr-R,.0)]; p.poly("s",sill,(34,35,37),"solid")
        for wy in (wf,wr): p.poly("s",arc(wy,R+.065)+arc(wy,R-.02)[::-1],(34,35,37),"solid")
        p.poly("s",[(y0-.1,0),(y0-.1,low+.03),(wf-R-.05,low),(wf-R,0)],(34,35,37),"solid"); p.poly("s",[(y1+.1,0),(y1+.1,low+.08),(wr+R+.05,low),(wr+R,0)],(34,35,37),"solid")
    else:
        for wy in (wf,wr): p.line("s",arc(wy,R+.018),(150,150,152),.012)
        p.poly("s",[(wf+R,.0),(wf+R,.235),(wr-R,.235),(wr-R,.0)],(40,41,43),"solid")
    # side glass between the pillars
    a0,a1,c1,c0 = o["glass"]; bl = lambda y: S(y)+.045; tl = lambda y,m=.052: T(y)-m-.02
    N = 40; top = [(y,tl(y)) for y in np.linspace(a1,c1,N)]; bot = [(y,bl(y)) for y in np.linspace(c0,a0,N)]; G = top+bot; grow = lambda P,d: [(y+(d if y > (a0+c0)/2 else -d)*.8, z+(d if i < N else -d)) for i,(y,z) in enumerate(P)]
    trim = o.get("trim","k"); p.poly("s",grow(G,.030),K,"solid"); 
    if trim == "c": p.line("s",grow(G,.026)[N:],CH,.014,"chrome"); p.line("s",grow(G,.026)[:N],CH,.010,"chrome")
    p.poly("s",G,GL,"glass"); bp = o["b"]
    for i,y in enumerate(o["seats"]): people(p,y,S(y)+.045,o.get("ps",1.0),i == 0 or o.get("full"))
    for y,w,sl in bp: p.poly("s",[(y-w,bl(y)-.03),(y+w,bl(y)-.03),(y+w+sl,tl(y+sl)+.03),(y-w+sl,tl(y+sl)+.03)],K,"solid")
    if o.get("priv"): pass
    p.line("s",[(y,bl(y)-.012) for y in np.linspace(a0-.02,c0+.02,30)],(26,26,28),.012,"solid")
    # doors, handles, flap
    d0,d1,d2 = o["doors"]; zl = .30 if not low else low+.01
    def door(ya,yb,front,arch=None):
        P = [(ya,S(ya)+.02)]+([(ya+.02,(S(ya)+zl)/2+.05),(ya+.05,zl)] if front else [(ya,zl)]); P += [(yb if arch is None else wr-R-.03,zl)]
        if arch is not None: P += [(wr-math.cos(t)*(R+.05),zc+math.sin(t)*(R+.05)) for t in np.linspace(.35,1.15,8)]
        P += [(yb,S(yb)+.02)]; p.line("s",P,SEAM,.0085)
    if o.get("slide"): p.line("s",[(d1+.1,S(d1)-.16),(y1-.35,S(y1-.35)-.16)],(50,50,53),.022)
    door(d0,d1,True); 
    if d2: door(d1,d2,False,1 if not o.get("slide") else None)
    for y in ([d1-.20]+([d2-.26] if d2 and not o.get("slide") else [d1+.22] if d2 else [])):
        z = S(y)-.105
        if o.get("flush"): p.poly("s",[(y-.105,z-.013),(y+.105,z-.013),(y+.105,z+.013),(y-.105,z+.013)],(205,205,206)); p.line("s",[(y-.105,z-.013),(y+.105,z-.013),(y+.105,z+.013),(y-.105,z+.013),(y-.105,z-.013)],SEAM,.006)
        else: p.poly("s",[(y-.115,z-.034),(y+.09,z-.034),(y+.09,z+.006),(y-.115,z+.006)],(110,110,112)); p.poly("s",[(y-.115,z-.012),(y+.115,z-.012),(y+.115,z+.018),(y-.115,z+.018)],CH if trim == "c" else (240,240,240),"chrome" if trim == "c" else None)
    q = o.get("flap",(wr+.12,S(wr)-.14)); p.line("s",[(q[0]+math.cos(t)*.075,q[1]+math.sin(t)*.07) for t in np.linspace(0,6.4,24)],SEAM,.007)
    # bonnet and boot shut lines
    cw,hd,rt,rb = o["cowl"],o["head"],o["rtop"],o["rbot"]   # windscreen base / top, rear glass top / base
    w = lambda y: float(b.W(y)); r = lambda y: float(b.R(y)); hl = o.get("bonnet",y0+.20)
    p.line("t",[(hl,.0),(hl+.03,.45*w(hl)),(hl+.16,.80*w(hl+.2)),(cw-.10,.88*w(cw)),(cw-.03,.86*w(cw))],SEAM,.012,None,True); p.line("t",[(hl+.35,.50*w(hl)),(cw-.15,.60*w(cw))],(222,222,224),.03,None,True)
    p.poly("t",[(cw-.05,-.84*w(cw)),(cw-.05,.84*w(cw)),(cw+.03,.80*w(cw)),(cw+.03,-.80*w(cw))],K,"solid")
    ws = [(cw-.01,.80*w(cw)),(hd,r(hd)-.045),(hd+.02,0),(hd,-(r(hd)-.045)),(cw-.01,-.80*w(cw)),(cw-.05,0)]; p.poly("t",ws,K,"solid"); ins = lambda P,d: [(a+(d if a < (cw+hd)/2 else -d),v*(1-.045)) for a,v in P]; p.poly("t",ins(ws,.022),(24,28,32),"glass")
    for sg in (-.42,.18): p.line("t",[(cw-.0,sg*w(cw)),(cw+.07,(sg+.52)*w(cw))],(8,8,9),.016,"solid")
    if o.get("roof") == "glass": p.poly("t",[(hd+.10,-r(hd)+.07),(hd+.10,r(hd)-.07),(rt-.10,r(rt)-.07),(rt-.10,-r(rt)+.07)],(12,13,15),"glass")
    elif o.get("roof") == "sun": p.poly("t",[(hd+.16,-.36),(hd+.16,.36),(hd+.66,.36),(hd+.66,-.36)],(12,13,15),"glass")
    if o.get("rails"): p.line("t",[(hd+.2,r(hd)-.015),(rt,r(rt)-.015)],CH,.035,"chrome",True)
    rg = [(rt,r(rt)-.05),(rb,.76*w(rb)),(rb+.02,0),(rb,-.76*w(rb)),(rt,-(r(rt)-.05)),(rt-.01,0)]; p.poly("t",rg,K,"solid"); p.poly("t",[(a+(.025 if a < (rt+rb)/2 else -.03),v*.95) for a,v in rg],(22,25,29),"glass")
    zr = o.get("rearwin")  # upright tailgates show their glass from behind
    if zr: ww = o.get("rww",.72)*b.Wm; p.poly("b",[(-ww-.03,zr[0]-.03),(ww+.03,zr[0]-.03),(ww*.93,zr[1]+.03),(-ww*.93,zr[1]+.03)],K,"solid"); p.poly("b",[(-ww,zr[0]),(ww,zr[0]),(ww*.91,zr[1]),(-ww*.91,zr[1])],(22,25,29),"glass"); p.line("b",[(-.02,zr[0]-.0),(.30,zr[0]+.06)],(8,8,9),.014,"solid")
    if not zr or o.get("bootline"): p.line("t",[(rb+.07,0),(rb+.07,.74*w(rb)),(y1-.05,.74*w(y1-.1))],SEAM,.011,None,True)
    (livery and livery(p,b)); o["face"](p,b); o["rear"](p,b); p.save(name or b.name); return p
def lampbox(p, v, P, L=(236,240,246), inner=(40,43,47)):
    p.poly(v,P,(18,19,21),"solid",v in "fb"); c = np.mean(P,axis=0); q = [tuple(c+(np.array(a)-c)*.86) for a in P]; p.poly(v,q,inner,"solid",v in "fb")
def disc(p, v, a, z, r, col, kind, sym=True): p.poly(v,[(a+math.cos(t)*r,z+math.sin(t)*r) for t in np.linspace(0,6.283,22)],col,kind,sym)
def grille(p, P, n, vert=False, ch=False):
    p.poly("f",P,(10,10,11),"solid"); a0,a1 = min(a for a,_ in P),max(a for a,_ in P); z0,z1 = min(z for _,z in P),max(z for _,z in P)
    for i in range(1,n):
        t = i/n
        if vert: x = a0+(a1-a0)*t; k = 1-abs(2*t-1)**4*.25; p.line("f",[(x,z0+.012),(x,z0+(z1-z0)*k-.008)],CH if ch else (62,63,66),.009,"chrome" if ch else "solid")
        else: z = z0+(z1-z0)*t; q = .5*(a1-a0)*(.90+.06*t); p.line("f",[(-q,z),(q,z)],CH if ch else (58,59,62),.010,"chrome" if ch else "solid")
    if ch: p.line("f",P+[P[0]],CH,.016,"chrome")
def common_low(p, z0, z1, w):
    p.poly("f",[(-w,z0),(w,z0),(w*.92,z1),(-w*.92,z1)],(17,17,19),"solid")
    for t in (.33,.66): p.line("f",[(-w*.9,z0+(z1-z0)*t),(w*.9,z0+(z1-z0)*t)],(46,46,49),.008,"solid")
def stop_strip(p, z, w): p.line("b",[(-w,z),(w,z)],(120,8,10),.018,"tail")

# ---------- models ----------
S_ALL = []
def finish(b, wk, sm=None, extra=(), ns=74, nr=24, lo=(34,12)):
    """near version with open arches, far version with plain wheels"""
    o = b.mesh(ns,nr); ex = list(extra(False)) if callable(extra) else []; 
    for m in (o,*ex): project(m,b.L,b.wm,b.H)
    a = join([o]+ex, b.name); md = a.modifiers.new("w","WEIGHTED_NORMAL"); md.keep_sharp = True; bpy.context.view_layer.objects.active = a; bpy.ops.object.modifier_apply(modifier="w"); S_ALL.append(a)
    q = b.mesh(*lo,arches=False); ex = list(extra(True)) if callable(extra) else []
    for m in (q,*ex): project(m,b.L,b.wm,b.H)
    wh = []
    for wy in b.wheels:
        for sd in (1,-1): x = sd*(b.Wm-.09); wh += [lathe([(0,0),(sd*.105,b.rad*.62),(sd*.105,b.rad),(-sd*.1,b.rad)],(x,wy,b.rad),(1,0,0),RUB,14), lathe([(sd*.115,0),(sd*.11,b.rad*.60)],(x,wy,b.rad),(1,0,0),RIM,12)]
    S_ALL.append(join([q]+ex+wh, b.name+"_lo")); print(b.name, [sum(len(p.vertices)-2 for p in m.data.polygons) for m in S_ALL[-2:]], flush=True)
def mirror(b, y, z, s=1.0, out=.09):
    """door mirror: shell in body colour on a dark foot"""
    def f(lo):
        r=[]
        for sd in (1,-1):
            x = float(b.W(y)); r.append(rbox((sd*(x*.97+out+.02),y,z+.05),(.20*s,.10*s,.135*s),bodymat(b.name),.035*s,seg=2 if lo else 4)); r.append(rbox((sd*(x*.95+.03),y+.02,z-.01),(.13,.05,.035),DARK,.01,seg=1))
        return r
    return f
def plus(*fs): return lambda lo: [m for f in fs for m in f(lo)]

# 1. fastback electric saloon
b = Body("ev",[(-2.40,.60),(-2.36,.70),(-2.15,.775),(-1.70,.875),(-1.12,.985),(-.95,1.03),(-.30,1.335),(.15,1.435),(.55,1.445),(1.10,1.375),(1.75,1.175),(2.10,1.065),(2.28,1.03),(2.37,.90),(2.40,.72)],
 [(-2.40,.58),(-2.36,.655),(-2.0,.76),(-1.2,.90),(-.8,.94),(.6,.97),(1.7,1.01),(2.2,.99),(2.36,.88),(2.40,.70)],[(-2.40,.36),(-2.36,.24),(-2.2,.17),(2.1,.19),(2.33,.34),(2.40,.55)],
 [(-2.40,.74),(-2.30,.83),(-2.0,.90),(-1.3,.945),(0,.955),(1.4,.955),(2.0,.92),(2.3,.86),(2.40,.78)],[(-2.40,.5),(-.95,.70),(-.2,.60),(.6,.585),(1.4,.565),(2.0,.62),(2.40,.6)],.30,.20,(-1.45,1.47),.345,1.75)
def face_ev(p,b):
    P=[(.44,.585),(.80,.66),(.93,.70),(.93,.625),(.78,.575),(.50,.545)]; lampbox(p,"f",P,inner=(26,28,31)); p.line("f",[(.46,.580),(.80,.655),(.92,.692)],(236,242,250),.022,"lamp",True); disc(p,"f",.66,.595,.026,(225,230,236),"lamp"); disc(p,"f",.77,.612,.026,(225,230,236),"lamp"); p.line("f",[(.47,.548),(.62,.560)],AMB,.012,"blink",True)
    p.poly("s",[(-2.42,.61),(-2.05,.735),(-1.95,.745),(-2.12,.665),(-2.42,.56)],(22,23,26),"solid"); p.line("s",[(-2.40,.615),(-2.02,.738)],(236,242,250),.020,"lamp")
    common_low(p,.20,.335,.60); p.line("f",[(-.88,.455),(-.3,.43),(.3,.43),(.88,.455)],SEAM,.007); p.poly("f",[(.70,.25),(.86,.27),(.84,.42),(.76,.40)],(18,18,20),"solid",True); plate(p,"f",0,.475,True)
def rear_ev(p,b):
    p.poly("b",[(-.90,.845),(.90,.845),(.90,.905),(-.90,.905)],(50,5,8),"tail"); p.line("b",[(-.89,.875),(.89,.875)],(215,24,22),.018,"tail"); p.poly("s",[(2.18,.86),(2.44,.835),(2.44,.90),(2.20,.92)],(70,6,10),"tail"); p.line("b",[(.55,.80),(.80,.80)],AMB,.018,"blink",True); p.line("b",[(-.80,.975),(.80,.975)],SEAM,.008); plate(p,"b",0,.69,True); p.poly("b",[(-.82,.24),(.82,.24),(.72,.42),(-.72,.42)],(19,19,21),"solid"); p.line("b",[(-.86,.55),(.86,.55)],SEAM,.008)
carpaint(b,dict(glass=(-.86,-.20,1.02,1.48),b=[(.42,.045,.05),(-.52,.018,.02)],seats=(.02,.86),doors=(-.92,.44,1.42),cowl=-1.0,head=-.22,rtop=.98,rbot=1.86,roof="glass",flush=True,face=face_ev,rear=rear_ev,ps=.95)); finish(b,"aero",extra=mirror(b,-.62,.99,.95))

# 2. three-box saloon, also the city's taxis
b = Body("sedan",[(-2.35,.56),(-2.32,.70),(-2.15,.80),(-1.6,.90),(-1.10,.975),(-.92,1.02),(-.18,1.40),(.25,1.475),(.80,1.465),(1.10,1.40),(1.72,1.10),(1.82,1.075),(2.20,1.055),(2.31,1.01),(2.35,.78)],
 [(-2.35,.55),(-2.32,.67),(-2.0,.79),(-1.1,.90),(0,.945),(1.0,.965),(1.9,.98),(2.28,.95),(2.35,.76)],[(-2.35,.34),(-2.31,.23),(-2.1,.18),(2.05,.20),(2.30,.33),(2.35,.5)],
 [(-2.35,.72),(-2.27,.81),(-2.0,.875),(-1.2,.905),(0,.915),(1.4,.910),(2.0,.875),(2.27,.82),(2.35,.74)],[(-2.35,.5),(-.92,.68),(-.1,.595),(.7,.585),(1.3,.58),(1.8,.62),(2.35,.55)],.24,.14,(-1.38,1.36),.32,1.75)
def face_s(p,b):
    P=[(.40,.615),(.62,.685),(.88,.735),(.90,.665),(.78,.60),(.46,.565)]; lampbox(p,"f",P,inner=(150,154,160)); disc(p,"f",.58,.62,.042,(238,240,242),"lamp"); disc(p,"f",.71,.645,.040,(238,240,242),"lamp"); p.poly("f",[(.79,.655),(.88,.70),(.885,.665),(.80,.62)],AMB,"blink",True)
    p.poly("s",[(-2.37,.67),(-1.98,.775),(-1.93,.765),(-2.10,.665),(-2.37,.60)],(160,164,170),"solid"); p.poly("s",[(-2.10,.725),(-1.98,.758),(-2.02,.715),(-2.12,.68)],AMB,"blink")
    grille(p,[(-.36,.56),(.36,.56),(.41,.70),(-.41,.70)],5,ch=True); common_low(p,.22,.35,.58); p.poly("f",[(.66,.25),(.82,.27),(.80,.37),(.66,.35)],(20,20,22),"solid",True); disc(p,"f",.73,.31,.030,(200,202,206),"lamp"); plate(p,"f",0,.465,False)
def rear_s(p,b):
    P=[(.48,.80),(.88,.82),(.88,.95),(.52,.94)]; p.poly("b",P,(150,12,14),"tail",True); p.poly("b",[(.50,.83),(.70,.84),(.70,.885),(.51,.88)],(214,206,200),"chrome",True); p.poly("b",[(.71,.84),(.87,.845),(.87,.885),(.71,.885)],AMB,"blink",True); p.poly("s",[(2.08,.83),(2.40,.80),(2.40,.93),(2.14,.945)],(140,12,14),"tail"); p.line("b",[(-.48,.965),(.48,.965)],CH,.018,"chrome"); p.line("b",[(-.80,.72),(.80,.72)],SEAM,.009); plate(p,"b",0,.835,False); p.poly("b",[(-.72,.24),(.72,.24),(.66,.34),(-.66,.34)],(20,20,22),"solid"); p.line("b",[(-.82,.56),(.82,.56)],SEAM,.008)
SED = dict(glass=(-.80,-.08,1.02,1.52),b=[(.42,.055,.05)],seats=(.04,.84),doors=(-.85,.44,1.30),cowl=-.94,head=-.12,rtop=1.02,rbot=1.72,trim="c",face=face_s,rear=rear_s,ps=.95)
def taxi(p,b):
    p.poly("s",[(-1.0,.50),(1.02,.50),(1.02,.60),(-1.0,.60)],(236,238,238),"solid"); p.text("s",-.22,.76,"出租 TAXI",.13,(246,247,247)); p.text("s",.80,.76,"约车出行",.10,(246,247,247)); p.text("b",-.0,.66,"TAXI",.08,(246,247,247))
def police(p,b):
    B_=(18,44,120); p.poly("s",[(-2.4,.62),(-.9,.66),(2.4,.70),(2.4,.86),(-.3,.84),(-1.2,.80),(-2.4,.72)],B_,"solid"); p.text("s",-.18,.752,"警察",.19,(244,246,248)); p.text("s",.80,.765,"POLICE",.13,(244,246,248)); p.poly("t",[(-2.10,-.20),(-2.10,.20),(-1.86,.20),(-1.86,-.20)],B_,"solid")
    p.poly("s",[(-.9,.62),(2.4,.655),(2.4,.675),(-.9,.64)],(196,24,26),"solid"); p.poly("b",[(-.44,.60),(.44,.60),(.44,.71),(-.44,.71)],B_,"solid"); p.text("b",0,.655,"警察 POLICE",.085,(244,246,248))
carpaint(b,SED); carpaint(b,SED,"taxi",taxi); carpaint(b,SED,"police",police); finish(b,"twin",extra=mirror(b,-.56,.985,.9))

# 3. tall little electric box on small wheels
b = Body("mini",[(-1.45,.62),(-1.42,.80),(-1.30,.91),(-1.05,.985),(-.92,1.04),(-.42,1.53),(-.1,1.60),(.8,1.60),(1.18,1.56),(1.36,1.34),(1.43,1.0),(1.45,.8)],[(-1.45,.60),(-1.42,.76),(-1.1,.89),(0,.95),(1.1,.98),(1.40,.95),(1.45,.78)],[(-1.45,.38),(-1.41,.26),(-1.25,.20),(1.25,.20),(1.41,.27),(1.45,.45)],
 [(-1.45,.66),(-1.38,.72),(-1.1,.745),(1.1,.745),(1.38,.72),(1.45,.66)],[(-1.45,.5),(-.9,.62),(-.2,.60),(1.0,.595),(1.45,.56)],.13,.07,(-.97,.97),.265,1.80)
def face_m(p,b):
    disc(p,"f",.50,.72,.115,(24,25,28),"solid"); disc(p,"f",.50,.72,.098,(238,242,246),"lamp"); disc(p,"f",.50,.72,.066,(120,124,130),"solid"); p.poly("f",[(-.33,.665),(.33,.665),(.33,.775),(-.33,.775)],(18,19,21),"solid"); common_low(p,.25,.36,.42); plate(p,"f",0,.50,True); p.poly("f",[(.50,.42),(.62,.42),(.62,.46),(.50,.46)],AMB,"blink",True)
def rear_m(p,b):
    for z,c,k in ((.90,(150,10,12),"tail"),(.80,AMB,"blink"),(.70,(150,10,12),"tail")): p.poly("b",[(.55,z-.04),(.68,z-.04),(.68,z+.04),(.55,z+.04)],c,k,True)
    plate(p,"b",0,.72,True); p.line("b",[(-.52,.60),(-.52,1.5)],SEAM,.008); p.line("b",[(.52,.60),(.52,1.5)],SEAM,.008); p.line("b",[(-.52,.60),(.52,.60)],SEAM,.008)
carpaint(b,dict(glass=(-.78,-.36,1.10,1.22),b=[(.36,.05,.0)],seats=(.0,.62),doors=(-.72,.44,0),cowl=-.93,head=-.38,rtop=1.17,rbot=1.40,bonnet=-1.36,face=face_m,rear=rear_m,rearwin=(1.06,1.47),flap=(.80,.80),ps=1.0)); finish(b,"five",extra=mirror(b,-.60,1.0,.8),ns=60)

# 4. five-door SUV
b = Body("suv",[(-2.30,.66),(-2.27,.86),(-2.12,.955),(-1.6,1.03),(-1.12,1.085),(-.98,1.13),(-.35,1.56),(.05,1.655),(1.0,1.66),(1.65,1.62),(1.82,1.56),(2.12,1.20),(2.24,1.10),(2.30,.86)],[(-2.30,.64),(-2.27,.81),(-1.9,.93),(-1.0,1.01),(0,1.045),(1.5,1.085),(2.1,1.09),(2.25,1.02),(2.30,.82)],[(-2.30,.42),(-2.26,.31),(-2.05,.24),(2.0,.26),(2.24,.40),(2.30,.58)],
 [(-2.30,.76),(-2.22,.85),(-1.9,.915),(-1.2,.94),(1.4,.94),(2.0,.91),(2.24,.86),(2.30,.78)],[(-2.30,.5),(-.98,.72),(-.2,.65),(1.2,.64),(1.8,.62),(2.30,.6)],.24,.12,(-1.36,1.36),.365,2.0)
def face_v(p,b):
    P=[(.42,.80),(.66,.845),(.92,.875),(.92,.815),(.70,.775),(.44,.755)]; lampbox(p,"f",P,inner=(60,63,68)); p.line("f",[(.44,.797),(.68,.840),(.91,.868)],(238,242,250),.018,"lamp",True); disc(p,"f",.60,.795,.030,(232,236,240),"lamp"); disc(p,"f",.74,.812,.030,(232,236,240),"lamp")
    p.poly("s",[(-2.32,.86),(-1.95,.945),(-1.90,.93),(-2.08,.85),(-2.32,.80)],(48,50,54),"solid"); p.line("s",[(-2.32,.862),(-1.94,.94)],(238,242,250),.016,"lamp")
    grille(p,[(-.34,.56),(.34,.56),(.42,.70),(.38,.83),(-.38,.83),(-.42,.70)],8,True,True); common_low(p,.30,.42,.66); p.poly("f",[(.68,.44),(.86,.47),(.86,.62),(.72,.58)],(22,22,24),"solid",True); p.line("f",[(.74,.52),(.84,.54)],(230,232,236),.022,"lamp",True); plate(p,"f",0,.515,False)
def rear_v(p,b):
    P=[(.42,.93),(.92,.95),(.92,1.045),(.60,1.035),(.42,.975)]; p.poly("b",P,(140,10,13),"tail",True); p.line("b",[(-.44,.955),(.44,.955)],(120,8,10),.026,"tail"); p.poly("b",[(.62,.955),(.80,.96),(.80,.985),(.62,.98)],AMB,"blink",True); p.poly("s",[(1.98,.955),(2.34,.935),(2.34,1.03),(2.02,1.05)],(130,10,12),"tail"); plate(p,"b",0,.80,False); p.line("b",[(-.62,.66),(.62,.66)],SEAM,.009); p.line("b",[(.62,.66),(.70,.92)],SEAM,.009,None,True); p.poly("b",[(-.95,.30),(.95,.30),(.90,.52),(-.90,.52)],(32,33,35),"solid"); p.poly("b",[(.42,.36),(.66,.36),(.66,.42),(.42,.42)],CH,"chrome",True)
carpaint(b,dict(glass=(-.82,-.26,1.62,2.00),b=[(.42,.055,.03),(1.36,.045,.10)],seats=(.04,.84),doors=(-.86,.44,1.38),cowl=-1.0,head=-.30,rtop=1.66,rbot=2.08,clad=.36,rails=True,roof="sun",trim="c",face=face_v,rear=rear_v,rearwin=(1.14,1.50),flap=(1.62,.93))); finish(b,"twin",extra=mirror(b,-.58,1.09,1.0))

# 5. seven-seat people carrier with sliding doors
b = Body("mpv",[(-2.55,.64),(-2.51,.86),(-2.35,.975),(-1.85,1.07),(-1.45,1.15),(-1.28,1.22),(-.62,1.66),(-.25,1.755),(.6,1.775),(1.9,1.755),(2.22,1.70),(2.44,1.30),(2.52,1.10),(2.56,.86)],[(-2.55,.62),(-2.51,.81),(-2.1,.96),(-1.3,1.04),(0,1.07),(1.9,1.09),(2.4,1.09),(2.51,1.02),(2.56,.82)],[(-2.55,.32),(-2.50,.24),(-2.3,.19),(2.3,.20),(2.50,.34),(2.56,.52)],
 [(-2.55,.80),(-2.45,.88),(-2.1,.935),(-1.4,.955),(1.9,.955),(2.40,.92),(2.52,.89),(2.56,.82)],[(-2.55,.5),(-1.28,.74),(-.5,.70),(1.6,.70),(2.2,.69),(2.56,.64)],.26,.07,(-1.53,1.50),.35,2.0)
def face_p(p,b):
    P=[(.46,.78),(.72,.86),(.93,.90),(.93,.80),(.74,.75),(.48,.72)]; lampbox(p,"f",P,inner=(120,124,130)); disc(p,"f",.62,.785,.036,(236,240,243),"lamp"); disc(p,"f",.76,.81,.036,(236,240,243),"lamp"); p.line("f",[(.50,.735),(.90,.795)],AMB,.012,"blink",True); p.poly("s",[(-2.57,.85),(-2.15,.955),(-2.10,.945),(-2.30,.85),(-2.57,.76)],(110,114,120),"solid")
    grille(p,[(-.42,.42),(.42,.42),(.45,.60),(.42,.83),(-.42,.83),(-.45,.60)],14,True,True); p.poly("f",[(.60,.26),(.88,.28),(.86,.44),(.62,.42)],(20,20,22),"solid",True); disc(p,"f",.74,.35,.036,(216,218,222),"lamp"); plate(p,"f",0,.41,False)
def rear_p(p,b):
    p.poly("b",[(.74,.90),(.93,.90),(.92,1.24),(.80,1.24)],(140,10,13),"tail",True); p.poly("b",[(.77,1.02),(.91,1.02),(.91,1.09),(.785,1.09)],AMB,"blink",True); p.line("b",[(-.74,.96),(.74,.96)],CH,.026,"chrome"); p.poly("s",[(2.40,.92),(2.60,.92),(2.52,1.22),(2.44,1.22)],(130,10,12),"tail"); plate(p,"b",0,.80,False); p.line("b",[(-.74,.58),(.74,.58)],SEAM,.009); p.line("b",[(.74,.58),(.74,1.5)],SEAM,.009,None,True); p.poly("b",[(-.8,.26),(.8,.26),(.76,.36),(-.76,.36)],(24,24,26),"solid")
carpaint(b,dict(glass=(-1.12,-.54,2.08,2.34),b=[(.12,.05,.0),(1.22,.05,.0)],seats=(-.36,.62,1.62),doors=(-1.16,.14,1.24),slide=True,cowl=-1.30,head=-.56,rtop=2.12,rbot=2.42,bonnet=-2.36,trim="c",roof="sun",face=face_p,rear=rear_p,rearwin=(1.22,1.62),flap=(1.95,.88))); finish(b,"twin",extra=mirror(b,-.86,1.12,1.05))

# 6. small delivery van, flat nose; half are plain white, half carry a courier's stripe
b = Body("van",[(-2.30,.62),(-2.27,.86),(-2.18,1.00),(-2.02,1.10),(-1.88,1.18),(-1.42,1.74),(-1.15,1.88),(-.6,1.95),(1.9,1.95),(2.20,1.90),(2.29,1.55),(2.32,.9)],[(-2.30,.60),(-2.27,.82),(-2.1,.99),(-1.4,1.08),(1.9,1.10),(2.28,1.09),(2.32,.86)],[(-2.30,.44),(-2.26,.30),(-2.1,.22),(2.1,.24),(2.28,.34),(2.32,.5)],
 [(-2.30,.76),(-2.22,.83),(-1.9,.86),(-1.0,.865),(2.1,.865),(2.28,.85),(2.32,.82)],[(-2.30,.5),(-1.88,.70),(-1.2,.71),(1.9,.72),(2.32,.70)],.14,.04,(-1.38,1.35),.31,2.1)
def face_n(p,b):
    P=[(.46,.76),(.80,.80),(.84,.94),(.62,.92),(.46,.86)]; lampbox(p,"f",P,inner=(150,154,160)); disc(p,"f",.62,.84,.052,(238,241,243),"lamp"); p.poly("f",[(.74,.82),(.81,.83),(.82,.91),(.74,.90)],AMB,"blink",True); grille(p,[(-.40,.76),(.40,.76),(.40,.86),(-.40,.86)],4); p.poly("f",[(-.80,.36),(.80,.36),(.80,.60),(-.80,.60)],(40,41,43),"solid"); common_low(p,.40,.50,.5); plate(p,"f",0,.62,False)
def rear_n(p,b):
    p.poly("b",[(.72,.78),(.84,.78),(.84,1.10),(.72,1.10)],(140,10,13),"tail",True); p.poly("b",[(.725,.90),(.835,.90),(.835,.98),(.725,.98)],AMB,"blink",True); p.line("b",[(0,.42),(0,1.88)],SEAM,.011); p.line("b",[(-.70,.42),(.70,.42)],SEAM,.01); p.line("b",[(.70,.42),(.70,1.86)],SEAM,.01,None,True); plate(p,"b",-.36,.66,False); p.poly("b",[(.05,.80),(.09,.80),(.09,1.0),(.05,1.0)],(30,30,32),"solid"); p.poly("b",[(-.86,.30),(.86,.30),(.86,.40),(-.86,.40)],(36,37,39),"solid"); p.poly("b",[(.10,1.22),(.62,1.22),(.60,1.70),(.10,1.70)],GL,"glass",True)
o = dict(glass=(-1.72,-1.28,-.52,-.42),b=[],seats=(-1.0,),doors=(-1.52,-.46,.62),slide=True,cowl=-1.90,head=-1.38,rtop=2.2,rbot=2.24,bonnet=-2.18,face=face_n,rear=rear_n,flap=(1.75,.86),ps=1.05)
def ambu(p,b):
    p.poly("s",[(-2.3,.74),(2.32,.74),(2.32,.86),(-2.3,.86)],(196,26,30),"solid"); p.text("s",.72,1.50,"急救",.34,(188,24,28)); p.text("s",.72,1.14,"AMBULANCE",.15,(188,24,28)); p.text("s",1.78,1.46,"120",.30,(24,60,140)); p.text("b",-.38,1.42,"急救",.20,(188,24,28)); p.poly("b",[(-.86,1.12),(.86,1.12),(.86,1.18),(-.86,1.18)],(196,26,30),"solid")
def courier(p,b):
    p.poly("s",[(-.2,.62),(2.3,.62),(2.3,1.72),(.35,1.72)],(236,120,20),"solid"); p.text("s",1.28,1.28,"同城速递",.30,(250,250,248)); p.text("s",1.28,.92,"CITY EXPRESS",.15,(250,250,248)); p.text("b",-.38,1.42,"速递",.20,(222,104,12))
carpaint(b,o); carpaint(b,o,"ambulance",ambu); carpaint(b,o,"courier",courier); finish(b,"steel",extra=mirror(b,-1.40,1.14,1.05))

# 7. light box truck with the blue plate that is allowed downtown
def slab(p, q, x0, x1, z0, z1, col, kind="solid"): p.poly(q,[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],col,kind)
def truck(name, box, color):
    L0 = 2.95; b = Body(name,[(-2.95,.75),(-2.92,1.05),(-2.86,1.25),(-2.62,1.95),(-2.40,2.10),(-1.55,2.13),(-1.42,2.10),(-1.38,1.6)],[(-2.95,.72),(-2.92,1.0),(-2.85,1.15),(-2.0,1.18),(-1.42,1.18),(-1.38,1.12)],[(-2.95,.58),(-2.92,.46),(-2.8,.40),(-1.45,.40),(-1.38,.5)],[(-2.95,.84),(-2.88,.90),(-2.6,.92),(-1.38,.92)],[(-2.95,.6),(-2.6,.76),(-1.38,.78)],.10,.0,(-2.12,1.72),.37,3.05); b.L = 3.1; b.Wm = 1.02; b.wm = 1.16
    p = Paint(b.L,b.wm,b.H); p.shade("s",lambda a,z: 1-.25*ss(.62,.36,z)*(a<-1.3))
    p.poly("s",[(-2.76,1.22),(-2.58,1.92),(-2.40,2.0),(-1.78,2.0),(-1.78,1.22)],K,"solid"); p.poly("s",[(-2.72,1.25),(-2.55,1.90),(-2.40,1.965),(-1.82,1.965),(-1.82,1.25)],GL,"glass"); people(p,-2.05,1.24,1.15); p.line("s",[(-2.78,1.18),(-2.70,.62),(-1.72,.62),(-1.72,2.03)],SEAM,.011); p.poly("s",[(-1.98,1.05),(-1.80,1.05),(-1.80,1.10),(-1.98,1.10)],(40,40,42),"solid")
    p.poly("t",[(-2.86,-.80),(-2.62,-.76),(-2.55,0),(-2.62,.76),(-2.86,.80)],(24,28,32),"glass"); p.poly("f",[(-.82,1.22),(.82,1.22),(.72,1.98),(-.72,1.98)],K,"solid"); p.poly("f",[(-.79,1.25),(.79,1.25),(.695,1.95),(-.695,1.95)],(24,28,32),"glass"); p.line("f",[(-.5,1.25),(.0,1.33)],(8,8,9),.018,"solid"); p.line("f",[(.1,1.25),(.6,1.33)],(8,8,9),.018,"solid")
    grille(p,[(-.5,.92),(.5,.92),(.5,1.08),(-.5,1.08)],5); lampbox(p,"f",[(.52,.70),(.86,.70),(.88,.88),(.56,.88)],inner=(160,164,168)); disc(p,"f",.68,.79,.062,(238,240,242),"lamp"); p.poly("f",[(.77,.72),(.85,.72),(.86,.86),(.77,.86)],AMB,"blink",True); slab(p,"f",-.92,.92,.46,.64,(52,53,56)); plate(p,"f",0,.555,False)
    box(p); 
    slab(p,"b",-.98,.98,.52,.62,(50,51,54)); 
    for sg in (1,-1): x0,x1 = sorted((sg*.62,sg*.92)); slab(p,"b",x0,x1,.66,.76,(150,10,12),"tail"); x0,x1 = sorted((sg*.50,sg*.62)); slab(p,"b",x0,x1,.66,.76,AMB,"blink")
    plate(p,"b",0,.72,False); p.save(name); return b
def reflect(p, z, y0, y1):
    for i,y in enumerate(np.arange(y0,y1-.1,.30)): slab(p,"s",y,y+.15,z-.025,z+.025,(196,24,22)); slab(p,"s",y+.15,y+.30,z-.025,z+.025,(235,236,236))
def boxbody(p):
    slab(p,"s",-1.28,2.95,.88,2.98,(226,228,228)); 
    for y in np.arange(-1.2,2.9,.16): p.line("s",[(y,.92),(y,2.94)],(206,208,209),.018,"solid")
    slab(p,"s",-1.30,2.97,2.92,3.0,(150,152,155)); slab(p,"s",-1.30,2.97,.84,.93,(150,152,155)); slab(p,"s",-1.3,-1.22,.86,3.0,(150,152,155)); slab(p,"s",2.88,2.97,.86,3.0,(150,152,155)); reflect(p,.98,-1.1,2.8)
    slab(p,"s",.05,1.9,1.62,2.42,(22,86,150)); p.text("s",.98,2.14,"城市配送",.34,(240,242,244)); p.text("s",.98,1.79,"CITY FREIGHT",.17,(214,226,238))
    slab(p,"s",-1.3,2.95,.40,.62,(48,49,52)); slab(p,"b",-.98,.98,.88,2.98,(224,226,226)); p.line("b",[(0,.9),(0,2.95)],(90,92,95),.016,"solid")
    for x in (-.86,-.12,.12,.86): p.line("b",[(x,.95),(x,2.92)],(140,143,146),.022,"solid")
    for sg in (1,-1): 
        for i in range(5): x0,x1 = sorted((sg*(.95-.12*i),sg*(.95-.12*(i+1)))); slab(p,"b",x0,x1,.90,.95,(196,24,22) if i%2 else (235,236,236))
    p.poly("t",[(-1.3,-1.0),(2.97,-1.0),(2.97,1.0),(-1.3,1.0)],(214,216,216),"solid")
b = truck("truck",boxbody,None); BM = bodymat("truck")
finish(b,"steel",extra=plus(mirror(b,-2.72,1.45,1.3,.14),lambda lo: [rbox((0,.83,1.93),(2.0,4.25,2.12),BM,.03,seg=1 if lo else 2), rbox((0,.8,.72),(.82,4.2,.20),DARK,.01,seg=1), rbox((0,2.9,.57),(1.96,.09,.12),BM,.01,seg=1), rbox((0,-.1,.55),(1.86,1.1,.32),DARK,.03,seg=1), *[lathe([(sd*.0,.37),(sd*.22,.37),(sd*.22,.24),(sd*.12,.0)],(sd*.72,1.72,.37),(1,0,0),RUB,20) for sd in (1,-1)]]))

# 8. street-washing truck
def tank(p):
    p.poly("s",[(-1.3,.9),(2.7,.9),(2.7,2.1),(-1.3,2.1)],(232,234,232),"solid"); slab(p,"s",-1.3,2.75,1.24,1.46,(24,132,78)); slab(p,"s",-1.3,2.75,1.18,1.215,(24,132,78)); p.text("s",.72,1.74,"环 卫 作 业",.30,(22,110,66)); p.text("s",.72,1.35,"道路冲洗  注意避让",.15,(240,244,241)); reflect(p,1.02,-1.1,2.6); slab(p,"s",-1.3,2.95,.40,.80,(56,58,60)); slab(p,"b",-.98,.98,.80,2.2,(232,234,232)); 
    for i in range(10): p.poly("b",[(-.95+i*.19,.86),(-.86+i*.19,.86),(-.76+i*.19,1.05),(-.85+i*.19,1.05)],(220,120,10),"solid")
    slab(p,"b",-.55,.55,1.35,1.75,(16,17,19)); p.line("b",[(-.30,1.55),(.30,1.55)],(255,150,20),.05,"blink"); p.line("b",[(-.30,1.55),(-.14,1.66)],(255,150,20),.05,"blink"); p.line("b",[(-.30,1.55),(-.14,1.44)],(255,150,20),.05,"blink")
    p.poly("t",[(-1.3,-1.0),(2.75,-1.0),(2.75,1.0),(-1.3,1.0)],(222,224,222),"solid")
b = truck("washer",tank,None); BM2 = bodymat("washer")
def tankgeo(lo):
    n = 14 if lo else 30; q = []; 
    for y,k in ((-1.25,.86),(-1.17,.97),(-1.05,1.0),(2.45,1.0),(2.57,.97),(2.65,.86)):
        for i in range(n): a = 2*math.pi*i/n; ca,sa = math.cos(a),math.sin(a); q.append((math.copysign(abs(ca)**.72,ca)*.96*k,y,1.50+math.copysign(abs(sa)**.72,sa)*.58*k))
    f = [(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(5) for i in range(n)]+[tuple(range(n))[::-1],tuple(5*n+i for i in range(n))]; o = new("tk",q,f,BM2)
    return [o, rbox((0,.8,.76),(.9,4.1,.28),DARK,.01,seg=1), rbox((0,.7,2.10),(.5,2.6,.05),DARK,.01,seg=1), rbox((0,2.82,1.25),(1.8,.22,.95),BM2,.03,seg=1), rbox((0,-3.02,.42),(1.9,.10,.09),DARK,.03,seg=1), rbox((0,-1.9,2.19),(1.0,.22,.13),mat("beacon",(.8,.35,.02),.3),.04,seg=1), *[lathe([(sd*.0,.37),(sd*.22,.37),(sd*.22,.24),(sd*.12,.0)],(sd*.72,1.72,.37),(1,0,0),RUB,20) for sd in (1,-1)]]
finish(b,"steel",extra=plus(mirror(b,-2.72,1.45,1.3,.14),tankgeo))

# 8b. fire engine: crew cab, roller shutters, hose reel and a ladder on the roof
b = Body("fire",[(-3.85,.95),(-3.82,1.40),(-3.74,1.62),(-3.52,2.50),(-3.32,2.72),(-1.35,2.75),(-1.22,2.70),(-1.18,2.0)],[(-3.85,.92),(-3.82,1.32),(-3.73,1.50),(-2.6,1.52),(-1.22,1.52),(-1.18,1.45)],[(-3.85,.62),(-3.82,.50),(-3.7,.46),(-1.25,.46),(-1.18,.6)],[(-3.85,1.08),(-3.76,1.17),(-3.4,1.20),(-1.18,1.20)],[(-3.85,.8),(-3.5,1.02),(-1.18,1.05)],.10,.0,(-2.75,2.05),.48,3.5); b.L=4.0; b.wm=1.42; b.Wm=1.22
p = Paint(b.L,b.wm,b.H); p.shade("s",lambda a,z: 1-.25*ss(.75,.45,z)*(a<-1.1))
for y0_,y1_,sl in ((-3.62,-2.58,.16),(-2.44,-1.36,0)): p.poly("s",[(y0_,1.56),(y0_+sl,2.52),(y1_,2.52),(y1_,1.56)],K,"solid"); p.poly("s",[(y0_+.05,1.60),(y0_+sl+.03,2.48),(y1_-.04,2.48),(y1_-.04,1.60)],GL,"glass"); p.line("s",[(y0_-.04,1.52),(y0_-.02,.72),(y1_+.05,.72),(y1_+.05,2.62)],(80,20,20),.014); p.poly("s",[(y1_-.26,1.36),(y1_-.04,1.36),(y1_-.04,1.42),(y1_-.26,1.42)],(30,30,32),"solid")
people(p,-2.95,1.60,1.25); people(p,-2.0,1.60,1.25)
p.poly("t",[(-3.76,-1.02),(-3.52,-.98),(-3.44,0),(-3.52,.98),(-3.76,1.02)],(24,28,32),"glass"); p.poly("f",[(-1.06,1.60),(1.06,1.60),(.96,2.56),(-.96,2.56)],K,"solid"); p.poly("f",[(-1.02,1.64),(1.02,1.64),(.93,2.52),(-.93,2.52)],(24,28,32),"glass")
grille(p,[(-.62,1.10),(.62,1.10),(.62,1.40),(-.62,1.40)],7,ch=True); lampbox(p,"f",[(.68,.88),(1.10,.88),(1.12,1.08),(.70,1.08)],inner=(160,164,168)); disc(p,"f",.86,.98,.075,(238,240,242),"lamp"); p.poly("f",[(.99,.90),(1.09,.90),(1.10,1.06),(1.0,1.06)],AMB,"blink",True); slab(p,"f",-1.14,1.14,.55,.80,(236,238,238)); plate(p,"f",0,.68,False); p.text("f",0,1.49,"消防",.13,(248,248,246))
slab(p,"s",-3.9,3.85,1.10,1.30,(240,241,240)); slab(p,"s",-1.10,3.85,.50,2.72,(255,255,255),None); 
for x0 in (-1.02,.08,2.62): 
    x1 = x0+(1.04 if x0 < 2 else 1.14); slab(p,"s",x0,x1,.98,2.40,(150,153,156),"chrome"); [p.line("s",[(x0,z),(x1,z)],(96,99,102),.014,"solid") for z in np.arange(1.02,2.40,.075)]; slab(p,"s",x0+.35,x1-.35,1.0,1.05,(40,41,43)); p.line("s",[(x0,.98),(x0,2.40),(x1,2.40),(x1,.98),(x0,.98)],(70,20,20),.02)
slab(p,"s",1.20,2.54,1.62,2.34,(255,255,255),None); p.text("s",1.87,2.08,"消防",.40,(248,246,238)); p.text("s",1.87,1.76,"119  FIRE",.18,(248,226,150)); reflect(p,.90,-1.0,3.7); slab(p,"s",-1.1,3.8,.50,.72,(46,47,50)); p.text("s",-1.9,1.20,"火警 119",.15,(186,20,24))
slab(p,"b",-1.16,1.16,.95,2.70,(255,255,255),None); slab(p,"b",-.62,.62,1.05,2.30,(150,153,156),"chrome"); [p.line("b",[(-.62,z),(.62,z)],(96,99,102),.014,"solid") for z in np.arange(1.1,2.30,.075)]; p.text("b",0,2.48,"消防 119",.20,(248,246,238))
for sg in (1,-1):
    for z,c,k in ((1.42,(150,10,12),"tail"),(1.22,AMB,"blink"),(2.3,(150,10,12),"tail")): disc(p,"b",sg*.96,z,.08,c,k,False)
plate(p,"b",0,.88,False); p.poly("t",[(-1.1,-1.15),(3.85,-1.15),(3.85,1.15),(-1.1,1.15)],(196,198,200),"solid"); p.save("fire"); BF = bodymat("fire"); AL = mat("alu",(.5,.51,.53),.35,.9)
def firegeo(lo):
    r = [rbox((0,1.38,1.72),(2.42,4.95,1.96),BF,.05,seg=1 if lo else 3), rbox((0,1.3,.64),(2.2,4.6,.28),DARK,.02,seg=1), rbox((0,-3.86,.58),(2.3,.16,.26),BF,.05,seg=1 if lo else 3)]+[lathe([(0,.48),(sd*.28,.48),(sd*.28,.30),(sd*.14,0)],(sd*.92,2.05,.48),(1,0,0),RUB,20) for sd in (1,-1)]
    for x in (.32,-.32): r += [rbox((x,.9,2.92),(.06,5.6,.09),AL,.008,seg=1)]
    if not lo: r += [rbox((0,-1.7+i*.36,2.92),(.64,.04,.04),AL,.005,seg=1) for i in range(15)]+[lathe([(-.18,.20),(.18,.20)],(.86,2.6,2.92),(0,1,0),DARK,16), lathe([(-1.5,.07),(1.5,.07)],(-.92,1.4,2.80),(0,1,0),AL,12)]
    return r
finish(b,"steel",extra=plus(mirror(b,-3.55,1.85,1.5,.14),firegeo))

# 9. low-floor electric city bus
b = Body("bus",[(-5.86,.95),(-5.84,1.4),(-5.78,2.4),(-5.62,2.96),(-5.35,3.10),(5.35,3.10),(5.70,3.02),(5.82,2.5),(5.86,1.2)],[(-5.86,.92),(-5.84,1.2),(-5.7,1.28),(5.7,1.28),(5.84,1.2),(5.86,1.0)],[(-5.86,.62),(-5.82,.36),(-5.6,.28),(5.6,.28),(5.82,.4),(5.86,.7)],[(-5.86,1.12),(-5.72,1.22),(-5.4,1.255),(5.5,1.255),(5.76,1.22),(5.86,1.14)],[(-5.86,1.0),(-5.4,1.14),(5.5,1.14),(5.86,1.0)],.20,.08,(-3.35,2.75),.48,3.3)
def buspaint(name, dest, scheme):
    p = Paint(b.L,b.wm,b.H); p.shade("s",lambda a,z: 1-.30*ss(.6,.3,z)); 
    p.poly("s",[(-5.9,1.12),(5.55,1.12),(5.55,2.78),(-5.9,2.78)],(15,17,19),"solid"); E_ = [-5.2,-4.35]
    for q in p.views:
        door = q == "l"   # doors face the kerb, on the right-hand side
        D = [(-5.35,-4.15),(-.75,.65)] if door else []
        ys = np.linspace(-5.5,5.35,9)
        for a,c in zip(ys[:-1],ys[1:]):
            if any(a < d1-.1 and c > d0+.1 for d0,d1 in D): continue
            p.poly(q,[(a+.04,1.20),(c-.04,1.20),(c-.04,2.70),(a+.04,2.70)],(26,31,35),"glass"); 
            for y in np.arange(a+.35,c-.2,.72): p.poly(q,[(y-.17,1.2),(y+.17,1.2),(y+.14,1.52),(y-.14,1.52)],(38,60,92),"glass"); (int(y*10)%3 and (p.poly(q,[(y+math.cos(t)*.09,1.60+math.sin(t)*.11) for t in np.linspace(0,6.28,14)],(62,50,44),"glass"), p.poly(q,[(y-.19,1.2),(y+.19,1.2),(y+.12,1.50),(y-.12,1.50)],[(58,60,66),(80,40,40),(44,58,52)][int(y*7)%3],"glass")))
        for d0,d1 in D:
            slab(p,q,d0,d1,.40,2.74,(18,19,21)); m = (d0+d1)/2
            for a,c in ((d0+.05,m-.02),(m+.02,d1-.05)): slab(p,q,a,c,.48,2.66,(30,35,39),"glass"); p.line(q,[(a+.10,.95),(a+.10,1.9)],(214,170,30),.03,"solid")
        slab(p,q,-3.0,-1.2,2.82,3.02,(14,15,16)); p.text(q,-2.1,2.92,"上海公交",.15,(255,170,60),"solid")
    p.line("s",[(-5.9,.86),(5.9,.86)],(120,122,124),.02); scheme(p); 
    p.poly("f",[(-1.08,1.10),(1.08,1.10),(1.02,2.92),(-1.02,2.92)],(15,17,19),"solid"); p.poly("f",[(-1.02,1.16),(1.02,1.16),(.98,2.55),(-.98,2.55)],(24,29,33),"glass"); slab(p,"f",-.82,.82,2.60,2.86,(8,8,9)); p.text("f",0,2.73,dest,.20,(255,150,40),"lamp"); 
    q = p.px("f",-.8,2.84); r = p.px("f",.8,2.62); p.m["lamp"].paste(p.c.crop((int(q[0]),int(q[1]),int(r[0]),int(r[1]))).convert("L").point(lambda v: min(255,v*2)),(int(q[0]),int(q[1])))
    lampbox(p,"f",[(.66,.70),(1.10,.74),(1.12,.98),(.72,.92)],inner=(60,63,67)); disc(p,"f",.82,.82,.062,(236,240,243),"lamp"); disc(p,"f",.97,.85,.062,(236,240,243),"lamp"); p.line("f",[(.70,.72),(1.08,.76)],AMB,.022,"blink",True); slab(p,"f",-1.1,1.1,.32,.46,(40,42,44)); plate(p,"f",0,.56,True)
    people(p,-5.0,1.25,1.2)
    slab(p,"b",-.92,.92,1.75,2.70,(24,29,33),"glass"); slab(p,"b",-.70,.70,2.76,2.94,(8,8,9)); p.text("b",0,2.85,dest.split()[0],.13,(255,150,40)); slab(p,"b",-.95,.95,.62,1.55,(210,212,212),None)
    for i in range(9): p.line("b",[(-.85,.72+i*.085),(.85,.72+i*.085)],(120,122,124),.022)
    for sg in (1,-1):
        for z,c,k in ((1.46,(150,10,12),"tail"),(1.26,AMB,"blink"),(1.06,(150,10,12),"tail")): disc(p,"b",sg*1.04,z,.075,c,k,False)
    plate(p,"b",0,.52,True); p.poly("t",[(-4.6,-.95),(-1.2,-.95),(-1.2,.95),(-4.6,.95)],(196,198,198)); p.poly("t",[(-.4,-.95),(3.9,-.95),(3.9,.95),(-.4,.95)],(188,190,190));p.save(name)
buspaint("bus","20  人民广场",lambda p: p.poly("s",[(2.0,.32),(5.9,.32),(5.9,1.08),(3.6,1.08)],(205,225,218)))
def sch2(p):
    for k,c in enumerate(((28,120,74),(60,160,92),(140,204,120))): p.poly("s",[(5.9-1.1*k,.30),(5.9-1.1*k-1.4,.30),(5.9-1.1*k-3.0,1.08),(5.9-1.1*k-1.5,1.08)],c,"solid")
    p.text("s",-1.9,.74,"零排放 纯电动",.24,(28,120,74))
def sch3(p):   # an all-over advert, as many downtown buses wear
    p.poly("s",[(-3.9,.30),(5.9,.30),(5.9,1.10),(-3.4,1.10)],(196,40,44),"solid"); p.text("s",1.1,.72,"秋日上海  骑行有礼",.42,(252,238,210)); p.poly("s",[(-3.9,2.80),(5.4,2.80),(5.4,3.02),(-3.9,3.02)],(196,40,44),"solid"); p.poly("s",[(4.3,.36),(5.3,.36),(5.3,1.02),(4.3,1.02)],(244,190,60),"solid")
buspaint("bus_g","49  上海体育馆",sch2); buspaint("bus_r","71  外滩",sch3); BB = bodymat("bus")
def busx(lo): return [rbox((0,1.7,3.20),(1.9,4.4,.26),BB,.08,seg=1 if lo else 3), rbox((0,-2.9,3.17),(1.8,3.3,.20),BB,.07,seg=1 if lo else 3)]+[rbox((sd*1.36,-5.85,2.35),(.10,.13,.42),DARK,.03,seg=1 if lo else 3) for sd in (1,-1)]+[rbox((sd*1.26,-5.80,2.62),(.22,.05,.05),DARK,.01,seg=1) for sd in (1,-1)]
finish(b,"steel",extra=busx,ns=70,nr=20,lo=(24,12))

# 10. courier's electric three-wheeler
b = Body("trike",[(-1.42,.62),(-1.36,1.02),(-1.25,1.22),(-1.02,1.66),(-.86,1.72),(-.42,1.74),(-.36,1.5)],[(-1.42,.60),(-1.36,.96),(-1.1,1.06),(-.42,1.06),(-.36,1.0)],[(-1.42,.50),(-1.34,.38),(-1.2,.33),(-.44,.33),(-.36,.4)],[(-1.42,.30),(-1.30,.42),(-1.05,.50),(-.36,.52)],[(-1.42,.28),(-1.05,.44),(-.36,.46)],.16,.0,(.92,),.24,1.85); b.Wm=.56; b.wm=.68; b.L=1.62
p = Paint(b.L,b.wm,b.H); p.poly("s",[(-1.20,1.10),(-1.0,1.58),(-.88,1.64),(-.44,1.64),(-.44,1.10)],K,"solid"); p.poly("s",[(-1.16,1.13),(-.985,1.56),(-.88,1.61),(-.47,1.61),(-.47,1.13)],GL,"glass"); people(p,-.72,1.12,1.0); p.poly("t",[(-1.34,-.42),(-1.04,-.42),(-1.04,.42),(-1.34,.42)],(24,28,32),"glass"); p.poly("f",[(-.40,1.08),(.40,1.08),(.36,1.60),(-.36,1.60)],(24,28,32),"glass"); disc(p,"f",0,.80,.085,(238,240,243),"lamp",False); p.poly("f",[(.18,.74),(.30,.74),(.30,.80),(.18,.80)],AMB,"blink",True)
slab(p,"s",-.34,1.52,.52,1.78,(255,255,255),None); p.line("s",[(-.30,.56),(1.48,.56),(1.48,1.74),(-.30,1.74),(-.30,.56)],(150,150,152),.02); p.line("s",[(.58,.56),(.58,1.74)],(120,120,122),.012); p.text("s",.16,1.30,"快递",.42,(244,246,247)); p.text("s",1.04,1.30,"EXPRESS",.17,(244,246,247)); slab(p,"s",-.3,1.5,.86,.94,(240,242,243)); slab(p,"b",-.56,.56,.52,1.78,(255,255,255),None); p.line("b",[(-.5,.58),(.5,.58),(.5,1.72),(-.5,1.72),(-.5,.58)],(120,120,122),.016); p.text("b",0,1.30,"快递",.40,(244,246,247))
for sg in (1,-1): disc(p,"b",sg*.44,.46,.05,(150,10,12),"tail",False)
p.save("trike"); BT = bodymat("trike")
finish(b,"steel",extra=lambda lo: [rbox((0,.60,1.15),(1.10,1.86,1.26),BT,.03,seg=1 if lo else 3), rbox((0,.2,.42),(.7,2.4,.12),DARK,.01,seg=1), rbox((0,-1.36,.34),(.16,.44,.10),BT,.04,seg=2), rbox((-.52,-1.12,1.32),(.10,.05,.14),DARK,.02,seg=1), rbox((.52,-1.12,1.32),(.10,.05,.14),DARK,.02,seg=1), lathe([(-.05,.10),(-.05,.24),(.05,.24),(.05,.10)],(0,-1.34,.24),(1,0,0),RUB,22)],ns=36,nr=16,lo=(16,10))

W = [wheel("wheel_twin",.33,"twin"),wheel("wheel_five",.33,"five"),wheel("wheel_aero",.33,"aero"),wheel("wheel_steel",.33,"steel",.22)]
tl = join([rbox((0,0,.075),(.42,.15,.13),mat("taxilamp",(.9,.9,.85),.3),.035,seg=2),rbox((0,0,.005),(.46,.17,.03),DARK,.008,seg=1)],"taxisign"); lb = join([rbox((0,0,.07),(1.12,.24,.11),mat("beacon",(.5,.5,.5),.2),.035,seg=2),rbox((0,0,.01),(1.0,.18,.03),DARK,.008,seg=1)],"lightbar"); S_ALL += W+[tl,lb]
if len(sys.argv) > 3:
    # contact sheet with the painted textures, to judge the shapes before they go into the game
    for m in list(bpy.data.materials):
        if m.name.startswith("v_"):
            nt = m.node_tree; t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(f"{os.path.abspath(DIR)}/veh_{m.name[2:]}_c.webp"); nt.links.new(t.outputs[0],nt.nodes["Principled BSDF"].inputs["Base Color"]); nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = .25
    sc = bpy.context.scene; sc.render.engine="CYCLES"; sc.cycles.samples=20; sc.cycles.use_denoising=False; sc.render.resolution_x=1800; sc.render.resolution_y=1100; w = bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.75,.8,.85,1); T_ = []
    near = [o for o in S_ALL if not o.name.endswith("_lo") and not o.name.startswith(("wheel","taxi","light"))]
    for i,o in enumerate(near):
        r = i%5; o.location = (r*3.3-6.6+(i//5)*.2, (i//5)*8.0, 0); o.rotation_euler[2] = (.62 if i//5 == 0 else .62+math.pi*0)
        B = {"ev":(-1.45,1.47,.345,.955),"sedan":(-1.38,1.36,.32,.915),"mini":(-.97,.97,.265,.745),"suv":(-1.36,1.36,.365,.94),"mpv":(-1.53,1.50,.35,.955),"van":(-1.38,1.35,.31,.865),"truck":(-2.12,1.72,.37,.98),"washer":(-2.12,1.72,.37,.98),"bus":(-3.35,2.75,.48,1.255),"trike":(.92,.92,.24,.56),"fire":(-2.75,2.05,.48,1.22)}[o.name]
        for wy in B[:2]:
            for sd in (1,-1): c = W[(i%3) if o.name not in ("truck","washer","bus","trike","van","fire") else 3].copy(); sc.collection.objects.link(c); c.parent = o; c.location=(sd*(B[3]-.10),wy,B[2]); c.scale=(sd,B[2]/.33,B[2]/.33); T_.append(c)
    for o in S_ALL: o.hide_render = o not in near
    bpy.ops.mesh.primitive_plane_add(size=90); Lg = bpy.data.objects.new("L",bpy.data.lights.new("L","SUN")); Lg.data.energy=3; Lg.data.angle=.05; Lg.rotation_euler=(.8,-.5,.4); sc.collection.objects.link(Lg); cam = bpy.data.objects.new("C",bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera=cam
    for tag,loc,look in (("f",(-1.5,-15.5,5.2),(0,2.2,.4)),("b",(1.5,24.5,5.2),(0,5.0,.4))): cam.location=loc; cam.data.lens=36; cam.rotation_euler=(V(look)-cam.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath=sys.argv[3].replace(".png",f"_{tag}.png"); bpy.ops.render.render(write_still=True)
    for o in T_: bpy.data.objects.remove(o)
    for o in near: o.location=(0,0,0); o.rotation_euler=(0,0,0)
    for m in bpy.data.materials:
        if m.name.startswith("v_"): [m.node_tree.nodes.remove(n) for n in list(m.node_tree.nodes) if n.type == "TEX_IMAGE"]
for x in bpy.data.objects: x.select_set(False)
for o in S_ALL: o.hide_render=False; o.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT, use_selection=True, export_format="GLB", export_apply=True, export_animations=False, export_texcoords=True, export_materials="EXPORT")
