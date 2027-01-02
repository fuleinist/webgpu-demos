window.__uttScene('extra3',(api)=>{
 const {
  LV,THIN,B,PI,tau,sin,cos,abs,min,max,sqrt,exp,floor,hypot,mix,clamp,
  rseed,rand,hash,noise,fbm,sub,cross,
  Mesh,upload,buffer,fhLevel,rotMeshY,avenueX,
  townX,townZ,districtR,districtH,roseH,sinaR,roseR,mariaR,mariaZ,
  canalX,canalW,bridges,arcR,offsetZ,arcZ,halfArc,filletR,legLen,arcLen,filletLen,canalAngle,uDist,
  roof,leaf,spire,towerBody,townLot,keep,trost,headstone,daylightBirds,heights,
  obstacles,nearPose,nearFly,turn,makeTour
 }=api
 const ground=(...a)=>api.ground(...a)
 const car=(...a)=>api.car(...a)
const views=[
 ['Giant Tree',118,86,235,0,99,0],
 ['Hollow Arch',16,28,34,0,22,-2],
 ['Trunk Ascent',-54,43,35,0,112,0],
 ['Lost Streets',-70,74,-215,66,9,-376],
 ['Ruin Aerial',150,425,150,34,6,-428],
 ['Crown Flight',116,183,80,0,148,0]
]
const lightSet=[14,56,1.28,1.38,1.34,0.72,0.78,0.80,1.25,1.30,1.28,1.55,1.58,1.56,0.78,0.82,0.80,0.62,0.68,0.66,0.17,0.26,0.14,0.96,0.98,0.97,0.030,0.38,0.0011,0,1.34]
const style=[.42,.18,.50]
const tour=makeTour(views)
function giantRadius(y){
 if(y>191)return 0
 if(y>94)return 43
 return max(8,24-.38*max(0,y-22))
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
function buildCity(D){
 const m=trost(4,null)
 rseed(306)
 ruins(m,D)
 rseed(200)
 for(let k=0;k<1550;k++){
  let a=rand()*tau,r=6+rand()*62,x=r*sin(a),z=r*cos(a),y=ground(D,x,z),w=.32+rand()**3*5
  if(nearPose(x,y,z,w+1.6)||nearFly(x,y,z,w+1.6)||r<15&&w>1)continue
  let rise=rand()
  if(x>5&&abs(z-3)<15&&w>1.1)continue
  if(r<20||z<0&&abs(x-avenueX(z))<3.6+w*1.6||abs(.896*x-.444*z)<6&&z>0)continue
  m.sweep([x,y-.42*w,z],[x+cos(a*7)*w,y+rise*w,z+sin(a*7)*w],w,w*.38,24)
  if(w>1.9){
   m.sweep([x-w*.45,y-.28*w,z],[x+cos(a*7)*w,y+rise*w+.4,z+sin(a*7)*w],w*.43,w*.32,16)
   for(let j=0;j<6;j++){
    let u=x+cos(a*7)*w+.15*j
    m.tube([u,y+rise*w,z+sin(a*7)*w],[u-.22,y+rise*w+.79,z+sin(a*7)*w],.024,17,4)
   }
  }
 }
 rseed(238)
 for(let k=0;k<3600;k++){
  let a=rand()*tau,r=32+rand()*77,x=r*sin(a),z=r*cos(a)
  if(k<240){x=-20-rand()*22;z=-42+rand()*70}
  let y=max(abs(x),abs(z))<77?ground(D,x,z):0,h=(k<240?14:5)+rand()*14
  if(r>64&&k>=240)h*=1.6
  if(z<0&&abs(x-avenueX(z))<5+h*.14)continue
  if((x>0&&abs(z)<16)||nearPose(x,y+h*.5,z,h*.5+1)||nearFly(x,y+h*.5,z,h*.5+1))continue
  let leanX=(hash(k,1,7)-.5)*h*.09,leanZ=(hash(k,2,7)-.5)*h*.09
  m.tube([x,y-.6,z],[x+leanX*.78,y+h*.78,z+leanZ*.78],h*.024,9,5,h*.009)
  for(let j=0;j<7;j++){
   let ft=.16+j*.115,Y=y+h*ft,ox=x+leanX*ft,oz=z+leanZ*ft
   let w=h*(.205-.021*j)*(.90+.20*hash(k,j,51))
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
 const cityMesh=upload(m)
 cityMesh.blocks=m.blocks
 cityMesh.flight=daylightBirds(4)
 return cityMesh
}
function buildGeometry(D){
 const giantTree=upload(redwood(D))
 const city=buildCity(D)
 return {city,rampart:null,giantTree,flight:city.flight}
}
const wgsl=/*wgsl*/`
fn chRuinStone(p:vec3f,n:vec3f,id:u32,d:f32,r:f32,nH:f32,uvF:vec2f,gDetail:f32,g3:vec4f,texFade:f32,tint:f32,facing:f32,aoIn:f32,directIn:f32)->ChStone{
 let ruinFloor=id<=3u||((id==24u||id==16u)&&n.y>.65);
 if(!(ruinFloor||id==24u||id==7u)){
  return ChStone(vec3f(0.),aoIn,0.,.86,.5,0.,directIn,0u);
 }
 var ao=aoIn;var direct=directIn;var groundWet=0.;
 let across=vec3f(-n.z,0.,n.x)/max(.001,nH);
 let slab=vec2f(dot(p,across),dot(p,cross(across,n)));
 let planeUV=select(select(uvF,p.xz,ruinFloor),slab,(id==24u||id==16u)&&nH>.01);
 let rotUV=vec2f(planeUV.x*.8-planeUV.y*.6,planeUV.x*.6+planeUV.y*.8);
 let warp=map(planeUV*.0037);
 let warp2=map(rotUV*.0113+warp.rg*1.4);
 let midFade=smoothstep(75.,240.,d);
 let stoneNear=map(planeUV*.13+warp.rg*2.3+warp2.rg*.65);
 let stoneFar=map(rotUV*.031+warp.rg*1.9);
 let stone=mix(stoneNear,stoneFar,midFade*.65);
 let spallRaw=map(planeUV*.42+.35*stoneNear.rg);
 let spall=mix(spallRaw,vec4f(.46,.46,.46,.5),texFade);
 let crack=(1.-smoothstep(0.,.065,spall.a))*(1.-texFade);
 var col=mix(vec3f(.44,.43,.40),vec3f(.31,.30,.27),stone.r)*(.60+.46*spall.g+.24*gDetail)*(1.-.38*crack);
 let macroPatch=map(rotUV*.019+warp.rg*1.7);
 let moss=smoothstep(.54,.86,mix(stone.g,macroPatch.g,.45)+.26*(warp2.r-.5)+.14*spall.b+.23*(warp.r-.5));
 var cover=moss;
 if(!ruinFloor){
  let bF=map(planeUV*.13);
  let slabGrain=map(planeUV*.62+bF.rg*.35);
  let hairline=(1.-smoothstep(0.,.055,slabGrain.a))*(1.-smoothstep(22.,85.,d));
  col*=1.-.18*hairline;
  let topFace=smoothstep(.15,.72,n.y);
  cover=max(moss*topFace,smoothstep(.64,.88,bF.g+.30*(warp2.r-.5))*(1.-topFace)*.52);
  if(id==24u&&r<75.){
   let damp=1.-smoothstep(21.85,23.2,p.y);
   col*=1.-.22*damp;ao*=1.-.28*damp;
  }
 }
 col=mix(col,vec3f(.092,.162,.062)*(.74+.48*gDetail),cover);
 let bumpH=stone.r*.45+spall.g*.35+g3.r*.20-crack*.35;
 var bumpStr=mix(.11,.02,texFade);
 let rough=mix(.84,.64,cover*.5+g3.a*.3);
 if(ruinFloor){groundWet=.34;}
 if(id==7u){ao*=.52+.48*smoothstep(0.,.55,tint);}
 if(id==3u){ao*=.32+.95*tint;direct=.3+.59*facing;bumpStr=0.;}
 return ChStone(col,ao,groundWet,rough,bumpH,bumpStr,direct,1u);
}
fn chMeadow(p:vec3f,id:u32,r:f32,d:f32,a:vec4f,aFar:f32,gDetail:f32,value:f32,colIn:vec3f,aoIn:f32,wetIn:f32)->ChMeadow{
 return ChMeadow(colIn,aoIn,wetIn);
}
fn chWallParams(p:vec3f,n:vec3f,id:u32,uv:vec2f,uvF:vec2f,uvH:f32)->ChWallP{
 return ChWallP(uvH*.38,.65,uvF,p.z+536.,0u,0u);
}
fn chWallWeather(p:vec3f,n:vec3f,angW:f32,bw:vec4f,grime:vec4f,colIn:vec3f,aoIn:f32,roughIn:f32,onBridge:u32)->ChWallW{
 return ChWallW(colIn,aoIn,roughIn);
}
fn chGrade(p:vec3f,n:vec3f,v:vec3f,id:u32,r:f32,d:f32,b:vec4f,g:vec4f,tint:f32,col:vec3f,cIn:vec3f)->vec4f{
 var c=cIn;
 if(id==23u){c*=.24;}
 if(id==8u||id==9u){c*=.46;}
 if(id==10u){c*=.48;}
 if(id<=3u||id==7u||id==24u||id==16u){c*=.46;}
 let recess=dot(p.xz,vec2f(.444,.896))-14.8;
 if(id==25u){
  let edge=smoothstep(-1.3,3.1,recess);
  let hBark=map(vec2f(atan2(p.x,p.z)*4.5,(p.y-22.)*.42)).g;
  return vec4f(vec3f(.002,.001,.0007)+vec3f(.21,.14,.082)*edge*edge*(.32+hBark),1.);
 }
 if((id==1u||id==7u)&&r<22.){
  c*=.45+.55*smoothstep(13.,21.,r);
  let lip=smoothstep(1.6,5.8,recess+.52*g.b);
  c*=.012+.988*max(lip,smoothstep(18.,20.5,r));
 }
 return vec4f(c,0.);
}
`
return {id:'extra3',index:4,height:168,views,tour,lightSet,style,buildGeometry,wgsl,extraPasses:[],giantRadius,redwood,ruins,buildCity}
})
