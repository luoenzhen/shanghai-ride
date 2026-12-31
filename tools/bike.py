"""Original city bicycle, modelled in code. Forward is -Y, up is Z, origin on the ground below the cranks."""
import bpy, math
from mathutils import Vector as V, Matrix
MATS = {}
def mat(n, col, rough=.5, metal=0., emit=None):
    if n in MATS and MATS[n].name in bpy.data.materials: return MATS[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (*col, 1); p.inputs["Roughness"].default_value = rough; p.inputs["Metallic"].default_value = metal
    MATS[n] = m; return m
def mats():
    MATS.clear()
    return dict(paint=mat("paint",(.02,.12,.13),.28,.15), black=mat("blackmetal",(.018,.018,.02),.42,.6), steel=mat("steel",(.62,.63,.65),.25,1.), rubber=mat("rubber",(.016,.016,.017),.85),
        leather=mat("saddle",(.05,.025,.014),.55), gum=mat("grip",(.06,.03,.018),.7), red=mat("taillight",(.5,.01,.008),.25), white=mat("headlight",(.9,.9,.88),.15), refl=mat("reflector",(.8,.25,.02),.2))
def new(name, verts, faces, m, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update(); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    me.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    return o
def catmull(P, n):
    P = [V(p) for p in P]; Q = [P[0]*2-P[1]]+P+[P[-1]*2-P[-2]]; out = []
    for i in range(1, len(Q)-2):
        for k in range(n):
            t = k/n; a,b,c,d = Q[i-1:i+3]; out.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return out+[P[-1]]
def tube(P, r, m, seg=14, sm=0, closed=False, flat=1., cap=True, name="t"):
    P = catmull(P, sm) if sm else [V(p) for p in P]; n = len(P); R = r if hasattr(r,"__len__") else [r]*n
    if len(R) != n: R = [R[0]+(R[-1]-R[0])*i/(n-1) for i in range(n)]
    vs, fs = [], []; T = [((P[(i+1)%n]-P[i-1]) if closed else (P[min(n-1,i+1)]-P[max(0,i-1)])).normalized() for i in range(n)]
    u = T[0].orthogonal().normalized()
    if abs(T[0].x) < .9: u = (V((1,0,0))-T[0]*T[0].x).normalized()
    for i in range(n):
        u = (u-T[i]*u.dot(T[i])).normalized(); w = T[i].cross(u)
        for k in range(seg): a = 2*math.pi*k/seg; vs.append(P[i]+u*math.cos(a)*R[i]*flat+w*math.sin(a)*R[i])
    for i in range(n if closed else n-1):
        j = (i+1)%n
        for k in range(seg): l = (k+1)%seg; fs.append((i*seg+k,i*seg+l,j*seg+l,j*seg+k))
    if cap and not closed: fs += [tuple(range(seg))[::-1], tuple((n-1)*seg+k for k in range(seg))]
    return new(name, vs, fs, m)
def lathe(prof, c, axis, m, seg=48, name="l"):
    """prof: (offset along axis, radius)"""
    ax = V(axis).normalized(); u = ax.orthogonal().normalized(); w = ax.cross(u); c = V(c); n = len(prof); vs, fs = [], []
    for k in range(seg):
        a = 2*math.pi*k/seg; d = u*math.cos(a)+w*math.sin(a)
        for o,r in prof: vs.append(c+ax*o+d*r)
    for k in range(seg):
        l = (k+1)%seg
        for i in range(n-1): fs.append((k*n+i,k*n+i+1,l*n+i+1,l*n+i))
    return new(name, vs, fs, m)
def rbox(c, s, m, b=.008, name="b", rot=None, seg=3, sub=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0,0,0)); o = bpy.context.object; o.name = name
    o.data.transform(Matrix.Diagonal((*s,1))); md = o.modifiers.new("b","BEVEL"); md.width = b; md.segments = seg
    bpy.ops.object.modifier_apply(modifier="b")
    if sub: md = o.modifiers.new("s","SUBSURF"); md.levels = sub; bpy.ops.object.modifier_apply(modifier="s")
    o.data.transform((Matrix.Translation(V(c)) @ (rot.to_4x4() if rot else Matrix.Identity(4)))); o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    return o
def join(obs, name):
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = name; o.data.name = name
    bpy.context.scene.cursor.location = (0,0,0); return o
def origin(o, p): o.data.transform(Matrix.Translation(-V(p))); o.location = p
R = .345; RA = V((0,.45,R)); FA = V((0,-.62,R)); BB = V((0,0,.285)); SEAT = V((0,.165,.93)); HT = V((0,-.405,.90)); HB = V((0,-.455,.735)); BAR = V((0,-.47,1.06))
def wheel(name, c, M, disc):
    A = (1,0,0); obs = [lathe([(.0165*math.cos(a), R-.019+.0195*math.sin(a)) for a in [i*2*math.pi/14 for i in range(15)]], c, A, M["rubber"], 72)]
    obs.append(lathe([(-.012,R-.022),(-.0125,R-.036),(-.006,R-.052),(.006,R-.052),(.0125,R-.036),(.012,R-.022)], c, A, M["black"], 72))
    obs.append(lathe([(-.05,.006),(-.05,.014),(-.032,.014),(-.031,.024),(-.026,.024),(-.024,.013),(.024,.013),(.026,.024),(.031,.024),(.032,.014),(.05,.014),(.05,.006)], c, A, M["steel"], 28))
    for i in range(28):
        s = 1 if i%2 else -1; a = 2*math.pi*i/28; b = a+(.42 if (i//2)%2 else -.42)
        p = c+V((s*.028,math.cos(a)*.022,math.sin(a)*.022)); q = c+V((0,math.cos(b)*(R-.05),math.sin(b)*(R-.05)))
        obs.append(tube([p,q], .0011, M["steel"], 5, cap=False))
    if disc: obs.append(lathe([(-.041,.045),(-.041,.08),(-.0395,.08),(-.0395,.045)], c, A, M["steel"], 40))
    for a in (0,math.pi): obs.append(rbox(c+V((0,math.cos(a)*.23,math.sin(a)*.23)), (.008,.034,.06), M["refl"], .003))
    o = join(obs, name); origin(o, c); return o
def fender(c, r, a0, a1, M):
    pts = [(math.radians(a0+(a1-a0)*i/26)) for i in range(27)]; vs, fs = [], []; W = 7
    for a in pts:
        for k in range(W): u = -1+2*k/(W-1); q = r-.010*u*u; vs.append(c+V((u*.026, math.cos(a)*q, math.sin(a)*q)))
    for i in range(26):
        for k in range(W-1): fs.append((i*W+k,i*W+k+1,(i+1)*W+k+1,(i+1)*W+k))
    o = new("fender", vs, fs, M["black"]); md = o.modifiers.new("s","SOLIDIFY"); md.thickness = .0016; bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier="s"); return o
def build():
    M = mats(); obs = []
    P = M["paint"]
    obs += [tube([BB, HB+V((0,.012,.0))], .0205, P), tube([V((0,.128,.80)), HT+V((0,.008,-.03))], .0165, P), tube([BB, V((0,.143,.855))], .0165, P), tube([HB+(HB-HT)*.12, HT+(HT-HB)*.05], .0215, P, 18)]
    for s in (1,-1):
        obs += [tube([BB+V((s*.03,.02,0)), V((s*.052,.2,.305)), RA+V((s*.066,-.02,-.004))], [.012,.0085], P, sm=6), tube([V((s*.012,.128,.785)), V((s*.045,.25,.61)), RA+V((s*.066,-.004,.01))], [.0095,.0075], P, sm=6), rbox(RA+V((s*.066,0,0)), (.007,.045,.045), P, .006)]
    obs += [lathe([(-.045,.0),(-.045,.021),(.045,.021),(.045,0)], BB, (1,0,0), P, 24), tube([V((0,.143,.855)), V((0,.16,.915))], .0136, M["black"]), lathe([(0,.019),(.02,.019)], V((0,.139,.838)), (0,.24,1), M["black"], 20)]
    # saddle
    prof = [(-.135,.012,.004),(-.12,.022,.012),(-.06,.027,.02),(0,.036,.022),(.05,.058,.026),(.09,.073,.033),(.12,.07,.035),(.138,.045,.03)]; vs, fs = [], []; S = 14
    for y,w,z in prof:
        for k in range(S+1): a = math.pi*k/S; vs.append(SEAT+V((math.cos(a)*w, y, z*.6-.018+math.sin(a)**.6*.026)))
    n = S+1
    for i in range(len(prof)-1):
        for k in range(S): fs.append((i*n+k,i*n+k+1,(i+1)*n+k+1,(i+1)*n+k))
        fs.append((i*n+S,i*n,(i+1)*n,(i+1)*n+S))
    fs += [tuple(range(n)), tuple(range((len(prof)-1)*n, len(prof)*n))[::-1]]
    sd = new("saddle", vs, fs, M["leather"]); md = sd.modifiers.new("s","SUBSURF"); md.levels = 2; bpy.context.view_layer.objects.active = sd; bpy.ops.object.modifier_apply(modifier="s"); obs.append(sd)
    for s in (1,-1): obs.append(tube([SEAT+V((s*.018,-.1,-.004)), SEAT+V((s*.022,-.05,-.028)), SEAT+V((s*.022,.04,-.028)), SEAT+V((s*.03,.1,-.002))], .0035, M["steel"], 8, sm=5))
    # rear fender, light, disc caliper, chain, cassette
    obs += [fender(RA, R+.022, 12, 168, M), rbox(V((0,.182,.815)), (.034,.03,.05), M["red"], .008)]
    obs.append(rbox(RA+V((0,.352,.115)), (.034,.012,.05), M["red"], .005))
    for s in (1,-1): obs.append(tube([RA+V((s*.06,.0,.0)), RA+V((s*.028,.3,.21))], .0025, M["black"], 6))
    obs.append(lathe([(.03,.02),(.03,.042),(.033,.042),(.034,.036),(.037,.036),(.038,.03),(.041,.03),(.041,.02)], RA+V((-.075,0,0)), (1,0,0), M["steel"], 36))
    cx = -.047; r1, r2 = .083, .036
    top = [BB+V((cx,0,r1)), RA+V((cx,0,r2))]; bot = [RA+V((cx,0,-r2)), BB+V((cx,0,-r1))]
    ch = top+[RA+V((cx,math.cos(a)*r2,math.sin(a)*r2)) for a in (1.0,.5,0,-.5,-1.0)]+bot+[BB+V((cx,-math.cos(a)*r1,-math.sin(a)*r1)) for a in (1.1,.7,.35,0,-.35,-.7,-1.1)]
    obs.append(tube(ch, .0042, M["steel"], 6, closed=True, flat=.8))
    obs.append(tube([V((.02,-.38,.83)), V((.025,-.2,.60)), V((.022,.0,.35)), V((.06,.25,.33)), V((.07,.43,.37))], .0024, M["rubber"], 6, sm=6))
    frame = join(obs, "bike_frame")
    # steering assembly
    s_ = []; ax = (HT-HB).normalized(); crown = HB-ax*.035
    s_ += [tube([crown-ax*.012, HT+ax*.10], .0145, M["black"]), lathe([(0,.022),(.03,.021)], HT+ax*.012, ax, M["black"], 24)]
    for s in (1,-1): s_ += [tube([crown+V((s*.02,0,0)), crown+V((s*.052,-.012,-.05)), FA+V((s*.053,.012,.03)), FA+V((s*.053,0,0))], [.0135,.009], P, sm=5), tube([FA+V((s*.055,0,0)), FA+V((s*.028,.3,.21))], .0022, M["black"], 6)]
    st = HT+ax*.10; s_ += [tube([st, BAR], .0155, M["black"]), lathe([(-.022,.02),(.022,.02)], BAR, (1,0,0), M["black"], 20)]
    s_.append(tube([BAR+V((-.315,.075,.025)), BAR+V((-.2,.035,.02)), BAR+V((-.07,0,0)), BAR+V((.07,0,0)), BAR+V((.2,.035,.02)), BAR+V((.315,.075,.025))], .0112, M["black"], 14, sm=8))
    for s in (1,-1):
        a, c = BAR+V((s*.2,.035,.02)), BAR+V((s*.315,.075,.025)); s_.append(tube([a.lerp(c,-.02), a.lerp(c,.5), c+(c-a)*.02], [.0162,.0165], M["gum"], 16, sm=4))
        s_.append(tube([BAR+V((s*.175,.02,.015)), BAR+V((s*.2,-.035,-.005)), BAR+V((s*.3,-.012,-.012))], [.007,.004], M["steel"], 8, sm=5))
        s_.append(tube([BAR+V((s*.17,.0,.01)), BAR+V((s*.09,-.09,.0)), BAR+V((s*.02,-.05,-.12)), HB+V((s*.02,-.02,.03))], .0024, M["rubber"], 6, sm=7))
    s_ += [lathe([(-.03,.0),(-.03,.02),(-.01,.027),(.016,.029),(.02,.026)], BAR+V((0,-.055,-.045)), (0,-1,.05), M["black"], 28), lathe([(0,0),(.0,.0255)], BAR+V((0,-.0752,-.044)), (0,-1,.05), M["white"], 28), rbox(BAR+V((0,-.03,-.03)), (.012,.05,.012), M["black"], .004)]
    s_ += [lathe([(0,.0),(.001,.016),(.007,.02),(.012,.0215),(.021,.014),(.024,0)], BAR+V((.12,.012,.014)), (0,.15,1), M["steel"], 24), fender(FA, R+.022, 18, 142, M)]
    # small basket-free front rack bag keeps the silhouette light
    fork = join(s_, "bike_steer"); origin(fork, HB)
    fw = wheel("wheel_front", FA, M, True); rw = wheel("wheel_rear", RA, M, True)
    c_ = [lathe([(-.049,.03),(-.049,r1-.002),(-.045,r1-.002),(-.045,.03)], BB, (1,0,0), M["black"], 44)]
    for k in range(5): a = 2*math.pi*k/5; c_.append(tube([BB+V((-.05,0,0)), BB+V((-.049,math.cos(a)*.065,math.sin(a)*.065))], [.009,.007], M["black"], 8))
    c_ += [tube([BB+V((-.058,0,0)), BB+V((.058,0,0))], .011, M["steel"]), tube([BB+V((-.062,0,0)), BB+V((-.07,0,-.17))], [.013,.0105], M["steel"], 12), tube([BB+V((.062,0,0)), BB+V((.07,0,.17))], [.013,.0105], M["steel"], 12)]
    crank = join(c_, "crank"); origin(crank, BB)
    peds = []
    for s,n in ((-1,"pedal_a"),(1,"pedal_b")):
        c = BB+V((s*.118,0,s*.17)); o = join([rbox(c, (.088,.078,.016), M["black"], .005), tube([c-V((s*.046,0,0)), c+V((s*.03,0,0))], .006, M["steel"], 10), rbox(c+V((0,.04,0)), (.05,.004,.01), M["refl"], .001), rbox(c+V((0,-.04,0)), (.05,.004,.01), M["refl"], .001)], n); origin(o, c); peds.append(o)
    return [frame, fork, fw, rw, crank]+peds
