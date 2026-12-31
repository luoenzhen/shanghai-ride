"""Vertical neon sign atlas: 32 invented names."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import random
r = random.Random(11); F = "/usr/share/fonts/opentype/noto/"; W,H = 128,512
N = "老街面馆 申江饭店 梧桐茶馆 夜归人 海上钟表 小笼人家 红灯笼 江风旅社 浦江照相 双喜糕团 云水轩 弄堂酒家 益民药房 百味居 霓裳布庄 渔火 星河唱片 锦绣旗袍 四季火锅 阿婆生煎 石库门 潮汐 春风理发 玲珑玉器 飞轮车行 旧梦 知味楼 月半弯 南风书店 鹿鸣茶饮 拾光 荷塘月色".split()
P = [((22,6,8),(255,66,48)),((8,10,26),(90,190,255)),((26,14,4),(255,186,60)),((120,14,16),(255,232,170)),((6,20,14),(90,255,170)),((22,6,22),(255,96,200)),((236,230,214),(150,20,24)),((10,10,12),(255,250,240)),((14,52,96),(255,255,255))]
im = Image.new("RGB",(W*32,H))
for i,s in enumerate(N):
    bg,fg = r.choice(P); t = Image.new("RGB",(W,H),bg); d = ImageDraw.Draw(t); f = ImageFont.truetype(F+r.choice(["NotoSansCJK-Black.ttc","NotoSerifCJK-Bold.ttc"]),92 if len(s) < 5 else 78,index=2)
    neon = sum(bg) < 90; st = (H-60)/len(s)
    def put(dr):
        for k,c in enumerate(s): dr.text((W/2,30+st*(k+.5)),c,font=f,fill=fg,anchor="mm")
        if neon: dr.rounded_rectangle((8,8,W-9,H-9),14,outline=fg,width=5)
    if neon: g = Image.new("RGB",(W,H),(0,0,0)); put(ImageDraw.Draw(g)); g = g.filter(ImageFilter.GaussianBlur(9)); t = Image.blend(t,Image.eval(g,lambda v:v),.45)
    put(ImageDraw.Draw(t)); im.paste(t,(i*W,0))
im.save("/home/claude/shanghai-ride/site/assets/tex/vsigns.webp",quality=88)
