"""Generates an architect-notebook style line sketch of a tropical villa (SVG paths)."""
import random, math
random.seed(7)
W,H=1600,720
groups={}
def use(name):
    global main, light, hatch
    g=groups.setdefault(name,([],[],[])); main,light,hatch=g
use("scene")

def jit(a=1.2): return random.uniform(-a,a)
def line(x1,y1,x2,y2,over=9,dest=None,double=True,wob=1.0):
    dest = main if dest is None else dest
    dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy) or 1; ux,uy=dx/L,dy/L
    o1=over*random.uniform(0.6,1.3); o2=over*random.uniform(0.6,1.3)
    ax,ay=x1-ux*o1,y1-uy*o1; bx,by=x2+ux*o2,y2+uy*o2
    mx,my=(ax+bx)/2+jit(wob)*-uy*2,(ay+by)/2+jit(wob)*ux*2
    dest.append(f"M{ax+jit():.1f} {ay+jit():.1f}Q{mx:.1f} {my:.1f} {bx+jit():.1f} {by+jit():.1f}")
    if double and L>60 and random.random()<0.55:
        s=random.uniform(0.15,0.4); e=random.uniform(0.6,0.95)
        light.append(f"M{x1+dx*s+jit(2):.1f} {y1+dy*s+jit(2):.1f}L{x1+dx*e+jit(2):.1f} {y1+dy*e+jit(2):.1f}")
def rect(x1,y1,x2,y2,**k):
    line(x1,y1,x2,y1,**k); line(x2,y1,x2,y2,**k); line(x2,y2,x1,y2,**k); line(x1,y2,x1,y1,**k)
def hatches(x1,y1,x2,y2,step=9,slope=10):
    x=x1
    while x<x2:
        hatch.append(f"M{x+jit(.8):.1f} {y2+jit(.8):.1f}L{min(x+slope,x2)+jit(.8):.1f} {y1+jit(.8):.1f}"); x+=step+random.uniform(-1.5,1.5)

G=560  # ground line
use('house')
# construction / guide lines
for y in (288,408):
    light.append(f"M420 {y}L1360 {y}")
for x in (600,1180):
    light.append(f"M{x} 220L{x} {G+60}")
# ground
line(380,G,1380,G,over=0,wob=2)
# --- main villa ---
# lower volume
rect(540,420,1240,G)
# lower roof slab (deep overhang)
rect(470,404,1310,420)
hatches(470,420,540,438); hatches(1240,420,1310,438)
# upper volume (cantilevered)
rect(650,300,1130,404)
# upper roof slab
rect(600,284,1190,300)
hatches(600,300,650,316); hatches(1130,300,1190,316)
# upper glazing
for x in range(700,1100,54): line(x,312,x,398,over=3,double=False)
line(690,312,1110,312,over=4)
# lower glazing + door
for x in range(590,1010,60): line(x,432,x,G,over=3,double=False)
line(580,432,1010,432,over=4)
# solid stone wall block with coursing
rect(1040,432,1220,G)
for y in range(452,G,22):
    line(1040,y,1220,y,over=0,double=False,wob=.5)
    off=0 if (y//22)%2 else 30
    for x in range(1040+off,1220,60): hatch.append(f"M{x} {y-22}L{x} {y}")
# timber screen on upper right
for x in range(1140,1182,7): pass
use('scene')
# --- sala (thatched pavilion) left ---
for x in (318,448): line(x,476,x,G,over=4)
line(276,476,490,476)
line(276,476,350,416); line(490,476,416,416); line(350,416,416,416,over=5)
for i in range(14):
    t=i/13; x1=276+t*214; x2=350+t*66
    hatch.append(f"M{x1+jit():.1f} {476+jit():.1f}L{x2+jit():.1f} {416+jit():.1f}")
line(300,520,466,520,over=3,double=False)  # daybed
use('house')
# --- pool in perspective ---
pool=[(560,582),(1200,582),(1262,628),(498,628)]
for (a,b),(c,d) in zip(pool,pool[1:]+pool[:1]): line(a,b,c,d,over=7)
for i in range(7):
    y=592+i*5.5; x0=540+random.uniform(0,80); x1=x0+random.uniform(40,120)
    hatch.append(f"M{x0:.1f} {y:.1f}q{(x1-x0)/4:.1f} -2.5 {(x1-x0)/2:.1f} 0t{(x1-x0)/2:.1f} 0")
    x0=900+random.uniform(0,220); x1=x0+random.uniform(40,110)
    hatch.append(f"M{x0:.1f} {y+2:.1f}q{(x1-x0)/4:.1f} -2.5 {(x1-x0)/2:.1f} 0t{(x1-x0)/2:.1f} 0")
# steps from terrace to pool
for i,y in enumerate((566,574)): line(800-i*6,y,940+i*6,y,over=3,double=False)
use('scene')
# --- palms ---
def palm(bx,by,tx,ty,lean,n=7,size=120):
    main.append(f"M{bx} {by}Q{bx+lean:.1f} {(by+ty)/2:.1f} {tx} {ty}")
    main.append(f"M{bx+7} {by}Q{bx+lean+6:.1f} {(by+ty)/2:.1f} {tx+4} {ty+2}")
    for k in range(0,int((by-ty)/14)):
        yy=by-k*14; xx=bx+(tx-bx)*((by-yy)/(by-ty))**1.4
        hatch.append(f"M{xx-2:.1f} {yy:.1f}l9 -3")
    for i in range(n):
        a=math.radians(-200+i*(220/(n-1))+random.uniform(-8,8)); r=size*random.uniform(.75,1.1)
        ex,ey=tx+math.cos(a)*r,ty+math.sin(a)*r*0.75+r*0.25
        cx,cy=tx+math.cos(a)*r*0.5,ty-abs(math.sin(a))*r*0.35-18
        main.append(f"M{tx} {ty}Q{cx:.1f} {cy:.1f} {ex:.1f} {ey:.1f}")
        for j in range(1,7):
            u=j/7; px=(1-u)**2*tx+2*(1-u)*u*cx+u*u*ex; py=(1-u)**2*ty+2*(1-u)*u*cy+u*u*ey
            hatch.append(f"M{px:.1f} {py:.1f}l{random.uniform(-4,4):.1f} {random.uniform(9,15):.1f}")
palm(196,G,236,232,70)
palm(560,G,600,330,34,n=6,size=90)
line(40,G,640,G,over=0,wob=2)
# low planting / shrubs
for cx in (120,520):
    for i in range(5):
        a=random.uniform(0,math.pi); r=random.uniform(14,26)
        hatch.append(f"M{cx+jit(6):.1f} {G}q{math.cos(a)*r:.1f} {-r:.1f} {math.cos(a)*r*1.6:.1f} {-r*0.4:.1f}")
# horizon of the sea behind, only where it doesn't cross the house
for a,b in ((60,268),(500,600)),((1310,1360),(1440,W-60)):
    pass
for a,b in ((40,190),(262,276),(490,540),(620,700)):
    light.append(f"M{a} 470L{b} 470")
use('house')
# dimension line above the villa
y=244
line(600,y,1190,y,over=14,double=False)
for x in (600,1190): hatch.append(f"M{x-6} {y+6}L{x+6} {y-6}"); hatch.append(f"M{x} {y-12}L{x} {y+14}")
use('scene')
# sun circle sketched twice
for r,o in ((44,0),(46,3)):
    light.append(f"M{1490+r} {120+o}a{r} {r} 0 1 0 -{2*r} 0a{r} {r} 0 1 0 {2*r} 0")
# birds
for bx,by in ((420,170),(452,152),(478,182)):
    hatch.append(f"M{bx} {by}q7 -7 13 0q6 -7 13 0")

out="/* Generated by tools/sketch.py — architect-notebook sketch of a tropical villa. */\n"
out+=f'export const SKETCH_VIEWBOX = "0 0 {W} {H}";\n'
for name,(m,l,h) in groups.items():
    out+=f'export const {name.upper()} = {{ main: "{"".join(m)}", light: "{"".join(l)}", hatch: "{"".join(h)}" }};\n'
open("src/components/home/heroSketch.data.ts","w").write(out)
print(len(out))
