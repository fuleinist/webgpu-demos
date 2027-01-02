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
  // Each range has a near slope, an eroded craggy crest and a longer back slope.
  for(let j=0;j<5;j++){
    let start=m.n
    for(let row=0;row<=28;row++)for(let k=0;k<=K;k++){
      let a=tau*(k%K)/K,t=row/28,r=40+j*36+53*t,x=r*sin(a),z=-r*cos(a)
      let f=fbm(x*.035,j*11,z*.035),g=fbm(x*.103,2,z*.088),crag=1-abs(fbm(x*.072,j*5+3,z*.072)*2-1)
      let ridge=1-abs(2*t-1+.37*(f-.5))
      let y=-12+ridge*(9.5+1.35*j+f*f*(14+4*j)+6.2*crag*crag+4.2*g)+2.8*(g-.5)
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
// Shared wind-animated cloth/leather ribbon builder (id 19).
function addRibbon(m,x0,y0,z0,driftX,dropY,driftZ,phase,tw,width,tailSeed,steps=38){
  const prevSeed=m.seed;m.seed=tailSeed
  const ts=[]
  for(let i=0;i<=steps;i++)ts.push(i/steps*.91)
  for(let u of [.93,.95,.968,.983,.994,1])ts.push(u)
  const M=ts.length-1,pts=[]
  for(let i=0;i<=M;i++){
    let t=ts[i]
    pts.push([
      x0+driftX*Math.pow(t,.90)+.048*sin(t*2.5+phase)*t*t,
      y0-dropY*(.76*t+.24*t*t)+.045*sin(t*2.8+phase)*t*(1-.2*t),
      z0+driftZ*t+.032*sin(t*2.1+phase)*t
    ])
  }
  const frames=[]
  let cum=0
  for(let i=0;i<=M;i++){
    let t=ts[i],p=pts[i],a=pts[max(0,i-1)],b=pts[min(M,i+1)]
    if(i)cum+=hypot(...sub(p,pts[i-1]))
    let tan=unit(sub(b,a))
    let s0=unit(cross(tan,[0,0,1]))
    let n0=unit(cross(s0,tan))
    let ang=tw*t,cs=cos(ang),sn=sin(ang)
    let sd=[s0[0]*cs+n0[0]*sn,s0[1]*cs+n0[1]*sn,s0[2]*cs+n0[2]*sn]
    let n=[n0[0]*cs-s0[0]*sn,n0[1]*cs-s0[1]*sn,n0[2]*cs-s0[2]*sn]
    let pinch=mix(.74,1,min(1,t/.14))
    let body=mix(1,.80,t)
    let tipU=max(0,(t-.91)/.09)
    let cap=sqrt(max(0,1-tipU*tipU))
    let hw=width*pinch*body*cap
    let A=[p[0]+sd[0]*hw,p[1]+sd[1]*hw,p[2]+sd[2]*hw]
    let B=[p[0]-sd[0]*hw,p[1]-sd[1]*hw,p[2]-sd[2]*hw]
    frames.push({A,B,tan,n,sway:Math.pow(t,1.25),u:cum*.35,hw})
  }
  for(let f of [1,-1]){
    const s0=m.n
    for(let i=0;i<=M;i++){
      let fr=frames[i],nn=[fr.n[0]*f,fr.n[1]*f,fr.n[2]*f]
      let off=[nn[0]*.0028,nn[1]*.0028,nn[2]*.0028]
      let vA=[fr.A[0]+off[0],fr.A[1]+off[1],fr.A[2]+off[2]]
      let vB=[fr.B[0]+off[0],fr.B[1]+off[1],fr.B[2]+off[2]]
      m.add(...vA,...nn,19,fr.u,fr.hw*2,fr.sway,...fr.tan,1)
      m.add(...vB,...nn,19,fr.u,-fr.hw*2,fr.sway,...fr.tan,1)
      if(i){
        let pA=s0+(i-1)*2,pB=pA+1,cA=s0+i*2,cB=cA+1
        if(f>0)m.quad(pA,pB,cB,cA);else m.quad(pA,cA,cB,pB)
      }
    }
  }
  m.seed=prevSeed
}
// Subtle soil/snow grounding mound collar hugging terrain slope at blade insertion points (id 20).
function moundCollar(cm,D,x,z,rX,rZ,yaw,h){
  const K=10,cy=cos(yaw),sy=sin(yaw),s0=cm.n
  cm.seed=hash(Math.round(x*100)+9,Math.round(z*100)+37,19)
  const rings=[[.18,h*.55],[.58,h],[1.12,-.045]]
  for(let r=0;r<3;r++){
    let [rs,dy]=rings[r]
    for(let i=0;i<=K;i++){
      let a=tau*i/K,ca=cos(a),sa=sin(a)
      let wob=.86+.28*hash(Math.round(x*10)+i,Math.round(z*10)+r*7,31)
      let lx=ca*rX*rs*wob,lz=sa*rZ*rs*wob
      let wx=x+cy*lx-sy*lz,wz=z+sy*lx+cy*lz
      let gy=ground(D,wx,wz)
      let nx=r===0?-ca*.3:ca*.55,ny=r===1?1:.75,nz=r===0?-sa*.3:sa*.55
      let rnx=cy*nx-sy*nz,rnz=sy*nx+cy*nz
      cm.add(wx,gy+dy,wz,rnx,ny,rnz,20,wx*.8,wz*.8,max(0,dy),1,0,0,r===0?.62:r===1?1:.84)
    }
  }
  for(let r=0;r<2;r++){
    let a=s0+r*(K+1),b=a+(K+1)
    for(let i=0;i<K;i++)cm.quad(a+i,b+i,b+i+1,a+i+1)
  }
}
// A sword has its own local frame, metric UVs, lengthwise blade tangents, and 2-tier LOD.
function marker(m,x,y,z,h,tilt,yaw,type,lod=0,tieRibbon=false){
  let s=h/2,base=m.n,w=.072+rand()*.05,brass=rand()<.42?10:6
  let broken=type===2,spear=type===1,hi=lod===0
  m.uvS=s*2;m.seed=hash(Math.round(x*100)+17,Math.round(z*100)+53,Math.round(h*100)+type*7)
  if(spear){
    m.tube([0,-.26,0],[0,1.68,0],.036,17,hi?10:6,.027,.86)
    if(hi)m.lathe([0,1.57,0],[[0,.049],[.095,.053],[.16,.042],[.21,.05]],brass,.85)
  }
  let top=spear?2.13:broken?.62:1.38,lo=spear?1.65:-.28
  const shape=hi?[[-1,0],[-.67,.023],[-.14,.032],[0,.026],[.14,.032],[.67,.023],[1,0]]
    :[[-1,0],[-.28,.030],[.28,.030],[1,0]]
  const segs=shape.length-1
  const arc=[0];for(let k=0;k<segs;k++)arc.push(arc[k]+hypot((shape[k+1][0]-shape[k][0])*w,shape[k+1][1]-shape[k][1]))
  const tList=spear?(hi?[0,.29,1]:[0,1]):(hi?[0,.26,.88,1]:[0,1])
  const rList=spear?(hi?[.29,1,.012]:[.5,.02]):(hi?[.61,.71,.95,1]:[.65,1])
  for(let side of [-1,1]){
    let sideOff=side>0?0:.43
    for(let k=0;k<segs;k++){
      let [u,v]=shape[k],[a,b]=shape[k+1],edge=k===0||k===segs-1,fuller=hi&&(k===2||k===3)
      let norm=unit([(v-b),0,side*(a-u)*w])
      for(let j=0;j<tList.length;j++){
        let t=tList[j],r=rList[j],shoulder=!spear&&!broken&&j===tList.length-1?.62:1
        for(let q=0;q<2;q++){
          let [l,d]=shape[k+q]
          let cut=broken&&j===tList.length-1?.23*l+.077*sin(9*l):0
          let nick=hi&&edge&&!spear&&j===1&&m.seed>.38&&((q===0&&k===0)||(q===1&&k===segs-1))?-.08*(m.seed-.35):0
          let py=mix(lo,top,t)+cut
          let cu=(py-lo)*m.uvS+(side>0?0:.29)
          let cv=(arc[k+q]-arc[segs>>1])*r*m.uvS+sideOff
          let cav=(fuller&&abs(l)<.01?.56:fuller?.94:edge?1:.88)*shoulder
          m.add((l+nick)*w*r,py,side*d*r,...norm,edge?9:5,cu,cv,py,0,1,0,cav)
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
      if(hi){
        m.sweep(p,q,.085,.074,6,.82);m.sweep(q,r,.073,.061,6,.94)
        m.pin([r[0],r[1],-.049],[r[0],r[1],.049],.047,brass,10,1)
      }else{
        m.sweep(p,r,.080,.066,6,.86)
      }
    }
    if(hi){
      m.pin([0,1.38,-.061],[0,1.38,.061],.102,6,14,.76)
      m.pin([0,1.38,-.065],[0,1.38,.065],.061,brass,8,.95)
      m.tube([0,1.43,0],[0,1.89,0],.054,11,16,.046,.88)
      for(let k=0;k<3;k++){
        let v=1.46+.19*k
        m.tube([0,v,0],[0,v+.014,0],.0565-k*.002,brass,16,.056-k*.002,.92)
      }
      if(type===3){
        m.lathe([0,1.83,0],[[0,.052],[.064,.09],[.14,.085],[.22,0]],brass,.92)
      }else{
        m.pin([0,1.93,-.053],[0,1.93,.053],.107+.019*sin(x*24),6,24,.84)
        m.pin([0,1.93,-.059],[0,1.93,.059],.084+.013*sin(x*24),brass,24,.96)
        m.pin([0,1.93,-.064],[0,1.93,.064],.054,6,12,.72)
      }
      if(tieRibbon){
        let sd=1.15+m.seed*.80,ph=m.seed*6.28
        m.tube([0,1.415,0],[0,1.465,0],.062,19,10,.060,.86)
        addRibbon(m,.04,1.44,.045,.42+m.seed*.18,.48+m.seed*.14,.16,ph,.34,.028,sd,18)
        if(m.seed>.35)addRibbon(m,.03,1.43,.04,.26+m.seed*.12,.54,.12,ph+1.9,-.26,.024,sd+.13,16)
      }
    }else{
      m.tube([0,1.42,0],[0,1.89,0],.052,11,6,.046,.88)
      m.pin([0,1.93,-.052],[0,1.93,.052],.095,brass,8,.88)
    }
  }
  place(m,base,x,y,z,s,tilt,yaw)
  obstacles.push([x,z,.2+h*abs(tilt),y+(broken?.5:1.08)*h,y-.4])
}
function place(m,base,x,y,z,s,tilt,yaw){
  const cy=cos(yaw),sy=sin(yaw)
  for(let k=base*4;k<m.n*4;k+=4){
    let u=m.v[k],v=m.v[k+1],d=m.v[k+2]
    m.v[k]=x+s*(cy*u-sy*d+tilt*v)
    m.v[k+1]=y+s*v
    m.v[k+2]=z+s*(sy*u+cy*d)
    let j=k*4+12,a=m.b[j],ny=m.b[j+1],b=m.b[j+2]
    let nx=cy*a-sy*b,nz=sy*a+cy*b,ny2=ny-tilt*nx,nl=127/(hypot(nx,ny2,nz)||1)
    m.b[j]=Math.round(nx*nl);m.b[j+1]=Math.round(ny2*nl);m.b[j+2]=Math.round(nz*nl)
    if(m.u){
      let q=(k/4)*5;m.u[q+2]*=s
      let tj=q*4+16,tx=m.tb[tj],ty=m.tb[tj+1],tz=m.tb[tj+2]
      let tx2=cy*tx-sy*tz+tilt*ty,tz2=sy*tx+cy*tz,tl=127/(hypot(tx2,ty,tz2)||1)
      m.tb[tj]=Math.round(tx2*tl);m.tb[tj+1]=Math.round(ty*tl);m.tb[tj+2]=Math.round(tz2*tl)
    }
  }
}
// The Wushimowan replica: chipped slab, grooved collar block with half-circle lock plate
// and hanging D-ring, pale leather spiral wrap, hex pommel and a loose band tied at the top.
function dragonSlayer(m,y){
  const base=m.n
  m.uvS=2;m.seed=.17
  // Height, half width, left and right chips. The point continues into the soil.
  const rows=[[-.31,.012],[.13,.287],[.38,.295],[.41,.296,0,.028],[.426,.297,0,.019],
    [.45,.298],[.82,.31],[.84,.31,.038],[.879,.311],[1.18,.32],[1.20,.321,.030],
    [1.22,.322],[1.31,.324],[1.335,.325,0,.015],[1.35,.325],[1.50,.33],[1.52,.331,0,.040],
    [1.55,.332],[1.68,.337],[1.704,.338,.019],[1.718,.338],[2.00,.348],[2.03,.349,0,.07],
    [2.06,.35],[2.10,.35,.02,.042],[2.14,.35,.036,0],[2.18,.346,.048,.048]]
  function face(a,b,c,d,id,side,cavA,cavB){
    let n=cross(sub(b,a),sub(d,a)).map(t=>t*side),i=m.n
    let offU=side>0?0:.37,offV=side>0?0:.19
    let pts=[a,b,c,d],cavs=[cavA,cavA,cavB,cavB]
    for(let q=0;q<4;q++){
      let p=pts[q]
      m.add(...p,...n,id,p[1]*2+offU,p[0]*2+offV,p[1],0,1,0,cavs[q])
    }
    m.quad(i,i+1,i+2,i+3)
  }
  for(let side of [-1,1]){
    let prev,prevNotch=0,prevH=-1
    for(let [h,w,l=0,r=0] of rows){
      let z=side*min(1,w/.26),notch=(l>0||r>0)&&h<2.01
      let row=[[-w+l,h,0],[-.88*w,h,.066*z],[0,h,.084*z],[.88*w,h,.066*z],[w-r,h,0]]
      if(prev){
        for(let k=0;k<4;k++){
          let bev=k===0||k===3,shA=prevH>2.05?.62:1,shB=h>2.05?.62:1
          let cA=(bev?(prevNotch?.55:1):.86)*shA,cB=(bev?(notch?.55:1):.86)*shB
          face(prev[k],prev[k+1],row[k+1],row[k],bev?16:15,side,cA,cB)
        }
      }
      prev=row;prevNotch=notch;prevH=h
    }
  }
  // Rectangular collar block with parallel vertical grooves on each side of centre.
  m.sweep([-.255,2.090,0],[.255,2.090,0],.196,.250,15,.64)
  for(let sz of [-1,1]){
    for(let sx of [-1,1]){
      // Five raised vertical ribs forming four deep parallel vertical grooves per side.
      for(let rx of [.178,.196,.214,.232,.249]){
        m.sweep([sx*rx,1.972,sz*.101],[sx*rx,2.208,sz*.101],.011,.009,15,.86)
      }
      for(let gx of [.187,.205,.223,.2405]){
        let s=m.n,z=sz*.0986,x0=sx*gx-.0048,x1=sx*gx+.0048
        let pts=[[x0,1.972,z],[x1,1.972,z],[x1,2.208,z],[x0,2.208,z]]
        for(let p of pts)m.add(...p,0,0,sz,15,p[1]*2,p[0]*2,p[1],0,1,0,.22)
        if(sz>0)m.quad(s,s+1,s+2,s+3);else m.quad(s,s+3,s+2,s+1)
      }
    }
  }
  // Helper for extruded half-circle plates (flat top edge at yTop, curved bottom edge).
  function halfArc(yTop,rIn,rOut,z0,z1,sz,id,cavF,cavE){
    const K=28,s0=m.n
    for(let i=0;i<=K;i++){
      let a=PI*i/K,ca=cos(a),sa=sin(a)
      let xO=rOut*ca,yO=yTop-rOut*sa,xI=rIn*ca,yI=yTop-rIn*sa
      m.add(xO,yO,sz*z1,0,0,sz,id,yO*2,xO*2,yO,0,1,0,cavF)
      m.add(xI,yI,sz*z1,0,0,sz,id,yI*2,xI*2,yI,0,1,0,cavF)
      if(i){
        let p=s0+(i-1)*2,c=s0+i*2
        if(sz>0)m.quad(p,p+1,c+1,c);else m.quad(p,c,c+1,p+1)
      }
    }
    // Outer curved wall
    const sO=m.n
    for(let i=0;i<=K;i++){
      let a=PI*i/K,ca=cos(a),sa=sin(a),x=rOut*ca,y=yTop-rOut*sa
      m.add(x,y,sz*z0,ca,-sa,0,id,y*2,a*.5,y,0,0,sz,cavE)
      m.add(x,y,sz*z1,ca,-sa,0,id,y*2,a*.5+.1,y,0,0,sz,cavE)
      if(i){let p=sO+(i-1)*2,c=sO+i*2;if(sz>0)m.quad(p,p+1,c+1,c);else m.quad(p,c,c+1,p+1)}
    }
    // Inner curved wall when building an annular rim
    if(rIn>0){
      const sI=m.n
      for(let i=0;i<=K;i++){
        let a=PI*i/K,ca=cos(a),sa=sin(a),x=rIn*ca,y=yTop-rIn*sa
        m.add(x,y,sz*z0,-ca,sa,0,id,y*2,a*.5,y,0,0,sz,cavE)
        m.add(x,y,sz*z1,-ca,sa,0,id,y*2,a*.5+.1,y,0,0,sz,cavE)
        if(i){let p=sI+(i-1)*2,c=sI+i*2;if(sz>0)m.quad(p,c,c+1,p+1);else m.quad(p,p+1,c+1,c)}
      }
    }
    // Straight top edge cap(s)
    const spans=rIn>0?[[-rOut,-rIn],[rIn,rOut]]:[[-rOut,rOut]]
    for(let [xa,xb] of spans){
      let sT=m.n
      m.add(xa,yTop,sz*z0,0,1,0,id,xa*2,z0*2,yTop,1,0,0,cavE)
      m.add(xb,yTop,sz*z0,0,1,0,id,xb*2,z0*2,yTop,1,0,0,cavE)
      m.add(xb,yTop,sz*z1,0,1,0,id,xb*2,z1*2,yTop,1,0,0,cavE)
      m.add(xa,yTop,sz*z1,0,1,0,id,xa*2,z1*2,yTop,1,0,0,cavE)
      if(sz>0)m.quad(sT,sT+1,sT+2,sT+3);else m.quad(sT,sT+3,sT+2,sT+1)
    }
  }
  // Smooth closed tube loop for the hanging D-shaped ring lock.
  function ringLoop(pts,r,id,cav){
    const L=pts.length,K=8,s0=m.n
    let uCum=0
    for(let i=0;i<=L;i++){
      let p=pts[i%L],prev=pts[(i+L-1)%L],next=pts[(i+1)%L]
      if(i)uCum+=hypot(...sub(p,prev))
      let tan=unit(sub(next,prev))
      let side=unit(cross(tan,[0,0,1]))
      let bin=unit(cross(tan,side))
      for(let j=0;j<=K;j++){
        let a=tau*j/K,ca=cos(a),sa=sin(a)
        let n=[side[0]*ca+bin[0]*sa,side[1]*ca+bin[1]*sa,side[2]*ca+bin[2]*sa]
        let q=[p[0]+n[0]*r,p[1]+n[1]*r,p[2]+n[2]*r]
        m.add(...q,...n,id,uCum*3,j/K,q[1],...tan,cav)
      }
      if(i){
        let rA=s0+(i-1)*(K+1),rB=s0+i*(K+1)
        for(let j=0;j<K;j++)m.quad(rA+j,rA+j+1,rB+j+1,rB+j)
      }
    }
  }
  // Half-circle lock plate (outer rim, recessed arc groove, inner plate), vertical slot and D-ring.
  const yPlate=2.222
  for(let sz of [-1,1]){
    halfArc(yPlate,.145,.168,.095,.118,sz,15,.82,.72)
    halfArc(yPlate,.132,.145,.095,.104,sz,15,.26,.28)
    halfArc(yPlate,0,.132,.095,.114,sz,15,.74,.66)
    // Recessed dark vertical slot at the centre of the half-circle plate with raised rim.
    let sSlot=m.n,zs=sz*.1148
    for(let p of [[-.010,2.132,zs],[.010,2.132,zs],[.010,2.198,zs],[-.010,2.198,zs]])
      m.add(...p,0,0,sz,15,p[1]*2,p[0]*2,p[1],0,1,0,.12)
    if(sz>0)m.quad(sSlot,sSlot+1,sSlot+2,sSlot+3);else m.quad(sSlot,sSlot+3,sSlot+2,sSlot+1)
    for(let sx of [-1,1])m.sweep([sx*.014,2.130,sz*.117],[sx*.014,2.200,sz*.117],.010,.008,15,.80)
    m.sweep([-.018,2.200,sz*.117],[.018,2.200,sz*.117],.010,.008,15,.80)
    m.sweep([-.018,2.130,sz*.117],[.018,2.130,sz*.117],.010,.008,15,.80)
    // Small staple lug inside the vertical slot holding the D-ring.
    m.pin([0,2.166,sz*.110],[0,2.166,sz*.129],.009,15,10,.78)
    // D-shaped ring: straight bar across the top through the slot, smooth rounded bow hanging below.
    const dPts=[[-.027,2.160,sz*.125],[0,2.160,sz*.125],[.027,2.160,sz*.125]]
    const arcN=16
    for(let k=1;k<arcN;k++){
      let a=PI*k/arcN,ca=cos(a),sa=sin(a)
      let rx=.029*ca,ry=2.156-.056*Math.pow(sa,.82)
      let rz=sz*(.125+.009*sa)
      dPts.push([rx,ry,rz])
    }
    ringLoop(dPts,.0084,15,.94)
  }
  // Two rivets flanking the central lock assembly.
  for(let sx of [-1,1])m.pin([sx*.095,2.186,-.123],[sx*.095,2.186,.123],.017,6,14,.94)
  // Grip core under a diagonal spiral wrap of pale leather strip.
  m.lathe([0,2.23,0],[[0,.060],[.16,.057],[.32,.053],[.514,.049]],18,.62)
  {
    const H=.498,y0=2.244,turns=5.2,N=46,rCrest=.0725,rEdge=.059
    let prev=null
    for(let i=0;i<=N;i++){
      let t=i/N,ang=t*turns*tau,y=y0+t*H,nx=cos(ang),nz=sin(ang)
      let row=[[-0.0323,rEdge,.74],[0,rCrest,1],[0.0323,rEdge,.74]].map(([dy,r,cv])=>({
        p:[nx*r,y+dy,nz*r],n:unit([nx,dy*.9,nz]),u:t*4.4,v:dy*9+.5,cv
      }))
      if(prev)for(let k=0;k<2;k++){
        let a=prev[k],b=prev[k+1],c=row[k+1],d=row[k],s=m.n
        for(let q of [a,b,c,d])m.add(...q.p,...q.n,18,q.u,q.v,q.p[1],0,1,0,q.cv)
        m.quad(s,s+1,s+2,s+3)
      }
      prev=row
    }
  }
  // Hex block pommel with a chamfered cap.
  m.tube([0,2.72,0],[0,2.744,0],.074,15,12,.078,.7)
  m.tube([0,2.74,0],[0,2.862,0],.093,15,6,.086,.74)
  m.pin([0,2.862,0],[0,2.888,0],.070,15,6,.62)
  // Leather band tied at the top of the handle just under the pommel; two smooth tails stream in the wind (id 19).
  m.tube([0,2.682,0],[0,2.728,0],.081,18,16,.080,.86)
  m.pin([.042,2.706,.054],[.068,2.704,.082],.024,18,10,.92)
  addRibbon(m,.058,2.705,.076,.46,.58,.14,.4,.38,.034,.17,38)
  addRibbon(m,.050,2.695,.082,.26,.64,.13,2.0,-.28,.029,.63,38)
  place(m,base,-4.4,y,0,1,0,-.36)
  obstacles.push([-4.4,0,.37,y+2.89,y-.31])
}
function swordField(D){
  let near=new Mesh(5,8192,true),far=new Mesh(5,4096,true),collars=new Mesh(20,2048,true)
  dragonSlayer(near,ground(D,-4.4,0))
  moundCollar(collars,D,-4.4,0,.44,.22,-.36,.085)
  rseed(934)
  const plant=(X,Z,h,t,a,kind,lod=0,rib=false)=>{
    marker(lod?far:near,X,ground(D,X,Z),Z,h,t,a,kind,lod,rib)
    if(!lod)moundCollar(collars,D,X,Z,.22+h*.03,.16+h*.02,a,.055)
  }
  const hero=[[-.38,26.8,2.19,.07,-.22,0],[-2.84,26.4,2.29,-.19,.34,0],[1.94,25.1,2.31,.23,1.08,0],
    [-3.62,23.9,2.68,.12,.35,3],[-3.96,20.4,2.52,-.08,1.23,0],[4.69,22.1,2.38,.08,-.8,3],
    [5.33,18.2,3.07,.05,.4,0],[-2.85,18.5,2.64,.077,-.33,3],[-7.28,17.1,2.98,.02,.25,0],
    [-.8,12,2.45,.052,.42,0],[2.66,13.43,2.68,-.04,.56,1],[-4.8,10,1.96,-.06,.15,3]]
  const ribbonIdx=new Set([0,1,3,4,5,6,7,8])
  for(let idx=0;idx<hero.length;idx++)plant(...hero[idx],0,ribbonIdx.has(idx))
  for(let j=0;j<480;j++){
    let X=rand()*49-24.5,Z=rand()*44-14,Y=ground(D,X,Z),h=1.24+rand()*1.16
    if(hypot(X,Z-6)>25||Z>10&&abs(X)<.58*(32-Z)+.6)continue
    if(nearFly(X,Y+h*.5,Z,1.32)||nearPose(X,Y+h*.5,Z,1.55))continue
    if(abs(X+4.4*(32-Z)/32)<1.64)continue
    if(obstacles.some(o=>hypot(X-o[0],Z-o[1])<2.15))continue
    let lod=hypot(X,Z-6)>18?1:0
    plant(X,Z,h,(rand()-.5)*.39,rand()*PI,j%9===0?2:j%5===0?1:j%3?3:0,lod,false)
  }
  const out=upload(near)
  out.far=upload(far)
  out.collars=upload(collars)
  return out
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
// Bake short-range contact occlusion where weapons and rocks enter ground or snow.
// R holds tight base contact darkening for both seasons; G holds wider snow drift contact.
function snowContacts(){
  const side=2048,scale=side/112,data=new Uint8Array(side*side*2)
  function stamp(ch,x,z,r,strength=1){
    x=(x+56)*scale-.5;z=(z+56)*scale-.5;r*=scale
    for(let v=max(0,floor(z-r));v<=min(side-1,z+r);v++)for(let u=max(0,floor(x-r));u<=min(side-1,x+r);u++){
      let d=((u-x)**2+(v-z)**2)/(r*r)
      if(d<1){let o=(v*side+u)*2+ch;data[o]=max(data[o],255*strength*(1-sqrt(d))**2)}
    }
  }
  for(let [x,z] of obstacles){stamp(0,x,z,.30,.92);stamp(1,x,z,.54,1)}
  for(let i=-3;i<=3;i++){stamp(0,-4.4+i*.09,-i*.034,.38,.95);stamp(1,-4.4+i*.09,-i*.034,.51,1)}
  for(let cell of cells){
    const rock=cell.items[2]
    for(let i=0;i<rock.length;i+=4){
      const x=rock[i],z=rock[i+2],r=rock[i+3]
      stamp(0,x,z,r*1.45,.65)
      // Match the snow height in world() so buried rocks leave no marks.
      const depth=.163+.048*sin(z*2.7+.54*x+1.5*sin(.81*x+.53*z))+.074*sin(1.08*z-.49*x)
      if(r*.53>depth)stamp(1,x,z,r*2.1,min(.72,7*(r*.53-depth)))
    }
  }
  return volume(data,side,side,1,'rg8unorm')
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
    if(j<2){let m=new Mesh(7);m.icosphere(j||LV===2?1:2);rocks.push(upload(m))}
    rseed([402,913,914][j])
    for(let k=0;k<[148000,2600,1750][j];k++){
      let x=rand()*108-54,z=rand()*108-54,size=.52+rand()*.81
      if(k%THIN)continue
      if(j<2){
        let bias=k%5
        if(bias<2){x*=.48;z=z*.46+9}
        else if(bias<4){x*=.74;z=z*.72+5}
      }else if(floor(k/4)%4<3){x*=.48;z=z*.46+10}
      let y=ground(D,x,z)
      if(j===2)size=.04+rand()**4*.37
      else size*=.52+.63*noise(x*.52,9,z*.52)
      let r=j===2?size+.48:.43
      if(nearPose(x,y,z,r)||nearFly(x,y,z,r))continue
      let sink=j===2?.055+size*.16:.018
      cells[floor((x+56)/7)+16*floor((z+56)/7)].items[j].push(x,y-sink,z,size)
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
