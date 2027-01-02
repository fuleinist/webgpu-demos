const noiseLib=/*wgsl*/`
fn hash(p:vec3f)->f32{
 var a=(bitcast<u32>(i32(p.x))*73856093u) ^ (bitcast<u32>(i32(p.y))*19349663u) ^ (bitcast<u32>(i32(p.z))*83492791u);
 a=(a^(a>>16u))*2146121005u;a=(a^(a>>15u))*2221713035u;
 return f32(a^(a>>16u))/4294967296.;
}
fn vn(p:vec3f,s:f32)->f32{
 let i=floor(p);let f=fract(p);let h=f*f*(3.-2.*f);
 let a=i-s*floor(i/s);let b=(i+1.)-s*floor((i+1.)/s);
 return mix(mix(mix(hash(a),hash(vec3f(b.x,a.yz)),h.x),mix(hash(vec3f(a.x,b.y,a.z)),hash(vec3f(b.xy,a.z)),h.x),h.y),
 mix(mix(hash(vec3f(a.xy,b.z)),hash(vec3f(b.x,a.y,b.z)),h.x),mix(hash(vec3f(a.x,b.yz)),hash(b),h.x),h.y),h.z);
}
fn n(p:vec3f)->f32{return vn(p+300.,10000.);}
`
const density=noiseLib+/*wgsl*/`
@group(0) @binding(0) var<storage,read_write> field:array<f32>;
@group(0) @binding(1) var<storage,read> masses:array<vec4f>;
@compute @workgroup_size(4,4,4) fn cs(@builtin(global_invocation_id) id:vec3u){
  let p=(vec3f(id)-vec3f(160,8,160))*.5;
  let q=vec3f(p.x,0.,p.z);
  let r=length(p.xz);
  let hill=masses[0];
  let h=(1.-smoothstep(hill.x,hill.y,r))*(hill.z+smoothstep(15.,40.,r)*(2.6*(n(q*.062)-.5)+.7*(n(q*.24)-.5)));
  field[id.x+320u*(id.y+64u*id.z)]=p.y-h;
}
`
const detail=noiseLib+/*wgsl*/`
@group(0) @binding(0) var tex:texture_storage_2d<rgba8unorm,write>;
@compute @workgroup_size(8,8) fn cs(@builtin(global_invocation_id) id:vec3u){
 let p=vec3f(vec2f(id.xy)/1024.,.5417);
 var f=0.;var g=0.;var a=.46;var s=4.;
 for(var i=0;i<8;i++){let h=vn(p*s+vec3f(1.17,2.37,3.91),s);f+=a*h;g+=a*(1.-abs(h*2.-1.));s*=2.;a*=.64;}
 let q=p.xy*18.;var near=10.;var next=10.;
 for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){
  let cell=floor(q)+vec2f(f32(i),f32(j));
  let c=cell-18.*floor(cell/18.);
  let delta=cell+vec2f(hash(vec3f(c,4.)),hash(vec3f(c,73.)))-q;
  let d=dot(delta,delta);
  next=min(next,max(d,near));near=min(near,d);
 }}
 textureStore(tex,id.xy,vec4f(f*.82,g*.81,vn(p*128.,128.),clamp(sqrt(next)-sqrt(near),0.,1.)));
}
`
const common=/*wgsl*/`
struct Uniforms {
 cam:vec4f,r:vec4f,u:vec4f,f:vec4f,sun:vec4f,res:vec4f,
 sunCol:vec4f,skyZen:vec4f,skyHor:vec4f,cloud:vec4f,fogCol:vec4f,ambCol:vec4f,grass:vec4f,tint:vec4f,effect:vec4f,wx:vec4f,style:vec4f
};
@group(0) @binding(0) var<uniform> U:Uniforms;
fn ign(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));}
fn ray(uv:vec2f)->vec3f{return U.f.xyz+(2.*uv.x-1.)*U.r.xyz*U.r.w+(1.-2.*uv.y)*U.u.xyz*U.u.w;}
fn lightuv(p:vec3f)->vec3f{
 let a=p-vec3f(0,40,-610);let r=normalize(cross(vec3f(0,1,0),U.sun.xyz));
 let span=select(1440.,2240.,U.wx.y==0.);
 return vec3f(.5+dot(a,r)/span,.5-dot(a,cross(U.sun.xyz,r))/span,.5-dot(a,U.sun.xyz)/span);
}
fn fieldLightUV(p:vec3f)->vec3f{
 let giant=U.wx.y==4.;
 let a=p-vec3f(0,select(29.,106.,giant),0);
 let r=normalize(cross(vec3f(0,1,0),U.sun.xyz));
 let span=select(84.,192.,giant);
 return vec3f(.5+dot(a,r)/span,.5-dot(a,cross(U.sun.xyz,r))/span,.5-dot(a,U.sun.xyz)/select(180.,260.,giant));
}
struct Screen{@builtin(position) p:vec4f,@location(0) uv:vec2f};
@vertex fn full(@builtin(vertex_index) i:u32)->Screen{
 let a=vec2f(f32((i<<1u)&2u),f32(i&2u));
 return Screen(vec4f(2.*a-1.,0.,1.),vec2f(a.x,1.-a.y));
}
`
const light=/*wgsl*/`
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var tex:texture_2d<f32>;
@group(0) @binding(3) var shadow:texture_depth_2d;
@group(0) @binding(4) var comp:sampler_comparison;
fn shade(p:vec3f,bias:f32)->f32{
 let l=lightuv(p);if(any(abs(l-.5)>vec3f(.499))){return 1.;}return textureSampleCompareLevel(shadow,comp,l.xy,l.z-bias);
}
fn map(p:vec2f)->vec4f{return textureSampleLevel(tex,samp,p,0.);}
`
// Bake continuous three-dimensional cloud density once. Integrate it in elevation and azimuth.
const vapour=noiseLib+/*wgsl*/`
@group(0) @binding(0) var gas:texture_storage_3d<rgba8unorm,write>;
@compute @workgroup_size(4,4,4) fn cs(@builtin(global_invocation_id) id:vec3u){
 let p=vec3f(id)/128.;
 let a=vn(p*6.,6.);
 let b=vn(p*12.,12.);
 let c=vn(p*24.,24.);
 let d=vn(p*48.,48.);
 let e=vn(p*96.,96.);
 textureStore(gas,id,vec4f(dot(vec4f(a,b,c,d),vec4f(.49,.28,.15,.08)),c*.55+d*.29+e*.16,e,1.));
}`
const atmosphere=common+/*wgsl*/`
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var gas:texture_3d<f32>;
fn cloudShift(p:vec3f)->vec3f{
 let ch=U.wx.y;
 if(ch<.5){return p;}
 let ang=ch*1.37+select(0.,1.15,ch>3.5);
 let ca=cos(ang);let sa=sin(ang);
 return vec3f(p.x*ca-p.z*sa,p.y,p.x*sa+p.z*ca);
}
fn cloud(p:vec3f)->f32{
 let ch=U.wx.y;
 let q=cloudShift(p);
 let off=select(vec3f(0.),vec3f(fract(ch*.371),fract(ch*.237),fract(ch*.613))+select(vec3f(0.),vec3f(.24,.08,.31),ch>3.5),ch>=.5);
 let a=textureSampleLevel(gas,samp,q*.099+vec3f(.3,.1,.57)+off,0.);
 let f=textureSampleLevel(gas,samp,q*.39+a.g*.048+off*.5,0.);
 let b=mix(f,vec4f(.5),.74*smoothstep(4.,14.,length(p)));
 let h=abs(p.y-1.64);
  return clamp((a.r+.27*b.r+.135*b.g+.026*a.b-.75-.18*h*h-.24*smoothstep(.38,.76,h))*9.,0.,1.);
}
@fragment fn clouds(i:Screen)->@location(0) vec4f{
 let phi=i.uv.x*6.2831853;
 let alt=i.uv.y*1.570796;
 let v=vec3f(sin(phi)*cos(alt),sin(alt),-cos(phi)*cos(alt));
 let sun=U.sun.xyz;
 let ds=.012/max(v.y,.066);
 var p=v*(.92/max(v.y,.05)+ign(i.p.xy)*ds);
 var c=vec3f(0.);var tr=1.;
 for(var j=0;j<128;j++){
  let d=cloud(p+v*((ign(i.p.xy+f32(j)*23.)-.5)*ds*.83));
  if(d>0.){
   let s=cloud(p+sun*.145);
   let crisp=U.style.w;
   let lightRaw=exp(-1.8*s-.94*cloud(p+sun*.47)-.6*cloud(p+sun*1.03));
   let light=mix(lightRaw,smoothstep(.12,.68,lightRaw),crisp*.62);
   let rim=pow(max(0.,dot(v,sun)),8.);
   let topG=smoothstep(1.,2.32,p.y);
   let coolBase=U.cloud.rgb*vec3f(.74,.83,1.02)*(.50+.45*topG);
   let warmTop=U.cloud.rgb*vec3f(1.12,1.10,1.03)*(.62+.72*topG);
   let base=mix(U.cloud.rgb*(.54+.77*topG),mix(coolBase,warmTop,smoothstep(.18,.76,topG*.65+light*.55)),crisp*.75);
   let col=base+U.sunCol.rgb*(light*(.055+.04*crisp+rim*(.12+.08*crisp))+(.012+.014*crisp)*rim);
   let alpha=1.-exp(-d*ds*mix(8.,12.5,crisp));
   c+=col*(alpha*tr);tr*=1.-alpha;
   if(tr<.012){break;}
  }
  p+=v*ds;
 }
  // Thin strata continue the cloud field down to the horizon.
  let vs=cloudShift(v);
  let ch=U.wx.y;
  let sOff=select(vec3f(0.),vec3f(fract(ch*.529),fract(ch*.193),fract(ch*.741)),ch>=.5);
  let q=vs*vec3f(.56,6.3,.56)+sOff;
  let f=textureSampleLevel(gas,samp,q,0.);
  let g=textureSampleLevel(gas,samp,3.7*q+.17*f.r,0.);
  let layer=smoothstep(.41,.67,f.r+.42*(g.g-.5))*(1.-tr*.13);
  c+=U.cloud.rgb*layer*tr;
  let band=textureSampleLevel(gas,samp,vs*vec3f(.38,6.1,.38)+.085*g.g+sOff*.7,0.);
  let window=smoothstep(.46,.63,band.r+.15*(g.r-.5))*(1.-smoothstep(.18,.34,v.y));
  let opacity=1.-tr+layer*tr;
  let gap=vec3f(1.15,.36,.34)*U.sunCol.rgb+U.skyHor.rgb*.45;
  let blush=.75*window*U.effect.w*max(0.,dot(v,sun));
  return vec4f(mix(c,gap*opacity,blush),opacity);
}`
const dome=/*wgsl*/`
@group(0) @binding(8) var panorama:texture_2d<f32>;
fn sky(v:vec3f)->vec3f{
 let h=max(0.,v.y);
  let dir=normalize(v+vec3f(.014*sin(.057*U.cam.w),0.,.005*sin(.09*U.cam.w))*h);
 let uv=vec2f(atan2(dir.x,-dir.z)*.15915494,clamp(asin(dir.y)*.63662,.001,.999));
 let a=textureSampleLevel(panorama,samp,uv,0.);
 let mu=dot(v,U.sun.xyz);
 let r=length(v-U.sun.xyz);
 let rayleigh=.75*(1.+mu*mu);
 let g=.79;
 let mie=(1.-g*g)/pow(max(.01,1.+g*g-2.*g*mu),1.5);
 let horizon=exp(-5.6*h);
 let base=mix(U.skyZen.rgb*(.84+.21*rayleigh),U.skyHor.rgb,horizon);
  let night=U.wx.y==3.;
  let cover=smoothstep(.0,.073,h)*select(.91,.46,night);
  let trans=1.-a.a*cover;
  // Tight crisp solar/lunar disc with soft atmospheric Mie halo.
  let glare=U.sunCol.rgb*(.011*mie+.11*exp(-r*4.6)+select(.26*exp(-r*16.),.14*exp(-r*22.),night));
  let discEdge=select(.013+.001,.012+.001,night);
  let discCore=select(.011-.001,.010-.001,night);
  let disc=select(U.sunCol.rgb*4.4,vec3f(2.0,2.45,3.1),night)*(1.-smoothstep(discCore,discEdge,r));
  var c=(base+glare+disc)*trans+a.rgb*cover+U.sunCol.rgb*.0032*mie;
  if(night){c+=vec3f(.16,.19,.31)*smoothstep(.08,.42,v.y);}
  if(U.wx.y==0.){c=mix(c,base,.24);c=mix(c,c*vec3f(1.10,1.12,1.13),a.a*cover*.58);}
  if(night){
    let grid=v*380.;
    let d=length(fract(grid)-.5);
    let star=fract(sin(dot(floor(grid),vec3f(14.75,73.31,31.55)))*5192.);
    c+=trans*trans*smoothstep(.972,1.,star)*(1.-smoothstep(.04,.34,d))*smoothstep(.03,.16,h);
  }
  if(U.wx.y==0.){c=mix(c,c*vec3f(.50,.86,1.62)+vec3f(.008,.032,.105),smoothstep(.12,.72,r)*(1.-a.a*cover*.62));}
  return c;
}`
const cubeDirWGSL=/*wgsl*/`
fn cubeDir(uv:vec2f,face:u32)->vec3f{
 let u=uv.x*2.-1.;let v=uv.y*2.-1.;
 if(face==0u){return normalize(vec3f(1.,-v,-u));}
 if(face==1u){return normalize(vec3f(-1.,-v,u));}
 if(face==2u){return normalize(vec3f(u,1.,v));}
 if(face==3u){return normalize(vec3f(u,-1.,-v));}
 if(face==4u){return normalize(vec3f(u,-v,1.));}
 return normalize(vec3f(-u,-v,-1.));
}`
const iblSkyBake=common+/*wgsl*/`
@group(0) @binding(1) var samp:sampler;`+dome+cubeDirWGSL+/*wgsl*/`
@group(0) @binding(9) var outCube:texture_storage_2d_array<rgba16float,write>;
@compute @workgroup_size(8,8,1) fn cs(@builtin(global_invocation_id) id:vec3u){
 let dim=vec2f(textureDimensions(outCube));
 if(id.x>=u32(dim.x)||id.y>=u32(dim.y)||id.z>=6u){return;}
 let d=cubeDir((vec2f(id.xy)+.5)/dim,id.z);
 let horDir=normalize(vec3f(d.x,.025,d.z));
 var col=vec3f(0.);
 if(d.y>=0.){
  col=min(sky(d),vec3f(6.));
 }else{
  let horCol=min(sky(horDir),vec3f(4.));
  let sunBounce=.35+.45*max(0.,dot(horDir,U.sun.xyz));
  let warmG=mix(U.ambCol.rgb*.54,U.grass.rgb*.28*U.sunCol.rgb+U.skyHor.rgb*.26,sunBounce);
  let nightG=U.ambCol.rgb*.75+vec3f(.04,.022,.015);
  col=mix(horCol*.78,select(warmG,nightG,U.wx.y==3.),smoothstep(0.,-.55,d.y));
 }
 textureStore(outCube,id.xy,id.z,vec4f(col,1.));
}`
const iblPrefilter=cubeDirWGSL+/*wgsl*/`
struct IblParams{rough:f32,size:f32,p0:f32,p1:f32};
@group(0) @binding(0) var<uniform> P:IblParams;
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var srcCube:texture_cube<f32>;
@group(0) @binding(3) var dstCube:texture_storage_2d_array<rgba16float,write>;
fn radicalInv(bitsIn:u32)->f32{
 var b=bitsIn;
 b=(b<<16u)|(b>>16u);
 b=((b&0x55555555u)<<1u)|((b&0xAAAAAAAAu)>>1u);
 b=((b&0x33333333u)<<2u)|((b&0xCCCCCCCCu)>>2u);
 b=((b&0x0F0F0F0Fu)<<4u)|((b&0xF0F0F0F0u)>>4u);
 b=((b&0x00FF00FFu)<<8u)|((b&0xFF00FF00u)>>8u);
 return f32(b)*2.3283064365386963e-10;
}
fn sampleGGX(xi:vec2f,N:vec3f,rough:f32)->vec3f{
 let a=rough*rough;
 let phi=6.2831853*xi.x;
 let cosT=sqrt((1.-xi.y)/(1.+(a*a-1.)*xi.y));
 let sinT=sqrt(max(0.,1.-cosT*cosT));
 let H=vec3f(cos(phi)*sinT,sin(phi)*sinT,cosT);
 let up=select(vec3f(1.,0.,0.),vec3f(0.,0.,1.),abs(N.z)<.999);
 let T=normalize(cross(up,N));
 let B=cross(N,T);
 return normalize(T*H.x+B*H.y+N*H.z);
}
@compute @workgroup_size(8,8,1) fn cs(@builtin(global_invocation_id) id:vec3u){
 let dim=u32(P.size);
 if(id.x>=dim||id.y>=dim||id.z>=6u){return;}
 let N=cubeDir((vec2f(id.xy)+.5)/P.size,id.z);
 var acc=vec3f(0.);var wSum=0.;
 let nSamp=IBLSAMP;
 for(var i=0u;i<nSamp;i++){
  let xi=vec2f(f32(i)/f32(nSamp),radicalInv(i));
  let H=sampleGGX(xi,N,P.rough);
  let L=normalize(2.*dot(N,H)*H-N);
  let ndl=max(0.,dot(N,L));
  if(ndl>0.){
   acc+=textureSampleLevel(srcCube,samp,L,0.).rgb*ndl;
   wSum+=ndl;
  }
 }
 textureStore(dstCube,id.xy,id.z,vec4f(acc/max(wSum,.0001),1.));
}`
const scene=common+light+dome+groundsLib+/*wgsl*/`
@group(0) @binding(5) var ambient:texture_3d<f32>;
@group(0) @binding(7) var closeShadow:texture_depth_2d;
@group(0) @binding(13) var envCube:texture_cube<f32>;
struct VIn{@builtin(instance_index) k:u32,@location(0) p:vec3f,@location(1) n:vec4f,@location(2) obj:vec4f};
// Distance inside the gravel shoulder. The road meets the first city street.
fn avenue(z:f32)->f32{
 return .21*z*smoothstep(68.,110.,-z)*(1.-smoothstep(176.,232.,-z));
}
fn drive(p:vec2f)->f32{
 let width=2.5+smoothstep(6.,70.,-p.y);
 return min(min(-p.y-6.,232.+p.y),width-abs(p.x-avenue(p.y)));
}
// Signed centreline distance, lateral offset and half width in metres.
fn canalAt(p:vec2f)->vec3f{return vec3f(p.y+536.,p.x+96.,15.);}
fn bed(c:vec3f)->bool{return c.x>=-1664.&&c.x<=8000.&&abs(c.y)<18.5;}
struct Out{@builtin(position) clip:vec4f,@location(0) p:vec3f,@location(1) n:vec3f,@location(2) @interpolate(flat) id:u32,@location(3) tint:f32,@location(4) bay:vec2f};
fn world(i:VIn)->Out{
 let tag=round(i.n.w*127.);
 var id=u32(abs(tag));
 var p=i.p;
 // Collapse the marked groves in ch1, including their shadow geometry.
 if(tag>=64.){
  id-=64u;
  if(U.wx.y==0.){p=vec3f(0.);}
 }
 var norm=i.n.xyz;
 var bay=vec2f(-1.);
  if(tag<0.){
  // towerBody stores the dominant axis and its sign in the low two bits.
  let code=u32(-1.-tag);
  let major=sqrt(max(0.,1.-dot(norm.xy,norm.xy)))*select(1.,-1.,(code&1u)!=0u);
  bay=vec2f(f32(code>>2u),round(norm.z*127.));
  norm=select(vec3f(major,norm.y,norm.x),vec3f(norm.xy,major),(code&2u)!=0u);
  id=select(select(13u,15u,U.wx.y==2.),16u,U.wx.y>=3.);
 }
 var tint=0.;
 if(id>=3u&&id<=7u){
  let a=dot(i.obj.xz,vec2f(17.,61.));
  let rot=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
  let seed=fract(a*.154);
  tint=clamp(p.y*2.8,0.,1.);
  if(id==4u||id==6u){
   tint=select(1.,0.,id==6u);
   id=30u+u32(seed*20.);
  }
  if(id!=7u){let tw=U.cam.w;let sw=p.y*p.y;let w2=sin(a+tw*3.1+i.obj.x*.7);p.x+=sw*(.16*sin(dot(i.obj.xz,vec2f(.52,.31))-tw*1.85)+.065*w2+.028*sin(dot(i.obj.xz,vec2f(-1.3,1.7))+tw*5.4));p.z+=sw*(.085*cos(dot(i.obj.xz,vec2f(.44,-.37))-tw*1.6)+.032*w2);}
  let xz=rot*p.xz;
  p=i.obj.xyz+vec3f(xz.x,p.y*(.78+seed*.43),xz.y)*i.obj.w*(1.-smoothstep(38.*U.res.z,58.*U.res.z,distance(i.obj.xyz,U.cam.xyz)));
  let nn=rot*norm.xz;norm=vec3f(nn.x,norm.y,nn.y);
 }else if(id==8u||id==10u){
  let t=(p.y-22.)*.05;
  let giant=U.wx.y==4.;
  let tw=U.cam.w;
  if(giant){
   if(id==10u){
    let ph=dot(p,vec3f(.31,.19,.47));
    let ht=clamp((p.y-102.)/88.,0.,1.);
    p+=vec3f(.18*sin(p.z*.27+tw*1.55)+.09*sin(ph*1.4+tw*2.9),.06*sin(ph*2.1-tw*3.7),.11*cos(p.x*.33-tw*1.35)+.05*sin(p.y*.9+tw*4.3));
    tint=clamp(.32+.68*ht+.22*sin(atan2(p.z,p.x)*3.+(p.y-22.)*.125+11.),0.,1.);
   }
  }else{
   let gw=1.+.44*(U.wx.z-1.);
   p.x*=gw;p.z*=gw;
   p.y=22.+20.*U.wx.z*t;
   if(id==8u){norm.y*=gw/U.wx.z;}
   if(id==10u){let ph=dot(p,vec3f(1.7,2.3,1.3));p+=vec3f(.054*sin(p.z*1.25+tw*1.75)+.028*sin(ph+tw*3.4),.020*sin(ph*1.8-tw*4.9),.036*cos(p.x*1.5-tw*1.45)+.018*sin(ph*1.3+tw*4.1));tint=t;}
  }
 }else if(id==52u){
  let tail=clamp(length(p.xz-vec2f(3.8,5.2))-.28,0.,1.55);
  let wv=tail*tail;
  let ph=U.cam.w*3.4-tail*5.2;
  p.y+=wv*(.085*sin(ph)+.032*sin(ph*2.1+1.3));
  p.z+=wv*(.105*cos(ph*.85)+.038*sin(ph*1.7));
  tint=tail;
 }
 if(id==3u){
  if(U.wx.y==4.&&length(i.obj.xz)<19.5){p=vec3f(0.,20.,0.);}
  if((U.wx.y==2.||U.wx.y==3.||U.wx.y==4.)&&drive(i.obj.xz)>.05){p=i.obj.xyz-vec3f(0,1,0);}
 }
 if(U.wx.y==0.&&id==2u){
  let c=canalAt(p.xz);
  // Flatten the district and the lots beyond its door. Open the southern pass to Maria.
  let uDist=length(vec2f(p.x-34.,max(0.,p.z+416.)))-240.;
  let district=1.-smoothstep(4.,42.,max(-536.-p.z,uDist));
  let farm=(1.-smoothstep(57.,79.,abs(p.x-34.)))*(1.-smoothstep(-135.,-88.,p.z));
  let flat=max(max(farm,district),1.-smoothstep(19.,40.,abs(c.y)));
  if(p.y> -0.5){
   p.y=mix(p.y,-.09,flat);
   norm=normalize(mix(norm,vec3f(0.,1.,0.),flat));
   if(p.z>1000.){p.y=mix(-.45,p.y,smoothstep(530.,1360.,abs(p.x)));}
  }
 }
 let q=p-U.cam.xyz;
 return Out(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p,norm,id,tint,bay);
}
@vertex fn vs(i:VIn)->Out{return world(i);}
@vertex fn shadowVS(i:VIn)->Out{
 var o=world(i);
 let a=lightuv(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;
}
@vertex fn closeShadowVS(i:VIn)->Out{
 var o=world(i);
 let a=fieldLightUV(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;
}
@fragment fn shadowFS(i:Out){
 if(U.wx.y==0.&&(i.id==2u||i.id==24u)&&bed(canalAt(i.p.xz))){discard;}
}
@fragment fn back(i:Screen)->@location(0) vec4f{return vec4f(sky(normalize(ray(i.uv))),1.);}
fn vogelDisk(k:u32,n:u32,phi:f32)->vec2f{
 let r=sqrt((f32(k)+.5)/f32(n));let th=f32(k)*2.39996323+phi;
 return vec2f(cos(th),sin(th))*r;
}
fn sampleVogel(texS:texture_depth_2d,l:vec3f,radPx:f32,taps:u32,phi:f32,zBias:f32)->f32{
 let rad=radPx/vec2f(textureDimensions(texS));
 var v=0.;
 for(var k=0u;k<taps;k++){v+=textureSampleCompareLevel(texS,comp,l.xy+vogelDisk(k,taps,phi)*rad,l.z-zBias);}
 return v/f32(taps);
}
fn vis(p:vec3f,n:vec3f,fragXY:vec2f)->f32{
 let slope=clamp(1.-max(0.,dot(n,U.sun.xyz)),0.,1.);
 let phi=ign(fragXY)*6.2831853;
 let taps=select(8u,9u,PCF);
 let q=fieldLightUV(p+n*(.035+.10*slope)+U.sun.xyz*.015);
 let edge=max(abs(q.x-.5),max(abs(q.y-.5),abs(q.z-.5)));
 let zC=.00010+.00028*slope;
 if(edge<.465){return sampleVogel(closeShadow,q,1.5,taps,phi,zC);}
 let l=lightuv(p+n*(.12+.32*slope)+U.sun.xyz*.04);
 let w=select(sampleVogel(shadow,l,1.45,taps,phi,.00012+.00032*slope),1.,any(abs(l-.5)>vec3f(.499)));
 if(edge>.498){return w;}
 return mix(sampleVogel(closeShadow,q,1.5,taps,phi,zC),w,smoothstep(.465,.498,edge));
}
fn h21(p:vec2f)->f32{return fract(sin(dot(p,vec2f(12.9898,78.233)))*43758.5453);}
// Branchless 2-fetch rotated biplanar projection (dominant + median axes, n^4 blend).
fn triMap(p:vec3f,n:vec3f)->vec4f{
 let an=abs(n);
 let basis=mat2x2f(.869,-.494,.494,.869);
 let ma=select(select(2u,1u,an.y>=an.z),select(2u,0u,an.x>=an.z),an.x>=an.y);
 let mi=select(select(2u,1u,an.y<an.z),select(2u,0u,an.x<an.z),an.x<an.y);
 let me=3u-ma-mi;
 let uvA=select(select(basis*p.xy+.61,basis*p.xz+.36,ma==1u),basis*p.zy,ma==0u);
 let uvB=select(select(basis*p.xy+.61,basis*p.xz+.36,me==1u),basis*p.zy,me==0u);
 let wA=select(select(an.z,an.y,ma==1u),an.x,ma==0u);
 let wB=select(select(an.z,an.y,me==1u),an.x,me==0u);
 let w2=vec2f(wA,wB)*vec2f(wA,wB);let w=w2*w2;
 return (map(uvA)*w.x+map(uvB)*w.y)/max(w.x+w.y,.0001);
}
fn perturbBump(p:vec3f,nBase:vec3f,h:f32,strength:f32)->vec3f{
 let dPdx=dpdx(p);let dPdy=dpdy(p);
 let r1=cross(dPdy,nBase);let r2=cross(nBase,dPdx);
 let detN=dot(dPdx,r1);
 let slope=dpdx(h)*r1+dpdy(h)*r2;
 if(abs(detN)>1e-5&&strength>.001){
  let sGrad=slope*sign(detN)*inverseSqrt(detN*detN+.18*dot(slope,slope)+1e-10);
  return normalize(nBase-sGrad*strength);
 }
 return nBase;
}
fn pbrLight(albedo:vec3f,n:vec3f,viewDir:vec3f,l:vec3f,roughIn:f32,metal:f32,occ:f32,directIn:f32,sunShad:f32,cel:f32,celW:f32,lift:f32,ch:f32,specVar:f32)->vec3f{
 let r=clamp(roughIn,.06,1.);
 let a=r*r;let a2=clamp(a*a+specVar,.0036,1.);
 let ndl=max(0.,dot(n,l));
 let ndv=max(.001,dot(n,viewDir));
 let h=normalize(l+viewDir);
 let ndh=max(0.,dot(n,h));
 let vdh=max(0.,dot(viewDir,h));
 let f0=mix(vec3f(.04),albedo,metal);
 let fres=f0+(1.-f0)*pow(clamp(1.-vdh,0.,1.),5.);
 let denom=ndh*ndh*(a2-1.)+1.;
 let D=a2/(3.1415926*denom*denom+.0001);
 let k=(r+1.)*(r+1.)*.125;
 let geoG=(ndv/(ndv*(1.-k)+k))*(ndl/(ndl*(1.-k)+k));
 let spec=D*geoG*fres/(4.*ndv*ndl+.001);
 let kD=(1.-fres)*(1.-metal);
 let rawLit=directIn*sunShad;
 let celBand=smoothstep(.16-celW*.35,.16+celW*.65,rawLit)*.66+smoothstep(.58-celW*.35,.58+celW*.65,rawLit)*.34;
 let effLit=mix(rawLit,celBand,cel);
 let direct=(kD*albedo*effLit+spec*(ndl*sunShad)*mix(1.,.55,cel))*U.sunCol.rgb;
 let coolTint=mix(vec3f(1.),vec3f(.84,.95,1.18),cel*(1.-celBand)*select(1.,.25,ch==3.));
 let shadowLift=1.+lift*.35*select(1.,.2,ch==3.);
 let bounce=max(0.,dot(n,normalize(vec3f(-l.x,.28,-l.z))))*U.sunCol.rgb*.045;
 let cubeDiff=textureSampleLevel(envCube,samp,n,4.).rgb;
 let ambDiff=mix(U.ambCol.rgb*(.67+.28*n.y),cubeDiff*.85,.38);
 let envF=f0+(max(vec3f(1.-r),f0)-f0)*pow(clamp(1.-ndv,0.,1.),5.);
 let specIBL=textureSampleLevel(envCube,samp,reflect(-viewDir,n),r*4.).rgb*envF*mix(.62,.10,r);
 let indirect=albedo*(1.-metal)*(ambDiff*coolTint*shadowLift+bounce)*occ+specIBL*occ;
 return direct+indirect;
}
fn surface(i:Out)->vec4f{
 let id=select(i.id,2u,i.id==25u&&U.wx.y==0.);let p=i.p;let n=normalize(i.n);let d=distance(p,U.cam.xyz);let ch=U.wx.y;
 if(id==51u){
  let mFog=mix(U.fogCol.rgb,U.skyHor.rgb,.52);
  return vec4f(mix(mFog,vec3f(.09,.155,.22),.38*(1.-.45*smoothstep(1600.,6500.,abs(p.x)))),1.);
 }
 let v=normalize(U.cam.xyz-p);
 let a=map(p.xz*.043);var g=map(p.xz*.38);
 let uv=vec2f(select(p.x,p.z,abs(n.x)>abs(n.z)),p.y);
 let nH=length(n.xz);
 let angFace=nH>.05&&min(abs(n.x),abs(n.z))>.15*nH;
 let uvH=select(uv.x,dot(p.xz,vec2f(-n.z,n.x)/max(.001,nH)),angFace);
 let uvF=vec2f(uvH,p.y);
 var b=map(uv*.13);
 if(id==8u||id==9u||(id>=17u&&id<=23u)||(id==24u&&ch>=3.)){
  b=triMap(p*.13,n);
  g=triMap(p*.38,n);
 }
 var col=U.grass.rgb;
 var ao=.94;
 var glow=vec3f(0.);
 var rough=.86;
 var metal=0.;
 var bumpH=.5;
 var bumpStr=0.;
 var groundWet=0.;
 let g3=groundGrain3(p.xz,d);
 let tr=groundTrackAt(p.xz);
 let r=length(p.xz);
 let facing=max(0.,dot(n,U.sun.xyz));
 var direct=facing;
 let texFade=smoothstep(65.,260.,d);
 let cityFade=smoothstep(180.,560.,d);
 let gDetail=mix(g.b,.5,texFade);
 if(ch==0.){
  let cnD=canalAt(p.xz);
  if((i.id==2u||id==24u)&&bed(cnD)){discard;}
 }
 var value=1.;
 let ruinFloor=ch==4.&&(id<=3u||((id==24u||id==16u)&&n.y>.65));
 if(ruinFloor||(ch==4.&&(id==24u||id==7u))){
  // Use a local orthonormal basis on inclined stone. Keep the ground in XZ.
  let across=vec3f(-n.z,0.,n.x)/max(.001,nH);
  let slab=vec2f(dot(p,across),dot(p,cross(across,n)));
  let planeUV=select(select(uvF,p.xz,ruinFloor),slab,(id==24u||id==16u)&&nH>.01);
  let rotUV=vec2f(planeUV.x*.8-planeUV.y*.6,planeUV.x*.6+planeUV.y*.8);
  // Multi-octave rotated domain warp hides repetition across macro and aerial views.
  let warp=map(planeUV*.0037);
  let warp2=map(rotUV*.0113+warp.rg*1.4);
  let midFade=smoothstep(75.,240.,d);
  let stoneNear=map(planeUV*.13+warp.rg*2.3+warp2.rg*.65);
  let stoneFar=map(rotUV*.031+warp.rg*1.9);
  let stone=mix(stoneNear,stoneFar,midFade*.65);
  let spallRaw=map(planeUV*.42+.35*stoneNear.rg);
  let spall=mix(spallRaw,vec4f(.46,.46,.46,.5),texFade);
  let crack=(1.-smoothstep(0.,.065,spall.a))*(1.-texFade);
  col=mix(vec3f(.44,.43,.40),vec3f(.31,.30,.27),stone.r)*(.60+.46*spall.g+.24*gDetail)*(1.-.38*crack);
  let macroPatch=map(rotUV*.019+warp.rg*1.7);
  let moss=smoothstep(.54,.86,mix(stone.g,macroPatch.g,.45)+.26*(warp2.r-.5)+.14*spall.b+.23*(warp.r-.5));
  var cover=moss;
  if(!ruinFloor){
   let bF=map(planeUV*.13);
   let slabGrain=map(planeUV*.62+bF.rg*.35);
   let hairline=(1.-smoothstep(0.,.055,slabGrain.a))*(1.-smoothstep(22.,85.,d));
   col*=1.-.18*hairline;
   let topFace=smoothstep(.15,.72,n.y);
   cover=max(moss*topFace,smoothstep(.64,.88,bF.g+.30*(warp2.r-.5))*(1.-topFace)*.52);
   if(id==24u&&r<75.){
    let damp=1.-smoothstep(21.85,23.2,p.y);
    col*=1.-.22*damp;ao*=1.-.28*damp;
   }
  }
  col=mix(col,vec3f(.092,.162,.062)*(.74+.48*gDetail),cover);
  bumpH=stone.r*.45+spall.g*.35+g3.r*.20-crack*.35;
  bumpStr=mix(.11,.02,texFade);
  rough=mix(.84,.64,cover*.5+g3.a*.3);
  if(ruinFloor){groundWet=.34;}
  if(id==7u){ao*=.52+.48*smoothstep(0.,.55,i.tint);}
  if(id==3u){ao*=.32+.95*i.tint;direct=.3+.59*facing;bumpStr=0.;}
 }else if(id<=3u){
  let mottle=map(p.xz*.008);
  let aFar=mix(a.r,.5,smoothstep(180.,520.,d));
  value=.42+.65*aFar+.24*gDetail+.35*(mottle.r-.5);
  col=mix(col*.46,col*vec3f(1.38,1.15,.74),smoothstep(.31,.69,aFar+.32*(mottle.g-.5)))*value;
  if(id==2u){
    col*=.76+.38*map(p.xz*.003).r;
    if(ch<2.){
     let warp=map(p.xz*.0017);
     col*=.76+.42*map(p.xz*.0051+warp.rg*.38).g;
     if(ch==0.){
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
    }
   }
  if(id==1u){
   if(ch<2.){
    let grain=map(p.xz*.073+a.rg*.19);
    let dots=fract(sin(dot(floor(p.xz*9.),vec2f(17.83,21.59)))*4453.);
    let carpet=smoothstep(.32,.66,grain.r+.26*(a.r-.5))*smoothstep(.52,.89,dots)*(.5+.5*g.b)*(1.-smoothstep(42.,57.,r));
    col=mix(col,mix(vec3f(.037,.059,.57),vec3f(.77,.63,.12),smoothstep(.54,.66,g.r)),carpet*smoothstep(22.,48.,d)*select(.97,.12,ch==1.));
    col*=.74+.47*grain.b;
   }
   ao*=textureSampleLevel(ambient,samp,clamp((p+vec3f(80,4,80))/vec3f(160,32,160),vec3f(.01),vec3f(.99)),0.).r;
  }
  if(ch==0.&&(id==1u||id==2u)&&p.z> -230.&&p.z<0.){
   let t=max(0.,p.z+110.);
   let road=abs(p.x-34.+.004*t*t)/length(vec2f(1.,.008*t));
   col=mix(col,vec3f(.52,.45,.31)*value,(1.-smoothstep(2.3,4.1,road+a.g))*smoothstep(-230.,-200.,p.z)*(1.-smoothstep(-72.,-22.,p.z)));
  }
  if(ch==2.){
   col*=vec3f(1.40,1.20,2.38);
   ao*=.72+.28*smoothstep(0.,.85,abs(r-12.6));
  }
  if(id==3u){ao*=.32+.95*i.tint;direct=.3+.59*facing;}
  ao*=.38+.62*smoothstep(1.,6.,r);
 }else if(id>=30u&&id<50u){
  col=vec3f(.052,.152,.90);
  if(id>=45u){col=vec3f(.44,.055,.68);}
  if(id>=47u){col=vec3f(1.,.82,.048);}
  if(id>=49u){col=vec3f(.94,.96,.84);}
  direct=.41+.58*facing;
  let throat=select(vec3f(.71,.75,1.),vec3f(.56,.64,.96),ch==0.);
  col=mix(throat,col,smoothstep(0.,.74,i.tint))*(.65+.66*b.b);
  glow=col*select(.104,.138,ch==0.);
 }else if(id==5u){col=vec3f(.96,.57,.08);}
 else if(id==8u||id==9u){
  let wood=select(p,(p-vec3f(0,22,0))*.25+vec3f(0,22,0),ch==4.);
  // Blend samples, never wrapped coordinates. Keep beams and ground roots planar.
  let trunk=select(0.,1.-smoothstep(4.75,7.25,length(wood.xz)),id==8u);
  let ty=max(0.,wood.y-22.);
  let gw=select(1.+.44*(U.wx.z-1.),1.,ch==4.);
  let czOff=select(-.22*ty*(gw/max(.1,U.wx.z)),0.,ch==4.);
  let cxOff=select(.19*sin(ty*.7/max(.1,U.wx.z))*gw,0.,ch==4.);
  let rel=wood.xz-vec2f(cxOff,czOff);
  let angUV=atan2(rel.x,rel.y);
  let uCyl=angUV*.15915494;
  let bend=map(wood.xz*.052+wood.y*.017);
  let barkUV=wood.xz+vec2f(.59*bend.g,.44*bend.r)+.077*sin(wood.y*1.4+wood.xz);
  let flareMix=select(0.,1.-smoothstep(23.,32.,wood.y),ch==4.);
  let veinBase=map(vec2f(uCyl*select(4.,6.,ch==4.)+sin(wood.y*.38+bend.g*2.2)*.03,wood.y*.11+bend.r*.18));
  let veinFlare=map(vec2f(uCyl*12.+sin(wood.y*.42+bend.g*2.2)*.02,wood.y*.20+bend.r*.14));
  let veinHero=mix(veinBase,veinFlare,flareMix*.65);
  let vein=mix(map(barkUV*.34),veinHero,trunk);
  let fineDist=select(smoothstep(8.,34.,d),smoothstep(60.,360.,d),ch==4.);
  let fineBark=mix(mix(map(barkUV*2.1).g,map(vec2f(uCyl*select(12.,18.,ch==4.),wood.y*.24)).g,trunk),.5,fineDist);
  let ridgeA=.5+.5*sin(angUV*26.+bend.g*7.+sin(wood.y*.9)*.8);
  let ridgeB=.5+.5*sin(angUV*48.+bend.r*9.+sin(wood.y*1.3)*.7);
  let ridge=mix(ridgeA,ridgeB,flareMix*.60);
  let collar=trunk*flareMix;
  let groove=smoothstep(.26,.74,ridge);
  let fissure=mix(1.-smoothstep(.03,.21,vein.a),mix(groove,1.-smoothstep(.04,.24,vein.a),.35*(1.-collar)),trunk);
  let bark=.34+.84*vein.g+.42*vein.b+.24*b.r-mix(.28,select(.22,.28,ch==4.),trunk)*fissure+(fineBark-.5)*select(.28,.38,ch==4.);
  let lines=mix(map(barkUV*.93+.083*vein.g),map(vec2f(uCyl*select(6.,12.,ch==4.)+.04*vein.g,wood.y*.16)),trunk);
  let ink=mix(smoothstep(.006,.074,lines.a),.78,trunk*mix(.62,1.,flareMix));
  col=mix(vec3f(.195,.141,.094),vec3f(.13,.17,.071),smoothstep(.58,.82,b.r+.13*n.y))*bark*(.33+1.12*lines.g)*(.73+.27*ink);
  if(ch==0.&&id==9u&&min(abs(p.z+176.),abs(p.z+536.))<4.&&p.x>28.&&p.x<40.&&p.y<13.){
   let plank=abs(fract(p.x*1.65)-.5);
   let pSeam=smoothstep(.40,.49,plank);
   col=vec3f(.34,.23,.14)*(.80+.36*b.g)*(1.-.55*pSeam);
   direct=.48+.52*facing;
   glow=col*.32;
  }
  if(trunk>0.){
   let collarMoss=trunk*(1.-smoothstep(22.1,23.8,wood.y))*smoothstep(.15,.72,n.y+.35*(b.g-.5));
   if(ch!=3.){col=mix(col,col*vec3f(.62,.92,.48),collarMoss*select(.42,.62,ch==4.));}
   ao*=1.-.15*trunk*fissure;
  }
  if(ch==4.){
   let hatchFade=1.-smoothstep(35.,115.,d);
   let h1=smoothstep(.36,.68,sin((wood.x*1.1+wood.z*1.1)*18.+wood.y*2.4+vein.g*6.)*.5+.5);
   let h2=smoothstep(.38,.70,sin((wood.x-wood.z)*14.-wood.y*9.5+lines.r*5.)*.5+.5);
   let hatch=mix(.54,1.,h1*.65+h2*.35);
   // Angular repeats close at the wrap. Long fibres replace cell outlines at the flare.
   let flow=uCyl*32.+.085*sin(wood.y*1.6+angUV*9.)+.16*(bend.g-.5);
   let fibre=map(vec2f(flow,wood.y*.085));
   let split=1.-smoothstep(.14,.42,fibre.r);
   let grain=.96+.70*(fibre.r-.5)+.48*(fibre.g-.5)-.34*split+.24*(fineBark-.5);
   col*=mix(mix(1.,hatch,hatchFade*.72),grain*(.91+.09*ridge),collar);
  }
  bumpH=bark*.42+vein.g*.38+fineBark*.20-fissure*.28;
  bumpStr=mix(.14,.02,fineDist);
  rough=mix(.90,.74,trunk*(1.-smoothstep(22.1,23.8,wood.y)));
  ao*=.42+.58*smoothstep(21.85,23.25,wood.y);
 }else if(id==10u||id==23u){
  var fleck=map((p.xz+p.y*vec2f(.46,1.))*.24);
  let microFade=smoothstep(6.,32.,d);
  var microLeaf=mix(map((p.xz+p.y*vec2f(.72,1.15))*1.35).r,.5,microFade);
  var midLeaf=.46;
  var leafFace=facing;
  if(id==23u){
   fleck=triMap(p*.24,n);
   microLeaf=mix(triMap(p*1.35,n).r,.5,microFade);
   midLeaf=mix(triMap(p*.52,n).g,.46,smoothstep(45.,260.,d));
   let gN=normalize(mix(n,vec3f(n.x*.6,max(.35,n.y+.45),n.z*.6),.48));
   leafFace=max(0.,dot(gN,U.sun.xyz));
  }else{
   let crownC=vec3f(0.,select(22.+11.5*U.wx.z,148.,ch==4.),0.);
   let crownN=normalize(p-crownC+vec3f(0.,2.4,0.));
   let softN=normalize(mix(n,crownN,U.style.x*.75));
   leafFace=max(0.,dot(softN,U.sun.xyz));
  }
  let litEdge=smoothstep(.45,.95,i.tint+n.y*.22);
  col=mix(vec3f(.022,.095,.068),U.grass.rgb*1.29,smoothstep(.27,.72,fleck.r+.16*n.y+(microLeaf-.5)*.30+select(0.,(midLeaf-.46)*.52,id==23u)));
  if(id==23u){col*=mix(vec3f(.86,.95,.82),vec3f(1.12,1.06,.86),map(p.xz*.015).r);}
  if(id==10u){col=mix(col,col*vec3f(1.08,1.18,.82),litEdge*(1.-microFade)*.28);}
  ao*=.63+.56*fleck.b+(.18*(microLeaf-.5)*(1.-microFade))+select(0.,(midLeaf-.46)*.34,id==23u);
  direct=.19+.76*leafFace+.24*max(0.,dot(-v,U.sun.xyz));
  if(id==10u){ao*=.62+.55*i.tint;}
  else if(ch==2.||ch==4.){ao*=.56+.44*smoothstep(21.95,22.45,p.y);}
 }else if(id==11u||id==12u){
  var angW=uvH*.38;
  var rowScale=.65;
  var wallUV=uvF;
  var walkR=p.z+536.;
  var onBridge=false;
  var onPortal=false;
  if(ch==0.){
   let relT=p.xz-vec2f(34.,-416.);
   let rT=length(relT);
   let cnP=canalAt(p.xz);
   let onArc=p.z>=-416.&&rT>205.&&rT<265.;
   let onLeg=p.z>-518.&&p.z<-416.&&abs(abs(p.x-34.)-240.)<18.;
   let fSign=select(-1.,1.,p.x>34.);
   let relF=p.xz-vec2f(34.+fSign*258.,-518.);
   let rF=length(relF);
   let onFillet=p.z>-535.&&p.z<=-518.&&rF>9.&&rF<28.;
   onBridge=abs(cnP.y)<34.&&p.y<6.5&&(p.y>-.05||abs(cnP.y)>19.8)&&min(abs(cnP.x),abs(cnP.x-321.74))>16.;
   let onPlinth=id==12u&&p.z>-165.&&p.y<3.0;
   onPortal=id==12u&&((abs(cnP.x)<4.4)||(abs(cnP.x-321.74)<13.5&&rT>237.&&rT<244.8))&&abs(cnP.y)<18.5&&p.y<9.34&&!(n.y>.75&&p.y<.2);
   if(onBridge){
    angW=uv.x*.52;
    rowScale=1.25;
    wallUV=uv*2.2;
   }else if(onPlinth){
    angW=uvH*.72;
    rowScale=1.55;
    wallUV=uvF*2.5;
   }else if(onArc){
    let arcS=atan2(relT.x,relT.y)*240.;
    let radDir=relT/max(1.,rT);
    let horiz=select(rT,arcS,n.y>.75||abs(dot(n.xz,radDir))>.55);
    angW=horiz*.103;
    rowScale=.19;
    wallUV=vec2f(horiz,p.y);
    walkR=rT;
   }else if(onLeg){
    let legR=abs(p.x-34.);
    let horiz=select(legR,p.z,n.y>.75||abs(n.x)>.55);
    angW=horiz*.103;
    rowScale=.19;
    wallUV=vec2f(horiz,p.y);
    walkR=legR;
   }else if(onFillet){
    let arcF=atan2(-relF.y,abs(relF.x))*18.;
    let radF=relF/max(1.,rF);
    let horiz=select(258.-rF,arcF,n.y>.75||abs(dot(n.xz,radF))>.55);
    angW=horiz*.103;
    rowScale=.19;
    wallUV=vec2f(horiz,p.y);
    walkR=258.-rF;
   }else{
    angW=uv.x*.103;
    rowScale=.19;
    wallUV=uv;
    walkR=p.z+536.;
   }
  }
  if(n.y>.75){
   wallUV=select(p.xz,vec2f(wallUV.x,walkR),ch==0.&&!onBridge);
  }
  let bw=map(wallUV*.13);
  let rowW=floor(p.y*rowScale);
  let bond=select(0.,.5,(u32(max(0.,rowW))&1u)==1u);
  let q=abs(fract(vec2f(angW+bond,p.y*rowScale))-.5);
  let fwW=fwidth(vec2f(angW,p.y*rowScale));
  let grime=map(wallUV*vec2f(.092,.016)+.066*bw.g);
  let dripFade=smoothstep(65.,220.,d);
  let fineC=mix(map(wallUV*vec2f(.55,.45)).b,.5,dripFade);
  let blockTone=select(1.03,.92,id==12u);
  let panelId=h21(vec2f(floor(angW+bond),rowW));
  col=vec3f(.33,.36,.38)*blockTone*(.93+.14*panelId)*(.15+.52*bw.r+.78*grime.g+.32*grime.b+(fineC-.5)*.16);
  if(n.y>.75){
   let wkUV=select(select(p.xz*.36,p.xz*.72,onBridge),vec2f(angW*2.,walkR*.45),ch==0.&&!onBridge);
   let fwWk=fwidth(wkUV);
   let wk=abs(fract(wkUV)-.5);
   let wSeam=max(smoothstep(.45,.495,wk.x)/(1.+fwWk.x*5.),smoothstep(.45,.495,wk.y)/(1.+fwWk.y*5.));
   col*=1.-select(.24,.38,ch==0.)*wSeam*(1.-dripFade*.55);
   if(ch==0.&&!onBridge){
    col=mix(col,col*vec3f(.82,.88,.76),smoothstep(.45,.78,grime.r+.25*(fineC-.5))*.32);
   }
  }else{
   let seamX=smoothstep(.472,.5,q.x)/(1.+fwW.x*5.);
   let seamY=smoothstep(.472,.5,q.y)/(1.+fwW.y*5.);
   let seam=max(seamX,seamY);
   let bevel=smoothstep(.435,.472,q.y)*(1.-seam)/(1.+fwW.y*4.);
   col*=1.-.54*seam;
   col*=1.-.10*smoothstep(.44,.48,q.y)/(1.+fwW.y*4.)+.06*bevel*(1.-dripFade);
   var wRough=.85;
   if(ch==0.&&!onBridge){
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
   bumpH=bw.r*.42+grime.g*.32+fineC*.26-seam*.65+bevel*.18;
   bumpStr=mix(.115,.02,dripFade);
   rough=wRough;
  }
  ao*=.52+.48*smoothstep(9.,36.,p.y+grime.r*12.);
  if(onPortal){
   let vSeam=max(smoothstep(.45,.5,q.x)/(1.+fwW.x*5.),smoothstep(.45,.5,q.y)/(1.+fwW.y*5.));
   col=vec3f(.44,.47,.47)*(.86+.18*bw.r+.10*grime.g)*(1.-.18*vSeam);
   ao=.86;
   direct=.42+.58*facing;
  }
  if(ch==2.&&id==12u){ao*=.58+.42*smoothstep(21.95,22.38,p.y);}
 }else if((id>=13u&&id<=16u)||id==50u){
  let isKeep=ch<=1.&&id==15u;
  let winFreq=select(select(select(vec2f(.72,.48),vec2f(.58,.38),ch==2.),vec2f(.56,.42),id==16u),vec2f(.24,.16),isKeep);
  let fitted=i.bay.x>=0.;
  let winCoord=select(uvF*winFreq,i.bay,fitted);
  let fwWin=fwidth(winCoord);
  let aaFade=1./(1.+max(fwWin.x,fwWin.y)*3.2);
  let q=abs(fract(winCoord)-.5);
  let w=select(select(.21,.34,id==16u),.105,isKeep);
  let glass=(1.-smoothstep(w-.025,w,q.x))*(1.-smoothstep(.26,.29,q.y));
  let trim=1.-smoothstep(.0,.037,min(q.x,q.y));
  let onKeep=length(p.xz-vec2f(66.,-376.))<26.;
  let onGate=ch==0.&&abs(p.x-34.)<14.&&min(abs(p.z+176.),abs(p.z+536.))<10.;
  let lotCell=select(floor(vec2f((p.x-34.)/9.,(p.z+531.)/10.)),floor(vec2f((p.x-34.)/15.,(-544.5-p.z)/15.)),p.z<=-536.);
  let lotSeed=select(select(lotCell,vec2f(3.,17.),onGate),vec2f(66.,376.),onKeep);
  let lotRaw=h21(lotSeed);
  let lotH=select(lotRaw,a.r,angFace||(ch==0.&&p.z>-170.));
  let lotW=fract(lotH*17.31+.37);
  let bF=map(select(uvF,p.xz,n.y>.75&&id!=14u)*.13);
  let pl=mix(vec3f(.68,.61,.50),vec3f(.56,.50,.43),lotW);
  col=select(vec3f(.63,.55,.46),pl,id==13u&&ch<=1.)*(.54+.60*bF.g+.16*bF.b)*select(1.,.86+.26*lotH,ch==1.||ch==2.);
  if(id==14u||(ch<3.&&id==13u&&n.y>.75)){
   let tMix=clamp(lotH*.72+a.r*.28,0.,1.);
   let roofScale=select(1.65,1.15,ch==2.);
   let slopeSin=max(.36,sqrt(max(.01,1.-n.y*n.y)));
   let courseCoord=select(p.y/slopeSin,p.z,nH<.01)*roofScale;
   let colCoord=uvH*roofScale;
   let fwR=fwidth(vec2f(colCoord,courseCoord));
   let rCourse=abs(fract(courseCoord)-.5);
   let rCol=abs(fract(colCoord+floor(courseCoord)*.5)-.5);
   let diagFade=smoothstep(.04,.22,abs(abs(n.x)-abs(n.z))/max(.01,nH));
   let tileSeam=smoothstep(.40,.49,rCourse)*.75/(1.+fwR.y*4.5)+smoothstep(.42,.49,rCol)*.45*diagFade/(1.+fwR.x*4.5);
   let slateCoord=uvH*.95;
   let slateRib=smoothstep(.42,.49,abs(fract(slateCoord)-.5))*diagFade/(1.+fwidth(slateCoord)*4.5);
   let tileFade=1.-cityFade*.92;
   let roofVar=mix(1.,.90+.20*h21(floor(vec2f(colCoord,courseCoord))),tileFade*diagFade);
   let rMoss=smoothstep(.58,.86,bF.g+.24*(lotW-.5)+.14*(1.-n.y))*(1.-cityFade*.6);
   let terra=mix(mix(vec3f(.21,.068,.034),vec3f(.58,.20,.082),tMix),vec3f(.68,.33,.13),lotW*.55);
   let tile=mix(terra*(.70+.38*bF.b)*roofVar*(1.-.28*tileSeam*tileFade-.14*bF.r),vec3f(.14,.19,.07),rMoss*.42);
   let sB=mix(mix(vec3f(.17,.20,.26),vec3f(.34,.36,.39),tMix),vec3f(.47,.44,.40),lotW*.48);
   let euroRoof=mix(sB*(.72+.34*bF.b)*(1.-(.22*slateRib+.16*smoothstep(.42,.49,rCourse)/(1.+fwR.y*4.5))*tileFade),vec3f(.16,.21,.12),rMoss*.28);
   col=select(tile,euroRoof,ch==2.);
   bumpH=bF.b*.35-tileSeam*.65+rMoss*.12;
   bumpStr=mix(.085,.015,cityFade);
   rough=mix(.66,.88,rMoss+.25*bF.r);
  }else if(id==50u){
   let course=smoothstep(.455,.5,abs(fract(p.y*1.15)-.5))*aaFade*(1.-cityFade)*select(.10,.14,ch==2.);
   col*=1.-course;
  }else if(n.y>.75&&ch==2.&&id==15u){
   col*=.76+.28*gDetail+.10*bF.r;
  }else if(n.y>.75&&ch==3.&&id==16u){
   col*=mix(.32,.48,bF.r)*(.65+.35*gDetail);
  }else if(n.y<.75){
   if(id==16u){
    col*=.42+.52*bF.r;
    if(ch==4.){col*=.86+.26*gDetail;col*=1.-.16*(1.-smoothstep(.35,.65,bF.a));}
   }
   let fc=fract(winCoord)-.5;
   let course=smoothstep(.455,.5,abs(fract(select(p.y,winCoord.y/.42,fitted)*1.15)-.5))*aaFade*(1.-cityFade)*select(.10,.14,ch==2.);
   col*=1.-course;
   col*=1.-mix(.36,.12,cityFade)*aaFade*smoothstep(.43,.48,q.y);
   let frame=(1.-smoothstep(w+.01,w+.06,q.x))*(1.-smoothstep(.305,.35,q.y));
   var tb=0.;
   if(id==13u&&ch<=1.&&!onKeep){
    let bm=max(smoothstep(.43,.475,q.y),smoothstep(.435,.48,q.x));
    let br=(1.-smoothstep(.042,.072,abs(abs(fc.x)-abs(fc.y))))*(1.-frame)*step(.38,fract(lotH*9.3+floor(winCoord.x)*.37));
    tb=clamp(bm+br*.82,0.,1.)*aaFade*(1.-cityFade*.85);
    col=mix(col,vec3f(.15,.10,.065)*(.82+.36*bF.r),tb);
   }
   let rc=frame*(1.-glass)*(smoothstep(.16,.30,fc.y)*.42+.32);
   col*=1.-mix(select(.38,.44,ch==2.),.12,cityFade)*aaFade*(frame*.65+rc*.55);
   if(ch==2.||ch==1.){
    let ledge=smoothstep(.42,.47,q.y);
    let sill=(1.-smoothstep(w+.02,w+.06,q.x))*smoothstep(.275,.315,q.y)*(1.-smoothstep(.315,.365,q.y));
    col*=mix(1.,select(1.09,1.16,ch==2.),ledge*aaFade*(1.-cityFade)*.82);
    col=mix(col,col*select(1.16,1.30,ch==2.),sill*aaFade*(1.-cityFade)*.78);
   }
   let mullion=select(0.,(1.-smoothstep(.0,.022,q.x))+(1.-smoothstep(.0,.024,q.y)),ch==2.);
   let gMask=glass*select(.72,1.,ch>=2.)*aaFade*(1.-cityFade*.68);
   col*=1.-select(.14,.20,ch>=2.)*(1.-aaFade)*select(1.,.35,isKeep);
   let gFres=.06+.94*pow(clamp(1.-abs(dot(v,n)),0.,1.),4.);
   let wRefl=textureSampleLevel(envCube,samp,reflect(-v,n),1.2).rgb*gFres;
   col=mix(col,vec3f(.032,.050,.074)*(.54+.76*bF.g)+.14*(trim+mullion*.35)*aaFade*(1.-cityFade),gMask);
   bumpH=bF.g*.45-course*.5-frame*.32-gMask*.25+tb*.26;
   bumpStr=mix(.075,.012,cityFade);
   rough=mix(mix(.84,.72,tb),.14,gMask);
   if(ch==0.){ao*=.64+.36*smoothstep(0.,1.8,p.y);}
   let wLit=step(.68,h21(floor(winCoord)+lotSeed))*gMask*(1.-trim);
   let wA=select(select(.12,.38,ch==1.),.28,ch==2.);
   glow=(wRefl*.42*gMask+vec3f(.96,.60,.22)*wLit*wA)*select(1.,0.,ch>=3.);
   if(ch==3.){
    let fire=smoothstep(.68,.80,bF.r+.23*(bF.g-.5));
    glow=vec3f(3.,.53,.035)*fire*glass*aaFade*(1.-cityFade*.55);
   }
  }
 }else if(id==17u){
  col=vec3f(.035,.029,.023);
  if(ch==0.&&min(abs(p.z+176.),abs(p.z+536.))<4.5&&p.x>26.&&p.x<42.&&p.y<16.){col=vec3f(.24,.26,.28)*(.84+.30*g.b);direct=.54+.46*facing;}
  if(ch==4.){
   let rust=smoothstep(.35,.78,b.r+.25*(g.b-.5));
   col=mix(vec3f(.065,.055,.048),vec3f(.24,.095,.042),rust);
  }
  if(ch==2.){
   ao*=.56+.44*smoothstep(21.95,22.55,p.y);
   if(abs(r-14.)<.25){col=col*(.78+.43*b.g)+U.skyHor.rgb*(.009+.04*pow(max(0.,1.-abs(dot(n,v))),3.));}
  }
 }
 else if(id==18u){
  col=select(vec3f(.56,.49,.34),vec3f(.34,.37,.41),ch==3.)*(.88+.22*b.b);
  metal=.88;rough=.28;
 }
 else if(id==19u){col=vec3f(.94,.72,.36);glow=col*.81;rough=.35;}
 else if(id==20u){
  col=vec3f(.065,.096,.104)*(.90+.18*b.g);
  metal=.18;rough=.22;
  if(ch>=2.&&r<30.){ao*=.74+.26*smoothstep(20.8,22.5,p.y);}
 }
 else if(id==21u){
  col=vec3f(.14,.20,.25);
  metal=.06;rough=.10;
  if(ch>=2.&&r<30.){ao*=.78+.22*smoothstep(20.8,22.5,p.y);}
 }
 else if(id==22u){
  col=select(vec3f(.29,.29,.18),vec3f(.13,.135,.095)*(.78+.38*b.r+.18*g.b),ch==3.);
  metal=.35;rough=.46;
  if(ch>=2.&&r<30.){ao*=.72+.28*smoothstep(20.8,22.8,p.y);}
 }
 else if(id==26u){
  let cn=canalAt(p.xz);let tW=U.cam.w;
  let wUV=vec2f(cn.y*.055,cn.x*.175);
  let wp=map(wUV*.6+vec2f(.01*tW,-.035*tW)).rg-.42;
  let w1=wUV+wp*.28+vec2f(0.,-.048*tW);let w2=wUV*2.3+wp*.18+vec2f(-.022*tW,-.09*tW);
  let eps=.045;
  let h0=map(w1).r*.62+map(w2).g*.38;
  let hx=map(w1+vec2f(eps,0.)).r*.62+map(w2+vec2f(eps*2.3,0.)).g*.38;
  let hz=map(w1+vec2f(0.,eps)).r*.62+map(w2+vec2f(0.,eps*2.3)).g*.38;
  let fine=map(vec2f(cn.y*.22,cn.x*.65)+vec2f(.03*tW,-.11*tW)).b-.42;
  let wn=normalize(vec3f((h0-hx)*2.5+fine*.12,1.,(h0-hz)*3.5+fine*.16));
  let bD=max(0.,cn.z-abs(cn.y));let dp=mix(.18,3.6,smoothstep(0.,6.5,bD));let ab=exp(-dp*vec3f(.82,.34,.18));
  let aD=min(abs(cn.x),abs(cn.x-321.74));let aS=mix(.34,1.,smoothstep(2.,10.,aD));
  let cU=p.xz*.28+wn.xz*dp*.45;let c1=map(cU+vec2f(.03*tW,-.045*tW));let c2=map(cU*1.45+vec2f(-.028*tW,-.065*tW));
  let cs=pow(clamp(1.-abs(c1.r-c2.g)*2.6,0.,1.),4.)*(1.-smoothstep(40.,165.,d))*aS;
  let bd=vec3f(.24,.21,.16)*(.74+.36*c1.b)+U.sunCol.rgb*cs*.45;
  let body=mix(vec3f(.018,.066,.116)*(U.skyHor.rgb*.58+U.sunCol.rgb*.22*aS),bd*(.44+.56*aS),ab);
  let fr=clamp(.02+.98*pow(clamp(1.-max(.001,dot(wn,v)),0.,1.),5.),.02,.90);
  let rW=reflect(-v,wn);let iblR=textureSampleLevel(envCube,samp,vec3f(rW.x,max(.02,rW.y),rW.z),.6).rgb;
  let rf=mix(mix(vec3f(.48,.70,.90),vec3f(.16,.38,.66),clamp(v.y*1.35+.2*wn.z,0.,1.)),iblR,.74)*mix(.46,1.,smoothstep(0.,4.5,bD))*aS;
  let dB=min(min(abs(cn.x-54.),abs(cn.x-126.)),min(abs(cn.x-196.),abs(cn.x-266.)));
  let pB=max(dB-4.1,min(abs(abs(cn.y)-5.),abs(abs(cn.y)-15.))-.85);
  let fT=smoothstep(.28,.74,h0+fine*.42);
  let fm=clamp(((1.-smoothstep(0.,1.35,bD))*.62+(1.-smoothstep(-.1,1.45,pB))*.95+(1.-smoothstep(2.5,6.2,aD))*smoothstep(.4,1.,abs(cn.y)/cn.z)*.58)*fT*(1.-smoothstep(140.,320.,d)),0.,1.);
  let hS=normalize(U.sun.xyz+v);let gl=(pow(max(0.,dot(wn,hS)),220.)*1.45+pow(max(0.,dot(wn,hS)),34.)*.28)*aS*(1.-fm*.75);
  let wC=mix(body,rf,clamp(fr*.85+.12,.12,.86)*(1.-fm*.72))+(U.skyHor.rgb*.62+U.sunCol.rgb*.34*aS)*fm*.55+U.sunCol.rgb*gl;
  let hW=1.-exp(-mix(1.,.18,smoothstep(100.,470.,U.cam.y))*U.effect.z*max(0.,d-6.)*(.36+.64*smoothstep(15.,100.,d)));
  let fW=mix(U.fogCol.rgb,U.skyHor.rgb,.70*smoothstep(2100.,6600.,length(p.xz-vec2f(0.,-700.))));
  return vec4f(mix(wC,fW,max(hW,smoothstep(1400.,3700.,abs(p.z)))),1.);
 }else if(id==27u){
  let bCoord=uvH*2.4;
  let seam=smoothstep(.43,.5,abs(fract(bCoord)-.5))/(1.+fwidth(bCoord)*4.5)*(1.-cityFade*.8);
  let hoop=smoothstep(.44,.49,abs(fract(p.y*.38)-.5))*(1.-cityFade*.75);
  let stain=1.-smoothstep(0.,3.5,p.y);
  let bF=map(uvF*.13);
  col=mix(vec3f(.72,.69,.63)*(.84+.20*bF.g+.08*gDetail)*(1.-.16*seam-.14*stain),vec3f(.19,.13,.08),hoop*.78);
  bumpH=bF.g*.35-seam*.3+hoop*.32;bumpStr=mix(.06,.01,cityFade);
 }else if(id==28u){
  let wUV=vec2f(uvH,p.y)*3.2;
  let fwS=fwidth(wUV);
  let weave=max(smoothstep(.42,.5,abs(fract(wUV.x)-.5))/(1.+fwS.x*5.),smoothstep(.42,.5,abs(fract(wUV.y)-.5))/(1.+fwS.y*5.));
  col=vec3f(.82,.78,.69)*(.88+.14*b.b+.08*gDetail)*(1.-.10*weave*(1.-texFade));
  direct=.30+.70*facing+.24*pow(max(0.,dot(v,-U.sun.xyz)),2.4);
 }else if(id==52u){
  let weave=map(p.xz*6.5+p.y*3.2);
  col=mix(vec3f(.54,.06,.07),vec3f(.74,.11,.10),smoothstep(.25,.75,weave.r+.22*i.tint));
  direct=.30+.70*facing+.20*max(0.,dot(-v,U.sun.xyz));
 }else if(id==29u){
  var darkC=vec3f(.010,.012,.016);
  if(ch==0.){
   let cnR=canalAt(p.xz);
   if(min(abs(cnR.x),abs(cnR.x-321.74))<4.5&&abs(cnR.y)<18.&&p.y<11.){
    let bounce=(1.-smoothstep(-.5,4.2,p.y))*.055;
    darkC=vec3f(.014,.024,.036)+vec3f(.035,.065,.095)*bounce*10.;
   }
  }
  return vec4f(mix(darkC,U.fogCol.rgb,(1.-exp(-U.effect.z*max(0.,d-6.)*(.36+.64*smoothstep(15.,100.,d))))*.45),1.);
 }
 else{
  col=vec3f(.32,.31,.29)*(.18+.67*b.r+.36*g.b)*(.65+.35*smoothstep(.01,.1,b.a));
  if(id==7u){ao*=.52+.48*smoothstep(0.,.55,i.tint);}
  if(id==24u&&(ch==0.||p.z<=-176.)){
   let q=p.xz-vec2f(34.,-416.);
   let avenue=abs(abs(q.x)-1.1*abs(q.y-40.))*.673;
   let ring=abs(length(q)-104.);
   let edge=select(abs(q.x),min(abs(q.x),min(avenue,ring)),q.y> -120.);
   let plaza=max(abs(q.x-32.)-29.,abs(q.y-40.)-25.);
   let dirt=1.-smoothstep(3.,4.5,min(edge,plaza));
   col=mix(vec3f(.23,.17,.125),vec3f(.68,.5,.31),dirt)*(.8+.38*gDetail);
  }
  if(ch==3.&&id==24u){col=mix(col,vec3f(.12,.095,.085)*(.65+.45*b.r),.72);}
 }
 if((ch==2.||ch==3.||ch==4.)&&(id<=2u||(id==24u&&abs(p.y)<.01&&n.y>.99))){
  let road=vec2f(p.x-avenue(p.z),p.z);
  let edge=drive(p.xz);
  if(edge> -1.){
   let gravel=map(p.xz*.24);
   let mask=smoothstep(-.62,.53,edge+.47*(gravel.g-.5)+.31*(g.b-.5));
   if(ch==4.){
    // Stagger the paving. Break the shoulders into small chips.
    let row=road.y*.94+.06*(gravel.r-.5);
    let tiles=vec2f(road.x*.68+floor(row)*.5,row);
    let joint=abs(fract(tiles)-.5);
    let seam=smoothstep(.41,.49,min(.5,max(joint.x,joint.y)+.075*(g.g-.5)));
    let chip=map(p.xz*1.7);
    let rubble=(1.-smoothstep(.0,.85,abs(edge)))*smoothstep(.54,.72,chip.r);
    let block=map(floor(tiles)*.037);
    let split=map(p.xz*.045+.012*chip.rg);
    let wear=1.-smoothstep(.012,.072,split.a);
    let broken=smoothstep(.60,.88,block.b+.34*(chip.r-.5)+.15*(1.-smoothstep(0.,1.,edge)));
    let slab=vec3f(.47,.44,.39)*(.56+.56*block.r+.24*g.b)*(1.-.76*wear);
    let grout=mix(vec3f(.085,.075,.058),vec3f(.08,.17,.055),smoothstep(.3,.68,gravel.g));
    let paving=mix(slab,grout,seam);
    col=mix(mix(col,paving,mask*(1.-broken)),slab*(.46+chip.g),rubble);
   }else{
    let track=abs(abs(road.x+.085*(a.g-.5))-.85);
    let rut=1.-smoothstep(.09,.29,track+.06*(g.b-.5));
    let cracks=select(0.,1.-smoothstep(.012,.065,a.a),ch==3.);
    let dirt=select(vec3f(.36,.27,.17),vec3f(.336,.252,.19516),ch==2.)*value*(.71+.58*gravel.b)*(1.-.32*rut-.57*cracks);
    col=mix(col,dirt,mask);
   }
  }
 }
 let isGround=id==1u||id==2u||(id==24u&&n.y>.65);
 var lit=vis(p,n,i.clip.xy);
 if(id==1u||id==3u||id==8u||id==9u||(id>=30u&&id<50u)){
  let yC=select(22.+11.5*U.wx.z,138.,ch==4.);
  let rC=select(13.5*(1.+.44*(U.wx.z-1.)),58.,ch==4.);
  if(p.y<yC){
   let pXZ=p.xz+U.sun.xz*((yC-p.y)/max(.18,U.sun.y));
   let und=(1.-smoothstep(.55,1.12,length(pXZ)/rC))*smoothstep(yC,yC-3.5,p.y);
   if(und>.001){
    let gU=pXZ*select(.26,.065,ch==4.);let tw=U.cam.w;
    let gf=smoothstep(.44,.76,map(gU+vec2f(tw*.055,-tw*.032)).r*.62+map(gU*2.15+vec2f(-tw*.085,tw*.048)).g*.38);
    lit=mix(lit,max(lit,gf*.80),und*(1.-lit)*.52);
    lit*=mix(1.,.70+.30*gf,und*lit*.62);
   }
  }
 }
 if(isGround){
  let isPlaza=id==24u;
  var gs=GroundSurface(col,(g3.gb-.5)*select(.55,.85,isPlaza),select(mix(.82,.94,g3.a),mix(.72,.88,g3.a),isPlaza),0.,ao,lit,(g3.r-.5)*.05,select(.78,.62,isPlaza));
  groundCavities(&gs,U.sun.xyz,n);
  groundWetness(&gs,max(groundWet,G.env.x*.45));
  groundTrackApply(&gs,tr,groundTrackSlope(p.xz,d),select(.42,0.,isPlaza));
  col=gs.colour*(.90+.20*g3.r);
  rough=gs.rough;
  ao=gs.ao;
  lit=gs.lit;
  if(!ruinFloor){
   bumpH=g3.r*.78+(gs.slope.x+gs.slope.y)*.14;
   bumpStr=mix(select(.075,.095,isPlaza),.015,smoothstep(18.,95.,d));
  }else{bumpH=mix(bumpH,g3.r,.25);}
 }
 let nBump=perturbBump(p,n,bumpH,bumpStr);
 let N=select(n,nBump,bumpStr>.001);
 let dndu=dpdx(N);let dndv=dpdy(N);
 let specVar=min(.25*(dot(dndu,dndu)+dot(dndv,dndv)),.10);
 let rim=pow(clamp(1.-abs(dot(v,N)),0.,1.),3.);
 let cel=U.style.x;
 let celW=max(.04,U.style.y);
 let gMod=mix(g.g,.46,texFade);
 let grainMod=mix(.82+.26*gMod+.12*b.b,.90+.14*gMod+.06*b.b,cel*.55);
 var c=pbrLight(col,N,v,U.sun.xyz,rough,metal,ao,direct,lit,cel,celW,U.style.z,ch,specVar)*grainMod;
 if(id==8u||id==9u||id==10u){c*=1.-.35*rim;}
 if(id==10u||id==3u||id==23u){
  let bk=pow(clamp(dot(v,-normalize(U.sun.xyz+N*.38)),0.,1.),select(3.,2.6,id==3u));
  let th=select(select(smoothstep(.15,.95,i.tint),smoothstep(.25,.92,i.tint)*(.45+.55*b.r),id==10u),.42+.58*rim,id==23u);
  let sssC=select(vec3f(1.32,1.62,.38),vec3f(1.12,1.34,.44),id==23u);
  let sssW=select(select(.52,.72,id==10u),.34,id==23u);
  c+=col*sssC*U.sunCol.rgb*(bk*th+select(0.,rim*max(0.,dot(N,U.sun.xyz))*.28,id==23u))*(.28+.72*lit)*sssW*select(1.,.15,ch==3.);
 }
 if(ch==0.){
  if((id>=11u&&id<=14u)||id==50u){c+=col*vec3f(.19,.16,.12)*smoothstep(55.,155.,U.cam.y);}
  if(id==24u){c+=col*.39;}
  if(id==14u){c*=1.35;}
  if(id==10u){c+=vec3f(.03,.085,.045)*(.2+.8*b.r)*smoothstep(.45,.85,i.tint);}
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
 }
 if(ch==1.){
  if(id==14u){c*=1.48;}
  if(id==13u||id==50u){c*=1.18;}
 }
 if(ch==4.){
  if(id==23u){c*=.24;}
  if(id==8u||id==9u){c*=.46;}
  if(id==10u){c*=.48;}
  if(id<=3u||id==7u||id==24u||id==16u){c*=.46;}
  let recess=dot(p.xz,vec2f(.444,.896))-14.8;
  if(id==25u){
   let edge=smoothstep(-1.3,3.1,recess);
   let hBark=map(vec2f(atan2(p.x,p.z)*4.5,(p.y-22.)*.42)).g;
   return vec4f(vec3f(.002,.001,.0007)+vec3f(.21,.14,.082)*edge*edge*(.32+hBark),1.);
  }
  if((id==1u||id==7u)&&r<22.){
   c*=.45+.55*smoothstep(13.,21.,r);
   let lip=smoothstep(1.6,5.8,recess+.52*g.b);
   c*=.012+.988*max(lip,smoothstep(18.,20.5,r));
  }
 }
 if(ch==3.){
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
 }
 let aerial=mix(1.,.18,smoothstep(100.,select(420.,470.,ch==0.),U.cam.y));
  var haze=1.-exp(-aerial*select(1.,mix(.155,1.,smoothstep(260.,460.,r)),ch==4.)*U.effect.z*max(0.,d-6.)*(.36+.64*smoothstep(15.,100.,d)));
 // Keep the mountain backdrop hazy from the aerial view without a sharp radial fog wall.
 let rV=length(p.xz-vec2f(0.,-700.));
 if(id==2u){
  let farRing=.82*smoothstep(1350.,2850.,rV);
  haze=1.-(1.-haze)*(1.-farRing);
 }
 if(ch==0.){
  let fade=smoothstep(760.,1250.,-p.z);
  if(id!=2u){haze=mix(haze,1.,max(fade,smoothstep(850.,1430.,abs(p.x))));}
 }
 var fogMix=U.fogCol.rgb;
 if(ch==1.){
  let sunScat=pow(max(0.,dot(normalize(p-U.cam.xyz),U.sun.xyz)),2.2);
  let hiFog=mix(U.fogCol.rgb,vec3f(.46,.39,.33),.28+.32*sunScat);
  fogMix=mix(vec3f(.48,.43,.28),hiFog,smoothstep(20.,220.,p.y));
 }
 if(id==2u&&ch==0.){
  let farPlain=.70*smoothstep(2100.,6600.,rV);
  let peakLift=.68*smoothstep(2.,170.,p.y)*(.75+.25*n.y);
  fogMix=mix(fogMix,U.skyHor.rgb,max(peakLift,farPlain));
 }
 return vec4f(mix(c+glow,fogMix,haze),1.);
}
@fragment fn fs(i:Out)->@location(0) vec4f{return surface(i);}
@fragment fn foliageFS(i:Out)->@location(0) vec4f{return surface(i);}
`
const airborne=common+/*wgsl*/`
struct Air{@builtin(position) clip:vec4f,@location(0) color:vec4f,@location(1) uv:vec2f};
@vertex fn vs(@location(0) p:vec3f,@location(1) n:vec4f,@location(2) lane:vec4f,@builtin(instance_index) j:u32)->Air{
 let t=U.cam.w;
 var pos:vec3f;
 var uv=vec2f(0.);
 var color=vec4f(.001,.001,.002,1.);
 if(U.wx.y!=3.){
  let speed=select(.145,.104719755,U.wx.y==4.);
  let a=(t+lane.w)*speed;
  let radial=vec3f(sin(a),0.,cos(a));
  let tangent=vec3f(cos(a),0.,-sin(a));
  let glide=smoothstep(.15,.72,sin(t*.42+lane.z*2.7));
  let beat=(1.-glide*.78)*sin(10.8*t+lane.z*4.3);
  let bend=abs(p.z)*abs(p.z)*(.11+.42*beat);
  let bank=clamp(-.24+.14*sin(2.*a+lane.z),-.42,.12);
  let cb=cos(bank);let sb=sin(bank);
  let ly=p.y+bend;let lz=p.z*(.92-.10*beat*beat);
  let rx=lz*cb-ly*sb;let ry=ly*cb+lz*sb;
  let sc=select(.82,1.,U.wx.y==4.);
  let orbitZ=select(0.,-68.,U.wx.y<3.&&lane.x>70.);
  pos=vec3f(0.,0.,orbitZ)+radial*(lane.x+rx*sc)+tangent*(p.x*sc);
  pos.y=lane.y+ry*sc+.65*sin(2.*a+lane.z);
  let wn=normalize(vec3f(radial.x*(-sb),cb,radial.z*(-sb)));
  let lit=max(0.,dot(wn,U.sun.xyz));
  let plum=select(mix(vec3f(.86,.88,.92),vec3f(.24,.26,.30),smoothstep(.75,1.18,abs(p.z))),vec3f(.12,.14,.16),U.wx.y==4.);
  let birdCol=plum*(U.ambCol.rgb*.48+U.sunCol.rgb*(.28+.72*lit));
  let bd=distance(pos,U.cam.xyz);
  let bfog=1.-exp(-U.effect.z*max(0.,bd-30.)*.32);
  color=vec4f(mix(birdCol,U.fogCol.rgb,clamp(bfog,0.,.78)),1.);
 }else{
  let part=u32(round(n.w*127.));
  let plane=part<4u||part==14u;
  if(plane){
   let shade=.76+.18*n.y+.09*n.z+.06*n.x;
   color=vec4f(vec3f(.018,.018,.020)*shade,1.);
  }else if(part==15u){
   color=vec4f(vec3f(.073,.082,.089)*(.76+.62*n.y+.24*n.z),1.);
  }else if(part==16u){color=vec4f(.91,.23,.046,1.);}
  let row=f32((j%6u)/2u);
  let along=normalize(vec3f(sign(lane.x),0.,-.27+.21*row));
  let across=vec3f(-along.z,0.,along.x);
  let up=vec3f(0.,1.,0.);
  let altitude=91.+6.*row+f32(j%8u);
  let fall=sqrt((altitude-1.-lane.y)/4.905);
  let drop=select(round(n.x*127.),0.,plane);
  let age=60.*(fract((t-lane.w)/60.+.5)-.5)-drop*.72;
  let speed=30.-drop*19.6/fall;
  let hit=lane.xyz+along*(drop*2.-2.);
  let center=vec3f(hit.x,altitude,hit.z)+along*(speed*(age-fall));
  if(plane){
   let bank=-sign(lane.x)*.44;
   pos=center+along*p.x+up*(p.y*cos(bank)+p.z*sin(bank))+across*(p.z*cos(bank)-p.y*sin(bank));
  }else if(part>=15u){
   if(age<0.||age>fall){return Air(vec4f(0.,0.,-1.,1.),color,uv);}
   let axis=normalize(along*speed-up*(9.81*age));
   pos=center-up*(1.+4.905*age*age)+axis*p.x+cross(across,axis)*p.y+across*p.z;

  }else{
   let dt=age-fall;
   let life=select(select(1.1,.42,part==4u),3.6,part==5u);
   if(dt<0.||dt>life){return Air(vec4f(0.,0.,-1.,1.),color,uv);}
   let f=dt/life;
   uv=p.xy;
   pos=hit;
   var size=16.+f*12.;
   color=vec4f(15.,4.2,.47,1.-f);
   if(part==5u){
    pos+=vec3f(2.,7.,0.)*dt;
    size=6.+f*11.;
    color=vec4f(.045,.035,.042,.85*(1.-f));
   }else if(part>5u){
    let a=f32(part)*2.4+lane.w;
    pos+=dt*vec3f(15.*cos(a),13.+f32(part%3u)*5.-14.*dt,15.*sin(a));
    size=1.6-f;
   }
   pos+=size*(uv.x*U.r.xyz+uv.y*U.u.xyz);
  }
 }
 let q=pos-U.cam.xyz;
 return Air(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),color,uv);
}
@fragment fn fs(i:Air)->@location(0) vec4f{
 let fade=max(0.,1.-dot(i.uv,i.uv));
 return vec4f(i.color.rgb,i.color.a*fade*fade);
}`
const motes=common+/*wgsl*/`
struct Spark{@builtin(position) clip:vec4f,@location(0) uv:vec2f,@location(1) life:f32,@location(2) @interpolate(flat) kind:u32,@location(3) seed:f32};
@vertex fn vs(@builtin(vertex_index) v:u32,@builtin(instance_index) j:u32)->Spark{
 let st=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(1,1),vec2f(-1,-1),vec2f(1,1),vec2f(-1,1));
 let uv=st[v];
 if(U.wx.y!=3.){
  let e1=fract(sin(f32(j)*17.31+1.1)*431.17);
  let e2=fract(sin(f32(j)*43.73+2.9)*617.39);
  let e3=fract(sin(f32(j)*79.19+5.3)*823.71);
  let giant=U.wx.y==4.;
  let t=fract(e1+U.cam.w*(.028+.032*e2));
  let ang=e2*6.2831853+t*.35*select(1.,-1.,j%2u==0u);
  let rad=select(4.+44.*sqrt(e3),14.+70.*sqrt(e3),giant);
  let bx=sin(ang)*rad+(t-.5)*select(18.,26.,giant);
  let bz=cos(ang)*rad+(t-.5)*select(9.,14.,giant);
  let by=select(22.8+e3*22.,25.+e3*115.,giant)+sin(t*6.2831853+e1*19.)*2.4+t*4.5;
  let sp=vec3f(bx+sin(U.cam.w*1.3+e1*31.)*1.2,by,bz+cos(U.cam.w*1.1+e2*27.)*1.0);
  let camD=distance(sp,U.cam.xyz);
  let fadeNear=smoothstep(1.8,5.2,camD)*(1.-smoothstep(select(55.,130.,giant),select(92.,195.,giant),camD));
  let isPetal=(j%3u)!=0u;
  let sz=select(.048+.038*e2,.072+.055*e3,isPetal)*select(1.,1.45,giant);
  let spin=U.cam.w*(1.8+2.4*e2)+e1*12.;
  let cs=cos(spin);let sn=sin(spin);
  let ruv=vec2f(uv.x*cs-uv.y*sn,uv.x*sn+uv.y*cs);
  let p=sp+(ruv.x*U.r.xyz+ruv.y*U.u.xyz*select(1.,.62,isPetal))*sz-U.cam.xyz;
  let kind=select(7u,select(8u,9u,giant),isPetal);
  return Spark(vec4f(dot(p,U.r.xyz)/U.r.w,dot(p,U.u.xyz)/U.u.w,.1,dot(p,U.f.xyz)),uv,t,kind,fadeNear*(.55+.45*e3));
 }
 if(j>=2200u){
  let idx=j-2200u;
  let smoke=idx<1000u;
  let e1=fract(sin(f32(idx)*19.73+1.3)*317.19);
  let e2=fract(sin(f32(idx)*47.17+3.7)*521.41);
  let e3=fract(sin(f32(idx)*83.91+7.1)*719.23);
  let site=idx%42u;
  let phase=e1;
  let speed=select(.18+.36*e2,.05+.04*e2,smoke);
  let t=fract(phase+U.cam.w*speed);
  let ang=fract(sin(f32(site)*73.13)*491.7)*6.2831853;
  let rad=52.+264.*sqrt(fract(sin(f32(site)*41.37)*251.3));
  let bx=34.+sin(ang)*rad;
  let bz=-536.+cos(ang)*rad-select(0.,370.,site%2u==0u);
  let by=clamp((-536.-bz)*.19,0.,72.)*clamp((abs(bx+96.)-41.)/135.,0.,1.)+18.;
  let wind=select((e3-.35)*48.*t,0.,smoke);
  let drift=sin(phase*23.+t*(4.+e2*6.))*t*select(4.+e3*14.,16.,smoke)+wind;
  let h=select(pow(t,1.15)*(18.+e2*95.+e3*40.)+e3*8.,t*(115.+phase*60.)+8.,smoke);
  let emberSz=(.38+pow(e2,3.4)*1.30)*(1.-t*.65);
  let size=select(emberSz,19.+t*34.+phase*14.,smoke);
  let sp=vec3f(bx+drift+cos(phase*41.+f32(idx))*select(6.+e2*18.,10.,smoke),by+h,bz+drift*.45+sin(phase*29.+f32(idx))*select(6.+e3*14.,10.,smoke));
  let p=sp+(uv.x*U.r.xyz+uv.y*U.u.xyz*select(.9+.55*e3,1.35,smoke))*size-U.cam.xyz;
  return Spark(vec4f(dot(p,U.r.xyz)/U.r.w,dot(p,U.u.xyz)/U.u.w,.1,dot(p,U.f.xyz)),uv,t,select(4u+u32(e3*3.),3u,smoke),e3);
 }
 let k=j%11u;
 let kind=select(select(0u,1u,j>700u),2u,j>1360u);
 let phase=fract(sin(f32(j)*31.42)*178.53);
 let t=fract(phase+U.cam.w*select(.46,.11,kind==1u));
 let angle=2.27+f32(k)*.308;
 let a=phase*117.+f32(j)*.563;
 let h=select(select(t*(3.+phase*5.)*(.7+.41*sin(angle*4.)),t*38.+4.,kind==1u),t*21.,kind==2u);
 let spread=select(2.44-1.44*t,3.6,kind==1u)+.36*sin(phase*39.+t*13.);
 let size=select(select((1.28+.48*sin(t*22.+a))*(1.-t*.8),1.8+t*4.,kind==1u),.065,kind==2u);
 let drift=sin(phase*31.+t*11.)*t*(1.+phase*4.);
 let depth=select(10.,16.,kind==1u)*(phase-.5);
 let base=21.4+select(1.9,2.8,kind==1u)*(fract(phase*5.7)-.5);
 let rad=18.+depth;
 let center=vec3f(sin(angle)*rad+cos(a)*spread+h*.16+drift,base+h,cos(angle)*rad+sin(a)*spread+drift);
 let p=center+(uv.x*U.r.xyz+uv.y*U.u.xyz*1.43)*size-U.cam.xyz;
 return Spark(vec4f(dot(p,U.r.xyz)/U.r.w,dot(p,U.u.xyz)/U.u.w,.1,dot(p,U.f.xyz)),uv,t,kind,phase);
}
@fragment fn fs(i:Spark)->@location(0) vec4f{
 let q=i.uv;
 if(i.kind>=7u){
  let fade=sin(clamp(i.life,0.,1.)*3.14159265)*i.seed;
  let disc=max(0.,1.-dot(q,q));
  if(i.kind==7u){
   let c=mix(vec3f(1.,.93,.72),U.sunCol.rgb,.45);
   return vec4f(c*1.15,disc*disc*fade*.42);
  }
  let pCol=select(mix(vec3f(.98,.95,.90),vec3f(.98,.84,.86),step(.5,fract(i.seed*17.))),vec3f(.52,.66,.36),i.kind==9u);
  let shape=smoothstep(.15,.72,disc);
  return vec4f(pCol*(U.ambCol.rgb*.45+U.sunCol.rgb*.65),shape*fade*.58);
 }
 let isEmber=i.kind>=4u;
 let wave=select(sin(q.y*6.+i.life*15.)*.18+sin(q.y*12.-i.life*21.)*.14+.06*cos(q.y*34.+i.life*49.),0.,isEmber);
 let edge=vec2f((q.x+wave)*select(1.25+q.y*.54,1.35,isEmber),q.y*select(1.,1.15,isEmber));
 let a=max(0.,1.-dot(edge,edge))*(1.-i.life);
 if(i.kind==1u){return vec4f(mix(vec3f(.62,.20,.06),vec3f(.050,.042,.058),smoothstep(.0,.34,i.life)),a*.135*(.58+.78*i.seed));}
 if(i.kind==3u){return vec4f(mix(vec3f(.56,.17,.05),vec3f(.036,.034,.048),smoothstep(.0,.30,i.life)),a*.27);}
 if(isEmber){
  let b=select(select(.36,.76,i.kind==5u),1.45,i.kind==6u);
  let tint=select(select(vec3f(4.2,.46,.05),vec3f(5.2,1.25,.10),i.kind==5u),vec3f(6.8,2.55,.42),i.kind==6u);
  return vec4f(tint*b,a*a*select(.38,.72,i.kind>=5u));
 }
 return vec4f(vec3f(6.,(1.17-1.05*i.life)*(.86+.30*i.seed),.046)*select(1.,.51,i.kind==0u),a*.55*(.55+.72*i.seed));
}`
const rays=common+light.replace('texture_2d<f32>','texture_3d<f32>').split('fn map')[0]+/*wgsl*/`
@group(0) @binding(5) var depth:DEPTH;
fn zAt(p:vec2i)->f32{return .1/max(.00006,textureLoad(depth,clamp(p,vec2i(0),vec2i(U.res.xy)-1),0));}
@fragment fn march(i:Screen)->@location(0) vec4f{
  let z=zAt(vec2i(i.p.xy*2.));let v=ray(i.uv);let l=length(v);
  let step=min(79.,z*l)/STEPS;let dir=v/l;let dv=step*dir;
  var p=U.cam.xyz+dv*ign(i.p.xy);
  var tr=1.;var beam=0.;var search=0.;
  for(var k=0;k<NSTEPS;k++){
    let dist=(f32(k)+.5)*step;
    let nearFade=smoothstep(10.,28.,dist);
    let vis=shade(p,.00046);
    let a=textureSampleLevel(tex,samp,p*.021-vec3f(.004*U.cam.w,0.,0.),0.);
    let rho=U.effect.z*smoothstep(18.,54.,length(p.xz))*smoothstep(-5.,5.,2.+(a.r-.5)*9.-p.y);
    tr*=exp(-rho*step*2.5);
    beam+=tr*vis*nearFade*exp(-dist*.026)*(.45+a.r);
    if(U.wx.y==3.){
      let hl=max(0.,p.y-26.2);
      let ql=p.xz-vec2f(-16.8+hl*.14,-11.5);
      let hr=max(0.,p.y-25.9);
      let qr=p.xz-vec2f(17.2-hr*.18,-9.8);
      let cl=(1.-smoothstep(.018,.075,length(ql)/(hl+.55)))*(1.-smoothstep(38.,88.,hl))*smoothstep(-0.1,.8,p.y-26.2);
      let cr=(1.-smoothstep(.018,.075,length(qr)/(hr+.55)))*(1.-smoothstep(38.,88.,hr))*smoothstep(-0.1,.8,p.y-25.9);
      search+=(cl+cr)*step*.14;
    }
    p+=dv;
  }
  let mu=max(0.,dot(dir,U.sun.xyz));
  let phase=.30/pow(1.30-1.16*mu,1.5);
  let uAxis=dot(dir,vec3f(.72,-.69,0.));
  let uFan=uAxis/(1.+.55*max(0.,dir.y));
  let dNoise=textureSampleLevel(tex,samp,vec3f(uFan*2.4,dir.y*.85,U.cam.w*.008),0.).r;
  let dNoise2=textureSampleLevel(tex,samp,vec3f(uFan*1.15,dir.y*.45,.35),0.).r;
  let w1=.5+.5*sin(uFan*21.+dir.y*2.2+U.cam.w*.03+(dNoise-.5)*1.4);
  let w2=.5+.5*sin(uFan*37.+1.7-dir.y*2.6+(dNoise2-.5)*1.2);
  let w3=.5+.5*sin(uFan*12.5+.9+dir.y*1.6);
  let raw=w1*.38+w2*.22+w3*.40+(dNoise-.5)*.54+(dNoise2-.5)*.28;
  let sSoft=smoothstep(.16,.95,raw)*smoothstep(-.18,.24,dir.y+.06);
  let topSoft=mix(1.,.46+.34*dNoise,smoothstep(.16,.44,dir.y));
  let shaftVal=(.18+1.15*pow(sSoft,1.55)+2.25*pow(sSoft,2.75))*topSoft;
  return vec4f(search,1.-tr,beam*step*.00048*phase*select(1.,shaftVal,U.wx.y==1.),z);
}
@group(0) @binding(6) var fogmap:texture_2d<f32>;
fn readFog(p:vec2i)->vec4f{return textureLoad(fogmap,clamp(p,vec2i(0),vec2i(textureDimensions(fogmap))-1),0);}
@fragment fn blur(i:Screen)->@location(0) vec4f{
 let p=vec2i(i.p.xy);let z=readFog(p).a;var a=vec4f(0.);
 for(var x=-1;x<=1;x++){for(var y=-1;y<=1;y++){
 let t=readFog(p+vec2i(x,y));a+=vec4f(t.rgb,1.)/(.016+abs(t.a-z)/z);}}
 return vec4f(a.xyz/a.w,z);
}
@group(0) @binding(7) var hdr:texture_2d<f32>;
@group(0) @binding(8) var bloom:texture_2d<f32>;
fn agxCurve(x:vec3f)->vec3f{
 let x2=x*x;let x4=x2*x2;
 return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
}
fn agxPunchy(valIn:vec3f)->vec3f{
 let mIn=mat3x3f(
  vec3f(.84247906,.04232824,.04237565),
  vec3f(.07843360,.87846864,.07843360),
  vec3f(.07922375,.07916613,.87914297)
 );
 let mOut=mat3x3f(
  vec3f(1.19687900,-.05289685,-.05297163),
  vec3f(-.09802088,1.15190313,-.09804345),
  vec3f(-.09902975,-.09896118,1.15107367)
 );
 var v=mIn*max(valIn,vec3f(1e-6));
 v=clamp((log2(v)+12.47393)/16.5,vec3f(0.),vec3f(1.));
 v=agxCurve(v);
 v=pow(max(v,vec3f(0.)),vec3f(1.25));
 let l=dot(v,vec3f(.2126,.7152,.0722));
 v=vec3f(l)+1.06*(v-vec3f(l));
 v=mOut*v;
 return clamp(pow(max(v,vec3f(0.)),vec3f(2.2)),vec3f(0.),vec3f(1.));
}
@fragment fn post(i:Screen)->@location(0) vec4f{
 let z=zAt(vec2i(i.p.xy));var a=vec4f(0.);
 let p=i.p.xy*.5-.5;let f=fract(p);
 for(var x=0;x<2;x++){for(var y=0;y<2;y++){
 let t=readFog(vec2i(floor(p))+vec2i(x,y));let w=1.-abs(f-vec2f(f32(x),f32(y)));
 a+=vec4f(t.rgb,1.)*(w.x*w.y/(.03+abs(t.a-z)/z));}}
 let fog=a.xyz/a.w;
 var c=textureLoad(hdr,vec2i(i.p.xy),0).rgb;
 let b=textureSample(bloom,samp,i.uv).rgb;
 // Highlight-only bloom during gameplay; full-scene pyramid blur behind the pause menu.
 if(U.wx.x>.5){c=mix(c,b/6.,.89);}
 else{c+=b*U.effect.x;}
 let shaftFade=smoothstep(10.,28.,z);
 c=mix(c,mix(U.fogCol.rgb,vec3f(.12,.21,.34),U.effect.w*.75),fog.y*.42*shaftFade)+U.sunCol.rgb*U.effect.y*fog.z*shaftFade;
 c=(c+fog.x*vec3f(.5,.56,.7))*U.tint.rgb;
 let useAces=U.wx.w>.5;
 let v=i.uv-.5;c*=select(1.62,1.,useAces)*(.92-.44*dot(v,v))*U.res.w;
 if(useAces){c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),vec3f(0.),vec3f(1.));}
 else{c=agxPunchy(c);}
 c=mix(c,c*c*(3.-2.*c),mix(.11,.04,clamp(U.style.z*2.5,0.,1.)));
 let y=dot(c,vec3f(.2126,.7152,.0722));
 c=clamp(mix(vec3f(y),c,1.03+U.style.x*.08),vec3f(0.),vec3f(1.));
 c=mix(c,vec3f(y),.06*smoothstep(.84,1.,y));
 c=pow(c,vec3f(1./2.2))+1.25*(ign(i.p.xy)+ign(i.p.xy+37.)-1.)/255.;
 return vec4f(c,1.);
}`
const blit=common+/*wgsl*/`
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var tex:texture_2d<f32>;
fn sampleAt(uv:vec2f)->vec3f{return textureSampleLevel(tex,samp,uv,0.).rgb;}
@fragment fn karis(i:Screen)->@location(0) vec4f{
 let dx=.5/vec2f(textureDimensions(tex));var c=vec4f(0.);
 let menuOpen=U.wx.x>.5;
 for(var x=-1;x<=1;x+=2){for(var y=-1;y<=1;y+=2){
  var a=min(sampleAt(i.uv+dx*vec2f(f32(x),f32(y))),vec3f(24.));
  if(!menuOpen){
   let lum=max(a.x,max(a.y,a.z));
   a*=smoothstep(1.15,2.45,lum);
  }
  c+=vec4f(a,1.)/(1.+max(a.x,max(a.y,a.z)));
 }}
 return vec4f(c.rgb/c.a,1.);
}
@fragment fn tent(i:Screen)->@location(0) vec4f{
 let d=.86/vec2f(textureDimensions(tex));
 let s=sampleAt(i.uv+d)+sampleAt(i.uv-d)+sampleAt(i.uv+vec2f(d.x,-d.y))+sampleAt(i.uv+vec2f(-d.x,d.y));
 return vec4f(sampleAt(i.uv)*.5+s*.125,1.);
}`
