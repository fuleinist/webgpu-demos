const VIEWS=[
 [
  ['Wall Meadow',14.5,21.6,29.5,1.0,27.0,-8],
  ['Flower Slope',18,26.5,24,-1,26.5,-2],
  ['Outer Gate',32,38,-105,12,32,-195],
  ['Wall Walk',145,82,-155,-20,48,-320],
  ['Valley Aerial',165,180,115,0,35,-480],
  ['Hill Crest',72,62,48,4,34,-40]
 ],
 [
  ['Late Sun',8.8,30.8,29,2.5,27.5,-140],
  ['Trunk Valley',12,29.0,15.5,0,26,-10],
  ['Town Crest',16,56,-195,0,32,-680],
  ['Market Roofs',95,72,-320,-30,36,-720],
  ['Basin Aerial',175,185,110,0,30,-520],
  ['Grove Edge',74,62,56,8,34,-120]
 ],
 [
  ['Memorial',10,28.5,32,-1,28,-120],
  ['Iron Fence',-19.8,27.0,13.6,1,26,0],
  ['Vintage Cars',-20.0,27.5,-22.0,-2,24.2,-12],
  ['Stone Streets',4,68,-210,0,34,-700],
  ['City Aerial',170,180,110,0,32,-500],
  ['Spire Overlook',118,79,32,-20,34,-500]
 ],
 [
  ['Night Siege',2,25.5,29,-2,30,-100],
  ['Launchers',14.5,26.4,21.5,-1.5,26.8,-6],
  ['Air Raid',-24,38,24,-14,46,-140],
  ['Burning City',12,68,-210,-10,36,-700],
  ['Fire Aerial',175,185,115,0,34,-510],
  ['Smoke Towers',-120,76,65,10,42,-520]
 ],
 [
  ['Giant Tree',8,33,66,0,41,0],
  ['Broken Walls',21,27.5,20,4,25,-4],
  ['Mossy Rubble',-26,29.0,18,-4,29,-2],
  ['Lost Streets',0,62,-205,0,28,-700],
  ['Ruin Aerial',175,185,115,0,32,-500],
  ['Conifer Slope',68,60,56,0,38,0]
 ]
]
const heights=[18,20,20,26,42]
const obstacles=[]
const spine=[16,70,22,0]
const townZ=-700
function mountains(far){
 const center=far?townZ:-170,span=far?1400:520
 const m=new Mesh(2),K=LV===2?256:480
 // A level valley meets the zero rim of the summit mesh.
 m.sweep([-span,-.56,center],[span,-.56,center],far?2800:1080,1,2)
 for(let j=0;j<3;j++){
  for(let b=0;b<=34;b++)for(let i=0;i<=K;i++){
   let a=tau*(i%K)/K,t=b/34,r=(far?700:290)+120*j+t*194,x=r*sin(a),z=center-r*cos(a)
   let f=fbm(x*(far?.004:.011),19+j,z*(far?.004:.011)),g=fbm(x*.045,1,z*.045)
   let y=-2+sin(PI*t)*(8+j*8+f*f*(100+j*36)+g*12)
   if(far)y=-2+(y+2)*1.85*clamp((hypot(x,z)-110)/180)
   let k=m.add(x,y,z,-sin(a)*cos(t*PI),1,cos(a)*cos(t*PI))
   if(i&&b)m.quad(k,k-1,k-2-K,k-1-K)
  }
 }
 return upload(m)
}
// Keep the valley below the summit and clear of the collision grid.
function foothills(){
 const m=new Mesh(2),crown=new Mesh(23)
 const level=(x,z)=>-.09+clamp((max(abs(x),abs(z))-81)/32)*clamp((380-hypot(x,z))/100)*
  clamp((hypot(x,z-townZ)-521)/28)*(1+10*noise(x*.023,7,z*.018)**2+3*noise(x*.047,4,z*.042))
 for(let j=-96;j<=96;j++)for(let i=-96;i<=96;i++){
  let x=i*4,z=j*4,k=m.add(x,level(x,z),z,level(x-2,z)-level(x+2,z),4,level(x,z-2)-level(x,z+2))
  if(i>-96&&j>-96)m.quad(k,k-193,k-194,k-1)
 }
 rseed(983)
 crown.icosphere(1)
 for(let i=0;i<170;i++){
  let a=rand()*tau,r=115+rand()*195
  for(let j=0;j<6;j++){
   let x=r*sin(a)+rand()*26,z=r*cos(a)+rand()*23,y=level(x,z),s=1.25+rand()*2.8
   if(y<.1||hypot(x,z-townZ)<532||abs(x-.21*z)<19&&z<0||abs(x-34-.014*max(0,z+160)**2)<15)continue
   m.sweep([x,y-1,z],[x,y+s,z],.36,.36,17)
   let k=m.n
   for(let v=0;v<crown.n;v++){
    let t=v*4,dx=crown.v[t],dy=crown.v[t+1],dz=crown.v[t+2]
    m.add(x+s*dx,y+s*(1.18+1.6*dy),z+s*dz,dx,dy+.35,dz,23)
   }
   for(let t=0;t<crown.k;t+=3)m.tri(k+t,k+t+1,k+t+2)
  }
 }
 return upload(m)
}
function tree(){
 rseed(613)
 const m=new Mesh(8),K=40
 // A continuous lobed bole gives each root a ridge at the collar.
 for(let i=0;i<=28;i++){
  let y=i*.5-.5,r=1.76-.071*y+1.56*exp(-max(0,y)*1.23)
  for(let j=0;j<K;j++){
   let a=j*tau/K,R=r*(1+.086*sin(8*a+y*.27)+.062*cos(5*a-y*.41)+.037*sin(13*a))
   let k=m.add(.19*sin(y*.7)+R*sin(a),22+y,R*cos(a)-.22*y,sin(a),.08+exp(-y),cos(a))
   let q=j===K-1?k+1-K:k+1
   if(i)m.quad(k,q,q-K,k-K)
  }
 }
 for(let j=0;j<15;j++){
  let a=tau*j/15,p=[.55*sin(a),23.55,.55*cos(a)],r=.76,d=.85
  for(let k=1;k<=8;k++){
   a+=.103*(rand()-.5);d+=.42+rand()*.6
   let q=[sin(a)*d,21.74+1.94*exp(-k*.69),cos(a)*d]
   m.tube(p,q,r,9,11,r*.77);p=q.map((x,i)=>mix(x,p[i],.16));r*=.77
  }
 }
 // Separate sprays overlap in three dimensions. Their normals follow each bough.
 function spray([x,y,z]){
  for(let i=0;i<210;i++){
   let a=rand()*tau,b=rand()*2-1,c=sqrt(1-b*b),d=rand()**.36
   let u=c*cos(a),v=c*sin(a),X=x+u*d*2.05,Y=y+b*d*1.86,Z=z+v*d*2.05
   let w=.083+rand()*.33,l=rand()*tau,A=cos(l)*w,B=sin(l)*w
   for(let s of [-1,1]){
    let n=m.n
    m.add(X-A*.46,Y-w*.39,Z-B*.46,u,b+.1,v,10)
    m.add(X+A*.12-B*.39*s,Y-w*.18,Z+B*.12+A*.39*s,u,b+.35,v,10)
    m.add(X+A*.69,Y+w*.58,Z+B*.69,u,b+.57,v,10)
    m.add(X+A*.12+B*.11*s,Y+w*.18,Z+B*.12-A*.11*s,u,b+.35,v,10)
    m.quad(n,n+1,n+2,n+3)
   }
  }
 }
 function limb(p,a,len,r,h,k){
  let q=[p[0]+sin(a)*len,p[1]+h,p[2]+cos(a)*len]
  let mid=[mix(p[0],q[0],.43)+.36*cos(a),p[1]+h*.6,mix(p[2],q[2],.43)-.36*sin(a)]
  m.tube(p,mid,r,8,9,r*.78);m.tube(mid.map((x,i)=>mix(x,p[i],.085)),q,r*.79,8,9,r*.43)
  if(k)for(let s of [-1,1])limb(q,a+s*(.34+rand()*.68),len*(.6+.32*rand()),r*.44,.4+rand()*1.28,k-1)
  else spray(q)
 }
 for(let i=0;i<23;i++){
  let t=i/22,y=5+8*t
  limb([.1,22+y,-.22*y],i*2.4,(3.35+rand()*.93)*(1-.67*t*t),.76-.49*t,3.55-2.34*t+rand()*.95,3)
 }
 // Normalize once so the highest leaf tracks the chapter height exactly.
 let top=0
 for(let i=1;i<m.n*4;i+=4)top=max(top,m.v[i])
 for(let i=1;i<m.n*4;i+=4)if(m.b[4*i+11]!==9)m.v[i]=22+(m.v[i]-22)*20/(top-22)
 return m
}
function redwood(){
 rseed(827)
 const m=new Mesh(8),K=36
 const cx=y=>.24*sin(y*.14)+.09*sin(y*.37)
 const cz=y=>.16*cos(y*.12)-.12
 // Tall straight fluted redwood column tapering cleanly over 42 m above y=22.
 for(let i=0;i<=48;i++){
  let y=i*(42/48)-.5,u=clamp(y/41.5)
  let r=1.48*(1-.86*u**1.15)+1.15*exp(-max(0,y)*.42)
  let ox=cx(y),oz=cz(y)
  for(let j=0;j<K;j++){
   let a=j*tau/K
   let flute=1+.095*exp(-max(0,y)*.18)*sin(9*a+y*.12)+.055*cos(5*a-y*.21)+.03*sin(13*a)
   let R=r*flute
   let k=m.add(ox+R*sin(a),22+y,oz+R*cos(a),sin(a),.06+exp(-max(0,y)*.7),cos(a))
   let q=j===K-1?k+1-K:k+1
   if(i)m.quad(k,q,q-K,k-K)
  }
 }
 // 15 prominent buttress roots emerging cleanly around the flared collar.
 for(let j=0;j<15;j++){
  let a=tau*j/15+.06*(rand()-.5),p=[cx(2.2)+.82*sin(a),24.65,cz(2.2)+.82*cos(a)],r=.82,d=1.05
  for(let k=1;k<=9;k++){
   a+=.09*(rand()-.5);d+=.42+rand()*.52
   let q=[sin(a)*d,21.68+2.95*exp(-k*.58),cos(a)*d]
   m.tube(p,q,r,9,10,r*.78);p=q.map((x,i)=>mix(x,p[i],.14));r*=.78
  }
 }
 // Lush un-warped redwood foliage clusters placed straight along each spreading bough.
 function pad([x,y,z],sx,sy,count=220){
  for(let i=0;i<count;i++){
   let a=rand()*tau,b=rand()*2-1,c=sqrt(1-b*b),d=rand()**.44
   let u=c*cos(a),v=c*sin(a),X=x+u*d*sx,Y=y+b*d*sy,Z=z+v*d*sx
   let w=.11+rand()*.24,l=rand()*tau,A=cos(l)*w,B=sin(l)*w
   for(let s of [-1,1]){
    let n=m.n
    m.add(X-A*.48,Y-w*.32,Z-B*.48,u,b+.22,v,10)
    m.add(X+A*.12-B*.42*s,Y-w*.15,Z+B*.12+A*.42*s,u,b+.45,v,10)
    m.add(X+A*.68,Y+w*.42,Z+B*.68,u,b+.68,v,10)
    m.add(X+A*.12+B*.14*s,Y+w*.16,Z+B*.12-A*.14*s,u,b+.45,v,10)
    m.quad(n,n+1,n+2,n+3)
   }
  }
 }
 const tiers=[
  [22.4,5,5.9,.33,-1.25,1.08],
  [24.9,5,6.9,.32,-.92,1.16],
  [27.4,6,7.0,.30,-.55,1.12],
  [29.9,5,6.1,.27,-.28,1.06],
  [32.5,5,5.2,.24,.02,.98],
  [34.9,5,4.2,.21,.22,.90],
  [37.2,4,3.2,.18,.42,.80],
  [39.4,4,2.2,.14,.62,.68]
 ]
 for(let ti=0;ti<tiers.length;ti++){
  let [ty,nb,tlen,tr,droop,ps]=tiers[ti]
  for(let bi=0;bi<nb;bi++){
   let a=bi*tau/nb+ti*1.37+(rand()-.5)*.45
   let y0=22+ty+(rand()-.5)*1.25
   let len=tlen*(.78+.38*rand())
   let p0=[cx(ty)+sin(a)*.42,y0,cz(ty)+cos(a)*.42]
   let p1=[p0[0]+sin(a)*len*.50,y0+droop*.68+(rand()-.5)*.55,p0[2]+cos(a)*len*.50]
   let p2=[p0[0]+sin(a)*len,y0+droop*.32+.28+(rand()-.5)*.55,p0[2]+cos(a)*len]
   m.tube(p0,p1,tr,8,7,tr*.64)
   m.tube(p1.map((x,i)=>mix(x,p0[i],.08)),p2,tr*.66,8,6,tr*.24)
   pad([mix(p0[0],p1[0],.7),mix(p0[1],p1[1],.7)+.15,mix(p0[2],p1[2],.7)],1.75*ps,1.05*ps,140)
   pad(p1,2.05*ps,1.22*ps,185)
   pad(p2,2.15*ps,1.18*ps,205)
   for(let s of [-1,1]){
    let sa=a+s*(.45+rand()*.36),sl=len*(.34+.20*rand())
    let q=[p1[0]+sin(sa)*sl,p1[1]+.1+(rand()-.5)*.65,p1[2]+cos(sa)*sl]
    m.tube(p1,q,tr*.42,8,5,tr*.16)
    pad(q,1.72*ps,1.02*ps,160)
   }
  }
 }
 // Irregular feathered apical leader crown capping at y=64 m (42 m above hill).
 for(let i=0;i<5;i++){
  let a=i*tau/5+.3,p0=[cx(40.5),62.2,cz(40.5)]
  let q=[p0[0]+sin(a)*.95,62.8+i*.22,p0[2]+cos(a)*.95]
  m.tube(p0,q,.12,8,5,.05)
  pad(q,1.35,.92,150)
 }
 pad([cx(41.4),63.4,cz(41.4)],1.32,1.05,190)
 let top=0
 for(let i=1;i<m.n*4;i+=4)top=max(top,m.v[i])
 for(let i=1;i<m.n*4;i+=4)if(m.b[4*i+11]!==9)m.v[i]=22+(m.v[i]-22)*42/(top-22)
 return m
}
function wall(){
 const at=(a,y,r=520)=>[sin(a)*r,y,cos(a)*r+townZ]
 let m=new Mesh(11),N=192
 for(let j=0;j<N;j++){
  let a=j*tau/N,b=(j+1)*tau/N

  let gate=j===1||j===2
  m.sweep(at(a-.002,gate?34:24),at(b+.002,gate?34:24),5,gate?30:50)
  m.sweep(at(a-.002,49),at(b+.002,49),5.6,2,12)
  if(j!==2)m.sweep(at(a,24,516),at(a,24,524),2.15,50,12)
  for(let k=0;k<3;k++)m.sweep(at(mix(a,b,(k+.5)/3),50.4),at(mix(a,b,(k+.5)/3),51.1),2.1,1.3,12)
 }
 for(let j of [1,3]){
  let a=j*tau/N
  m.sweep(at(a,0),at(a,54),12,14,12);m.sweep(at(a,53),at(a,55),14,16,11)
 }
 // Recessed gate header lintel beam and upper iron portcullis teeth spanning the outer gate.
 {
  let gA=1.3*tau/N,gB=2.7*tau/N
  m.sweep(at(gA,18.9,521.4),at(gB,18.9,521.4),3.6,1.3,12)
  m.sweep(at(gA,18.1,520.2),at(gB,18.1,520.2),1.2,.9,17)
  for(let k=0;k<11;k++){
   let ga=mix(gA,gB,(k+.5)/11)
   m.sweep(at(ga,19.1,520.1),at(ga,15.6,520.1),.34,.34,17)
  }
  for(let y of [16.6,17.8])m.sweep(at(gA,y,520.1),at(gB,y,520.1),.24,.24,17)
 }
 return upload(m)
}
function roof(m,x,y,z,w,d,h){
 for(let side of [-1,1]){
  let k=m.n
  for(let s of [-1,1]){
   m.add(x+s*w,y,z+side*d,0,d,side*h,14)
   m.add(x+s*w,y+h,z,0,d,side*h,14)
  }
  m.quad(k,k+1,k+3,k+2)
  k=m.n
  for(let s of [-1,1])m.add(x+side*w,y,z+s*d,side,0,0,13)
  m.tri(k,k+1,m.add(x+side*w,y+h,z,side,0,0,13))
 }
}
function car(m,x,y,z,truck,dir=1,yaw=0,tilt=0){
 const startV=m.n
 const box=(a,b,c,w,h,d,id)=>m.sweep([x+(a-w/2)*dir,y+b,z+c],[x+(a+w/2)*dir,y+b,z+c],d,h,id)
 const rotCar=()=>{
  if(!yaw)return
  const cy=cos(yaw),sy=sin(yaw)
  for(let v=startV;v<m.n;v++){
   let o=v*4,dx=m.v[o]-x,dz=m.v[o+2]-z
   m.v[o]=x+dx*cy-dz*sy;m.v[o+2]=z+dx*sy+dz*cy
   let jo=o*4+12,nx=m.b[jo],nz=m.b[jo+2]
   m.b[jo]=Math.round(nx*cy-nz*sy);m.b[jo+2]=Math.round(nx*sy+nz*cy)
  }
 }
 if(truck){
  const l=7.6,d=2.65
  // Heavy 6x6 military carrier chassis, armoured cab and flatbed deck.
  box(0,.78,0,l,.52,d*.88,20)
  box(0,1.08,0,l*.98,.18,d,17)
  // Forward armoured cab (flat nose, recessed dark windshield, roof hatch).
  box(2.45,1.88,0,2.15,1.42,d*.9,22)
  box(2.45,2.63,0,2.2,.14,d*.94,20)
  box(2.15,2.76,0,.7,.14,.7,17)
  box(3.55,1.95,0,.1,.48,d*.76,17)
  box(3.56,1.35,0,.12,.42,d*.68,18)
  for(let j=-3;j<=3;j++)box(3.62,1.35,j*.18,.04,.38,.04,17)
  box(3.62,1.0,0,.36,.24,d+0.08,17)
  box(-3.62,.92,0,.32,.26,d+0.04,17)
  for(let side of [-1,1]){
   box(3.62,1.12,side*d*.34,.1,.16,.24,19)
   box(2.5,1.18,side*d*.49,1.8,.12,.22,18)
   // Rear equipment cabinets between cab and turntable.
   box(.75,1.68,side*d*.34,.92,1.06,.72,20)
   // Splayed stabilizer outrigger arms and ground pads.
   let rx=-2.85*dir,pz=side*d*.52,gz=side*2.15
   m.sweep([x+rx,y+.88,z+pz],[x+rx,y+.18,z+gz],.22,.22,17)
   m.sweep([x+rx,y+.12,z+gz],[x+rx,y+.12,z+gz+side*.08],.62,.12,18)
   m.sweep([x+.8*dir,y+.88,z+pz],[x+.8*dir,y+.18,z+gz*.92],.2,.2,17)
   m.sweep([x+.8*dir,y+.12,z+gz*.92],[x+.8*dir,y+.12,z+gz*.92+side*.06],.56,.12,18)
  }
  // Six large rugged military tires.
  for(let ax of [2.55,-1.25,-2.68]){
   for(let j of [-1,1]){
    let p=[x+ax*dir,y+.62,z+j*d*.46]
    m.pin(p,[p[0],p[1],p[2]+j*.34],.62,17,14)
    m.pin(p,[p[0],p[1],p[2]+j*.37],.28,18,10)
   }
  }
  // Turntable pedestal and dual hydraulic lift cylinders.
  box(-1.65,1.34,0,2.2,.36,2.15,17)
  box(-1.95,1.68,0,1.4,.32,1.65,20)
  for(let j of [-1,1]){
   m.tube([x-.65*dir,y+1.26,z+j*.86],[x-1.75*dir,y+4.15,z+j*.86],.13,18,8)
   m.tube([x-.45*dir,y+1.26,z+j*.56],[x-1.45*dir,y+3.35,z+j*.56],.09,17,8)
  }
  // Solid Patriot-style 4-canister launcher pod tilted up at ~56 degrees.
  let b0=[x-3.0*dir,y+2.05,z],b1=[x+(.55+tilt*.7)*dir,y+7.35-tilt*.6,z]
  let podLen=hypot(b1[0]-b0[0],b1[1]-b0[1]),ux=(b1[0]-b0[0])/podLen,uy=(b1[1]-b0[1])/podLen
  let nx=-uy*dir,ny=ux*dir
  for(let row of [-.52,.52]){
   for(let col of [-.62,.62]){
    let p0=[b0[0]+nx*row*dir,b0[1]+ny*row*dir,b0[2]+col]
    let p1=[b1[0]+nx*row*dir,b1[1]+ny*row*dir,b1[2]+col]
    m.sweep(p0,p1,1.02,.88,22)
    // Recessed dark tube cap at upper launch face.
    let c0=[p1[0]-ux*.12,p1[1]-uy*.12,p1[2]]
    let c1=[p1[0]+ux*.06,p1[1]+uy*.06,p1[2]]
    m.sweep(c0,c1,.76,.62,17)
   }
  }
   // Heavy circumferential steel rib bands and side truss rails along the pod.
  for(let k=0;k<6;k++){
   let t=k/5,cx=mix(b0[0],b1[0],t),cy=mix(b0[1],b1[1],t)
   m.sweep([cx-ux*.13,cy-uy*.13,z-1.22],[cx+ux*.13,cy+uy*.13,z-1.22],.12,2.08,18)
   m.sweep([cx-ux*.13,cy-uy*.13,z+1.22],[cx+ux*.13,cy+uy*.13,z+1.22],.12,2.08,18)
   m.sweep([cx-nx*1.04*dir,cy-ny*1.04*dir,z-1.2],[cx-nx*1.04*dir,cy-ny*1.04*dir,z+1.2],.16,.18,17)
   m.sweep([cx+nx*1.04*dir,cy+ny*1.04*dir,z-1.2],[cx+nx*1.04*dir,cy+ny*1.04*dir,z+1.2],.16,.18,17)
  }
  // Cab side mirror brackets, rear deck grab rails and twin tactical whip antennas.
  for(let side of [-1,1]){
   box(3.38,2.02,side*(d*.50+.18),.08,.44,.08,17)
   box(3.38,2.24,side*(d*.50+.08),.06,.06,.22,18)
   box(3.38,1.80,side*(d*.50+.08),.06,.06,.22,18)
   m.tube([x+1.15*dir,y+2.20,z+side*d*.34],[x+1.28*dir,y+3.85,z+side*d*.34],.025,18,5,.01)
   m.sweep([x+.2*dir,y+1.22,z+side*d*.51],[x+1.3*dir,y+1.22,z+side*d*.51],.045,.045,18)
  }
  rotCar();return
 }
 let l=4.6,d=1.94
 box(0,.69,0,l,.65,d,20)
 box(-.38,1.36,0,l*.5,.79,d*.91,21)
 box(-.38,1.37,0,.13,.84,d*.96,20)
 box(1.34,1.03,0,1.62,.36,d*.82,20)
 box(2.18,.94,0,.12,.54,d*.58,17)
 for(let j=-3;j<=3;j++)box(2.26,.94,j*.13,.035,.48,.036,18)
 box(-.38,1.8,0,l*.55,.14,d,20)
 box(-.38,1.91,0,l*.45,.11,d*.91,20)
 for(let side of [-1,1]){
  box(0,.52,side*d*.52,l*.74,.13,.23,18)
  box(-.41,1.17,side*d*.48,l*.53,.11,.055,18)
  for(let i of [-1,1]){
   box(.47*i-.57,1.05,side*d*.52,.17,.033,.04,18)
   m.tube([x+i*l*.34-.47,y+.54,z+side*d*.54],[x+i*l*.34+.47,y+.54,z+side*d*.54],.095,20)
  }
 }
 for(let i of [-1,1]){
  box(i*l*.45,.58,0,.55,.21,d+.17,18)
  for(let j of [-1,1]){
   let p=[x+l*i*.34,y+.46,z+j*d*.5]
   m.pin(p,[p[0],p[1],p[2]+j*.18],.46,17,14)
   m.pin(p,[p[0],p[1],p[2]+j*.2],.22,18,10)
   box(i*1.1-.38,1.4,j*.45*d,.11,.72,.16,20)
   box(i*l*.5,.86,j*d*.32,.1,.17,.22,19)
  }
 }
 rotCar()
}
function memorial(m,D){
 const at=(a,h,r=14)=>[r*sin(a),22+h,r*cos(a)]
 for(let k=0;k<180;k++){
  let a=tau*k/180,b=tau*(k+1)/180
  if(k>=33&&k<44)continue
  m.tube(at(a,-.16),at(a,1.05),k%6?.034:.086,17)
  // Finials on main fence posts (ball + spire) and pickets (spear tip).
  if(k%6===0){
   m.lathe(at(a,1.05),[[0,.105],[.06,.065],[.14,.108],[.21,.055],[.29,.012]],17)
  }else{
   m.lathe(at(a,1.05),[[0,.048],[.05,.028],[.15,.006]],17)
  }
  for(let y of [.29,.9])m.tube(at(a,y),at(b,y),.036,17)
  // Fuller raised carved stone kerb blocks beneath the circular fence.
  let kh=k%2?.30:.34
  m.sweep(at(a+.002,.09,14),at(b-.002,.09,14),.48,kh,12)
  if(k%15<10&&(k<24||k>56)){
   let seg=k%15,hr0=seg===0?.01:.14+.13*sin(PI*seg/10),hr1=seg===9?.01:.14+.13*sin(PI*(seg+1)/10)
   m.tube(at(a,.15,12.6),at(b,.15,12.6),hr0,23,8,hr1)
  }
  if(k%15===6){
   let p=at(a,0,15)
   m.lathe(p,[[0,.27],[.4,.21],[.58,.09],[3.51,.064],[3.63,.33]],17)
   m.lathe(p,[[3.63,.21],[4.23,.32]],19)
   m.lathe(p,[[4.23,.44],[4.58,.03]],17)
  }
 }
 // Seat each parked vintage car cleanly inside an open lamp-post sightline gap from View 1.
 for(let [x,z,yw] of [[-14.8,-12.2,-.88],[0.2,-18.8,-.04],[18.2,0.5,-1.45]]){
  let gy=max(abs(x),abs(z))<77?ground(D,x,z):22
  car(m,x,gy-.02,z,false,1,yw)
 }
 // Cast-iron and timber memorial benches seated cleanly along the outer plaza curve.
 for(let [ang,rad] of [[1.02,16.1],[-.58,16.1]]){
  let bx=rad*sin(ang),bz=rad*cos(ang),by=max(abs(bx),abs(bz))<77?ground(D,bx,bz):22
  let tx=cos(ang),tz=-sin(ang),nx=sin(ang),nz=cos(ang)
  for(let s of [-.86,.86]){
   let lx=bx+tx*s,lz=bz+tz*s
   m.sweep([lx-nx*.24,by-.05,lz-nz*.24],[lx-nx*.24,by+.46,lz-nz*.24],.08,.08,17)
   m.sweep([lx+nx*.24,by-.05,lz+nz*.24],[lx+nx*.24,by+.46,lz+nz*.24],.08,.08,17)
   m.sweep([lx-nx*.26,by+.46,lz-nz*.26],[lx+nx*.26,by+.46,lz+nz*.26],.08,.08,17)
   m.sweep([lx+nx*.22,by+.46,lz+nz*.22],[lx+nx*.32,by+.92,lz+nz*.32],.07,.07,17)
   // Curved armrest bar.
   m.sweep([lx-nx*.22,by+.66,lz-nz*.22],[lx+nx*.26,by+.66,lz+nz*.26],.055,.055,17)
  }
  for(let p of [-.18,0,.18]){
   m.sweep([bx-tx*.98+nx*p,by+.49,bz-tz*.98+nz*p],[bx+tx*.98+nx*p,by+.49,bz+tz*.98+nz*p],.12,.05,9)
  }
  for(let h of [.66,.84]){
   m.sweep([bx-tx*.98+nx*.27,by+h,bz-tz*.98+nz*.27],[bx+tx*.98+nx*.27,by+h,bz+tz*.98+nz*.27],.05,.12,9)
  }
 }
}
// The streets rise toward the citadel so the inner roofs clear the parapet gently.
function town(ch){
 const m=new Mesh(13),radius=ch?470:460
 const street=r=>(ch?34:44)*max(0,1-(r/radius)**(ch?2:3))
 rseed(306)
 for(let j=-40;j<=40;j++)for(let i=-40;i<=40;i++){
  let x=i*12,z=j*12,k=m.add(x,street(hypot(x,z))-.04-max(0,hypot(x,z)-radius)*.04,z+townZ,0,1,0,24)
  if(i>-40&&j>-40&&hypot(x-6,z-6)<radius+15)m.quad(k,k-81,k-82,k-1)
 }
 // Leave avenues between blocks. The fixed grid bounds the number of lots.
 for(let i=-39;i<=39;i++)for(let j=-39;j<=39;j++){
  let isAve=i%6===0||j%7===0
  if(ch===1){
   if(isAve&&hash(i,j,31)<.68)continue
  }else if(ch===4){
   if(isAve&&hash(i,j,32)<.55)continue
  }else if(isAve)continue
  let jitter=ch===1?3.6:ch===4?4.8:1.0
  let x=i*12+8*sin(j*.22)+(hash(i,j,21)-.5)*2*jitter+rand()-.5
  let z=j*12+9*sin(i*.19)+(hash(i,j,22)-.5)*2*jitter+rand()-.5,r=hypot(x,z)
  if(r>radius-7||rand()<.04)continue
  z+=townZ
  // Leave only a narrow outer-gate entry road clear of blocks in ch1; suppress tall spires in the View 1 corridor.
  if(ch===0&&z>-245&&z<-180&&x>25&&x<45)continue
  if(ch===4&&hash(i,j,33)<.16)continue
  let y=street(r),w=(ch===1?6.2+hash(i,j,23)*5.8:8+rand()*2.5),d=(ch===1?6.2+hash(i,j,24)*5.8:8+rand()*2.5)
  let h=y+(ch===1?3.2+hash(i,j,25)*11.2:6+rand()*9)+4*sin(i*.7+j*.15)+2*cos(j*.7)
  let gateCorridor=ch===0&&z>-360&&z<-180&&x>12&&x<92
  let detailRoll=r<=260&&!gateCorridor?rand():1
  if(ch<2){
   if(r>260){
    m.sweep([x,y-6,z],[x,h,z],d,w)
    roof(m,x,h,z,w*.53,d*.53,1.8+hash(i,j,26)*2.4)
   }else{
    m.sweep([x,y-4,z],[x,h,z],d,w)
    roof(m,x,h,z,w*.53,d*.53,2.2+hash(i,j,26)*2.4)
    m.sweep([x+2,h,z-1],[x+2,h+4,z-1],.8,.8,12)
    let addSpire=detailRoll<.016||(ch===1&&r<=310&&hash(i,j,29)<.018)
    if(addSpire){
     let sh=ch===1?10+hash(i,j,30)*18:9+rand()*15
     h+=sh
     m.sweep([x,y,z],[x,h,z],6,6,15)
     m.sweep([x,h-1,z],[x,h,z],6.8,6.8,12)
     m.tube([x,h,z],[x,h+12,z],4.8,14,4,.1)
    }
   }
  }else if(ch===2){
   // Extra 1: intact 5-7 storey European stone town with turrets and varied parapets.
   let h2=y+13.5+hash(i,j,1)*8.5
   let nearEdge=z>-470&&r>180
   m.sweep([x,y-6,z],[x,h2,z],d,w,15)
   if(r>260&&!nearEdge){
    m.sweep([x,h2,z],[x,h2+.6,z],d+.4,w+.4,13)
   }else{
    m.sweep([x,h2,z],[x,h2+.5,z],d+.55,w+.55,12)
    let roofT=hash(i,j,27)
    if(roofT<.45){
     roof(m,x,h2+.5,z,w*.52,d*.52,2.2+hash(i,j,28)*1.8)
    }else if(roofT<.78){
     // Stepped parapet crown.
     m.sweep([x,h2+.5,z],[x,h2+1.9,z],d*.86,w*.86,15)
     m.sweep([x,h2+1.9,z],[x,h2+2.3,z],d*.92,w*.92,12)
    }else{
     roof(m,x,h2+.5,z,w*.48,d*.48,1.8)
     m.sweep([x-1.8,h2+.4,z],[x-1.8,h2+3.6,z],.85,.85,12)
    }
    if(nearEdge&&hash(i,j,29)<.24){
     // Ornate corner turret with cornice collar and conical dome.
     let tx=x+(hash(i,j,30)<.5?1:-1)*w*.48,tz=z+(hash(i,j,31)<.5?1:-1)*d*.48
     let th=h2+3.2+hash(i,j,32)*3.5
     m.tube([tx,y,tz],[tx,th,tz],1.7,15,8,1.65)
     m.tube([tx,th-.4,tz],[tx,th+.25,tz],2.05,12,8,2.05)
     m.tube([tx,th+.25,tz],[tx,th+4.2,tz],1.85,14,8,.18)
    }
    if(detailRoll<.02){
     let sh=h2+10+hash(i,j,2)*12
     m.sweep([x,y,z],[x,sh,z],6,6,15)
     m.sweep([x,sh-.8,z],[x,sh,z],6.8,6.8,12)
     m.tube([x,sh,z],[x,sh+11,z],4.5,14,4,.1)
    }
   }
  }else if(ch===3){
   // Extra 2: ruined burning town with broken towers and tilted slabs.
   let lean=(hash(i,j,3)-.5)*3.4,h3=y+12+hash(i,j,4)*28+(r<260?hash(i,j,5)*14:0)
   m.sweep([x,y-6,z],[x+lean,h3,z],d,w,16)
   if(r<=260&&hash(i,j,6)<.65){
    let s1=hash(i,j,7)*3.2,s2=(hash(i,j,8)-.5)*4
    m.sweep([x+lean-w*.45,h3-1.2,z],[x+lean+w*.45+s2,h3+s1,z],d*.8,.9,24)
    if(hash(i,j,9)<.4)m.sweep([x+lean,h3-.5,z-d*.3],[x+lean+s2*.6,h3+s1+3.2,z+d*.3],w*.42,1.1,24)
   }
  }else{
   // Extra 3: irregularly scattered mossy ruins with varied multi-axis tilt and rubble.
   let lx=(hash(i,j,10)-.5)*6.8,lz=(hash(i,j,34)-.5)*5.8
   let h4=y+0.8+hash(i,j,11)**1.35*15.5
   m.sweep([x,y-5,z],[x+lx,h4,z+lz],d*(.72+hash(i,j,35)*.45),w*(.72+hash(i,j,36)*.45),hash(i,j,12)<.48?24:16)
   if(hash(i,j,13)<.62){
    let rx=x+lx*.85,rz=z+lz*.85,sl=(hash(i,j,14)-.5)*4.2
    m.sweep([rx-w*.55,h4-.8,rz],[rx+w*.55,h4+1.2+sl,rz+sl*.6],d*.7,.82,24)
   }
   if(hash(i,j,37)<.42){
    let dx=(hash(i,j,38)-.5)*w,dz=(hash(i,j,39)-.5)*d
    m.sweep([x+dx,y-.4,z+dz],[x+dx+lx*.35,y+1.4+hash(i,j,40)*2.4,z+dz+lz*.35],2.8+hash(i,j,41)*2.4,1.6,24)
   }
  }
 }
 return m
}
function ruins(m,D){
 // Larger collapsed architectural wall bays, lintels, fallen roofs, ivy and moss.
 for(let [X,Z,N,ang] of [[11,-8,5,.45],[6,14,4,-.3],[-16,10,5,.55],[-21,-8,6,-.2],[2,34,4,.15],[-9,38,3,-.5]]){
  let ca=cos(ang),sa=sin(ang)
  for(let i=0;i<N;i++){
   let x=X+i*1.85*ca,z=Z+i*1.85*sa,y=ground(D,x,z)
   let h=2.8+(i%3)*1.15
   // Thick ruined concrete wall pier + window bay lintel + sill.
   m.sweep([x,y-.9,z],[x+.62*sa,y+h,z-.62*ca],1.05,.92,24)
   m.sweep([x-.85*ca,y+.45,z-.85*sa],[x+1.35*ca,y+.3,z+1.35*sa],1.25,.55,24)
   // Stepped broken parapet shard or diagonal gable remnant for richer silhouette variety.
   if(i%3===2){
    let sh=.55+hash(i,N,46)*.95
    m.sweep([x-.22*ca+.55*sa,y+h-.1,z-.22*sa-.55*ca],[x+.48*ca+.72*sa,y+h+sh,z+.48*sa-.72*ca],.68,.52,24)
   }else if(i===0&&N>=4){
    m.sweep([x-.95*ca,y+h-.35,z-.95*sa],[x+.15*ca,y+h+.75,z+.15*sa],.78,.46,24)
   }
   if(i<N-1){
    let nx=x+1.85*ca,nz=z+1.85*sa,ny=ground(D,nx,nz)
    // Heavy upper lintel bridging two piers over a recessed dark window bay.
    m.sweep([x,y+h-.38,z],[nx,ny+h-.55,nz],.98,.64,24)
    // Recessed dark interior wall shadow slab behind the window bay.
    m.sweep([mix(x,nx,.5)-.35*sa,y-.4,mix(z,nz,.5)+.35*ca],[mix(x,nx,.5)-.35*sa,y+h-.8,mix(z,nz,.5)+.35*ca],1.45,.28,16)
   }
   // Fallen tilted roof slab resting beside the wall, plus grounded fallen roof beams (id=9 wood, not id=8 hero trunk).
   if(i%2===0){
    m.sweep([x-.6*sa,y+.15,z+.6*ca],[x+2.4*sa,y+1.85,z-2.4*ca],1.9,.42,24)
    m.sweep([x-.8*ca-.3*sa,y+.18,z-.8*sa+.3*ca],[x+1.1*ca+1.5*sa,y+1.25,z+1.1*sa-1.5*ca],.22,.26,9)
   }else if(i%3===1){
    m.sweep([x-.5*ca+.9*sa,y+.12,z-.5*sa-.9*ca],[x+1.2*ca-.4*sa,y+1.45,z+1.2*sa+.4*ca],.20,.24,9)
   }
   // Varied exposed rebar and draped ivy curtains.
   let rCount=1+Math.floor(hash(i,N,41)*3)
   for(let j=0;j<rCount;j++){
    let rLen=.45+hash(i+j,N,42)*.75,rLean=(hash(i+j,N,43)-.35)*.65
    m.tube([x+.26*j*ca,y+h-.1,z+.26*j*sa],[x+.26*j*ca+rLean,y+h+rLen,z+.26*j*sa+(hash(i,j,44)-.5)*.35],.032,17,5)
   }
   for(let j=0;j<3;j++){
    let p=[x+.42*j*ca,y+h-.15,z+.42*j*sa]
    for(let k=1;k<=7;k++){
     let q=[p[0]+.12*sa,p[1]-.36,p[2]+.1*sin(k+j)]
     m.tube(p,q,.052,23,4)
     for(let side of [-1,1])m.tube(p,[p[0]+.12,p[1]-.12,p[2]+.22*side],.14,23,5,.018)
     p=q
    }
   }
  }
 }
}
function city(D,ch){
 let m=town(ch)
 rseed(306)
 if(ch===2)memorial(m,D)
 if(ch===3){
  car(m,-8.8,22,-5.6,true,1,.22,-.35);car(m,8.2,22,-8.8,true,-1,-.34,.42)
  // Grounded military searchlight towers elevated above the fireline so housings silhouette against the sky.
  for(let [ex,ez,dx,lensY] of [[-16.8,-11.5,.14,26.2],[17.2,-9.8,-.18,25.9]]){
   let gy=max(abs(ex),abs(ez))<77?ground(D,ex,ez):21.4
   // Tapered steel mast column, collar rings and splayed tripod legs.
   m.pin([ex,gy-.35,ez],[ex,lensY-.82,ez],.24,17,8)
   m.pin([ex,gy-.1,ez],[ex,gy+1.25,ez],.42,20,8)
   for(let j=0;j<3;j++){
    let a=j*tau/3+.4,na=((j+1)%3)*tau/3+.4
    let bx=ex+sin(a)*1.45,bz=ez+cos(a)*1.45
    m.tube([ex+sin(a)*.25,gy+2.15,ez+cos(a)*.25],[bx,gy-.28,bz],.09,17,6)
    m.tube([ex+sin(a)*.85,gy+.95,ez+cos(a)*.85],[ex+sin(na)*.85,gy+.95,ez+cos(na)*.85],.055,17,5)
   }
   // U-yoke cradle supporting the pivoting cylindrical drum housing.
   m.sweep([ex,lensY-.78,ez-.86],[ex,lensY-.78,ez+.86],.18,.18,17)
   for(let side of [-1,1]){
    m.sweep([ex,lensY-.78,ez+side*.82],[ex,lensY+.08,ez+side*.82],.16,.18,17)
    m.pin([ex,lensY,ez+side*.68],[ex,lensY,ez+side*.90],.12,20,8)
   }
   // Armored cylindrical drum housing with recessed lens and dark glare shroud.
   let base=[ex-dx*.62,lensY-.62,ez],tip=[ex+dx*.50,lensY+.50,ez]
   m.pin(base,[ex+dx*.32,lensY+.32,ez],.68,20,12)
   m.pin([ex-dx*.38,lensY-.38,ez],[ex-dx*.28,lensY-.28,ez],.74,17,12)
   m.pin([ex+dx*.22,lensY+.22,ez],[ex+dx*.30,lensY+.30,ez],.74,17,12)
   m.pin([ex+dx*.28,lensY+.28,ez],[ex+dx*.36,lensY+.36,ez],.56,19,12)
   m.tube([ex+dx*.28,lensY+.28,ez],tip,.70,17,12,.73)
  }
  // Two swept stealth aircraft formations high in the night sky with contrail dashes.
  for(let j=0;j<6;j++)for(let k=0;k<8;k++){
   let side=j<3?-1:1,lane=j%3
   let x=side*(28+k*10+lane*10),y=64+k*3.0+lane*4.2,z=-92-k*24-lane*12
   m.sweep([x,y,z-2.9],[x,y,z+2.9],.82,.68,25)
   for(let d of [-1,1]){
    m.sweep([x,y,z+.55],[x+d*3.8,y+.24,z-1.45],1.22,.30,25)
    m.sweep([x,y,z-1.65],[x+d*1.52,y+.18,z-2.55],.68,.24,25)
   }
   for(let s=1;s<=4;s++){
    let cz=z-4.8-s*5.5,cy=y-s*.36
    m.sweep([x,cy,cz],[x,cy,cz-3.4],.28,.20,26)
   }
  }
 }
 if(ch===4)ruins(m,D)
 if(ch>2){
  rseed(200)
  for(let k=0;k<1550;k++){
   let a=rand()*tau,r=6+rand()*62,x=r*sin(a),z=r*cos(a),y=ground(D,x,z),w=.32+rand()**3*(ch===4?5:2)
   if(nearPose(x,y,z,w+1.6)||nearFly(x,y,z,w+1.6)||r<15&&w>1||x>11&&abs(z)<6&&ch===3)continue
   let rise=rand()
   if(x>5&&abs(z-3)<15&&w>1.1)continue
   m.sweep([x,y-.42*w,z],[x+cos(a*7)*w,y+rise*w,z+sin(a*7)*w],w,w*.38,24)
   if(ch===4&&w>1.9){
    m.sweep([x-w*.45,y-.28*w,z],[x+cos(a*7)*w,y+rise*w+.4,z+sin(a*7)*w],w*.43,w*.32,16)
    for(let j=0;j<6;j++){
     let u=x+cos(a*7)*w+.15*j
     m.tube([u,y+rise*w,z+sin(a*7)*w],[u-.22,y+rise*w+.79,z+sin(a*7)*w],.024,17,4)
    }
   }
  }
 }
 if(ch===4||ch===1){
  rseed(238)
  for(let k=0;k<(ch===4?3600:260);k++){
   let a=rand()*tau,r=(ch===1?52:32)+rand()*77,x=r*sin(a),z=r*cos(a)
   if(ch===4&&k<240){x=-20-rand()*22;z=-42+rand()*70}
   let y=max(abs(x),abs(z))<77?ground(D,x,z):0,h=ch===4?(k<240?14:5)+rand()*14:3.0+rand()*4.2
   if((ch===1&&z<0&&abs(x)<36)||(ch===4&&x>0&&abs(z)<16)||nearPose(x,y+h*.5,z,h*.5+1)||nearFly(x,y+h*.5,z,h*.5+1))continue
   let leanX=(hash(k,1,7)-.5)*h*.09,leanZ=(hash(k,2,7)-.5)*h*.09
   m.tube([x,y-.6,z],[x+leanX*.78,y+h*.78,z+leanZ*.78],h*.024,9,5,h*.009)
   const tiers=ch===4?7:6
   for(let j=0;j<tiers;j++){
    let ft=.16+j*(ch===4?.115:.125),Y=y+h*ft,ox=x+leanX*ft,oz=z+leanZ*ft
    let w=h*(ch===1?.24-.025*j:.205-.021*j)*(.90+.20*hash(k,j,51))
    let droop=.045+.038*hash(k,j,52)
    for(let sub=0;sub<2;sub++){
     let sy=Y-sub*h*.038,sw=w*(sub?.78:1.),rotOff=j*.9+sub*1.57+hash(k,j,53)*.6
     let segs=sub?6:10
     for(let i=0;i<segs;i++){
      let n=m.n
      for(let l of [i,i+1]){
       let b=l*tau/segs+rotOff,scale=1-.38*(l%2)+.12*(noise(x,j+sub*7,l)-.5)
       m.add(ox+sw*scale*sin(b),sy-h*(droop+.040*noise(x,j,l))*(1-l%2*.6),oz+sw*scale*cos(b),sin(b),.42,cos(b),23)
      }
      m.tri(n,n+1,m.add(ox,sy+h*(sub?.105:.165),oz,0,1,0,23))
     }
    }
   }
  }
 }
 return upload(m)
}
function bloomMesh(lod){
 let m=new Mesh(4),k=lod?3:6
 m.tube([0,-.06,0],[.06,.59,0],.007,3,3,.004)
 for(let i=0;i<6;i++){
  let a=tau*i/6,u=sin(a),v=cos(a)
  let h=.066+i*.062,x=h*.1,n=m.n
  m.add(x,h,0,u,.6,v,3)
  for(let s of [-1,1])m.add(x+u*.093+s*v*.037,h+.08,v*.093-s*u*.037,u,.94,v,3)
  m.add(x+u*.17,h+.155,v*.17,u,1,v,3)
  m.quad(n,n+1,n+3,n+2)
 }
 // Cupped petals, pale throats and a scalloped outer edge.
 for(let i=0;i<5;i++){
  let a=tau*i/5,u=sin(a),v=cos(a)
  for(let j=0;j<=k;j++){
   let b=(j/k-.5)*PI*1.5,w=.05*sin(b),r=.075+.037*cos(b)
   for(let f of [0,1]){
    let d=f?r:.009,l=f?w:w*.11
    m.add(.06+u*d+v*l,.59+d*(.35+.13*sin(i)-.52*v)+l*(.52*u+2*l),v*d-u*l,
      .34*u,.68+f*.24,.55+.31*v,f?4:6)
   }
   let t=m.n
   if(j)m.quad(t-4,t-3,t-1,t-2)
  }
 }
 m.pin([.06,.584,0],[.06,.612,0],.022,5,7)
 return upload(m)
}
function spline(t,j,ch=chapter){
  const P=VIEWS[ch],n=P.length,u=(t/60*n)%n,k=floor(u),f=u-k
  let a=P[(k+n-1)%n][j+1],b=P[k][j+1],c=P[(k+1)%n][j+1],d=P[(k+2)%n][j+1]
  if(j<3)return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
  const s0=b-a,s1=c-b,s2=d-c
  const m1=s0*s1>0?2*s0*s1/(s0+s1):0,m2=s1*s2>0?2*s1*s2/(s1+s2):0
  const f2=f*f,f3=f2*f
  return (2*f3-3*f2+1)*b+(f3-2*f2+f)*m1+(-2*f3+3*f2)*c+(f3-f2)*m2
}
const tours=VIEWS.map((_,ch)=>Array.from({length:600},(_,k)=>[spline(k/10,0,ch),spline(k/10,1,ch),spline(k/10,2,ch)]))
const allPoses=VIEWS.flatMap(list=>list.map(v=>v.slice(1)))
const allTours=tours.flat()
const near=(path,x,y,z,r)=>path.some(p=>abs(p[0]-x)<r&&abs(p[2]-z)<r&&abs(p[1]-y)<2*r)
const nearPose=(...v)=>near(allPoses,...v),nearFly=(...v)=>near(allTours,...v)
// The density field is linear along Y. Interpolate its zero crossing under each root.
function ground(D,x,z){
  x=x*2+160;z=z*2+160
  let i=floor(x)+8*NX+floor(z)*S,a=x-floor(x),b=z-floor(z)
  return -mix(mix(D[i],D[i+1],a),mix(D[i+S],D[i+S+1],a),b)
}
function tuft(lod,seedHead){
  let m=new Mesh(seedHead?4:3)
  rseed(seedHead?320:417)
  for(let j=0;j<(seedHead?3:[10,6,3][lod]);j++){
    let a=rand()*tau,x=cos(a),z=sin(a),r=.22*sqrt(rand()),h=.16+rand()*.24
    let w=(.007+rand()*.008)*(1+.45*lod)*sqrt(THIN)
    let bend=.04+rand()*.23
    if(seedHead){w*=.37;h+=.18;bend*=.52}
    let K=lod?1:3
    for(let k=0;k<=K;k++){
      let t=k/K,d=r+bend*t*t,u=w*(1-.95*t)
      let i=m.add(x*d-z*u,h*t-.048,z*d+x*u,x,.8+t,z)
      m.add(x*d+z*u,h*t-.048,z*d-x*u,x,.8+t,z)
      if(k)m.quad(i-2,i-1,i+1,i)
    }
    let d=r+bend
    if(seedHead)m.tube([x*d,h-.044,z*d],[x*(d+.024),h+.042,z*(d+.024)],.006,4,4,.0012)
    else m.tri(m.n-2,m.n-1,m.add(x*(d+.038),h,z*(d+.038),x,1,z))
  }
  return upload(m)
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
  cells=Array.from({length:256},(_,k)=>({x:(k%16-7.5)*7,z:(floor(k/16)-7.5)*7,items:[[],[],[]]}))
  farHills=mountains(true);valley=foothills();works=upload(tree());giantTree=upload(redwood());rampart=wall();cities=chapters.map((_,k)=>city(D,k))
  for(let j=0;j<3;j++){
    grass.push(tuft(j,false));stalks.push(bloomMesh(j))
    if(j<2){let m=new Mesh(7);m.icosphere(j||LV===2?1:2);rocks.push(upload(m))}
    rseed([402,913,914][j])
    for(let k=0;k<[102000,26000,1020][j];k++){
      let x=rand()*108-54,z=rand()*108-54,size=.52+rand()*.81
      
      if(j<2){
        let bias=k%5
        if(bias<2){x*=.48;z=z*.46+9}
        else if(bias<4){x*=.74;z=z*.72+5}
      }else if(floor(k/4)%4<3){x*=.48;z=z*.46+10}
      let y=ground(D,x,z)
      if(j===2)size=.04+rand()**4*.37
      else size*=.52+.63*noise(x*.52,9,z*.52)
      if(k%THIN)continue
      if(j===1){if(k%13===0){x=23+rand()*5;z=0+rand()*10;y=ground(D,x,z)}if(hypot(x,z)>45)continue;size*=x>22&&abs(z)<10?1.37:.34+noise(x*.46,5,z*.46)*.76}
      let r=j===2?size+.48:j===1?1.04:.49
      if(nearPose(x,y,z,r)||nearFly(x,y,z,r))continue
      let sink=j===2?.055+size*.16:.018
      cells[floor((x+56)/7)+16*floor((z+56)/7)].items[j].push(x,y-sink,z,size)
    }
  }

  let data=[0,0,0,1]
  for(let c of cells){
    c.start=data.length/4;c.t=c.items[0].length/4;c.s=c.items[1].length/4;c.b=c.items[2].length/4
    for(let list of c.items)data.push(...list)
    c.items=null
  }
  instances=buffer(new Float32Array(data),B.VERTEX)
  for(let ch=0;ch<VIEWS.length;ch++){
    for(let p of [...VIEWS[ch].map(v=>v.slice(1)),...tours[ch]]){
      if(dist(...p)<.58||p[1]<.5||abs(p[0])>1200||p[2]>400||p[2]<-1900||p[1]>450||obstacles.some(a=>ch===a[5]&&p[1]<a[3]+.5&&p[1]>a[4]&&hypot(p[0]-a[0],p[2]-a[1])<a[2]+.48))
        throw Error('Camera clearance at '+p.join(','))
    }
  }
}
