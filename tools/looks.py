"""Buildings along 南京西路 and 淮海中路 put right from street view (looked up 2 January 2027, pictures mostly 2019 to 2023) and from published heights: storeys, kind of front and
main colour. Only such facts are used, no imagery. Changes site/data/buildings.bin in place, run after heritage.py (running it again changes nothing more):  python3 looks.py
style: 0 lane house 1 walk-up 2 residential tower 3 glass 4 commercial 5 historic stone 6 institutional 9 historic brick.  colour: see PAINT in src/facade.js, kept in the upper half of the style byte
1 pale granite 2 cream plaster 3 dark brown brick 4 red brick 5 grey concrete 6 near black 7 tan stone 8 blue glass 9 green glass 10 pale glass 11 dark blue glass 12 dark with light bands 13 gold scales 14 brick and cream piers 15 white"""
import struct, gzip, json, math, sys
F = "../site/data/buildings.bin"; M = json.load(open("../site/data/meta.json"))
# x, z of the middle: (height or None, style or None, colour)
L = {
 # 南京西路, west to east
 (-3096,483): (None,None,11), (-3243,603): (None,None,6), (-3185,761): (None,None,8), (-2935,609): (None,4,3), (-2774,502): (None,None,1), (-2792,488): (None,None,8), (-2743,463): (None,None,8), (-2763,518): (260,3,8),
 (-2780,391): (11,0,2), (-2751,354): (11,0,2), (-2749,343): (11,0,2),
 (-2566,227): (111,4,1), (-2562,220): (111,4,1), (-2500,124): (164,4,2), (-2491,140): (164,4,2), (-2459,166): (111,4,1), (-2458,173): (111,4,1), (-2308,209): (None,4,6),
 (-2213,162): (None,None,1), (-2178,147): (None,None,1), (-2135,115): (None,None,1), (-2098,85): (None,None,1), (-2158,35): (None,4,1), (-2077,-76): (150,3,10), (-2046,-56): (None,None,1),
 (-1998,19): (17,4,2), (-1968,12): (None,None,2), (-1978,-4): (None,4,2), (-1932,-9): (None,None,2), (-1941,-26): (None,None,2), (-1883,-50): (22,4,12), (-1899,-103): (None,None,2), (-1881,-120): (None,None,2),
 (-1841,-172): (42,9,7), (-1844,-182): (42,9,7), (-1844,-191): (42,9,7), (-1842,-188): (None,None,7), (-1747,-223): (27,1,2), (-1702,-243): (27,1,2), (-1662,-200): (None,3,10), (-1606,-222): (32,9,3), (-1574,-293): (36,9,3),
 (-1482,-237): (None,None,1), (-1465,-305): (None,None,8), (-1464,-296): (None,None,8), (-1460,-290): (None,None,8), (-1370,-240): (None,None,9), (-1302,-337): (None,None,10), (-1343,-308): (None,None,2),
 (-908,-255): (17,3,10), (-924,-254): (15,9,4), (-999,-251): (16,9,4), (-1014,-234): (16,9,4), (-884,-323): (None,None,10), (-872,-324): (None,3,8), (-714,-452): (24,3,10), (-683,-496): (None,None,2), (-678,-485): (None,None,2),
 (-604,-591): (38,9,3), (-544,-644): (40,5,1), (-543,-649): (None,5,1), (-502,-670): (200,3,10),
 # 淮海中路, west to east
 (-3468,2416): (None,1,5), (-3469,2388): (None,1,5), (-2842,1978): (None,2,15), (-2751,1857): (None,2,7), (-2700,1692): (None,None,5), (-2304,1512): (None,9,3),
 (-1926,1420): (None,4,13), (-1919,1427): (None,None,11), (-1894,1475): (None,None,11), (-1859,1399): (None,None,11), (-2114,1379): (None,None,11), (-2070,1458): (None,None,8), (-2077,1481): (None,None,8), (-1876,1369): (36,4,12), (-1889,1308): (34,4,1),
 (-1796,1233): (120,4,7), (-1786,1247): (120,4,7), (-1694,1274): (None,None,2), (-1694,1259): (20,None,2), (-1726,1285): (22,None,2), (-1782,1339): (None,None,2), (-1393,1120): (None,4,2), (-1427,1069): (None,5,7),
 (-1107,977): (21,5,1), (-1145,993): (22,4,1), (-1150,941): (None,None,7), (-955,836): (18,None,2), (-944,829): (24,3,10),
 (-801,842): (22,9,14), (-793,768): (None,9,14), (-719,786): (22,9,14), (-718,775): (22,9,14), (-513,693): (None,None,2), (-484,703): (None,None,2),
 (-341,511): (None,None,8), (-328,510): (None,None,8), (-282,607): (None,None,8), (-296,595): (None,None,8), (-249,467): (160,4,15), (-164,510): (13,9,4), (49,434): (36,4,7), (-21,461): (None,4,7), (95,419): (None,4,7)}
ADD = [(-2168,12,34,34,.62,160,3,10)]   # the office tower on the 中信泰富广场 podium, missing from both maps: x, z, width, depth, turn, height, style, colour
b = open(F, "rb").read(); b = bytearray(gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b); n = struct.unpack_from("<I", b)[0]; o = 4; hit = {}; C = []
for k in range(n):
    x, y, h, mh, s, nv, cu, sd = struct.unpack_from("<iiHHBBBB", b, o); p = [(x/100+M["x0"]+a/50, y/100+M["y0"]+c/50) for a, c in struct.iter_unpack("<hh", b[o+16:o+16+nv*4])]
    A = X = Y = 0
    for (a, c), (e, f) in zip(p, p[1:]+p[:1]): w = a*f-e*c; A += w; X += (a+e)*w; Y += (c+f)*w
    c = (X/(3*A), -Y/(3*A)) if abs(A) > 1 else p[0]; C.append(c)
    for q, (H, S, P) in L.items():
        if math.dist(c, q) < 2.5 and cu == 0: b[o+12] = (S if S is not None else s & 15) | P << 4; hit[q] = hit.get(q, 0)+1; H and struct.pack_into("<H", b, o+8, round(H*20))
    o += 16+nv*4+nv+(4-nv % 4) % 4
for x, z, w, d, an, h, s, p in ADD:
    if any(math.dist(c, (x, z)) < 1.5 for c in C): continue
    P = [(math.cos(an)*i*w/2-math.sin(an)*j*d/2, math.sin(an)*i*w/2+math.cos(an)*j*d/2) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; r = struct.pack("<iiHHBBBB", round((x-M["x0"])*100), round((-z-M["y0"])*100), h*20, 0, s | p << 4, 4, 0, 90)+b"".join(struct.pack("<hh", round(a*50), round(c*50)) for a, c in P)+bytes(4); b += r; n += 1
struct.pack_into("<I", b, 0, n); print("corrected", len(hit), "of", len(L), "not found", [q for q in L if q not in hit]); open(F, "wb").write(gzip.compress(bytes(b), 9, mtime=0))
