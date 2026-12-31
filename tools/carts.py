"""Street vendors' carts and what riders wear and carry. Original models, drawn after photographs and city-walk videos of Shanghai.
Forward (customer side) is -Y in Blender, up Z, ground at 0. Usage: python3 carts.py ../site/assets [render]"""
import bpy, math, sys, os, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector as V, Matrix
from bike import mats, mat, new, tube, lathe, rbox, join
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1]; F = lambda s: ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",s); Fs = lambda s: ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc",s)
# one sheet of hand-made signs, 4 x 4 cells of 256 x 128, lower half free for menus
A = Image.new("RGB",(1024,1024),(200,200,200)); d = ImageDraw.Draw(A)
def sign(i,bg,fg,t,sub="",serif=False,sz=74):
    x,y = (i%4)*256,(i//4)*128; d.rectangle((x,y,x+255,y+127),fill=bg); d.rectangle((x+5,y+5,x+250,y+122),outline=fg,width=3); f = (Fs if serif else F)(sz)
    while d.textlength(t,font=f) > 228: sz -= 2; f = (Fs if serif else F)(sz)
    d.text((x+128,y+(54 if sub else 62)),t,font=f,fill=fg,anchor="mm")
    if sub: d.text((x+128,y+103),sub,font=F(19),fill=fg,anchor="mm")
sign(0,(178,34,24),(255,236,190),"烤红薯","现烤现卖"); sign(1,(150,20,22),(255,214,120),"冰糖葫芦","老北京风味",True); sign(2,(246,240,226),(70,92,62),"鲜花","一束 ¥ 20",True); sign(3,(58,40,28),(244,232,208),"咖啡","手冲 · 拿铁",True)
sign(4,(250,196,30),(170,24,20),"煎饼果子","加蛋 加肠"); sign(5,(28,120,62),(255,248,220),"新鲜水果","甜过初恋"); sign(6,(255,205,40),(60,40,20),"外卖"); sign(7,(28,118,205),(245,250,255),"外卖"); sign(8,(30,30,33),(240,240,240),"外卖")
def menu(x,y,w,h,bg,fg,title,rows):
    d.rectangle((x,y,x+w-1,y+h-1),fill=bg); d.text((x+w/2,y+34),title,font=F(34),fill=fg,anchor="mm")
    for k,(a,b) in enumerate(rows): yy = y+82+k*38; d.text((x+16,yy),a,font=F(25),fill=fg,anchor="lm"); d.text((x+w-16,yy),b,font=F(25),fill=fg,anchor="rm")
menu(0,512,256,320,(34,38,36),(238,232,214),"今日菜单",[("美式","¥15"),("拿铁","¥18"),("手冲","¥22"),("桂花拿铁","¥20"),("热可可","¥16")]); menu(256,512,256,320,(178,30,22),(255,232,150),"煎饼果子",[("原味","¥8"),("加蛋","¥2"),("加肠","¥3"),("里脊","¥5"),("豆浆","¥3")]); menu(512,512,256,320,(250,246,236),(120,40,30),"糖葫芦",[("山楂","¥8"),("草莓","¥12"),("青提","¥12"),("山药豆","¥8"),("橘子","¥10")])
A.save("/tmp/claude-0/signs.png")
bpy.ops.wm.read_factory_settings(use_empty=True); M = mats(); img = bpy.data.images.load("/tmp/claude-0/signs.png"); lm = bpy.data.materials.new("cartsign"); lm.use_nodes = True; nt = lm.node_tree; t = nt.nodes.new("ShaderNodeTexImage"); t.image = img; nt.links.new(t.outputs[0],nt.nodes["Principled BSDF"].inputs["Base Color"])
for n,c,r,m in (("cwood",(.36,.20,.095),.6,0),("cdark",(.13,.065,.035),.6,0),("cred",(.42,.035,.025),.45,0),("cblue",(.035,.15,.42),.5,.1),("cyel",(.75,.45,.02),.45,0),("csteel",(.55,.55,.54),.32,.85),("cglass",(.60,.68,.68),.06,0),("ccream",(.70,.62,.47),.85,0),("crust",(.17,.085,.05),.75,.3),("cember",(.8,.18,.02),.6,0),("cgreen",(.06,.18,.05),.8,0),("cwhite",(.72,.71,.68),.6,0),("cbulb",(1.,.78,.45),.4,0),("cgrey",(.09,.095,.10),.7,0),("straw",(.45,.32,.13),.95,0)): M[n] = mat(n,c,r,m)
S = lambda n,c,r=.5: M.setdefault(n,mat(n,c,r)); rng = np.random.default_rng(11); I3 = Matrix.Identity(3)
def plate(c,w,h,cell,yaw=0.,tilt=0.,uv=None):
    """flat sign centred at c; yaw 0 faces the customer (-Y)"""
    R = Matrix.Rotation(yaw,3,"Z")@Matrix.Rotation(tilt,3,"X"); P = [V(c)+R@V((x*w/2,0,z*h/2)) for x,z in ((-1,-1),(1,-1),(1,1),(-1,1))]; o = new("s",P,[(0,1,2,3)],lm,False); u = o.data.uv_layers.new(name="UVMap"); u0,v0,u1,v1 = uv or ((cell%4)/4+.003,1-(cell//4+1)/8+.003,(cell%4+1)/4-.003,1-(cell//4)/8-.003)
    for i,q in enumerate(((u0,v0),(u1,v0),(u1,v1),(u0,v1))): u.data[i].uv = q
    return o
def wheel(c,r,w=.022,spokes=12): 
    o = [lathe([(w*math.cos(a),r-w+w*math.sin(a)) for a in [i*2*math.pi/10 for i in range(11)]],c,(1,0,0),M["rubber"],40), lathe([(-.03,0),(-.03,.022),(.03,.022),(.03,0)],c,(1,0,0),M["csteel"],14), lathe([(-.010,r-w*1.9),(-.010,r-w*1.4),(.010,r-w*1.4),(.010,r-w*1.9)],c,(1,0,0),M["csteel"],36)]
    for i in range(spokes): a = 2*math.pi*i/spokes; o.append(tube([V(c),V(c)+V((0,math.cos(a)*(r-w*1.6),math.sin(a)*(r-w*1.6)))],.0028,M["csteel"],4,cap=False))
    return o
def trike(paint, bed=(1.0,1.35), z=.62):
    """Pedal/electric cargo tricycle seen side-on to the customer: bed at the origin, the front half with saddle and bars on +X."""
    W,L = bed; o = []; X = L/2
    o += [rbox((0,0,z-.03),(L,W,.05),paint,.01), tube([V((-X,-W*.32,z-.10)),V((X+.10,-W*.10,z-.12)),V((X+.55,0,.50))],.022,paint,10,sm=5), tube([V((-X,W*.32,z-.10)),V((X+.10,W*.10,z-.12)),V((X+.55,0,.50))],.022,paint,10,sm=5)]
    for s in (1,-1): o += [x for x in turnz(wheel((0,0,0),.31),-.28,s*(W/2+.05),.31)]
    o += turnz(wheel((0,0,0),.31),X+.98,0,.31); o += [tube([V((X+.98,-.05,.31)),V((X+.84,-.045,.72)),V((X+.82,0,.80))],.012,paint,8,sm=4), tube([V((X+.98,.05,.31)),V((X+.84,.045,.72)),V((X+.82,0,.80))],.012,paint,8,sm=4), tube([V((X+.82,0,.78)),V((X+.74,0,1.02))],.015,M["csteel"],8), tube([V((X+.60,-.30,1.06)),V((X+.74,-.14,1.03)),V((X+.74,.14,1.03)),V((X+.60,.30,1.06))],.012,M["csteel"],8,sm=4), tube([V((X+.55,0,.50)),V((X+.84,0,.70))],.022,paint,8), tube([V((X+.36,0,.44)),V((X+.28,0,.86))],.014,M["csteel"],8), rbox((X+.27,0,.89),(.25,.17,.06),M["cgrey"],.025)]
    for s in (1,-1): o.append(tube([V((X+.64,s*.23,1.052)),V((X+.585,s*.31,1.063))],.018,M["rubber"],8))
    return o
def turnz(obs,x,y,z):
    """wheels are built with their axle on X; turn the axle to Y and move"""
    for o in obs: o.data.transform(Matrix.Translation((x,y,z))@Matrix.Rotation(math.pi/2,4,"Z"))
    return obs
def blob(c,r,m,sq=(1,1,1),seg=10):
    o = lathe([(math.cos(a)*r*-1,math.sin(a)*r) for a in [math.pi*i/6 for i in range(7)]],(0,0,0),(0,0,1),m,seg); o.data.transform(Matrix.Translation(V(c))@Matrix.Rotation(rng.uniform(0,6),4,"Z")@Matrix.Diagonal((*sq,1))); return o
def bulb(c): return [blob(c,.045,M["cbulb"]), tube([V(c)+V((0,0,.04)),V(c)+V((0,0,.12))],.012,M["cgrey"],6)]
def posts(x,y,z0,z1,m,r=.018): return [tube([V((a*x,b*y,z0)),V((a*x,b*y,z1))],r,m,8) for a in (1,-1) for b in (1,-1)]
C = []
# 1 roasted sweet potatoes: an oil drum on a green tricycle
o = trike(M["cgreen"],(.92,1.20)); P_ = S("potato",(.27,.075,.05),.85); P2 = S("flesh",(.72,.32,.05),.8)
o += [rbox((0,s*.45,.74),(1.20,.03,.22),M["cgreen"],.006) for s in (1,-1)]+[lathe([(0,.0),(0,.30),(.02,.31),(.27,.30),(.29,.315),(.31,.30),(.56,.30),(.58,.315),(.60,.30),(.74,.30),(.745,.28),(.74,.0)],(-.20,0,.64),(0,0,1),M["crust"],36), rbox((-.20,-.297,.80),(.20,.02,.16),M["cember"],.01), tube([V((-.42,.18,1.36)),V((-.42,.18,2.02))],.05,M["crust"],12)]
for i in range(26): a = rng.uniform(0,6.28); r = math.sqrt(rng.uniform(0,1))*.23; o.append(blob((-.20+math.cos(a)*r,math.sin(a)*r,1.41+rng.uniform(0,.07)),.052,P2 if i%6 == 0 else P_,(1.75,.95,.85)))
for i in range(12): o.append(blob((.34+rng.uniform(-.16,.18),rng.uniform(-.3,.3),.70+rng.uniform(0,.12)),.055,P_,(1.7,1,.9)))
o += [plate((-.05,-.474,.76),1.1,.0001,0)]; o += [tube([V((.45,-.42,.64)),V((.45,-.42,1.86))],.014,M["csteel"],8), rbox((.45,-.42,1.82),(.62,.02,.32),M["cred"],.004), plate((.45,-.432,1.82),.60,.30,0), plate((.45,-.408,1.82),.60,.30,0,math.pi)]+bulb((-.05,-.30,1.95))+[tube([V((-.42,.18,2.0)),V((-.05,-.30,2.07))],.007,M["cgrey"],5)]
C.append(join(o,"cart_potato"))
# 2 candied fruit: red lacquer cart, tiled roof, glass case
o = [rbox((0,0,.62),(1.45,.72,.52),M["cred"],.012), rbox((0,0,.90),(1.52,.80,.035),M["cwood"],.008), rbox((0,-.362,.62),(1.25,.012,.36),S("gold",(.62,.40,.10),.4),.004), rbox((0,-.370,.62),(1.19,.012,.31),M["cred"],.004)]+posts(.70,.34,.90,1.92,M["cred"],.024)
for s in (1,-1): o += turnz(wheel((0,0,0),.36,.022,10),-.38,s*.41,.36)
o += [tube([V((.62,-.22,.36)),V((.62,-.22,.06))],.02,M["cred"],8),tube([V((.62,.22,.36)),V((.62,.22,.06))],.02,M["cred"],8)]
for k in range(5):
    z = 1.90+.06*k; o.append(rbox((0,0,z+.02),(1.78-.30*k*.55,1.02-.20*k,.035),S("rooftile",(.10,.06,.05),.8),.008))
for i in range(24): x = -.86+i*.075; o += [tube([V((x,-.52,1.915)),V((x*.93,-.10,2.17))],.017,S("rooftile",(.10,.06,.05),.8),6),tube([V((x,.52,1.915)),V((x*.93,.10,2.17))],.017,S("rooftile",(.10,.06,.05),.8),6)]
o += [rbox((0,0,2.20),(1.66,.10,.09),M["cred"],.02), rbox((0,-.44,1.80),(1.36,.03,.24),M["cdark"],.004), plate((0,-.458,1.80),.92,.23,1)]
hw = S("haw",(.50,.018,.014),.16); sb = S("strawberry",(.55,.05,.03),.2); gp = S("grape",(.30,.42,.10),.2); og = S("mandarin",(.75,.28,.03),.25)
for i in range(22):
    x = -.62+i*.059; m = (hw,hw,sb,gp,og)[i%5]; tl = rng.uniform(-.05,.05); o.append(tube([V((x,.10+tl,.92)),V((x,.02+tl,1.42))],.0035,M["cwood"],4))
    for k in range(6): o.append(blob((x,.085+tl-.012*k,1.05+k*.062),.030,m,(1,1,.95),8))
o += [rbox((0,-.12,.955),(1.36,.42,.07),M["csteel"],.01)]
for i in range(13):
    x = -.60+i*.10; m = (hw,sb,og)[i%3]
    for k in range(5): o.append(blob((x,-.29+k*.066,1.01),.028,m,(1,1,.95),8))
gl = rbox((0,-.345,1.30),(1.36,.008,.76),M["cglass"],.002); C2 = [gl]; o += bulb((-.45,-.05,1.76))+bulb((.45,-.05,1.76))
o += [plate((.735,0,1.30),.34,.42,0,math.pi/2,0,(.503,.19,.747,.497))]; C.append(join(o,"cart_haws"))
# 3 flowers: wooden tricycle with buckets
o = trike(M["cdark"],(.95,1.35)); o += [rbox((0,s*.46,.78),(1.36,.03,.30),M["cwood"],.006) for s in (1,-1)]+[rbox((s*.67,0,.78),(.03,.92,.30),M["cwood"],.006) for s in (1,-1)]+[rbox((0,.20,.92),(1.30,.50,.03),M["cwood"],.006)]
cols = [S("fl_pink",(.75,.22,.32),.8),S("fl_white",(.80,.78,.72),.8),S("fl_yel",(.82,.58,.05),.8),S("fl_red",(.55,.02,.04),.7),S("fl_blue",(.30,.30,.62),.8),S("fl_peach",(.82,.45,.28),.8)]
for r_,(y,z0) in enumerate(((-.24,.66),(.22,.94))):
    for i in range(5):
        x = -.54+i*.27; m = cols[(i+r_*2)%6]; o.append(lathe([(0,0),(0,.085),(.24,.115),(.245,.105),(.20,.0)],(x,y,z0),(0,0,1),(M["csteel"],M["cwhite"],M["cgreen"])[(i+r_)%3],18))
        for k in range(16):
            a = rng.uniform(0,6.28); rr = math.sqrt(rng.uniform(0,1))*.15; h = z0+.42+rng.uniform(-.05,.10)-rr*.4; q = (x+math.cos(a)*rr,y+math.sin(a)*rr,h); o.append(tube([V((x+math.cos(a)*rr*.3,y+math.sin(a)*rr*.3,z0+.15)),V(q)],.004,M["cgreen"],4,cap=False)); o.append(blob(q,rng.uniform(.026,.042),m,(1,1,.75),7))
            if k%3 == 0: o.append(blob((q[0]+.03,q[1],h-.09),.045,M["cgreen"],(1.1,.5,.8),6))
o += [plate((-.35,-.482,.78),.44,.22,2)]; o += [tube([V((-.66,-.44,.62)),V((-.66,-.44,1.95))],.012,M["cwood"],8),tube([V((-.66,.44,.62)),V((-.66,.44,1.95))],.012,M["cwood"],8),tube([V((.66,-.44,.62)),V((.66,-.44,1.95))],.012,M["cwood"],8),tube([V((.66,.44,.62)),V((.66,.44,1.95))],.012,M["cwood"],8)]
def canopy(w,dp,z,m1,m2,n=10,drop=.16):
    q = []
    for i in range(n):
        x0 = -w/2+w*i/n; x1 = x0+w/n; m = m1 if i%2 == 0 else m2; vs = [(x0,-dp/2-.1,z-.14),(x1,-dp/2-.1,z-.14),(x1,0,z+.07),(x0,0,z+.07),(x1,dp/2+.1,z-.14),(x0,dp/2+.1,z-.14),(x0,-dp/2-.1,z-.14-drop),(x0+w/n/2,-dp/2-.1,z-.17-drop),(x1,-dp/2-.1,z-.14-drop)]; q.append(new("cn",vs,[(0,1,2,3),(3,2,4,5),(6,7,8,1,0)],m,False))
    return q
o += canopy(1.5,1.0,2.02,M["ccream"],S("sage",(.24,.33,.22),.9)); C.append(join(o,"cart_flowers"))
# 4 coffee: honey-coloured wooden box trike with awning, machine, grinder and cups
o = trike(M["cgrey"],(.95,1.45)); o += [rbox((0,0,.86),(1.45,.92,.50),M["cwood"],.012), rbox((0,-.05,1.125),(1.58,1.06,.035),M["cdark"],.008)]+[rbox((-.60+i*.30,-.465,.86),(.012,.006,.46),M["cdark"],.001) for i in range(5)]
o += [rbox((-.32,.16,1.36),(.52,.36,.40),M["csteel"],.03), rbox((-.32,-.03,1.27),(.46,.05,.04),M["cgrey"],.006), rbox((-.32,.16,1.58),(.50,.34,.03),M["cgrey"],.006)]+[tube([V((-.44+k*.24,-.05,1.27)),V((-.44+k*.24,-.21,1.25))],.014,M["cdark"],8) for k in (0,1)]
for k in range(9): o.append(lathe([(0,0),(0,.026),(.075,.034),(.078,.030),(.01,.02)],(-.50+(k%5)*.085,.16+(k//5)*.09,1.60),(0,0,1),M["cwhite"],12))
o += [lathe([(0,.07),(.16,.075),(.17,.04),(.24,.04),(.26,.09),(.40,.10),(.41,0)],(.18,.18,1.14),(0,0,1),M["cgrey"],20)]+[lathe([(0,.045),(.13,.05),(.15,.03),(.16,.03)],(.40+k*.12,.20,1.14),(0,0,1),(M["cglass"],M["cdark"],M["ccream"])[k],14) for k in range(3)]
o += [rbox((.42,-.28,1.20),(.36,.26,.12),M["cwood"],.008)]+[blob((.30+.08*(k%4),-.34+.10*(k//4),1.28),.036,S("pastry",(.52,.27,.08),.7),(1.4,1,.7),8) for k in range(8)]
o += posts(.70,.44,1.12,2.12,M["cdark"],.014)+canopy(1.62,1.06,2.18,M["ccream"],M["cdark"],9)+[plate((-.05,-.468,.86),.62,.31,3)]+bulb((-.3,-.3,1.96))+bulb((.3,-.3,1.96))
o += [rbox((1.02,-.62,.50),(.44,.03,.86),M["cwood"],.006,rot=Matrix.Rotation(.16,3,"X")), plate((1.02,-.640,.52),.38,.66,0,0,.16,(.003,.19,.247,.497))]; C.append(join(o,"cart_coffee"))
# 5 savoury pancakes: blue three-wheeler, steel counter, glass, yellow banners, griddle
o = trike(M["cblue"],(1.05,1.55),.56); o += [rbox((0,s*.51,.70),(1.55,.035,.28),M["cblue"],.006) for s in (1,-1)]+[rbox((0,0,.98),(1.50,.92,.07),M["csteel"],.008), rbox((0,.05,.78),(1.42,.80,.34),M["csteel"],.008)]+posts(.73,.44,1.0,2.06,M["csteel"],.014)+[rbox((0,-.02,2.09),(1.68,1.14,.035),M["csteel"],.006,rot=Matrix.Rotation(-.05,3,"X"))]
o += [rbox((0,-.475,1.92),(1.50,.02,.30),M["cyel"],.004), plate((0,-.488,1.92),.66,.29,4), plate((-.54,-.488,1.92),.38,.24,4), plate((.54,-.488,1.92),.38,.24,4)]+[rbox((s*.745,0,1.92),(.02,.88,.30),M["cyel"],.004) for s in (1,-1)]+[plate((-.757,0,1.92),.60,.28,4,-math.pi/2),plate((.757,0,1.92),.60,.28,4,math.pi/2)]
o += [lathe([(0,0),(0,.22),(.05,.23),(.055,.21),(.05,0)],(-.34,-.02,1.02),(0,0,1),M["cgrey"],32), lathe([(0,0),(0,.185),(.006,.18),(.007,0)],(-.34,-.02,1.072),(0,0,1),S("crepe",(.66,.42,.15),.8),28), rbox((-.30,-.02,1.084),(.20,.10,.012),S("egg",(.80,.55,.08),.6),.004)]
for k in range(6): o.append(rbox((.12+.17*(k%3),-.10+.24*(k//3),1.05),(.15,.21,.07),M["csteel"],.006)); o.append(rbox((.12+.17*(k%3),-.10+.24*(k//3),1.085),(.12,.18,.02),(M["cgreen"],S("sauce",(.25,.03,.015),.4),S("egg",(.80,.55,.08),.6),M["ccream"],S("pastry",(.52,.27,.08),.7),S("haw",(.50,.018,.014),.16))[k],.006))
o += [lathe([(0,.0),(0,.024),(.13,.024),(.15,.008),(.19,.006)],(.64,-.28+k*.09,1.02),(0,0,1),(S("sauce",(.25,.03,.015),.4),M["cyel"],M["cdark"])[k],10) for k in range(3)]+[lathe([(0,0),(0,.10),(.26,.10),(.27,0)],(.58,.24,1.02),(0,0,1),M["csteel"],18)]+bulb((-.3,0,1.86))+bulb((.35,0,1.86))+[plate((0,-.532,.70),.0001,.0001,4)]+[plate((-.62,-.482,1.30),.30,.44,0,0,0,(.253,.19,.497,.497))]
C.append(join(o,"cart_pancake"))
# 6 fruit: blue barrow with stepped crates
o = trike(M["cblue"],(1.10,1.60),.58); fr = [S("orange",(.78,.30,.02),.5),S("apple",(.45,.03,.03),.3),S("pear",(.62,.58,.20),.5),S("dragon",(.55,.05,.18),.5),S("grapes",(.12,.03,.14),.35),S("mango",(.80,.48,.05),.4)]
for r_ in range(3):
    for i in range(4):
        x = -.60+i*.40; y = -.38+r_*.36; z = .62+r_*.13; o += [rbox((x,y,z+.07),(.38,.34,.14),M["cwhite"] if (i+r_)%2 else M["cwood"],.006)]
        m = fr[(i+r_*2)%6]
        for a in range(4):
            for b in range(3): o.append(blob((x-.135+a*.09+rng.uniform(-.01,.01),y-.10+b*.10+rng.uniform(-.01,.01),z+.155+rng.uniform(0,.025)),.047,m,(1,1,.94),8))
        for a in range(4): o.append(blob((x-.09+a*.062,y+rng.uniform(-.05,.05),z+.225),.045,m,(1,1,.94),8))
o += [tube([V((-.76,.50,.6)),V((-.76,.50,2.12))],.014,M["csteel"],8),tube([V((.76,.50,.6)),V((.76,.50,2.12))],.014,M["csteel"],8)]
um = []; n = 8
for i in range(n): a,b = 2*math.pi*i/n,2*math.pi*(i+1)/n; R_ = 1.18; um.append(new("u",[(0,.05,2.52),(math.cos(a)*R_*.55,.05+math.sin(a)*R_*.55,2.40),(math.cos(b)*R_*.55,.05+math.sin(b)*R_*.55,2.40),(math.cos(a)*R_,.05+math.sin(a)*R_,2.10),(math.cos(b)*R_,.05+math.sin(b)*R_,2.10),(math.cos(b)*R_,.05+math.sin(b)*R_,1.98),(math.cos(a)*R_,.05+math.sin(a)*R_,1.98)],[(0,1,2),(1,3,4,2),(3,6,5,4)],(M["cred"],M["cyel"],M["cblue"],M["cgreen"])[i%4],False))
o += um+[tube([V((0,.05,.7)),V((0,.05,2.52))],.018,M["csteel"],8), plate((-.35,-.566,.66),.62,.22,5), plate((.40,-.566,.66),.56,.22,5)]+bulb((.0,-.30,1.95)); C.append(join(o,"cart_fruit"))
# 7 balloons on a hand cart
o = [rbox((0,0,.42),(.60,.42,.40),M["cwhite"],.02)]
for s in (1,-1): o += turnz(wheel((0,0,0),.13,.02,6),-.10,s*.24,.13)
o += [tube([V((-.28,0,.55)),V((-.46,0,1.02))],.012,M["csteel"],8)]; bc = [S("bal_red",(.62,.02,.03),.18),S("bal_pink",(.80,.32,.45),.18),S("bal_yel",(.85,.60,.04),.18),S("bal_blue",(.05,.28,.68),.18),S("bal_wht",(.80,.80,.80),.18),S("bal_grn",(.12,.50,.24),.18),S("bal_vio",(.36,.14,.55),.18)]
for i in range(26):
    a = rng.uniform(0,6.28); u = rng.uniform(-.75,1); rr = math.sqrt(1-u*u*.9)*.50; c = V((math.cos(a)*rr,math.sin(a)*rr,2.52+u*.50)); r = rng.uniform(.125,.165); b = lathe([(-1.32*r,.004),(-1.22*r,.018),(-1.05*r,.30*r),(-.75*r,.66*r),(-.35*r,.93*r),(.05*r,1.*r),(.45*r,.90*r),(.75*r,.66*r),(.95*r,.32*r),(1.*r,0)],c,(math.cos(a)*rr*.5,math.sin(a)*rr*.5,1),bc[i%7],16); o += [b,tube([V((0,0,.62)),V((c.x*.25,c.y*.25,1.5)),c-V((0,0,1.3*r))],.0018,M["cwhite"],3,sm=3,cap=False)]
C.append(join(o,"cart_balloons"))
# riders: helmet (unit: half width, half depth, height = 1), delivery box, poncho
hm = mat("helmet",(1,1,1),.25); o = []
vs,fs = [],[]; n = 28; prof = [(1.16,-.34),(1.17,-.10),(1.16,.12),(1.10,.45),(.95,.78),(.70,1.02),(.38,1.15),(0,1.19)]
for r,z in prof:
    for i in range(n): a = 2*math.pi*i/n; fz = z-(.42 if z < 0 and math.sin(a) > .1 else 0)*max(0,math.sin(a)); vs.append((math.cos(a)*r,math.sin(a)*r*1.02,fz))
for i in range(len(prof)-1):
    for j in range(n): l = (j+1)%n; fs.append((i*n+j,i*n+l,(i+1)*n+l,(i+1)*n+j))
q = new("h",vs,fs,hm); o.append(q); o.append(tube([V((math.cos(a)*1.175,math.sin(a)*1.19,-.32-(.42*max(0,math.sin(a)) if math.sin(a) > .1 else 0))) for a in [2*math.pi*i/32 for i in range(32)]],.045,M["cgrey"],6,closed=True)); vz = []
for z,rr in ((.62,1.12),(.02,1.27)): vz += [(math.cos(a)*rr*.96,math.sin(a)*rr*1.06,z) for a in [math.pi*(1.10+.80*i/14) for i in range(15)]]
o.append(new("vz",vz,[(i,i+1,16+i,15+i) for i in range(14)],mat("visor",(.03,.035,.04),.08))); C.append(join(o,"helmet"))
bx = mat("dbox",(1,1,1),.7); o = [rbox((0,.66,1.03),(.44,.42,.44),bx,.02), rbox((0,.66,1.262),(.46,.44,.03),M["cgrey"],.01), rbox((0,.66,.805),(.40,.44,.02),M["cgrey"],.004)]; C.append(join(o,"dbox"))
o = [plate((0,.876,1.03),.36,.20,6,math.pi)]; C.append(join(o,"dlabel_y")); C.append(join([plate((0,.876,1.03),.36,.20,7,math.pi)],"dlabel_b"))
vs,fs = [],[]; n = 40; pr = [(1.44,.085,.095,.17),(1.39,.15,.14,.165),(1.325,.27,.20,.13),(1.20,.345,.40,.02),(1.06,.40,.55,-.10),(.90,.43,.60,-.12),(.72,.45,.61,-.11),(.56,.47,.62,-.10)]
for k,(z,a_,b_,cy) in enumerate(pr):
    for i in range(n): a = 2*math.pi*i/n; w = 1+.035*k/7*math.sin(a*9+k*.5)+.02*k/7*math.sin(a*17); fz = z+(.06*max(0,-math.sin(a)) if k > 4 else 0); vs.append((math.cos(a)*a_*w,cy+math.sin(a)*b_*w,fz))
for i in range(len(pr)-1):
    for j in range(n): l = (j+1)%n; fs.append((i*n+j,i*n+l,(i+1)*n+l,(i+1)*n+j))
C.append(join([new("p",vs,fs,mat("poncho",(1,1,1),.35))],"poncho"))
for x in C: print(x.name,sum(len(p.vertices)-2 for p in x.data.polygons))
# far versions of the two vehicles
def lod(path,name,ratio):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=path); obs = [x for x in bpy.data.objects if x not in before and x.type == "MESH"]
    for x in bpy.context.selected_objects: x.select_set(False)
    for x in obs: x.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM"); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); bpy.ops.object.join(); o = bpy.context.object; m = o.modifiers.new("d","DECIMATE"); m.ratio = ratio; bpy.ops.object.modifier_apply(modifier="d"); o.data.validate(); o.name = name; o.data.name = name; print(name,len(o.data.polygons)); return o
C += [lod("../site/assets/bike.glb","bike_lo",.10), lod("../site/assets/ebike.glb","ebike_lo",.10)]
gl.name = "haws_glass"; C.append(gl)
for x in list(bpy.data.objects):
    if x not in C: bpy.data.objects.remove(x)
bpy.ops.export_scene.gltf(filepath=f"{OUT}/carts.glb",export_format="GLB",export_yup=True,export_apply=True,export_image_format="WEBP",export_image_quality=88)
import gzip; b = open(f"{OUT}/carts.glb","rb").read(); open(f"{OUT}/carts.bin","wb").write(gzip.compress(b,9)); os.remove(f"{OUT}/carts.glb"); print("carts.bin",os.path.getsize(f"{OUT}/carts.bin"))
if "render" in sys.argv:
    for i,x in enumerate(C): x.location = ((i%6)*2.7-6.6,-(i//6)*-3.2,0)
    gl.location = C[1].location; sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.render.resolution_x = 1800; sc.render.resolution_y = 860; w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.7,.75,.8,1)
    L = bpy.data.objects.new("L",bpy.data.lights.new("L","SUN")); L.data.energy = 3; L.rotation_euler = (.8,.4,.3); sc.collection.objects.link(L); cam = bpy.data.objects.new("C",bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (1.2,-13,6); cam.data.lens = 34; cam.rotation_euler = (V((.4,1.2,.7))-cam.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath = "/home/claude/w/shots/carts.png"; bpy.ops.render.render(write_still=True)
