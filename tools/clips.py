"""Pedestrian motion: a captured gait per person, plus arms solved to fixed hand positions so that people can hold hands,
share an umbrella, push a pram or sweep. All targets are in metres in the person's own space (x left, y up, z forward)."""
import numpy as np, math, struct
from bvh import cycle, sl
MO = "/home/claude/w/rawmotion/raw/"; N = 32; NC = 19
# 11 jogging  12 standing with a phone  13 talking with the hands  14 listening  15 sitting  16 sitting with a phone  17 sitting with a drink  18 walking a dog (right hand on the lead)
# 0 walk  1 umbrella (right hand)  2 standing  3 left hand held  4 right hand held  5 shared umbrella + left hand held  6 pushing a pram  7 both hands held
# 8 riding a bicycle (one crank turn)  9 riding an electric bike  10 serving at a stall
MAP = {"pelvis":"Hips","spine_01":"LowerBack","spine_02":"Spine","spine_03":"Spine1","neck_01":"Neck1","head":"Head"}
for s_,L_ in (("l","Left"),("r","Right")): MAP.update({"clavicle_"+s_:L_+"Shoulder","upperarm_"+s_:L_+"Arm","lowerarm_"+s_:L_+"ForeArm","hand_"+s_:L_+"Hand","thigh_"+s_:L_+"UpLeg","calf_"+s_:L_+"Leg","foot_"+s_:L_+"Foot","ball_"+s_:L_+"ToeBase"})
CH = {"pelvis":"spine_01","spine_01":"spine_02","spine_02":"spine_03","spine_03":"neck_01","neck_01":"head"}
for s_ in "lr": CH.update({"clavicle_"+s_:"upperarm_"+s_,"upperarm_"+s_:"lowerarm_"+s_,"lowerarm_"+s_:"hand_"+s_,"thigh_"+s_:"calf_"+s_,"calf_"+s_:"foot_"+s_,"foot_"+s_:"ball_"+s_})
YUP = np.array([[1,0,0],[0,0,1],[0,-1,0]],float); I3 = np.eye(3); V = lambda *a: np.array(a,float)
def short(a,b):
    a = a/np.linalg.norm(a); b = b/np.linalg.norm(b); v = np.cross(a,b); c = a@b; K = np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return I3+K+K@K/(1+c+1e-9)
def ax(k,d):
    a = math.radians(d); c,s = math.cos(a),math.sin(a); return np.array({"x":[[1,0,0],[0,c,-s],[0,s,c]],"y":[[c,0,s],[0,1,0],[-s,0,c]],"z":[[c,-s,0],[s,c,0],[0,0,1]]}[k])
def broom(t):
    """Bamboo broom at phase t: top end and bristle end. The game draws it with the same formula."""
    s = math.sin(t); lift = max(0.,-math.cos(t)); return V(-.14+.05*s,1.30,.16), V(.42*s,.03+.10*lift,.86-.10*s*s)
def clips(idx, s, B, par, order):
    names = list(MAP); bi = {n:i for i,n in enumerate(names)}; kid = s["age"] < .2; still = s.get("still","phone"); out = []
    c = cycle(MO+s["clip"]+".bvh",N); rh = {n: YUP@B[n] for n in names}
    dt = {n: (rh[CH[n]]-rh[n]) if n in CH else {"head":V(0,1.,.1),"hand_l":rh["hand_l"]-rh["lowerarm_l"],"hand_r":rh["hand_r"]-rh["lowerarm_r"]}.get(n, V(0,-.05,1.)) for n in names}
    leg = np.linalg.norm(rh["thigh_l"]-rh["calf_l"])+np.linalg.norm(rh["calf_l"]-rh["foot_l"]); AL = {n: short(dt[n],c["off"][MAP[n]]) for n in names}
    def make(c, AL, relax, lean):
        for n in ("pelvis","spine_01","spine_02","spine_03","neck_01","head","clavicle_l","clavicle_r","foot_l","foot_r","ball_l","ball_r"): AL[n] = I3
        # marker-based arms read as over-flexed on a clothed body: relax elbows, wrists and shoulders towards neutral
        for L in ("Left","Right"):
            sp,sh,ua,fo,ha = (c["R"][k].copy() for k in ("Spine1",L+"Shoulder",L+"Arm",L+"ForeArm",L+"Hand"))
            for f in range(N):
                S1 = sp[f]@sl(I3,sp[f].T@sh[f],.35*relax); U1 = sl(ua[f],S1@(sh[f].T@ua[f]),.5*relax); F1 = U1@sl(I3,ua[f].T@fo[f],1.-.56*relax); H1 = F1@sl(I3,fo[f].T@ha[f],1.-.75*relax)
                c["R"][L+"Shoulder"][f],c["R"][L+"Arm"][f],c["R"][L+"ForeArm"][f],c["R"][L+"Hand"][f] = S1,U1,F1,H1
        for sd in "lr": AL["hand_"+sd] = AL["lowerarm_"+sd]   # the capture has no hand direction of its own
        base = {n: np.array([c["R"][MAP[n]][f] @ AL[n] for f in range(N)]) for n in names}
        # remove any constant lean or twist that is only marker placement
        for n in ("pelvis","spine_01","spine_02","spine_03","neck_01","head"):
            u,_,v = np.linalg.svd(base[n].mean(0)); fix = (u@v).T; keep = ax("x",{"spine_03":3,"neck_01":5,"head":1}.get(n,1)+(4 if idx in (12,13) and n in ("spine_02","spine_03") else 0)); base[n] = np.array([keep @ fix @ r for r in base[n]])
        if lean: base = {n: np.array([ax("x",lean*{"pelvis":.5,"spine_01":.8,"spine_02":1.,"spine_03":1.1,"neck_01":.6,"head":.2}[n]) @ r for r in base[n]]) if n in ("pelvis","spine_01","spine_02","spine_03","neck_01","head") else base[n] for n in base}
        return base
    al = lambda c: {n: short(dt[n],c["off"][MAP[n]]) for n in names}
    base = make(c,AL,1.,0); cr = cycle("/home/claude/w/rawrun/raw/"+("02_03","35_18","35_20")[idx%3]+".bvh",N,.55,.92); run = make(cr,al(cr),.22,6.)
    stand = {}
    for n in names: u,_,v = np.linalg.svd(base[n].mean(0)); stand[n] = u@v
    for sd,g in (("l",1),("r",-1)):
        stand["thigh_"+sd] = short(dt["thigh_"+sd],V(.045*g,-1,.02)); stand["calf_"+sd] = short(dt["calf_"+sd],V(.03*g,-1,-.05)); stand["foot_"+sd] = ax("y",9 if g > 0 else -12); stand["ball_"+sd] = stand["foot_"+sd]
    hold = lambda S_,sd,u,f: {("upperarm_"+sd): S_ @ short(dt["upperarm_"+sd],V(*u)), ("lowerarm_"+sd): S_ @ short(dt["lowerarm_"+sd],V(*f)), ("hand_"+sd): S_ @ short(dt["hand_"+sd],V(*f))}
    def solve(D, lo=None):
        pos = {}
        for n in order:
            if n not in bi: continue
            q = par[n]; pos[n] = rh[n]+(V(cr["hip"][D["f"]][0]*.7,cr["hip"][D["f"]][1],0)*leg if D.get("run") else V(c["hip"][D["f"]][0]*.9,0,0)*leg if D["walk"] else 0) if q not in pos else pos[q]+D[q]@(rh[n]-rh[q])
        return pos, min(min(pos["ball_"+sd][1]-rh["ball_"+sd][1], pos["foot_"+sd][1]-rh["foot_"+sd][1]) for sd in "lr")
    def reach(D, pos, sd, T, hand, pole):
        """Two-bone arm: put the wrist at T with the hand pointing along `hand`."""
        S = pos["upperarm_"+sd]; a = np.linalg.norm(dt["upperarm_"+sd]); b = np.linalg.norm(dt["lowerarm_"+sd]); d = T-S; L = np.linalg.norm(d); L2 = min(L,(a+b)*.995); n = d/L; p = pole-n*(pole@n); p /= np.linalg.norm(p); k = (a*a+L2*L2-b*b)/(2*a*L2)
        el = S+n*a*k+p*a*math.sqrt(max(0,1-k*k)); S_ = sl(I3,D["spine_03"],.5); w = S+n*L2; D["upperarm_"+sd] = short(S_@dt["upperarm_"+sd],el-S)@S_; F = short(D["upperarm_"+sd]@dt["lowerarm_"+sd],w-el)@D["upperarm_"+sd]; D["lowerarm_"+sd] = F; D["hand_"+sd] = short(F@dt["hand_"+sd],hand)@F
    shy = float(B["upperarm_l"][2])
    def arms(ci, t):
        """side -> (wrist, hand direction, elbow pole)"""
        held = lambda g: (V(.232*g,.700,.05),V(.34*g,.90,.12),V(.5*g,-.9,-.3)) if kid else (V(.272*g,.835,.045),V(.20*g,-.97,.10),V(.12*g,-.25,-1.))
        if ci == 3: return {"l":held(1)}
        if ci == 4: return {"r":held(-1)}
        if ci == 5: return {"l":held(1),"r":("grip",V(-.045,shy-.07,.285)+V(0,.006,0)*math.sin(2*t),V(-.10,-1.,.10),V(.55,.05,1.),V(-.55,-1.,-.25))}
        if ci == 1: return {"r":("grip",V(-.135,shy-.09,.255)+V(.004*math.sin(t),.007*math.sin(2*t),0),V(-.05,-1.,.10),V(.35,.05,1.),V(-.42,-1.,-.30))}
        if ci == 6: return {"l":(V(.17,1.00,.33),V(-.12,-.30,.95),V(.7,-.6,-.5)),"r":(V(-.17,1.00,.33),V(.12,-.30,.95),V(-.7,-.6,-.5))}
        if ci == 10: s1,s2 = math.sin(2*t),math.cos(t); return {"r":(V(-.16+.07*s2,1.07+.035*s1,.37+.05*math.sin(t)),V(.25,-.35,.9),V(-.8,-.6,-.4)),"l":(V(.20+.02*s1,1.03,.34),V(-.35,-.45,.8),V(.8,-.6,-.4))}
        if ci == 7: return {"l":held(1),"r":held(-1)}
        if (ci == 2 and still == "ease") or (ci == 0 and s.get("walk") == "back"): return {"l":(V(.085,.885,-.215),V(-.80,-.55,-.10),V(1.,.1,-.55)),"r":(V(-.085,.845,-.225),V(.80,-.50,-.10),V(-1.,.1,-.55))}
        if ci == 2 and still == "sweep": a,b = broom(t); d = b-a; q = d/np.linalg.norm(d); return {"r":(a+d*.10+V(-.03,.03,-.05),V(.45,-.1,.8),V(-.8,-.6,-.2)),"l":(a+d*.36+V(.04,.05,-.06),V(-.4,-.3,.85),V(.8,-.6,-.3))}
        if ci == 18: return {"r":(V(-.235,.90+.012*math.sin(2*t),.20+.02*math.sin(t)),V(.10,-.42,.90),V(-.6,-.35,-1.))}
        k = .72 if kid else 1.; up = lambda y: y*(1. if not kid else .70)
        if ci == 12: return {"r":(V(-.055,up(1.10)+.004*math.sin(2*t),.265*k),V(.30,.50,.80),V(-.9,-1.,-.25)),"l":(V(.075,up(1.045),.245*k),V(-.45,.42,.80),V(.9,-1.,-.3))}
        if ci == 13:
            a,b = math.sin(t),math.sin(2*t+.7); return {"r":(V(-.20-.05*b,up(1.06)+.07*a+.03*b,.30*k+.05*b),V(.15+.35*b,.45+.3*a,.80),V(-.9,-.9,-.35)),"l":(V(.17+.03*a,up(1.00)+.045*math.sin(t+2.2),.25*k),V(-.35,.15+.25*math.sin(t+2.2),.85),V(.9,-.9,-.4))}
        if ci == 14: return {"r":(V(-.045,up(.99),.205*k),V(.92,.02,.22),V(-1.,-.6,-.5)),"l":(V(.075,up(.965),.225*k),V(-.94,-.02,.12),V(1.,-.6,-.5))}
        return {}
    kb = min(1.04,max(.86,leg/.80))   # bicycles are sized to their riders
    def leg_to(D, pos, sd, T, pole):
        S = pos["thigh_"+sd]; a = np.linalg.norm(dt["thigh_"+sd]); b = np.linalg.norm(dt["calf_"+sd]); d = T-S; L = np.linalg.norm(d); L2 = min(L,(a+b)*.997); n = d/L; p = pole-n*(pole@n); p /= np.linalg.norm(p); k = (a*a+L2*L2-b*b)/(2*a*L2); kn = S+n*a*k+p*a*math.sqrt(max(0,1-k*k))
        D["thigh_"+sd] = short(D["pelvis"]@dt["thigh_"+sd],kn-S)@D["pelvis"]; D["calf_"+sd] = short(D["thigh_"+sd]@dt["calf_"+sd],S+n*L2-kn)@D["thigh_"+sd]
    def grasp(sd, G, out, f):
        """Hand turned so the palm lies on a grip centred at G that points along `out`, thumb inboard -> (rotation, wrist)."""
        q = lambda n: YUP@np.array(B[n+"_"+sd],float); nm = lambda v: v/np.linalg.norm(v); h = q("hand"); m = q("middle_01")-h; K = nm(q("index_01")-q("pinky_01")); F = nm(m-K*(m@K)); P = np.cross(K,F); sg = 1. if (q("middle_03")-q("middle_01")+q("thumb_03")-q("thumb_01"))@P > 0 else -1.
        Kt = -nm(out); Ft = nm(f-Kt*(f@Kt)); Pt = np.cross(Kt,Ft); R = np.array([Kt,Ft,Pt]).T@np.array([K,F,P]); L = np.linalg.norm(m)
        if Pt[1]*sg > 0: print("  palm up?",sd)
        return R, G-R@(F*.90*L+P*sg*.034+K*(m@K))
    def ride(ci, f, lean=0.):
        t = 2*math.pi*f/N; E = ci == 9; D = dict(stand); ln = (4,5.6,7.8,10.,4.,0.) if E else (11,15,21,27,13,3)
        ln = tuple(x+lean*k for x,k in zip(ln,(.6,.8,.95,1.,.2,-.3)))
        for n,a in zip(("pelvis","spine_01","spine_02","spine_03","neck_01","head"),ln): D[n] = ax("x",a)
        for sd in "lr": D["clavicle_"+sd] = ax("x",ln[3])
        if not E: D["pelvis"] = D["pelvis"]@ax("z",1.6*math.sin(t))
        D["f"] = 0; D["walk"] = False; O = V(0,.842,-.205) if E else V(.006*math.sin(t),1.004,-.185)*V(1,kb,kb); O[1] += 0 if not E else min(0,leg-.78)*.3; O[2] += lean*.011; off = O-rh["pelvis"]
        def sol():
            p = solve(D)[0]; return {k:v+off for k,v in p.items()}
        pos = sol()
        for sd,g in (("l",1),("r",-1)):
            if E: T = V(.100*g,.315+rh["foot_"+sd][1],.13)
            else: c_,s_ = math.cos(t)*g,math.sin(t)*g; T = V(.112*g,(.285+c_*.17)*kb+.012+rh["foot_"+sd][1],(s_*.17-.095)*kb)
            leg_to(D,pos,sd,T,V(.16*g,.8,1.) if E else V(.10*g,.25,1.)); D["foot_"+sd] = ax("y",7*g)@ax("x",0 if E else 9+8*math.cos(t)*g); D["ball_"+sd] = D["foot_"+sd]
            H_ = V(.262*g,1.040,.380) if E else V(.258*g,1.084,.415)*V(1,kb,kb); out_ = V(.123*g,-.001,-.034) if E else V(.122*g,.005,-.036); W_ = grasp(sd,H_,out_,V(0,-.32 if E else -.42,1.)); far = np.linalg.norm(W_[1]-pos["upperarm_"+sd])/(np.linalg.norm(dt["upperarm_"+sd])+np.linalg.norm(dt["lowerarm_"+sd]))
            if far > .965 and lean < 13: return ride(ci,f,lean+1.)   # short arms: sit further forward
            reach(D,pos,sd,W_[1],V(0,-.3,.95),V(.5*g,-.8,-.25)); D["hand_"+sd] = W_[0]
        return D,sol(),lean
    def sit(ci, f):
        """On a bench or chair 0.44 m high; the middle of the seat is the origin."""
        t = 2*math.pi*f/N; D = dict(stand); w = math.sin(t); drink = max(0.,math.sin(t))**2 if ci == 17 else 0.
        ln = {15:(-9,-5,-1,2,4,2),16:(-7,-1,6,11,17,17),17:(-4,-1,2,4,4-6*drink,2-9*drink)}[ci]; yw = (13*w,9*math.sin(t+.5),7*math.sin(t+1.))[ci-15]
        for n,a in zip(("pelvis","spine_01","spine_02","spine_03","neck_01","head"),ln): D[n] = ax("x",a)
        for q in ("spine_02","spine_03"): D[q] = ax("z",.8*w)@D[q]
        if ci != 16: D["neck_01"] = ax("y",yw*.5)@D["neck_01"]; D["head"] = ax("y",yw*(1-.8*drink))@D["head"]
        for sd in "lr": D["clavicle_"+sd] = D["spine_03"]
        D["f"] = 0; D["walk"] = False; off = V(0,.545,-.03)-rh["pelvis"]; sol = lambda: {k:v+off for k,v in solve(D)[0].items()}; pos = sol()
        for sd,g in (("l",1),("r",-1)):
            wide = .125+(.02 if idx in (0,2,4,6,8,9,12) else -.02); L = np.linalg.norm(dt["thigh_"+sd]); T = V(wide*g,max(rh["foot_"+sd][1],.55-np.linalg.norm(dt["calf_"+sd])*.99),L-.03+(.08 if (sd == "l") == (idx%2 == 0) else -.02)); leg_to(D,pos,sd,T,V(.10*g,.6,1.)); D["foot_"+sd] = ax("y",9*g); D["ball_"+sd] = D["foot_"+sd]
        k = .70 if kid else 1.; L = np.linalg.norm(dt["thigh_l"])
        A = {15:{"r":(V(-.13,.665,L*.62),V(.25,-.18,.95),V(-1.,-.5,-.5)),"l":(V(.13,.665,L*.60),V(-.28,-.18,.95),V(1.,-.5,-.5))},
             16:{"r":(V(-.050,.86*(.8 if kid else 1),.33*k),V(.28,.42,.85),V(-.9,-1.,-.2)),"l":(V(.080,.80*(.8 if kid else 1),.31*k),V(-.42,.36,.85),V(.9,-1.,-.2))}}.get(ci)
        if ci == 17: a,b = V(-.17,.80,.40*k),V(-.060,1.165*(.80 if kid else 1),.215*k); T = a+(b-a)*drink; T[2] += .05*math.sin(math.pi*drink); A = {"r":(T,V(.42,.12+.45*drink,.85-.45*drink),V(-.9,-.8,-.2)),"l":(V(.15,.745,.36*k),V(-.62,-.05,.75),V(.9,-.9,-.3))}
        for sd,(T,h,p) in A.items(): reach(D,pos,sd,T,h/np.linalg.norm(h),p)
        return D,sol()
    lean8 = {}
    for ci_ in (8,9):
        for f_ in range(0,N,4): lean8[ci_] = max(lean8.get(ci_,0.),ride(ci_,f_)[2])
    print("  reach forward",lean8)
    dbg = {}; grips = {}
    for ci in range(NC):
        fr = []
        if ci in (8,9):
            for f in range(N):
                D,pos,_l = ride(ci,f,lean8[ci]); m = np.zeros((len(names),3,4),np.float32)
                for n in names: m[bi[n],:,:3] = D[n]; m[bi[n],:,3] = pos[n]-D[n]@rh[n]
                out.append(m)
            continue
        if ci in (15,16,17):
            for f in range(N):
                D,pos = sit(ci,f); m = np.zeros((len(names),3,4),np.float32)
                for n in names: m[bi[n],:,:3] = D[n]; m[bi[n],:,3] = pos[n]-D[n]@rh[n]
                out.append(m)
                if f == 0: dbg[ci] = {sd: pos["hand_"+sd] for sd in "lr"}
            continue
        for f in range(N):
            t = 2*math.pi*f/N; D = {n: (run if ci == 11 else base)[n][f] for n in names} if ci not in (2,10,12,13,14) else dict(stand); D["f"] = f; D["run"] = ci == 11; D["walk"] = ci not in (2,10,12,13,14)
            if ci == 10:
                sw = ax("z",1.5*math.sin(t))@ax("y",7*math.sin(t))@ax("x",6)
                for n in ("spine_01","spine_02","spine_03","clavicle_l","clavicle_r"): D[n] = sw@D[n]
                D["neck_01"] = ax("y",9*math.sin(t+.6))@ax("x",13); D["head"] = ax("y",16*math.sin(t+.6))@ax("x",20)
            if ci in (12,13,14):
                sw = ax("z",1.1*math.sin(t+ci))@ax("x",.6*math.sin(2*t))@ax("y",(1.5,5,2)[ci-12]*math.sin(t+.4))
                for n in ("spine_01","spine_02","spine_03","clavicle_l","clavicle_r","upperarm_l","lowerarm_l","hand_l","upperarm_r","lowerarm_r","hand_r"): D[n] = sw@D[n]
                nod = max(0.,math.sin(2*t+1.))**3; D["neck_01"] = sw@ax("x",(15,3+3*nod,2+4*nod)[ci-12]); D["head"] = sw@ax("y",(3,9,5)[ci-12]*math.sin(t+.9))@ax("x",(26+1.5*math.sin(t),2+6*nod,1+9*nod)[ci-12])
                D["pelvis"] = ax("z",1.4*math.sin(t+ci))@D["pelvis"]
            if ci == 2:
                k = {"sweep":(6.,14.)}.get(still,(1.2,0)); sw = ax("z",1.2*math.sin(t)) @ ax("x",.8*math.sin(2*t)) @ (ax("y",8*math.sin(t)) @ ax("x",k[1]) if still == "sweep" else I3)
                for n in ("spine_01","spine_02","spine_03","neck_01","clavicle_l","clavicle_r","upperarm_l","lowerarm_l","hand_l","upperarm_r","lowerarm_r","hand_r"): D[n] = sw @ D[n]
                if still == "phone": D["head"] = sw @ ax("x",24+2*math.sin(t)) @ ax("y",5*math.sin(t)); D["neck_01"] = ax("x",12) @ D["neck_01"]; D.update(hold(sw,"r",(-.24,-.93,.26),(.30,.42,.85)))
                elif still == "sweep": D["head"] = sw @ ax("x",16)
                else: D["neck_01"] = ax("y",(16 if idx == 8 else 7)*math.sin(t)) @ D["neck_01"]; D["head"] = ax("y",(34 if idx == 8 else 16)*math.sin(t)) @ ax("x",(-8 if kid else 2)) 
            pos,low = solve(D); fr.append([D,pos,low])
        lows = np.array([x[2] for x in fr]); lows = np.convolve(np.r_[lows[-1:],lows,lows[:1]],[.2,.6,.2],"valid")
        if ci == 11: lows[:] = lows.min()   # both feet leave the ground
        for f,(q,lo) in enumerate(zip(fr,lows)):
            D,pos,_ = q; A = arms(ci,2*math.pi*f/N)
            for sd,v in A.items():
                if isinstance(v[0],str):   # fingers closed round a pole: solve the wrist from the grip
                    RW,wr = grasp(sd,v[1]+V(0,lo,0),v[2],v[3]); reach(D,pos,sd,wr,V(0,.3,.95),v[4]); D["hand_"+sd] = RW; grips.setdefault(ci,[]).append(v[1])
                else: T,h,p = v; reach(D,pos,sd,T+V(0,lo,0),h/np.linalg.norm(h),p)
            if A: q[1] = solve(D)[0]
        dbg[ci] = {sd: np.mean([x[1]["hand_"+sd]-V(0,l,0) for x,l in zip(fr,lows)],0) for sd in "lr"}
        for (D,pos,_),lo in zip(fr,lows):
            m = np.zeros((len(names),3,4),np.float32)
            for n in names: m[bi[n],:,:3] = D[n]; m[bi[n],:,3] = pos[n]-V(0,lo,0)-D[n]@rh[n]
            out.append(m)
    print("CLIPS",idx,"height %.2f shoulder %.2f"%(B["head"][2]+.2 if not kid else B["head"][2]+.17,B["upperarm_l"][2]),"walk %.2f m/s"%(c["stride"]*leg/c["dur"]),{k:{a:b.round(2).tolist() for a,b in v.items()} for k,v in dbg.items() if k in (12,16,17,18)},flush=True)
    return np.array(out,np.float32).astype(np.float16), (kb,cr["dur"],cr["stride"]*leg), [c["dur"],c["stride"]*leg,*np.mean(grips[1],0),*np.mean(grips[5],0)]
