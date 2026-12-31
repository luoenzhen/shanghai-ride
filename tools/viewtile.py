import gzip,struct,numpy as np,cv2,sys
i,j=int(sys.argv[1]),int(sys.argv[2]); d=gzip.open(f'../site/data/t/{i}_{j}.bin').read()
nv,ni,ns,nm,np_=struct.unpack_from('<IIIII',d);o=20
V=np.frombuffer(d,np.uint16,nv*2,o).reshape(-1,2)/65535*400;o+=nv*4;I=np.frombuffer(d,np.uint32,ni,o).reshape(-1,3);o+=ni*4;K=np.frombuffer(d,np.uint8,nv,o);o+=(nv+3)//4*4
S=4;im=np.full((400*S,400*S,3),255,np.uint8);C=[(70,70,72),(190,185,175),(110,190,120),(215,215,215),(170,190,220),(90,140,200)]
P=lambda v:np.stack([v[:,0]*S,(400-v[:,1])*S],-1).astype(np.int32)
for t in I: cv2.fillConvexPoly(im,P(V[t]),C[K[t[0]]])
for k in range(ns):
  a=struct.unpack_from('<HHHHI',d,o+k*12); q=np.array(a[:4]).reshape(2,2)/65535*400; p=P(q); cv2.line(im,tuple(map(int,p[0])),tuple(map(int,p[1])),(0,0,0) if a[4]==0 else (255,60,0),1)
o+=ns*12
for k in range(nm):
  q=np.frombuffer(d,np.int32,8,o+k*36).reshape(4,2)/100; c=struct.unpack_from('<I',d,o+k*36+32)[0]; cv2.fillConvexPoly(im,P(q),(255,255,255) if c==0 else (0,210,255))
o+=nm*36
for k in range(np_):
  x,y,t,r,s,_=struct.unpack_from('<HHBBBB',d,o+k*8); p=P(np.array([[x,y]])/65535*400)[0]; cv2.circle(im,tuple(map(int,p)),[7,6,4,5,1,2,2,3,3,3][t],[(40,140,40),(60,170,60),(0,220,255),(0,0,255),(255,255,255),(0,0,0),(255,120,0),(0,0,0),(80,200,120),(90,90,90)][t],-1)
cv2.imwrite('/home/claude/w/bake/tile.png',im); print(nv,ni,ns,nm,np_)
