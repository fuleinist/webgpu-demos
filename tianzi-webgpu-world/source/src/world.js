const POSES=[[0,102,107,0,84.5,7],[46,86,7,-17,82,16],[-21,101.65,116,0,99,105],
 [-108,125,102,-265,66,-50],[97,93,51,108,86,14],[75,108,82,87,102,66]]
const FLY=[POSES[0],[41,111,87,19,87,-9],[74,114,51,106,88,14],[128,105,-9,105,84,14],
 [63,100,-69,18,85,-15],[-7,98,-74,-15,84,5],[-70,104,-24,-26,81,25],POSES[3],
 [-71,112,124,-48,88,14],[-31,110,103,-12,90,32]]
function spline(t,j){
 let u=t/6%10,k=floor(u),f=u-k,a=FLY[(k+9)%10][j],b=FLY[k][j],c=FLY[(k+1)%10][j],d=FLY[(k+2)%10][j]
 return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
}
const tour=Array.from({length:240},(_,k)=>[spline(k/4,0),spline(k/4,1),spline(k/4,2)])
const near=(path,x,y,z,r)=>path.some(p=>abs(p[0]-x)<r&&abs(p[2]-z)<r&&abs(p[1]-y)<2*r)
const nearPose=(...v)=>near(POSES,...v),nearFly=(...v)=>near(tour,...v)
const spine=[0,158,112,45,-100,152,44,36,101,154,45,42,0,148,43,37]
const obstacles=[],peaks=[]
function mountains(){
 rseed(71)
 const m=new Mesh(2),cols=LV===2?1024:2048
 for(let layer=0;layer<4;layer++){
  let off=rand()*100
  for(let j=0;j<=10;j++)for(let k=0;k<=cols;k++){
   let a=tau*(k%cols)/cols,t=j/10,r=710+layer*395+t*265,x=sin(a)*r,z=-cos(a)*r
   let f=fbm(x*.004,off,z*.004),g=fbm(x*.019,off,z*.019)
   let y=-32+t*(87+layer*29+f*f*(122+layer*69)+44*g)
   let i=m.add(x,y,z,-sin(a),.45,-cos(a))
   if(k&&j)m.quad(i,i-1,i-cols-2,i-cols-1)
  }
 }
 return upload(m)
}
// Each entry gives centre XZ, crown elevation and two half widths.
function formations(){
 peaks.push([-28,30,98,3.25,3.7],[-31,28,96,1.7,2],[-28,39,82,5,4],
 [-12,49,89,3.7,4.6],[-15,53,84,3.2,3],[-10,52,85,2.8,2],[-21,43,78,4,5],
 [-8,-22,88,3.3,4],[-5,-19,85,3.7,4],[-10,-18,78,4,5],
 [23,-27,95,6.2,6],[29,-24,88,3.8,4],[21,-20,85,4,3],[19,-28,80,6,5],
 [27,25,77,3.2,3],[30,23,74,3,4],[24,23,70,4,4],
 [106,14,96,1.85,2.1],[104,16,91,1.36,1.73],[109,15,86,3.8,2.75],[112,16,87,2.45,2.4],[106,14,80,5,4])
 rseed(1262)
 function group(x,z,h,r,n){
  for(let k=0;k<n;k++){
   let a=rand()*tau,d=k?rand()*r*2:0,w=r*(k?.22+rand()*.6:1)
   let X=x+d*cos(a),Z=z+d*sin(a),Y=h-(k?rand()*29:0)
   if(abs(X-86)<w+8&&Z<110)continue
   if(nearFly(X,Y,Z,w+6)||nearPose(X,Y,Z,w+6))continue
   peaks.push([X,Z,Y,w,w*(.62+rand()*.65)])
  }
 }
 // Two broken walls behind the brushes. Leave a channel for the cloud spill.
 for(let k=0;k<15;k++)group(-200+12*k,-207-32*sin(k*.36),112-1.65*k+rand()*8,11+rand()*9,6)
 group(64,-293,105,16,8);group(119,-337,104,24,9)
 for(let k=0;k<170;k++){
  let a=tau*rand(),r=155+rand()*525,x=sin(a)*r,z=-cos(a)*r
  if(abs(x)<-z*.52+40&&z> -500)continue
  if(z>50&&abs(x)<165)continue
  let h=64+rand()*43+17*sin(a*6+r*.018)
  group(x,z,h,4+rand()*14,3+floor(rand()*5))
 }
 for(let k=0;k<44;k++){
  let x=-145-rand()*208,z=99-rand()*255
  group(x,z,65+rand()*40,3+rand()*8,4)
 }
 group(-77,8,91,7,5);group(-98,46,98,8,7);group(-91,-91,91,9,5)
 group(149,-55,100,9,7);group(54,-126,83,8,4)
 peaks.push([86,24,79,5.6,5.8],[86,-85,8,6.5,6])
}
function pillarField(){
 const m=new Mesh(1,260000)
 let index=0
 for(let [x,z,top,w,d] of peaks){
  rseed(3001+index++)
  let hero=index<=22,far=hypot(x,z)>360
  // Preserve the two sightlines into the eastern saddle and the western basin.
  if(!hero&&x>93&&x<158&&z>30&&z<100)top=min(top,60)
  if(x< -119&&hypot(x+108,z-102)<91)top=min(top,56+.23*hypot(x+108,z-102))
  let fairy=index>=18&&index<=22
  let lean=.17+rand()*.35,split=rand()*tau
  let K=hero?64:far?10:20,phase=rand()*tau
  let lx=(rand()-.5)*.85,lz=(rand()-.5)*.85
  if(abs(x)<240&&abs(z)<240)obstacles.push([x,z,max(w,d)*1.16,top+1,0])
  // Project a rough superellipse in rings. Paired rings form recessed bedding joints.
  let last=-1,cut=0
  function ring(y,r,cap=0){
   let s=m.n,t=(top-y)/top
   for(let k=0;k<K;k++){
    let a=tau*k/K,u=cos(a),v=sin(a)
    let scale=r*(1+.52*t*t+.1*sin(5*a+phase)+.06*cos(9*a-phase)+
     .24*(noise(x+5*u,y*.061,z+5*v)-.5)+.17*(noise(14*u,phase,14*v)-.5))
    let channel=max(0,cos(3*a+phase+.38*t))**10
    let notch=max(0,cos(a-split))**6
    let joint=max(0,cos(7*a+phase+1.2*t))**16
    // Restrict erosion to individual ledges along the fracture.
    let recess=max(0,sin(2*a+y*.28+phase))**4
    scale*=1+lean*t-.33*channel-.21*notch-.15*joint-cut*recess
    let power=2.85+.72*sin(phase+y*.023)
    let f=scale/(abs(u)**power+abs(v)**power)**(1/power)
    let X=x+w*(u*f+t*lx),Z=z+d*(v*f+t*lz)
    let crest=clamp((y-top+8)/8)
    let Y=y+.71*sin(a*2+phase)*r+1.24*(noise(x+u*4,y*.074,z+v*4)-.5)
    Y-=crest*min(6,w*.69)*r*(notch+.46*channel)
    let i=m.add(X,Y,Z,u**3+.28*channel*v,cap,v**3-.28*channel*u)
    if(last>=0){
     let j=(k+1)%K;m.quad(last+k,last+j,s+j,i)
    }
   }
   last=s
  }
  ring(-6,1.38);ring(min(38,top-4),1.09)
  for(let y=43;y<top-3;y+=hero?2+rand()*4:far?23:8+rand()*6){
   let r=.964+rand()*.072
   cut=min(.32,1.15/w)*(.53+.47*noise(x,y*.31,z))
   if(hero)ring(y-.66,r)
   if(!far)ring(y-.29,r)
   cut=0
   ring(y,r)
   // Root small plants directly in the exposed edge of a shelf.
   if(!far){
    for(let q=0;q<(hero?6:2);q++){
     let h=4*(last+floor(K*rand()))
     let X=m.v[h],Y=m.v[h+1],Z=m.v[h+2]
     if(rand()<.62)plant(1,X,Y-.16,Z,.32+rand()*.87)
     if(hero&&q<3)plant(2,mix(X,x,.06),Y-.24,mix(Z,z,.06),.26+.57*hash(h,2,4))
    }
   }
  }
  ring(top-2,.98);ring(top-.47,.95);ring(top,.89,.48);ring(top+.24,.56,2);ring(top+.25,0,1)
  let count=far?4:min(56,12+floor(w*d*.56))
  for(let k=0;k<count;k++){
   let a=rand()*tau,r=rand()**.55*.61,X=x+cos(a)*w*r,Z=z+sin(a)*d*r
   let size=min(1.16,w*.32)*(.39+rand()*.79)
   if(fairy)size*=.49
   let root=top-.32-min(6,w*.69)*r*max(0,cos(a-split))**6
   plant(k%4?1:0,X,root,Z,size*(.83+.33*hash(index,k,4)))
   if(!far)plant(2,X,root,Z,.24+rand()*.59)
  }
 }
 // A projecting lip with sprays of shrubs.
 rseed(812)
 for(let i=0;i<54;i++){
  let x=111.8+3.5*(rand()-.5),z=16+2.7*(rand()-.5)
  plant(1,x,86.65,z,.46+.79*rand())
 }
 return upload(m)
}
function structures(){
 const m=new Mesh(5)
 function block(x,y,z,w,h,d,id){m.sweep([x-w*.5,y,z],[x+w*.5,y,z],d,h,id)}
 function rail(x,z,X,Z){
  let n=Math.ceil(hypot(X-x,Z-z)/2.35)
  for(let j=0;j<=n;j++){
   let a=mix(x,X,j/n),b=mix(z,Z,j/n)
   block(a,100.56,b,.094,1.15,.094,9)
   block(a,100.036,b,.21,.072,.21,9)
   block(a,101.06,b,.146,.075,.146,9)
   if(abs(a)<35){
    for(let dx of [-.074,.074])for(let dz of [-.074,.074])
     m.pin([a+dx,100.07,b+dz],[a+dx,100.093,b+dz],.014,14,6)
    for(let h of [.17,.61,1.06]){
     block(a,100+h,b,.121,.103,.12,9)
     m.pin([a,100+h,b+.055],[a,100+h,b+.075],.023,14,6)
    }
   }
   obstacles.push([a,b,.105,101.18,99.4])
  }
  for(let h of [.17,.61,1.14])m.sweep([x,100+h,z],[X,100+h,Z],h>1?.114:.06,h>1?.086:.049,h>1?5:9)
  for(let j=0;j<n*13;j++){
   let a=mix(x,X,(j+.5)/(n*13)),b=mix(z,Z,(j+.5)/(n*13))
   block(a,100.62,b,.027,.96,.027,9)
  }
 }
 for(let j=-110;j<98;j++){
  let front=abs(j+.5)<7?108:114
  for(let k=0;k<6;k++)block(j+(k+.5)/6,99.932,(front+119)/2,1/6-.005,.136,119-front,6)
  if(j%4===0){
   block(j,99.53,116.55,.53,.66,5.52,13)
   m.sweep([j,99.34,114.3],[j,95.6,121],.33,.39,9)
  }
 }
 block(0,99.42,111,14,.86,6,13)
 for(let j of [-6,0,6])m.sweep([j,99.3,109],[j,92,121],.5,.5,9)
 rail(-110,114,-7,114);rail(-7,114,-7,108);rail(-7,108,7,108);rail(7,108,7,114);rail(7,114,98,114)
 rail(-110,114,-110,119);rail(98,114,98,119)
 // Open steel trestles, return sheaves and two directions of travel.
 const height=z=>114+(z-115)*.19-.49*max(0,24-z)
 const supports=[115,24,-85,-285,-485,-685,-885,-1085,-1285,-1485,-1685,-1885]
 for(let j=0;j<supports.length;j++){
  let z=supports[j],h=height(z)
  let foot=j===0?100:j===1?79:j===2?8:h-17
  for(let a of [-1,1])for(let b of [-1,1]){
   let point=t=>[86+a*(2.1-.2*t),mix(foot+.32,h-.83,t/8),z+b*(1.8-.17*t)]
   block(86+a*2.1,foot-1.86,z+b*1.8,1.26,4.5,1.26,13)
   block(86+a*2.1,foot+.41,z+b*1.8,.78,.14,.78,14)
   m.sweep(point(0),point(8),.24,.24,9)
   for(let k=0;k<8;k++){
    let q=point(k+1);q[k%2?0:2]=k%2?172-q[0]:2*z-q[2]
    m.sweep(point(k),q,.098,.098,9)
    if(!(k%2))m.sweep(point(k+1),q,.085,.085,14)
   }
   m.sweep(point(7),[86+a*2.82,h-.76,z+b*.48],.15,.15,9)
  }
  block(86,h-.72,z,6.57,.36,1,9)
  for(let a of [-1,1]){
   let x=86+a*3,slope=j===1?.435:j?.68:.19
   m.sweep([x,h-.55-slope*1.6,z-1.6],[x,h-.55+slope*1.6,z+1.6],.24,.21,14)
   for(let k=-2;k<=2;k++){
    let y=h-.245+k*.59*slope
    m.pin([x-.125,y,z+k*.59],[x+.125,y,z+k*.59],.215,9,14)
    m.pin([x-.16,y,z+k*.59],[x+.16,y,z+k*.59],.097,14)
   }
   if(j===supports.length-1)continue
   let span=z-supports[j+1]
   const wire=t=>[x,height(z-t*span)+span*6*(Math.cosh((t-.5)/6)-Math.cosh(1/12)),z-t*span]
   for(let k=0;k<40;k++)m.tube(wire(k/40),wire((k+1)/40),.033,8,8)
  }
 }
 return upload(m)
}
function gondola(){
 let m=new Mesh(10)
 const slab=(y,w,h,d,id)=>m.sweep([-w/2,y,0],[w/2,y,0],d,h,id)
 slab(-.035,.23,.22,.81,12)
 for(let z of [-.26,.26]){
  m.sweep([0,0,z],[.53,-.17,z],.09,.11,16)
  m.sweep([.53,-.17,z],[.43,-.96,0],.09,.105,12)
 }
 m.sweep([.43,-.96,0],[0,-1.27,0],.14,.13,12)
 slab(-1.23,1.12,.17,.84,12)
 for(let k=-3;k<=3;k++)m.sweep([-.92,-1.24,k*.19],[-.64,-1.24,k*.19],.091,.12,16)
 // Chamfered corners reflect different parts of the sky.
 let corners=[[.93,1],[-.93,1],[-1.18,.75],[-1.18,-.75],[-.93,-1],[.93,-1],[1.18,-.75],[1.18,.75]]
 slab(-1.4,2.31,.15,1.83,12);slab(-3.27,2.29,.11,1.86,12)
 for(let i=0;i<8;i++){
  let [x,z]=corners[i],[X,Z]=corners[(i+1)%8]
  function panel(y,h,w,id){m.sweep([x,y,z],[X,y,Z],w,h,id)}
  panel(-1.4,.18,.134,10);panel(-1.535,.09,.1,12)
  panel(-2.08,1.13,.042,11);panel(-2.68,.075,.1,12)
  panel(-2.978,.53,.095,10);panel(-3.19,.066,.119,12);panel(-3.27,.1,.067,12)
  m.sweep([x,-1.5,z],[x,-2.71,z],.091,.091,12)
  if(!(i%2)){
   let door=x===X
   for(let t of (door?[.09,.5,.91]:[.5])){
    let a=mix(x,X,t),b=mix(z,Z,t)
    m.sweep([a,-1.54,b],[a,door?-3.26:-2.67,b],.056,.106,12)
    if(door)m.sweep([a,-2.48,b+.09],[a,-2.81,b+.09],.154,.031,16)
   }
   m.sweep([x*1.05,-2.835,z*1.06],[X*1.05,-2.835,Z*1.06],.023,.036,16)
  }
 }
 return upload(m)
}
// Irregular sprays grow in whorls around a bent trunk.
function foliage(lod,shrub){
 let m=new Mesh(3)
 rseed(shrub?913:402)
 function tuft(x,y,z,w,h){
  let K=[19,12,7][lod],s=m.n
  let top=m.add(x,y+h,z,0,1,0),base=m.add(x,y-h*.71,z,0,-1,0)
  for(let i=0;i<K;i++){
   let a=(i+.4*rand())*tau/K,r=w*(.42+rand()*.65+.25*(i%2))
   let j=m.add(x+cos(a)*r,y+h*(rand()-.52)*1.45,z+sin(a)*r,cos(a),rand()*.55,sin(a))
   let q=s+2+(i+1)%K;m.tri(j,q,top);m.tri(q,j,base)
  }
 }
 if(shrub){
  m.m=15
  if(lod<2)for(let j=0;j<5;j++){
   let x=.58*cos(j*2.4),z=.58*sin(j*2.4)
   m.tube([0,-.21,0],[x,.93,z],.038,4,4,.009)
   m.tube([x*.56,.43,z*.56],[x-z*.53,.74,z+x*.53],.017,4,3,.004)
  }
  tuft(0,.36,0,1.08,.86)
  for(let j=0;j<[11,4,0][lod];j++)tuft(.66*cos(j*2.4),.51+rand()*.48,.62*sin(j*2.4),.58,.51)
 }else{
  m.tube([0,-.2,0],[.19,2.7,0],.15,4,lod?4:7,.083)
  m.tube([.19,2.7,0],[-.2,4.55,0],.09,4,lod?4:6,.026)
  for(let j=0;j<[12,7,3][lod];j++){
   let t=j/[12,7,3][lod],y=1.29+2.93*t+.33*rand(),a=j*2.4+.54*rand(),r=(1.38-.8*t)*(.68+.66*rand())
   let x=r*cos(a),z=r*sin(a),w=(.72-.22*t)*(1+.32*lod)
   if(lod<2)m.tube([y<2.7?.07*y:.19-.21*(y-2.7),y,0],[x,y+.4,z],.055,4,4,.018)
   tuft(x,y+.48,z,w,w*(.38+.29*rand()))
   if(!lod)for(let k=0;k<4;k++){
    let b=k*1.57+rand(),q=(.38+rand()*.42)*w
    tuft(x+q*cos(b),y+.36+rand()*.57,z+q*sin(b),w*(.3+.38*rand()),.43*w)
   }
  }
  tuft(-.18,4.45,0,.7,.45)
 }
 return upload(m)
}
let candidates=0
function plant(layer,x,y,z,size){
 if(candidates++%THIN||abs(x)>=479||abs(z)>=479)return
 if(nearFly(x,y,z,size*3)||nearPose(x,y,z,size*3))return
 // Keep the wooden boardwalk clear: no trunk or canopy may enter either deck rectangle.
 if(y<101.5&&y+4.3*size>99.4){
  let r=1.7*size
  if((x+r>-110&&x-r<98&&z+r>114&&z-r<119)||(x+r>-7&&x-r<7&&z+r>108&&z-r<119))return
 }
 let cell=cells[floor((x+480)/60)+16*floor((z+480)/60)]
 cell.items[layer].push(x,y,z,size)
 if(!layer&&y>96&&z>110)obstacles.push([x,z,.18*size,y+4*size,y])
}
function makeWorld(D){
 clean(D);terrain=upload(surfaceNets(D))
 let a=new Uint8Array(N/64)
 for(let z=2,j=0;z<NZ;z+=4)for(let y=2;y<NY;y+=4)for(let x=2;x<NX;x+=4){
  let h=0
  for(let i=-6;i<=6;i+=3)for(let k=-6;k<=6;k+=3)if(D[x+i+(y+3)*NX+(z+k)*S]<0)h++
  a[j++]=255-h*7
 }
 ambient=volume(a,NX/4,NY/4,NZ/4)
 cells=Array.from({length:256},(_,k)=>({x:(k%16-7.5)*60,z:(floor(k/16)-7.5)*60,items:[[],[],[]]}))
 formations();pillars=pillarField();hills=mountains();works=structures();cabin=gondola()
 for(let j=0;j<3;j++){
  trees.push(foliage(j,false));shrubs.push(foliage(j,true))
  if(j<2){let m=new Mesh(7);m.icosphere(j||LV===2?0:1);rocks.push(upload(m))}
  rseed([402,913,914][j])
  for(let k=0;k<[590,2450,900][j];k++){
   let x=rand()*284-142,z=110+rand()*69,size=.35+rand()**2*(j===2?1.1:1.85)
   if(z<120&&abs(x)<112)continue
   let y=102;while(y>50&&dist(x,y,z)>0)y-=.36
   if(y>50&&dist(x,y-.74,z)<-.4)plant(j,x,y,z,size)
  }
 }
 // Trace the rock edge below the footpath. Keep roots inside the cliff.
 rseed(607)
 for(let k=0;k<1150;k++){
  let x=rand()*226-118,y=71+rand()*28,z=91
  while(z<127&&dist(x,y,z)>.05)z+=.45
  if(z<127&&dist(x,y,z+.53)<-.32)plant(k%6?1:0,x,y-.21,z+.16,.43+rand()*1.16)
 }
 let data=[0,0,0,1]
 for(let c of cells){
  c.start=data.length/4;c.t=c.items[0].length/4;c.s=c.items[1].length/4;c.b=c.items[2].length/4
  for(let list of c.items)data.push(...list)
  c.items=null
 }
 instances=buffer(new Float32Array(data),B.VERTEX)
 for(let p of [...POSES,...tour]){
  if(dist(...p)<.58||obstacles.some(a=>p[1]<a[3]+.5&&p[1]>a[4]&&hypot(p[0]-a[0],p[2]-a[1])<a[2]+.48))
   throw Error('Camera clearance at '+p.join(','))
 }
}

