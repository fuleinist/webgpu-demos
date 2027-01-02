window.__uttScene('ch1',(api)=>{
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
 ['Wall Meadow',17,31,29,7,24,-180],
 ['Flower Slope',18,26.5,24,-1,26.5,-2],
 ['Outer Gate',46,22,-66,34,10,-172],
 ['Trost Overlook',-216,487,35,26,2,-379],
 ['Valley Aerial',142,504,-1195,0,105,-165],
 ['Canal Arches',-88,29,-396,-96,9,-524]
]
const lightSet=[-111,32,1.82,1.62,1.25,0.058,0.45,0.85,0.42,0.82,1.08,1.05,1.32,1.42,0.22,0.44,0.66,0.32,0.52,0.68,0.11,0.24,0.055,0.88,1.01,1.12,0.05,0.58,0.00115,0,0.205]
const style=[.55,.22,.60]
const trostTour=views.map(([label,x,y,z,a,b,c])=>[label,x,y,z,Math.atan2(a-x,z-c),Math.atan2(b-y,hypot(a-x,c-z))])
function spline(t,j){
 const P=trostTour,n=P.length,u=(t/60*n)%n,k=floor(u),f=u-k
 let a=P[(k+n-1)%n][j+1],b=P[k][j+1],c=P[(k+1)%n][j+1],d=P[(k+2)%n][j+1]
 let s0=b-a,s1=c-b,s2=d-c
 if(j===3){s0=turn(s0);s1=turn(s1);s2=turn(s2);c=b+s1}
 const pan=j===3
 const m1=s0*s1>0&&!(pan&&k===4)?2*s0*s1/(s0+s1):0
 const m2=s1*s2>0&&!(pan&&k===3)?2*s1*s2/(s1+s2):0
 const f2=f*f,f3=f2*f
 const offset=j===1&&k===5?42*sin(PI*f)**2:j===4&&(k===3||k===4)?(k===3?-.54:-.72)*sin(PI*f)**2:0
 return offset+(2*f3-3*f2+1)*b+(f3-2*f2+f)*m1+(-2*f3+3*f2)*c+(f3-f2)*m2
}
const tour={cameraSpace:true,spline,points:Array.from({length:600},(_,k)=>[spline(k/10,0),spline(k/10,1),spline(k/10,2)])}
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
function hillProps(m,D){
 if(!D)return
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
 const bx=8.6,bz=11.2,by=ground(D,bx,bz),ba=.64,tx=cos(ba),tz=sin(ba),nx=-tz,nz=tx
 for(let s of [-.78,.78]){
  let lx=bx+tx*s,lz=bz+tz*s
  for(let d of [-.18,.18])m.sweep([lx+nx*d,by-.08,lz+nz*d],[lx+nx*d,by+.45,lz+nz*d],.075,.075,9)
  m.sweep([lx-nx*.24,by+.44,lz-nz*.24],[lx+nx*.24,by+.44,lz+nz*.24],.07,.07,9)
 }
 for(let d of [-.15,.03,.21]){
  m.sweep([bx-tx*.98+nx*d,by+.49,bz-tz*.98+nz*d],[bx+tx*.98+nx*d,by+.49,bz+tz*.98+nz*d],.13,.055,9)
 }
}
function buildCity(D){
 const m=trost(0,null)
 hamletAndMills(m)
 canal(m)
 rseed(306)
 hillProps(m,D)
 const cityMesh=upload(m)
 cityMesh.blocks=m.blocks
 cityMesh.flight=daylightBirds(0)
 return cityMesh
}
function buildGeometry(D){
 const rampart=wall()
 const city=buildCity(D)
 return {city,rampart,giantTree:null,flight:city.flight}
}
const wgsl=/*wgsl*/`
fn chRuinStone(p:vec3f,n:vec3f,id:u32,d:f32,r:f32,nH:f32,uvF:vec2f,gDetail:f32,g3:vec4f,texFade:f32,tint:f32,facing:f32,aoIn:f32,directIn:f32)->ChStone{
 return ChStone(vec3f(0.),aoIn,0.,.86,.5,0.,directIn,0u);
}
fn chMeadow(p:vec3f,id:u32,r:f32,d:f32,a:vec4f,aFar:f32,gDetail:f32,value:f32,colIn:vec3f,aoIn:f32,wetIn:f32)->ChMeadow{
 var col=colIn;var ao=aoIn;var groundWet=wetIn;
 if(id==2u){
  let warp=map(p.xz*.0017);
  let warpM=map(p.xz*.0048);
  let parcel=(p.xz+vec2f(.24*p.z,-.24*p.x)+(warp.rg-.5)*42.+(warpM.rg-.5)*22.)/vec2f(170.,124.);
  let py0=floor(parcel.y-.5);let py1=py0+1.;
  let ty=smoothstep(.28,.72,fract(parcel.y-.5));
  let r0=fract(sin(py0*31.75)*733.24);let f0x=parcel.x*(1.+r0*2.)+r0;
  let c00=fract(sin(dot(vec2f(floor(f0x-.5),py0),vec2f(21.17,57.16)))*3812.);
  let c01=fract(sin(dot(vec2f(floor(f0x-.5)+1.,py0),vec2f(21.17,57.16)))*3812.);
  let crop0=mix(c00,c01,smoothstep(.28,.72,fract(f0x-.5)));
  let r1=fract(sin(py1*31.75)*733.24);let f1x=parcel.x*(1.+r1*2.)+r1;
  let c10=fract(sin(dot(vec2f(floor(f1x-.5),py1),vec2f(21.17,57.16)))*3812.);
  let c11=fract(sin(dot(vec2f(floor(f1x-.5)+1.,py1),vec2f(21.17,57.16)))*3812.);
  let crop1=mix(c10,c11,smoothstep(.28,.72,fract(f1x-.5)));
  let crop=mix(crop0,crop1,ty);
  let lane=max(abs(fract(f0x)-.5),abs(fract(parcel.y)-.5));
  let hedge=1.-.10*smoothstep(.43,.495,lane)*(.4+.6*warpM.b);
  let grain=mix(vec3f(.085,.165,.045),vec3f(.28,.29,.092),crop*crop);
  let rural=smoothstep(116.,224.,r)*(1.-smoothstep(1460.,2000.,r));
  col=mix(col,grain*(.68+.55*aFar)*hedge,rural*.48);
  let cn=canalAt(p.xz);
  if(abs(cn.y)<cn.z+5.){
   let wet=1.-smoothstep(-.55,.75,p.y);
   let grassEdge=(1.-smoothstep(cn.z,cn.z+4.5,abs(cn.y)))*(1.-wet*.6);
   col=mix(col,vec3f(.085,.13,.048)*(.75+.4*gDetail),grassEdge*.35);
   col=mix(col,vec3f(.09,.08,.062)*(.65+.35*gDetail),wet*.72);
   groundWet=max(groundWet,wet*.85);
  }
 }
 if((id==1u||id==2u)&&p.z> -230.&&p.z<0.){
  let t=max(0.,p.z+110.);
  let road=abs(p.x-34.+.004*t*t)/length(vec2f(1.,.008*t));
  col=mix(col,vec3f(.52,.45,.31)*value,(1.-smoothstep(2.3,4.1,road+a.g))*smoothstep(-230.,-200.,p.z)*(1.-smoothstep(-72.,-22.,p.z)));
 }
 return ChMeadow(col,ao,groundWet);
}
fn chWallParams(p:vec3f,n:vec3f,id:u32,uv:vec2f,uvF:vec2f,uvH:f32)->ChWallP{
 let relT=p.xz-vec2f(34.,-416.);
 let rT=length(relT);
 let cnP=canalAt(p.xz);
 let onArc=p.z>=-416.&&rT>205.&&rT<265.;
 let onLeg=p.z>-518.&&p.z<-416.&&abs(abs(p.x-34.)-240.)<18.;
 let fSign=select(-1.,1.,p.x>34.);
 let relF=p.xz-vec2f(34.+fSign*258.,-518.);
 let rF=length(relF);
 let onFillet=p.z>-535.&&p.z<=-518.&&rF>9.&&rF<28.;
 let onBridge=abs(cnP.y)<34.&&p.y<6.5&&(p.y>-.05||abs(cnP.y)>19.8)&&min(abs(cnP.x),abs(cnP.x-321.74))>16.;
 let onPlinth=id==12u&&p.z>-165.&&p.y<3.0;
 let onPortal=id==12u&&((abs(cnP.x)<4.4)||(abs(cnP.x-321.74)<13.5&&rT>237.&&rT<244.8))&&abs(cnP.y)<18.5&&p.y<9.34&&!(n.y>.75&&p.y<.2);
 var angW=uv.x*.103;var rowScale=.19;var wallUV=uv;var walkR=p.z+536.;
 if(onBridge){
  angW=uv.x*.52;rowScale=1.25;wallUV=uv*2.2;
 }else if(onPlinth){
  angW=uvH*.72;rowScale=1.55;wallUV=uvF*2.5;
 }else if(onArc){
  let arcS=atan2(relT.x,relT.y)*240.;
  let radDir=relT/max(1.,rT);
  let horiz=select(rT,arcS,n.y>.75||abs(dot(n.xz,radDir))>.55);
  angW=horiz*.103;rowScale=.19;wallUV=vec2f(horiz,p.y);walkR=rT;
 }else if(onLeg){
  let legR=abs(p.x-34.);
  let horiz=select(legR,p.z,n.y>.75||abs(n.x)>.55);
  angW=horiz*.103;rowScale=.19;wallUV=vec2f(horiz,p.y);walkR=legR;
 }else if(onFillet){
  let arcF=atan2(-relF.y,abs(relF.x))*18.;
  let radF=relF/max(1.,rF);
  let horiz=select(258.-rF,arcF,n.y>.75||abs(dot(n.xz,radF))>.55);
  angW=horiz*.103;rowScale=.19;wallUV=vec2f(horiz,p.y);walkR=258.-rF;
 }
 return ChWallP(angW,rowScale,wallUV,walkR,select(0u,1u,onBridge),select(0u,1u,onPortal));
}
fn chWallWeather(p:vec3f,n:vec3f,angW:f32,bw:vec4f,grime:vec4f,colIn:vec3f,aoIn:f32,roughIn:f32,onBridge:u32)->ChWallW{
 var col=colIn;var ao=aoIn;var wRough=roughIn;
 if(onBridge==0u){
  let wMac=triMap(p*.019,n);
  let streak=smoothstep(.44,.76,map(vec2f(angW*1.65+bw.g*.12,p.y*.018)).r);
  let topZone=smoothstep(30.,49.,p.y)*(1.-smoothstep(49.2,52.,p.y));
  let baseStain=1.-smoothstep(0.,14.,p.y);
  let wallMoss=smoothstep(.58,.86,wMac.g+.22*(grime.r-.5))*baseStain;
  col*=mix(.90,1.08,wMac.r)*(1.-streak*topZone*.28-baseStain*(.20+.16*grime.r));
  col=mix(col,col*vec3f(.72,.84,.62),wallMoss*.42);
  wRough=mix(.86,.58,baseStain*.75+streak*topZone*.35);
  ao*=.58+.42*smoothstep(0.,3.6,p.y);
 }
 return ChWallW(col,ao,wRough);
}
fn chGrade(p:vec3f,n:vec3f,v:vec3f,id:u32,r:f32,d:f32,b:vec4f,g:vec4f,tint:f32,col:vec3f,cIn:vec3f)->vec4f{
 var c=cIn;
 if((id>=11u&&id<=14u)||id==50u){c+=col*vec3f(.19,.16,.12)*smoothstep(55.,155.,U.cam.y);}
 if(id==24u){c+=col*.39;}
 if(id==14u){c*=1.35;}
 if(id==10u){c+=vec3f(.03,.085,.045)*(.2+.8*b.r)*smoothstep(.45,.85,tint);}
 if(id==11u||id==12u){
  c=c*vec3f(1.28,1.16,1.03)+col*vec3f(.18,.145,.11);
  if(id==12u){
   let cnL=canalAt(p.xz);
   let rTL=length(p.xz-vec2f(34.,-416.));
   let isPortal=((abs(cnL.x)<4.4)||(abs(cnL.x-321.74)<13.5&&rTL>237.&&rTL<244.8))&&abs(cnL.y)<18.5&&p.y<9.34&&!(n.y>.75&&p.y<.2);
   if(isPortal){c*=1.15;}
   else if(abs(cnL.y)<22.){c+=vec3f(.14,.13,.10)*(1.-smoothstep(1.0,4.2,p.y));}
  }
 }
 return vec4f(c,0.);
}
`
return {id:'ch1',index:0,height:18,views,tour,lightSet,style,buildGeometry,wgsl,extraPasses:[],wall,house,windmill,hamletAndMills,canal,buildCity}
})
