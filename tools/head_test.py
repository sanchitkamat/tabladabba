"""Which head makes the best dabba bayan? A 2D drum model, not a lab bench.
Membrane/plate on a real grid + off-centre tape patch + air carried by the head + the spring of the air trapped in the tub
+ an optional hole in the base + damping. Prints a table and writes one simulated Ghe per candidate."""
import numpy as np, json, sys
from scipy.sparse import diags, lil_matrix
from scipy.sparse.linalg import eigsh
from scipy.linalg import eigh
RHO,C=1.18,346.
def grid(a,n=61):
    h=2*a/(n-1); xs=np.linspace(-a,a,n); X,Y=np.meshgrid(xs,xs,indexing='ij'); I=-np.ones((n,n),int); m=X**2+Y**2<(a*.999)**2; I[m]=np.arange(m.sum()); N=m.sum(); L=lil_matrix((N,N))
    for i,j in zip(*np.where(m)):
        k=I[i,j]; L[k,k]=4/h**2
        for di,dj in((1,0),(-1,0),(0,1),(0,-1)):
            q=I[i+di,j+dj] if 0<=i+di<n and 0<=j+dj<n else -1
            if q>=0: L[k,q]=-1/h**2
    w,v=eigsh(L.tocsc(),k=46,sigma=0); v=v/h; return X[m],Y[m],h,w,v
G={}
def drum(a,V,T,sig,D=0,eta=.04,patch=.10,pr=.36,off=.2,hole=0,wall=.0006,press=None,strike=(-.76,0),dT=0):
    if a not in G: G[a]=grid(a)
    x,y,h,k2,ph=G[a]; n=len(k2); k=np.sqrt(k2); A=h*h
    pm=((x)**2+(y+off*a)**2<(pr*a)**2)*patch
    M=np.diag(np.full(n,sig)+2*RHO/k*.85)+(ph*(pm*A)[:,None]).T@ph
    K=np.diag((T+dT)*k2+D*k2**2)
    if press is not None: # wrist resting on the near side
        c=((x)**2+(y-.62*a)**2<(press*a)**2)*2e6; K=K+(ph*(c*A)[:,None]).T@ph
    Q=ph.sum(0)*A; s=RHO*C*C/V; K=K+s*np.outer(Q,Q)
    if hole:
        S=np.pi*hole**2; mh=RHO*S*(wall+1.6*hole); M=np.block([[M,np.zeros((n,1))],[np.zeros((1,n)),np.array([[mh]])]]); K=np.block([[K,(s*Q*S)[:,None]],[(s*Q*S)[None],np.array([[s*S*S]])]]); Q=np.r_[Q,S]
    w2,U=eigh(K,M); f=np.sqrt(np.maximum(w2,0))/2/np.pi; om=2*np.pi*f; q=Q@U
    i=np.argmin((x-strike[1]*a)**2+(y-strike[0]*a)**2); drive=(ph[i]@U[:n]) if hole else ph[i]@U
    # structural loss is on the material's share of stiffness, air spring is nearly lossless
    Ks=np.diag((T+dT)*k2+D*k2**2); share=np.array([U[:n,j]@Ks@U[:n,j] for j in range(len(f))])/np.maximum(w2,1)
    g=.5*(eta*om*np.clip(share,0,1)+RHO*om**2*q**2/(4*np.pi*C)+(8 if not hole else 14))
    return f,g,drive,q,om
def sound(f,g,dr,q,om,sr=44100,dur=1.6,contact=.005,glide=None):
    t=np.arange(int(sr*dur))/sr; o=np.zeros_like(t); r=1 if glide is None else glide
    ph=np.cumsum(np.ones_like(t)*r)/sr
    for j in range(len(f)):
        if f[j]<30 or f[j]>9000: continue
        W=om[j]; shp=abs(np.cos(W*contact/2)/(1-(W*contact/np.pi)**2+1e-9)); shp=min(shp,1)
        # above a few hundred Hz modes that push no net air still radiate a little
        rad=abs(q[j])*np.sign(q[j]*dr[j]+1e-12)+.012*np.sqrt(abs(1))*min(1,(f[j]/900))*.02
        o+=abs(dr[j])*rad*W*shp*np.exp(-g[j]*t)*np.sin(2*np.pi*f[j]*ph)
    return o
MU=.4225e6
def latex(h0,lam): return MU*h0*(1-lam**-6), 930*h0/lam**2
def tape(l,pull=170): return pull*l, .046*l
BIG=(.072,.00095); SMALL=(.056,.00046)
def cand(R):
    a,V=R; o={}
    T,s=latex(.00025,1.4); o['Balloon, sealed tub']=dict(T=T,sig=s,eta=.05); o['Balloon + hole']=dict(T=T,sig=s,eta=.05,hole=.0125)
    T,s=latex(.00050,1.4); o['Two balloons + hole']=dict(T=T,sig=s,eta=.06,hole=.0125)
    T,s=latex(.00010,1.35); o['Latex glove + hole']=dict(T=T,sig=s,eta=.05,hole=.0125)
    D=1.35e9*.0006**3/12/(1-.42**2); o['Plastic lid, sealed']=dict(T=25,sig=.54,D=D*2.2,eta=.09); o['Plastic lid + hole']=dict(T=25,sig=.54,D=D*2.2,eta=.09,hole=.0125)
    T,s=tape(4); o['Tape head, sealed']=dict(T=T,sig=s,D=.0006,eta=.045); o['Tape head + hole']=dict(T=T,sig=s,D=.0006,eta=.045,hole=.0125)
    return o
def one(p,R,rng,force=8.):
    """One randomly imperfect build and hit. Returns pitch, ring, clarity, level, bend, sound."""
    a,V=R; q={k:v for k,v in p.items() if k!='EH'}; u=lambda l,h:rng.uniform(l,h); q['T']=p['T']*u(.75,1.3); q['sig']=p['sig']*u(.85,1.15); q['eta']=p['eta']*u(.7,1.5); q['patch']=u(.06,.22); q['off']=u(.12,.28); contact=u(.0045,.0085); q['strike']=(-u(.55,.8),u(-.15,.15)); V=V*u(.92,1.08)
    f,g,dr,Q,om=drum(a,V,**q); s=sound(f,g,dr,Q,om,dur=1.0,contact=contact); n=len(s); S=np.abs(np.fft.rfft(s*np.exp(-np.arange(n)/44100/.12),2*n))**2; fr=np.fft.rfftfreq(2*n,1/44100); w=fr>45; pk=fr[w][np.argmax(S[w])]
    near=abs(np.log2(np.maximum(fr,1)/pk))<.09; clar=S[near&w].sum()/S[w].sum(); j=int(np.argmin(abs(f-pk)))
    # wrist push: same force on every head. The dent stretches it, and stretch raises tension by the head's own stiffness.
    T,D=q['T'],q.get('D',0); d=force/(2*np.pi*T/np.log(1/.3)+16*np.pi*D/a**2); d=min(d,.025); dT=p['EH']*.5*(d/a)**2
    f2=drum(a,V,**{**q,'dT':dT})[0]; bend=12*np.log2(f2[j]/f[j])
    return pk,6.91/g[j],clar,20*np.log10(np.sqrt(np.mean(s[:4410]**2))+1e-12),bend,d*1000,s
def run(R,N=120,seed=4):
    o={}
    for n,p in cand(R).items():
        p['EH']=6*MU*(.0005 if 'Two' in n else .0001 if 'glove' in n else .00025)/1.4**2 if ('alloon' in n or 'glove' in n) else 1.35e9*.0006 if 'lid' in n else 1.9e9*.000028*4
        rng=np.random.default_rng(seed); r=[one(p,R,rng) for _ in range(N)]; m=np.array([x[:6] for x in r]); med=np.median(m,0); i=int(np.argmin(abs(np.log(m[:,0]/med[0]))+abs(m[:,1]-med[1])+abs(m[:,2]-med[2]))); o[n]=dict(med=med,q1=np.percentile(m,25,0),q3=np.percentile(m,75,0),s=r[i][6])
    return o
if __name__=='__main__':
    import pickle
    a=.1; G[a]=grid(a); k=np.sqrt(G[a][3]); print('ideal membrane ratios',np.round(k[[0,1,3,5]]/k[0],3),'(theory 1 1.594 2.136 2.296)'); res={}
    for who,R in(('BIG',BIG),('SMALL',SMALL)):
        res[who]=o=run(R); print(f'\n{who}: {R[0]*200:.0f} cm wide, {R[1]*1e6:.0f} ml. Median of 120 builds (middle half in brackets)'); ref=next(iter(o.values()))['med'][3]
        print(f"{'head':22}{'pitch Hz':>18}{'ring s':>8}{'one-note':>9}{'level dB':>9}{'bend st':>9}{'dent mm':>8}")
        for n,v in o.items(): m=v['med']; print(f"{n:22}{m[0]:6.0f} ({v['q1'][0]:.0f}-{v['q3'][0]:.0f})".ljust(40)+f"{m[1]:8.2f}{m[2]:9.0%}{m[3]-ref:9.1f}{m[4]:+9.1f}{m[5]:8.1f}")
    pickle.dump(res,open('/tmp/t/heads.pkl','wb'))
