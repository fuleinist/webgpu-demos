const POSES=[[0,3.05,32,0,.42,0],[-17,5,12,-3,5,1],[6.6,7.65,9.7,-2.2,6.6,.25],
  [-3.8,7.65,5.15,-4,7.68,0],[18,11,-14,0,5,4],[4,18,26,-1,4.85,6]]
const FLY=[POSES[0],[9,4,23,1,4,6],[13,7,11,4,5,4],[10,10,-3,-3,6,1],
  [2,12,-14,-4,6,3],[-11,10,-10,-3,6,1],[-9.7,8.7,4.6,-4.4,7.4,0],POSES[1],[-15,9,22,0,4,6],[-7,7,29,0,4,3]]
function spline(t,j){
  let u=t/6%10,k=floor(u),f=u-k,a=FLY[(k+9)%10][j],b=FLY[k][j],c=FLY[(k+1)%10][j],d=FLY[(k+2)%10][j]
  return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
}
const tour=Array.from({length:600},(_,k)=>[spline(k/10,0),spline(k/10,1),spline(k/10,2)])
const near=(path,x,y,z,r)=>path.some(p=>abs(p[0]-x)<r&&abs(p[2]-z)<r&&abs(p[1]-y)<2*r)
const nearPose=(...v)=>near(POSES,...v),nearFly=(...v)=>near(tour,...v)
const spine=[-1,0,13.3,12.5,-14,3,8,9,13,-2,8,12]
const obstacles=[]

// The density field is linear along Y. Interpolate its zero crossing under each root.
function ground(D,x,z){
  x=x*2+160;z=z*2+160
  let i=floor(x)+32*NX+floor(z)*S,a=x-floor(x),b=z-floor(z)
  return -mix(mix(D[i],D[i+1],a),mix(D[i+S],D[i+S+1],a),b)
}
function mountains(){
  let m=new Mesh(2),K=LV===2?384:768
  // Each range has a near slope, an eroded crest and a longer back slope.
  for(let j=0;j<5;j++){
    let start=m.n
    for(let row=0;row<=28;row++)for(let k=0;k<=K;k++){
      let a=tau*(k%K)/K,t=row/28,r=40+j*36+53*t,x=r*sin(a),z=-r*cos(a)
      let f=fbm(x*.035,j*11,z*.035),g=fbm(x*.103,2,z*.088)
      let ridge=1-abs(2*t-1+.37*(f-.5))
      let y=-12+ridge*(10+1.35*j+f*f*(15+4*j)+5*g)+3.4*(g-.5)
      let i=m.add(x,y,z,-sin(a),.6,cos(a))
      if(k&&row)m.quad(i,i-1,i-2-K,i-1-K)
    }
    for(let row=1;row<28;row++)for(let k=0;k<=K;k++){
      let i=4*(start+row*(K+1)+k),l=4*(K+1)
      let dx=m.v[i+5-(k===K?4*K:0)]-m.v[i-3+(k===0?4*K:0)]
      let slope=(m.v[i+l+1]-m.v[i-l+1])*28/106
      let a=tau*k/K,side=dx*K/(2*tau*(40+j*36+53*row/28))
      let n=unit([-slope*sin(a)-side*cos(a),1,slope*cos(a)-side*sin(a)])
      for(let h=0;h<3;h++)m.b[4*i+12+h]=127*n[h]
    }
  }
  return upload(m)
}
// A sword has its own local frame. The narrow outer facets catch the sun.
function marker(m,x,y,z,h,tilt,yaw,type){
  let s=h/2,base=m.n,w=.072+rand()*.05,brass=rand()<.42?10:6
  let broken=type===2,spear=type===1
  if(spear){
    m.tube([0,-.26,0],[0,1.68,0],.036,8,8,.027)
    m.lathe([0,1.57,0],[[0,.049],[.095,.053],[.16,.042],[.21,.05]],brass)
  }
  let top=spear?2.13:broken?.62:1.38,lo=spear?1.65:-.28
  for(let side of [-1,1]){
    let shape=[[-1,0],[-.67,.023],[-.14,.032],[0,.026],[.14,.032],[.67,.023],[1,0]]
    for(let k=0;k<6;k++){
      let [u,v]=shape[k],[a,b]=shape[k+1]
      let norm=unit([(v-b),0,side*(a-u)*w])
      for(let j=0;j<(spear?3:2);j++){
        let t=spear?[0,.29,1][j]:j,r=spear?[.29,1,.012][j]:[.61,1][j]
        for(let [l,d] of [shape[k],shape[k+1]]){
          let cut=broken&&j?.23*l+.077*sin(9*l):0
          m.add(l*w*r,mix(lo,top,t)+cut,side*d*r,...norm,k===0||k===5?9:5)
        }
        let i=m.n-1
        if(j)m.quad(i-3,i-2,i,i-1)
      }
    }
  }
  if(!broken&&!spear){
    let len=.265+.137*rand(),bend=rand()-.48
    for(let a of [-1,1]){
      let p=[0,1.385,0],q=[a*len*.63,1.385+.057*bend,0],r=[a*len,1.385+.24*bend,0]
      m.sweep(p,q,.085,.074,6);m.sweep(q,r,.073,.061,6)
      m.pin([r[0],r[1],-.049],[r[0],r[1],.049],.047,brass)
    }
    m.pin([0,1.38,-.061],[0,1.38,.061],.102,6,8)
    m.pin([0,1.38,-.065],[0,1.38,.065],.061,brass,4)
    m.tube([0,1.43,0],[0,1.89,0],.052,8,10,.044)
    for(let k=0;k<11;k++){
      let v=1.46+.039*k
      m.tube([0,v,0],[0,v+.012,0],.055-k*.0007,k%5?11:brass,10)
    }
    if(type===3){
      m.lathe([0,1.83,0],[[0,.052],[.064,.09],[.14,.085],[.22,0]],brass)
    }else{
      m.pin([0,1.93,-.053],[0,1.93,.053],.107+.019*sin(x*24),6,16)
      m.pin([0,1.93,-.059],[0,1.93,.059],.084+.013*sin(x*24),brass,16)
      m.pin([0,1.93,-.064],[0,1.93,.064],.054,6,6)
    }
  }
  place(m,base,x,y,z,s,tilt,yaw)
  obstacles.push([x,z,.2+h*abs(tilt),y+(broken?.5:1.08)*h,y-.4])
}
function place(m,base,x,y,z,s,tilt,yaw){
  for(let k=base*4;k<m.n*4;k+=4){
    let u=m.v[k],v=m.v[k+1],d=m.v[k+2]
    m.v[k]=x+s*(cos(yaw)*u-sin(yaw)*d+tilt*v)
    m.v[k+1]=y+s*v
    m.v[k+2]=z+s*(sin(yaw)*u+cos(yaw)*d)
    let j=k*4+12,a=m.b[j],b=m.b[j+2]
    m.b[j]=Math.round(cos(yaw)*a-sin(yaw)*b)
    m.b[j+2]=Math.round(sin(yaw)*a+cos(yaw)*b)
    m.b[j+1]=clamp(m.b[j+1]-tilt*m.b[j],-127,127)
  }
}
// Separate facets keep the spine, hammer marks and ground bevels distinct.
function dragonSlayer(m,y){
  const base=m.n
  // Height, half width, left and right chips. The point continues into the soil.
  const rows=[[-.31,.012],[.13,.287],[.38,.295],[.41,.296,0,.028],[.426,.297,0,.019],
    [.45,.298],[.82,.31],[.84,.31,.038],[.879,.311],[1.31,.324],[1.335,.325,0,.015],
    [1.35,.325],[1.68,.337],[1.704,.338,.019],[1.718,.338],[2.065,.35],[2.11,.35,0,.056],[2.18,.16]]
  function face(a,b,c,d,id,side){
    let n=cross(sub(b,a),sub(d,a)).map(t=>t*side),i=m.n
    for(let p of [a,b,c,d])m.add(...p,...n,id)
    m.quad(i,i+1,i+2,i+3)
  }
  for(let side of [-1,1]){
    let prev
    for(let [h,w,l=0,r=0] of rows){
      let z=side*min(1,w/.26)
      let row=[[-w+l,h,0],[-.63*w,h,.066*z],[0,h,.084*z],[.63*w,h,.066*z],[w-r,h,0]]
      if(prev)for(let k=0;k<4;k++)face(prev[k],prev[k+1],row[k+1],row[k],k===0||k===3?16:15,side)
      prev=row
    }
  }
  // A riveted half-round socket encloses the blade shoulders.
  m.sweep([-.178,2.168,0],[.178,2.168,0],.187,.064,6)
  m.pin([0,2.166,-.102],[0,2.166,.102],.157,6,20)
  m.pin([0,2.166,-.109],[0,2.166,.109],.118,15,20)
  m.pin([0,2.166,-.121],[0,2.166,.121],.037,6,8)
  m.tube([0,2.23,0],[0,2.744,0],.064,8,14,.055)
  for(let j=0;j<12;j++){
    let h=2.268+j*.038
    m.tube([0,h,0],[0,h+.034,0],.069-j*.0008,11,14,.067-j*.0008)
  }
  m.lathe([0,2.705,0],[[0,.064],[.024,.075],[.04,.071],[.113,.101],[.14,.084]],6)
  m.pin([0,2.844,0],[0,2.85,0],.084,6,10)
  place(m,base,-4.4,y,0,1,0,-.36)
  obstacles.push([-4.4,0,.37,y+2.85,y-.31])
}
function swordField(D){
  let m=new Mesh(5)
  dragonSlayer(m,ground(D,-4.4,0))
  rseed(934)
  const plant=(X,Z,h,t,a,kind)=>marker(m,X,ground(D,X,Z),Z,h,t,a,kind)
  for(let p of [[-.38,26.8,2.19,.07,-.22,0],[-2.84,26.4,2.29,-.19,.34,0],[1.94,25.1,2.31,.23,1.08,0],
    [-3.62,23.9,2.68,.12,.35,3],[-3.96,20.4,2.52,-.08,1.23,0],[4.69,22.1,2.38,.08,-.8,3],
    [5.33,18.2,3.07,.05,.4,0],[-2.85,18.5,2.64,.077,-.33,3],[-7.28,17.1,2.98,.02,.25,0],
    [-.8,12,2.45,.052,.42,0],[2.66,13.43,2.68,-.04,.56,1],[-4.8,10,1.96,-.06,.15,3]])plant(...p)
  for(let j=0;j<480;j++){
    let X=rand()*49-24.5,Z=rand()*44-14,Y=ground(D,X,Z),h=1.24+rand()*1.16
    if(hypot(X,Z-6)>25||Z>10&&abs(X)<.58*(32-Z)+.6)continue
    if(nearFly(X,Y+h*.5,Z,1.32)||nearPose(X,Y+h*.5,Z,1.55))continue
    if(abs(X+4.4*(32-Z)/32)<1.64)continue
    if(obstacles.some(o=>hypot(X-o[0],Z-o[1])<2.15))continue
    plant(X,Z,h,(rand()-.5)*.39,rand()*PI,j%9===0?2:j%5===0?1:j%3?3:0)
  }
  return upload(m)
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
    if(seedHead)m.tube([x*d,h-.056,z*d],[x*(d+.04),h+.072,z*(d+.04)],.017,4,3,.002)
    else m.tri(m.n-2,m.n-1,m.add(x*(d+.038),h,z*(d+.038),x,1,z))
  }
  return upload(m)
}
// Bake short-range occlusion at the points where weapons and rocks enter snow.
function snowContacts(){
  const side=2048,scale=side/112,data=new Uint8Array(side*side)
  function stamp(x,z,r,strength=1){
    x=(x+56)*scale-.5;z=(z+56)*scale-.5;r*=scale
    for(let v=floor(z-r);v<=z+r;v++)for(let u=floor(x-r);u<=x+r;u++){
      let d=((u-x)**2+(v-z)**2)/(r*r)
      if(d<1)data[v*side+u]=max(data[v*side+u],255*strength*(1-sqrt(d))**2)
    }
  }
  for(let [x,z] of obstacles)stamp(x,z,.54)
  for(let i=-3;i<=3;i++)stamp(-4.4+i*.09,-i*.034,.51)
  for(let cell of cells){
    const rock=cell.items[2]
    for(let i=0;i<rock.length;i+=4){
      const x=rock[i],z=rock[i+2],r=rock[i+3]
      // Match the snow height in world() so buried rocks leave no marks.
      const depth=.163+.048*sin(z*2.7+.54*x+1.5*sin(.81*x+.53*z))+.074*sin(1.08*z-.49*x)
      if(r*.53>depth)stamp(x,z,r*2.1,min(.72,7*(r*.53-depth)))
    }
  }
  return volume(data,side,side,1)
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
  hills=mountains();works=swordField(D)
  for(let j=0;j<3;j++){
    grass.push(tuft(j,false));stalks.push(tuft(j,true))
    if(j<2){let m=new Mesh(7);m.icosphere(j||LV===2?0:1);rocks.push(upload(m))}
    rseed([402,913,914][j])
    for(let k=0;k<[137000,6200,1750][j];k++){
      let x=rand()*108-54,z=rand()*108-54,size=.52+rand()*.81
      if(k%THIN)continue
      if(floor(k/4)%4<3){x*=.48;z=z*.46+10}
      let y=ground(D,x,z)
      if(j===2)size=.04+rand()**4*.37
      else size*=.52+.63*noise(x*.52,9,z*.52)
      let r=j===2?size+.48:.43
      if(nearPose(x,y,z,r)||nearFly(x,y,z,r))continue
      cells[floor((x+56)/7)+16*floor((z+56)/7)].items[j].push(x,y-.018,z,size)
    }
  }
  contacts=snowContacts()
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
