"""Printed things on the street: cloth banners, roll-up stands, roadwork boards, small signs. All designs are our own. Usage: python3 bake_street.py out.webp"""
import sys, math, random
from PIL import Image, ImageDraw, ImageFont
S = 2; W,H = 2048,1024; im = Image.new("RGB",(W*S,H*S),(120,120,120)); d = ImageDraw.Draw(im)
F = lambda s,b=True: ImageFont.truetype(f"/usr/share/fonts/opentype/noto/NotoSansCJK-{'Black' if b == 2 else 'Bold' if b else 'Regular'}.ttc",int(s*S)); SF = lambda s: ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc",int(s*S))
R = lambda x,y,w,h,c,r=0: d.rounded_rectangle((x*S,y*S,(x+w)*S,(y+h)*S),r*S,fill=c); T = lambda x,y,t,f,c,a="mm": d.text((x*S,y*S),t,font=f,fill=c,anchor=a)
def fit(t,w,s,fn=F):
    f = fn(s); 
    while d.textlength(t,font=f) > w*S: s *= .94; f = fn(s)
    return f
# ten cloth banners, 1024 x 128 (6.4 m x 0.8 m)
BN = [("文明骑行  礼让行人  平安回家",(176,16,20),(255,232,150)),("2027  新年快乐  万事如意",(186,12,24),(255,222,120)),("垃圾分类  从我做起  美丽街区  人人共享",(20,104,60),(250,250,240)),("骑电动自行车  请佩戴安全头盔",(18,66,150),(255,255,255)),("城市书房  元旦假期照常开放",(120,40,28),(250,236,206)),("金秋菜场节  新鲜到家门口",(214,96,18),(255,250,232)),("社区义诊  本周六上午九点  居委会门口",(14,112,128),(255,255,255)),("全民健身  滨江十公里慢跑活动报名中",(28,56,132),(255,214,60)),("老街焕新  施工期间  给您带来不便敬请谅解",(176,16,20),(255,255,255)),("迎新市集  手作 · 美食 · 音乐  周末不见不散",(92,30,104),(255,226,170))]
for i,(t,bg,fg) in enumerate(BN):
    x,y = (i%2)*1024,(i//2)*128; R(x,y,1024,128,bg)
    if i in (1,9,5):
        for k in range(26): r = random.Random(i*50+k); a,b = r.uniform(10,1014),r.uniform(6,122); s = r.uniform(2,6); d.ellipse(((x+a-s)*S,(y+b-s)*S,(x+a+s)*S,(y+b+s)*S),fill=tuple(int(c*.55+f*.45) for c,f in zip(bg,fg)))
    if i in (3,6): R(x,y+112,1024,16,fg)
    T(x+512,y+62,t,fit(t,900,76,SF if i in (4,9) else F),fg)
# eight roll-ups, 160 x 384 (0.8 m x 1.92 m)
RU = [("手冲\n咖啡","第二杯半价",(38,28,22),(240,214,170)),("新品\n奶茶","桂花乌龙 ¥18",(238,206,120),(92,44,14)),("洗剪吹","¥58 起",(26,28,34),(240,90,120)),("旺铺\n招租","沿街 60㎡",(250,248,242),(190,20,24)),("健身\n月卡","新人体验",(20,22,24),(170,230,40)),("钢琴\n试听课","少儿 · 成人",(24,60,110),(248,248,240)),("热气\n生煎","现做现卖",(180,24,20),(255,230,150)),("元旦\n特惠","全场八折",(168,10,26),(255,224,120))]
for i,(a,b,bg,fg) in enumerate(RU):
    x,y = i*160,640; R(x,y,160,384,bg); R(x+10,y+10,140,364,tuple(int(c*.9+f*.1) for c,f in zip(bg,fg)))
    for k,l in enumerate(a.split("\n")): T(x+80,y+66+k*66,l,fit(l,126,58,F),fg)
    T(x+80,y+222,b,fit(b,130,28),fg); cx,cy = x+80,y+296; r = 40
    if i == 0: d.ellipse(((cx-r)*S,(cy-r)*S,(cx+r)*S,(cy+r)*S),fill=fg); d.ellipse(((cx-29)*S,(cy-29)*S,(cx+29)*S,(cy+29)*S),fill=(86,46,22))
    elif i == 1: d.polygon([(cx*S-26*S,(cy-36)*S),((cx+26)*S,(cy-36)*S),((cx+19)*S,(cy+42)*S),((cx-19)*S,(cy+42)*S)],fill=(206,150,84)); [d.ellipse(((cx-16+k%4*10-4)*S,(cy+22+k//4*9-4)*S,(cx-16+k%4*10+4)*S,(cy+22+k//4*9+4)*S),fill=(48,24,14)) for k in range(8)]
    elif i == 3: T(cx,cy,"联系物业",F(28),fg)
    elif i == 6: [d.ellipse(((cx-46+k*32)*S,(cy-14+(k%2)*10)*S,(cx-46+k*32+30)*S,(cy+14+(k%2)*10)*S),fill=(246,226,190)) for k in range(3)]
    else:
        for k in range(10): an = 2*math.pi*k/10; d.polygon([(cx*S,cy*S),((cx+math.cos(an)*r)*S,(cy+math.sin(an)*r)*S),((cx+math.cos(an+.3)*r)*S,(cy+math.sin(an+.3)*r)*S)],fill=fg)
# roadwork signs: x from 1280
def tri(x,y,s,c): d.polygon([(x*S,(y-s)*S),((x+s*1.05)*S,(y+s*.75)*S),((x-s*1.05)*S,(y+s*.75)*S)],fill=c)
x,y = 1280,640; R(x,y,192,256,(226,150,14)); R(x+7,y+7,178,242,(18,18,18)); R(x+11,y+11,170,234,(240,164,20)); T(x+96,y+66,"前方施工",F(38),(16,16,16)); T(x+96,y+122,"减速慢行",F(38),(16,16,16)); T(x+96,y+178,"← 请绕行",F(32),(176,14,14)); T(x+96,y+222,"ROAD WORK",F(18),(16,16,16))
x = 1472; R(x,y,256,128,(14,14,16)); [d.ellipse(((x+a-7)*S,(y+b-7)*S,(x+a+7)*S,(y+b+7)*S),fill=(255,170,30)) for a,b in [(40,64),(64,42),(64,86),(88,20),(88,108)]+[(40+24*k,64) for k in range(1,8)]]
y = 768
for k in range(8): R(1472+k*32,768,16,64,(206,24,20)); R(1488+k*32,768,16,64,(238,238,236))
for k in range(8): R(1472+k*32,832,16,64,(232,180,20)); R(1488+k*32,832,16,64,(20,20,20))
x,y = 1728,640; R(x,y,160,192,(20,84,170)); R(x+6,y+6,148,180,(20,84,170)); R(x+4,y+4,152,184,(240,242,244)); R(x+9,y+9,142,174,(20,84,170)); T(x+80,y+74,"P",F(110),(255,255,255)); T(x+80,y+152,"15元/小时",F(24),(255,255,255))
x = 1888; R(x,y,160,192,(238,238,236)); cx,cy = x+80,y+78; d.ellipse(((cx-60)*S,(cy-60)*S,(cx+60)*S,(cy+60)*S),fill=(196,16,20)); d.ellipse(((cx-47)*S,(cy-47)*S,(cx+47)*S,(cy+47)*S),fill=(20,70,160)); d.line(((cx-38)*S,(cy-38)*S,(cx+38)*S,(cy+38)*S),fill=(196,16,20),width=13*S); d.line(((cx+38)*S,(cy-38)*S,(cx-38)*S,(cy+38)*S),fill=(196,16,20),width=13*S); T(x+80,y+164,"禁止停车",F(26),(20,20,20))
x,y = 1728,832; R(x,y,320,64,(24,120,70)); T(x+160,y+32,"文明施工  安全第一",F(32),(250,250,244))
x,y = 1280,896; R(x,y,192,128,(0,0,0)); T(x+96,y+50,"外卖",F(78,2),(255,255,255)); T(x+96,y+106,"DELIVERY",F(27,2),(255,255,255))   # printed on the riders' jackets
x = 1472; R(x,y,256,128,(236,234,228)); T(x+128,y+40,"今日特饮",F(34),(60,34,20)); T(x+128,y+84,"拿铁 28  美式 22",F(24,False),(60,34,20))
x = 1728; R(x,y,320,128,(26,28,26)); T(x+14,y+22,"MENU",F(22),(236,220,180),"lm"); [ (T(x+14,y+48+k*18,a,F(13,False),(230,228,220),"lm"), T(x+300,y+48+k*18,b,F(13,False),(236,200,120),"rm")) for k,(a,b) in enumerate((("美式 Americano","22"),("拿铁 Latte","28"),("手冲 Pour over","38"),("可颂 Croissant","18")))]
im.resize((W,H),Image.LANCZOS).save(sys.argv[1],quality=88,method=6); im.resize((W,H),Image.LANCZOS).save("/home/claude/w/bake/street_cards.png")
