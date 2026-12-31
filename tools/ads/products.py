# still-life products for the advertising panels (original models, Cycles)
import bpy, math, sys, numpy as np
from mathutils import Vector as V
OUT="/home/claude/w/adimg/"; import os; os.makedirs(OUT,exist_ok=True)
def reset(bg,top=None):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine="CYCLES"; sc.cycles.samples=110; sc.cycles.use_denoising=False; sc.render.resolution_x=480; sc.render.resolution_y=720; sc.view_settings.view_transform="AgX"; w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.9,.92,1,1); w.node_tree.nodes["Background"].inputs[1].default_value=.45
    m=mat("bg",bg,.8); n=40; vs=[]; fs=[]
    prof=[(-6,0),(1.2,0)]+[(1.2+1.0*math.sin(a),1.0-1.0*math.cos(a)) for a in [math.pi/2*i/10 for i in range(1,11)]]+[(2.2,8)]
    for y,z in prof: vs+=[(-8,y,z),(8,y,z)]
    for i in range(len(prof)-1): fs.append((2*i,2*i+1,2*i+3,2*i+2))
    o=mesh("bg",vs,fs,m); 
    for L,e,s,p in ((( -2.6,-2.2,3.4),150,1.8,(0,0,.5)),((2.8,-1.2,2.0),60,1.2,(0,0,.6)),((.6,1.0,3.2),70,.8,(0,0,.6))):
        l=bpy.data.lights.new("l","AREA"); l.energy=e; l.size=s; q=bpy.data.objects.new("l",l); q.location=L; q.rotation_euler=(V(p)-V(L)).to_track_quat("-Z","Y").to_euler(); sc.collection.objects.link(q)
def mat(n,c,r=.5,met=0,tr=0,ior=1.45,em=0,coat=0,sss=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value=(*c,1); b.inputs["Roughness"].default_value=r; b.inputs["Metallic"].default_value=met; b.inputs["Transmission Weight"].default_value=tr; b.inputs["IOR"].default_value=ior; b.inputs["Coat Weight"].default_value=coat; b.inputs["Subsurface Weight"].default_value=sss; b.inputs["Subsurface Radius"].default_value=(.06,.02,.01)
    if em: b.inputs["Emission Color"].default_value=(*c,1); b.inputs["Emission Strength"].default_value=em
    return m
def mesh(n,vs,fs,m,sm=True):
    d=bpy.data.meshes.new(n); d.from_pydata(vs,[],fs); d.update(); o=bpy.data.objects.new(n,d); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m)
    if sm: d.shade_smooth()
    return o
def lathe(pr,m,c=(0,0,0),n=96,rib=0,ang=None):
    vs=[];fs=[]
    for r,z in pr:
        for i in range(n): a=2*math.pi*i/n; k=1+(rib*math.cos(a*24) if rib else 0); vs.append((c[0]+math.cos(a)*r*k,c[1]+math.sin(a)*r*k,c[2]+z))
    for i in range(len(pr)-1):
        for j in range(n): l=(j+1)%n; fs.append((i*n+j,i*n+l,(i+1)*n+l,(i+1)*n+j))
    return mesh("l",vs,fs,m)
def box(c,s,m,bev=.02,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=c,rotation=rot); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); b=o.modifiers.new("b","BEVEL"); b.width=bev; b.segments=5; o.data.materials.append(m); o.data.shade_smooth(); return o
def ball(c,r,m,s=(1,1,1),d=3): bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=d,radius=r,location=c); o=bpy.context.object; o.scale=s; o.data.materials.append(m); o.data.shade_smooth(); return o
def cam(p,t,lens=70,f=3.5,res=None):
    c=bpy.data.cameras.new("c"); o=bpy.data.objects.new("c",c); o.location=p; o.rotation_euler=(V(t)-V(p)).to_track_quat("-Z","Y").to_euler(); c.lens=lens; c.dof.use_dof=True; c.dof.focus_distance=(V(t)-V(p)).length; c.dof.aperture_fstop=f*.1; bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera=o
def go(n):
    s=bpy.context.scene; s.render.filepath=OUT+n+".png"; bpy.ops.render.render(write_still=True); print("DONE",n,flush=True)
rng=np.random.default_rng(3)
def coffee():
    reset((.55,.27,.08)); gl=mat("g",(1,1,1),.02,0,1); cf=mat("c",(.16,.06,.02),.25,coat=.5); mk=mat("m",(.80,.62,.42),.5,sss=.3); 
    lathe([(0,0),(.30,0),(.33,.02),(.349,.45)],mat('c2',(.20,.075,.025),.06,coat=1)); lathe([(.349,.45),(.363,.80)],mat('m2',(.80,.60,.40),.07,coat=1,sss=.2)); lathe([(.363,.80),(.37,.95),(.355,.95),(.35,.82)],gl); lathe([(.35,.80),(.30,.83),(0,.835)],mk)
    gd=mat("gold",(.95,.55,.04),.6); lf=mat("lf",(.05,.16,.03),.5)
    for i in range(90): a=rng.uniform(0,6.3); r=.29*math.sqrt(rng.uniform(0,1)); ball((r*math.cos(a),r*math.sin(a),.845),.013,gd,(1,1,.6),1)
    for i in range(160):
        a=rng.uniform(0,6.3); r=rng.uniform(.45,1.5); x,y=r*math.cos(a),r*math.sin(a)*.8-.1; [ball((x+.022*math.cos(k*1.57),y+.022*math.sin(k*1.57),.012),.016,gd,(1,1,.6),1) for k in range(4)]
    for i in range(9): a=rng.uniform(0,6.3); r=rng.uniform(.55,1.2); o=ball((r*math.cos(a),r*math.sin(a),.02),.13,lf,(1,.38,.06),2); o.rotation_euler=(0,.1,rng.uniform(0,6))
    cam((0,-4.2,1.9),(0,0,.72),58); go("coffee")
def milktea():
    reset((.86,.55,.50)); gl=mat("g",(1,1,1),.03,0,1,1.3); tea=mat("t",(.55,.29,.13),.35,sss=.4); pl=mat("p",(.015,.006,.004),.12,coat=1); st=mat("s",(.75,.06,.08),.3); ice=mat("i",(1,1,1),.05,0,1,1.31)
    lathe([(0,0),(.27,0),(.29,.02),(.355,1.0)],mat('t2',(.62,.36,.18),.07,coat=1,sss=.15)); lathe([(.355,1.0),(.37,1.15)],mat('t3',(.93,.90,.86),.08,coat=1)); lathe([(.36,1.15),(.385,1.15),(.385,1.19),(.33,1.21),(0,1.21)],mat("lid",(.95,.95,.93),.3)); lathe([(.045,.3),(.045,1.62),(.036,1.62),(.036,.3)],st,(.08,0,0))
    for i in range(130): a=rng.uniform(0,6.3); z=.09+rng.uniform(0,1)**1.8*.42; r=.287+z*.068; ball((math.cos(a)*r,math.sin(a)*r,z),.036,pl,d=2)
    for k in range(3): x=(.62,-.62,.78)[k]; [ball((x+rng.uniform(-.16,.16),rng.uniform(-.5,.0),.036),.036,pl,d=2) for _ in range(9)]
    cam((0,-4.4,1.6),(0,0,.84),56); go("milktea")
def perfume():
    reset((.055,.035,.09)); gl=mat("g",(.98,.93,.90),.01,0,1); gd=mat("gd",(.85,.58,.25),.18,1); liq=mat("lq",(.95,.55,.30),.02,0,1,1.36); st=mat("st",(.03,.03,.035),.1,coat=1)
    box((0,0,.62),(.78,.30,.95),gl,.07); box((0,0,.55),(.64,.18,.66),liq,.04); lathe([(0,0),(.12,0),(.12,.08),(0,.08)],gd,(0,0,1.10)); box((0,0,1.36),(.34,.24,.38),gd,.03); box((0,0,.05),(1.7,1.1,.1),st,.02)
    pk=mat("pk",(.75,.25,.32),.6,sss=.4)
    for i in range(34): a=rng.uniform(0,6.3); r=rng.uniform(.5,1.6); o=ball((r*math.cos(a),r*math.sin(a)*.7,.115 if r<.75 else .03),.09,pk,(1,.7,.12),2); o.rotation_euler=(rng.uniform(-.5,.5),rng.uniform(-.5,.5),rng.uniform(0,6))
    cam((.7,-4.2,1.35),(0,0,.80),58); go("perfume")
def watch():
    reset((.012,.035,.075)); st=mat("st",(.75,.75,.76),.16,1); d=mat("d",(.02,.06,.16),.25,.3); le=mat("le",(.10,.035,.015),.6); w=mat("w",(.95,.95,.92),.3); rd=mat("r",(.8,.05,.03),.3)
    R=[]; R.append(lathe([(0,-.09),(.44,-.09),(.50,-.05),(.52,.03),(.50,.08),(.46,.10),(.45,.085),(.45,.06),(0,.06)],st)); R.append(lathe([(0,.061),(.45,.061)],d))
    for i in range(12): a=i*math.pi/6; R.append(box((math.sin(a)*.38,math.cos(a)*.38,.07),(.022 if i%3 else .036,.085,.012),w,.004,(0,0,-a)))
    for a,l,ww,m,z in ((-1.02,.24,.032,w,.078),(1.05,.34,.022,w,.086),(3.3,.38,.007,rd,.092)): R.append(box((math.sin(a)*l/2,math.cos(a)*l/2,z),(ww,l,.006),m,.002,(0,0,-a)))
    R.append(lathe([(0,-.05),(.05,-.05),(.05,.05),(0,.05)],st,(0,0,0)))
    for s in (1,-1):
        for k in range(16): t=k/16; y=s*(.52+t*.95); R.append(box((0,y,-.02-t*t*.75),(.46-.10*t,.075,.055),le,.012,(-s*t*.95,0,0)))
    cr=box((.56,0,0),(.10,.09,.09),st,.02); R.append(cr); e=bpy.data.objects.new("e",None); bpy.context.scene.collection.objects.link(e)
    for o in R: o.parent=e
    e.rotation_euler=(1.22,0,.28); e.location=(0,0,1.0); box((0,.25,.18),(1.1,.7,.36),mat("pl",(.03,.045,.07),.3,coat=1),.03)
    cam((0,-4.4,1.35),(0,0,.98),62); go("watch")
def lipstick():
    reset((.55,.012,.02)); gd=mat("gd",(.88,.62,.30),.15,1); bk=mat("bk",(.012,.012,.014),.12,coat=1); rd=mat("rd",(.62,.008,.02),.28,coat=.3,sss=.1)
    for x,y,h,rz in ((-.36,.0,.55,0),(.40,.16,.36,0)):
        lathe([(0,0),(.17,0),(.17,.42),(0,.42)],bk,(x,y,0)); lathe([(0,.42),(.145,.42),(.145,.62),(.125,.62),(.12,.60)],gd,(x,y,0)); v=[];f=[];n=48;H=.62+h
        for z in np.linspace(.60,1,14):
            for i in range(n): a=2*math.pi*i/n; X,Y=math.cos(a)*.115,math.sin(a)*.115; top=H-.0-(Y+.115)*.95 if False else H-(X+.115)*.95; v.append((x+X,y+Y,.6+(top-.6)*(z-.6)/.4))
        for i in range(13):
            for j in range(n): l=(j+1)%n; f.append((i*n+j,i*n+l,(i+1)*n+l,(i+1)*n+j))
        f.append(tuple(range(13*n,14*n))); mesh("lp",v,f,rd)
    o=lathe([(0,0),(.18,0),(.18,.55),(.17,.57),(0,.57)],bk,(0,0,0)); o.rotation_euler=(0,math.pi/2,.5); o.location=(-.1,-.55,.18)
    cam((0,-4.2,1.5),(0,0,.66),58); go("lipstick")
def phones():
    reset((.03,.30,.33)); sh=mat("sh",(.88,.86,.82),.35,coat=.3); cu=mat("cu",(.10,.10,.11),.8); me=mat("me",(.75,.75,.75),.2,1); pt=[]
    for s in (1,-1):
        o=lathe([(0,.09),(.22,.09),(.31,.05),(.33,-.02),(.31,-.07),(0,-.07)],sh); o.rotation_euler=(0,s*math.pi/2,0); o.location=(s*.62,0,.78); bpy.ops.mesh.primitive_torus_add(major_radius=.235,minor_radius=.085,location=(s*.52,0,.78),rotation=(0,math.pi/2,0),major_segments=60,minor_segments=24); q=bpy.context.object; q.scale=(1,1,1); q.data.materials.append(cu); q.data.shade_smooth(); box((s*.66,0,1.12),(.045,.10,.5),me,.02,(0,-s*.12,0))
    v=[];f=[];n=60
    for i in range(n+1):
        a=math.pi*i/n
        for j in range(16): b=2*math.pi*j/16; r=.64+.045*math.cos(b); v.append((math.cos(a)*r,math.sin(b)*.12,1.25+math.sin(a)*r*.92))
    for i in range(n):
        for j in range(16): l=(j+1)%16; f.append((i*16+j,i*16+l,(i+1)*16+l,(i+1)*16+j))
    mesh("band",v,f,sh); box((0,0,.24),(1.7,.9,.46),mat("pl",(.04,.36,.40),.5),.03)
    cam((1.5,-4.3,1.75),(0,0,1.05),52); go("headphones")
def fruit():
    reset((.16,.40,.12)); cols=[((.80,.30,.02),.40),((.52,.02,.02),.22),((.70,.62,.08),.35),((.22,.40,.06),.25)]; ms=[mat("f%d"%i,c,r,coat=.3,sss=.15) for i,(c,r) in enumerate(cols)]; wd=mat("wd",(.30,.15,.06),.6); lf=mat("lf",(.05,.22,.03),.5)
    lathe([(0,.0),(.5,.0),(.92,.42),(.95,.42),(.93,.36),(.52,-.03),(0,-.03)],wd,(0,0,.04)); L=[(0,1,.16),(6,.42,.30),(9,.62,.52),(6,.34,.72),(3,.14,.90)]; i=0
    for n_,r,z in L:
        for k in range(max(1,n_)): a=2*math.pi*k/max(1,n_)+z*3; i+=1; ball((math.cos(a)*r*(n_>1),math.sin(a)*r*(n_>1),z+.10),.20,ms[i%4],(1,1,.93)); lathe([(.012,0),(.009,.09)],wd,(math.cos(a)*r,math.sin(a)*r,z+.26),8)
    for i in range(8): a=rng.uniform(0,6.3); o=ball((math.cos(a)*1.0,math.sin(a)*.9-.2,.04),.16,lf,(1,.42,.05),2); o.rotation_euler=(.1,.1,rng.uniform(0,6))
    cam((0,-4.6,1.9),(0,0,.62),50); go("fruit")
for f in [globals()[n] for n in sys.argv[1:]] or (coffee,milktea,perfume,watch,lipstick,phones,fruit): f()
