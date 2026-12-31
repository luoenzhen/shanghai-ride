"""Leaf artwork for the generated trees: sixteen twig cards in one sheet, and the leaves that lie on the pavement. All drawn here."""
import math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
O = "../site/assets/tex/"; S = 1024; rng = np.random.default_rng(5); R = lambda a,b: float(rng.uniform(a,b))
def new(): im = Image.new("RGBA",(S,S),(0,0,0,0)); return im, ImageDraw.Draw(im)
def mix(a,b,t): return tuple(int(x+(y-x)*t) for x,y in zip(a,b))
def jit(c,k=.18): f = 1+R(-k,k); return tuple(int(max(0,min(255,x*f*(1+R(-.05,.05))))) for x in c)
def place(pts,x,y,a,s): c,n = math.cos(a),math.sin(a); return [(x+(px*c-py*n)*s,y+(px*n+py*c)*s) for px,py in pts]
def leaf(d,x,y,a,s,shape,col,rib=None,half=True):
    """a leaf whose stalk is at (x,y) and which points along angle a"""
    pts = shape; q = place(pts,x,y,a,s); d.polygon(q,fill=(*col,255)); n = len(pts)
    if half: d.polygon(place([p for p in pts if p[1] >= -.001]+[(0,0)],x,y,a,s),fill=(*mix(col,(0,0,0),.16),255))
    if rib: d.line(place([(0,0),(max(p[0] for p in pts)*.94,0)],x,y,a,s),fill=(*mix(col,rib,.45),255),width=max(2,int(s*.022)))
def ovate(w=.32,p=.42,tip=1.,teeth=0):
    u = []; n = 26
    for i in range(n+1): t = i/n; r = w*math.sin(math.pi*t**p**.9)**.85*(1-.25*t); r *= 1+(.09 if teeth and i%2 else 0); u.append((t*tip,-r))
    return u+[(x,-y) for x,y in reversed(u)]
LANCE = ovate(.13,.75); OVATE = ovate(.27,.62); ROUND = ovate(.36,.72); TOOTH = ovate(.29,.60,teeth=1); NARROW = ovate(.075,.8)
def fan():
    p = [(0,-.03),(.30,-.10)]; n = 22
    for i in range(n+1): a = -1.02+2.04*i/n; r = .98+.035*math.sin(i*2.3); r -= .24*math.exp(-((i-n/2)/1.1)**2); p.append((.12+math.cos(a)*r*.86,math.sin(a)*r*.80))
    return p+[(.30,.10),(0,.03)]
FAN = fan()
def star(l=7,deep=.45):
    p = []
    for i in range(l*2+1): a = -2.25+4.5*i/(l*2); r = (1-.35*abs(a)/2.25) if i%2 == 0 else deep*(1-.3*abs(a)/2.25); p.append((.12+math.cos(a)*r*.75,math.sin(a)*r*.75))
    return [(0,0)]+p
def twig(d,x0,y0,x1,y1,w,c=(74,58,42)): d.line((x0,y0,x1,y1),fill=(*c,255),width=int(w))
def spray(d,fn,n=7,sp=1.0,L=(.55,.92),w=9,c=(74,58,42)):
    """twigs fanning up from the bottom middle; fn(d, x, y, angle, t) draws what grows on them"""
    for i in range(n):
        a = -math.pi/2+(i/(n-1)-.5)*2*sp+R(-.08,.08); l = S*R(*L)*(1-.18*abs(i/(n-1)-.5)*2); x,y = S/2,S*.985; k = 14; bend = R(-.35,.35)
        for j in range(k): b = a+bend*j/k; nx,ny = x+math.cos(b)*l/k,y+math.sin(b)*l/k; twig(d,x,y,nx,ny,max(3,w*(1-j/k)),c); x,y = nx,ny; fn(d,x,y,b,(j+1)/k)
C = []
def card(f): im,d = new(); f(d); C.append(im); return f
C.append(Image.open("leaves/leaf_plane.webp").convert("RGBA").resize((S,S))); C.append(Image.open("leaves/leaf_camphor.webp").convert("RGBA").resize((S,S)))
@card
def ginkgo(d):
    def g(d,x,y,b,t):
        if t < .2: return
        for _ in range(4): leaf(d,x,y,b+R(-1.9,1.9),R(62,98),FAN,jit(mix((214,168,28),(172,166,44),R(0,1)**2),.13),None)
    spray(d,g,8,1.15)
@card
def zelkova(d):
    cs = [(150,84,32),(176,112,36),(120,60,30),(118,112,44),(92,104,42)]
    def g(d,x,y,b,t):
        if t < .16: return
        for s in (1,-1,1): leaf(d,x,y,b+s*R(.5,1.2),R(74,116),TOOTH,jit(cs[rng.integers(5)]),(230,200,140))
    spray(d,g,8,1.15)
@card
def goldenrain(d):
    def g(d,x,y,b,t):
        if t < .22: return
        for s in (1,-1): 
            a = b+s*R(.6,1.1); 
            for k in range(6): px,py = x+math.cos(a)*22*k,y+math.sin(a)*22*k; [leaf(d,px,py,a+q*1.0,R(42,60),TOOTH,jit((88,112,40)),(190,200,120)) for q in (1,-1)]
    spray(d,g,7,1.1)
    for _ in range(7):
        cx,cy = R(.2,.8)*S,R(.06,.42)*S
        for _ in range(26): x,y = cx+R(-70,70),cy+R(-60,60); r = R(13,22); c = jit((196,96,82),.2); d.polygon([(x,y-r*1.5),(x+r,y),(x,y+r*1.2),(x-r,y)],fill=(*c,255)); d.polygon([(x,y-r*1.5),(x+r,y),(x,y+r*1.2)],fill=(*mix(c,(90,30,30),.3),255))
@card
def redwood(d):
    def g(d,x,y,b,t):
        if t < .08: return
        l = 150*(1.12-t)
        for s in (1,-1):
            a = b+s*R(.95,1.2); ex,ey = x+math.cos(a)*l,y+math.sin(a)*l; c = jit(mix((168,88,34),(126,108,44),R(0,1))); twig(d,x,y,ex,ey,4,mix(c,(60,30,10),.4))
            for k in range(1,15): px,py = x+(ex-x)*k/14,y+(ey-y)*k/14; [d.line((px,py,px+math.cos(a+q*1.15)*30*(1-k/22),py+math.sin(a+q*1.15)*30*(1-k/22)),fill=(*jit(c,.12),255),width=6) for q in (1,-1)]
    spray(d,g,6,.95,(.7,.95))
@card
def willow(d):   # hangs: the stalk is at the top of the picture after the card is turned over
    for i in range(11):
        x = S*(.08+.084*i)+R(-20,20); y = S*.985; l = S*R(.6,.96); k = 34; dr = R(-.10,.10)
        for j in range(k):
            nx,ny = x+dr*l/k+math.sin(j*.5+i)*1.5,y-l/k; twig(d,x,y,nx,ny,4,(120,118,60)); x,y = nx,ny
            for s in (1,-1): leaf(d,x,y,-math.pi/2+s*R(.25,.55),R(66,104),NARROW,jit(mix((116,132,44),(168,154,52),R(0,1))),(220,220,140))
@card
def bamboo(d):
    def g(d,x,y,b,t):
        if t < .18: return
        for _ in range(3): leaf(d,x,y,b+R(-1.5,1.5),R(120,190),ovate(.085,.6),jit(mix((74,112,38),(128,140,54),R(0,1))),(200,214,140))
    spray(d,g,7,1.2,(.5,.85),7,(96,112,48))
@card
def osmanthus(d):
    def g(d,x,y,b,t):
        if t < .14: return
        for s in (1,-1,1,-1): leaf(d,x,y,b+s*R(.35,1.3),R(88,130),OVATE,jit((44,78,34),.24),(150,176,110))
        if R(0,1) < .55: [d.ellipse((x+q-7,y+w-7,x+q+7,y+w+7),fill=(*jit((236,158,40),.1),255)) for q,w in rng.uniform(-22,22,(9,2))]
    spray(d,g,8,1.15)
@card
def palm(d):
    for i in range(46): a = -math.pi/2+(i/45-.5)*4.6; l = S*.50*(1-.16*abs(i/45-.5)*2)*R(.93,1.0); c = jit((86,112,46),.16); w = .045; x,y = S/2,S*.52; p = [(0,-.012),(.5,-w*.9),(1,0),(.5,w*.9),(0,.012)]; leaf(d,x,y,a,l,p,c,(180,190,120))
    d.line((S/2,S*.52,S/2,S*.99),fill=(96,104,48,255),width=16)
@card
def shrub(d):
    def g(d,x,y,b,t):
        if t < .1: return
        for _ in range(6): leaf(d,x+R(-14,14),y+R(-14,14),b+R(-2.2,2.2),R(46,70),ROUND,jit(mix((58,96,38),(112,134,52),R(0,1)**1.6)),(180,200,120))
    spray(d,g,10,1.2,(.55,.95),7)
@card
def azalea(d):
    def g(d,x,y,b,t):
        if t < .1: return
        for _ in range(5): leaf(d,x+R(-12,12),y+R(-12,12),b+R(-2.2,2.2),R(46,72),OVATE,jit((60,90,40)),(170,190,120))
    spray(d,g,10,1.2,(.55,.95),7)
    for _ in range(46): x,y = R(.08,.92)*S,R(.04,.72)*S; c = jit([(206,58,108),(220,112,150),(232,206,214)][rng.integers(3)],.08); [leaf(d,x,y,k*math.tau/5+R(0,.2),R(34,46),ovate(.36,.9),mix(c,(255,255,255),R(0,.14)),(130,20,60)) for k in range(5)]
@card
def photinia(d):
    def g(d,x,y,b,t):
        if t < .1: return
        for _ in range(5): leaf(d,x+R(-12,12),y+R(-12,12),b+R(-1.7,1.7),R(70,104),OVATE,jit(mix((70,88,40),(178,42,32),max(0,min(1,(t-.35)*1.9+R(-.2,.2))))),(236,150,110))
    spray(d,g,9,1.15,(.55,.95),7)
@card
def maple(d):
    st = star(7,.26)
    def g(d,x,y,b,t):
        if t < .2: return
        for _ in range(3): leaf(d,x,y,b+R(-1.4,1.4),R(70,104),st,jit(mix((168,34,22),(206,92,26),R(0,1)),.14),(255,190,120),False)
    spray(d,g,8,1.15,(.5,.9),7)
@card
def pine(d):
    def g(d,x,y,b,t):
        if t < .12: return
        for _ in range(15): a = b+R(-1.25,1.25); l = R(80,140); c = jit(mix((40,72,40),(86,108,50),R(0,1))); d.line((x,y,x+math.cos(a)*l,y+math.sin(a)*l),fill=(*c,255),width=5)
    spray(d,g,7,1.1,(.5,.86),12)
@card
def grass(d):
    for i in range(110): a = -math.pi/2+R(-.62,.62); l = S*R(.45,.97); x,y = S/2+R(-120,120),S*.99; k = 12; bend = R(-.9,.9); c = jit(mix((82,112,44),(170,156,84),R(0,1)**1.5)); [None for _ in [0]]; pts = []
    for i in range(110):
        a = -math.pi/2+R(-.55,.55); l = S*R(.4,.95); x,y = S/2+R(-130,130),S*.99; k = 12; bend = R(-1.,1.); c = jit(mix((82,112,44),(170,156,84),R(0,1)**1.5))
        for j in range(k): b = a+bend*(j/k)**1.6; nx,ny = x+math.cos(b)*l/k,y+math.sin(b)*l/k; d.line((x,y,nx,ny),fill=(*c,255),width=max(2,int(13*(1-j/k)))); x,y = nx,ny
def bleed(im):
    """spread leaf colour under the transparent pixels so that mip levels keep their colour"""
    a = np.asarray(im).astype(float); w = (a[...,3:]/255); c = a[...,:3]*w; k = im.size[0]
    while k > 4: k //= 2; s = lambda q: np.asarray(Image.fromarray(q.astype("float32")).resize((k,k),Image.BOX).resize(im.size,Image.BILINEAR)); W = s(w[...,0])[...,None]; q = np.dstack([s(c[...,i]) for i in range(3)])/np.maximum(W,1e-4); m = (w < .02)&(W > .004); a[...,:3] = np.where(m,q,a[...,:3]); w = np.where(m,1.,w); c = a[...,:3]*w
    return Image.fromarray(a.clip(0,255).astype("uint8"),"RGBA")
A = Image.new("RGBA",(2048,2048))
def tone(im,k,sat):   # the shader brightens the outside of the crown, so the artwork itself is kept dark
    a = np.asarray(im).astype(float); g = a[...,:3].mean(2,keepdims=True); a[...,:3] = (g+(a[...,:3]-g)*sat)*k; return Image.fromarray(a.clip(0,255).astype("uint8"),"RGBA")
K = {2:(.66,.86),3:(.62,.80),4:(.66,.74),5:(.62,.82),6:(.62,.80),7:(.66,.80),8:(.78,.8),9:(.66,.8),10:(.70,.8),11:(.72,.8),12:(.62,.78),13:(.58,.80),14:(.86,.85),15:(.66,.85)}
for i,c in enumerate(C): A.paste(bleed(tone(c.resize((500,500),Image.LANCZOS),*K.get(i,(1.,1.)))),((i%4)*512+6,(i//4)*512+6))
A.save(O+"leaf_cards.webp",quality=88,method=6,exact=True); import os; print(len(C),os.path.getsize(O+"leaf_cards.webp"))
# pavement leaves: the four plane leaves already there, two ginkgo fans, a zelkova and a maple leaf
f = Image.open(O+"leaf_fallen.webp").convert("RGBA"); w,h = f.size
if h == w:
    n = Image.new("RGBA",(w,h*2)); n.paste(f,(0,0)); q = w//2
    for i,(sh,c,rib) in enumerate(((FAN,(226,176,30),None),(FAN,(206,160,34),None),(TOOTH,(168,88,34),(236,190,120)),(star(7,.26),(184,44,24),(255,190,120)))):
        im = Image.new("RGBA",(q*4,q*4),(0,0,0,0)); d = ImageDraw.Draw(im); leaf(d,q*.35,q*2,0,q*3.2,sh,c,rib,i == 2)
        if sh is FAN: [d.line((q*.9,q*2,q*.35+q*.12*3.2+math.cos(a)*q*2.6,q*2+math.sin(a)*q*2.4),fill=(*mix(c,(120,80,0),.22),255),width=max(2,q//40)) for a in np.linspace(-.95,.95,17)]; d.line((q*.05,q*2,q*.8,q*2),fill=(*mix(c,(110,80,10),.3),255),width=max(3,q//14))
        n.paste(bleed(im.resize((q,q),Image.LANCZOS)),((i%2)*q,h+(i//2)*q))
    n.save(O+"leaf_fallen.webp",quality=90,exact=True); print("fallen",n.size,os.path.getsize(O+"leaf_fallen.webp"))
W = Image.new("RGB",(2048,2048),(96,100,118)); W.paste(A,(0,0),A); W.resize((1400,1400)).save("/home/claude/w/shots/sheet.png")
