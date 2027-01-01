const POSES=[[19,24,62,-4,20,-23],[-38,18.1,0,20,16,0],[21,13,-37,-46,26,-63],[-23,9,-71,35,23,-116],[-10,7,54,1,15,-51],[9,59,77,-6,19,-65]]
const FLY=[POSES[5],POSES[0],[-11,9,31,0,16,-51],[13,10,-15,-37,23,-63],[18,16,-51,-54,31,-66],[-18,13,-81,39,24,-120],[-21,23,-131,41,26,-98],[1,34,-62,-6,20,-1],[-19,28,-30,-12,15,4],[-29,23,14,15,16,0]]
function spline(t,j){
 let u=t/6%10,k=floor(u),f=u-k,a=FLY[(k+9)%10][j],b=FLY[k][j],c=FLY[(k+1)%10][j],d=FLY[(k+2)%10][j]
 return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
}
const tour=Array.from({length:240},(_,k)=>[spline(k/4,0),spline(k/4,1),spline(k/4,2)])
const near=(path,x,y,z,r)=>path.some(p=>abs(p[0]-x)<r&&abs(p[2]-z)<r&&abs(p[1]-y)<2*r)
const nearPose=(...v)=>near(POSES,...v),nearFly=(...v)=>near(tour,...v)
const lips=[41,22,0,0,57,46,0,0,73,78,0,0]
const deck=x=>14+3.42*(min(46,abs(x))/46)**2,cable=x=>17+57*(Math.cosh(x/57)-1)
function bridge(){
 rseed(605)
 const m=new Mesh(3,56000)
 for(let i=-150;i<150;i++){
  let x=i*.34,y=deck(x)+rand()*.039-.102
  m.sweep([x+.012,y,0],[x+.329,y+deck(x+.32)-deck(x),0],3.14+rand()*.18,.18,2)
  for(let s of [-1,1])m.lathe([x+.17,y+.092,s*1.14],[[-.025,.024],[.004,.027],[.011,.016],[.012,0]],4)
 }
 for(let s of [-1,1]){
  let z=s*1.42
  for(let i=-46;i<46;i++){
   m.tube([i,cable(i),z],[i+1,cable(i+1),z],.102,4,10)
   for(let h of [.42,1.1])m.tube([i,deck(i)+h,z],[i+1,deck(i+1)+h,z],h===1.1?.069:.033,3,8)
   m.sweep([i,deck(i)-.32,z],[i+1,deck(i+1)-.32,z],.28,.36)
   if(i%2===0){
    m.tube([i,deck(i)-.47,z],[i,cable(i)+.06,z],.045,4,10)
    for(let h of [-.18,.33,1.025,1.18]){
     m.lathe([i,deck(i)+h,z],[[-.046,.092],[-.032,.119],[.032,.119],[.046,.092]],10)
     m.tube([i,deck(i)+h,z-s*.17],[i,deck(i)+h,z+s*.15],.029,10,6)
    }
    m.sweep([i,deck(i)-.21,z-s*.079],[i,deck(i)+1.15,z-s*.079],.031,.106,4)
    for(let h of [.18,.85])m.tube([i,deck(i)+h,z-s*.12],[i,deck(i)+h,z+s*.096],.031,10,6)
    m.sweep([i,deck(i)-.4,z],[i,deck(i)+1.16,z],.148,.15)
    m.lathe([i,cable(i),z],[[-.17,.07],[-.08,.13],[.08,.13],[.13,.09]],4)
    m.sweep([i,deck(i)-.53,-1.83],[i,deck(i)-.53,1.83],.21,.22)
   }
  }
  for(let d of [-1,1]){
   let x=d*46,h=cable(x)
   m.sweep([d*42,16.93,z*.86],[d*51,16.93,z*.86],.38,.78)
   for(let u of [44,47,50])m.sweep([d*u,14.1,z*.83],[d*u,17.28,z*.83],.39,.38)
   if(s>0)for(let i=0;i<4;i++)m.sweep([d*(51+i*.42),17.21-.19*i,0],[d*(51.43+i*.42),17.21-.19*i,0],3.17,.31,2)
   m.sweep([x,12,z],[x,h+.72,z],.86,1.)
   for(let y of [17.5,18,21,h-1,h+.36])m.sweep([x,y,z],[x,y+.19,z],.94,1.08,4)
   m.tube([x,h,z],[d*61,16,z*2],.145,4)
   m.sweep([x,14,z*2.4],[x,17.05,z*2.4],.87,.91)
   m.sweep([x,16.82,z],[x,16.82,z*2.72],.66,.52)
   m.sweep([x,16.86,z*2.4],[x,25,z],.35,.42)
   if(s>0)for(let y of [h,h-1.65,23.5])m.sweep([x,y,-2.3],[x,y,2.3],.72,.67)
  }
 }
 return m
}
function mountains(){
 rseed(71)
 let m=new Mesh(8,155000)
 for(let layer=0;layer<3;layer++){
 let r=181+layer*146,count=738,rows=79,base=m.n
 for(let j=0;j<=rows;j++)for(let i=0;i<=count;i++){
  let a=i/count*tau,t=j/rows,rad=r+t*(119+layer*60),x=sin(a)*rad,z=cos(a)*rad-52
  let ridge=1-abs(2*fbm(x*.011,layer*3,z*.011)-1)
  let h=fbm(x*.007,layer*7+1,z*.007)
  let crest=abs(sin(a*(5+layer)+1.1*layer+fbm(x*.019,layer,z*.019)*3.4))
  let spine=1-abs(2*fbm(x*.0067,layer+47,z*.0067)-1)
  let y=-8+Math.pow(t,.76)*(34+layer*46+103*(h-.34)+ridge*29-crest*29+38*sin(a*(4+2*layer)+layer)+65*spine**3+26*(noise(x*.018,layer,z*.018)-.5))+13*(noise(x*.11,5,z*.11)-.5)
  m.add(x,y,z,0,1,0)
  if(i&&j){let k=m.n-1;m.quad(k-count-2,k-count-1,k,k-1)}
 }
 for(let j=0;j<=rows;j++)for(let i=0;i<=count;i++){
  let k=base+j*(count+1)+i,a=k-(i?1:0),b=k+(i<count?1:0),c=k-(j?count+1:0),d=k+(j<rows?count+1:0)
  const diff=(s,t)=>[0,1,2].map(j=>m.v[4*s+j]-m.v[4*t+j])
  let v=unit(cross(diff(b,a),diff(d,c)))
  for(let l=0;l<3;l++)m.b[k*16+12+l]=v[l]*127*(v[1]>0?1:-1)
 }
 }
 return m
}
function falls(){
 rseed(88)
 const core=new Mesh(12),m=new Mesh(5),spr=[]
 const lipDrop=(j,u,s)=>.69*sin(u*5.2+j*2.1+s*1.3)+.45*cos(u*9.7+j*4.3)-1.6*max(0,abs(u)-.55)
 const chutes=[
  // j=0 bottom drop: 3 distinct surging chutes separated by visible wet rock channels
  [[-.92,-.36,.58],[-.16,.34,.95],[.52,.92,.50]],
  // j=1 middle drop: 3 braided chutes breaking off rock shelves
  [[-.88,-.34,.60],[-.12,.30,.90],[.48,.90,.48]],
  // j=2 top drop: dominant central-left chute + narrower right chute split by rock notch
  [[-.86,-.10,.85],[.22,.82,.52]]
 ]
 for(let s of [-1,1]){
  let center=s<0?-54:-107
  let bank=s<0?6.85:5.48
  // Opaque roaring bright core split into separate plunging chutes (material 12)
  for(let j=0;j<3;j++){
   let lip=lips[j*4],top=lips[j*4+1],bottom=j?lips[j*4-3]:-2
   for(let ci=0;ci<chutes[j].length;ci++){
    let [u0,u1,thick]=chutes[j][ci]
    let rows=48,cols=16
    for(let ri=0;ri<=rows;ri++){
     let t=ri/rows,h=j+1-t
     for(let bi=0;bi<=cols;bi++){
      let v=bi/cols,u=mix(u0,u1,v),uc=v*2-1
      let phase=u*3.41+s*5,eddy=noise(u*9+ci*3.1,t*8+j*5.3,s+2.1)
      let head=.35+.45*sin(phase+h*3.)+.28*cos(phase*2+h)+lipDrop(j,u,s)
      let y=mix(top,bottom,t*t)+head*(1.-t*.65)+.38*(eddy-.5)-1.6*max(0,1-t*6)-2.1*t**8
      let spread=bank*(.92+.09*sin(phase*2.5+h*6.)+.18*cos(h*5+s*2)+.18*(3-h)/3)
      let z=center+u*spread+1.91*s*sin(h*(s<0?1.73:2.59))+.26*(eddy-.5)
      let bulge=sin(v*PI)*thick*.82
      let x=lip+.92-(j?16:8)*t-1.65*sin(t*PI)+2.1*max(0,1-t*6)
       +.58*cos(phase*2+h)+.34*sin(phase*3-h*2)+.8*(eddy-.5)+bulge-.42+sin(t*PI)*(.93*sin(phase*2+j*2+s)+.47*cos(u*18+h))
      let k=core.add(s*x,y,z,-s*sqrt(max(.04,1-uc*uc)),t*.98,uc,12)
      if(ri&&bi)core.quad(k-cols-2,k-cols-1,k,k-1)
     }
    }
   }
  }
  // Two translucent shearing outer curtains spanning all three drops (material 5)
  for(let layer=0;layer<2;layer++){
   for(let i=0;i<=222;i++){
    let j=max(0,2-floor(i/74)),t=i/74-(2-j),h=j+1-t
    let lip=lips[j*4],top=lips[j*4+1],bottom=j?lips[j*4-3]:-2
    for(let b=0;b<=84;b++){
     let u=b/42-1,phase=u*3.41+s*5,eddy=noise(b*.18,i*.087,4.71*layer)
     let head=.55+.48*sin(phase+h*3.)+.35*cos(phase*2+h)+lipDrop(j,u,s)
     let y=mix(top,bottom,t*t)+head*(1.-t*.55)+.47*(eddy-.5)-2.4*max(0,1-i/8)
     let width=bank*(.98+.19*cos(h*5+s*2)+.14*sin(h*PI+layer)+.20*(3-h)/3+.24*t*(j<2?1:.6))
     let z=center+u*width+1.91*s*sin(h*(s<0?1.73:2.59))+.35*(eddy-.5)
     let x=lip+1.75-(j?16:8)*t-1.65*sin(t*PI)+2.8*max(0,1-i/8)-(s<0?3.1:1.85)*Math.exp(-65*(h-1)**2)-2.2*Math.exp(-65*(h-2)**2)
      +.75*cos(phase*2+h)+.48*sin(phase*3-h*2)+.72*(eddy-.5)+layer*.52
     let k=m.add(s*x,y,z,-s*sqrt(max(.001,1-u*u)),layer*.08,u)
     if(i&&b)m.quad(k-86,k-85,k,k-1)
    }
   }
  }
  // Rising impact spray plumes (obj.w > 0) and ballistic droplets (obj.w < 0)
  for(let j=0;j<3;j++){
   let lip=lips[j*4],bottom=j?lips[j*4-3]:0
   let bx=j?lip-15.8:34.7
   let np=j?140:260
   for(let i=0;i<np;i++){
    let off=(rand()-.5)*(j?13:16)
    spr.push(s*(bx+rand()*4.5-2.0),bottom+.15+rand()*(j?1.0:1.6),center+off,(j?.28:.45)+rand()**1.8*(j?.85:1.95))
   }
   let nd=j?90:190
   for(let i=0;i<nd;i++){
    let off=(rand()-.5)*(j?12:15)
    spr.push(s*(bx+rand()*3.8-1.6),bottom+.2+rand()*1.3,center+off,-(.06+rand()*.11))
   }
   // Falling spray droplets sheared along the lower drop face
   for(let i=0;i<50;i++){
    let u=(rand()-.5)*2,tf=.25+rand()*.7
    let y=mix(lips[j*4+1],bottom,tf*tf)
    let x=lip+1.8-(j?16:8)*tf-1.5*sin(tf*PI)+rand()*1.6
    let z=center+u*bank*1.05
    spr.push(s*x,y,z,-(.05+rand()*.09))
   }
  }
 }
 return [core,m,spr]
}
function pineTexture(variant){
 rseed(402+variant*73)
 const W=512,H=512
 const c=document.createElement('canvas');c.width=W;c.height=H
 let g=c.getContext('2d')
 // Pack: R = radial depth occlusion (dark inside, bright tips),
 // G = sunlit needle shade (dark under-whorl, bright upper tips), B = species warmth bias
 const tint=[118,148,96,172,135,198,108,155][variant]
 function stroke(x,y,a,b,w,r,gr,bl,al=1){
  g.strokeStyle='rgba('+floor(clamp(r,0,255))+','+floor(clamp(gr,0,255))+','+floor(clamp(bl,0,255))+','+al+')'
  g.lineCap='round';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()
 }
 // Species silhouette profiles across 8 distinct alpine conifers
 const baseW=[178,224,153,162,168,205,152,208][variant]
 const expP=[.76,.62,.92,.78,.68,.58,.86,.64][variant]
 const trunkLean=[.015,-.012,.008,.075,-.038,.01,-.026,.02][variant]
 const startY=[468,478,466,442,382,492,458,476][variant]
 const topY=[23,28,18,26,30,36,22,24][variant]
 const bareTop=topY
 const tierFreq=[.09,.12,.14,.08,.18,.11,.15,.13][variant]
 const droopBias=[.22,.34,-.12,.16,.08,.05,.28,.40][variant]
 const asym=variant===3?1:variant===4?.45:variant===6?.55:.15
 const cxAt=y=>256+sin((512-y)*.008+variant)*7+trunkLean*(512-y)*.55
 // Draw tapered weathered trunk
 for(let i=0;i<18;i++){
  let y0=506-i*(506-topY)/18,y1=506-(i+1)*(506-topY)/18,t=i/18
  stroke(cxAt(y0),y0,cxAt(y1),y1,mix(16,2.2,t),32+t*18,28+t*14,26+t*10,1)
 }
 // Three-pass layered foliage: 0 = deep shadow interior, 1 = mid crown pads, 2 = sunlit outer tips
 const whorls=[92,104,108,82,76,102,78,98][variant]
 for(let pass=0;pass<3;pass++){
  let nW=pass===0?Math.round(whorls*.7):pass===1?whorls:Math.round(whorls*.9)
  for(let i=0;i<nW;i++){
   let frac=i/max(1,nW-1)
   let y=mix(startY,bareTop,frac)+(rand()-.5)*8
   let hNorm=clamp((512-y)/490,0,1)
   let side=variant===3?(rand()>.32?1:-1):(i%2?1:-1)
   if(variant===4){
    // Distinct spaced horizontal pads on gnarled mountain spruce
    let pad=sin(frac*PI*5.2+variant)
    if(pad<-.18&&pass>0)continue
   }
   let tier=variant===4?.66+.34*max(0,sin(frac*PI*5.2+variant)):.72+.28*sin(y*tierFreq+variant*1.7)
   let taper=clamp((y-bareTop)/max(1,startY-bareTop),0,1)**expP
   let aScale=1+asym*side*(.55*rand()+.15)
   let len=max(3,baseW*taper*tier*(.48+.52*rand())*aScale)*mix(.34,1,clamp((y-topY)/55))
   if(variant===6&&rand()<.18)len*=.42
   if(pass===0)len*=.72
   if(pass===2)len*=.96+.08*rand()
   let x0=cxAt(y),ang=droopBias+(.32*rand()-.14)-(hNorm*.26)
   let x1=clamp(x0+side*len,16,496),y1=clamp(y+len*ang,12,502)
   // Depth R, shade G, warmth tint B
   let rVal=pass===0?38+rand()*34:pass===1?110+rand()*58:188+rand()*66
   let gVal=pass===0?46+rand()*36+hNorm*22:pass===1?115+rand()*62+hNorm*34:176+rand()*68+hNorm*32
   let bVal=tint+(rand()-.5)*44+(pass===2?16:0)
   let bw=pass===0?mix(10,4,hNorm):pass===1?mix(6.5,3,hNorm):mix(3.2,1.6,hNorm)
   stroke(x0,y,x1,y1,bw,rVal*.7,gVal*.7,bVal*.8,.94)
   // Overlapping feathery needle-pad clusters along each bough
   let clusters=pass===0?14:pass===1?22:26
   for(let j=0;j<clusters;j++){
    let t=j/clusters+.04*rand()
    let bx=mix(x0,x1,t),by=mix(y,y1,t)+sin(t*PI)*(pass===0?3:6)
    let span=(pass===0?18:pass===1?13:9.5)*(1.-.55*t)*(.55+.65*rand())*(.6+.4*taper)
    let droop=span*(.35+.65*rand())
    let rad=clamp(t*1.1+(pass===2?.25:0),0,1)
    let cr=mix(rVal*.65,rVal*1.1,rad),cg=mix(gVal*.65,gVal*1.12,rad)
    let nw=pass===0?5.2:pass===1?3.6:2.3
    for(let s2=-1;s2<=1;s2++){
     let fx=bx+side*span*(.45+.55*rand())+s2*3.5
     let fy=by+(droop*.75)*(s2===0?.25:s2*.65)+(rand()-.45)*6
     stroke(bx,by,clamp(fx,14,498),clamp(fy,10,504),nw*(.7+.5*rand()),cr,cg,bVal,.95)
    }
    if(pass===2&&rand()<.65){
     // Crisp soft feathery outer twigs
     for(let k=0;k<3;k++){
      let tx=bx+side*(span*.7+rand()*8),ty=by+(rand()-.42)*11
      stroke(bx,by,clamp(tx,14,498),clamp(ty,10,504),1.7,min(255,cr*1.15),min(255,cg*1.15),bVal,.85)
     }
    }
   }
  }
 }
 // Top leader spire tuft (except bare snag top on variant 6)
 if(variant!==6){
  let tx=cxAt(topY)
  for(let i=0;i<10;i++){
   let a=(rand()-.5)*14,h=topY+rand()*28
   stroke(tx,h,clamp(tx+a,14,498),max(10,h-12-rand()*10),2.4,205,215,tint,.9)
  }
 }
 return c
}
function visibility(D){
 let a=new Uint8Array(N/64),shore=new Uint8Array(NX*NZ)
 for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++)shore[z*NX+x]=255*clamp(1-D[z*S+4*NX+x]/26)**1.35
 for(let z=2,j=0;z<NZ;z+=4)for(let y=2;y<NY;y+=4)for(let x=2;x<NX;x+=4){
 let h=0
 for(let i=-6;i<=6;i+=3)for(let k=-6;k<=6;k+=3){
 if(D[x+i+(y+3)*NX+(z+k)*S]<0)h++
 }
 a[j++]=255-h*6
 }
 return [volume(a,NX/4,NY/4,NZ/4),volume(shore,NX,NZ,1)]
}
function scatter(D){
 const rooted=new Uint8Array(NX*NZ)
 const bins=Array.from({length:256},(_,k)=>({x:(k%16-7.5)*21,z:(floor(k/16)-7.5)*30-60,arr:[[],[]]}))
 for(let type=0;type<3;type++){
 rseed(type?913+type-1:402)
 let total=0
 for(let i=0;i<(type===0?102000:21000);i++){
 let x=rand()*320-160,z=rand()*463-292,size=type===0?2.1+rand()**1.28*11.4:type===1?.27+rand()**2*1.56:1.1+rand()**2*3.2
 let a=floor(x/DX+112),b=floor(z/DX+200),j=a+b*S+(NY-1)*NX
 while(j>=a+b*S+NX&&D[j]>0)j-=NX
 if(D[j]>0||j>=a+b*S+(NY-1)*NX)continue
 let y=(floor(j/NX)%NY-4+D[j]/(D[j]-D[j+NX]))*DX
 if(y<-.45||y>96||abs(z)<4&&abs(x)<63||abs(z-(x<0?-54:-107))<9)continue
 if(!type){
  size*=mix(1.16,.68,clamp((y-10)/72))
  let grove=noise(x*.041,8,z*.041)*.65+noise(x*.097,23,z*.097)*.35
  if(y<2.3||grove<.31+y*.0042||D[j+NX]-D[j]<1.08)continue
 }
 if(type&&(y>8||D[j+NX]-D[j]<1.2))continue
 // Check the slope around each root, including the lower side of the ledge.
 let pad=type?max(1,Math.round(size*.4)):1
 let low=j-NX,drop=max(D[low+pad],D[low-pad],D[low+S*pad],D[low-S*pad])
 if(drop>(type?-.13:-.25))continue
 if(!type){
  // True central-difference surface normal slope cap (~38.7 deg max) + wider cliff-edge check
  let dy=D[j+NX]-D[j-NX],dx=D[j+1]-D[j-1],dz=D[j+S]-D[j-S]
  let ny=dy/(hypot(dx,dy,dz)||1)
  let edge=max(D[low+2],D[low-2],D[low+S*2],D[low-S*2])
  if(ny<.78||edge>.35||abs(z-(x<0?-54:-107))<17&&y>10)continue
 }
 let site=a+NX*b
 if(rooted[site])continue
 if(!type){
  rooted[site]=1
  if(size>6)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)rooted[site+dx+NX*dz]=1
 }else if(rooted[site-pad]||rooted[site+pad]||rooted[site-NX*pad]||rooted[site+NX*pad])continue
 if(nearFly(x,y,z,size+2)||nearPose(x,y,z,size+2))continue
 if(total++%THIN)continue
 x=(a-112)*DX+.76*(hash(a,402,b)-.5);z=(b-200)*DX+.76*(hash(b,402,a)-.5)
 bins[floor(b/20)*16+floor(a/14)].arr[type?1:0].push(x,y-(type?.58:.136)*size,z,size)
 }
 }
 let all=[0,0,0,1]
 for(let b of bins){b.start=all.length/4;b.t=b.arr[0].length/4;b.b=b.arr[1].length/4
 all.push(...b.arr[0],...b.arr[1]);delete b.arr}
 cells=bins;instances=buffer(new Float32Array(all),GPUBufferUsage.VERTEX)
 for(let j=0;j<3;j++){
 let m=new Mesh(6),w=.35+LV*.018,planes=j?2:3
 for(let k=0;k<planes;k++){
 let a=k*PI/planes,s=m.n
 for(let h of [0,1])for(let i of [-1,1])m.add(cos(a)*w*i,h,sin(a)*w*i,i,0,0)
 m.quad(s,s+1,s+3,s+2)
 }
 if(!j)m.tube([0,0,0],[0,.84,0],.022,3,6,.004)
 if(j<2){
  for(let k=0;k<(j?28:68);k++){
   let t=k/(j?28:68),a=2.399*k,h=.16+.73*t,r=.15*(1.-t)**.62*(.79+.21*sin(k*31)),s=m.n
   m.add(0,h+.025,0,0,1,0,11)
   for(let u of [-.21,0,.21])m.add(r*cos(a+u),h-.068*(1.-t)+abs(u)*.048,r*sin(a+u),cos(a+u),.38,sin(a+u),11)
   m.tri(s,s+1,s+2);m.tri(s,s+2,s+3)
  }
 }
 trees.push(upload(m))
 if(j<2){m=new Mesh(7);m.icosphere(j?1:LV===0?2:1);rocks.push(upload(m))}
 }
}
const BIRD_COUNT=28
function skiff(){
 // Double-ended Nordic faering skiff (~7.2 m long, +Z bow, +Y up)
 // Materials: 13 = weathered cedar hull/thwarts/mast, 14 = linen sail, 15 = brass bow lantern
 const m=new Mesh(13,4096)
 const segs=18,prof=7
 const hullPt=(u,v,side)=>{
  // u in [-1, 1] stern->bow, v in [0, 1] keel->gunwale
  let z=u*3.6
  let pinch=Math.pow(max(0,1-u*u),.62)
  let sheer=.42*u*u+.14*max(0,u)**3
  let beam=1.12*pinch*Math.pow(v,.52)
  let y=-.28*(1-.55*u*u)+v*(.78+sheer)+.05*sin(v*PI)
  return [side*beam,y,z]
 }
 for(let side of [-1,1]){
  let base=m.n
  for(let i=0;i<=segs;i++){
   let u=i/segs*2-1
   for(let j=0;j<=prof;j++){
    let v=j/prof
    let [x,y,z]=hullPt(u,v,side)
    let nx=side*(.35+.65*v),ny=-.45*(1-v)+.15*v,nz=u*.28
    m.add(x,y,z,nx,ny,nz,13)
    if(i&&j){
     let k=base+i*(prof+1)+j
     if(side>0)m.quad(k-prof-2,k-prof-1,k,k-1)
     else m.quad(k-prof-2,k-1,k,k-prof-1)
    }
   }
  }
  // Inner hull shell so open boat looks solid from high angles
  let ibase=m.n
  for(let i=0;i<=segs;i++){
   let u=i/segs*2-1
   for(let j=0;j<=prof;j++){
    let v=j/prof
    let [x,y,z]=hullPt(u,v,side)
    m.add(x*.90,y+.03*(1-v),z*.96,-side*(.35+.65*v),.55,-u*.2,13)
    if(i&&j){
     let k=ibase+i*(prof+1)+j
     if(side>0)m.quad(k-prof-2,k-1,k,k-prof-1)
     else m.quad(k-prof-2,k-prof-1,k,k-1)
    }
   }
  }
  // Gunwale rail
  for(let i=0;i<segs;i++){
   let p0=hullPt(i/segs*2-1,1,side),p1=hullPt((i+1)/segs*2-1,1,side)
   m.tube(p0,p1,.048,13,6)
  }
 }
 // Keel spine, stem & stern posts
 for(let i=0;i<segs;i++){
  let p0=hullPt(i/segs*2-1,0,1),p1=hullPt((i+1)/segs*2-1,0,1)
  m.tube([0,p0[1]-.04,p0[2]],[0,p1[1]-.04,p1[2]],.06,13,6)
 }
 m.tube([0,.56,3.42],[0,1.22,3.78],.055,13,6,.032)
 m.tube([0,.48,-3.42],[0,1.02,-3.72],.055,13,6,.032)
 // Thwarts (wooden cross-benches) and floor ribs
 for(let u of [-.48,0,.44]){
  let w=1.02*Math.pow(max(0,1-u*u),.62),z=u*3.6,y=.36+.12*u*u
  m.sweep([-w,y,z],[w,y,z],.30,.055,13)
 }
 // Mast and yardarm
 m.tube([0,.10,.35],[0,5.25,.28],.068,13,8,.032)
 m.tube([-1.32,4.55,.40],[1.32,4.55,.40],.036,13,6,.024)
 // Billowing cream linen square sail (material 14)
 let sCols=12,sRows=10,sBase=m.n
 for(let r=0;r<=sRows;r++){
  let tv=r/sRows,y=mix(4.52,1.18,tv)
  let halfW=mix(1.26,1.58,tv)
  let belly=sin(tv*PI)*.68+.14*tv
  for(let c=0;c<=sCols;c++){
   let tu=c/sCols*2-1,x=tu*halfW
   let z=.40+belly*(1-.26*tu*tu)
   let nx=tu*.24,ny=.12-.24*tv,nz=1
   m.add(x,y,z,nx,ny,nz,14)
   if(r&&c){let k=sBase+r*(sCols+1)+c;m.quad(k-sCols-2,k-sCols-1,k,k-1)}
  }
 }
 // Warm brass bow lantern (material 15)
 m.lathe([0,1.14,3.70],[[0,.04],[.06,.095],[.18,.095],[.24,.04],[.27,0]],15)
 return m
}
function seabirds(){
 // Articulated gull: tapered body, 2-segment swept wings (hinged in shader by abs(x)), forked tail
 const m=new Mesh(9,128)
 // Fuselage (beak at +Z, tail at -Z)
 m.tube([0,0,-.34],[0,.02,.42],.055,9,6,.018)
 // Forked tail
 let tk=m.n
 m.add(0,.01,-.28,0,1,0);m.add(-.18,.03,-.62,0,1,0);m.add(0,.02,-.50,0,1,0);m.add(.18,.03,-.62,0,1,0)
 m.tri(tk,tk+1,tk+2);m.tri(tk,tk+2,tk+3)
 // 2-segment swept wings (inner wing 0..0.52, outer primary wingtip 0.52..1.05)
 for(let d of [-1,1]){
  let k=m.n
  m.add(0,.03,.16,0,1,0)
  m.add(0,.01,-.16,0,1,0)
  m.add(.52*d,.11,.08,0,1,0)
  m.add(.52*d,.09,-.12,0,1,0)
  m.add(1.06*d,.04,-.06,0,1,0)
  m.add(1.02*d,.03,-.18,0,1,0)
  if(d>0){m.quad(k,k+2,k+3,k+1);m.quad(k+2,k+4,k+5,k+3)}
  else{m.quad(k,k+1,k+3,k+2);m.quad(k+2,k+3,k+5,k+4)}
 }
 return m
}
function makeWorld(D){
 clean(D)
 ;[ambient,coast]=visibility(D)
 scatter(D)
 terrain=upload(surfaceNets(D));hills=upload(mountains());span=upload(bridge())
 boat=upload(skiff())
 let [core,m,s]=falls();cascadeCore=upload(core);cascade=upload(m);sprays=buffer(new Float32Array(s),GPUBufferUsage.VERTEX);drops=s.length/4
 rseed(143)
 birds=upload(seabirds());let list=[]
 for(let j=0;j<BIRD_COUNT;j++){
  let hi=j>=14
  let cx=hi?(rand()*36-18):(rand()*26-13)
  let cy=hi?(38+rand()*24):(18+rand()*16)
  let cz=hi?(-118+rand()*66):(-42+rand()*74)
  let sc=(.46+rand()*.32)*(hi?1.15:1)
  list.push(cx,cy,cz,sc)
 }
 flock=buffer(new Float32Array(list),GPUBufferUsage.VERTEX)
}
