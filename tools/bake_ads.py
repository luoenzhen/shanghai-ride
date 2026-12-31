"""Typeset the street advertising (original artwork, no brands). -> site/assets/tex/ads.webp"""
import json, gzip, os, math, re, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); OUT = H+"/../site/"; NC = "/usr/share/fonts/opentype/noto/"
def F(k,s): return ImageFont.truetype(NC+{"b":"NotoSansCJK-Bold.ttc","r":"NotoSansCJK-Regular.ttc","s":"NotoSerifCJK-Bold.ttc"}[k],s)
def pic(n,w,h,cx=.5,cy=.5,z=1.):
    im = Image.open(f"{H}/ads/{n}.webp").convert("RGB"); W,Hh = im.size; k = max(w/W,h/Hh)*z; im = im.resize((round(W*k),round(Hh*k)),Image.LANCZOS); x = round((im.width-w)*cx); y = round((im.height-h)*cy); return im.crop((x,y,x+w,y+h))
def shade(im,y0,y1,c,a):
    w,h = im.size; g = np.clip((np.arange(h)-y0*h)/((y1-y0)*h),0,1)**1.3*a; m = Image.fromarray((np.repeat(g[:,None],w,1)*255).astype("uint8")); im.paste(Image.new("RGB",im.size,c),(0,0),m); return im
def T(d,xy,t,k,s,c,an="mm",sp=0):
    if not sp: d.text(xy,t,font=F(k,s),fill=c,anchor=an); return
    f = F(k,s); w = sum(d.textlength(q,font=f) for q in t)+sp*(len(t)-1); x = xy[0]-(w/2 if an[0] == "m" else 0)
    for q in t: d.text((x,xy[1]),q,font=f,fill=c,anchor="l"+an[1]); x += d.textlength(q,font=f)+sp
def Vt(d,x,y,t,k,s,c,sp=1.12):
    for i,q in enumerate(t): d.text((x,y+i*s*sp),q,font=F(k,s),fill=c,anchor="mm")
PW,PH,LW,LH,BW,BH = 384,576,768,384,192,480; P = []; L = []; B = []
def p(im): P.append(im); return ImageDraw.Draw(im)
W = (255,255,255)
im = pic("coffee",PW,PH,.5,.9); d = p(im); T(d,(192,66),"桂花拿铁","s",62,(92,38,8)); T(d,(192,118),"秋日限定 · 现磨热饮","r",22,(110,52,16),sp=3)
im = pic("milktea",PW,PH,.5,.9); d = p(im); T(d,(192,52),"珍珠奶茶","b",56,(150,30,44)); T(d,(192,100),"第二杯半价","b",32,(196,48,60),sp=4)
im = pic("perfume",PW,PH,.5,.8); d = p(im); T(d,(192,58),"暗香","s",64,(240,214,170),sp=18); T(d,(192,108),"NIGHT BLOSSOM · 花香调","r",18,(214,190,170),sp=2)
im = pic("watch",PW,PH,.45,.9); d = p(im); T(d,(24,34),"分秒之间","s",40,(236,240,246),"lm"); T(d,(24,548),"自动机械 · 蓝宝石镜面","r",19,(200,212,226),"lm",1)
im = pic("lipstick",PW,PH,.5,.95); d = p(im); T(d,(192,70),"正红","s",92,(255,236,226),sp=22); T(d,(192,136),"一抹提气色","r",26,(255,226,214),sp=6)
im = pic("headphones",PW,PH,.5,.95); d = p(im); T(d,(192,46),"听见城市","b",52,W,sp=6); T(d,(192,92),"主动降噪 · 四十小时续航","r",20,(224,246,246),sp=1)
im = pic("fruit",PW,PH,.5,.95); d = p(im); T(d,(192,64),"当季鲜果","b",60,(250,250,228),sp=4); T(d,(192,116),"清晨采摘 当日到店","r",24,(232,246,214),sp=2)
im = shade(pic("couple",PW,PH,.5,.5),.62,1.,(40,24,14),.80); d = p(im); T(d,(24,488),"秋冬新装","b",52,W,"lm",4); T(d,(26,538),"AUTUMN / WINTER","r",22,(240,226,206),"lm",3)
im = shade(pic("ebikes",PW,PH,.5,.6),.66,1.,(6,60,58),.88); d = p(im); T(d,(192,488),"骑行请戴头盔","b",50,W); T(d,(192,538),"安全到家 才是最快","r",24,(220,244,240),sp=2)
im = shade(pic("bundnight",PW,PH,.5,.35),.55,1.,(12,8,34),.7); d = p(im); T(d,(192,452),"上海夜未央","s",56,(255,232,190),sp=3); T(d,(192,506),"浦江夜游","r",28,W,sp=12)
im = shade(pic("wukang",PW,PH,.5,.7),.70,1.,(30,30,10),.7); d = p(im); T(d,(192,58),"骑遍上海","b",64,W,sp=6); T(d,(192,540),"梧桐树下 慢行一程","r",24,(250,246,220),sp=2)
im = shade(pic("dawn",PW,PH,.5,.4),.62,1.,(40,60,84),.55); d = p(im); Vt(d,322,70,"早安上海","s",56,(255,250,240)); T(d,(26,540),"GOOD MORNING, SHANGHAI","r",18,W,"lm",1)
# public notices and culture, drawn
im = Image.new("RGB",(PW,PH),(172,24,20)); d = p(im); [d.arc((192-r,470-r,192+r,470+r),180,360,fill=(196,50,34),width=10) for r in range(40,420,34)]; d.rectangle((14,14,369,561),outline=(238,198,120),width=3)
for i,t in enumerate(("海纳百川","追求卓越","开明睿智","大气谦和")): T(d,(192,104+i*92),t,"s",66,(250,220,150),sp=8)
T(d,(192,506),"上海城市精神","r",26,(250,226,176),sp=6)
im = Image.new("RGB",(PW,PH),(242,244,238)); d = p(im); T(d,(192,56),"垃圾分类","b",62,(28,110,66)); T(d,(192,106),"新时尚 从你我做起","r",24,(50,90,66),sp=2)
for i,(t,c,s) in enumerate((("可回收物",(24,92,176),"纸 塑 玻 金 衣"),("有害垃圾",(196,34,34),"电池 灯管 药品"),("湿垃圾",(110,72,44),"剩菜 果皮 茶渣"),("干垃圾",(40,40,42),"除上述以外"))):
    x = 24+(i%2)*174; y = 142+(i//2)*206; d.rounded_rectangle((x,y,x+162,y+190),14,fill=c); d.rounded_rectangle((x+50,y+44,x+112,y+110),6,outline=W,width=5); d.line((x+42,y+38,x+120,y+38),fill=W,width=6); d.line((x+70,y+30,x+92,y+30),fill=W,width=6); [d.line((x+q,y+58,x+q,y+98),fill=W,width=4) for q in (68,81,94)]; T(d,(x+81,y+136),t,"b",30,W); T(d,(x+81,y+168),s,"r",17,(236,240,240))
rng = np.random.default_rng(8); im = Image.new("RGB",(PW,PH),(240,232,214)); d = p(im)
for x0,y0,r,c in ((130,190,120,(222,72,40)),(262,250,92,(24,66,120)),(196,330,78,(240,178,44)),(90,340,46,(26,26,30))): d.ellipse((x0-r,y0-r,x0+r,y0+r),fill=c)
d.polygon([(0,400),(384,300),(384,340),(0,440)],fill=(26,26,30)); d.rectangle((230,60,250,400),fill=(240,232,214)); T(d,(24,474),"城市艺术季","b",56,(26,26,30),"lm"); T(d,(26,532),"展览 · 市集 · 街头音乐","r",24,(60,56,50),"lm",1)
im = Image.new("RGB",(PW,PH),(12,58,104)); d = p(im); T(d,(192,70),"文明骑行","b",64,W,sp=4); T(d,(192,126),"靠右 · 不闯红灯 · 礼让行人","r",23,(190,216,240))
def wheel(d,x,y,r,c,w): d.ellipse((x-r,y-r,x+r,y+r),outline=c,width=w)
wheel(d,104,400,74,W,9); wheel(d,280,400,74,W,9); [d.line(s,fill=W,width=9) for s in ((104,400,160,300),(160,300,250,300),(250,300,190,400),(190,400,104,400),(190,400,146,280),(280,400,240,270),(240,270,276,262),(128,280,166,280))]; d.rectangle((0,508,384,576),fill=(238,196,40)); T(d,(192,542),"非机动车道 请靠右","b",32,(12,58,104))
# landscape boards
def l(im): L.append(im); return ImageDraw.Draw(im)
def split(n,bg,cx=.5,cy=.7,z=1.,side=1):
    im = Image.new("RGB",(LW,LH),bg); q = pic(n,430,LH,cx,cy,z); a = np.ones((LH,430)); f = np.linspace(0,1,120); (a.__setitem__((slice(None),slice(0,120)),f[None]) if side else a.__setitem__((slice(None),slice(310,430)),f[::-1][None])); im.paste(q,(LW-430 if side else 0,0),Image.fromarray((a*255).astype("uint8"))); return im
im = split("coffee",(214,140,72)); d = l(im); T(d,(44,136),"桂花拿铁","s",86,(92,38,8),"lm"); T(d,(48,222),"秋日限定","r",44,(110,52,16),"lm",10)
im = split("perfume",(50,42,74),.5,.62); d = l(im); T(d,(56,150),"暗香","s",120,(240,214,170),"lm",20); T(d,(60,258),"NIGHT BLOSSOM","r",32,(214,190,170),"lm",4)
im = split("watch",(24,56,84),.45,.62); d = l(im); T(d,(48,150),"分秒之间","s",84,(236,240,246),"lm"); T(d,(52,240),"自动机械腕表","r",36,(200,212,226),"lm",4)
im = split("lipstick",(206,40,40),.5,.85); d = l(im); T(d,(52,160),"正红","s",150,(255,236,226),"lm",10); T(d,(60,286),"一抹提气色","r",36,(255,226,214),"lm",8)
im = shade(pic("bundnight",LW,LH,.5,.36),.5,1.,(12,8,34),.6); d = l(im); T(d,(384,300),"上海夜未央 · 浦江夜游","s",62,(255,232,190),sp=2)
im = split("couple",(214,176,120),.5,.16,1.05); d = l(im); T(d,(44,150),"秋冬新装","b",88,(70,38,18),"lm"); T(d,(50,232),"AUTUMN / WINTER","r",34,(96,58,30),"lm",3)
im = split("headphones",(36,146,158),.5,.8); d = l(im); T(d,(44,150),"听见城市","b",88,W,"lm"); T(d,(50,236),"主动降噪耳机","r",36,(224,246,246),"lm",5)
im = shade(pic("dawn",LW,LH,.5,.46),.5,1.,(40,60,84),.45); d = l(im); T(d,(384,292),"早安 上海","s",92,(255,250,240),sp=8)
def b(bg,fg,t,s,k="s"):
    im = Image.new("RGB",(BW,BH),bg); d = ImageDraw.Draw(im); [d.ellipse((96-r,BH-r+30,96+r,BH+r+30),outline=tuple(int(x*.82+y*.18) for x,y in zip(bg,fg)),width=5) for r in range(30,190,26)]; n = len(t); q = min(92,330//n); Vt(d,96,46+q/2,t,k,q,fg,1.10); T(d,(96,BH-44),s,"b",21,fg,sp=1); B.append(im)
b((176,28,24),(255,226,160),"购物节","上海欢迎你"); b((22,84,150),W,"爱上海","CITY WALK","b"); b((226,120,30),W,"金秋","梧桐漫步节"); b((28,112,76),(244,250,226),"绿色出行","骑行上海","b"); b((104,36,120),(255,226,240),"艺术季","展览 · 音乐"); b((240,232,214),(150,30,24),"老字号","百年好味"); b((16,24,54),(255,214,130),"夜上海","璀璨灯火"); b((200,38,60),W,"好物市集","周末见","b")
b((170,20,30),(255,224,130),"新年快乐","HELLO 2027"); b((120,14,24),(255,214,120),"辞旧迎新","外滩跨年夜"); b((240,196,60),(60,34,10),"梧桐季","落叶不扫 慢慢走"); b((18,96,120),W,"滨江骑行","四十五公里岸线","b"); b((92,58,34),(250,232,200),"咖啡节","一街一杯好味道"); b((236,236,230),(20,60,110),"读书月","城市书房","b"); b((210,60,92),W,"花漫申城","秋季花展"); b((30,30,34),(120,226,220),"设计周","DESIGN WEEK","b")
b((20,110,90),(250,240,200),"公园城市","推门见绿"); b((60,70,150),W,"光影之夜","露天电影","b"); b((196,84,30),(255,240,214),"寻味上海","本帮小吃周"); b((34,120,60),W,"垃圾分类","新时尚","b"); b((244,238,224),(120,36,30),"弄堂记忆","石库门影像展"); b((14,60,110),(255,220,110),"城市马拉松","为你加油","b"); b((130,40,110),(255,230,246),"音乐角","周末街头演出"); b((226,226,222),(30,34,40),"礼让行人","文明出行","b")
AW = 1536; A = Image.new("RGB",(AW,4*PH+4*LH+3*BH),(20,20,20))
for i,q in enumerate(P): A.paste(q,(i%4*PW,i//4*PH))
for i,q in enumerate(L): A.paste(q,(i%2*LW,4*PH+i//2*LH))
for i,q in enumerate(B): A.paste(q,(i%8*BW,4*PH+4*LH+i//8*BH))
print(len(P),len(L),len(B),A.size); A.save(OUT+"assets/tex/ads.webp",quality=86,method=6); print(os.path.getsize(OUT+"assets/tex/ads.webp")); A.crop((0,3840,1536,5280)).save("/home/claude/w/bake/flags.png")
