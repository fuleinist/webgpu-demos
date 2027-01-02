const VIEWS=[
 [
  ['Wall Meadow',17,31,29,7,24,-180],
  ['Flower Slope',18,26.5,24,-1,26.5,-2],
  ['Outer Gate',46,22,-66,34,10,-172],
  ['Trost Overlook',-216,487,35,26,2,-379],
  ['Valley Aerial',142,504,-1195,0,105,-165],
  ['Canal Arches',-88,29,-396,-96,9,-524]
 ],
 [
  ['Late Sun',8.8,30.8,29,2.5,27.5,-140],
  ['Trunk Valley',12,29.0,15.5,0,26,-10],
  ['Town Crest',16,56,-195,66,22,-376],
  ['Market Roofs',116,83,-312,-96,12,-482],
  ['Basin Aerial',98,425,166,34,8,-435],
  ['Grove Edge',74,62,56,8,34,-120]
 ],
 [
  ['Memorial',10,28.5,32,-1,28,-120],
  ['Iron Fence',-19.8,27.0,13.6,1,26,0],
  ['Vintage Cars',-20.0,27.5,-22.0,-2,24.2,-12],
  ['Stone Streets',4,68,-210,66,19,-376],
  ['City Aerial',128,425,165,34,10,-436],
  ['Spire Overlook',118,79,32,66,36,-376]
 ],
 [
  ['Night Siege',2,25.5,29,-2,30,-100],
  ['Launchers',14.5,26.4,21.5,-1.5,26.8,-6],
  ['Air Raid',-24,38,24,-14,46,-140],
  ['Burning City',12,68,-210,66,24,-376],
  ['Fire Aerial',98,425,166,34,16,-427],
  ['Smoke Towers',-40,58,14,10,29,-70]
 ],
 [
   ['Giant Tree',118,86,235,0,99,0],
   ['Hollow Arch',16,28,34,0,22,-2],
   ['Trunk Ascent',-54,43,35,0,112,0],
   ['Lost Streets',-70,74,-215,66,9,-376],
   ['Ruin Aerial',150,425,150,34,6,-428],
   ['Crown Flight',116,183,80,0,148,0]
 ]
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
function redwood(D){
 rseed(827)
 const m=new Mesh(8),K=36
 const cx=y=>.24*sin(y*.14)+.09*sin(y*.37)
 const cz=y=>.16*(cos(y*.12)-1)
 // Cut the front sector out of each collar ring. Join the two edges
 // through the trunk with a continuous, concave inner wall.
 const az=.46,sa=sin(az),ca=cos(az)
 const collar=h=>1.48*(1-.86*(h/41.5)**1.15)+3.15*max(0,1-h/15)**1.7
 function ring(y){
  let h=max(0,y),v=clamp(h*4/6.5)
  let width=.825*sqrt(1-v*v)*(1-.24*v)
  let r=collar(h)
  let cut=Math.asin(width/r),base=m.n
  for(let j=0;j<=2*K;j++){
   let a=cut+(tau-2*cut)*j/(2*K),b=a+az
   let edge=min(j,2*K-j),fade=clamp(edge*.3+max(0,h-1.625)*.5)
   let flute=.09*sin(9*b+h*.26)+.055*cos(5*b-h*.21)+.03*sin(13*b)
   let R=r*(1+fade*flute*(.55+.45*exp(-h*.18)))
   let k=m.add(cx(h)+R*sin(b),22+y,cz(h)+R*cos(b),sin(b),.06+.42*exp(-h*.18),cos(b))
   if(j&&base)m.quad(k-1,k,k-2*K-1,k-2*K-2)
  }
 }
 ring(-.5)
 for(let i=0;i<=32;i++)ring(1.625*sin(i*PI/64))
 for(let i=3;i<=48;i++)ring(i*(42/48)-.5)
 for(let i=-1;i<=32;i++){
  let edge=(i+1)*(2*K+1)*4
  let x=m.v[edge],y=m.v[edge+1],z=m.v[edge+2]
  let h=max(0,y-22),width=(x-cx(h))*ca-(z-cz(h))*sa
  for(let j=0;j<=K;j++){
   let a=j*PI/K,dx=width*(cos(a)-1),dz=-1.075*sin(a)
   let k=m.add(x+dx*ca+dz*sa,y-.005*sin(a),z-dx*sa+dz*ca,-cos(a+az),-.2,sin(a+az),25)
   if(i>=0&&j)m.quad(k-1,k,k-K-1,k-K-2)
  }
 }
 // Paired buttresses follow the spring of the arch and merge above it.
 for(let side of [-1,1]){
  for(let i=0;i<=48;i++){
   let a=i*PI/96,h=1.625*sin(a),w=.825*cos(a)*(1-.24*sin(a))
   let r=collar(h)
   for(let j=0;j<16;j++){
    let b=j*tau/16,d=(.69+.23*cos(a))*(1+.085*sin(4*b+side*a*3))*.25
    let x=side*(w+cos(a)*(.2+d*cos(b)))
    let z=sqrt(r*r-w*w)+(.18+.19*sin(6*a+side))*.25*cos(a)+d*sin(b)
    let k=m.add(cx(h)+x*ca+z*sa,22+h+sin(a)*(.1375+d*cos(b))-.07*cos(a),cz(h)-x*sa+z*ca,
     side*cos(a)*cos(b)*ca+sa*sin(b),sin(a)*cos(b),ca*sin(b)-side*cos(a)*cos(b)*sa)
    let q=j===15?k-15:k+1
    if(i)m.quad(k,q,q-16,k-16)
   }
  }
 }
 // Twist ridges down from the shaft into the flared roots.
 for(let side of [-1,1])for(let j=0;j<4;j++){
  for(let i=0;i<=52;i++){
   let f=i/52,h=16-(16.45*f),r=collar(max(0,h))
   let a=az+side*(.93+j*.34-.63*(1-f)+.16*sin(h*.56+j))
   let d=(.24+.59*f)*(1-exp(-f*9)),R=r-.24+.98*f**12
   for(let k=0;k<12;k++){
    let b=a+tau*k/12
    let q=m.add(cx(h)+R*sin(a)+d*sin(b),22+h,cz(h)+R*cos(a)+d*cos(b),sin(b),.31,cos(b))
    let t=k===11?q-11:q+1
    if(i)m.quad(q,t,t-12,q-12)
   }
  }
 }
 // Keep the original random stream for the crown. Spread roots around the back.
 for(let j=0;j<15;j++){
  let a=az+1.36+(tau-2.72)*j/14+.06*(rand()-.5),d=3.54,r=.62
  let p=[sin(a)*d,23.62,cos(a)*d]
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
 // Irregular leader crown before height normalization.
 for(let i=0;i<5;i++){
  let a=i*tau/5+.3,p0=[cx(40.5),62.2,cz(40.5)]
  let q=[p0[0]+sin(a)*.95,62.8+i*.22,p0[2]+cos(a)*.95]
  m.tube(p0,q,.12,8,5,.05)
  pad(q,1.35,.92,150)
 }
 pad([cx(41.4),63.4,cz(41.4)],1.32,1.05,190)
 let top=0
 for(let i=1;i<m.n*4;i+=4)top=max(top,m.v[i])
 // The arch uses quarter units so its clear section stays fixed.
 for(let i=0;i<m.n*4;i+=4){
  m.v[i]*=4;m.v[i+2]*=4
  const root=m.b[4*i+15]===9
  m.v[i+1]=(root&&D?ground(D,m.v[i],m.v[i+2]):22)+(m.v[i+1]-22)*(root?4:heights[4]/(top-22))
 }
 return m
}
function wall(){
 const m=new Mesh(11)
 // Use tangent frames for the straight gate and arch bays.
 for(const district of [false,true]){
  const H=district?districtH:roseH,R=arcR
  const span=district?arcLen+legLen+filletLen:2650
  const at=(t,y,d=0)=>{
   if(!district)return [townX+t,y,townZ+d]
   const s=abs(t),sg=t<0?-1:1
   if(s<=arcLen){
    const a=t/R
    return [townX+(R+d)*sin(a),y,arcZ+(R+d)*cos(a)]
   }
   if(s<=arcLen+legLen)return [townX+sg*(R+d),y,arcZ-(s-arcLen)]
   const f=s-arcLen-legLen
   if(f<=filletLen){
    const a=f/filletR
    return [townX+sg*(R+filletR-(filletR-d)*cos(a)),y,townZ+filletR-(filletR-d)*sin(a)]
   }
   return [townX+sg*(R+filletR+f-filletLen),y,townZ+d]
  }
  const frame=t=>{
   const ang=district?t/R:0,sx=sin(ang),cz=cos(ang),tx=cz,tz=-sx
   const [x,,z]=at(t,0)
   const pt=(s,y,dr=0)=>[x+sx*dr+tx*s,y,z+cz*dr+tz*s]
   const box=(s,y,dr,w,h,d,id)=>m.sweep(pt(s-w*.5,y,dr),pt(s+w*.5,y,dr),d,h,id)
   return {sx,cz,tx,tz,pt,box}
  }
  function run(a,b,skip0=false,step=18,buttStep=1){
   const n=Math.ceil((b-a)/step),cren=max(1,Math.round(4*step/18))
   for(let j=0;j<n;j++){
    const l=mix(a,b,j/n),r=mix(a,b,(j+1)/n)
    m.sweep(at(l-.12,H/2-1),at(r+.12,H/2-1),5,H+2,11)
    m.sweep(at(l-.12,H-.65),at(r+.12,H-.65),6.4,1.3,12)
    if(!(skip0&&j===0)&&j%buttStep===0){
     m.sweep(at(l,H/2-1,-4.4),at(l,H/2-1,4.4),2.6,H+2,12)
     m.sweep(at(l,H-.15,-4.7),at(l,H-.15,4.7),3.2,1.1,12)
    }
    for(let k=0;k<cren;k++){
     const t=mix(l,r,(k+.5)/cren)
     m.sweep(at(t,H,2.3),at(t,H+1.25,2.3),2,1.5,12)
    }
   }
  }
  const water=district?canalAngle*R:canalX-townX
  if(district){
   run(-span,-arcLen-legLen,true,5,3)
   run(-arcLen-legLen,-arcLen)
   run(-arcLen,water-17)
   run(water+17,-12,true)
   run(12,arcLen)
   run(arcLen,arcLen+legLen)
   run(arcLen+legLen,span,false,5,3)
   for(const sg of [-1,1]){
    const c=m.add(townX+sg*R,0,townZ,0,1,0,24)
    for(let j=0;j<=8;j++){
     const a=halfArc*j/8
     const k=m.add(townX+sg*(R+filletR-filletR*cos(a)),0,townZ+filletR-filletR*sin(a),0,1,0,24)
     if(j)m.tri(c,sg>0?k-1:k,sg>0?k:k-1)
    }
   }
  }else{
   run(-span,water-17)
   run(water+17,-12,true)
   run(12,span)
  }
  const g=frame(0)
  for(let side of [-1,1])g.box(side*8.5,H/2-1,0,8,H+2,5,11)
  g.box(0,(H+15)/2,0,9,H-15,5,11)
  g.box(0,H-.65,0,24.5,1.3,6.4,12)
  // Flanking wall pilasters framing the central gate bay up to the parapet.
  for(let s of [-5.8,5.8]){
   g.box(s,H/2-1,0,2.1,H+2,6.6,12)
   g.box(s,H+.8,0,2.5,1.2,7.2,12)
  }
  const door=m.n
  // Scale the original jambs, timber and ironwork to the 9 by 15 m opening.
  for(let s of [-4.75,4.75]){
   g.box(s,6.5,2.95,1.3,14.2,2.05,12)
   g.box(s*1.02,12.25,3.55,1.6,.5,2.35,12)
  }
  g.box(0,13.25,3.25,11.5,1.7,2.85,12)
  g.box(0,13.3,4.1,1.45,2.1,1.3,12)
  // Solid double-leaf heavy timber gate doors recessed behind the portcullis (plank seam, iron strap hinges and brass bosses).
  g.box(0,5.6,.65,8.2,13.2,1.0,29)
  for(let side of [-1,1])g.box(side*2.06,4.6,1.55,3.96,9.8,.55,9)
  g.box(0,4.6,1.86,.18,9.8,.12,29)
  for(let hy of [2.0,5.1,8.2]){
   g.box(0,hy,1.87,8.05,.26,.12,17)
   for(let side of [-1,1]){
    g.box(side*3.0,hy,1.93,1.7,.32,.10,17)
    g.box(side*.96,hy,1.93,.22,.22,.12,18)
   }
  }
  // Recessed soffit, dark side cheeks and transom architrave above the double doors.
  g.box(0,12.25,1.95,8.4,.36,2.75,29)
  for(let s of [-4.05,4.05])g.box(s,5.8,1.75,.28,13.6,2.45,29)
  g.box(0,9.65,2.65,8.3,.48,1.15,12)
  // Forged iron portcullis grille filling the upper gate opening right up to the lintel soffit.
  for(let hy of [12.15,10.30,8.45,6.60])g.box(0,hy,2.58,8.2,.28,.28,17)
  for(let k=0;k<7;k++)g.box(mix(-3.55,3.55,k/6),9.4,2.58,.28,5.9,.28,17)
  // Low flanking stone gatehouse wings matching ref12 silhouette beside the central tower.
  for(let side of [-1,1]){
   g.box(side*8.0,5.3,3.6,4.9,10.6,3.1,12)
   g.box(side*8.0,10.75,3.85,5.4,.36,3.5,12)
   const wxc=side*8.0,ww=2.6,wd=1.8,wy=10.94,wh=1.0
   let k=m.n
   m.add(...g.pt(wxc-ww,wy,3.6+wd),g.sx*wh,wd,g.cz*wh,14)
   m.add(...g.pt(wxc+ww,wy,3.6+wd),g.sx*wh,wd,g.cz*wh,14)
   m.add(...g.pt(wxc+ww,wy+wh,3.6-wd),g.sx*wh,wd,g.cz*wh,14)
   m.add(...g.pt(wxc-ww,wy+wh,3.6-wd),g.sx*wh,wd,g.cz*wh,14)
   m.quad(k,k+1,k+2,k+3)
   g.box(wxc,8.6,5.18,.58,1.05,.16,29)
   g.box(wxc,8.0,5.26,.86,.16,.26,12)
  }
  // Guardhouse with corbels, pilasters, roof and three embrasures.
  g.box(0,14.18,3.45,7.8,.46,3.65,12)
  for(let s of [-3.0,-1.0,1.0,3.0])g.box(s,13.72,3.25,.42,.62,1.8,12)
  g.box(0,15.72,3.35,7.2,2.7,3.15,12)
  for(let s of [-3.55,3.55])g.box(s,15.72,4.90,.48,2.75,.40,12)
  g.box(0,16.92,4.96,7.5,.24,.26,12)
  const rw=4.0,rd=2.05,ry=17.07,rh=1.1
  for(let side of [-1,1]){
   let k=m.n
   for(let u of [-1,1]){
    m.add(...g.pt(u*rw,ry,3.35+side*rd),g.sx*side*rh,rd,g.cz*side*rh,14)
    m.add(...g.pt(u*rw,ry+rh,3.35),g.sx*side*rh,rd,g.cz*side*rh,14)
   }
   m.quad(k,k+1,k+3,k+2)
   k=m.n
   for(let u of [-1,1])m.add(...g.pt(side*rw,ry,3.35+u*rd),g.tx*side,0,g.tz*side,12)
   m.tri(k,k+1,m.add(...g.pt(side*rw,ry+rh,3.35),g.tx*side,0,g.tz*side,12))
  }
  for(let s of [-1.95,0,1.95]){
   g.box(s,15.65,4.95,.36,1.05,.18,29)
   g.box(s,16.26,5.03,.64,.18,.24,12)
   g.box(s,15.04,5.03,.64,.16,.24,12)
  }
  for(let i=door*4;i<m.n*4;i+=4){
   m.v[i]=townX+(m.v[i]-townX)*9/8.2
   m.v[i+1]*=15/12.4
  }
  const c=frame(water),segSpan=16.9,arx=6.75,ary=5.4,spring=2.4,halfPier=1.5,outer=halfPier+arx*2
  // Solid outer cheek walls and central pier extending down past the water bed (-1.5 m) to the walk.
  c.box(-(segSpan+outer)*.5,(H-1.5)/2,0,segSpan-outer,H+1.5,5.0,11)
  c.box((segSpan+outer)*.5,(H-1.5)/2,0,segSpan-outer,H+1.5,5.0,11)
  c.box(0,(H-1.5)/2,0,halfPier*2,H+1.5,5.0,11)
  c.box(0,(H+9)/2,0,2.0,H-9,7.6,12)
  // Pale dressed masonry flanking pilasters, central portal pier and low hood molding kissing the keystones.
  c.box(0,3.8,2.85,2.95,10.6,1.0,12)
  for(let side of [-1,1])c.box(side*(outer+.9),3.8,2.85,1.8,10.6,1.0,12)
  c.box(0,9.05,2.95,outer*2+3.6,.55,1.15,12)
  // Smooth elliptical spandrels, dark barrel vaults, jambs, thick pale voussoir rings and crown keystones.
  const S=20
  for(let sc of [-(halfPier+arx),halfPier+arx]){
   for(let side of [-1,1]){
    const xJamb=sc+side*arx
    c.box(xJamb,.45,0,.35,3.9,5.2,29)
    // Pale dressed stone jamb column up to springline.
    c.box(xJamb+side*.48,.55,2.95,1.0,4.1,1.15,12)
   }
   for(let k=0;k<S;k++){
    const t0=PI*k/S,t1=PI*(k+1)/S
    const x0=sc+arx*cos(t0),y0=spring+ary*sin(t0)
    const x1=sc+arx*cos(t1),y1=spring+ary*sin(t1)
    // Outer wall spandrel face.
    let n=m.n
    m.add(...c.pt(x0,y0,2.5),c.sx,0,c.cz,11)
    m.add(...c.pt(x1,y1,2.5),c.sx,0,c.cz,11)
    m.add(...c.pt(x1,H,2.5),c.sx,0,c.cz,11)
    m.add(...c.pt(x0,H,2.5),c.sx,0,c.cz,11)
    m.quad(n,n+1,n+2,n+3)
    // Inner wall spandrel face.
    n=m.n
    m.add(...c.pt(x1,y1,-2.5),-c.sx,0,-c.cz,11)
    m.add(...c.pt(x0,y0,-2.5),-c.sx,0,-c.cz,11)
    m.add(...c.pt(x0,H,-2.5),-c.sx,0,-c.cz,11)
    m.add(...c.pt(x1,H,-2.5),-c.sx,0,-c.cz,11)
    m.quad(n,n+1,n+2,n+3)
    // Dark recessed barrel vault intrados spanning the 5 m wall thickness.
    const tm=(t0+t1)*.5,nx0=-cos(tm)/arx,ny0=-sin(tm)/ary,nl=hypot(nx0,ny0)
    const nx=(nx0/nl)*c.tx,ny=ny0/nl,nz=(nx0/nl)*c.tz
    n=m.n
    m.add(...c.pt(x0,y0,2.5),nx,ny,nz,29)
    m.add(...c.pt(x1,y1,2.5),nx,ny,nz,29)
    m.add(...c.pt(x1,y1,-2.5),nx,ny,nz,29)
    m.add(...c.pt(x0,y0,-2.5),nx,ny,nz,29)
    m.quad(n,n+1,n+2,n+3)
    // Thick projecting pale dressed voussoir ring on the outer wall face.
    const orx=arx+1.35,ory=ary+1.35
    const ox0=sc+orx*cos(t0),oy0=spring+ory*sin(t0)
    const ox1=sc+orx*cos(t1),oy1=spring+ory*sin(t1)
    n=m.n
    m.add(...c.pt(x0,y0,3.65),c.sx,0,c.cz,12)
    m.add(...c.pt(x1,y1,3.65),c.sx,0,c.cz,12)
    m.add(...c.pt(ox1,oy1,3.65),c.sx,0,c.cz,12)
    m.add(...c.pt(ox0,oy0,3.65),c.sx,0,c.cz,12)
    m.quad(n,n+1,n+2,n+3)
    n=m.n
    m.add(...c.pt(ox0,oy0,2.5),-nx,-ny,-nz,12)
    m.add(...c.pt(ox1,oy1,2.5),-nx,-ny,-nz,12)
    m.add(...c.pt(ox1,oy1,3.65),-nx,-ny,-nz,12)
    m.add(...c.pt(ox0,oy0,3.65),-nx,-ny,-nz,12)
    m.quad(n,n+1,n+2,n+3)
    n=m.n
    m.add(...c.pt(x0,y0,2.5),nx,ny,nz,12)
    m.add(...c.pt(x1,y1,2.5),nx,ny,nz,12)
    m.add(...c.pt(x1,y1,3.65),nx,ny,nz,12)
    m.add(...c.pt(x0,y0,3.65),nx,ny,nz,12)
    m.quad(n,n+1,n+2,n+3)
   }
   // Prominent pale crown keystone crowning each elliptical arch.
   c.box(sc,spring+ary+.68,3.45,1.65,1.75,1.45,12)
  }
  c.box(0,H-.65,0,36,1.3,6.4,12)
  for(let i=-16;i<=16;i+=4)c.box(i,H+.6,2.3,2,1.2,1.5,12)
 }
 // A low silhouette at the end of the plain. Only the central gap in the ridges exposes it.
 m.sweep([-10000,24,mariaZ],[10000,24,mariaZ],8,52,51)
 for(let x=-8000;x<=8000;x+=120)m.sweep([x,49,mariaZ],[x,55,mariaZ],14,14,51)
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
function memorial(m,D){
 const at=(a,h,r=14)=>[r*sin(a),22+h,r*cos(a)]
 const radius=i=>i%15===0||i%15===10?.02:.14+.08*sin(PI*(i%15)/10)+.065*hash(i,7,1)
 for(let k=0;k<180;k++){
  let a=tau*k/180,b=tau*(k+1)/180
  if(k>=84&&k<96)continue
  m.tube(at(a,-.16),at(a,1.05),k%6?.034:.086,17)
  // Finials on main fence posts (ball + spire) and pickets (spear tip).
  if(k%6===0){
   m.lathe(at(a,1.05),[[0,.105],[.06,.065],[.14,.108],[.21,.055],[.29,.012]],17)
  }else{
   m.lathe(at(a,1.05),[[0,.048],[.05,.028],[.15,.006]],17)
  }
  for(let y of [.29,.9])m.tube(at(a,y),at(b,y),.036,17)
  if(k%15<10){
   let hr0=radius(k),hr1=radius(k+1)
   m.tube(at(a,.15,12.6),at(b,.15,12.6),hr0,23,8,hr1)
   for(let j=0;j<36;j++){
    let t=hash(k,j,1),ang=mix(a,b,t),u=(hash(k,j,2)-.5)*3.6
    let r=mix(hr0,hr1,t)*.85,l=.085+.12*hash(k,j,3)
    let p=at(ang,.15+r*cos(u),12.6+r*sin(u)),w=.035+.04*hash(k,j,4)
    let tilt=l*(hash(k,j,5)-.5)
    leaf(m,p,[l*sin(u)*sin(ang)+tilt*cos(ang),l*(.23+cos(u)),l*sin(u)*cos(ang)-tilt*sin(ang)],[w*cos(ang),0,-w*sin(ang)])
   }
  }
 }
 // Two cars inside the fence and one on the north shoulder.
 for(let [x,z,yw] of [[-3.65,-8.6,-1.53],[3.65,-9,1.5],[-3.95,-17.4,-1.6]]){
  let gy=max(abs(x),abs(z))<77?ground(D,x,z):22
  car(m,x,gy-.02,z,false,1,yw,0,D)
 }
 // Cast-iron and timber memorial benches seated cleanly outside the fence.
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
// Preserve the later chapters and their seeded lot sequence.
// Give each spire facet a constant slope and tangent for the tile courses.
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
function ruins(m,D){
 // Larger collapsed architectural wall bays, lintels, fallen roofs, ivy and moss.
 for(let [X,Z,N,ang] of [[29,-9,5,.45],[17,18,4,-.3],[-21,21,5,.55],[-35,-8,6,-.2],[1,36,4,.15],[-9,38,3,-.5]]){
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
    // Recessed concrete interior wall backing aligned along the ruin bay.
    m.sweep([mix(x,nx,.16)-.36*sa,y+(h-.8)*.5-.15,mix(z,nz,.16)+.36*ca],[mix(x,nx,.84)-.36*sa,y+(h-.8)*.5-.15,mix(z,nz,.84)+.36*ca],.28,max(.6,h-.5),24)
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
    let seed=X*13+i*3+j,last=i===N-1
    let offset=last?(j-1)*.31:.16+j*.53
    let at=(u,v,d)=>[x+ca*u-sa*d,y+h-v,z+sa*u+ca*d]
    let p=at(offset,.25,last?-.52:0)
    let count=7+floor(7*hash(seed,0,1))
    for(let k=0;k<count;k++){
     let drop=.2+(k+.45*hash(seed,k,6))*min(.24,(h-.48)/count)
     let q=at(offset+.10*sin(seed+k*.63),drop,.54+.08*hash(seed,k,2))
     m.tube(p,q,.019,23,5,.017)
     let side=(seed+k)%2?1:-1,l=.13+.13*hash(seed,k,3),w=.07+.05*hash(seed,k,4)
     leaf(m,q,[side*l*ca-.10*sa,-.13-.17*hash(seed,k,5),side*l*sa+.10*ca],[w*ca,w*side*.65,w*sa])
     p=q
    }
   }
  }
 }
}
// Rotate vertices and packed normals written since startV around (cx, cz).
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
function house(m,x,y,z,w,d,wallH,roofH,yaw){
 const sv=m.n,base=min(-1.5,y-2.5)
 m.sweep([x,base,z],[x,y+wallH,z],d,w,13)
 roof(m,x,y+wallH,z,w*.54,d*.54,roofH)
 // Stone chimney rising cleanly above the roof slope with a small cap.
 const chx=x+w*.22,chz=z-d*.18,chy=y+wallH+roofH+1.25
 m.sweep([chx,y+wallH,chz],[chx,chy,chz],.78,.78,12)
 m.sweep([chx,chy,chz],[chx,chy+.22,chz],1.02,1.02,12)
 rotMeshY(m,sv,x,z,yaw)
}
function windmill(m,x,y,z,yaw,totalH,sailPhase){
 const sv=m.n,base=min(-1.8,y-2.6),plinthH=2.5,galleryY=y+3.6
 const towerH=totalH-3.05,midY=y+plinthH+(towerH-plinthH)*.52,hubY=y+towerH+.45,K=8
 const octRing=(y0,y1,r0,r1,id,slope=0)=>{
  for(let j=0;j<K;j++){
   const a0=j*tau/K,a1=(j+1)*tau/K,am=(a0+a1)*.5
   const nx=sin(am),nz=cos(am),n=m.n
   m.add(x+r0*sin(a0),y0,z+r0*cos(a0),nx,slope,nz,id)
   m.add(x+r0*sin(a1),y0,z+r0*cos(a1),nx,slope,nz,id)
   m.add(x+r1*sin(a1),y1,z+r1*cos(a1),nx,slope,nz,id)
   m.add(x+r1*sin(a0),y1,z+r1*cos(a0),nx,slope,nz,id)
   m.quad(n,n+1,n+2,n+3)
  }
 }
 // Stone base plinth, gracefully curved octagonal Dutch smock tower and substantial overhanging slate dome cap.
 octRing(base,y+plinthH,3.55,3.25,12,.06)
 octRing(y+plinthH,midY,3.05,2.32,27,.10)
 octRing(midY,y+towerH,2.32,1.88,27,.08)
 octRing(y+towerH,y+towerH+.46,2.14,2.18,12,0)
 octRing(y+towerH+.46,y+towerH+1.25,2.24,2.08,20,.22)
 octRing(y+towerH+1.25,y+totalH-.82,2.08,1.38,20,.48)
 octRing(y+totalH-.82,y+totalH,1.38,.36,20,.72)
 // Projecting cap hood framing the windshaft bearing.
 m.sweep([x,hubY,z+1.95],[x,hubY,z+2.68],1.35,1.25,20)
 m.sweep([x,hubY+.65,z+2.25],[x,hubY+.65,z+2.85],1.55,.18,9)
 // Timber gallery ring with knee braces and warm wood guardrail around the lower tower.
 for(let j=0;j<K;j++){
  const a0=j*tau/K,a1=(j+1)*tau/K,ri=2.92,ro=4.35
  const n=m.n
  m.add(x+ri*sin(a0),galleryY,z+ri*cos(a0),0,1,0,9)
  m.add(x+ri*sin(a1),galleryY,z+ri*cos(a1),0,1,0,9)
  m.add(x+ro*sin(a1),galleryY,z+ro*cos(a1),0,1,0,9)
  m.add(x+ro*sin(a0),galleryY,z+ro*cos(a0),0,1,0,9)
  m.quad(n,n+1,n+2,n+3)
  m.sweep([x+ro*sin(a0),galleryY-.14,z+ro*cos(a0)],[x+ro*sin(a1),galleryY-.14,z+ro*cos(a1)],.2,.28,9)
  m.sweep([x+ro*sin(a0),galleryY-.1,z+ro*cos(a0)],[x+ro*sin(a0),galleryY+1.05,z+ro*cos(a0)],.14,.14,9)
  m.sweep([x+ro*sin(a0),galleryY+.95,z+ro*cos(a0)],[x+ro*sin(a1),galleryY+.95,z+ro*cos(a1)],.09,.09,9)
  m.sweep([x+ro*sin(a0),galleryY+.48,z+ro*cos(a0)],[x+ro*sin(a1),galleryY+.48,z+ro*cos(a1)],.07,.07,9)
  m.tube([x+3.18*sin(a0),y+1.45,z+3.18*cos(a0)],[x+(ro-.15)*sin(a0),galleryY-.12,z+(ro-.15)*cos(a0)],.11,9,5)
 }
 // Recessed doorway on the viewer-facing plinth side (+Z) plus two small tower windows.
 m.sweep([x,y+1.25,z+3.36],[x,y+1.25,z+3.58],1.35,2.5,29)
 for(let s of [-.75,.75])m.sweep([x+s,y+1.25,z+3.48],[x+s,y+1.25,z+3.66],.18,2.65,9)
 m.sweep([x,y+2.58,z+3.52],[x,y+2.58,z+3.72],1.78,.24,12)
 for(let [wy,wr] of [[y+7.6,2.38],[y+10.8,2.04]]){
  m.sweep([x,wy,z+wr],[x,wy,z+wr+.22],.72,1.12,29)
  m.sweep([x,wy-.62,z+wr+.14],[x,wy-.62,z+wr+.28],.96,.16,12)
  m.sweep([x,wy+.62,z+wr+.14],[x,wy+.62,z+wr+.28],.96,.16,12)
 }
 // Rear Dutch tailpole and side braces angling down behind the cap.
 m.tube([x,y+towerH+.9,z-1.75],[x,y+3.8,z-6.0],.13,9,5)
 for(let side of [-1,1])m.tube([x+side*1.25,y+towerH+.7,z-1.55],[x,y+5.2,z-4.9],.08,9,4)
 // Projecting windshaft hub and four authentic 3D lattice sails (aligned cross-bars + leading windboard + linen panel).
 const hubZ=z+3.05,sailLen=totalH*.49
 m.pin([x,hubY-.08,z+1.45],[x,hubY+.10,hubZ+.35],.48,20,10)
 for(let k=0;k<4;k++){
  const ang=sailPhase+k*PI*.5,dx=cos(ang),dy=sin(ang),px=-dy,py=dx
  // Heavy wooden sail stock spar along the sail spine.
  m.tube([x,hubY+.10,hubZ],[x+dx*sailLen,hubY+.10+dy*sailLen,hubZ+.14],.16,9,6,.085)
  const r0=1.6,r1=sailLen-.12,sw=1.55,lw=-.26
  const pt=(r,w,dz=0)=>[x+dx*r+px*w,hubY+.10+dy*r+py*w,hubZ+.06+.08*(r/sailLen)+dz]
  // Narrow leading-edge windboard on the opposite side of the stock.
  const lb0=pt(r0,0,.04),lb1=pt(r1,0,.04),lb2=pt(r1,lw,.12),lb3=pt(r0,lw,.12)
  let n=m.n
  m.add(...lb0,0,.15,1,9);m.add(...lb1,0,.15,1,9);m.add(...lb2,0,.15,1,9);m.add(...lb3,0,.15,1,9)
  m.quad(n,n+1,n+2,n+3)
  // Cream sailcloth panel recessed behind the trailing 3D lattice frame.
  const pA=pt(r0,.04,-.06),pB=pt(r1,.04,-.06),pC=pt(r1,sw*.84,-.20),pD=pt(r0,sw*.84,-.20)
  n=m.n
  m.add(...pA,0,.15,1,28);m.add(...pB,0,.15,1,28);m.add(...pC,0,.15,1,28);m.add(...pD,0,.15,1,28)
  m.quad(n,n+1,n+2,n+3)
  // Outer lattice rails and longitudinal stringers aligned cleanly to the sail.
  for(const frac of [.48,.96]){
   const dz=-.18*frac
   m.tube(pt(r0,sw*frac,dz),pt(r1,sw*frac,dz),.045,9,4)
  }
  // Nine crisp perpendicular lattice cross-bars projecting proudly in front of the sailcloth.
  for(let r=0;r<=8;r++){
   const rr=mix(r0,r1,r/8)
   m.tube(pt(rr,0,.03),pt(rr,sw,-.18),.048,9,4)
  }
 }
 rotMeshY(m,sv,x,z,yaw)
}
function hamletAndMills(m){
 // Six European gabled houses on each side of the gate road (12 total), 6.9-8.6 m tall, 9.2-12.6 m deep.
 const lots=[
  [-12.5,10.5,6.6,10.4,5.2,2.4,.04],
  [-21.0,9.5,7.2,12.0,5.8,2.6,-.05],
  [-30.5,11.0,6.8,9.8,4.9,2.3,.06],
  [-39.5,10.0,7.4,11.4,5.5,2.5,-.03],
  [-16.5,22.5,6.4,9.2,4.8,2.2,.10],
  [-29.0,23.0,7.0,10.6,5.4,2.4,-.08],
  [12.5,10.5,6.8,11.0,5.3,2.5,-.04],
  [21.5,9.8,7.4,12.6,5.9,2.7,.05],
  [31.0,11.2,6.6,9.6,4.9,2.2,-.06],
  [40.5,10.2,7.2,11.8,5.6,2.5,.04],
  [17.5,23.5,6.5,9.4,4.7,2.2,-.09],
  [29.5,23.0,7.0,10.2,5.4,2.4,.07]
 ]
 for(const [s,dr,w,d,wh,rh,dyaw] of lots){
  house(m,townX+s,-.09,townZ+districtR+dr,w,d,wh,rh,dyaw)
 }
 for(const [s,dr,h,phase] of [[-40,32,16.5,PI*.24],[40,32,17.2,PI*.16]]){
  windmill(m,townX+s,-.09,townZ+districtR+dr,.08,h,phase)
 }
}
function canal(m){
 const x=canalX,w=canalW/2
 // Water and the coping on each bank share the same edge.
 m.sweep([x,-.6,-2200],[x,-.6,mariaZ],canalW,.2,26)
 for(let side of [-1,1]){
  const edge=x+side*(w+1.75)
  m.sweep([edge,-1,-2200],[edge,-1,mariaZ],3.5,1.2,12)
  m.sweep([edge+side*1.75,-.55,-2200],[edge+side*1.75,-.55,mariaZ],.85,.92,11)
 }
 for(const station of bridges){
  const z=townZ+station
  m.sweep([x-18,3.6,z],[x+18,3.6,z],8,.8,11)
  for(const side of [-1,1]){
   m.sweep([x+18*side,3.6,z],[x+31*side,-.49,z],8,.8,12)
   m.sweep([x-18,4.46,z+side*3.8],[x+18,4.46,z+side*3.8],.5,1,12)
  }
  for(let j=-15;j<=15;j+=10){
   m.sweep([x+j,-1,z],[x+j,3.5,z],8.2,1.6,12)
   for(let side of [-1,1])m.sweep([x+j,3.9,z+side*3.8],[x+j,5.4,z+side*3.8],.9,.9,12)
  }
  for(let j=-10;j<=10;j+=10){
   for(let i=0;i<14;i++){
    const a=PI*i/14,b=PI*(i+1)/14
    const l=x+j+4.25*cos(a),r=x+j+4.25*cos(b),y=.35+2.45*sin(a),h=.35+2.45*sin(b)
    for(let sign of [-1,1]){
     const k=m.n
     for(let [u,v] of [[l,y],[r,h],[r,3.5],[l,3.5]])m.add(u,v,z+sign*4,0,0,sign,11)
     m.quad(k,k+1,k+2,k+3)
     m.sweep([l,y,z+sign*4],[r,h,z+sign*4],.54,.58,12)
    }
    m.sweep([l,y,z],[r,h,z],8,.28,29)
   }
  }
 }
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
function city(D,ch){
 const roofs=ch===3?[]:null
 const m=trost(ch,roofs)
 if(!ch){
  hamletAndMills(m)
  canal(m)
 }
 rseed(306)
 if(ch===2)memorial(m,D)
 if(ch===3){
  car(m,-8.8,22,-5.6,true,1,-1.55,-.35,D);car(m,8.2,22,-8.8,true,-1,1.55,.42,D)
  // Grounded military searchlight towers elevated above the fireline so housings silhouette against the sky.
  for(let [ex,ez,dx,lensY] of [[-16.8,-11.5,.14,26.2],[17.2,-9.8,-.18,25.9]]){
   let gy=max(abs(ex),abs(ez))<77?ground(D,ex,ez):21.4
   // Tapered steel mast column, collar rings and splayed tripod legs.
   m.pin([ex,gy-.35,ez],[ex,lensY-.82,ez],.24,17,8)
   m.pin([ex,gy-.1,ez],[ex,gy+1.25,ez],.42,20,8)
   for(let j=0;j<3;j++){
    let a=j*tau/3+.4,na=((j+1)%3)*tau/3+.4
    let bx=ex+sin(a)*1.45,bz=ez+cos(a)*1.45
    let bgy=max(abs(bx),abs(bz))<77?ground(D,bx,bz):gy
    m.tube([ex+sin(a)*.25,gy+2.15,ez+cos(a)*.25],[bx,bgy-.28,bz],.09,17,6)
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
 }
 if(ch===4)ruins(m,D)
 if(ch>2){
  rseed(200)
  for(let k=0;k<1550;k++){
   let a=rand()*tau,r=6+rand()*62,x=r*sin(a),z=r*cos(a),y=ground(D,x,z),w=.32+rand()**3*(ch===4?5:2)
   if(nearPose(x,y,z,w+1.6)||nearFly(x,y,z,w+1.6)||r<15&&w>1||x>11&&abs(z)<6&&ch===3)continue
   let rise=rand()
   if(x>5&&abs(z-3)<15&&w>1.1)continue
   if(ch===4&&(r<20||z<0&&abs(x-avenueX(z))<3.6+w*1.6||abs(.896*x-.444*z)<6&&z>0))continue
   if(ch===3&&z< -5&&abs(x)<4)w*=.22
   if(ch===3&&z>13&&z<24&&abs(x-1.5)<5.5){w=min(w,.54);rise*=.35}
   if(ch===3&&z>16&&z<22&&x>4&&x<7.5){w=min(w,.65);rise*=.4}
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
   if(ch===4&&r>64&&k>=240)h*=1.6
   if(ch===4&&z<0&&abs(x-avenueX(z))<5+h*.14)continue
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
 hillStory(m,D,ch)
 const cityMesh=upload(m)
 cityMesh.blocks=m.blocks
 cityMesh.flight=flight(roofs,ch)
 return cityMesh
}
function hillStory(m,D,ch){
 // The audit sandbox evaluates city(null, ...) without a height field.
 if(!D)return
 if(ch===0){
  // Tied firewood bundle resting near the sunlit south-east roots.
  const fx=4.2,fz=5.4,fy=ground(D,fx,fz),fa=.52,cx=cos(fa),sx=sin(fa)
  for(let [oy,oz,r] of [[.11,-.16,.095],[.11,0,.105],[.11,.16,.095],[.27,-.08,.092],[.27,.08,.092],[.41,0,.085]]){
   let px=fx-sx*oz,pz=fz+cx*oz
   m.pin([px-cx*.52,fy+oy,pz-sx*.52],[px+cx*.52,fy+oy,pz+sx*.52],r,9,7)
  }
  for(let s of [-.24,.24]){
   let rx=fx+cx*s,rz=fz+sx*s
   m.sweep([rx-sx*.22,fy+.06,rz+cx*.22],[rx+sx*.22,fy+.06,rz-cx*.22],.028,.028,5)
   m.sweep([rx-sx*.22,fy+.47,rz+cx*.22],[rx+sx*.22,fy+.47,rz-cx*.22],.028,.028,5)
  }
  // Rustic timber meadow bench overlooking the slope.
  const bx=8.6,bz=11.2,by=ground(D,bx,bz),ba=.64,tx=cos(ba),tz=sin(ba),nx=-tz,nz=tx
  for(let s of [-.78,.78]){
   let lx=bx+tx*s,lz=bz+tz*s
   for(let d of [-.18,.18])m.sweep([lx+nx*d,by-.08,lz+nz*d],[lx+nx*d,by+.45,lz+nz*d],.075,.075,9)
   m.sweep([lx-nx*.24,by+.44,lz-nz*.24],[lx+nx*.24,by+.44,lz+nz*.24],.07,.07,9)
  }
  for(let d of [-.15,.03,.21]){
   m.sweep([bx-tx*.98+nx*d,by+.49,bz-tz*.98+nz*d],[bx+tx*.98+nx*d,by+.49,bz+tz*.98+nz*d],.13,.055,9)
  }
 }else if(ch===1||ch===2){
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
}
// The instance attribute stores a roof or orbit, plus the time offset in seconds.
function flight(roofs,ch=3){
 const m=new Mesh(0),data=[]
 if(roofs){
  // Chord stations give span, leading edge, trailing edge and half thickness.
  const wing=[[0,6,-5.6,.7],[1.1,5.12,-5.1,.65],[2.6,3.92,-3.55,.38],
   [4.6,1.55,-4.22,.23],[6.1,.05,-3.64,.17],[9.45,-3.3,-3.3,0]]
  function facet(a,b,c,id){
   let norm=cross(sub(b,a),sub(c,a))
   if(norm[1]*(id===1?-1:1)<0)norm=norm.map(x=>-x)
   for(let v of [a,b,c])m.add(...v,...norm,id)
   m.tri(m.n-3,m.n-2,m.n-1)
  }
  for(let side of [-1,1])for(let id of [1,0]){
   let last
   for(let [z,front,back,h] of wing){
    const row=[[0,0],[.13,.5],[.41,1],[.74,.58],[1,0]].map(([u,v])=>
     [mix(front,back,u),v*h*(id?-1:1)-(id===0&&!z&&u===.74?.32:0),side*z])
    if(last)for(let k=1;k<row.length;k++){
     facet(last[k-1],last[k],row[k],id)
     if(h)facet(last[k-1],row[k],row[k-1],id)
    }
    last=row
   }
  }
  // Raised inlet lip, dark throat and the recessed exhaust between the rear shoulders.
  for(let side of [-1,1]){
   let a=[3.65,.46,0],b=[3.01,.43,1.2*side],c=[3.15,1.03,0],d=[2.8,.92,.77*side]
   let e=[-.8,.48,0],f=[1.1,.40,1.55*side]
   facet(a,b,c,14);facet(b,c,d,14);facet(c,d,e,0);facet(d,e,f,0);facet(d,f,b,0)
   facet([-2.6,.21,0],[-3.9,.27,side*.86],[-5.42,.06,0],14)
  }
  // IDs 15 and 16 keep bomb paint separate from aircraft parts 0–3 and 14.
  const plane=m.k
  for(let drop=0;drop<3;drop++){
   let first=m.n
   // The longitudinal axis follows the velocity. Close both ends of the shell.
   const body=[[-1.2,.057],[-1.12,.075],[-.58,.16],[.66,.16],[.85,.147],[1.02,.111],[1.14,.063]]
   for(let i=1;i<body.length;i++){
    let [x,r]=body[i-1],[y,s]=body[i]
    m.tube([x,0,0],[y,0,0],r,i===1?16:15,12,s)
   }
   for(let j=0;j<12;j++){
    let a=j*tau/12,b=(j+1)*tau/12
    for(let [x,r,end,id] of [[1.14,.063,1.2,15],[-1.2,.057,-1.2,16]]){
     let k=m.add(end,0,0,1,0,0,id)
     for(let t of [a,b])m.add(x,r*cos(t),r*sin(t),0,cos(t),sin(t),id)
     m.tri(k,k+1,k+2)
    }
   }
   for(let j=0;j<6;j++){
    let a=j*PI*.5+(j>=4?(j-4)*PI*.5:0),k=m.n
    for(let [x,r] of j<4?[[-1.18,.05],[-1.18,.34],[-.96,.34],[-.56,.14]]:[[-.42,.15],[-.38,.24],[.22,.24],[.5,.15]])
     m.add(x,r*cos(a),r*sin(a),0,-sin(a),cos(a),15)
    m.quad(k,k+1,k+2,k+3)
   }
   for(let k=first;k<m.n;k++)m.b[16*k+12]=drop
  }
  const solid=m.k
  for(let drop=0;drop<3;drop++){
   let first=m.n
   // Camera-facing flash, smoke and eight sparks.
   for(let k=4;k<14;k++){
    let n=m.n
    for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])m.add(a,b,0,0,1,0,k)
    m.quad(n,n+1,n+2,n+3)
   }
   // Flight vertices use the packed normal X byte for the release phase.
   for(let k=first;k<m.n;k++)m.b[16*k+12]=drop
  }
  for(let j=0;j<48;j++){
   let lane=j%6,side=j%2?1:-1
   let x=side*(195+12*floor(lane/2)+12*(floor(j/6)%4)),z=-385-155*floor(lane/2)-36*floor(j/24)
   // Select a prominent nearby roof without consuming the town RNG.
   let best=Infinity,hit
   for(let p of roofs){
    let score=hypot(x-p[0],z-p[2])-.86*p[1]
    if(score<best){best=score;hit=p}
   }
   data.push(...hit,(j*1.25+1.45)%60)
  }
  return {model:upload(m),lanes:buffer(new Float32Array(data),B.VERTEX),count:data.length/4,plane,solid}
 }else{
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
// Interpolate the two large turns over Trost in camera space.
const trostTour=VIEWS[0].map(([label,x,y,z,a,b,c])=>
  [label,x,y,z,Math.atan2(a-x,z-c),Math.atan2(b-y,hypot(a-x,c-z))])
const turn=d=>d>PI?d-tau:d< -PI?d+tau:d
function spline(t,j,ch=chapter){
  const P=ch?VIEWS[ch]:trostTour,n=P.length,u=(t/60*n)%n,k=floor(u),f=u-k
  let a=P[(k+n-1)%n][j+1],b=P[k][j+1],c=P[(k+1)%n][j+1],d=P[(k+2)%n][j+1]
  if((j===0||j===2)&&ch!==0)return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
  let s0=b-a,s1=c-b,s2=d-c
  if(!ch&&j===3){s0=turn(s0);s1=turn(s1);s2=turn(s2);c=b+s1}
  // Pause the pan at Valley Aerial. Look down over the roofs on both crossings.
  const pan=!ch&&j===3
  const m1=s0*s1>0&&!(pan&&k===4)?2*s0*s1/(s0+s1):0
  const m2=s1*s2>0&&!(pan&&k===3)?2*s1*s2/(s1+s2):0
  const f2=f*f,f3=f2*f
  const offset=!ch&&j===1&&k===5?42*sin(PI*f)**2:
    !ch&&j===4&&(k===3||k===4)?(k===3?-.54:-.72)*sin(PI*f)**2:0
  return offset+(2*f3-3*f2+1)*b+(f3-2*f2+f)*m1+(-2*f3+3*f2)*c+(f3-f2)*m2
}
// Conservative radial limits include bark ridges and crown sway.
function giantRadius(y){
 if(y>191)return 0
 if(y>94)return 43
 return max(8,24-.38*max(0,y-22))
}
const tours=VIEWS.map((_,ch)=>Array.from({length:600},(_,k)=>[spline(k/10,0,ch),spline(k/10,1,ch),spline(k/10,2,ch)]))
const eyes=VIEWS.map(list=>list.map(v=>v.slice(1)))
const allPoses=eyes.flat()
const allTours=tours.flat()
const near=(path,x,y,z,r)=>path.some(p=>abs(p[0]-x)<r&&abs(p[2]-z)<r&&abs(p[1]-y)<2*r)
const nearPose=(x,y,z,r,ch)=>near(ch===4?eyes[4]:allPoses,x,y,z,r)
const nearFly=(x,y,z,r,ch)=>near(ch===4?tours[4]:allTours,x,y,z,r)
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
  farHills=mountains();valley=foothills();works=upload(tree());giantTree=upload(redwood(D));rampart=wall();cities=chapters.map((_,k)=>city(D,k))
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
  if(nearPose(0,145,0,43,4)||nearFly(0,145,0,43,4))throw Error('Crown clearance')
  for(let ch=0;ch<VIEWS.length;ch++){
    for(let p of [...eyes[ch],...tours[ch]]){
      if(ch===4&&hypot(p[0],p[2])<giantRadius(p[1])||dist(...p)<.58||p[1]<.5||abs(p[0])>1200||p[2]>400||p[2]<-1900||p[1]>(ch?450:2000)||obstacles.some(a=>ch===a[5]&&p[1]<a[3]+.5&&p[1]>a[4]&&hypot(p[0]-a[0],p[2]-a[1])<a[2]+.48))
        throw Error('Camera clearance at '+p.join(','))
    }
  }
}
