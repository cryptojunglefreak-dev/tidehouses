import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"../../src/components/agent3d/agent.model.json")
from mathutils.bvhtree import BVHTree
# ---- collect triangles with corner normals ----
data=[]; allv=[]; allf=[]; off=0
for o,mat,wt in PARTS:
    me=o.data; me.calc_loop_triangles()
    nv=len(me.vertices); co=np.empty(nv*3,np.float32); me.vertices.foreach_get("co",co); co=co.reshape(-1,3)
    nt=len(me.loop_triangles); lt=np.empty(nt*3,np.int32); me.loop_triangles.foreach_get("loops",lt)
    lv=np.empty(len(me.loops),np.int32); me.loops.foreach_get("vertex_index",lv)
    cn=np.empty(len(me.loops)*3,np.float32); me.corner_normals.foreach_get("vector",cn); cn=cn.reshape(-1,3)
    uv=None
    if me.uv_layers: uv=np.empty(len(me.loops)*2,np.float32); me.uv_layers[0].data.foreach_get("uv",uv); uv=uv.reshape(-1,2)[lt]
    vi=lv[lt]; data.append(dict(name=o.name,mat=mat,wt=wt,co=co,vi=vi,pos=co[vi],nor=cn[lt],uv=uv))
    if mat not in("glint","screen","brow","mouth","teeth") and not o.name.startswith(("m_lip","lidD")): allv.append(co); allf.append(vi.reshape(-1,3)+off); off+=nv
AV=np.concatenate(allv); AF=np.concatenate(allf)
bvh=BVHTree.FromPolygons([tuple(map(float,v)) for v in AV],[tuple(map(int,f)) for f in AF])
# ---- ambient occlusion, cosine-weighted rays ----
K=40; gi=np.arange(K)+.5; ph=gi*2.399963; rr=np.sqrt(gi/K); loc=np.stack([rr*np.cos(ph),rr*np.sin(ph),np.sqrt(1-rr**2)],-1)
def ao(p,n,dist):
    out=np.ones(len(p))
    for i,(a,b) in enumerate(zip(p,n)):
        t=np.cross(b,(0,0,1) if abs(b[2])<.9 else (1,0,0)); t/=np.linalg.norm(t)+1e-9; s=np.cross(b,t)
        o=Vector(map(float,a+b*.0016)); h=0
        for d in loc:
            r=bvh.ray_cast(o,Vector(map(float,d[0]*t+d[1]*s+d[2]*b)),dist)
            if r[0] is not None: h+=1-(r[3]/dist)**1.0*.6
        out[i]=1-h/K
    return out
def uvgen(d,p,n):
    m=d["mat"]
    if d["uv"] is not None: return None
    if m=="wood":
        q=(np.c_[p,np.ones(len(p))]@np.array(HM.inverted()).T)[:,:3]; nn=n@np.array(HM.to_3x3()); a=np.abs(nn); k=a.argmax(1)
        u=np.where(k==0,q[:,1],q[:,0]); v=np.where(k==2,q[:,1],q[:,2]); return np.c_[u,v]*4.2
    if m in("shirt","shirt2","tie","trousers"):
        if m=="shirt": return np.c_[p[:,0]+p[:,1]*.55,p[:,2]+p[:,1]*.25]*3.1
        return np.c_[p[:,0]+p[:,1]*.7,p[:,2]]*3.6
    return np.zeros((len(p),2))
skinned={}; nodes=[]
tot=0
for d in data:
    key=np.round(np.c_[d["pos"]*20000,d["nor"]*24,(d["uv"]*4000 if d["uv"] is not None else np.zeros((len(d["pos"]),2)))]).astype(np.int64)
    _,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.ravel()
    # keep first-appearance order (better for compression and the vertex cache)
    order=np.argsort(first); rank=np.empty_like(order); rank[order]=np.arange(len(order)); first=first[order]; idx=rank[inv]
    p=d["pos"][first].astype(float); n=d["nor"][first].astype(float); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    u=uvgen(d,p,n); u=d["uv"][first] if u is None else u
    A=np.ones(len(p)) if d["mat"] in("glint","screen","glass") else ao(p,n,.11)
    if d["mat"]=="eye":  # colour bands by angle are done in the runtime from uv.x = angle/180
        c=V(d["wt"][2]); q=p-c; u=np.c_[np.degrees(np.arccos(np.clip(-q[:,1]/np.linalg.norm(q,axis=1),-1,1)))/180,np.arctan2(q[:,2],q[:,0])/(2*math.pi)+.5]; A=.35+.65*A
    rec=dict(pos=p,nor=n,uv=u,ao=A,idx=idx)
    tot+=len(idx)//3
    w=d["wt"]
    if isinstance(w,tuple):
        mo=MORPH.get(d["name"]); 
        if mo: rec["morph"]={k:x[d["vi"][first]] for k,x in mo.items()}
        nodes.append((w[1],w[2],d["mat"],rec))
    else:
        W=w(p) if callable(w) else np.eye(len(BN))[[BI[w]]*len(p)]
        W=W/np.maximum(W.sum(1,keepdims=True),1e-9); rec["W"]=W; skinned.setdefault(d["mat"],[]).append(rec)
def cat(rs):
    o={k:np.concatenate([r[k] for r in rs]) for k in("pos","nor","uv","ao")}; off=0; ix=[]
    for r in rs: ix.append(r["idx"]+off); off+=len(r["pos"])
    o["idx"]=np.concatenate(ix)
    if "W" in rs[0]: o["W"]=np.concatenate([r["W"] for r in rs])
    return o
meshes=[(None,None,m,cat(rs)) for m,rs in skinned.items()]
g={}
for nm,c,m,r in nodes: g.setdefault((nm,tuple(map(float,c)),m,"morph" in r and id(r)),[]).append(r)
for (nm,c,m,_),rs in g.items():
    r=cat(rs); 
    if "morph" in rs[0]: r["morph"]=rs[0]["morph"]
    meshes.append((nm,c,m,r))
# ---- to three.js axes (x, z, -y) and quantise ----
T=lambda a:np.c_[a[:,0],a[:,2],-a[:,1]]
buf=bytearray(); head_=dict(scale=1/19000,bones=[dict(name=n,parent=(BN.index(BONES[n][0]) if BONES[n][0] else -1),pos=[round(float(x),5) for x in T(V([P[n]]))[0]]) for n in BN],meshes=[])
def put(a,k=1):
    # delta-coded along k interleaved channels, channel by channel: compresses far better
    if k: a=a.reshape(-1,k).T; a=np.concatenate([a[:,:1],np.diff(a,axis=1)],1).astype(a.dtype).ravel()
    while len(buf)%4: buf.append(0)
    s=len(buf); buf.extend(a.tobytes()); return [s,int(a.size)]
for nm,c,m,r in meshes:
    base=V(c) if c is not None else V((0,0,0))
    e=dict(mat=m,pos=put(np.round(T(r["pos"]-base)*19000).astype("<i2"),3),nor=put(np.round(T(r["nor"])*127).astype("i1"),3),ao=put(np.round(np.clip(r["ao"],0,1)*255).astype("u1")),idx=put(r["idx"].astype("<u2")),n=len(r["pos"]))
    assert len(r["pos"])<65536
    if m in("wood","shirt","tie","trousers","screen","eye"): e["uv"]=put(np.round((r["uv"])*8000).astype("<i2"),2)
    if nm: e["node"]=nm; e["at"]=[round(float(x),5) for x in T(V([c]))[0]]
    if "W" in r:
        W=r["W"]; o=np.argsort(-W,axis=1)[:,:3]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True)
        if (w[:,0]>.999).all(): e["ski"]=put(o[:,0].astype("u1"))
        else: e["skin"]=put(o.astype("u1"),3); e["wgt"]=put(np.round(w*255).astype("u1"),3)
    if "morph" in r: e["morph"]={k:put(np.round(T(x)*19000).astype("<i2"),3) for k,x in r["morph"].items()}
    head_["meshes"].append(e)
js=dict(head=head_,data=base64.b64encode(bytes(buf)).decode())
json.dump(js,open(OUT,"w"),separators=(",",":"))
import gzip
for e_ in head_["meshes"]: print(" ",e_["mat"],e_.get("node",""),e_["n"],e_["idx"][1]//3)
print("tris",tot,"verts",sum(m["n"] for m in head_["meshes"]),"meshes",len(head_["meshes"]),"raw kB",len(buf)//1024,"json.gz kB",len(gzip.compress(open(OUT,"rb").read()))//1024)
