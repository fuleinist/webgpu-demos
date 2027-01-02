window.__uttScene('extra1',(api)=>{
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
 ['Memorial',10,28.5,32,-1,28,-120],
 ['Iron Fence',-19.8,27.0,13.6,1,26,0],
 ['Vintage Cars',-20.0,27.5,-22.0,-2,24.2,-12],
 ['Stone Streets',4,68,-210,66,19,-376],
 ['City Aerial',128,425,165,34,10,-436],
 ['Spire Overlook',118,79,32,66,36,-376]
]
const lightSet=[65,44,1.98,1.82,1.52,0.48,0.58,0.72,0.95,0.97,1.00,1.12,1.15,1.18,0.72,0.75,0.78,0.62,0.65,0.69,0.17,0.25,0.12,0.99,1.00,1.00,0.036,0.35,0.00058,0.04,1.28]
const style=[.38,.16,.52]
const tour=makeTour(views)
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
function buildCity(D){
 const m=trost(2,null)
 rseed(306)
 memorial(m,D)
 headstone(m,D)
 const cityMesh=upload(m)
 cityMesh.blocks=m.blocks
 cityMesh.flight=daylightBirds(2)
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
 return ChMeadow(colIn*vec3f(1.40,1.20,2.38),aoIn*(.72+.28*smoothstep(0.,.85,abs(r-12.6))),wetIn);
}
fn chWallParams(p:vec3f,n:vec3f,id:u32,uv:vec2f,uvF:vec2f,uvH:f32)->ChWallP{
 return ChWallP(uvH*.38,.65,uvF,p.z+536.,0u,0u);
}
fn chWallWeather(p:vec3f,n:vec3f,angW:f32,bw:vec4f,grime:vec4f,colIn:vec3f,aoIn:f32,roughIn:f32,onBridge:u32)->ChWallW{
 return ChWallW(colIn,aoIn,roughIn);
}
fn chGrade(p:vec3f,n:vec3f,v:vec3f,id:u32,r:f32,d:f32,b:vec4f,g:vec4f,tint:f32,col:vec3f,cIn:vec3f)->vec4f{
 return vec4f(cIn,0.);
}
`
return {id:'extra1',index:2,height:23,views,tour,lightSet,style,buildGeometry,wgsl,extraPasses:[],memorial,buildCity}
})
