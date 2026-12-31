"""Original two-wheel electric bike of the kind that fills Shanghai's bike lanes. Forward is -Y, up is Z, ground at 0.
Usage: python3 tools/ebike.py out.glb"""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector as V, Matrix
from bike import mats, mat, new, tube, lathe, rbox, join, origin, fender
R = .232; RA = V((0,.56,R)); FA = V((0,-.68,R)); HB = V((0,-.50,.80)); AX = V((0,.29,.957)).normalized(); BAR = HB+AX*.235
def sec(c, w, h, e, n, u, v):   # superellipse ring
    out = []
    for k in range(n):
        a = 2*math.pi*k/n; ca, sa = math.cos(a), math.sin(a)
        out.append(V(c)+u*(w*math.copysign(abs(ca)**(2/e),ca))+v*(h*math.copysign(abs(sa)**(2/e),sa)))
    return out
def loft(S, m, n=28, sub=2, name="loft"):
    """S: (centre, half width, half height, exponent, tilt about X in degrees). Tilt 0 is a ring in XZ, 90 a ring in XY."""
    vs, fs = [], []
    for c,w,h,e,t in S:
        q = math.radians(t); vs += sec(c,w,h,e,n,V((1,0,0)),V((0,-math.sin(q),math.cos(q))))
    for i in range(len(S)-1):
        for k in range(n): l = (k+1)%n; fs.append((i*n+k,i*n+l,(i+1)*n+l,(i+1)*n+k))
    fs += [tuple(range(n))[::-1], tuple((len(S)-1)*n+k for k in range(n))]
    for x in bpy.context.selected_objects: x.select_set(False)
    o = new(name, vs, fs, m); bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode="OBJECT")
    if sub:
        md = o.modifiers.new("s","SUBSURF"); md.levels = sub; bpy.ops.object.modifier_apply(modifier="s")
    o.select_set(False); return o
def wheel(name, c, M, hub):
    A = (1,0,0); t = [lathe([(.036*math.cos(a), R-.036+.036*math.sin(a)) for a in [i*2*math.pi/18 for i in range(19)]], c, A, M["rubber"], 72)]
    for x in (-.017,0,.017): t.append(lathe([(x-.0035,R-.0015),(x-.0035,R+.0015),(x+.0035,R+.0015),(x+.0035,R-.0015)], c, A, M["rubber"], 72))
    t.append(lathe([(-.030,R-.060),(-.032,R-.046),(-.026,R-.062),(-.014,R-.076),(.014,R-.076),(.026,R-.062),(.032,R-.046),(.030,R-.060)], c, A, M["rim"], 72))
    h = .096 if hub else .038
    t.append(lathe([(-.052,0),(-.052,h*.45),(-.040,h*.62),(-.038,h*.95),(-.030,h),(.030,h),(.038,h*.95),(.040,h*.62),(.052,h*.45),(.052,0)], c, A, M["rim"], 48))
    for i in range(5):   # cast split spokes
        a = 2*math.pi*i/5
        for d in (-.13,.13):
            p = c+V((0,math.cos(a)*h*.9,math.sin(a)*h*.9)); q = c+V((0,math.cos(a+d*1.6)*(R-.066),math.sin(a+d*1.6)*(R-.066))); t.append(tube([p,q],[.012,.0085],M["rim"],10))
    t.append(lathe([(-.056,.05),(-.056,.084),(-.0535,.084),(-.0535,.05)], c, A, M["steel"], 48))
    o = join(t, name); origin(o, c); return o
def build():
    M = mats(); M["rim"] = mat("rim",(.05,.05,.055),.38,.7); M["trim"] = mat("trim",(.032,.032,.035),.62); M["seat"] = mat("saddle",(.03,.022,.018),.6)
    M["scr"] = mat("screen",(.01,.012,.015),.12); M["plate"] = mat("plate",(.02,.24,.10),.45); M["mir"] = mat("mirror",(.75,.78,.80),.04,1.)
    P = M["paint"]; T_ = M["trim"]; o = []
    # leg shield: outer painted skin with a dark inner panel facing the knees
    o.append(loft([(V((0,-.360,.255)),.105,.030,3.2,90),(V((0,-.395,.33)),.150,.040,3.2,90),(V((0,-.420,.45)),.182,.046,3.0,90),(V((0,-.425,.60)),.186,.050,2.8,90),(V((0,-.422,.72)),.160,.052,2.6,90),(V((0,-.430,.80)),.105,.050,2.4,90),(V((0,-.440,.835)),.050,.040,2.2,90)], P))
    o.append(loft([(V((0,-.345,.32)),.120,.022,3.4,90),(V((0,-.372,.45)),.152,.026,3.2,90),(V((0,-.372,.60)),.156,.030,3.0,90),(V((0,-.372,.72)),.130,.030,2.8,90),(V((0,-.390,.80)),.070,.026,2.4,90)], T_))
    o.append(rbox((0,-.335,.615),(.17,.035,.15),T_,.016))
    o.append(tube([V((-.022,-.335,.735)),V((-.022,-.300,.728)),V((0,-.292,.712)),V((.022,-.300,.728)),V((.022,-.335,.735))],.005,M["steel"],8,sm=4))
    # floorboard and battery box
    o.append(loft([(V((0,-.40,.285)),.105,.040,3.5,0),(V((0,-.33,.268)),.150,.040,4.5,0),(V((0,-.10,.262)),.158,.040,5,0),(V((0,.10,.266)),.150,.042,5,0),(V((0,.19,.29)),.120,.050,4,0)], P))
    o.append(rbox((0,-.125,.306),(.262,.40,.008),M["rubber"],.003))
    for i in range(9): o.append(rbox((0,-.285+i*.04,.312),(.236,.012,.005),M["rubber"],.0015))
    o.append(rbox((0,-.10,.205),(.19,.44,.075),T_,.02))
    # rear body, tapering up into the tail
    o.append(loft([(V((0,.115,.47)),.092,.150,3.4,8),(V((0,.17,.485)),.124,.190,3.4,4),(V((0,.27,.52)),.138,.175,3.2,0),(V((0,.40,.575)),.134,.125,3.0,-8),(V((0,.54,.635)),.116,.080,2.8,-14),(V((0,.66,.685)),.086,.048,2.6,-18),(V((0,.735,.712)),.050,.026,2.4,-20)], P))
    for s in (1,-1):
        o.append(loft([(V((s*.118,.17,.40)),.018,.050,3,0),(V((s*.134,.28,.435)),.018,.055,3,0),(V((s*.128,.42,.50)),.016,.040,3,0),(V((s*.108,.56,.58)),.012,.020,2.6,0)], T_, 18))
        o.append(tube([V((s*.105,.05,.22)),V((s*.092,.25,.235)),RA+V((s*.082,-.04,.0)),RA+V((s*.082,.03,.0))],[.020,.015],M["black"],12,sm=6))
        o.append(tube([RA+V((s*.090,-.02,.02)),V((s*.094,.44,.50))],[.012,.014],M["black"],12)); a,b = RA+V((s*.090,-.024,.045)),V((s*.094,.452,.45))
        o.append(tube([a.lerp(b,i/90)+V((math.cos(i*.50)*.021,math.sin(i*.50)*.021,0)) for i in range(91)],.0036,M["steel"],7))
        o += [rbox((s*.150,.17,.292),(.075,.045,.014),T_,.006), rbox((s*.166,.05,.215),(.058,.075,.016),M["rubber"],.005), tube([V((0,.05,.215)),V((s*.15,.05,.215))],.008,M["steel"],10)]
    # seat, two-up with a step
    o.append(loft([(V((0,.035,.700)),.060,.018,2.6,0),(V((0,.07,.710)),.092,.034,2.8,0),(V((0,.16,.722)),.128,.042,3.0,0),(V((0,.28,.728)),.142,.044,3.0,0),(V((0,.36,.742)),.140,.048,3.0,0),(V((0,.42,.764)),.136,.050,3.0,0),(V((0,.54,.778)),.124,.044,3.0,0),(V((0,.63,.780)),.094,.030,2.8,0),(V((0,.66,.778)),.06,.016,2.6,0)], M["seat"], 32))
    o.append(tube([V((.128,.40,.735)),V((.150,.52,.752)),V((.135,.70,.790)),V((.07,.775,.805)),V((-.07,.775,.805)),V((-.135,.70,.790)),V((-.150,.52,.752)),V((-.128,.40,.735))],.0115,M["steel"],14,sm=8))
    o.append(loft([(V((0,.715,.715)),.086,.020,3,0),(V((0,.752,.712)),.080,.021,3,0),(V((0,.764,.710)),.060,.014,3,0)], M["red"], 24))
    for s in (1,-1): o.append(rbox((s*.112,.70,.690),(.030,.034,.018),M["refl"],.007))
    o += [fender(RA,R+.030,8,150,M), tube([V((0,.68,.66)),V((0,.80,.52)),V((0,.835,.44))],[.018,.010],T_,10,sm=5,flat=2.4), rbox((0,.838,.50),(.155,.006,.095),M["plate"],.003,rot=Matrix.Rotation(math.radians(-14),3,"X")), rbox((0,.836,.425),(.06,.010,.022),M["red"],.004)]
    o.append(tube([V((.08,.02,.19)),V((.135,.13,.125)),V((.15,.21,.10))],.010,M["black"],10,sm=4))   # side stand, up
    frame = join(o, "bike_frame")
    # steering: fork, bar cover with headlamp, controls, mirrors
    s_ = []; cr = HB-AX*.30
    s_ += [tube([HB-AX*.32,HB+AX*.20],.019,M["black"],16), rbox(cr,(.125,.05,.028),M["black"],.01)]
    for s in (1,-1): s_ += [tube([cr+V((s*.058,0,.01)),FA+V((s*.060,.015,.10)),FA+V((s*.060,0,-.004))],[.0165,.0175],M["steel"],14), tube([FA+V((s*.060,.032,.155)),FA+V((s*.060,.002,-.012))],[.0215,.0225],M["black"],16)]
    s_.append(tube([FA+V((-.066,0,0)),FA+V((.066,0,0))],.009,M["steel"],12))
    pts = [math.radians(-8+168*i/30) for i in range(31)]; vs, fs = [], []; W = 11   # painted front mudguard with side skirts
    for a in pts:
        for k in range(W):
            u = -1+2*k/(W-1); q = R+.034-.060*abs(u)**3.2; e = max(0,min(1,(a-pts[0])/.35,(pts[-1]-a)/.35)); w = .054*(.62+.38*e**.6)
            vs.append(FA+V((math.copysign(abs(u)**.62,u)*w,math.cos(a)*q,math.sin(a)*q)))
    for i in range(30):
        for k in range(W-1): fs.append((i*W+k,i*W+k+1,(i+1)*W+k+1,(i+1)*W+k))
    g = new("guard",vs,fs,P); md = g.modifiers.new("s","SOLIDIFY"); md.thickness = .003; md.offset = 0; bpy.context.view_layer.objects.active = g; bpy.ops.object.modifier_apply(modifier="s"); s_.append(g)
    C = BAR
    s_.append(loft([(C+V((0,-.115,-.075)),.070,.045,2.6,0),(C+V((0,-.095,-.050)),.105,.070,2.8,0),(C+V((0,-.045,-.022)),.140,.072,2.8,0),(C+V((0,.010,.004)),.150,.056,2.8,0),(C+V((0,.045,.012)),.120,.036,2.6,0)], P, 30))
    s_.append(loft([(C+V((0,-.112,-.072)),.074,.044,3,0),(C+V((0,-.130,-.076)),.066,.038,3,0)], M["black"], 28, 1)); s_.append(loft([(C+V((0,-.126,-.070)),.058,.024,3,0),(C+V((0,-.137,-.072)),.052,.020,3,0)], M["white"], 28, 1))
    tl = Matrix.Rotation(math.radians(24),3,"X"); s_ += [rbox(C+V((0,.028,.052)),(.150,.080,.018),T_,.008,rot=tl), rbox(C+V((0,.031,.061)),(.122,.056,.006),M["scr"],.004,rot=tl)]
    for s in (1,-1):
        a, b, c = C+V((s*.10,.012,.004)), C+V((s*.20,.032,.012)), C+V((s*.335,.075,.010))
        s_ += [tube([a,b,c],.0125,M["black"],14,sm=5), tube([b.lerp(c,.12),b.lerp(c,.5),c+(c-b)*.02],[.0172,.0168],M["gum"],18,sm=4), lathe([(0,0),(0,.020),(.012,.020),(.014,0)],c,(c-b).normalized(),M["black"],20)]
        s_ += [rbox(C+V((s*.195,.026,.012)),(.040,.040,.042),M["black"],.009), tube([C+V((s*.200,-.006,.010)),C+V((s*.225,-.034,.004)),C+V((s*.325,-.002,.000))],[.0075,.005],M["steel"],10,sm=5), rbox(C+V((s*.128,-.052,-.030)),(.018,.036,.020),M["refl"],.007)]
        m0 = C+V((s*.180,.020,.030)); m1 = C+V((s*.235,-.010,.150)); m2 = C+V((s*.275,-.012,.200)); s_.append(tube([m0,m0.lerp(m1,.6)+V((s*-.006,0,0)),m1,m2],.0055,M["black"],10,sm=6))
        s_.append(loft([(m2+V((s*.022,-.016,.012)),.030,.022,2.6,0),(m2+V((s*.022,-.006,.012)),.058,.036,2.8,0),(m2+V((s*.022,.006,.012)),.062,.039,2.8,0)], M["black"], 26, 1))
        s_.append(loft([(m2+V((s*.022,.0055,.012)),.055,.033,2.8,0),(m2+V((s*.022,.0085,.012)),.054,.032,2.8,0)], M["mir"], 26, 1))
        s_.append(tube([C+V((s*.17,.01,-.01)),C+V((s*.11,-.03,-.09)),C+V((s*.05,.0,-.20)),HB+V((s*.03,.02,-.02))],.0032,M["rubber"],7,sm=7))
    st = join(s_, "bike_steer"); origin(st, HB)
    return [frame, st, wheel("wheel_front", FA, M, False), wheel("wheel_rear", RA, M, True)]
if __name__ == "__main__":
    bpy.ops.wm.read_factory_settings(use_empty=True); obs = build()
    print("tris", sum(len(p.vertices)-2 for o in obs for p in o.data.polygons))
    bpy.ops.export_scene.gltf(filepath=sys.argv[1], export_format="GLB", export_yup=True, export_apply=True, export_texcoords=False)
