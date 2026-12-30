const POSES=[[0,1.65,110,-18,1.65,-25],[-22,2.1,-72,-44,10,-31],[63,1.65,5,77,2,29],[20,1.65,36,19,0,31],[32,1.65,61,79,5,-52],[-99,49,52,-23,16,-34]]
const FLY=[POSES[0],[43,3,78,79,2,30],[60,5,20,81,2,30],[47,12,-32,-28,5,-32],[-14,6,-70,-42,9,-33],[-73,18,-83,-46,8,-32],[-110,32,-26,-40,5,-21],POSES[5],[-57,20,55,-36,6,-30],[-29,5,89,0,3,-50]]
function spline(t,j){
 let u=t/6%10,k=floor(u),f=u-k,a=FLY[(k+9)%10][j],b=FLY[k][j],c=FLY[(k+1)%10][j],d=FLY[(k+2)%10][j]
 return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
}
const tour=Array.from({length:240},(_,k)=>[spline(k/4,0),spline(k/4,1),spline(k/4,2)])
const near=(path,x,y,z,r)=>path.some(p=>abs(p[0]-x)<r&&abs(p[2]-z)<r&&abs(p[1]-y)<2*r)
const nearPose=(...v)=>near(POSES,...v),nearFly=(...v)=>near(tour,...v)

// Centre, then radii. The compute pass blends each buttress into the spine.
const spine=[-47,-7,-32,0,31,24,19,0, -68,-6,-25,0,21,17,18,0,
 -31,-6,-21,0,24,19,18,0, -11,-6,-17,0,16,11,10,0,
 -38,-6,-44,0,20,14,12,0, -57,-6,-14,0,17,12,13,0,
 // Uneven crest and lower spurs, all rooted below the mirror.
 -55,-5,-33,0,12,27,11,0, -40,-4,-26,0,10,23,10,0,
 -71,-5,-20,0,9,19,10,0, -26,-6,-16,0,10,22,9,0,
 -77,-4,-29,0,21,8,17,0, -52,-5,-12,0,31,8,21,0,
 -21,-4,-22,0,33,7,21,0, -38,-4,-42,0,26,8,19,0]
function mountains(){
 rseed(71)
 const m=new Mesh(2),cols=LV===2?1024:2048,rows=LV===2?24:48
 const offset=rand()*100
 for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
  let t=j/rows,a=tau*(k%cols)/cols,r=1800+2700*t,x=sin(a)*r,z=-cos(a)*r
  let dx=x-1440,dz=z+2920,d=hypot(dx,dz),phi=Math.atan2(dz,dx)
  let f=fbm(x*.003,offset,z*.003),g=fbm(x*.011,23,z*.011)
  let h=sin(PI*t)**2*(24+250*f*f+85*g*g+50*sin(6*a))+30*f-34
  let cone=1-d/1010+.23*(f-.5)+.1*(g-.5)+.036*sin(27*phi+g*6)+.025*sin(61*phi+f*6)
  let y=max(h,520*cone-134*exp(-d*d/14500)-30)
  let i=m.add(x,y,z,0,1,0)
  if(k&&j)m.quad(i,i-1,i-cols-2,i-cols-1)
 }
 // Face normals preserve fluting on the distant ridge.
 for(let i=0;i<m.n;i++){
  let p=i*4,a=p+4,b=p+(cols+1)*4,v=m.v
  if(a>=v.length||b>=m.n*4)continue
  let n=unit(cross([v[a]-v[p],v[a+1]-v[p+1],v[a+2]-v[p+2]],[v[b]-v[p],v[b+1]-v[p+1],v[b+2]-v[p+2]]))
  for(let j=0;j<3;j++)m.b[p*4+12+j]=Math.round(n[j]*127)
 }
 return upload(m)
}
const obstacles=[]
function saltWorks(){
 rseed(605)
 const m=new Mesh(5)
 // Open doorway, lintel, butt joints and two pitched courses of roof slabs.
 function block(x,y,z,w,h,d,id=5){m.sweep([x-w*.5,y,z],[x+w*.5,y,z],d,h,id)}
 for(let j=0;j<8;j++){
  let y=.171+j*.348
  for(let z of [25,30]){
   for(let x=76;x<84;){
    let w=min(84-x,x===76&&j%2?.5:1)
    let left=z===25&&j<6&&x<81&&x+w>81?81:x
    let right=z===25&&j<6&&x<79&&x+w>79?79:x+w
    if(z===30||j>=6||right<=79||left>=81)block((left+right)/2,y,z,right-left-.008,.345,.56)
    x+=w
   }
  }
  for(let x of [76.28,83.72])for(let k=0;k<5;k++){
   if(j===4&&k===2)continue
   block(x,y,25.72+.89*k,.56,.34,.88)
  }
 }
 for(let side of [-1,1]){
  for(let k=0;k<12;k++){
   let x=75.68+.785*k
   m.sweep([x,3.65,27.5],[x,2.8,27.5+side*3.1],.78,.24,6)
  }
 }
 for(let x of [76.28,83.72])for(let k=0;k<3;k++)block(x,2.9+.25*k,27.5,.52,.245,4.8-1.6*k)
 obstacles.push([80,27.5,5.2,3.9])
 for(let j=0;j<10;j++){
  let x=72+(j%5)*5+rand()*1.3,z=36+floor(j/5)*6+rand()*2,r=1.42+rand()*.94
  obstacles.push([x,z,r,1.03*r])
  let s=m.n
  for(let v=0;v<=18;v++)for(let k=0;k<48;k++){
   let a=tau*k/48,t=v/18,dx=sin(a),dz=cos(a),f=noise(dx*3,t*4,dz*3)
   let radius=r*(1-t)**.83*(.89+.21*f+.04*sin(a*7))
   let i=m.add(x+radius*dx+.27*t,r*t*.91-.04+.06*f,z+radius*dz,dx*(1-t**8),1.12+.24*f,dz*(1-t**8),4)
   if(v){let b=s+v*48+(k+1)%48;m.quad(i,b,b-48,i-48)}
  }
 }
 return upload(m)
}
function cactus(lod){
 let m=new Mesh(3),sides=[48,16,8][lod]
 // Rounded crowns and longitudinal ribs on a tapering column.
 const rings=[[0,.23],[.13,.29],[.5,.28],[.86,.23],[.966,.19],[.99,.127],[1,0]]
 for(let j=0;j<rings.length;j++)for(let k=0;k<sides;k++){
  let [t,r]=rings[j],a=k*tau/sides,b=lod?a:a+.46*sin(12*a)
  if(!lod)r*=1+.09*cos(12*a)
  let i=m.add(r*cos(a)+.18*t*t,t*5,r*sin(a),cos(b),j<4?0:(j-3)**2*.4,sin(b))
  let q=j*sides+(k+1)%sides
  if(j)m.quad(i,q,q-sides,i-sides)
 }
 // Lateral shoots emerge from a curved elbow. The instance seed selects the shoots.
 for(let side of [-1,1]){
  let base=m.n,branch=side<0?8:9
  let path=[[.07,0,.16],[.41,.14,.18],[.56,.38,.17],[.65,.83,.16],[.72,1.66,.145],[.73,1.81,.09],[.73,1.85,0]]
  for(let j=0;j<path.length;j++)for(let k=0;k<sides;k++){
   let [x,y,r]=path[j],a=k*tau/sides
   let i=m.add(x*side+r*cos(a),y,r*sin(a),cos(a),j<5?0:j-4,sin(a),branch)
   let q=base+j*sides+(k+1)%sides
   if(j)m.quad(i,q,q-sides,i-sides)
  }
 }
 return upload(m)
}
function scatter(){
 cells=Array.from({length:256},(_,k)=>({x:(k%16-7.5)*8-40,z:(floor(k/16)-7.5)*8-28,plants:[],stone:[]}))
 let data=[0,0,0,1]
 let stems=0
 for(let layer=0;layer<3;layer++){
  if(layer===1)stems=obstacles.length
  rseed([402,913,914][layer])
  for(let j=0;j<[830,1450,5400][layer];j++){
   let x=rand()*104-92,z=rand()*66-61,size=[.43,.23,.045][layer]+rand()**2*[1.18,1.26,.27][layer]
   if(j%THIN)continue
   let y=28
   while(y>0&&dist(x,y,z)>0)y-=.32
   if(y<.3||nearFly(x,y,z,2.5)||nearPose(x,y,z,2.5))continue
   if(!layer){
    // Require a solid root and free space above the shoulders of the stem.
    if(y<1.6||dist(x,y-.64,z)>-.34)continue
    let clear=true
    for(let j=0;j<6;j++){
     let a=j*tau/6,dx=cos(a)*.43*size,dz=sin(a)*.43*size
     if(dist(x+dx,y-.52,z+dz)>0||dist(x+dx,y+.82,z+dz)<.12)clear=false
    }
    if(!clear)continue
   }else if(obstacles.some((a,index)=>index<stems&&a[3]>y&&abs(x-a[0])<size+.4&&abs(z-a[1])<size+.4))continue
   let cell=cells[floor((x+104)/8)+16*floor((z+92)/8)]
   if(layer)cell.stone.push(x,y,z,size)
   else cell.plants.push(x,y-.3,z,size)
   if(!layer||size>.4)obstacles.push([x,z,layer?size*1.22:.76*size,y+(layer?size:5*size),y-.8])
  }
 }
 for(let c of cells){
  c.start=data.length/4;c.t=c.plants.length/4;c.b=c.stone.length/4
  data.push(...c.plants,...c.stone);c.plants=c.stone=null
 }
 instances=buffer(new Float32Array(data),B.VERTEX)
}
function makeWorld(D){
 clean(D)
 terrain=upload(surfaceNets(D))
 // Sample the same density field at water level for a fixed shoreline on every tier.
 let shore=new Uint8Array(NX*NZ)
 for(let z=1;z<NZ-1;z++)for(let x=1;x<NX-1;x++)
  shore[z*NX+x]=255*clamp(1-D[z*S+8*NX+x]/2.6)
 coast=volume(shore,NX,NZ,1)
 let a=new Uint8Array(N/64)
 for(let z=2,j=0;z<NZ;z+=4)for(let y=2;y<NY;y+=4)for(let x=2;x<NX;x+=4){
  let h=0
  for(let i=-6;i<=6;i+=3)for(let k=-6;k<=6;k+=3)if(D[x+i+(y+3)*NX+(z+k)*S]<0)h++
  a[j++]=255-h*7
 }
 ambient=volume(a,NX/4,NY/4,NZ/4)
 for(let j=0;j<3;j++)cacti.push(cactus(j))
 for(let j=0;j<2;j++){let m=new Mesh(7);m.icosphere(j||LV===2?1:2);rocks.push(upload(m))}
 scatter();hills=mountains();works=saltWorks()
 for(let p of [...POSES,...tour])if(dist(...p)<.6||p[1]<.6)throw Error('The camera intersects the island or water.')
}
