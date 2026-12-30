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
 constructor(m,size=1024){this.m=m;this.v=new Float32Array(size*4);this.b=new Int8Array(this.v.buffer);this.i=new Uint32Array(size*6);this.n=this.k=0}
 add(x,y,z,a,b,c,m=this.m){
  let n=this.n++*4
  if(n===this.v.length){let v=new Float32Array(n*2);v.set(this.v);this.v=v;this.b=new Int8Array(v.buffer)}
  this.v[n]=x;this.v[n+1]=y;this.v[n+2]=z
  let j=n*4+12,s=127/(hypot(a,b,c)||1)
  this.b[j]=Math.round(a*s);this.b[j+1]=Math.round(b*s);this.b[j+2]=Math.round(c*s);this.b[j+3]=m
  return n/4
 }
 tri(a,b,c){if(this.k+3>this.i.length){let i=new Uint32Array(this.i.length*2);i.set(this.i);this.i=i}
 this.i[this.k++]=a;this.i[this.k++]=b;this.i[this.k++]=c}
 quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d)}
 sweep(p,q,w,h,m=this.m){
  let u=unit(sub(q,p)),v=unit(cross(u,abs(u[1])>.99?[1,0,0]:[0,1,0])),t=cross(u,v)
  let pts=Array.from({length:8},(_,i)=>(i&4?q:p).map((x,j)=>x+v[j]*(i&1?w:-w)*.5+t[j]*(i&2?h:-h)*.5))
  for(let [a,b,c,d] of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]]){
   let n=cross(sub(pts[b],pts[a]),sub(pts[c],pts[a])),s=this.n
   for(let i of [a,b,c,d])this.add(...pts[i],...n,m)
   this.quad(s,s+1,s+2,s+3)
  }
 }
 tube(p,q,r,m=this.m,k=7,r2=r){
  let u=unit(sub(q,p)),v=unit(cross(u,abs(u[1])>.99?[1,0,0]:[0,1,0])),t=cross(u,v),s=this.n
  for(let i=0;i<k;i++){
   let n=v.map((x,j)=>x*cos(tau*i/k)+t[j]*sin(tau*i/k))
   this.add(...p.map((x,j)=>x+r*n[j]),...n,m);this.add(...q.map((x,j)=>x+r2*n[j]),...n,m)
   let a=s+i*2,b=s+(i+1)%k*2;this.quad(a,b,b+1,a+1)
  }
 }
 // Closed ends for fasteners and pommels.
 pin(p,q,r,m,k=8){
  let s=this.n,u=unit(sub(q,p))
  this.tube(p,q,r,m,k)
  for(let j=0;j<2;j++){
   let a=this.n
   for(let i=0;i<k;i++){
    let h=4*(s+i*2+j),t=j?1:-1
    this.add(this.v[h],this.v[h+1],this.v[h+2],u[0]*t,u[1]*t,u[2]*t,m)
    if(i>1)this.tri(a,a+i-1,a+i)
   }
  }
 }
 lathe(p,profile,m){for(let i=1;i<profile.length;i++)this.tube([p[0],p[1]+profile[i-1][0],p[2]],[p[0],p[1]+profile[i][0],p[2]],profile[i-1][1],m,10,profile[i][1])}
 icosphere(level){
  const v=[],t=(1+sqrt(5))/2
  for(let a of [-1,1])for(let b of [-t,t])v.push(unit([0,a,b]),unit([a,b,0]),unit([b,0,a]))
  const fracture=p=>{
   let r=(.76+.28*noise(p[0]*3+8,p[1]*3,p[2]*3))/max(.8,abs(p[0]),abs(p[1]),abs(p[2]))
   return [p[0]*r,min(.53,p[1]*r*.71)+.14*p[0],p[2]*r*.84]
  }
  const face=(a,b,c,l)=>{if(!l){
    let p=fracture(a),q=fracture(b),r=fracture(c),n=cross(sub(q,p),sub(r,p))
    if(n[0]*a[0]+n[1]*a[1]+n[2]*a[2]<0)n=n.map(x=>-x)
    return this.tri(this.add(...p,...n),this.add(...q,...n),this.add(...r,...n))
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
