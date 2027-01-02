const VIEW_LABELS=[
 ['Wall Meadow','Flower Slope','Outer Gate','Trost Overlook','Valley Aerial','Canal Arches'],
 ['Late Sun','Trunk Valley','Town Crest','Market Roofs','Basin Aerial','Grove Edge'],
 ['Memorial','Iron Fence','Vintage Cars','Stone Streets','City Aerial','Spire Overlook'],
 ['Night Siege','Launchers','Air Raid','Burning City','Fire Aerial','Smoke Towers'],
 ['Giant Tree','Hollow Arch','Trunk Ascent','Lost Streets','Ruin Aerial','Crown Flight']
]
// Hill-region camera poses kept for shared meadow grass/rock clearance across chapters.
const HILL_POSES=[
 [17,31,29],[18,26.5,24],[46,22,-66],
 [8.8,30.8,29],[12,29.0,15.5],[74,62,56],
 [10,28.5,32],[-19.8,27.0,13.6],[-20.0,27.5,-22.0],
 [2,25.5,29],[14.5,26.4,21.5],[-24,38,24],[-40,58,14],
 [16,28,34],[-54,43,35]
]
const heights=[18,23,23,26,168]
const obstacles=[]
const spine=[16,70,22,0]
// The mountain ring retains its valley centre.
const valleyZ=-700
const townX=34,townZ=-536,districtR=360,districtH=43,roseH=50
const sinaR=250000,roseR=380000,mariaR=480000
const mariaZ=townZ+(mariaR-roseR)*.08
const canalX=-96,canalW=30,bridges=[54,126,196,266]
// Keep districtR as the original foothill mask radius and gate reach.
const arcR=240,offsetZ=districtR-arcR,arcZ=townZ+offsetZ
const halfArc=PI/2,filletR=18,legLen=offsetZ-filletR,arcLen=halfArc*arcR,filletLen=halfArc*filletR
const canalAngle=Math.asin((canalX-townX)/arcR)
const uDist=(x,z)=>hypot(x-townX,max(0,z-arcZ))
// Match the bend in avenue() for the lots, rubble and trees.
function avenueX(z){
 const ramp=t=>{t=clamp(t);return t*t*(3-2*t)}
 return .21*z*ramp((-z-68)/42)*(1-ramp((-z-176)/56))
}
const mountainR=2200
function mountains(){
 const m=new Mesh(2),K=LV===2?256:480
 for(let j=0;j<3;j++){
  for(let b=0;b<=34;b++)for(let i=0;i<=K;i++){
   let a=tau*(i%K)/K,t=b/34,r=mountainR+180*j+t*360,x=r*sin(a),z=valleyZ-r*cos(a)
   let f=fbm(x*.003,19+j,z*.003),g=fbm(x*.022,1,z*.022)
   let y=-2+sin(PI*t)*(62+24*j+310*f*f+32*g)
   let k=m.add(x,y,z,-sin(a)*cos(t*PI),1,cos(a)*cos(t*PI))
   if(i&&b)m.quad(k,k-1,k-2-K,k-1-K)
  }
 }
 return upload(m)
}
// Keep the valley below the summit and clear of the collision grid.
function foothills(){
 const m=new Mesh(2),crown=new Mesh(23)
 // The plain extends under all three ridges. The fine grid adds relief near the hill.
 const span=8200,level=fhLevel
 m.sweep([-span,-.56,valleyZ],[span,-.56,valleyZ],2*span,1,2)
 for(let j=-96;j<=96;j++)for(let i=-96;i<=96;i++){
  let x=i*4,z=j*4,k=m.add(x,level(x,z),z,level(x-2,z)-level(x+2,z),4,level(x,z-2)-level(x,z+2))
  if(i>-96&&j>-96)m.quad(k,k-193,k-194,k-1)
 }
 rseed(983)
 crown.icosphere(0)
 for(let i=0;i<170;i++){
  let a=rand()*tau,r=115+rand()*195
  for(let j=0;j<6;j++){
   let x=r*sin(a)+rand()*26,z=r*cos(a)+rand()*23,y=level(x,z),s=1.25+rand()*2.8
   if(y<.1||abs(hypot(x,z-valleyZ)-880)<10||hypot(x,z-valleyZ)<532||abs(x-.21*z)<19&&z<0||abs(x-34-.014*max(0,z+160)**2)<15)continue
   // Bit 6 marks entire trees that obstruct the canal or the gate district in ch1.
   const mask=abs(x-canalX)<24||hypot(x-townX,z-townZ)<districtR+14||abs(x-townX)<60&&z< -108?64:0
   m.sweep([x,y-1,z],[x,y+s,z],.36,.36,17+mask)
   let ta=rand()*tau,cy=y+s*1.15
   const lobes=[[0,1.55,0,1.05,1.25,1.05]]
   for(let l=0;l<3;l++){
    let la=ta+l*tau/3+(rand()-.5)*.65,lr=.48+rand()*.24,ls=.72+rand()*.20
    lobes.push([cos(la)*lr,1.06+rand()*.32,sin(la)*lr,ls,ls*(1.05+rand()*.22),ls])
   }
   for(const [ox,oy,oz,sx,sy,sz] of lobes){
    let k=m.n
    for(let v=0;v<crown.n;v++){
     let t=v*4,dx=crown.v[t],dy=crown.v[t+1],dz=crown.v[t+2]
     let px=x+s*(ox+sx*dx),py=y+s*(oy+sy*dy),pz=z+s*(oz+sz*dz)
     m.add(px,py,pz,dx*.35+(px-x)/s*.65,dy*.35+(py-cy)/s*.65+.42,dz*.35+(pz-z)/s*.65,23+mask)
    }
    for(let t=0;t<crown.k;t+=3)m.tri(k+t,k+t+1,k+t+2)
   }
  }
 }
 return upload(m)
}
function tree(){
 rseed(613)
 const m=new Mesh(8),K=40
 // A continuous lobed bole gives each root a ridge at the collar.
 const bole=(y,a)=>(1.76-.071*y+1.56*exp(-max(0,y)*1.23))*(1+.086*sin(8*a+y*.27)+.062*cos(5*a-y*.41)+.037*sin(13*a))
 for(let i=0;i<=28;i++){
  let y=i*.5-.5
  for(let j=0;j<K;j++){
   let a=j*tau/K,R=bole(y,a)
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
  if(k===3){
   // Share one ring at the bend. Blend the base into the radial trunk normals.
   let lower=unit(sub(mid,p)),upper=unit(sub(q,mid))
   for(let j=0;j<=7;j++){
    let c=j===7?q:p.map((v,i)=>mix(v,mid[i],j/6)),radius=r*(j===7?.43:1-.22*j/6)
    let axis=j===7?upper:j===6?unit(sub(q,p)):lower
    let side=unit(cross(axis,[0,1,0])),up=cross(axis,side),start=m.n
    for(let i=0;i<9;i++){
     let t=i*tau/9,n=side.map((v,k)=>v*cos(t)+up[k]*sin(t))
     let pt=c.map((v,k)=>v+radius*n[k]),y=pt[1]-22
     let x=pt[0]-.19*sin(y*.7),z=pt[2]+.22*y,a=Math.atan2(x,z)
     let s=clamp((hypot(x,z)-bole(y,a)-.05)/.58)
     let normal=[sin(a),.08+exp(-y),cos(a)].map((v,k)=>mix(v,n[k],s*s*(3-2*s)))
     let u=m.add(...pt,...normal),v=start+(i+1)%9
     if(j)m.quad(u-9,v-9,v,u)
    }
   }
  }else{
   m.tube(p,mid,r,8,9,r*.78)
   m.tube(mid.map((x,i)=>mix(x,p[i],.085)),q,r*.79,8,9,r*.43)
  }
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
function roof(m,x,y,z,w,d,h){
 for(let side of [-1,1]){
  let k=m.n
  for(let s of [-1,1]){
   m.add(x+s*w,y,z+side*d,0,d,side*h,14)
   m.add(x+s*w,y+h,z,0,d,side*h,14)
  }
  m.quad(k,k+1,k+3,k+2)
  k=m.n
  for(let s of [-1,1])m.add(x+side*w,y,z+s*d,side,0,0,50)
  m.tri(k,k+1,m.add(x+side*w,y+h,z,side,0,0,50))
 }
}
function car(m,x,y,z,truck,dir=1,yaw=0,tilt=0,D=null){
 const startV=m.n
 const box=(a,b,c,w,h,d,id)=>m.sweep([x+(a-w/2)*dir,y+b,z+c],[x+(a+w/2)*dir,y+b,z+c],d,h,id)
 const rotCar=(pitch=0,roll=0,yBase=y)=>{
  if(!yaw&&!pitch&&!roll&&yBase===y)return
  const cy=cos(yaw),sy=sin(yaw),cp=cos(pitch),sp=sin(pitch),cr=cos(roll),sr=sin(roll)
  for(let v=startV;v<m.n;v++){
   let o=v*4,dx=m.v[o]-x,dy=m.v[o+1]-y,dz=m.v[o+2]-z
   let dx1=dx*cp-dy*sp,dy1=dx*sp+dy*cp
   let dz1=dz*cr-dy1*sr,dy2=dz*sr+dy1*cr
   m.v[o]=x+dx1*cy-dz1*sy;m.v[o+1]=yBase+dy2;m.v[o+2]=z+dx1*sy+dz1*cy
   let jo=o*4+12,nx=m.b[jo],ny=m.b[jo+1],nz=m.b[jo+2]
   let nx1=nx*cp-ny*sp,ny1=nx*sp+ny*cp
   let nz1=nz*cr-ny1*sr,ny2=nz*sr+ny1*cr
   m.b[jo]=Math.round(clamp(nx1*cy-nz1*sy,-127,127))
   m.b[jo+1]=Math.round(clamp(ny2,-127,127))
   m.b[jo+2]=Math.round(clamp(nx1*sy+nz1*cy,-127,127))
  }
 }
 if(truck){
  const pt=(a,b,c)=>[x+dir*a,y+b,z+c]
  // Armoured cab, vision slit, hatch, split bumper and tow hooks.
  box(0,.91,0,9,.52,2.18,17)
  box(0,1.34,0,9.1,.18,3.04,20)
  box(3.14,1.96,0,2.58,1.04,2.85,22)
  box(3.15,2.66,0,2.38,.36,2.72,17)
  box(3.14,2.92,0,2.56,.19,2.91,22)
  box(3.24,2.51,0,2.54,.07,2.91,18)
  box(4.37,2.65,0,.12,.36,.12,20)
  box(4.46,1.87,0,.08,.76,1.68,17)
  for(let j=-4;j<=4;j++)box(4.52,1.87,j*.17,.06,.64,.052,18)
  box(4.56,1.12,0,.34,.33,3.16,20)
  box(-4.53,1.1,0,.28,.29,3.12,20)
  m.pin(pt(3,3,0),pt(3,3.15,0),.6,20,12)
  box(3,3.2,0,.46,.09,.09,18)
  for(let s of [-1,1]){
   for(let a of [2.12,3.65,4.22])box(a,2.65,1.37*s,.14,.38,.12,22)
   box(3,2,s*1.44,1.5,.87,.055,20)
   box(3,2,s*1.48,1.39,.76,.04,22)
   box(2.55,2.23,s*1.53,.28,.06,.11,18)
   box(4.15,2.79,s*1.61,.075,.07,.55,18)
   box(4.15,2.59,s*1.87,.14,.48,.22,20)
   box(4.48,1.69,s*1.14,.14,.18,.34,19)
   box(-4.7,1.15,s*1.21,.04,.12,.27,19)
   for(let b of [.94,1.21])box(4.79,b,s*.88,.34,.075,.095,18)
   box(4.94,1.03,s*.88,.09,.19,.1,18)
   box(1.08,1.97,s*.98,1.16,1.06,.9,20)
   box(1.08,2.52,s*.98,1.22,.09,.98,22)
   for(let a of [.74,1.42])box(a,2.35,s*1.46,.11,.28,.08,18)
   m.pin(pt(1.63,1.42,s*.56),pt(1.63,3.45,s*.56),.13,17)
   m.pin(pt(1.63,1.58,s*.56),pt(1.63,2.68,s*.56),.19,18)
  }
  // Running gear, fenders and tanks.
  for(let s of [-1,1]){
   for(let ax of [-3.52,-2.06,1.97,3.43]){
    const hub=(d,r,id,k)=>m.pin(pt(ax,.67,s*1.06),pt(ax,.67,s*d),r,id,k)
    hub(1.63,.64,17,18);hub(1.66,.37,18,12);hub(1.71,.27,20,10);hub(1.75,.14,18,8)
    for(let k=0;k<16;k++){
     let a=k*tau/16
     m.sweep(pt(ax+.64*sin(a),.67+.64*cos(a),s*1.12),
      pt(ax+.64*sin(a+.1),.67+.64*cos(a+.1),s*1.64),.14,.1,17)
    }
    box(ax,1.42,s*1.43,1.46,.1,.68,22)
   }
   for(let ax of [-4.24,-1.34,1.25,4.15])box(ax,1.1,s*1.42,.09,.62,.62,17)
   m.pin(pt(-1.08,.89,s*1.24),pt(.55,.89,s*1.24),.38,22,12)
   for(let a of [-.82,.29])m.pin(pt(a,.89,s*1.24),pt(a+.09,.89,s*1.24),.4,18,12)
  }
  // Outriggers, turntable and telescopic rams.
  m.pin(pt(-2,1.43,0),pt(-2,1.69,0),1.35,17,16)
  m.pin(pt(-2,1.69,0),pt(-2,1.86,0),1.22,18,16)
  box(-2.42,1.98,0,2.93,.25,2.1,20)
  const cyW=cos(yaw),syW=sin(yaw)
  const padDrop=(ax,sz)=>{
   if(!D)return 0
   let lo=y
   for(let dx of [-.38,.38])for(let dz of [-.33,.33]){
    let lx=(ax+dx)*dir,lz=sz+dz
    let wx=x+lx*cyW-lz*syW,wz=z+lx*syW+lz*cyW
    if(max(abs(wx),abs(wz))<77)lo=min(lo,ground(D,wx,wz))
   }
   return min(0,lo-y-.02)
  }
  for(let s of [-1,1]){
   for(let ax of [-4.34,.84]){
    let drop=padDrop(ax,s*2.32)
    m.sweep(pt(ax,1.31,s*1.12),pt(ax,.56,s*2.32),.24,.24,22)
    m.pin(pt(ax,.11+drop,s*2.32),pt(ax,1.02,s*2.32),.115,18)
    box(ax,.08+drop,s*2.32,.77,.16,.66,20)
   }
   box(-3,2.22,s*.96,1.19,.55,.27,22)
   m.pin(pt(-3,2.38,0),pt(-3,2.38,s*1.52),.25,18,12)
   let p=pt(-.39,1.46,s*.91),q=pt(-1.82,4.02,s*.91)
   m.pin(p,q,.112,18);m.pin(p,p.map((v,i)=>mix(v,q[i],.61)),.196,20)
  }
  // Six sealed pods share one inclined frame.
  let dx=3.55+tilt*.7,dy=5.3-tilt*.6,len=hypot(dx,dy)
  const rack=(u,v,w)=>pt(-3+(dx*u-dy*v)/len,2.38+(dy*u+dx*v)/len,w)
  const rail=(a,b,v,w,d,h,id)=>m.sweep(rack(a,v,w),rack(b,v,w),d,h,id)
  for(let s of [-1,1]){
   for(let row of [-.79,0,.79]){
    rail(0,len,row,.69*s,1.32,.72,22)
    for(let end of [0,len]){
     rail(end-.07,end+.07,row,.69*s,1.29,.7,17)
     rail(end-.09,end+.09,row,.69*s,1.13,.54,20)
     rail(end-.11,end+.11,row,.69*s,.91,.32,22)
    }
    for(let k=0;k<8;k++){
     let a=.14+k*(len-.28)/7
     rail(a-.05,a+.05,row,.69*s,1.4,.78,18)
    }
   }
   for(let v of [-1.18,-.395,.395,1.18])rail(0,len,v,s*1.4,.13,.11,20)
   for(let a of [.16,len*.5,len-.16])m.sweep(rack(a,-1.24,s*1.46),rack(a,1.24,s*1.46),.095,.13,18)
   rail(-.06,len*.77,-1.29,s*.9,.22,.18,17)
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
 if(D){
  const cy=cos(yaw),sy=sin(yaw),wl=l*.34,wd=d*.5
  const wg=(lx,lz)=>{
   let wx=x+lx*cy-lz*sy,wz=z+lx*sy+lz*cy
   return max(abs(wx),abs(wz))<77?ground(D,wx,wz):y
  }
  const gfl=wg(wl,-wd),gfr=wg(wl,wd),grl=wg(-wl,-wd),grr=wg(-wl,wd)
  rotCar(Math.atan(((gfl+gfr)-(grl+grr))/(4*wl)),Math.atan(((gfr+grr)-(gfl+grl))/(4*wd)),(gfl+gfr+grl+grr)*.25-.02)
 }else rotCar()
}
// A folded blade with two lit faces. The base sits on the stem or hedge core.
function leaf(m,p,tip,across){
 let fold=unit(cross(tip,across))
 if(fold[1]<0)fold=fold.map(v=>-v)
 for(let side of [-1,1]){
  let n=m.n,normal=fold.map((v,i)=>v+side*across[i]*6)
  for(let [t,w,h] of [[0,0,0],[.22,.85,0],[.48,1,0],[1,0,0],[.37,0,.023]]){
   m.add(...p.map((v,i)=>v+t*tip[i]+side*w*across[i]+h*fold[i]),...normal,23)
  }
  for(let i=0;i<3;i++)m.tri(n+i,n+i+1,n+4)
 }
}
function spire(m,x,y,z,h,r,k,tip){
 for(let i=0;i<k;i++){
  let a=tau*(i+.5)/k,n=m.n
  for(let j of [i,i+1])for(let t of [0,1]){
   let b=tau*j/k,d=t?tip:r
   m.add(x-d*sin(b),y+t*h,z-d*cos(b),-sin(a),(r-tip)*cos(PI/k)/h,-cos(a),14)
  }
  m.quad(n,n+2,n+3,n+1)
 }
}
// Fit complete window bays to the four sides of each wall prism.
function towerBody(m,p,q,d,w,id=16){
 let start=m.n
 m.sweep(p,q,d,w,id)
 let ruins=id===16
 let fx=ruins?.56:(id===15?.58:.72),fy=ruins?.42:(id===15?.38:.48)
 let rows=Math.round(hypot(...sub(q,p))*fy)
 for(let i=start+8;i<m.n;i+=4){
  let j=i*16+12,axis=abs(m.b[j])>abs(m.b[j+2])?0:2
  let face=axis+(m.b[j+axis]<0?1:0)
  let cols=Math.round((i<start+16?d:w)*fx)
  // The two small normal components and the face determine the third.
  // Negative tags encode the column and face. The remaining byte holds the row.
  let across=i===start+8||i===start+20
  for(let k=0;k<4;k++,j+=16){
   let u=(across?k===1||k===2:k>=2)?cols:0
   let v=(across?k>=2:k===1||k===2)?rows:0
   m.b[j]=m.b[j+2-axis];m.b[j+2]=v;m.b[j+3]=-1-4*u-face
  }
 }
}
function townLot(m,ch,roofs,i,j,x,y,z,w,d,outer){
 const detailRoll=outer?rand():1
 if(ch===1){
  const h=y+max(3.2,3.2+hash(i,j,25)*11.2+4*sin(i*.7+j*.15)+2*cos(j*.7))
  towerBody(m,[x,y-6,z],[x,h,z],d,w,13)
  roof(m,x,h,z,w*.53,d*.53,(outer?2.2:1.8)+hash(i,j,26)*2.4)
  if(outer){
   m.sweep([x+2,h,z-1],[x+2,h+4,z-1],.8,.8,12)
   if(detailRoll<.016||hash(i,j,29)<.018){
    const sh=h+10+hash(i,j,30)*18
    m.sweep([x,y,z],[x,sh,z],6,6,15)
    m.sweep([x,sh-1,z],[x,sh,z],6.8,6.8,12)
    spire(m,x,sh,z,12,4.8,4,.1)
   }
  }
 }else if(ch===2){
  // Extra 1: intact 5-7 storey European stone town with turrets and varied parapets.
  let h2=y+13.5+hash(i,j,1)*8.5
  let nearEdge=z>-470
  towerBody(m,[x,y-6,z],[x,h2,z],d,w,15)
  if(!outer){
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
    // Ornate corner turret with flat-faceted octagonal drum, cornice collar and conical dome.
    let tx=x+(hash(i,j,30)<.5?1:-1)*w*.48,tz=z+(hash(i,j,31)<.5?1:-1)*d*.48
    let th=h2+3.2+hash(i,j,32)*3.5
    for(let q=0;q<8;q++){
     let a0=q*tau/8,a1=(q+1)*tau/8,am=(a0+a1)*.5,nx=-sin(am),nz=-cos(am),k0=m.n
     m.add(tx-1.7*sin(a0),y,tz-1.7*cos(a0),nx,0,nz,15)
     m.add(tx-1.7*sin(a1),y,tz-1.7*cos(a1),nx,0,nz,15)
     m.add(tx-1.65*sin(a1),th,tz-1.65*cos(a1),nx,0,nz,15)
     m.add(tx-1.65*sin(a0),th,tz-1.65*cos(a0),nx,0,nz,15)
     m.quad(k0,k0+1,k0+2,k0+3)
    }
    m.tube([tx,th-.4,tz],[tx,th+.25,tz],2.05,12,8,2.05)
    spire(m,tx,th+.25,tz,3.95,1.85,8,.18)
   }
   if(detailRoll<.02){
    let sh=h2+10+hash(i,j,2)*12
    m.sweep([x,y,z],[x,sh,z],6,6,15)
    m.sweep([x,sh-.8,z],[x,sh,z],6.8,6.8,12)
    spire(m,x,sh,z,11,4.5,4,.1)
   }
  }
 }else if(ch===3){
  // Extra 2: ruined burning town with broken towers and tilted slabs.
  let lean=(hash(i,j,3)-.5)*3.4,h3=y+12+hash(i,j,4)*28+(outer?hash(i,j,5)*14:0)
  towerBody(m,[x,y-6,z],[x+lean,h3,z],d,w)
  roofs.push([x+lean,h3,z])
  if(outer&&hash(i,j,6)<.65){
   let s1=hash(i,j,7)*3.2,s2=(hash(i,j,8)-.5)*4
   m.sweep([x+lean-w*.45,h3-1.2,z],[x+lean+w*.45+s2,h3+s1,z],d*.8,.9,24)
   if(hash(i,j,9)<.4)m.sweep([x+lean,h3-.5,z-d*.3],[x+lean+s2*.6,h3+s1+3.2,z+d*.3],w*.42,1.1,24)
  }
 }else{
  // Extra 3: irregularly scattered mossy ruins with varied multi-axis tilt and rubble.
  let lx=(hash(i,j,10)-.5)*6.8,lz=(hash(i,j,34)-.5)*5.8
  let h4=y+0.8+hash(i,j,11)**1.35*15.5
  towerBody(m,[x,y-5,z],[x+lx,h4,z+lz],d*(.72+hash(i,j,35)*.45),w*(.72+hash(i,j,36)*.45),hash(i,j,12)<.48?24:16)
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
function rotMeshY(m,startV,cx,cz,yaw){
 if(!yaw)return
 const cy=cos(yaw),sy=sin(yaw)
 for(let v=startV;v<m.n;v++){
  let o=v*4,dx=m.v[o]-cx,dz=m.v[o+2]-cz
  m.v[o]=cx+dx*cy-dz*sy;m.v[o+2]=cz+dx*sy+dz*cy
  let jo=o*4+12,nx=m.b[jo],nz=m.b[jo+2]
  m.b[jo]=Math.round(nx*cy-nz*sy);m.b[jo+2]=Math.round(nx*sy+nz*cy)
 }
}
// Keep the shared v9 foothill profile.
function fhLevel(x,z){
 return -.09+clamp((max(abs(x),abs(z))-81)/32)*clamp((380-hypot(x,z))/100)*
  clamp((hypot(x,z-valleyZ)-521)/28)*clamp((abs(hypot(x,z-valleyZ)-880)-8)/24)*(1+10*noise(x*.023,7,z*.018)**2+3*noise(x*.047,4,z*.042))
}
function keep(m,ch){
 const x=66,z=townZ+160
 const tower=(dx,dz,w,d,h,pitched=false)=>{
  const p=x+dx,q=z+dz
  if(ch>=3){
   const top=h*(ch===3?.83:.36)
   towerBody(m,[p,-1,q],[p+3,top,q-1],d,w)
   m.sweep([p-w*.45,top-2,q],[p+w*.6,top+1,q+1],d*.87,1.3,24)
   return
  }
  m.sweep([p,0,q],[p,h,q],d,w,15)
  for(const y of [3,h-4,h])m.sweep([p,y-1,q],[p,y+.5,q],d+1.6,w+1.6,12)
  if(pitched)roof(m,p,h+.5,q,w*.55,d*.55,6)
 }
 tower(0,0,32,26,31,true)
 for(let i of [-13,13])for(let j of [-10,10])tower(i,j,7,7,39)
 tower(0,0,14,14,60)
 if(ch>=3)return
 for(let i of [-1,1])for(let j of [-1,1]){
  const u=x+13*i,v=z+10*j
  spire(m,u,39,v,14,5.6,8,.1)
 }
 for(let h of [12.6,49])m.sweep([x,h,z],[x,h+.85,z],h>31?15:27.6,h>31?15:33.6,12)
 spire(m,x,60.4,z,17.6,11,8,.2)
}
function trost(ch,roofs){
 if(ch)rseed(306)
 const m=new Mesh(13),blocks=[]
 // The fan starts on the chord at Rose. The inner strip rises away from the canal.
 const level=(x,z)=>min(72,max(0,townZ-z)*.19)*clamp((abs(x-canalX)-41)/135)
 const point=(x,z)=>m.add(x,level(x,z),z,0,1,0,24)
 for(let j=0;j<=38;j++)for(let i=0;i<=150;i++){
  const k=point((i-75)*20,townZ-j*20)
  if(i&&j)m.quad(k,k-1,k-152,k-151)
 }
 const a=point(townX-arcR,townZ),b=point(townX+arcR,townZ)
 const c=point(townX-arcR,arcZ),d=point(townX+arcR,arcZ),center=point(townX,arcZ)
 m.tri(a,c,center);m.tri(a,center,b);m.tri(b,center,d)
 for(let i=0;i<=128;i++){
  const t=halfArc*(i/64-1),k=point(townX+arcR*sin(t),arcZ+arcR*cos(t))
  if(i)m.tri(center,k-1,k)
 }
 // Group roofs into blocks so that the main pass can reject whole rows.
 for(let outer of [true,false]){
  const pitch=outer?9:15,rows=outer?4:5,cols=outer?3:10
  for(let a=-cols;a<cols;a++)for(let b=0;b<rows;b++){
   const block=new Mesh(13)
   for(let i=a*10;i<a*10+10;i++)for(let j=b*10;j<b*10+10;j++){
    const u=(i+.5)*pitch,v=outer?10+j*10:-16-j*15
    const x=townX+u,z=townZ+v,t=abs(x-canalX)
    if(t<23.5)continue
    if(outer){
     const radius=hypot(u,z-arcZ)
     if(uDist(x,z)>arcR-11||abs(u)<9||abs(abs(u)-1.1*abs(z+376))<13)continue
     // Reserve the full bend across each ten-metre row, including tilted debris.
     if(z>=-240&&x>avenueX(z+8)-13&&x<avenueX(z-8)+13)continue
     if(abs(radius-104)<10||abs(u-32)<34&&abs(v-160)<31)continue
     if(t<36&&bridges.some(s=>abs(s-v)<9))continue
    }else if(t<29||abs(u)<12||i%12===0||j%9===8)continue
    const y=level(x,z)
    const w=pitch*(.82+.115*hash(i,j,1)),d=(outer?10:15)*(.8+.14*hash(i,j,2))
    if(ch){townLot(block,ch,roofs,i,j,x,y,z,w,d,outer);continue}
    const h=y+(outer?7:11)+hash(i,j,9)*(outer?5:13)
    towerBody(block,[x,y-9,z],[x,h,z],d,w,13)
    roof(block,x,h,z,w*.53,d*.53,2.4+hash(i,j,3)*1.8)
    if(outer&&hash(i,j,4)<.38)block.sweep([x+2,h,z+1],[x+2,h+4.6,z+1],.85,.85,12)
   }
   if(block.n)blocks.push({mesh:upload(block),x:townX+(a+.5)*10*pitch,z:townZ+(b+.5)*(outer?100:-150),outer})
  }
 }
 keep(m,ch)
 m.blocks=blocks
 return m
}
function headstone(m,D){
 if(!D)return
  // Carved granite headstone at the sunlit south-east root cradle + wind-animated crimson scarf (id 52).
  const gx=3.8,gz=5.2,gy=ground(D,gx,gz)
  m.sweep([gx-.58,gy-.08,gz],[gx+.58,gy-.08,gz],.64,.24,12)
  m.sweep([gx-.44,gy+.14,gz],[gx+.44,gy+.14,gz],.46,.16,12)
  m.sweep([gx,gy+.28,gz],[gx,gy+1.18,gz],.68,.24,12)
  // Rounded crown arch of the headstone.
  for(let i=0;i<8;i++){
   let a0=PI*i/8,a1=PI*(i+1)/8
   let x0=gx+.34*cos(a0),y0=gy+1.18+.22*sin(a0),x1=gx+.34*cos(a1),y1=gy+1.18+.22*sin(a1)
   m.sweep([x0,y0,gz],[x1,y1,gz],.24,.10,12)
  }
  // Small wildflower & leaf offering at the plinth front.
  for(let i=0;i<5;i++){
   let a=i*1.15+.3,r=.24+.14*(i%2)
   let px=gx+sin(a)*r*.9,pz=gz+.34+cos(a)*r*.35
   m.pin([px,gy+.16,pz],[px+sin(a)*.12,gy+.34,pz+cos(a)*.12],.025,23,5)
   m.pin([px+sin(a)*.12,gy+.32,pz+cos(a)*.12],[px+sin(a)*.14,gy+.39,pz+cos(a)*.14],.055,5,6)
  }
  // Flowing crimson scarf draped over the headstone shoulder and trailing in the breeze (material id 52).
  const segs=12,w=.11
  for(let side of [-1,1]){
   let prevA=-1,prevB=-1
   for(let i=0;i<=segs;i++){
    let u=i/segs
    let px=u<.25?mix(gx-.12,gx+.34,u/.25):gx+.34+(u-.25)*1.55
    let py=u<.25?gy+1.36+.05*sin(u*PI*4):gy+1.35-.44*Math.pow((u-.25)/.75,.85)+.05*sin(u*9)
    let pz=u<.25?gz+mix(-.12,.14,u/.25):gz+.14+(u-.25)*.38+.04*sin(u*7)
    let ny=side*.92,nz=side*.38
    let a=m.add(px,py,pz-w,0,ny,nz,52),b=m.add(px,py-.04,pz+w,0,ny,nz,52)
    if(i){if(side>0)m.quad(prevA,prevB,b,a);else m.quad(prevA,a,b,prevB)}
    prevA=a;prevB=b
   }
  }
}
function daylightBirds(ch){
 const m=new Mesh(0),data=[]
  // Sleek soaring bird: tapered fuselage, forked tail, and swept two-segment articulated wings.
  m.pin([-.42,0,0],[.46,0,0],.085,0,5)
  let tn=m.n
  for(let [x,z] of [[-.32,0],[-.64,.22],[-.54,0],[-.64,-.22]])m.add(x,.02,z,0,1,0)
  m.tri(tn,tn+1,tn+2);m.tri(tn,tn+2,tn+3)
  for(let side of [-1,1]){
   let n=m.n
   for(let [x,z] of [[.24,0],[.14,.58],[-.18,.62],[-.20,0]])m.add(x,0,z*side,0,1,0)
   m.quad(n,n+1,n+2,n+3)
   let k=m.n
   for(let [x,z] of [[.14,.58],[-.04,1.18],[-.34,1.22],[-.18,.62]])m.add(x,.02,z*side,0,1,0)
   m.quad(k,k+1,k+2,k+3)
  }
  if(ch===4){
   for(let i=0;i<20;i++)data.push(96+48*hash(i,1,9),199+12*hash(i,2,9),hash(i,3,9)*tau,(i%10-5)*1.32+floor(i/10)*30+25)
  }else{
   // 28 soaring daylight birds: 14 circling the hill summit & meadow, 14 gliding over the valley.
   for(let i=0;i<28;i++){
    let high=i>=14
    let r=high?72+76*hash(i,1,7):28+42*hash(i,1,7)
    let y=high?56+32*hash(i,2,7):35+21*hash(i,2,7)
    let ph=hash(i,3,7)*tau
    let off=(i%7-3)*1.8+floor(i/7)*15+6
    data.push(r,y,ph,off)
   }
  }
 return {model:upload(m),lanes:buffer(new Float32Array(data),B.VERTEX),count:data.length/4}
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
const turn=d=>d>PI?d-tau:d< -PI?d+tau:d
function makeTour(views){
 function spline(t,j){
  const P=views,n=P.length,u=(t/60*n)%n,k=floor(u),f=u-k
  let a=P[(k+n-1)%n][j+1],b=P[k][j+1],c=P[(k+1)%n][j+1],d=P[(k+2)%n][j+1]
  if(j===0||j===2)return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
  let s0=b-a,s1=c-b,s2=d-c
  const m1=s0*s1>0?2*s0*s1/(s0+s1):0
  const m2=s1*s2>0?2*s1*s2/(s1+s2):0
  const f2=f*f,f3=f2*f
  return (2*f3-3*f2+1)*b+(f3-2*f2+f)*m1+(-2*f3+3*f2)*c+(f3-f2)*m2
 }
 return {cameraSpace:false,spline,points:Array.from({length:600},(_,k)=>[spline(k/10,0),spline(k/10,1),spline(k/10,2)])}
}
const near=(path,x,y,z,r)=>path.some(p=>abs(p[0]-x)<r&&abs(p[2]-z)<r&&abs(p[1]-y)<2*r)
function nearPose(x,y,z,r){
 if(typeof activeScene!=='undefined'&&activeScene)return near(activeScene.views.map(v=>v.slice(1)),x,y,z,r)||near(HILL_POSES,x,y,z,r)
 return near(HILL_POSES,x,y,z,r)
}
function nearFly(x,y,z,r){
 if(typeof activeScene!=='undefined'&&activeScene&&activeScene.tour)return near(activeScene.tour.points,x,y,z,r)
 return false
}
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
  farHills=mountains();valley=foothills();works=upload(tree())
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
}
