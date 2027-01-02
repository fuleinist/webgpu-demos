window.__uttScene('extra2',(api)=>{
 const {
  LV,THIN,B,PI,tau,sin,cos,abs,min,max,sqrt,exp,floor,hypot,mix,clamp,
  rseed,rand,hash,noise,fbm,sub,cross,
  Mesh,upload,buffer,fhLevel,rotMeshY,avenueX,
  townX,townZ,districtR,districtH,roseH,sinaR,roseR,mariaR,mariaZ,
  canalX,canalW,bridges,arcR,offsetZ,arcZ,halfArc,filletR,legLen,arcLen,filletLen,canalAngle,uDist,
  roof,leaf,spire,towerBody,townLot,keep,trost,headstone,daylightBirds,
  obstacles,nearPose,nearFly,turn,makeTour
 }=api
 const ground=(...a)=>api.ground(...a)
 const car=(...a)=>api.car(...a)
const views=[
 ['Night Siege',2,25.5,29,-2,30,-100],
 ['Launchers',14.5,26.4,21.5,-1.5,26.8,-6],
 ['Air Raid',-24,38,24,-14,46,-140],
 ['Burning City',12,68,-210,66,24,-376],
 ['Fire Aerial',98,425,166,34,16,-427],
 ['Smoke Towers',-40,58,14,10,29,-70]
]
const lightSet=[-24,38,0.42,0.52,0.88,0.012,0.020,0.052,0.18,0.075,0.055,0.065,0.072,0.11,0.16,0.085,0.078,0.24,0.29,0.40,0.18,0.18,0.16,1.06,0.96,0.98,0.11,0.85,0.0014,0,0.40]
const style=[.15,.05,.25]
const tour=makeTour(views)
function warFlight(roofs){
 const m=new Mesh(0),data=[]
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
}
function buildCity(D){
 const roofs=[]
 const m=trost(3,roofs)
 rseed(306)
 car(m,-8.8,22,-5.6,true,1,-1.55,-.35,D);car(m,8.2,22,-8.8,true,-1,1.55,.42,D)
 for(let [ex,ez,dx,lensY] of [[-16.8,-11.5,.14,26.2],[17.2,-9.8,-.18,25.9]]){
  let gy=max(abs(ex),abs(ez))<77?ground(D,ex,ez):21.4
  m.pin([ex,gy-.35,ez],[ex,lensY-.82,ez],.24,17,8)
  m.pin([ex,gy-.1,ez],[ex,gy+1.25,ez],.42,20,8)
  for(let j=0;j<3;j++){
   let a=j*tau/3+.4,na=((j+1)%3)*tau/3+.4
   let bx=ex+sin(a)*1.45,bz=ez+cos(a)*1.45
   let bgy=max(abs(bx),abs(bz))<77?ground(D,bx,bz):gy
   m.tube([ex+sin(a)*.25,gy+2.15,ez+cos(a)*.25],[bx,bgy-.28,bz],.09,17,6)
   m.tube([ex+sin(a)*.85,gy+.95,ez+cos(a)*.85],[ex+sin(na)*.85,gy+.95,ez+cos(na)*.85],.055,17,5)
  }
  m.sweep([ex,lensY-.78,ez-.86],[ex,lensY-.78,ez+.86],.18,.18,17)
  for(let side of [-1,1]){
   m.sweep([ex,lensY-.78,ez+side*.82],[ex,lensY+.08,ez+side*.82],.16,.18,17)
   m.pin([ex,lensY,ez+side*.68],[ex,lensY,ez+side*.90],.12,20,8)
  }
  let base=[ex-dx*.62,lensY-.62,ez],tip=[ex+dx*.50,lensY+.50,ez]
  m.pin(base,[ex+dx*.32,lensY+.32,ez],.68,20,12)
  m.pin([ex-dx*.38,lensY-.38,ez],[ex-dx*.28,lensY-.28,ez],.74,17,12)
  m.pin([ex+dx*.22,lensY+.22,ez],[ex+dx*.30,lensY+.30,ez],.74,17,12)
  m.pin([ex+dx*.28,lensY+.28,ez],[ex+dx*.36,lensY+.36,ez],.56,19,12)
  m.tube([ex+dx*.28,lensY+.28,ez],tip,.70,17,12,.73)
 }
 rseed(200)
 for(let k=0;k<1550;k++){
  let a=rand()*tau,r=6+rand()*62,x=r*sin(a),z=r*cos(a),y=ground(D,x,z),w=.32+rand()**3*2
  if(nearPose(x,y,z,w+1.6)||nearFly(x,y,z,w+1.6)||r<15&&w>1||x>11&&abs(z)<6)continue
  let rise=rand()
  if(x>5&&abs(z-3)<15&&w>1.1)continue
  if(z< -5&&abs(x)<4)w*=.22
  if(z>13&&z<24&&abs(x-1.5)<5.5){w=min(w,.54);rise*=.35}
  if(z>16&&z<22&&x>4&&x<7.5){w=min(w,.65);rise*=.4}
  m.sweep([x,y-.42*w,z],[x+cos(a*7)*w,y+rise*w,z+sin(a*7)*w],w,w*.38,24)
 }
 const cityMesh=upload(m)
 cityMesh.blocks=m.blocks
 cityMesh.flight=warFlight(roofs)
 return cityMesh
}
function buildGeometry(D){
 const city=buildCity(D)
 return {city,rampart:null,giantTree:null,flight:city.flight}
}
const wgsl=/*wgsl*/`
fn chRuinStone(p:vec3f,n:vec3f,id:u32,d:f32,r:f32,nH:f32,uvF:vec2f,gDetail:f32,g3:vec4f,texFade:f32,tint:f32,facing:f32,aoIn:f32,directIn:f32)->ChStone{
 return ChStone(vec3f(0.),aoIn,0.,.86,.5,0.,directIn,0u);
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
 if(id<=3u){
  let moon=c*vec3f(.95,1.,1.46)+vec3f(.034,.038,.066)*(.5+.65*g.b);
  c=mix(moon,c,smoothstep(46.,96.,r));
 }
 if(id==10u||id==23u){
  let rim=pow(clamp(1.-abs(dot(v,n)),0.,1.),2.4);
  let moonLit=max(0.,dot(n,U.sun.xyz));
  c=mix(c,c*vec3f(.58,.95,1.08)+vec3f(.009,.026,.024),.55);
  c+=vec3f(.024,.050,.046)*rim*moonLit*.62;
 }
 if(id==20u||id==22u||id==18u){
  c+=col*(vec3f(.24,.29,.44)*(.66+.33*n.y)+vec3f(.72,.24,.07)*max(0.,-n.x*sign(p.x)));
 }
 let fVec=vec3f(p.x*1.15,-6.,-185.)-p;
 let fDir=normalize(fVec);
 let fNorm=select(smoothstep(-.18,.72,dot(n,fDir)),smoothstep(-.12,.68,dot(n,fDir))*.55+.12,id==22u||id==20u);
 let fDist=1./(1.+.018*dot(p.xz-vec2f(0.,-24.),p.xz-vec2f(0.,-24.)));
 let fRim=pow(clamp(1.-abs(dot(v,n)),0.,1.),2.2)*smoothstep(-.3,.5,dot(n,vec3f(0.,-.2,-1.)));
 c+=col*vec3f(2.1,.42,.075)*fDist*(fNorm+.45*fRim)*(1.+.12*sin(U.cam.w*8.));
 return vec4f(c,0.);
}
`
return {id:'extra2',index:3,height:26,views,tour,lightSet,style,buildGeometry,wgsl,extraPasses:[],warFlight,buildCity}
})
