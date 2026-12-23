"""Builds the rigged right hand used on the site: smooth-union SDF -> mesh -> auto skin weights."""
import numpy as np, json, struct, sys
from skimage.measure import marching_cubes
H=.034
F={ # joints: mcp, pip, dip, tip  (fingers point to -z, thumb side is -x)
 'index':([-.285,.0,-.80],[.35,.23,.17],-.075,(.098,.088,.08,.07)),
 'middle':([-.095,.015,-.85],[.39,.25,.18],-.02,(.10,.09,.082,.072)),
 'ring':([.095,.01,-.82],[.36,.24,.17],.035,(.097,.088,.08,.07)),
 'pinky':([.27,-.01,-.73],[.28,.18,.145],.10,(.086,.076,.07,.062))}
chains=[]
for n,(m,L,a,r) in F.items():
    p=[np.array(m)]; d=np.array([np.sin(a),0,-np.cos(a)])
    for l in L: p.append(p[-1]+d*l)
    chains.append((n,p,r))
chains.append(('thumb',[np.array(v) for v in ([-.20,-.03,-.20],[-.44,-.05,-.46],[-.55,-.05,-.70],[-.60,-.05,-.90])],(.15,.118,.10,.085)))
def cap(P,a,b,ra,rb):
    ab=b-a; t=np.clip(((P-a)@ab)/(ab@ab),0,1)
    return np.linalg.norm(P-a-t[...,None]*ab,axis=-1)-(ra+(rb-ra)*t)
def smin(a,b,k):
    h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def palm(P):
    q=np.abs(P-np.array([0,0,-.44]))-np.array([.27,.03,.32])
    d=np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-.115
    Q=P*np.array([1,1.35,1]); arm=cap(Q,np.array([0,0,-.1]),np.array([0,0,1.0]),.20,.215)
    d=smin(d,arm,.22)
    heel=cap(P,np.array([-.14,-.05,-.12]),np.array([-.2,-.05,-.36]),.13,.12)
    return smin(d,heel,.12)
def fing(P,c):
    _,p,r=c; d=cap(P,p[0],p[1],r[0],r[1])
    for i in (1,2): d=smin(d,cap(P,p[i],p[i+1],r[i],r[i+1]),.025)
    return d
def sdf(P):
    pm=palm(P); out=pm
    for c in chains: out=np.minimum(out,smin(pm,fing(P,c),.16 if c[0]=='thumb' else .10))
    return out
lo=np.array([-.85,-.36,-1.85]); hi=np.array([.55,.36,1.0])
ax=[np.arange(l,h,H) for l,h in zip(lo,hi)]
G=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
v,f,_,_=marching_cubes(sdf(G).astype(np.float32),0,spacing=(H,)*3); v=v+lo
e=1e-3; n=np.stack([sdf(v+np.eye(3)[i]*e)-sdf(v-np.eye(3)[i]*e) for i in range(3)],-1); n/=np.linalg.norm(n,axis=1,keepdims=True)
fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])
if (fn*n[f[:,0]]).sum()<0: f=f[:,::-1]
# skinning: bone 0 = palm, then 3 per chain
D=np.full((len(v),16),9.); D[:,0]=np.maximum(palm(v),0)
near=np.argmin(np.stack([fing(v,c) for c in chains],-1),-1)
for ci,(nm,p,r) in enumerate(chains):
    m=near==ci
    for i in range(3): D[m,1+ci*3+i]=np.maximum(cap(v[m],p[i],p[i+1],r[i],r[i+1]),0)
W=1/(D+.012)**3
# soften along each joint
order=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,order,1); w/=w.sum(1,keepdims=True)
# colour: warm brown skin, lighter palm side, nails
top=np.array([150,92,60.]); under=np.array([206,146,112.]); t=np.clip(.5-n[:,1]*.9,0,1)[:,None]
c=top*(1-t)+under*t
for nm,p,r in chains:
    d=(p[3]-p[2])/np.linalg.norm(p[3]-p[2]); q=v-(p[3]-d*.0)
    al=q@d; side=np.linalg.norm(np.cross(q,d)*np.array([0,1,0]),axis=1)
    m=(np.abs((al-.005)/.062)**2.6+np.abs(side/.05)**2.6<1)&(n[:,1]>.25)
    c[m]=[238,190,170]
    k=np.linalg.norm(v-(p[1]+[0,r[1],0]),axis=1); c*=1-.13*np.exp(-(k/.06)**2)[:,None]
joints=[[0,0,0]]+[list(map(float,p[i])) for _,p,_ in chains for i in range(3)]
tips=[list(map(float,p[3])) for _,p,_ in chains]
hdr=json.dumps(dict(v=len(v),f=len(f),joints=joints,tips=tips,tipR=[c[2][3] for c in chains])).encode(); hdr+=b' '*((-len(hdr))%4)
b=struct.pack('<I',len(hdr))+hdr
b+=v.astype('<f4').tobytes()+f.astype('<u4').tobytes()
b+=(np.c_[n,np.zeros(len(n))]*127).astype('i1').tobytes()+order.astype('u1').tobytes()
wq=np.round(w*255).astype(int); wq[:,0]+=255-wq.sum(1); b+=wq.astype('u1').tobytes()+np.c_[np.clip(c,0,255),np.full(len(c),255)].astype('u1').tobytes()
open('assets/hand.bin','wb').write(b); print(len(v),len(f),len(b))
