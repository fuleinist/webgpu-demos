const {sin,cos,abs,sqrt,floor,exp,PI,hypot,max,min}=Math, tau=PI*2
let seed=1
function rseed(s){seed=s}
function rand(){return (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296}
const clamp=(a,l=0,h=1)=>max(l,min(h,a)),mix=(a,b,t)=>a+(b-a)*t
function hash(x,y,z){
 let i=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(z,83492791)
 i=Math.imul(i^i>>>16,0x7feb352d);i=Math.imul(i^i>>>15,0x846ca68b)
 return ((i^i>>>16)>>>0)/4294967296
}
function noise(x,y,z){
 let i=floor(x),j=floor(y),k=floor(z),a=x-i,b=y-j,c=z-k
 a*=a*(3-2*a);b*=b*(3-2*b);c*=c*(3-2*c)
 function layer(q){return mix(mix(hash(i,j,q),hash(i+1,j,q),a),mix(hash(i,j+1,q),hash(i+1,j+1,q),a),b)}
 return mix(layer(k),layer(k+1),c)
}
function fbm(x,y,z){
 let f=0;for(let i=0;i<6;i++){f+=noise(x,y,z)*(.5/2**i);x*=2.08;y*=2.08;z*=2.08}return f
}
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],unit=p=>{let d=hypot(...p)||1;return p.map(v=>v/d)}
class Mesh{
 constructor(m,size=1024,hasUV=false){
  this.m=m;this.v=new Float32Array(size*4);this.b=new Int8Array(this.v.buffer)
  this.i=new Uint32Array(size*6);this.n=this.k=0;this.uvS=2;this.seed=0
  if(hasUV){this.u=new Float32Array(size*5);this.tb=new Int8Array(this.u.buffer)}
 }
 add(x,y,z,a,b,c,m=this.m,u=0,v=0,h=y,tx=0,ty=1,tz=0,cav=1){
  let n=this.n++*4
  if(n===this.v.length){
   let nv=new Float32Array(n*2);nv.set(this.v);this.v=nv;this.b=new Int8Array(nv.buffer)
   if(this.u){let nu=new Float32Array(this.u.length*2);nu.set(this.u);this.u=nu;this.tb=new Int8Array(nu.buffer)}
  }
  this.v[n]=x;this.v[n+1]=y;this.v[n+2]=z
  let j=n*4+12,s=127/(hypot(a,b,c)||1)
  this.b[j]=Math.round(a*s);this.b[j+1]=Math.round(b*s);this.b[j+2]=Math.round(c*s);this.b[j+3]=m
  if(this.u){
   let q=(n/4)*5
   this.u[q]=u;this.u[q+1]=v;this.u[q+2]=h;this.u[q+3]=this.seed
   let tj=q*4+16,ts=127/(hypot(tx,ty,tz)||1)
   this.tb[tj]=Math.round(tx*ts);this.tb[tj+1]=Math.round(ty*ts);this.tb[tj+2]=Math.round(tz*ts)
   this.tb[tj+3]=Math.round(clamp(cav,-1,1)*127)
  }
  return n/4
 }
 tri(a,b,c){if(this.k+3>this.i.length){let i=new Uint32Array(this.i.length*2);i.set(this.i);this.i=i}
 this.i[this.k++]=a;this.i[this.k++]=b;this.i[this.k++]=c}
 quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d)}
 sweep(p,q,w,h,m=this.m,cav=1){
  let u=unit(sub(q,p)),v=unit(cross(u,abs(u[1])>.99?[1,0,0]:[0,1,0])),t=cross(u,v)
  let pts=Array.from({length:8},(_,i)=>(i&4?q:p).map((x,j)=>x+v[j]*(i&1?w:-w)*.5+t[j]*(i&2?h:-h)*.5))
  const faces=[[0,2,3,1,v,t],[4,5,7,6,v,t],[0,1,5,4,u,v],[2,6,7,3,u,v],[0,4,6,2,u,t],[1,3,7,5,u,t]]
  for(let f=0;f<6;f++){
   let [a,b,c,d,ax,ay]=faces[f],n=cross(sub(pts[b],pts[a]),sub(pts[c],pts[a])),s=this.n
   let offU=f*.37,offV=f*.23,sc=this.uvS
   for(let idx of [a,b,c,d]){
    let pt=pts[idx],dp=sub(pt,p)
    let cu=(dp[0]*ax[0]+dp[1]*ax[1]+dp[2]*ax[2])*sc+offU
    let cv=(dp[0]*ay[0]+dp[1]*ay[1]+dp[2]*ay[2])*sc+offV
    this.add(...pt,...n,m,cu,cv,pt[1],...ax,cav)
   }
   this.quad(s,s+1,s+2,s+3)
  }
 }
 tube(p,q,r,m=this.m,k=7,r2=r,cav=1){
  let d=sub(q,p),len=hypot(...d)||1,u=d.map(x=>x/len),v=unit(cross(u,abs(u[1])>.99?[1,0,0]:[0,1,0])),t=cross(u,v),s=this.n
  if(!this.u){
   for(let i=0;i<k;i++){
    let n=v.map((x,j)=>x*cos(tau*i/k)+t[j]*sin(tau*i/k))
    this.add(...p.map((x,j)=>x+r*n[j]),...n,m);this.add(...q.map((x,j)=>x+r2*n[j]),...n,m)
    let a=s+i*2,b=s+(i+1)%k*2;this.quad(a,b,b+1,a+1)
   }
   return
  }
  let circ=tau*(r+r2)*.5,sc=this.uvS
  let vRep=max(1,Math.round(circ*sc)),uScale=vRep/(circ||.1)
  for(let i=0;i<=k;i++){
   let ang=tau*i/k,ca=cos(ang),sa=sin(ang)
   let n=v.map((x,j)=>x*ca+t[j]*sa),cv=vRep*i/k
   let p0=p.map((x,j)=>x+r*n[j]),p1=q.map((x,j)=>x+r2*n[j])
   this.add(...p0,...n,m,0,cv,p0[1],...u,cav)
   this.add(...p1,...n,m,len*uScale,cv,p1[1],...u,cav)
   if(i){let a=s+(i-1)*2,b=s+i*2;this.quad(a,b,b+1,a+1)}
  }
 }
 // Closed ends for fasteners and pommels.
 pin(p,q,r,m,k=8,cav=1){
  let d=sub(q,p),u=unit(d),v=unit(cross(u,abs(u[1])>.99?[1,0,0]:[0,1,0])),t=cross(u,v)
  let s=this.n
  this.tube(p,q,r,m,k,r,cav)
  let stride=this.u?k+1:k,sc=this.uvS
  for(let j=0;j<2;j++){
   let a=this.n,cen=j?q:p
   for(let i=0;i<k;i++){
    let h=4*(s+i*2+j),sg=j?1:-1
    let px=this.v[h],py=this.v[h+1],pz=this.v[h+2]
    let dx=px-cen[0],dy=py-cen[1],dz=pz-cen[2]
    let cu=(dx*v[0]+dy*v[1]+dz*v[2])*sc+.31*j,cv=(dx*t[0]+dy*t[1]+dz*t[2])*sc+.47*j
    this.add(px,py,pz,u[0]*sg,u[1]*sg,u[2]*sg,m,cu,cv,py,...v,cav)
    if(i>1)this.tri(a,a+i-1,a+i)
   }
  }
 }
 lathe(p,profile,m,cav=1){
  if(!this.u){
   for(let i=1;i<profile.length;i++)this.tube([p[0],p[1]+profile[i-1][0],p[2]],[p[0],p[1]+profile[i][0],p[2]],profile[i-1][1],m,10,profile[i][1])
   return
  }
  const k=12,sc=this.uvS
  let maxR=0;for(let [,r] of profile)maxR=max(maxR,r)
  let vRep=max(1,Math.round(tau*maxR*sc)),arc=0
  for(let seg=1;seg<profile.length;seg++){
   let [y0,r0]=profile[seg-1],[y1,r1]=profile[seg],dy=y1-y0,dr=r1-r0
   let ds=hypot(dy,dr)||.001,ny=-dr/ds,nr=dy/ds
   let u0=arc*sc,u1=(arc+ds)*sc;arc+=ds
   let s=this.n
   for(let i=0;i<=k;i++){
    let ang=tau*i/k,ca=cos(ang),sa=sin(ang),cv=vRep*i/k
    let nx=nr*ca,nz=nr*sa,tx=-sa,tz=ca
    let py0=p[1]+y0,py1=p[1]+y1
    this.add(p[0]+r0*ca,py0,p[2]+r0*sa,nx,ny,nz,m,u0,cv,py0,tx,0,tz,cav)
    this.add(p[0]+r1*ca,py1,p[2]+r1*sa,nx,ny,nz,m,u1,cv,py1,tx,0,tz,cav)
    if(i){let a=s+(i-1)*2,b=s+i*2;this.quad(a,b,b+1,a+1)}
   }
  }
 }
 icosphere(level){
  const v=[],t=(1+sqrt(5))/2
  for(let a of [-1,1])for(let b of [-t,t])v.push(unit([0,a,b]),unit([a,b,0]),unit([b,0,a]))
  const fracture=p=>{
   let f1=noise(p[0]*2.6+8,p[1]*2.6,p[2]*2.6),f2=noise(p[0]*5.4+3,p[1]*5.4+7,p[2]*5.4)
   let r=(.74+.24*f1+.09*f2)/max(.84,abs(p[0]),abs(p[1]),abs(p[2]))
   return [p[0]*r,min(.52,p[1]*r*.68)+.11*p[0],p[2]*r*.86]
  }
  const vnorm=(pt,fn)=>unit([fn[0]*.48+pt[0]*.52,fn[1]*.48+(pt[1]+.25)*.52,fn[2]*.48+pt[2]*.52])
  const face=(a,b,c,l)=>{if(!l){
    let p=fracture(a),q=fracture(b),r=fracture(c),fn=unit(cross(sub(q,p),sub(r,p)))
    if(fn[0]*a[0]+fn[1]*a[1]+fn[2]*a[2]<0)fn=fn.map(x=>-x)
    return this.tri(this.add(...p,...vnorm(p,fn)),this.add(...q,...vnorm(q,fn)),this.add(...r,...vnorm(r,fn)))
   }
   let mid=(p,q)=>unit(p.map((x,i)=>x+q[i])),d=mid(a,b),e=mid(b,c),f=mid(c,a)
   face(a,d,f,l-1);face(b,e,d,l-1);face(c,f,e,l-1);face(d,e,f,l-1)}
  const edge=(a,b)=>hypot(...sub(a,b))<1.1
  for(let a of v)for(let b of v.slice(v.indexOf(a)+1))if(edge(a,b))for(let c of v.slice(v.indexOf(b)+1))if(edge(a,c)&&edge(b,c))face(a,b,c,level)
 }
}
const NX=320,NY=64,NZ=320,S=NX*NY,N=S*NZ
let CI=new Uint16Array(N/64),CG
function clean(D){
 let stack=new Int32Array(N),seen=new Uint8Array(N),k=0
 function visit(i){if(D[i]<0&&!seen[i]){seen[i]=1;stack[k++]=i}}
 for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++)visit(z*S+x)
 while(k){let i=stack[--k],x=i%NX,y=floor(i/NX)%NY
 if(x)visit(i-1);if(x<NX-1)visit(i+1);if(y)visit(i-NX);if(y<NY-1)visit(i+NX);if(i>=S)visit(i-S);if(i<N-S)visit(i+S)}
 for(let i=0;i<N;i++)if(!seen[i]&&D[i]<0)D[i]=-D[i]
 let data=new Int8Array(65534*64),n=0,j=0
 for(let z=0;z<NZ;z+=4)for(let y=0;y<NY;y+=4)for(let x=0;x<NX;x+=4){
  let lo=1,hi=-1
  for(let t=0;t<64;t++){
   let d=clamp(D[x+(t&3)+(y+((t>>2)&3))*NX+(z+(t>>4))*S],-1,1)
   lo=min(lo,d);hi=max(hi,d);data[n*64+t]=Math.round(d*127)
  }
  CI[j++]=lo===1?0:hi===-1?1:n+++2
 }
 if(n>65534)throw Error('Collision grid overflow')
 CG=data.slice(0,n*64)
}
function voxel(x,y,z){
 let b=CI[(x>>2)+(y>>2)*(NX/4)+(z>>2)*(S/16)]
 return b<2?1-2*b:CG[(b-2)*64+(x&3)+4*(y&3)+16*(z&3)]/127
}
function dist(x,y,z){
 x=x*2+160;y=y*2+32;z=z*2+160
 if(x<0||y<0||z<0||x>=NX-1||y>=NY-1||z>=NZ-1)return 1
 let i=floor(x),j=floor(y),k=floor(z),a=x-i,b=y-j,c=z-k
 return mix(mix(mix(voxel(i,j,k),voxel(i+1,j,k),a),mix(voxel(i,j+1,k),voxel(i+1,j+1,k),a),b),mix(mix(voxel(i,j,k+1),voxel(i+1,j,k+1),a),mix(voxel(i,j+1,k+1),voxel(i+1,j+1,k+1),a),b),c)
}
function surfaceNets(D){
 const M=new Mesh(1,300000),id=new Int32Array(S*2),v=new Float32Array(8)
 for(let z=0;z<NZ-1;z++)for(let y=0;y<NY-1;y++)for(let x=0;x<NX-1;x++){
  let i=x+y*NX+z*S,j=i%(2*S),mask=0
  for(let b=0;b<8;b++){let f=D[i+(b&1)+(b&2)*NX/2+(b&4)*S/4];v[b]=f;if(f<0)mask|=1<<b}
  if(!mask||mask===255)continue
  let a=0,b=0,c=0,k=0
  for(let h=0;h<8;h++)for(let e=1;e<8;e*=2)if(!(h&e)&&v[h]<0!==v[h+e]<0){
   let t=v[h]/(v[h]-v[h+e]);a+=e===1?t:h&1;b+=e===2?t:(h>>1)&1;c+=e===4?t:h>>2;k++
  }
  id[j]=M.add((x+a/k-160)*.5,(y+b/k-32)*.5,(z+c/k-160)*.5,
  v[1]+v[3]+v[5]+v[7]-v[0]-v[2]-v[4]-v[6],v[2]+v[3]+v[6]+v[7]-v[0]-v[1]-v[4]-v[5],v[4]+v[5]+v[6]+v[7]-v[0]-v[1]-v[2]-v[3])
  let p=j<S?j+S:j-S
  if(y&&z&&(v[0]<0)!==(v[1]<0))M.quad(id[j],id[j-NX],id[p-NX],id[p])
  if(x&&z&&(v[0]<0)!==(v[2]<0))M.quad(id[j],id[j-1],id[p-1],id[p])
  if(x&&y&&(v[0]<0)!==(v[4]<0))M.quad(id[j],id[j-1],id[j-1-NX],id[j-NX])
 }
 return M
}
