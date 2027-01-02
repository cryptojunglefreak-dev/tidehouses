"""Koh Villa agent: 3D character built from the reference picture. Units: 1 = 1000 px of the picture; Z up, faces -Y.
Writes parts.npz-like dict → agent.json (base64, quantised) for the site's three.js runtime."""
import bpy, bmesh, math, json, base64, sys, io
import numpy as np
from mathutils import Vector, Matrix, geometry
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter

bpy.ops.wm.read_factory_settings(use_empty=True)
PARTS = []   # (object, material, bone or weight function)
V = np.array

# ---------------- skeleton (bind positions) ----------------
BONES = {  # name: (parent, position)
 "hips": (None, (0,0,.690)), "spine": ("hips",(0,0,.760)), "chest": ("spine",(0,0,.930)), "head": ("chest",(0,.01,1.185)),
 "armR": ("chest",(-.160,.005,1.070)), "foreR": ("armR",(-.262,.002,.858)), "handR": ("foreR",(-.178,-.135,.792)),
 "armL": ("chest",(.160,.005,1.070)), "foreL": ("armL",(.238,.020,.862)), "handL": ("foreL",(.318,-.115,.812)),
 "legR": ("hips",(-.078,0,.640)), "shinR": ("legR",(-.082,-.004,.365)), "footR": ("shinR",(-.086,.012,.085)),
 "legL": ("hips",(.078,0,.640)), "shinL": ("legL",(.082,-.004,.365)), "footL": ("shinL",(.086,.012,.085)),
}
BN = list(BONES); BI = {n:i for i,n in enumerate(BN)}; P = {n: V(BONES[n][1]) for n in BN}
ss = lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))

# ---------------- helpers ----------------
def obj_from(verts, faces, name, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float,v)) for v in verts], [], [tuple(map(int,f)) for f in faces]); me.update()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if smooth: me.polygons.foreach_set("use_smooth",[True]*len(me.polygons))
    return o
def apply(o):
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; return o
def mod(o, kind, **kw):
    m = o.modifiers.new(kind, kind)
    for k,v in kw.items(): setattr(m,k,v)
    return o
def smooth_all(o): o.data.polygons.foreach_set("use_smooth",[True]*len(o.data.polygons)); return o
def add(o, mat, weight): PARTS.append((o,mat,weight)); return o
def xf(o, M): o.data.transform(M); o.data.update(); return o

def sdf_mesh(f, lo, hi, h, name, tris):
    ax = [np.arange(lo[i], hi[i]+h, h) for i in range(3)]
    X,Y,Z = np.meshgrid(*ax, indexing="ij")
    D = f(X,Y,Z)
    v,fc,_,_ = marching_cubes(D, 0, spacing=(h,h,h)); v += V(lo)
    o = obj_from(v, fc[:, ::-1], name)
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data); bm.free()
    mod(o,"SMOOTH",factor=.5,iterations=3); apply(o)
    n = len(o.data.polygons)
    if n > tris: mod(o,"DECIMATE",ratio=tris/n); apply(o)
    return smooth_all(o)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def capsule(X,Y,Z,a,b,ra,rb):
    a,b=V(a),V(b); d=b-a; t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/d.dot(d),0,1)
    return np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(ra+(rb-ra)*t), t
def ellips(X,Y,Z,c,r,R=None):
    p=np.stack([X-c[0],Y-c[1],Z-c[2]],-1)
    if R is not None: p=p@np.asarray(R)   # local axes are columns of R
    q=p/V(r); k0=np.sqrt((q**2).sum(-1)); k1=np.sqrt(((q/V(r))**2).sum(-1))+1e-9
    return k0*(k0-1)/k1
def interp(z, zs, vs):
    from scipy.interpolate import PchipInterpolator
    return PchipInterpolator(zs,vs)(np.clip(z,zs[0],zs[-1]))

def box(c, s, bev=.004, seg=3, name="box"):
    x,y,z=[q/2 for q in s]
    vs=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    o=obj_from([V(v)+V(c) for v in vs],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],name)
    if bev: mod(o,"BEVEL",width=bev,segments=seg,limit_method="NONE"); apply(o)
    return hard(o)
def hard(o):   # weighted normals: flat faces stay flat, bevels round
    smooth_all(o); mod(o,"WEIGHTED_NORMAL",keep_sharp=False,weight=100); return apply(o)
def tube(pts, r, seg=8, name="tube", closed=False, caps=True):
    pts=[V(p) for p in pts]; n=len(pts); rs = r if hasattr(r,"__len__") else [r]*n
    vs=[];fs=[]; up=V((0,0,1.)); prev=None
    for i,p in enumerate(pts):
        t = (pts[(i+1)%n]-pts[i-1]) if closed else (pts[min(i+1,n-1)]-pts[max(i-1,0)]); t=t/(np.linalg.norm(t)+1e-12)
        if prev is None: a=np.cross(t,up) if abs(t[2])<.9 else np.cross(t,V((0,1.,0)))
        else: a=prev-t*prev.dot(t)
        a/=np.linalg.norm(a)+1e-12; prev=a; b=np.cross(t,a)
        for j in range(seg): th=2*math.pi*j/seg; vs.append(p+rs[i]*(math.cos(th)*a+math.sin(th)*b))
    for i in range(n if closed else n-1):
        for j in range(seg):
            k=(i+1)%n; fs.append((i*seg+j,i*seg+(j+1)%seg,k*seg+(j+1)%seg,k*seg+j))
    if caps and not closed: fs+= [tuple(range(seg))[::-1], tuple((n-1)*seg+j for j in range(seg))]
    o=obj_from(vs,fs,name); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free(); return o

# ================= SHIRT =================
TZ=[.690,.735,.765,.82,.90,1.00,1.06,1.105,1.14,1.175]
TA=[.140,.143,.154,.153,.158,.170,.170,.128,.082,.056]
TB=[.092,.096,.108,.112,.113,.113,.104,.088,.070,.055]
tA=lambda z: interp(z,TZ,TA); tB=lambda z: interp(z,TZ,TB)
def arm_field(X,Y,Z,s,el,wr,r):
    a1,t1=capsule(X,Y,Z,s,el,r[0],r[1]); a2,t2=capsule(X,Y,Z,el,wr,r[1],r[2])
    # soft folds gathering at the elbow and above the cuff
    ang=np.arctan2(Y-s[1],X-s[0])
    a1=a1+.0034*np.sin(t1*30+1.6*np.sin(ang*2)+.8)*ss(.35,.95,t1)
    a2=a2+.0036*np.sin(t2*24+1.3*np.sin(ang*3))*(1-ss(.35,.8,t2))+.0030*np.sin(t2*40+ang)*ss(.55,.9,t2)
    return smin(a1,a2,.022)
def shirt(X,Y,Z):
    a=tA(Z); b=tB(Z); n=2.35
    q=(np.abs(X/a)**n+np.abs(Y/b)**n)**(1/n)
    d=(q-1)*np.minimum(a,b)
    d=np.maximum(d, np.maximum(.700-Z, Z-1.170))
    # pulls from the armpits towards the tie, blousing over the belt
    fold=.0026*np.sin(36*(Z-.55*np.abs(X))+2*np.sin(X*14))*ss(.05,.12,np.abs(X))*(1-ss(.98,1.05,Z))
    fold+=.0026*np.sin(np.arctan2(Y,X)*13+Z*16)*(1-ss(.75,.84,Z))
    d=d+fold
    L=arm_field(X,Y,Z,(.145,.005,1.052),P["foreL"],P["handL"]*.86+P["foreL"]*.14,(.068,.060,.046))
    R=arm_field(X,Y,Z,(-.145,.005,1.052),P["foreR"],P["handR"]*.86+P["foreR"]*.14,(.068,.064,.050))
    return smin(smin(d,L,.030),R,.030)
def w_arm(side):
    s,e,h=P["arm"+side],P["fore"+side],P["hand"+side]; sg=-1 if side=="R" else 1
    def f(p):
        d1=(e-s)/np.linalg.norm(e-s); u=(p-s)@d1
        X,Y,Z=p.T; dA=np.minimum(capsule(X,Y,Z,s,e,.066,.062)[0],capsule(X,Y,Z,e,h,.062,.048)[0])
        a_=tA(Z); b_=tB(Z); dT=((np.abs(X/a_)**2.35+np.abs(Y/b_)**2.35)**(1/2.35)-1)*np.minimum(a_,b_)
        wa=ss(-.055,.045,u)*ss(-.022,.022,dT-dA)*(sg*X>0)
        wa=np.where(sg*X>.195,1,wa)
        d2=(h-e)/np.linalg.norm(h-e); mid=d1+(-d2); mid=(d1+d2)/np.linalg.norm(d1+d2)
        wf=ss(-.035,.035,(p-e)@mid)*(wa>0.5)
        return wa,wf
    return f
def w_shirt(p):
    W=np.zeros((len(p),len(BN))); z=p[:,2]
    wc=ss(.80,.96,z); ws=ss(.70,.78,z)
    W[:,BI["chest"]]=wc; W[:,BI["spine"]]=(1-wc)*ws; W[:,BI["hips"]]=(1-wc)*(1-ws)
    for s in "RL":
        wa,wf=w_arm(s)(p); W*=(1-wa)[:,None]; W[:,BI["arm"+s]]+=wa*(1-wf); W[:,BI["fore"+s]]+=wa*wf
    return W
add(sdf_mesh(shirt,(-.36,-.24,.690),(.42,.16,1.18),.0052,"shirt",8600),"shirt",w_shirt)

# cuffs
for s in "RL":
    e,h=P["fore"+s],P["hand"+s]; d=(h-e)/np.linalg.norm(h-e); r=.0485 if s=="R" else .045
    c=h-d*.022
    a=np.cross(d,(0,0,1)); a/=np.linalg.norm(a); b=np.cross(d,a)
    prof=[(-.022,r*.97),(-.021,r+.003),(-.016,r+.005),(.016,r+.004),(.021,r+.002),(.022,r-.003),(.016,r-.009),(-.01,r-.012)]
    n=36; vs=[c+d*u+rr*(math.cos(2*math.pi*j/n)*a+math.sin(2*math.pi*j/n)*b) for u,rr in prof for j in range(n)]
    fs=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(prof)-1) for j in range(n)]
    o=obj_from(vs,fs,"cuff"); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    bm.to_mesh(o.data); bm.free()
    # outward check
    f0=o.data.polygons[2*n]; 
    if (V(f0.center)-c-d*((V(f0.center)-c)@d))@V(f0.normal)<0: o.data.flip_normals()
    add(o,"shirt","fore"+s)

# collar: two leaves with pointed fronts
for sg in (-1,1):
    nu,nv=24,5; vs=[]
    for i in range(nu+1):
        u=i/nu; tt=math.pi+(.09-math.pi)*u; tb=math.pi+(.335-math.pi)*u
        k=max(0,(u-.52)/.48); zt=1.208-.046*k**1.4; zb=1.160-.050*k**1.15
        rt=.0650+.004*math.sin(tt); rb=.0935+.010*math.sin(tb)**2
        for j in range(nv+1):
            v=j/nv; A=V((math.sin(tt)*rt,-math.cos(tt)*rt*(1+.12*k)+.006,zt)); B_=V((math.sin(tb)*rb,-math.cos(tb)*rb*(1+.10*k)+.006,zb))
            q=A+(B_-A)*v; q[2]+=.005*math.sin(math.pi*v); q[0]+=.003*math.sin(math.pi*v)*math.sin(tb); q[1]-=.003*math.sin(math.pi*v)*math.cos(tb)*1
            vs.append((sg*q[0],q[1],q[2]))
    fs=[(i*(nv+1)+j,(i+1)*(nv+1)+j,(i+1)*(nv+1)+j+1,i*(nv+1)+j+1) for i in range(nu) for j in range(nv)]
    o=obj_from(vs,fs,"collar"); mod(o,"SOLIDIFY",thickness=.0075,offset=0); apply(o); mod(o,"BEVEL",width=.0022,segments=2,limit_method="ANGLE",angle_limit=.9); apply(o)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
    add(hard(o),"shirt2","chest")

# tie
def strip(zs,ws,ys,th,name):
    nx=6; vs=[]
    for z,w,y in zip(zs,ws,ys):
        for i in range(nx+1):
            t=i/nx*2-1; vs.append((t*w,y+.006*abs(t)**2.5-.002*(abs(t)<.01),z))
    n=nx+1; fs=[(i*n+j,i*n+j+1,(i+1)*n+j+1,(i+1)*n+j) for i in range(len(zs)-1) for j in range(nx)]
    o=obj_from(vs,fs,name); mod(o,"SOLIDIFY",thickness=th,offset=0); apply(o); mod(o,"BEVEL",width=.002,segments=2,limit_method="ANGLE",angle_limit=.9); apply(o)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free(); return hard(o)
zs=np.linspace(1.128,.772,16); ws=np.interp(zs,[.772,.80,1.128],[.037,.0365,.0150])
front=lambda z:-float(tB(z))-.0105
ys=[front(z) for z in zs]
zs=list(zs)+[.752,.7335]; ws=list(ws)+[.018,.0010]; ys=ys+[front(.765),front(.765)]
def w_tie(p):
    W=np.zeros((len(p),len(BN))); wc=ss(.80,.96,p[:,2]); W[:,BI["chest"]]=wc; W[:,BI["spine"]]=1-wc; return W
add(strip(zs,ws,ys,.008,"tie"),"tie",w_tie)
add(strip([1.172,1.166,1.150,1.130,1.117,1.112],[.020,.0265,.0255,.0200,.0175,.014],[-.076,-.088,-.097,-.1015,-.1005,-.094],.020,"knot"),"tie","chest")
def neck(X,Y,Z):
    r=interp(Z,[1.10,1.15,1.20,1.25],[.050,.051,.060,.074]); return np.maximum(np.sqrt(X**2+(Y-.004)**2)-r, np.maximum(1.10-Z,Z-1.245))
add(sdf_mesh(neck,(-.09,-.09,1.09),(.09,.10,1.25),.007,"neck",700),"skin",lambda p:(lambda W:(W.__setitem__((slice(None),BI["head"]),ss(1.15,1.22,p[:,2])),W.__setitem__((slice(None),BI["chest"]),1-ss(1.15,1.22,p[:,2])),W)[2])(np.zeros((len(p),len(BN)))))

# ================= TROUSERS =================
def leg(X,Y,Z,sg):
    cx=sg*interp(Z,[.07,.365,.62],[.086,.082,.078]); cy=interp(Z,[.07,.365,.62],[.010,-.004,.0])
    a=interp(Z,[.055,.20,.365,.50,.64],[.0530,.0545,.0610,.0700,.0740]); b=interp(Z,[.055,.20,.365,.50,.64],[.063,.0625,.068,.080,.094])
    x=X-cx; y=Y-cy; ang=np.arctan2(x,-y)
    k=1+.095*np.exp(-(np.abs(ang)/.17)**1.3)*ss(.06,.16,Z)*1.0                        # pressed crease
    d=(np.sqrt((x/a)**2+(y/b)**2)-k)*np.minimum(a,b)
    d+=.0015*np.sin(Z*95+2.2*np.sin(ang+sg))*np.exp(-((Z-.095)/.030)**2)   # break above the shoe
    d+=.0017*np.sin(Z*70+1.8*np.sin(ang*2))*np.exp(-((Z-.365)/.05)**2)
    return np.maximum(d,np.maximum(.056-Z,Z-.66))
def trousers(X,Y,Z):
    a=interp(Z,[.56,.60,.64,.68,.735],[.130,.1440,.1510,.1520,.1470]); b=interp(Z,[.56,.60,.64,.68,.735],[.080,.090,.0975,.101,.100])
    n=2.3; p=((np.abs(X/a)**n+np.abs((Y-.002)/b)**n)**(1/n)-1)*np.minimum(a,b)
    p=np.maximum(p,np.maximum(.585-Z,Z-.732))
    p=p+.0014*np.sin(60*(Z+.9*np.abs(X)))*np.exp(-((Z-.63)/.03)**2)*(Y<0)
    return smin(p,np.minimum(leg(X,Y,Z,1),leg(X,Y,Z,-1)),.024)-.0012*np.exp(-(X/.004)**2)*0
def w_tr(p):
    W=np.zeros((len(p),len(BN))); z=p[:,2]; l=ss(-.022,.022,p[:,0]); up=ss(.560,.690,z); kn=ss(.325,.405,z)
    W[:,BI["hips"]]=up
    for s,w in (("L",l),("R",1-l)): W[:,BI["leg"+s]]=(1-up)*w*kn; W[:,BI["shin"+s]]=(1-up)*w*(1-kn)
    return W
add(sdf_mesh(trousers,(-.17,-.125,.05),(.17,.125,.74),.0052,"trousers",5200),"trousers",w_tr)

# belt, loops, buckle
def ring(z0,z1,off,a,b,name,nn=72,th=.006,n=2.3):
    vs=[]; pr=[(z0,off-th),(z0,off-.0015),(z0+.0015,off),(z1-.0015,off),(z1,off-.0015),(z1,off-th)]
    for z,o_ in pr:
        for j in range(nn):
            t=2*math.pi*j/nn; c,s=math.cos(t),math.sin(t); k=(abs(c)**n+abs(s)**n)**(-1/n); vs.append(((a+o_)*c*k,(b+o_)*s*k+.002,z))
    fs=[(i*nn+j,i*nn+(j+1)%nn,(i+1)*nn+(j+1)%nn,(i+1)*nn+j) for i in range(5) for j in range(nn)]
    return obj_from(vs,fs,name)
add(ring(.712,.742,.0070,.148,.1015,"belt"),"leather","hips")
def belt_pt(x,off,a=.148,b=.1015,n=2.3): return -((1-abs(x/(a+off))**n)**(1/n))*(b+off)+.002
for x in (-.098,.098,-.045+.0,.062):
    if abs(x)<.07: continue
    y=belt_pt(x,.010); add(xf(box((0,0,0),(.013,.006,.044),.002,2),Matrix.Translation((x,y,.727))@Matrix.Rotation(-x*3.2*-1,4,"Z")),"trousers","hips")
yb=belt_pt(0,.013)
fr=[(.021*a,yb-.001,.727+.0185*b) for a,b in [(-1,-.8),(-.85,-1),(.85,-1),(1,-.8),(1,.8),(.85,1),(-.85,1),(-1,.8)]]
add(tube(fr,.0034,8,"buckle",closed=True),"metal","hips")
add(tube([(-.020,yb-.003,.727),(.0,yb-.005,.727),(.018,yb-.003,.727)],.0022,6,"prong"),"metal","hips")

# ================= SHOES =================
def shoe(sg):
    cx=sg*.088; ang=sg*.16
    M=Matrix.Translation((cx,.012,0))@Matrix.Rotation(ang,4,"Z")
    def up(X,Y,Z):
        w=interp(Y,[-.178,-.165,-.13,-.085,-.03,.03,.062,.078],[.006,.028,.0455,.0505,.046,.040,.034,.010])
        h=interp(Y,[-.178,-.165,-.13,-.085,-.045,-.01,.03,.078],[.030,.040,.050,.060,.078,.098,.104,.100])
        q=(np.abs(X/np.maximum(w,1e-3))**2.5+np.abs(np.maximum(Z-.016,0)/(h-.016))**2.2)**(1/2.3)-1
        d=q*np.minimum(w,h)*.8
        d-=.0016*np.exp(-((Y+.118)/.0035)**2)*0
        d+=.0022*np.exp(-((Y+.112+1.5*X*X*8)/.0022)**2)       # toe-cap seam
        d+=.0018*np.sin(Y*190)*np.exp(-((Y+.066)/.020)**2)*.6  # flex creases
        return np.maximum(d,np.maximum(.012-Z,np.maximum(-.180-Y,Y-.080)))
    o=sdf_mesh(up,(-.06,-.19,.004),(.06,.09,.115),.0042,"shoe",1500); add(xf(o,M),"leather","footL" if sg>0 else "footR")
    # welted sole + heel
    def outline(off,ys):
        w=interp(V(ys),[-.184,-.170,-.13,-.085,-.03,.03,.064,.084],[.004,.031,.0475,.0525,.048,.043,.037,.008])+off; return w
    ys=np.concatenate([np.linspace(-.184,-.14,8),np.linspace(-.12,.05,9),np.linspace(.060,.084,7)])
    w=outline(.002,ys); loop=[(a,y) for a,y in zip(w,ys)]+[(-a,y) for a,y in zip(w[::-1],ys[::-1])]
    def slab(loop,z0,z1,b):
        n=len(loop); vs=[(x,y,z0) for x,y in loop]+[(x,y,z1) for x,y in loop]
        o=obj_from(vs,[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],"sole"); 
        bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
        mod(o,"BEVEL",width=b,segments=2,limit_method="ANGLE",angle_limit=.9); apply(o); return hard(o)
    b="footL" if sg>0 else "footR"
    add(xf(slab(loop,.008,.020,.002),M),"sole",b)
    ih=[i for i,(x,y) in enumerate(loop) if y>.012]; add(xf(slab([loop[i] for i in ih],0,.010,.0015),M),"sole",b)
    ib=[i for i,(x,y) in enumerate(loop) if y<-.055]; add(xf(slab([loop[i] for i in ib],.0005,.010,.0015),M),"sole",b)
    for k,y in enumerate((-.074,-.060,-.046,-.032)):
        h=float(interp(V(y),[-.085,-.045,-.01],[.060,.078,.098]))+.001; ww=.016+.001*k
        pts=[(-ww,y+.004,h-.006),(-ww*.6,y,h-.0005),(0,y-.002,h+.0018),(ww*.6,y,h-.0005),(ww,y+.004,h-.006)]
        add(xf(tube(pts,.0021,6,"lace"),M),"lace",b)
shoe(1); shoe(-1)

# ================= HEAD =================
HZ=1.203; FY=-.118
MID=[(0,.431),(.187,.297),(.168,.058),(0,.001),(-.168,.058),(-.187,.297)]
FRT=[(0,.420),(.148,.292),(.134,.078),(0,.013),(-.134,.078),(-.148,.292)]
EYE=(.0655,1.392); MZ=1.3130
def hface(x,z):  # relief of the face, positive = towards the viewer
    x=np.asarray(x,float); z=np.asarray(z,float); h=np.zeros(np.broadcast(x,z).shape); g=lambda cx,cz,sx,sz:np.exp(-((x-cx)/sx)**2-((z-cz)/sz)**2)
    for s in (-1,1):
        d=np.sqrt((x-s*EYE[0])**2+((z-EYE[1])/.95)**2)
        h=h+.0042*np.exp(-((d-.040)/.0150)**2)
        h=h+.0062*g(s*.087,MZ+.026,.030,.026)-.0036*g(s*.0735,MZ+.021,.009,.011)
    h=h+.0045*g(0,MZ+.040,.060,.032)+.0055*g(0,MZ-.050,.044,.024)
    return h
def head():
    Yf,Ym,Yb,Yk=FY,-.066,.100,.142
    vs=[(x,Yf,HZ+z) for x,z in FRT]+[(x,Ym,HZ+z) for x,z in MID]+[(x*.99,Yb,HZ+z*.995+.001) for x,z in MID]+[(x*.92,Yk,HZ+(z-.21)*.93+.21) for x,z in FRT]
    fs=[tuple(range(6)),tuple(range(18,24))[::-1]]+[(r*6+i,r*6+(i+1)%6,(r+1)*6+(i+1)%6,(r+1)*6+i) for r in range(3) for i in range(6)]
    o=obj_from(vs,fs,"head"); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
    mod(o,"BEVEL",width=.0085,segments=4,limit_method="NONE"); apply(o)
    bm=bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table()
    f=max((f for f in bm.faces if f.normal.y<-.99), key=lambda f:f.calc_area())
    loop=[v for v in f.verts]; co=[(v.co.x,v.co.z) for v in loop]; yf=sum(v.co.y for v in loop)/len(loop)
    poly=V(co)
    def inside(px,pz):
        r=np.ones_like(px,bool); n=len(poly); cx,cz=poly.mean(0)
        for i in range(n):
            a,b=poly[i],poly[(i+1)%n]; s=(b[0]-a[0])*(pz-a[1])-(b[1]-a[1])*(px-a[0]); s0=(b[0]-a[0])*(cz-a[1])-(b[1]-a[1])*(cx-a[0]); L=np.hypot(*(b-a))
            r&=(s*np.sign(s0)/L)>.006
        return r
    pts=[]
    gx,gz=np.meshgrid(np.arange(-.14,.1401,.0125),np.arange(HZ,HZ+.43,.0125)); pts+=list(zip(gx.ravel(),gz.ravel()))
    for s in (-1,1):   # finer around the eyes and the mouth
        for rr,n in ((.030,20),(.037,28),(.043,32),(.049,32),(.056,32),(.065,28)): pts+=[(s*EYE[0]+rr*math.cos(2*math.pi*k/n),EYE[1]+.95*rr*math.sin(2*math.pi*k/n)) for k in range(n)]
    gx,gz=np.meshgrid(np.arange(-.108,.1081,.0072),np.arange(MZ-.07,MZ+.045,.0072)); pts+=list(zip(gx.ravel(),gz.ravel()))
    pts=V(pts); pts=pts[inside(pts[:,0],pts[:,1])]
    keep=[]; 
    for p in pts[::-1]:
        if not keep or np.min(np.hypot(*(V(keep)-p).T))>.0042: keep.append(p)
    pts=V(keep); allp=[Vector(c) for c in co]+[Vector(p) for p in pts]; n=len(co)
    r=geometry.delaunay_2d_cdt(allp,[(i,(i+1)%n) for i in range(n)],[list(range(n))],1,1e-6)
    bm.faces.remove(f); idx={}
    edge=lambda x,z:min(1,max(0,1))
    for i,c in enumerate(r[0]):
        src=r[3][i]; b=[k for k in src if k<n]
        idx[i]=loop[b[0]] if b else bm.verts.new((c.x,yf-float(hface(c.x,c.y)),c.y))
    for t in r[2]:
        q=[idx[k] for k in t]
        if len(set(q))==3:
            try: bm.faces.new(q)
            except ValueError: pass
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free(); smooth_all(o)
    global FACEY; FACEY=yf
    return hard(o)
add(head(),"skin","head")
fy=lambda x,z:FACEY-float(hface(x,z))

# brows
for s in (-1,1):
    pts=[];rs=[]
    for i in range(13):
        u=i/12; x=s*(.030+.080*u); z=1.4655+.0125*math.sin(math.pi*min(1,u*1.05)**.8)-.020*u**2.2-.002
        pts.append((x,fy(x,z)-.0010,z)); rs.append(.0092*(1-.10*(1-u))*(1-u**3.2*.80)*(1 if i else .7))
    o=tube(pts,rs,10,"brow"); 
    for v in o.data.vertices: pass
    add(smooth_all(o),"brow",("node","brow"+("L" if s>0 else "R"),(s*.066,FACEY,1.465)))

# eyes: ball + lids (each its own node)
EC=lambda s:(s*EYE[0],FACEY+.0150,EYE[1]); ER=.0425
def ball():
    rings=[0,10,20,30,40,50,62,80,100]; n=36; vs=[];fs=[]
    for a in rings:
        for j in range(n): t=2*math.pi*j/n; r=math.radians(a); vs.append((ER*math.sin(r)*math.cos(t),-ER*math.cos(r),ER*math.sin(r)*math.sin(t)))
    for i in range(len(rings)-1):
        for j in range(n): fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    return vs,fs,rings,n
def lid(a0,a1,r,name):  # shell around the x axis from angle a0 to a1 (deg, 0 = forward, 90 = up)
    nu,nv=20,10; vs=[]
    for k,rr in ((0,r),(1,r-.0035)):
        for i in range(nv+1):
            a=math.radians(a0+(a1-a0)*i/nv)
            for j in range(nu+1):
                th=math.pi*(j/nu); sx=-math.cos(th); rad=math.sin(th); vs.append((rr*sx,-rr*rad*math.cos(a),rr*rad*math.sin(a)))
    m=nu+1; g=(nv+1)*m; fs=[]
    for i in range(nv):
        for j in range(nu): a=i*m+j; fs+= [(a,a+1,a+m+1,a+m),(g+a,g+a+m,g+a+m+1,g+a+1)]
    for j in range(nu): fs.append((j,g+j,g+j+1,j+1))
    o=obj_from(vs,fs,name); return o
for s in (-1,1):
    c=EC(s); nm="L" if s>0 else "R"
    vs,fs,_,_=ball(); o=obj_from([V(v)+V(c) for v in vs],fs,"eye"+nm)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
    f=o.data.polygons[200]; 
    if (V(f.center)-V(c))@V(f.normal)<0: o.data.flip_normals()
    add(o,"eye",("node","eye"+nm,c))
    for a0,a1,r,kind in ((45,175,ER+.0042,"lidU"),(-50,-150,ER+.0022,"lidD")):
        o=lid(a0,a1,r,kind+nm); o.data.transform(Matrix.Translation(c)); bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
        f=min(o.data.polygons,key=lambda f:-np.linalg.norm(V(f.center)-V(c))); 
        if (V(f.center)-V(c))@V(f.normal)<0: o.data.flip_normals()
        add(o,"skin",("node",kind+nm,c))
    # lash line on the upper lid's edge
    a=math.radians(44); rr=ER+.0036; pts=[V(c)+V((-rr*math.cos(t),-rr*math.sin(t)*math.cos(a),rr*math.sin(t)*math.sin(a))) for t in np.linspace(.18,math.pi-.18,18)]
    add(tube(pts,[.0012+.0016*math.sin(math.pi*i/17) for i in range(18)],6,"lash"),"brow",("node","lidU"+nm,c))
    # highlight
    d=V((.30,-.86,.34)); d/=np.linalg.norm(d); a1=np.cross(d,(0,0,1)); a1/=np.linalg.norm(a1); b1=np.cross(a1,d)
    q=V(c)+d*(ER+.0006); n=14; add(obj_from([q-d*0]+[q+.0066*(math.cos(2*math.pi*k/n)*a1+math.sin(2*math.pi*k/n)*b1)-d*.0004 for k in range(n)],[(0,1+k,1+(k+1)%n) for k in range(n)],"glint"),"glint","head")

# mouth with morph targets: smile (basis), open (talking), calm
def mouth_curves(kind):
    if kind=="smile": return .0720,.0250,-.0035,-.0225
    if kind=="open":  return .0560,.0130,.0015,-.0420
    if kind=="calm":  return .0520,.0085,-.0030,-.0060
def mouth_geo(kind,part):
    w,cz,up,lo=mouth_curves(kind); N=24; vs=[]
    crv=lambda u,m: MZ+m+(cz-m)*abs(u)**2.1
    if part=="dark":
        M=5
        for j in range(M+1):
            for i in range(N+1):
                u=(i/N*2-1); x=w*u; z=crv(u,up)+(crv(u,lo)-crv(u,up))*j/M; vs.append((x,fy(x,z)-.0012+.0035*math.sin(math.pi*j/M)*(1-u*u),z))
        m=N+1; return vs,[(j*m+i,(j+1)*m+i,(j+1)*m+i+1,j*m+i+1) for j in range(M) for i in range(N)]
    if part=="teeth":
        M=4; f0,f1={"smile":(.27,.93),"open":(.04,.40),"calm":(.3,.7)}[kind]
        for j in range(M+1):
            for i in range(N+1):
                u=(i/N*2-1)*.86; x=w*u; a,b=crv(u,up),crv(u,lo); z=a+(b-a)*(f0+(f1-f0)*j/M); vs.append((x,fy(x,z)-.0019-.0008*math.sin(math.pi*j/M)+(.0028 if kind=="calm" else 0),z))
        m=N+1; return vs,[(j*m+i,(j+1)*m+i,(j+1)*m+i+1,j*m+i+1) for j in range(M) for i in range(N)]
    if part=="lip":
        pts=[]; K=26
        for i in range(K+1): u=-1+2*i/K; x=w*1.02*u; z=crv(u,up)+.0008; pts.append((x,z,1))
        for i in range(1,K): u=1-2*i/K; x=w*1.02*u; z=crv(u,lo)-.0012; pts.append((x,z,-1))
        n=len(pts); S=6
        for i,(x,z,sd) in enumerate(pts):
            x0,z0,_=pts[i-1]; x1,z1,_=pts[(i+1)%n]; t=V((x1-x0,z1-z0)); t/=np.linalg.norm(t)+1e-9; nn=V((-t[1],t[0]))
            uu=abs(x)/(w*1.02); r=(.0030 if sd>0 else .0036)*(1-.55*uu**4)+.0004
            for k in range(S): a=2*math.pi*k/S; X=x+nn[0]*r*math.cos(a); Zz=z+nn[1]*r*math.cos(a); vs.append((X,fy(x,z)-r*.55*math.sin(a)-.0002,Zz))
        return vs,[(i*S+k,i*S+(k+1)%S,((i+1)%n)*S+(k+1)%S,((i+1)%n)*S+k) for i in range(n) for k in range(S)]
MORPH={}
for part,mat in (("dark","mouth"),("teeth","teeth"),("lip","skin")):
    vs,fs=mouth_geo("smile",part); o=obj_from(vs,fs,"m_"+part)
    c=V([v.normal for v in o.data.vertices])[:,1].mean() if part!="lip" else None
    if part!="lip" and c>0: o.data.flip_normals()
    if part=="lip":
        ctr=V(vs[:6]).mean(0); f=o.data.polygons[0]
        if (V(f.center)-ctr)@V(f.normal)<0: o.data.flip_normals()
    MORPH[o.name]={k:V(mouth_geo(k,part)[0])-V(vs) for k in ("open","calm")}
    add(o,mat,("node","mouth",(0,FACEY,MZ)))

# ================= TABLET + LEFT HAND =================
TC=V((.300,-.185,.872))
TM=Matrix.Translation(TC)@Matrix.Rotation(math.radians(-7),4,"Z")@Matrix.Rotation(math.radians(15),4,"Y")@Matrix.Rotation(math.radians(-13),4,"X")
TW,TH,TT=.190,.318,.013
def rrect(w,h,r,n=6):
    pts=[]
    for cx,cz,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for k in range(n+1): a=math.radians(a0+90*k/n); pts.append((cx+r*math.cos(a),cz+r*math.sin(a)))
    return pts
def slabY(pts,y0,y1,bev,name):
    n=len(pts); o=obj_from([(x,y0,z) for x,z in pts]+[(x,y1,z) for x,z in pts],[tuple(range(n)),tuple(range(n,2*n))[::-1]]+[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(n)],name)
    bm=bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(o.data); bm.free()
    mod(o,"BEVEL",width=bev,segments=3,limit_method="ANGLE",angle_limit=1.0); apply(o); return hard(o)
add(xf(slabY(rrect(TW,TH,.020),-TT/2,TT/2,.0035,"tabbody"),TM),"metal","handL")
add(xf(slabY(rrect(TW-.006,TH-.006,.018),-TT/2-.0012,-TT/2+.002,.0008,"glass"),TM),"glass","handL")
sw,sh=TW-.024,TH-.026; pts=rrect(sw,sh,.010,5); n=len(pts)
o=obj_from([(0,-TT/2-.0017,0)]+[(x,-TT/2-.0017,z) for x,z in pts],[(0,1+i,1+(i+1)%n) for i in range(n)],"screen")
uv=o.data.uv_layers.new(name="UVMap"); 
for l in o.data.loops: c=o.data.vertices[l.vertex_index].co; uv.data[l.index].uv=(c.x/sw+.5,c.z/sh+.5)
if o.data.polygons[0].normal.y>0: o.data.flip_normals()
add(xf(o,TM),"screen","handL")
TMi=np.array(TM.inverted())
def handL(X,Y,Z):
    p=np.stack([X,Y,Z,np.ones_like(X)],-1)@TMi.T; x,y,z=p[...,0],p[...,1],p[...,2]; ed=TW/2; d=None
    u=lambda a,b,k=.012:(b if a is None else smin(a,b,k))
    d=u(d,ellips(x,y,z,(ed-.012,.034,-.070),(.034,.021,.052)))                  # palm behind the tablet
    w=V(np.array(TMi)@np.append(P["handL"]-(P["handL"]-P["foreL"])*.16,1))[:3]; c,_=capsule(x,y,z,(ed-.022,.036,-.085),w,.030,.031); d=u(d,c,.022)
    for lz,ln in ((-.020,1.0),(-.054,1.05),(-.088,1.02),(-.119,.90)):
        a=(ed-.004,.034,lz); b=(ed+.020,.014,lz); cc=(ed+.0185,-.0145,lz+.001); e=(ed-.024*ln,-.0235,lz+.003)
        q,_=capsule(x,y,z,a,b,.0185,.0190); q2,_=capsule(x,y,z,b,cc,.0190,.0188); q3,_=capsule(x,y,z,cc,e,.0188,.0160)
        d=u(d,smin(smin(q,q2,.006),q3,.006),.0035)
    q,_=capsule(x,y,z,(ed-.004,.032,-.022),(ed+.021,.022,.016),.0200,.0185); q2,_=capsule(x,y,z,(ed+.021,.022,.016),(ed+.027,.008,.050),.0180,.0150); d=u(d,smin(q,q2,.006),.006)
    return d
add(sdf_mesh(handL,(.20,-.27,.68),(.46,-.02,.96),.0036,"handL",2600),"skin","handL")

# ================= HOUSE + RIGHT HAND =================
HC=V((-.052,-.205,.7745)); HM=Matrix.Translation(HC)@Matrix.Rotation(math.radians(5),4,"Z")
def hx(o): return xf(o,HM)
bw,bh,ap,dp=.168,.098,.196,.118
pent=[(-bw/2,0),(bw/2,0),(bw/2,bh),(0,ap-.006),(-bw/2,bh)]
add(hx(slabY(pent,-dp/2,dp/2,.0022,"hbody")),"wood","handR")
sl=math.atan2(ap-bh,bw/2)
for s in (-1,1):
    L=.130; o=box((0,0,0),(L,dp+.030,.0125),.003,3)
    M=Matrix.Translation((s*(L/2*math.cos(sl)-.0025),0,ap+.006-L/2*math.sin(sl)))@Matrix.Rotation(s*sl,4,"Y"); add(hx(xf(o,M)),"wood","handR")
add(hx(box((.052,.018,.178),(.026,.026,.060),.002,2)),"wood","handR"); add(hx(box((.052,.018,.207),(.033,.033,.010),.002,2)),"wood","handR")
for cx,cz,wd in ((.0,.116,.032),(-.045,.060,.032)):
    add(hx(box((cx,-dp/2-.0002,cz),(wd,.002,wd),0)),"wooddark","handR")
    t=.0032
    for a,b,w_,h_ in ((0,wd/2,wd+t,t),(0,-wd/2,wd+t,t),(wd/2,0,t,wd+t),(-wd/2,0,t,wd+t),(0,0,t,wd),(0,0,wd,t)): add(hx(box((cx+a,-dp/2-.002,cz+b),(w_,.005,h_),.0008,1)),"wood","handR")
add(hx(box((.026,-dp/2-.0002,.034),(.038,.003,.066),0)),"wooddark","handR")
for a,b,w_,h_ in ((.0,.034,.044,.0036),(-.0205,0,.0036,.068),(.0205,0,.0036,.068)): add(hx(box((.026+a,-dp/2-.002,.034+b),(w_,.006,h_),.0008,1)),"wood","handR")
add(hx(tube([(.0125,-dp/2-.002,.036),(.0125,-dp/2-.0065,.036)],.0026,8,"knob")),"metal","handR")
def handR(X,Y,Z):
    u=lambda a,b,k=.012:(b if a is None else smin(a,b,k)); z0=.7745
    d=ellips(X,Y,Z,(-.110,-.196,z0-.016),(.060,.050,.021))
    w=P["handR"]-(P["handR"]-P["foreR"])*.16
    c,_=capsule(X,Y,Z,(-.140,-.180,z0-.006),w,.029,.034); d=u(d,c,.030)
    for i,(y,ln) in enumerate(((-.246,.92),(-.217,1.0),(-.188,.97),(-.161,.82))):
        a=(-.082,y,z0-.019); b=(-.030+.02*ln,y-.004,z0-.0175); e=(.006+.036*(ln-.5)*2,y-.006,z0-.006)
        q,_=capsule(X,Y,Z,a,b,.0165,.0155); q2,_=capsule(X,Y,Z,b,e,.0155,.0120); d=u(d,smin(q,q2,.008),.0045)
    q,_=capsule(X,Y,Z,(-.158,-.222,z0+.004),(-.146,-.262,z0+.028),.021,.0175); q2,_=capsule(X,Y,Z,(-.146,-.262,z0+.028),(-.104,-.283,z0+.034),.0170,.0145); d=u(d,smin(q,q2,.010),.016)
    return d
add(sdf_mesh(handR,(-.27,-.32,.70),(.07,-.06,.86),.0036,"handR",2400),"skin","handR")

import os; exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"export.py")).read())
