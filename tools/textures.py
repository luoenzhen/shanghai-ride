"""Pack CC0 Poly Haven materials: colour (with AO) and normal.xy + roughness."""
import cv2, numpy as np, os
R = "/home/claude/w/rawassets/raw/"; O = "../site/assets/tex/"; os.makedirs(O, exist_ok=True)
def pack(src, dst, S, tint=None, sat=1., gain=1., contrast=1.):
    rd = lambda s: cv2.resize(cv2.imread(f"{R}tex/{src}_{s}.jpg"),(S,S),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    c, n, m = rd("c"), rd("n"), rd("m"); g = c.mean(2,keepdims=True); c = g+(c-g)*sat
    if tint: c = c/c.mean((0,1))*np.array(tint[::-1])
    mu = c.mean((0,1)); c = (mu+(c-mu)*contrast)*gain*(.35+.65*m[...,2:3])
    cv2.imwrite(O+dst+"_c.webp", (np.clip(c,0,1)*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY,84])
    cv2.imwrite(O+dst+"_n.webp", (np.dstack([m[...,1],n[...,1],n[...,2]])*255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY,88])
G = 1024
for i,a in enumerate([("clean_asphalt",dict(tint=(.27,.275,.285))),("asphalt_04",dict(tint=(.36,.36,.37))),("rectangular_paving",dict(tint=(.50,.475,.45),sat=.5)),("floor_pavement",dict(tint=(.46,.45,.44),sat=.6)),
    ("leafy_grass",dict(gain=.72,sat=1.1)),("concrete_pavers_02",dict(tint=(.52,.36,.32),sat=.6)),("stone_tile_wall",dict(tint=(.55,.53,.51))),("brushed_concrete",dict(tint=(.43,.43,.42)))]): pack(a[0],f"g{i}",G,**a[1])
for i,a in enumerate([("red_brick_03",dict(gain=1.05)),("brick_wall_09",dict(tint=(.40,.40,.41),sat=.35)),("white_plaster_02",dict(tint=(.74,.72,.68),contrast=1.5)),("stone_tile_wall",dict(tint=(.66,.64,.60),contrast=1.5)),("concrete_wall_008",dict(tint=(.60,.59,.56))),
    ("rectangular_facade_tiles",dict(tint=(.60,.55,.49),contrast=1.6)),("granite_wall",dict(tint=(.60,.555,.49),sat=.45)),("bitumen",dict(tint=(.30,.30,.31))),("roof_tiles_14",dict(tint=(.27,.27,.28),sat=.35)),("clay_roof_tiles_02",dict(tint=(.46,.22,.14),sat=.8)),("painted_metal_shutter",{}),("grey_plaster",dict(tint=(.62,.61,.58)))]): pack(a[0],f"w{i}",512 if i in (7,10) else 1024,**a[1])
pack("bark_platanus","bark",512,tint=(.50,.47,.39),sat=.7)
# skies: tone-compressed backdrop for the picture, small HDR for lighting
for src,dst,roll in (("kloofendal_48d_partly_cloudy_puresky","wind",0),("kloppenheim_06_puresky","day",0),("kloofendal_overcast_puresky","night",0)):
    h = cv2.imread(R+f"hdri/{src}.hdr",cv2.IMREAD_UNCHANGED); H,W = h.shape[:2]; l = h.mean(2); y,x = np.unravel_index(np.argmax(cv2.GaussianBlur(l,(0,0),9)),l.shape); print(dst,"sun u",x/W,"elev",90-y/H*180,h.shape,l.max())
    up = h[:int(H*.54)]; e = np.sqrt(np.clip(up/(up+1.),0,1)); cv2.imwrite(f"../site/assets/sky_{dst}.webp",(e*255+np.random.rand(*e.shape)-.5).clip(0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,93])
    s = cv2.resize(h,(256,128),interpolation=cv2.INTER_AREA); s.astype(np.float16)[...,::-1].tofile(f"../site/assets/env_{dst}.bin")
