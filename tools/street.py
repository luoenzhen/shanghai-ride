"""Street furniture modelled after photographs of Shanghai pavements: sorting bins in three liveries, a pram, a bamboo broom, a leaf atlas.
Forward is -Y in Blender. Usage: python3 street.py ../site/assets"""
import bpy, math, sys, os, numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector as V, Matrix
from bike import mats, mat, new, tube, lathe, rbox, join
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1]; F = lambda s,b=True: ImageFont.truetype(f"/usr/share/fonts/opentype/noto/NotoSansCJK-{'Bold' if b else 'Regular'}.ttc",s)
def label(ground, title, en, icons):
    im = Image.new("RGB",(256,384),ground); d = ImageDraw.Draw(im); W = (238,240,242); c = (128,78)
    if title == "可回收物":   # three chasing arrows
        for k in range(3):
            a = math.radians(-90+120*k); p = [(c[0]+40*math.cos(a+t),c[1]+2+40*math.sin(a+t)) for t in (math.radians(-38),math.radians(30))]; d.line(p,fill=W,width=12); q = p[1]; u = (p[1][0]-p[0][0],p[1][1]-p[0][1]); L = math.hypot(*u); u = (u[0]/L,u[1]/L); n = (-u[1],u[0]); d.polygon([(q[0]+n[0]*14,q[1]+n[1]*14),(q[0]-n[0]*14,q[1]-n[1]*14),(q[0]+u[0]*18,q[1]+u[1]*18)],fill=W)
    else:   # triangle with an arrow head
        d.polygon([(128,24),(186,124),(70,124)],outline=W,width=13); d.line([(128,62),(128,104)],fill=W,width=11)
    d.text((128,170),title,font=F(50),fill=W,anchor="mm"); d.text((128,206),en,font=F(17),fill=W,anchor="mm")
    for i,n in enumerate(icons): x,y = 26+(i%3)*72,(236+(i//3)*70); d.rounded_rectangle((x,y,x+60,y+58),6,outline=W,width=3); d.text((x+30,y+29),n,font=F(20,False),fill=W,anchor="mm")
    return im
A = Image.new("RGB",(512,512),(120,122,124))
A.paste(label((18,72,150),"可回收物","Recyclable Waste",["纸","塑料","玻璃","金属","衣物"]),(0,0)); A.paste(label((26,27,29),"干垃圾","Residual Waste",["餐盒","纸巾","尘土","烟蒂","袋"]),(256,0))
d = ImageDraw.Draw(A); d.rectangle((0,384,255,511),fill=(150,152,154)); d.text((128,448),"可回收物",font=F(44),fill=(20,60,130),anchor="mm"); d.rectangle((256,384,511,511),fill=(150,152,154)); d.text((384,448),"干垃圾",font=F(44),fill=(30,30,32),anchor="mm"); A.save("/tmp/claude-0/labels.png")
bpy.ops.wm.read_factory_settings(use_empty=True); M = mats()
img = bpy.data.images.load("/tmp/claude-0/labels.png"); lm = bpy.data.materials.new("binlabel"); lm.use_nodes = True; nt = lm.node_tree; t = nt.nodes.new("ShaderNodeTexImage"); t.image = img; nt.links.new(t.outputs[0],nt.nodes["Principled BSDF"].inputs["Base Color"]); nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = .45
def decal(c, w, h, uv, n=1):
    """flat label facing +Y (n=1)"""
    x,y,z = c; o = new("d",[(x+w/2*n,y,z-h/2),(x-w/2*n,y,z-h/2),(x-w/2*n,y,z+h/2),(x+w/2*n,y,z+h/2)],[(0,1,2,3)],lm,False); U = o.data.uv_layers.new(name="UVMap"); u0,v0,u1,v1 = uv
    for l,q in zip(range(4),((u0,v0),(u1,v0),(u1,v1),(u0,v1))): U.data[l].uv = q
    return o
def sorting_bin(name, shell, door, trim):
    """Two-compartment roadside bin, 1.04 m wide: stainless cabinet, two inlets with an ash tray between, a door below each."""
    o = []; W,D,H = 1.04,.40,1.06; f = D/2
    o += [rbox((0,0,.56),(W,D-.02,.92),shell,.012), rbox((0,0,H),(W+.05,D+.07,.035),trim,.012), rbox((0,0,.075),(W-.06,D-.06,.07),M["black"],.004)]
    for s in (1,-1):
        for yy in (1,-1): o.append(rbox((s*(W/2-.018),yy*(f-.012),.56),(.036,.024,.93),trim,.006))
    for yy in (1,-1):   # usable from both sides
        o += [rbox((0,yy*(f-.004),.725),(W-.03,.016,.022),trim,.004), rbox((0,yy*(f-.004),1.01),(W-.03,.016,.05),trim,.004)]
        for s in (1,-1):
            rec = s*yy > 0; x = s*.275
            o += [rbox((x,yy*(f-.006),.41),(.425,.012,.555),door,.006), rbox((x+s*.17,yy*(f+.004),.42),(.016,.012,.075),M["steel"],.003), rbox((x,yy*(f-.012),.862),(.36,.030,.215),M["void"],.05,seg=5)]
            o.append(tube([V((x+math.cos(a)*(.172 if not rec else .092),yy*(f+.004),.862+math.sin(a)*(.082 if not rec else .092))) for a in [2*math.pi*i/28 for i in range(28)]],.0085,trim,8,closed=True))
            if rec: o.append(rbox((x,yy*(f-.004),.862),(.36,.012,.215),M["blue"],.004)); o.append(lathe([(0,.0),(0,.086)],(x,yy*(f+.0035),.862),(0,yy,0),M["void"],32))
            o.append(decal((x,yy*(f+.0025),.42),.27,.405,(0,.25,.5,1) if rec else (.5,.25,1,1),yy))
        o += [rbox((0,yy*(f+.002),.868),(.085,.030,.20),trim,.008), rbox((0,yy*(f+.012),.905),(.055,.020,.045),M["void"],.006)]
    return join(o,name)
M["steel2"] = mat("binsteel",(.50,.49,.47),.34,.85); M["void"] = mat("void",(.006,.006,.007),.9); M["blue"] = mat("binblue",(.02,.10,.34),.4); M["dark"] = mat("bindark",(.030,.033,.038),.42,.3); M["yel"] = mat("binyellow",(.72,.46,.03),.42); M["teal"] = mat("binteal",(.02,.16,.15),.42)
obs = [sorting_bin("bin_a",M["steel2"],M["steel2"],M["steel"]), sorting_bin("bin_b",M["dark"],M["dark"],M["dark"]), sorting_bin("bin_c",M["steel2"],M["teal"],M["steel"])]
# pram: tubular frame, quilted seat, hood, four wheels
fab = mat("pramcloth",(.10,.12,.15),.9); lin = mat("pramlining",(.42,.36,.29),.95); blk = mat("pramblanket",(.62,.55,.46),.95); fr = M["dark"]; o = []
for s in (1,-1):
    x = s*.235
    o += [tube([V((x,.43,1.00)),V((x,.33,.90)),V((x,-.02,.52)),V((x,-.36,.17))],.0115,fr,12,sm=5), tube([V((x,-.06,.56)),V((x,.16,.36)),V((x,.27,.14))],.0105,fr,12,sm=4), tube([V((x,.10,.64)),V((x*1.02,-.16,.66)),V((x*.9,-.32,.62))],.012,M["gum"],10,sm=4)]
    for y,r in ((-.36,.085),(.29,.12)): o += [lathe([(.016*math.cos(a),r-.016+.016*math.sin(a)) for a in [i*2*math.pi/12 for i in range(13)]],(x+s*.02,y,r),(1,0,0),M["rubber"],32), lathe([(-.010,.0),(-.012,r-.03),(.012,r-.03),(.010,0)],(x+s*.02,y,r),(1,0,0),M["steel"],24)]
o += [tube([V((-.235,.43,1.00)),V((-.18,.455,1.012)),V((.18,.455,1.012)),V((.235,.43,1.00))],.0145,M["rubber"],12,sm=4), tube([V((-.235,.29,.13)),V((.235,.29,.13))],.008,fr,8), tube([V((-.235,-.35,.15)),V((.235,-.35,.15))],.008,fr,8), rbox((0,.06,.23),(.40,.42,.10),fab,.03,seg=4)]
seat = [(-.33,.42),(-.20,.46),(-.05,.45),(.06,.47),(.16,.62),(.24,.82),(.27,.90)]; vs,fs = [],[]; n = 13
for y,z in seat:
    for k in range(n): u = -1+2*k/(n-1); vs.append((u*.205,y,z+.10*abs(u)**4))
for i in range(len(seat)-1):
    for k in range(n-1): fs.append((i*n+k,i*n+k+1,(i+1)*n+k+1,(i+1)*n+k))
q = new("seat",vs,fs,fab); m = q.modifiers.new("s","SOLIDIFY"); m.thickness = .035; bpy.context.view_layer.objects.active = q; bpy.ops.object.modifier_apply(modifier="s"); m = q.modifiers.new("b","SUBSURF"); m.levels = 1; bpy.ops.object.modifier_apply(modifier="b"); o.append(q)
vs,fs = [],[]; R_,C = 11,13   # hood with soft pleats
for i in range(R_):
    a = math.radians(-24+88*i/(R_-1)); rr = .315*(1-.028*(i%2))
    for k in range(C): t_ = math.pi*k/(C-1); w = .232*math.cos(t_); h = math.sin(t_)**.6; vs.append((w,.15-math.sin(a)*rr*h*.98+.02,.70+math.cos(a)*rr*h*.98))
for i in range(R_-1):
    for k in range(C-1): fs.append((i*C+k,i*C+k+1,(i+1)*C+k+1,(i+1)*C+k))
q = new("hood",vs,fs,fab); m = q.modifiers.new("s","SOLIDIFY"); m.thickness = .008; bpy.context.view_layer.objects.active = q; bpy.ops.object.modifier_apply(modifier="s"); o.append(q)
b = rbox((0,-.10,.55),(.33,.42,.13),blk,.06,seg=4,sub=1); o.append(b)
for v in b.data.vertices: v.co.z += .10*max(0,(v.co.y+.06))+.012*math.sin(v.co.x*23)*math.sin(v.co.y*19)
o.append(lathe([(-.075,.0),(-.06,.045),(-.02,.072),(.02,.072),(.06,.045),(.075,.0)],(0,.115,.69),(0,-.4,.9),mat("babyhat",(.72,.62,.50),.95),24)); o.append(lathe([(-.055,.0),(-.04,.04),(0,.058),(.04,.04),(.055,0)],(0,.075,.672),(0,-.85,.5),mat("babyskin",(.60,.38,.28),.6),24))
obs.append(join(o,"pram"))
# bamboo broom along +Z: 0 at the tip of the twigs
rng = np.random.default_rng(4); o = [tube([V((0,0,.42)),V((.004,0,1.0)),V((0,.003,1.62))],.0125,mat("bamboo",(.42,.29,.11),.55),9)]; tw = mat("twigs",(.21,.13,.055),.95)
for i in range(70): a = rng.uniform(0,6.28); r = math.sqrt(rng.uniform(0,1)); e = V((math.cos(a)*r*.17,math.sin(a)*r*.055,rng.uniform(0,.10))); o.append(tube([V((math.cos(a)*r*.02,math.sin(a)*r*.02,.60)),V((math.cos(a)*r*.06,math.sin(a)*r*.035,.34)),e],[.0035,.0012],tw,4,sm=2,cap=False))
for z in (.50,.57): o.append(lathe([(-.01,.024),(-.01,.030),(.01,.030),(.01,.024)],(0,0,z),(0,0,1),M["black"],16))
obs.append(join(o,"broom"))
for x in obs: print(x.name,sum(len(p.vertices)-2 for p in x.data.polygons))
bpy.ops.export_scene.gltf(filepath=f"{OUT}/street.glb",export_format="GLB",export_yup=True,export_apply=True,export_image_format="WEBP",export_image_quality=88)
# fallen plane leaves: four on one sheet, colours from photographs of raked-over November pavements
S = 1024; im = np.zeros((S,S,3),np.float32); al = np.zeros((S,S),np.uint8); im[:] = (28,72,120)
def leaf(c, r, a, col, k):
    rg = np.random.default_rng(k); L = [(-118,.60),(-58,.86),(0,1.0),(60,.84),(120,.58)]; P = [(-.05,-.14)]
    for i,(an,l) in enumerate(L):
        l *= rg.uniform(.9,1.06); q0 = math.radians(an+rg.uniform(-6,6))
        for dd,q in ((-24,.52),(-17,.70),(-13,.64),(-8,.82),(0,1.),(8,.80),(13,.63),(17,.71),(24,.52)): P.append((math.sin(q0+math.radians(dd))*l*q,math.cos(q0+math.radians(dd))*l*q))
        if i < 4: tm = math.radians((an+L[i+1][0])/2); P.append((math.sin(tm)*.37,math.cos(tm)*.37))
    P.append((.05,-.14)); ca,sa = math.cos(a),math.sin(a); tr = lambda p: (c[0]+(p[0]*ca-p[1]*sa)*r,c[1]+(p[0]*sa+p[1]*ca)*r); Q = (np.array([tr(p) for p in P])*16).astype(np.int32)
    m = np.zeros((S,S),np.uint8); cv2.fillPoly(m,[Q],255,cv2.LINE_AA,4); s0,s1 = tr((0,-.1)),tr((.10,-.78)); cv2.line(m,tuple(int(v*16) for v in s0),tuple(int(v*16) for v in s1),255,7,cv2.LINE_AA,4)
    g = cv2.GaussianBlur(rg.normal(size=(S,S)).astype(np.float32),(0,0),26); g /= abs(g).max(); g2 = cv2.GaussianBlur(rg.normal(size=(S,S)).astype(np.float32),(0,0),3); g2 /= abs(g2).max(); ed = cv2.GaussianBlur(m,(0,0),22).astype(np.float32)/255
    C = np.array(col,np.float32)*(1+.32*g+.14*g2)[...,None]*(.62+.55*np.clip(ed,0,.8))[...,None]; v = np.zeros((S,S),np.uint8)
    for an,l in L:
        t = math.radians(an); e = tr((math.sin(t)*l*.86,math.cos(t)*l*.86)); cv2.line(v,tuple(int(x*16) for x in tr((0,0))),tuple(int(x*16) for x in e),255,4,cv2.LINE_AA,4)
        for h in (.35,.55,.72):
            for sg in (-1,1): b0 = tr((math.sin(t)*l*h,math.cos(t)*l*h)); b1 = tr((math.sin(t+sg*.42)*l*(h+.17),math.cos(t+sg*.42)*l*(h+.17))); cv2.line(v,tuple(int(x*16) for x in b0),tuple(int(x*16) for x in b1),150,2,cv2.LINE_AA,4)
    C = C*(1+.38*(v/255.)[...,None]); w = (m/255.)[...,None]; im[:] = im*(1-w)+C*w; al[:] = np.maximum(al,m)
for i,(col,a) in enumerate((((38,112,186),.2),((46,150,205),-.3),((34,72,128),.5),((52,128,150),-.15))): leaf((256+512*(i%2),276+512*(i//2)),215,math.pi+a,col,i+1)
cv2.imwrite(f"{OUT}/tex/leaf_fallen.webp",cv2.resize(np.dstack([np.clip(im,0,255).astype(np.uint8),al]),(512,512),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,88])
if "render" in sys.argv:
    for i,x in enumerate(obs): x.location = (i*1.25-2.4,0,0)
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; sc.cycles.samples = 32; sc.cycles.use_denoising = False; sc.render.resolution_x = 1500; sc.render.resolution_y = 560; w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.7,.75,.8,1)
    L = bpy.data.objects.new("L",bpy.data.lights.new("L","SUN")); L.data.energy = 3; L.rotation_euler = (-.8,.4,.3); sc.collection.objects.link(L); cam = bpy.data.objects.new("C",bpy.data.cameras.new("C")); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (1.2,6.6,1.9); cam.data.lens = 40; cam.rotation_euler = (V((.1,0,.62))-cam.location).to_track_quat("-Z","Y").to_euler(); sc.render.filepath = "/home/claude/w/shots/street.png"; bpy.ops.render.render(write_still=True)
