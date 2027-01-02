window.__uttScene('ch139',(api)=>{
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
 ['Late Sun',8.8,30.8,29,2.5,27.5,-140],
 ['Trunk Valley',12,29.0,15.5,0,26,-10],
 ['Town Crest',16,56,-195,66,22,-376],
 ['Market Roofs',116,83,-312,-96,12,-482],
 ['Basin Aerial',98,425,166,34,8,-435],
 ['Grove Edge',74,62,56,8,34,-120]
]
const lightSet=[22,19,2.45,2.02,1.22,0.06,0.105,0.135,0.34,0.44,0.48,0.15,0.19,0.23,0.34,0.40,0.36,0.26,0.33,0.30,0.125,0.23,0.078,1.00,1.01,0.92,0.056,2.2,0.00088,0.16,0.48]
const style=[.55,.20,.58]
const tour=makeTour(views)
function buildCity(D){
 const m=trost(1,null)
 rseed(306)
 rseed(238)
 for(let k=0;k<260;k++){
  let a=rand()*tau,r=52+rand()*77,x=r*sin(a),z=r*cos(a)
  let y=max(abs(x),abs(z))<77?ground(D,x,z):0,h=3.0+rand()*4.2
  if((z<0&&abs(x)<36)||nearPose(x,y+h*.5,z,h*.5+1)||nearFly(x,y+h*.5,z,h*.5+1))continue
  let leanX=(hash(k,1,7)-.5)*h*.09,leanZ=(hash(k,2,7)-.5)*h*.09
  m.tube([x,y-.6,z],[x+leanX*.78,y+h*.78,z+leanZ*.78],h*.024,9,5,h*.009)
  for(let j=0;j<6;j++){
   let ft=.16+j*.125,Y=y+h*ft,ox=x+leanX*ft,oz=z+leanZ*ft
   let w=h*(.24-.025*j)*(.90+.20*hash(k,j,51))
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
 headstone(m,D)
 const cityMesh=upload(m)
 cityMesh.blocks=m.blocks
 cityMesh.flight=daylightBirds(1)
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
 if(id==14u){c*=1.48;}
 if(id==13u||id==50u){c*=1.18;}
 return vec4f(c,0.);
}
`
return {id:'ch139',index:1,height:23,views,tour,lightSet,style,buildGeometry,wgsl,extraPasses:[],buildCity}
})
