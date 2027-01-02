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
  let p=(vec3f(id)-vec3f(160,32,160))*.5;
  let q=vec3f(p.x,0.,p.z);
  var h=.08;
  for(var k=0u;k<3u;k++){
    let m=masses[k];let v=(p.xz-m.xy)/m.zw;
    h+=select(1.23,6.23,k==0u)*exp(-dot(v,v));
  }
  let r=smoothstep(29.,64.,length(p.xz));
  h+=.53*(n(q*.16)-.5)+.19*(n(q*.43)-.5)+.085*(n(q*1.06)-.5);
  h-=smoothstep(10.,19.,abs(p.x))*(1.56+1.25*n(q*.09));
  // Continue the valley across the back of the hill with overlapping spurs.
  let fringe=smoothstep(16.,33.,length(p.xz))*smoothstep(0.,17.,abs(p.x)-p.z);
  h+=fringe*(5.6*n(q*.091)+1.65*n(q*.27)+1.17*sin(.26*p.x+.18*p.z)-3.1);
  h+=smoothstep(27.,47.,length(p.xz))*(9.*n(q*.054)+2.*n(q*.18)-5.);
  h-=r*(5.-2.*n(q*.068));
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
// Five tileable 512x512 procedural weapon surface maps baked once at load:
// 0: blade steel (fine lengthwise grind scratches, isotropic hammer dimples & micro-pitting)
// 1: cast/forged guard, pommel & raw pitted iron (isotropic forge scale)
// 2: wound leather/cloth grip wrap (oblique wrap seams, worn ridges & fibre grain)
// 3: weathered spear timber (longitudinal wood grain & splits)
// 4: Dragon Slayer pitted gunmetal & dense multi-directional scratches (diagonal, horizontal, vertical)
// Channels: RG = packed normal slopes (dH/dU, dH/dV), B = roughness, A = wear/scratch highlight mask.
const forgeGen=noiseLib+/*wgsl*/`
@group(0) @binding(0) var outTex:texture_storage_2d_array<rgba8unorm,write>;
fn v2(uv:vec2f,sx:f32,sy:f32,z:f32)->f32{
 let p=uv*vec2f(sx,sy);let i=floor(p);let f=fract(p);let h=f*f*(3.-2.*f);
 let s=vec2f(sx,sy);let a=i-s*floor(i/s);let b=(i+1.)-s*floor((i+1.)/s);
 return mix(mix(hash(vec3f(a.x,a.y,z)),hash(vec3f(b.x,a.y,z)),h.x),
  mix(hash(vec3f(a.x,b.y,z)),hash(vec3f(b.x,b.y,z)),h.x),h.y);
}
fn dimple(uv:vec2f,n:f32,z:f32)->f32{
 let q=uv*n;let base=floor(q);var md=9.;
 for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){
  let c=base+vec2f(f32(i),f32(j));
  let w=c-n*floor(c/n);
  let pt=c+vec2f(hash(vec3f(w,z)),hash(vec3f(w,z+31.)))*.78+.11;
  md=min(md,length(pt-q));
 }}
 return clamp(md,0.,1.);
}
fn scratchPass(uv:vec2f,n:f32,ang:f32,jit:f32,lMin:f32,lMax:f32,w:f32,keep:f32,z:f32)->f32{
 let q=uv*n;let base=floor(q);var acc=0.;
 for(var j=-1;j<=1;j++){for(var i=-1;i<=1;i++){
  let c=base+vec2f(f32(i),f32(j));
  let wr=c-n*floor(c/n);
  let r4=hash(vec3f(wr,z+83.));
  if(r4<keep){continue;}
  let ctr=c+vec2f(hash(vec3f(wr,z)),hash(vec3f(wr,z+17.)));
  let a=ang+(hash(vec3f(wr,z+37.))-.5)*jit;
  let dir=vec2f(cos(a),sin(a));
  let hl=mix(lMin,lMax,hash(vec3f(wr,z+59.)));
  let d=q-ctr;
  let along=clamp(dot(d,dir),-hl,hl);
  let perp=length(d-dir*along);
  let taper=1.-.65*pow(abs(along)/max(hl,.001),2.);
  let line=(1.-smoothstep(w*.22,w,perp))*taper*(.48+.52*r4);
  acc=max(acc,line);
 }}
 return acc;
}
fn evalForge(uv:vec2f,layer:u32)->vec3f{
 let tau=6.2831853;
 let fine=v2(uv,96.,96.,19.);
 let med=v2(uv,24.,24.,7.)*.6+v2(uv,48.,48.,13.)*.4;
 if(layer==0u){
  // Fine directional lengthwise grind scratches + isotropic hammer scale & micro-pits.
  let scr1=v2(uv,18.,240.,3.)-.5;
  let scr2=v2(uv,32.,420.,11.)-.5;
  let scratch=scr1*.6+scr2*.4;
  let score=smoothstep(.80,.96,v2(uv,22.,180.,41.))*smoothstep(.55,.85,v2(uv,16.,16.,43.));
  let dmp=dimple(uv,18.,5.);
  let pit=smoothstep(.77,.94,v2(uv,56.,56.,23.))*.6+smoothstep(.81,.96,v2(uv,112.,112.,29.))*.4;
  let h=.14*med+.18*dmp+.16*scratch-.26*score-.42*pit+.05*fine;
  let wear=clamp(.58+.28*(dmp-.45)+.22*(med-.5)+.14*scratch-.52*pit,0.,1.);
  let rough=clamp(.24+.32*(1.-wear)+.38*pit+.18*score-.08*abs(scratch),.10,.92);
  return vec3f(h,rough,wear);
 }else if(layer==1u){
  // Isotropic raw forged/hammered iron scale & pitting (no horizontal banding).
  let dmp1=dimple(uv,14.,37.);
  let dmp2=dimple(uv,29.,53.);
  let scale=v2(uv,16.,16.,61.)*.55+v2(uv,38.,38.,67.)*.45;
  let pit=smoothstep(.68,.92,v2(uv,48.,48.,73.))*.55+smoothstep(.75,.95,v2(uv,96.,96.,79.))*.45;
  let h=.34*dmp1+.22*dmp2+.26*scale-.66*pit+.09*fine;
  let wear=clamp(.52+.36*(dmp1-.42)+.26*(scale-.5)-.62*pit,0.,1.);
  let rough=clamp(.44+.34*(1.-wear)+.36*pit+.08*(fine-.5),.18,.96);
  return vec3f(h,rough,wear);
 }else if(layer==2u){
  // Oblique wound leather/cloth grip strips with irregular organic edges and fabric grain.
  let wobble=.08*sin(tau*uv.y*2.+med*2.5);
  let turn=tau*(uv.x*9.+uv.y+wobble);
  let groove=pow(.5+.5*cos(turn),8.);
  let overlap=sin(turn)*.18;
  let pebble=v2(uv,84.,84.,83.)*.6+v2(uv,168.,168.,89.)*.4;
  let weave=v2(uv,48.,192.,97.)*.5+v2(uv,192.,48.,101.)*.5;
  let h=.34*(1.-groove)+overlap+.15*pebble+.10*weave+.10*med;
  let wear=clamp(.60-.66*groove+.24*(med-.5)+.14*(pebble-.5),0.,1.);
  let rough=clamp(.62+.28*groove+.14*(1.-pebble)+.08*(weave-.5),.44,.96);
  return vec3f(h,rough,wear);
 }else if(layer==4u){
  // Dragon Slayer dark pitted gunmetal + dense multi-directional scratches.
  // uv.x runs vertically along blade height, uv.y runs horizontally across blade width.
  let dmp1=dimple(uv,18.,141.);
  let dmp2=dimple(uv,40.,157.);
  let grain=v2(uv,64.,64.,163.)*.55+v2(uv,144.,144.,173.)*.45;
  let pit=smoothstep(.60,.90,v2(uv,52.,52.,181.))*.55+smoothstep(.68,.94,v2(uv,116.,116.,191.))*.45;
  // Long diagonal top-left to bottom-right scratches (uv.x up, uv.y right => ang ~ -0.82).
  let diagA=scratchPass(uv,6.,-.86,.34,.55,.92,.040,.08,211.);
  let diagB=scratchPass(uv,13.,-.76,.48,.48,.90,.052,.04,227.);
  // Secondary crossing diagonal scratches (bottom-left to top-right).
  let diagC=scratchPass(uv,10.,.88,.42,.42,.88,.046,.32,241.);
  // Dense horizontal scratches (along uv.y => ang = PI/2).
  let horA=scratchPass(uv,18.,1.5708,.18,.48,.92,.056,.0,257.);
  let horB=scratchPass(uv,32.,1.5708,.14,.42,.88,.070,.05,271.);
  // Sparse vertical scratches (along uv.x => ang = 0).
  let verA=scratchPass(uv,12.,0.,.20,.42,.88,.050,.48,283.);
  let scrStrong=max(diagA,max(diagB*.88,diagC*.75));
  let scrFine=max(horA*.78,max(horB*.62,verA*.70));
  let scr=max(scrStrong,scrFine);
  let h=.28*dmp1+.20*dmp2+.18*grain-.68*pit-.44*scrStrong-.24*scrFine+.08*fine;
  // Encode pitted base below 0.5 and crisp raised scratch highlight above 0.55.
  let baseWear=clamp(.44+.26*(dmp1-.45)+.18*(grain-.5)-.48*pit,.06,.60);
  let wear=clamp(max(baseWear,.54+.46*scr),0.,1.);
  let rough=clamp(.52+.30*(1.-baseWear)+.26*pit-.42*scr,.18,.95);
  return vec3f(h,rough,wear);
 }
 let grain=v2(uv,6.,128.,107.)*.6+v2(uv,14.,256.,113.)*.4;
 let rings=.5+.5*sin(tau*(uv.y*10.+2.0*v2(uv,4.,12.,127.)));
 let split=smoothstep(.82,.96,v2(uv,5.,96.,131.));
 let h=.32*grain+.15*rings-.44*split+.07*fine;
 let wear=clamp(.48+.36*grain+.16*rings-.52*split,0.,1.);
 let rough=clamp(.68+.22*split+.14*(1.-grain),.50,.96);
 return vec3f(h,rough,wear);
}
@compute @workgroup_size(8,8,1) fn cs(@builtin(global_invocation_id) id:vec3u){
 let uv=(vec2f(id.xy)+.5)/512.;
 let e=1./512.;
 let c=evalForge(uv,id.z);
 let hx=evalForge(fract(uv+vec2f(e,0.)),id.z).x-evalForge(fract(uv-vec2f(e,0.)),id.z).x;
 let hy=evalForge(fract(uv+vec2f(0.,e)),id.z).x-evalForge(fract(uv-vec2f(0.,e)),id.z).x;
 let gain=select(2.4,3.3,id.z==1u||id.z==2u||id.z==4u);
 textureStore(outTex,id.xy,id.z,vec4f(clamp(.5-hx*gain,0.,1.),clamp(.5-hy*gain,0.,1.),c.y,c.z));
}
`
const forgeMip=/*wgsl*/`
@group(0) @binding(0) var srcTex:texture_2d<f32>;
@group(0) @binding(1) var dstTex:texture_storage_2d<rgba8unorm,write>;
@compute @workgroup_size(8,8) fn cs(@builtin(global_invocation_id) id:vec3u){
 let dim=textureDimensions(dstTex);
 if(id.x>=dim.x||id.y>=dim.y){return;}
 let p=vec2i(id.xy)*2;
 let c=(textureLoad(srcTex,p,0)+textureLoad(srcTex,p+vec2i(1,0),0)
  +textureLoad(srcTex,p+vec2i(0,1),0)+textureLoad(srcTex,p+vec2i(1,1),0))*.25;
 textureStore(dstTex,id.xy,c);
}
`
const common=/*wgsl*/`
struct Uniforms {
 cam:vec4f,r:vec4f,u:vec4f,f:vec4f,sun:vec4f,res:vec4f,
 sunCol:vec4f,skyZen:vec4f,skyHor:vec4f,cloud:vec4f,fogCol:vec4f,ambCol:vec4f,grass:vec4f,steel:vec4f,effect:vec4f,wx:vec4f,
 tune0:vec4f,tune1:vec4f
};
@group(0) @binding(0) var<uniform> U:Uniforms;
fn ign(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));}
fn ray(uv:vec2f)->vec3f{return U.f.xyz+(2.*uv.x-1.)*U.r.xyz*U.r.w+(1.-2.*uv.y)*U.u.xyz*U.u.w;}
fn lightuv(p:vec3f)->vec3f{
 let a=p-vec3f(0,3,4);let r=normalize(cross(vec3f(0,1,0),U.sun.xyz));
 return vec3f(.5+dot(a,r)/116.,.5-dot(a,cross(U.sun.xyz,r))/116.,.5-dot(a,U.sun.xyz)/180.);
}
fn fieldLightUV(p:vec3f)->vec3f{
 let a=p-vec3f(0,4,6);let r=normalize(cross(vec3f(0,1,0),U.sun.xyz));
 return vec3f(.5+dot(a,r)/60.,.5-dot(a,cross(U.sun.xyz,r))/60.,.5-dot(a,U.sun.xyz)/120.);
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
fn shade(p:vec3f)->f32{
 let l=lightuv(p);if(any(abs(l-.5)>vec3f(.499))){return 1.;}return textureSampleCompareLevel(shadow,comp,l.xy,l.z-.00018);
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
const dome=/*wgsl*/`
@group(0) @binding(8) var gas:texture_3d<f32>;
fn cloudWind()->vec3f{
 let spd=select(1.,1.85,U.wx.z>.5);
 return vec3f(U.cam.w*.018*spd,0.,U.cam.w*.009*spd);
}
fn cloudDens(p:vec3f,w:vec3f)->f32{
 let a=textureSampleLevel(gas,samp,p*.095+w+vec3f(.3,.1,.57),0.);
 let f=textureSampleLevel(gas,samp,p*.34+w*1.45+a.g*.065,0.);
 let b=mix(f,vec4f(.5),.68*smoothstep(4.,14.,length(p)));
 let hN=clamp((p.y-1.05)/1.30,0.,1.);
 let shape=smoothstep(0.,.22,hN)*(1.-smoothstep(.58,1.,hN));
 let crisp=mix(5.2,11.5,U.tune1.z);
 let cov=mix(.74,.69,U.wx.z)-.06*U.tune1.z;
 return clamp((a.r*.88+.28*b.r+.14*b.g+.03*a.b-cov)*shape*crisp,0.,1.);
}
fn sky(v:vec3f,px:vec2f)->vec3f{
 let h=max(0.,v.y);
 let sun=U.sun.xyz;
 let mu=dot(v,sun);
 let r=length(v-sun);
 let rayleigh=.75*(1.+mu*mu);
 let g=.79;
 let mie=(1.-g*g)/pow(max(.01,1.+g*g-2.*g*mu),1.5);
 let horizon=exp(-5.6*h);
 let base=mix(U.skyZen.rgb*(.84+.21*rayleigh),U.skyHor.rgb,horizon);
 let night=U.wx.y==4.;
 let glare=U.sunCol.rgb*(.011*mie+.11*exp(-r*4.6)+select(.26*exp(-r*16.),.14*exp(-r*22.),night));
 let discEdge=select(.013+.009*U.wx.z,.012+.006*U.wx.z,night);
 let discCore=select(.011-.003*U.wx.z,.010-.002*U.wx.z,night);
 let disc=select(U.sunCol.rgb*4.4,vec3f(2.0,2.45,3.1),night)*(1.-smoothstep(discCore,discEdge,r));
 var skyCol=base+glare+disc;
 // Per-frame drifting layered Beer-Lambert volumetric clouds (lower cumulus deck + high strata).
 let w=cloudWind();
 var cld=vec3f(0.);var tr=1.;
 if(v.y>.012){
  let vy=max(v.y,.055);
  let t0=1.05/vy;let t1=min(2.35/vy,18.);
  let ds=(t1-t0)/f32(CLOUDN);
  var p=v*(t0+ign(px)*ds);
  let hg=.38*(1.-.62*.62)/pow(max(.08,1.+.62*.62-1.24*mu),1.5)+.62*(1.-.18*.18)/pow(max(.2,1.+.18*.18+.36*mu),1.5);
  let rim=pow(max(0.,mu),7.);
  let nDim=select(1.,.68,night);
  let coolBase=mix(U.cloud.rgb*vec3f(.52,.60,.78),U.ambCol.rgb*.62+U.skyZen.rgb*.22,.30)*nDim;
  let warmTop=(U.cloud.rgb*1.06+U.sunCol.rgb*(.028+.022*U.tune1.z)*select(1.,.15,night))*nDim;
  for(var j=0;j<CLOUDN;j++){
   let d=cloudDens(p,w);
   if(d>.002){
    let s1=cloudDens(p+sun*.18,w);
    let s2=cloudDens(p+sun*.52,w);
    let opt=s1*1.75+s2*1.05;
    let beer=exp(-opt);
    let powder=1.-exp(-d*2.4);
    let lit=beer*(.48+.52*powder);
    let hGrad=smoothstep(1.08,2.18,p.y);
    let body=mix(coolBase,warmTop,clamp(hGrad*.68+lit*.42,0.,1.));
    let silver=U.sunCol.rgb*(lit*(.022+.028*hg+.095*rim)+.008*rim)*select(1.,.20,night);
    let alpha=1.-exp(-d*ds*3.6);
    cld+=(body+silver)*(alpha*tr);
    tr*=1.-alpha;
    if(tr<.015){break;}
   }
   p+=v*ds;
  }
  // High drifting wispy strata layer for horizon depth and golden-hour blush.
  let q=v*(3.2/max(v.y,.08))*vec3f(.16,1.,.16)+w*.65;
  let f1=textureSampleLevel(gas,samp,q,0.);
  let f2=textureSampleLevel(gas,samp,q*2.9+.18*f1.r,0.);
  let strata=smoothstep(.44,.70,f1.r+.38*(f2.g-.5))*smoothstep(.015,.14,h)*(1.-smoothstep(.35,.78,h));
  let strataAlpha=strata*select(.36,.14,night)*tr;
  let gapCol=vec3f(.95,.32,.30)*U.sunCol.rgb*.55+U.skyHor.rgb*.38;
  let blush=.62*U.effect.w*max(0.,mu);
  cld+=mix(U.cloud.rgb*.88*nDim,gapCol*nDim,blush)*strataAlpha;
  tr*=1.-strataAlpha;
 }
 let cover=smoothstep(.0,.073,h)*select(.91,.38,night);
 let trans=mix(1.,tr,cover);
 var c=skyCol*trans+cld*cover+U.sunCol.rgb*.0032*mie;
 if(night){
  let grid=v*380.;
  let d=length(fract(grid)-.5);
  let star=fract(sin(dot(floor(grid),vec3f(14.75,73.31,31.55)))*5192.);
  c+=trans*trans*smoothstep(.972,1.,star)*(1.-smoothstep(.04,.34,d))*smoothstep(.03,.16,h);
 }
 if(U.wx.y==0.){c=mix(c,c*vec3f(.62,.86,1.52)+vec3f(.012,.032,.085),smoothstep(.15,.76,r));}
 return mix(c,base,.24*U.wx.z);
}`
const iblSkyBake=common+/*wgsl*/`
@group(0) @binding(1) var samp:sampler;`+dome+/*wgsl*/`
@group(0) @binding(9) var outCube:texture_storage_2d_array<rgba16float,write>;
fn cubeDir(uv:vec2f,face:u32)->vec3f{
 let u=uv.x*2.-1.;let v=uv.y*2.-1.;
 if(face==0u){return normalize(vec3f(1.,-v,-u));}
 if(face==1u){return normalize(vec3f(-1.,-v,u));}
 if(face==2u){return normalize(vec3f(u,1.,v));}
 if(face==3u){return normalize(vec3f(u,-1.,-v));}
 if(face==4u){return normalize(vec3f(u,-v,1.));}
 return normalize(vec3f(-u,-v,-1.));
}
@compute @workgroup_size(8,8,1) fn cs(@builtin(global_invocation_id) id:vec3u){
 let dim=vec2f(textureDimensions(outCube));
 if(id.x>=u32(dim.x)||id.y>=u32(dim.y)||id.z>=6u){return;}
 let d=cubeDir((vec2f(id.xy)+.5)/dim,id.z);
 let horDir=normalize(vec3f(d.x,.025,d.z));
 var col=vec3f(0.);
 if(d.y>=0.){
  col=min(sky(d,vec2f(id.xy)),vec3f(6.));
 }else{
  let horCol=min(sky(horDir,vec2f(id.xy)),vec3f(4.));
  let sunBounce=.35+.45*max(0.,dot(horDir,U.sun.xyz));
  let summerGround=mix(U.ambCol.rgb*.54,U.grass.rgb*.24*U.sunCol.rgb+U.skyHor.rgb*.28,sunBounce);
  let winterGround=U.ambCol.rgb*.82+U.skyHor.rgb*.24;
  let groundCol=mix(summerGround,winterGround,U.wx.z);
  col=mix(horCol*.78,groundCol,smoothstep(0.,-.55,d.y));
 }
 textureStore(outCube,id.xy,id.z,vec4f(col,1.));
}
`
const iblPrefilter=/*wgsl*/`
struct IblParams{rough:f32,size:f32,p0:f32,p1:f32};
@group(0) @binding(0) var<uniform> P:IblParams;
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var srcCube:texture_cube<f32>;
@group(0) @binding(3) var dstCube:texture_storage_2d_array<rgba16float,write>;
fn cubeDir(uv:vec2f,face:u32)->vec3f{
 let u=uv.x*2.-1.;let v=uv.y*2.-1.;
 if(face==0u){return normalize(vec3f(1.,-v,-u));}
 if(face==1u){return normalize(vec3f(-1.,-v,u));}
 if(face==2u){return normalize(vec3f(u,1.,v));}
 if(face==3u){return normalize(vec3f(u,-1.,-v));}
 if(face==4u){return normalize(vec3f(u,-v,1.));}
 return normalize(vec3f(-u,-v,-1.));
}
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
}
`
const scene=common+light+dome+groundsLib+/*wgsl*/`
@group(0) @binding(5) var ambient:texture_3d<f32>;
@group(0) @binding(6) var contacts:texture_2d<f32>;
@group(0) @binding(7) var weaponShadow:texture_depth_2d;
@group(0) @binding(9) var forgeTex:texture_2d_array<f32>;
@group(0) @binding(13) var envCube:texture_cube<f32>;
struct VIn{@builtin(instance_index) k:u32,@location(0) p:vec3f,@location(1) n:vec4f,@location(2) obj:vec4f};
struct Out{@builtin(position) clip:vec4f,@location(0) p:vec3f,@location(1) n:vec3f,@location(2) @interpolate(flat) id:u32,@location(3) tint:f32};
struct WIn{@location(0) p:vec3f,@location(1) n:vec4f,@location(2) uv:vec2f,@location(3) info:vec2f,@location(4) tan:vec4f};
struct WOut{@builtin(position) clip:vec4f,@location(0) p:vec3f,@location(1) n:vec3f,@location(2) t:vec3f,@location(3) uv:vec2f,@location(4) info:vec2f,@location(5) cav:f32,@location(6) @interpolate(flat) id:u32};
fn world(i:VIn)->Out{
 let id=u32(round(i.n.w*127.));
 var p=i.p;
 let a=dot(i.obj.xz,vec2f(17.,61.));
 let rot=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
 var norm=i.n.xyz;
 let seed=fract(a*.154);
  var tint=seed;
  if(id==3u||id==4u||id==7u){
    let dp=distance(i.obj.xyz,U.cam.xyz);
    if(id!=7u){
      let wind=.19*sin(dot(i.obj.xz,vec2f(.83,.41))-U.cam.w*2.)+.07*sin(a+U.cam.w*3.);
      p.x+=p.y*p.y*wind;
      tint=clamp(i.p.y*2.8,0.,1.);
    }
    let xz=rot*p.xz;
    p=i.obj.xyz+vec3f(xz.x,p.y*(.78+seed*.43),xz.y)*i.obj.w*(1.-smoothstep(38.*U.res.z,58.*U.res.z,dp));
    let nn=rot*norm.xz;norm=vec3f(nn.x,norm.y,nn.y);
  }else if(id==1u&&U.wx.z>.5){
    // Distort the long crests along the wind. Use the same displacement in shadowVS.
    let a=p.z*2.7+.54*p.x+1.5*sin(.81*p.x+.53*p.z);
    let b=1.08*p.z-.49*p.x;
    p.y+=.145+.048*sin(a)+.074*sin(b);
    norm=normalize(norm+vec3f(.036*cos(b)-.04*cos(a),0.,-.123*cos(a)-.08*cos(b)));
  }
  let q=p-U.cam.xyz;
  return Out(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p,norm,id,tint);
}
@vertex fn vs(i:VIn)->Out{return world(i);}
@vertex fn shadowVS(i:VIn)->Out{
 var o=world(i);
 let a=lightuv(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;
}
@vertex fn weaponShadowVS(i:VIn)->Out{
 var o=world(i);
 // Slight blade-width guard prevents edge-on thin swords from breaking into dotted shadow streaks.
 if(o.id==5u||o.id==9u){o.p+=normalize(o.n)*.008;}
 let a=fieldLightUV(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;
}
@fragment fn shadowFS(i:Out){}
@vertex fn weaponVS(i:WIn)->WOut{
 let id=u32(round(i.n.w*127.));
 var p=i.p;
 if(id==19u){
  // Smooth wind wave on Dragon Slayer leather tails; livelier gusts on weathered cloth ribbons (info.y > 1).
  let w=clamp(i.info.x,0.,1.);
  let k=w*w;
  let t=U.cam.w;
  let isCloth=i.info.y>1.;
  let ph=w*select(2.2,3.4,isCloth)+i.info.y*3.14+dot(p.xz,vec2f(.18,.13))*select(0.,1.,isCloth);
  let gust=1.+select(0.,.38*sin(t*.72+p.x*.12)+.45*U.wx.z,isCloth);
  let s=sin(t*select(2.1,2.9,isCloth)-ph)*.62+sin(t*select(1.15,5.3,isCloth)-ph*.68+1.1)*.38;
  let wd=vec3f(.82,.05,.57);
  p+=wd*(k*select(.24,.34,isCloth)*gust*(.60+.40*s));
  p+=vec3f(-wd.z,0.,wd.x)*(k*select(.07,.12,isCloth)*gust*sin(t*select(1.65,3.2,isCloth)-ph*.85+1.8));
  p.y+=k*(select(.07,.11,isCloth)*gust*sin(t*select(1.85,2.7,isCloth)-ph*.75)-select(.02,.03,isCloth));
 }
 let q=p-U.cam.xyz;
 return WOut(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p,i.n.xyz,i.tan.xyz,i.uv,i.info,clamp(i.tan.w,0.,1.),id);
}
@fragment fn back(i:Screen)->@location(0) vec4f{return vec4f(sky(normalize(ray(i.uv)),i.p.xy),1.);}
fn stone(p:vec3f,n:vec3f)->vec4f{
 let an=abs(n);
 let basis=mat2x2f(.869,-.494,.494,.869);
 // Branchless 2-fetch rotated biplanar projection (dominant + median axes, n^4 blend).
 let ma=select(select(2u,1u,an.y>=an.z),select(2u,0u,an.x>=an.z),an.x>=an.y);
 let mi=select(select(2u,1u,an.y<an.z),select(2u,0u,an.x<an.z),an.x<an.y);
 let me=3u-ma-mi;
 let uvA=select(select(basis*p.xy+.61,basis*p.xz+.36,ma==1u),basis*p.zy,ma==0u);
 let uvB=select(select(basis*p.xy+.61,basis*p.xz+.36,me==1u),basis*p.zy,me==0u);
 let wA=select(select(an.z,an.y,ma==1u),an.x,ma==0u);
 let wB=select(select(an.z,an.y,me==1u),an.x,me==0u);
 let w2=vec2f(wA,wB)*vec2f(wA,wB);
 let w=w2*w2;
 return (map(uvA)*w.x+map(uvB)*w.y)/max(w.x+w.y,.0001);
}
fn perturbBump(p:vec3f,nBase:vec3f,h:f32,strength:f32)->vec3f{
 let dPdx=dpdx(p);let dPdy=dpdy(p);
 let r1=cross(dPdy,nBase);let r2=cross(nBase,dPdx);
 let detN=dot(dPdx,r1);
 let slope=dpdx(h)*r1+dpdy(h)*r2;
 if(abs(detN)>1e-5){
  let sGrad=slope*sign(detN)*inverseSqrt(detN*detN+.18*dot(slope,slope)+1e-10);
  return normalize(nBase-sGrad*strength);
 }
 return nBase;
}
fn vogelDisk(k:u32,n:u32,phi:f32)->vec2f{
 let r=sqrt((f32(k)+.5)/f32(n));
 let th=f32(k)*2.39996323+phi;
 return vec2f(cos(th),sin(th))*r;
}
fn sampleFieldShadow(l:vec3f,snow:bool,soft:f32,phi:f32,zBias:f32)->f32{
 let dim=vec2f(textureDimensions(weaponShadow));
 let taps=select(8u,9u,PCF);
 let rad=select(1.25+soft*1.75,2.15+soft*2.45,snow)/dim;
 var v=0.;
 for(var k=0u;k<taps;k++){
  v+=textureSampleCompareLevel(weaponShadow,comp,l.xy+vogelDisk(k,taps,phi)*rad,l.z-zBias);
 }
 return v/f32(taps);
}
fn sampleWideShadow(l:vec3f,snow:bool,phi:f32,zBias:f32)->f32{
 if(any(abs(l-.5)>vec3f(.499))){return 1.;}
 let dim=vec2f(textureDimensions(shadow));
 let taps=select(8u,9u,PCF);
 let rad=select(1.45,2.30,snow)/dim;
 var v=0.;
 for(var k=0u;k<taps;k++){
  v+=textureSampleCompareLevel(shadow,comp,l.xy+vogelDisk(k,taps,phi)*rad,l.z-zBias);
 }
 return v/f32(taps);
}
fn pcf(p:vec3f,n:vec3f,soft:f32,fragXY:vec2f)->f32{
 let snow=U.wx.z>.5;
 let ndl=max(0.,dot(n,U.sun.xyz));
 let slope=clamp(1.-ndl,0.,1.);
 let phi=ign(fragXY)*6.2831853;
 let pClose=p+n*(.032+.095*slope)+U.sun.xyz*.012;
 let zClose=.00008+.00024*slope;
 let f=fieldLightUV(pClose);
 let edge=max(abs(f.x-.5),max(abs(f.y-.5),abs(f.z-.5)));
 if(edge<.47){return sampleFieldShadow(f,snow,soft,phi,zClose);}
 let pWide=p+n*(.065+.185*slope)+U.sun.xyz*.02;
 let zWide=.00010+.00028*slope;
 let w=sampleWideShadow(lightuv(pWide),snow,phi,zWide);
 if(edge>.498){return w;}
 return mix(sampleFieldShadow(f,snow,soft,phi,zClose),w,smoothstep(.47,.498,edge));
}
fn envSky(r:vec3f)->vec3f{
 let sun=U.sun.xyz;
 let up=smoothstep(-.35,.65,r.y);
 let ground=U.ambCol.rgb*.46;
 let skyTone=mix(U.skyHor.rgb*.82+U.ambCol.rgb*.38,U.skyZen.rgb*1.22+U.ambCol.rgb*.32,smoothstep(.02,.68,max(0.,r.y)));
 let base=mix(ground,skyTone,up);
 let sunGlint=U.sunCol.rgb*pow(max(0.,dot(r,sun)),12.)*.85*smoothstep(-.12,.18,r.y);
 return base+sunGlint;
}
fn pbrLight(albedo:vec3f,n:vec3f,viewDir:vec3f,l:vec3f,roughIn:f32,metal:f32,occ:f32,sunShad:f32)->vec3f{
 let r=clamp(roughIn,.06,1.);
 let a=r*r;let a2=a*a;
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
 let celNdl=mix(ndl,smoothstep(.16,.40,ndl)*.76+.24*smoothstep(.56,.82,ndl),U.tune1.x);
 let direct=(kD*albedo/3.1415926+spec)*U.sunCol.rgb*(celNdl*sunShad)*2.35;
 let skyUp=clamp(.5+.5*n.y,0.,1.);
 let cubeDiff=textureSampleLevel(envCube,samp,n,4.).rgb;
 let hemiBase=mix(U.ambCol.rgb*.82,mix(U.skyHor.rgb*.46+U.ambCol.rgb*.48,U.skyZen.rgb*.60+U.ambCol.rgb*.45,skyUp),skyUp);
 let hemi=mix(hemiBase,cubeDiff*.95,.48);
 let bounceDir=normalize(vec3f(-l.x,.26,-l.z));
 let bounce=max(0.,dot(n,bounceDir))*U.sunCol.rgb*.055;
 let envF=f0+(max(vec3f(1.-r),f0)-f0)*pow(clamp(1.-ndv,0.,1.),5.);
 let specIBL=textureSampleLevel(envCube,samp,reflect(-viewDir,n),r*4.).rgb*envF*mix(.58,.12,r);
 let aoVis=occ*mix(.55,1.,occ);
 let aoCol=vec3f(aoVis)+albedo*(1.-aoVis)*aoVis*.75;
 let shMask=1.-celNdl*sunShad;
 let coolFill=mix(vec3f(1.),vec3f(.86,.93,1.12),shMask*(.36+.26*max(0.,U.tune1.y)));
 let liftTint=max(0.,U.tune1.y)*shMask*(U.ambCol.rgb*.62+vec3f(.016,.026,.048));
 let darkMul=1.+min(0.,U.tune1.y)*.55*shMask;
 let indirect=(albedo*(1.-metal)*(hemi*coolFill+bounce+liftTint)*aoCol+specIBL*occ)*darkMul;
 return direct+indirect;
}
fn heightFog(p:vec3f,d:f32,v:vec3f,col:vec3f)->vec3f{
 let dens=U.effect.z*U.tune1.w*select(1.,1.05,U.wx.z>.5);
 let y0=select(1.5,2.5,U.wx.z>.5);
 let invH=select(.078,.092,U.wx.z>.5);
 let dy=(p.y-U.cam.y)*invH;
 let yStart=clamp((U.cam.y-y0)*invH,-3.,6.);
 let seg=max(0.,d-9.);
 let hFactor=select(exp(-yStart),exp(-yStart)*(1.-exp(-dy))/dy,abs(dy)>.005);
 let tau=dens*seg*clamp(hFactor,.06,2.6)*(.20+.80*smoothstep(24.,82.,d));
 let fogAmt=clamp(1.-exp(-tau),0.,.94);
 let mu=max(0.,dot(-v,U.sun.xyz));
 let g=.72;
 let mie=min((1.-g*g)/pow(max(.08,1.+g*g-2.*g*mu),1.5),6.);
 let baseAir=mix(U.fogCol.rgb,vec3f(.12,.21,.34),smoothstep(24.,58.,d)*U.effect.w*.75);
 let inscatter=U.sunCol.rgb*(.022*mie*smoothstep(.08,.65,fogAmt))*(.30+.55*U.effect.w)*select(1.,.25,U.wx.y==4.);
 return mix(col,baseAir+inscatter,fogAmt);
}
@fragment fn weaponFS(i:WOut)->@location(0) vec4f{
 let p=i.p;let id=i.id;let geoN=normalize(i.n);
 let eye=U.cam.xyz-p;let v=normalize(eye);let d=length(eye);
 let sun=U.sun.xyz;let key=U.sunCol.rgb;let amb=U.ambCol.rgb;
 let ao=textureSampleLevel(ambient,samp,(p+vec3f(80.,17.,80.))/vec3f(160.,32.,160.),0.).r;
 let cont=textureSampleLevel(contacts,samp,clamp(p.xz/112.+.5,vec2f(.001),vec2f(.999)),0.);
 let seed=i.info.y;let groundH=i.info.x;let cav=max(.35,i.cav);
 // Reconstruct orthonormal TBN with T along blade/grip primary axis.
 var T=i.t-geoN*dot(i.t,geoN);
 let tLen=length(T);
 T=select(normalize(cross(geoN,select(vec3f(0,1,0),vec3f(1,0,0),abs(geoN.y)>.92))),T/max(tLen,.0001),tLen>.001);
 let B=cross(geoN,T);
 let isLeather=id==8u||id==11u||id==18u||id==19u;
 let isPale=id==18u||id==19u;
 let isCloth=id==19u&&seed>1.;
 let isCollar=id==20u;
 let isWood=id==17u;
 let isDS=id==15u||id==16u;
 let isBlade=id==5u||id==9u||id==16u;
 let isGuard=id==6u||id==10u;
 let layer=select(select(select(0u,1u,isGuard),2u,isLeather),3u,isWood);
 let dsLayer=select(layer,4u,isDS);
 let uvShift=vec2f(seed*.73,fract(seed*3.17)*.61);
 let fm=textureSample(forgeTex,samp,i.uv+select(uvShift,vec2f(0.),isLeather||isDS),dsLayer);
 let fmFine=textureSample(forgeTex,samp,select(i.uv*2.2+vec2f(.29,.17),i.uv.yx*vec2f(1.35,1.85)+vec2f(.17,.41),isDS),select(layer,0u,isDS));
 let fmMacro=textureSample(forgeTex,samp,i.uv*vec2f(.48,.58)+vec2f(.23,.37),4u);
 // Perturb normal from cached slope map (higher relief on leather wrap & forged iron).
 let dpDS=p.xz-vec2f(-4.4,0.);
 let dsX=dpDS.x*.9359-dpDS.y*.3523;
 let dsZ=dpDS.x*.3523+dpDS.y*.9359;
 let dsY=groundH;
 let dsBladeMask=clamp((1.-smoothstep(1.91,1.965,dsY))+smoothstep(.252,.268,abs(dsX))*(1.-smoothstep(2.14,2.20,dsY)),0.,1.);
 let nStr=select(select(select(.58,.82,isGuard||id==15u),1.25,isLeather||isWood),.44,id==19u);
 var slope=(fm.rg-.5)*nStr+(fmFine.rg-.5)*select(select(.22,.06,isLeather),select(.22*dsBladeMask,.42,id==16u),isDS);
 if(isDS){slope+=(fmMacro.rg-.5)*.38*dsBladeMask;}
 var dsHeroScr=0.;
 if(isDS&&dsBladeMask>.01){
  // Organic tapered long slashes across the blade face (broken slightly by pitted surface).
  let sFlip=select(.13,0.,dsZ>=0.);
  let bx=dsX+sFlip*.25;
  let sn=map(vec2f(bx*5.5+sFlip,dsY*4.2));
  let jx=(sn.r-.5)*.014;let jy=(sn.g-.5)*.014;
  let brk=.45+.55*smoothstep(.22,.76,fm.a+.35*(sn.b-.5));
  let d1=(1.-smoothstep(.0016,.0055,abs(dsY+jy+(bx+jx)*1.16-1.66)))*(1.-smoothstep(.16,.31,abs(bx+.04)));
  let d2=(1.-smoothstep(.0014,.0048,abs(dsY+jy+(bx+jx)*1.24-1.54)))*(1.-smoothstep(.14,.28,abs(bx-.03)));
  let d3=(1.-smoothstep(.0018,.0060,abs(dsY+jy+(bx+jx)*1.04-1.15)))*(1.-smoothstep(.18,.33,abs(bx+.01)));
  let d4=(1.-smoothstep(.0015,.0052,abs(dsY+jy+(bx+jx)*1.34-.72)))*(1.-smoothstep(.15,.29,abs(bx-.05)));
  let d5=(1.-smoothstep(.0014,.0048,abs(dsY+jy+(bx+jx)*.88-1.82)))*(1.-smoothstep(.14,.27,abs(bx+.06)));
  let c1=(1.-smoothstep(.0014,.0050,abs(dsY+jy-(bx+jx)*1.22-1.34)))*(1.-smoothstep(.13,.26,abs(bx-.04)));
  let c2=(1.-smoothstep(.0014,.0048,abs(dsY+jy-(bx+jx)*1.42-.80)))*(1.-smoothstep(.12,.25,abs(bx+.07)));
  let v1=(1.-smoothstep(.0014,.0048,abs(bx+jx-.08-dsY*.03)))*(1.-smoothstep(.24,.44,abs(dsY-1.22)));
  let v2=(1.-smoothstep(.0014,.0048,abs(bx+jx+.11+dsY*.025)))*(1.-smoothstep(.22,.40,abs(dsY-.78)));
  let slashDiag=max(max(d1,d2),max(d3,max(d4,d5)));
  let slashCross=max(c1,c2)*.78;
  let slashVer=max(v1,v2)*.68;
  dsHeroScr=max(max(slashDiag,slashCross),slashVer)*brk*dsBladeMask;
  slope+=vec2f((slashDiag-slashCross)*.28,(slashVer*.26+(slashDiag+slashCross)*.28))*dsHeroScr;
 }
 let N=normalize(geoN+T*slope.x+B*slope.y);
 // Tokuyoshi-Kaplanyan geometric specular AA (evaluated outside divergent branches for uniform control flow).
 let dndu=dpdx(N);let dndv=dpdy(N);
 let specVar=min(.25*(dot(dndu,dndu)+dot(dndv,dndv)),.10);
 if(isCloth){
  let f1=map(i.uv*vec2f(14.,38.)+vec2f(seed*3.1,seed*1.7)).r;
  let f2=map(i.uv*vec2f(31.,82.)+vec2f(seed*5.3,1.9)).g;
  let fbm=f1*.64+f2*.36;
  let fray=max(smoothstep(.018,.048,abs(i.uv.y))*.85,smoothstep(.58,1.,clamp(groundH,0.,1.))*.95);
  if(fbm<fray*.78){discard;}
 }
 // GroundsJS 3-scale grain & reactive bed for physically grounded soil/snow blade collars.
 let g3W=groundGrain3(p.xz,d);
 let trW=groundTrackAt(p.xz);
 // Ground-contact soil, subtle localized rust patches and pitting near the buried base.
 let baseMask=1.-smoothstep(-.04,.45+seed*.20,groundH);
 let soilMask=smoothstep(.28,.80,baseMask*(.62+.42*(1.-fm.a)+.24*g3W.r+trW.b*.22))*select(1.,.20,isLeather)*select(1.,0.,isPale||isCollar);
 let rustField=fm.a*.64+fmFine.a*.36;
 let rustPatch=smoothstep(.48,.82,map(p.xz*.55+vec2f(seed*3.7,p.y*.45)).r);
 let rustRate=select(.14+seed*.32,.12,isDS);
 let rustMask=smoothstep(.70-.18*rustRate,.90-.15*rustRate,(1.-rustField)+baseMask*.38)*(.28+.72*rustPatch)*select(1.,0.,isLeather||isWood||isCollar);
 let pitDark=1.-.24*smoothstep(.58,.92,1.-fm.a)*select(1.,.24,isLeather);
 // Cohesive metallic PBR parameters: surface texture driven by roughness & normals, not stone-like albedo noise.
 var baseCol=vec3f(.5);var metal=.92;var rough=.32;var aniso=0.;
 if(id==5u||id==9u){
  let edge=id==9u;
  let bright=mix(.46,.78,seed);
  let steelTint=mix(U.steel.rgb*.82,vec3f(.76,.80,.86),bright)*(.84+.24*fm.a);
  baseCol=select(steelTint*.80,mix(steelTint,vec3f(.90,.92,.95),.62),edge);
  metal=select(.92,.97,edge);
  rough=select(clamp(.16+fm.b*.68+.06*(1.-seed),.16,.66),clamp(.10+fm.b*.30,.10,.26),edge);
  aniso=select(.56,.68,edge);
 }else if(id==15u||id==16u){
  let bevel=id==16u;
  // Dark pitted gunmetal flat vs cooler honed bevel, overlaid with multi-directional raised scratches.
  let bakedScr=max(smoothstep(.56,.88,fm.a),smoothstep(.60,.90,fmMacro.a)*.78*dsBladeMask);
  let horGrind=smoothstep(.60,.90,fmFine.a)*select(.34*dsBladeMask,.78,bevel);
  let scrHi=clamp(max(max(bakedScr,horGrind),dsHeroScr*.88),0.,1.);
  let pitGrain=.72+.44*min(fm.a,.58)/.58;
  let rawIron=vec3f(.19,.205,.225)*pitGrain;
  let chipEdge=vec3f(.54,.58,.63)*(.80+.26*fmFine.a);
  let scrCol=select(vec3f(.47,.50,.54),vec3f(.75,.79,.83),bevel);
  baseCol=mix(select(rawIron,chipEdge,bevel),scrCol,scrHi*select(.56,.46,bevel));
  metal=mix(select(.82,.96,bevel),.96,scrHi*.65);
  rough=mix(select(clamp(.46+fm.b*.40,.42,.86),clamp(.16+fmFine.b*.30,.14,.40),bevel),select(.24,.12,bevel),scrHi*.68);
  aniso=select(.18,.68,bevel);
 }else if(id==6u||id==10u){
  let brass=id==10u;
  // Tarnished muted antique bronze/brass rather than bright paint.
  let castCol=select(U.steel.rgb*.54,vec3f(.48,.37,.22),brass);
  baseCol=castCol*(.80+.30*fm.a);
  metal=select(.88,.93,brass);
  rough=clamp(.22+fm.b*.46,.20,.68);
 }else if(isLeather){
  let hSel=fract(seed*3.7);
  let clothHue=select(select(vec3f(.46,.16,.15),vec3f(.56,.46,.33),hSel>.33),vec3f(.24,.30,.39),hSel>.66);
  let wrapCol=select(select(select(vec3f(.18,.11,.085),vec3f(.24,.15,.105),id==11u),select(vec3f(.62,.54,.42),vec3f(.72,.63,.49),id==19u),isPale),clothHue,isCloth);
  baseCol=wrapCol*select(.56+.68*fm.a,.82+.28*fm.a,id==19u);
  metal=0.;
  rough=clamp(fm.b*.94+.06,.48,.95);
 }else if(isCollar){
  let dryDirt=vec3f(.13,.105,.082)*(.78+.42*g3W.r)*(.86+.26*fm.a);
  let grassTint=mix(dryDirt,vec3f(.16,.19,.10)*(.82+.32*g3W.g),smoothstep(.02,.07,groundH)*.38*(1.-U.wx.z));
  baseCol=mix(grassTint,vec3f(.86,.91,.98)*(.88+.18*g3W.r),U.wx.z);
  metal=0.;
  rough=mix(.94,.52,U.wx.z);
 }else{
  baseCol=vec3f(.22,.16,.11)*(.66+.50*fm.a);
  metal=0.;
  rough=clamp(fm.b,.56,.94);
 }
 // Apply localized rust and buried-tip soil over metal/wood.
 let rustCol=vec3f(.22,.092,.042)*(.8+.35*fmFine.a);
 baseCol=mix(baseCol,rustCol,rustMask*.62);
 metal=mix(metal,.24,rustMask*.72);
 rough=mix(rough,.84,rustMask*.70);
 // Dried dark maroon blood stains on the Dragon Slayer blade: centre splotch + organic drips,
 // lower-left smear & sharp dabs, right-edge vertical streaks, and bottom-edge smear.
 if(isDS&&dsBladeMask>.01){
  let bFlip=select(.31,0.,dsZ>=0.);
  let bxB=select(-dsX,dsX,dsZ>=0.);
  let w1=map(vec2f(bxB*2.4+bFlip,dsY*1.55+.17));
  let w2=map(vec2f(bxB*6.2+.41,dsY*4.5+bFlip));
  let wx=bxB+(w1.r-.5)*.12+(w2.r-.5)*.036;
  let wy=dsY+(w1.g-.5)*.18+(w2.g-.5)*.045;
  // 1. Large irregular splotch near the middle of the blade + broken organic drip trails below it.
  let dMid=length(vec2f((wx+.01)/.19,(wy-.94)/.31));
  let midSplotch=smoothstep(1.08,.26,dMid+(w1.g-.5)*.48)*(.56+.44*w2.r);
  let dw1=.014+.010*w2.r;
  let drip1=smoothstep(dw1,.003,abs(bxB+.036+(w1.r-.5)*.028))*smoothstep(.20,.44,dsY)*smoothstep(.92,.66,dsY)*smoothstep(.22,.62,w2.g+.18);
  let drip2=smoothstep(.011+.008*w1.g,.0025,abs(bxB-.048+(w2.r-.5)*.024))*smoothstep(.34,.56,dsY)*smoothstep(.88,.64,dsY)*smoothstep(.28,.68,w1.r+.15);
  // 2. Smeared patch + sharper dried dabs on lower left.
  let dLL=length(vec2f((wx+.24)/.16,(wy-.50)/.34));
  let llSmear=smoothstep(1.08,.26,dLL+(w1.r-.5)*.44)*(.55+.45*w2.g);
  let dab1=1.-smoothstep(.014,.026,length(vec2f(bxB+.288,(dsY-.45)*.72)));
  let dab2=1.-smoothstep(.012,.024,length(vec2f(bxB+.258,(dsY-.68)*.78)));
  let dab3=1.-smoothstep(.010,.020,length(vec2f(bxB+.302,(dsY-.81)*.82)));
  let dab4=1.-smoothstep(.011,.022,length(vec2f(bxB+.218,(dsY-.34)*.75)));
  let dab5=1.-smoothstep(.010,.019,length(vec2f(bxB+.276,(dsY-.56)*.80)));
  let llDabs=max(max(max(dab1,dab2),max(dab3,dab4)),dab5);
  // 3. Vertical streaks along the right edge.
  let rStrTex=map(vec2f(bxB*9.5+.23,dsY*.72+bFlip)).r;
  let rightBand=smoothstep(.13,.29,bxB+(w1.r-.5)*.06)*smoothstep(.10,.30,dsY)*smoothstep(1.48,1.02,dsY);
  let rLine=smoothstep(.018,.004,abs(bxB-.242+(w1.g-.5)*.024))*smoothstep(.22,.40,dsY)*smoothstep(1.38,1.02,dsY)*smoothstep(.20,.58,w2.r+.15);
  let rightStreaks=max(rightBand*smoothstep(.30,.66,rStrTex+.24*(w2.g-.5)),rLine*.82);
  // 4. Smear along the bottom edge near the ground.
  let botSmear=smoothstep(.58,.12,wy+(w1.r-.5)*.17)*smoothstep(-.02,.08,dsY)*(.55+.45*smoothstep(.22,.74,w1.g*.6+w2.r*.4));
  let bloodMask=clamp(max(max(midSplotch,max(drip1,drip2)),max(max(llSmear,llDabs),max(rightStreaks,botSmear)))*dsBladeMask,0.,1.);
  let bloodDark=mix(vec3f(.34,.028,.028),vec3f(.17,.013,.015),smoothstep(.45,.90,bloodMask));
  let bloodCol=bloodDark*(.78+.42*w2.r);
  baseCol=mix(baseCol,bloodCol,bloodMask*.92);
  metal=mix(metal,.06,bloodMask*.88);
  rough=mix(rough,.66,bloodMask*.74);
 }
 let baseWet=clamp(G.env.x+trW.a*.55,0.,1.)*baseMask*select(1.,0.,U.wx.y==4.);
 let soilCol=vec3f(.095,.078,.062)*(.76+.46*g3W.r)*(1.-.32*baseWet);
 baseCol=mix(baseCol,soilCol,soilMask*.90);
 metal=mix(metal,0.,soilMask);
 rough=mix(rough,mix(.93,.48,baseWet),soilMask);
 baseCol*=pitDark*(1.-.18*baseWet*(1.-soilMask));
 // Direct shadow + self-shadowing from high-res weapon shadow map.
 let vis=pcf(p,geoN,0.,i.clip.xy);
 let broad=map(p.xz*.013);
 let pool=length((p.xz-vec2f(-1.,1.))*vec2f(.075,.068))+.90*(broad.x-.49)+.24*(broad.g-.58);
 let opening=mix(1.,1.-smoothstep(.66,1.56,pool),U.effect.w);
 let directVis=vis*(.12+.88*opening);
 let ndl=max(0.,dot(N,sun));
 let ndv=max(.001,dot(N,v));
 let H=normalize(sun+v);
 let ndh=max(0.,dot(N,H));
 let vdh=max(0.,dot(v,H));
 let aaRough=sqrt(sqrt(clamp(rough*rough*rough*rough+specVar,1e-4,1.)));
 let r2=aaRough*aaRough;
 // Anisotropic GGX specular along blade length T with geometric specular AA.
 let aT=max(.035,r2*(1.-aniso));
 let aB=max(.035,r2*(1.+aniso));
 let tdh=dot(T,H);let bdh=dot(B,H);
 let denom=(tdh*tdh)/(aT*aT)+(bdh*bdh)/(aB*aB)+ndh*ndh;
 let D=1./(3.14159*aT*aB*max(.0001,denom*denom));
 let kG=(aaRough+1.)*(aaRough+1.)*.125;
 let G=(ndv/(ndv*(1.-kG)+kG))*(ndl/(ndl*(1.-kG)+kG));
 let F0=mix(vec3f(.04),baseCol,metal);
 let F=F0+(vec3f(1.)-F0)*pow(1.-vdh,5.);
 let spec=D*G*F/max(.001,4.*ndv*ndl+.001);
 let diff=(vec3f(1.)-F)*(1.-metal)*baseCol/3.14159;
 // Indirect lighting: deep indigo shadow side + crisp anisotropic sky reflection.
 let hemi=.42+.58*clamp(N.y*.5+.5,0.,1.);
 let baseOcc=(1.-.54*cont.r*smoothstep(.55,-.05,groundH))*(1.-.22*baseMask*(1.-g3W.r));
 let occ=ao*cav*baseOcc;
 let Fenv=F0+(max(vec3f(1.-aaRough),F0)-F0)*pow(1.-ndv,4.2);
 let cubeIrr=textureSampleLevel(envCube,samp,N,4.).rgb;
 let cubeSpec=textureSampleLevel(envCube,samp,reflect(-v,N),aaRough*4.).rgb;
 let envDiff=(1.-metal)*baseCol*mix(amb*hemi*1.32,cubeIrr*1.12,.55);
 let envRefl=cubeSpec*Fenv*(1.-.28*aaRough)*mix(.72,1.,smoothstep(-.45,.35,N.y))
  +baseCol*mix(amb,cubeIrr,.55)*(.16+.22*fm.a)*metal*hemi;
 // Warm backlit grazing rim on blade edges, bevels, guard tops and shoulders.
 let backAlign=pow(max(0.,dot(-v,sun)),1.7);
 let fresRim=pow(1.-ndv,2.6);
 let sideCatch=smoothstep(.12,.72,abs(dot(N,normalize(cross(vec3f(0,1,0),sun)))))*select(.14,.78,id==9u||id==16u);
 let rimMask=select(select(.36,.80,isGuard),1.25,id==9u||id==16u);
 let topCatch=pow(max(0.,N.y),3.0)*select(.18,.58,isGuard||id==16u);
 let rimVis=.22+.78*vis;
 let rim=key*rimVis*(.34+.66*opening)*((fresRim*rimMask+sideCatch)*(.55+1.15*backAlign)+topCatch)*mix(vec3f(.42),baseCol*1.6,metal);
 let clothRim=pow(1.-ndv,2.2)*(.35+.85*backAlign);
 let leatherTrans=select(vec3f(0.),key*baseCol*select(.09+.22*backAlign,.22+.62*backAlign+.34*clothRim,isCloth)*(.45+.55*vis),id==19u);
 let celW=mix(ndl,smoothstep(.16,.40,ndl)*.76+.24*smoothstep(.56,.82,ndl),U.tune1.x);
 let wSh=1.-celW*directVis;
 let wLift=max(0.,U.tune1.y)*wSh*(amb*.52+vec3f(.014,.024,.044))*baseCol*(1.-metal*.5);
 let wDark=1.+min(0.,U.tune1.y)*.50*wSh;
 var c=(diff*celW+spec*celW)*key*directVis*2.6+((envDiff+envRefl)*occ+wLift)*wDark+rim*cav+leatherTrans;
 // Winter snow caps on upward faces, base snow mounding & rime in Dragon Slayer notches.
 if(U.wx.z>.5){
  let cap=smoothstep(.26,.68,N.y+.12*(fm.a-.5))*select(1.,.35,isLeather);
  let baseSnow=smoothstep(.26,-.04,groundH+.08*(fm.a-.5)+.06*(g3W.r-.5)-trW.g*.08)*select(1.,0.,isLeather);
  let notchRime=select(0.,smoothstep(.76,.52,cav)*.58,isDS);
  let frost=select(0.,smoothstep(.74,.94,1.-fm.a)*.18,isBlade||id==15u);
  let ice=vec3f(.89,.94,1.0)*(amb*(.50+.45*N.y)+key*(.08+.84*ndl)*vis)*(.84+.22*fm.a);
  c=mix(c,ice,max(max(cap,baseSnow*.82),max(frost,notchRime)));
 }
 return vec4f(heightFog(p,d,v,c),1.);
}
@fragment fn foliageFS(i:Out)->@location(0) vec4f{return surface(i);}
@fragment fn fs(i:Out)->@location(0) vec4f{return surface(i);}
fn hillPathDist(p:vec2f)->f32{
  let d0=groundWayDist(p,vec2f(15.,16.),vec2f(6.5,8.5));
  let d1=groundWayDist(p,vec2f(6.5,8.5),vec2f(.2,3.2));
  let d2=groundWayDist(p,vec2f(.2,3.2),vec2f(-4.4,0.));
  return min(d0,min(d1,d2));
}
fn surface(i:Out)->vec4f{
  let p=i.p;let id=i.id;let normal=normalize(i.n);
  let eye=U.cam.xyz-p;let v=normalize(eye);let d=length(eye);
  let sun=U.sun.xyz;let key=U.sunCol.rgb;
  let amb=U.ambCol.rgb;
  let night=U.wx.y==4.;
  if(id==2u){
    let blue=mix(U.fogCol.rgb,vec3f(.11,.20,.34),U.effect.w*.85);
    let f=stone(p*.038,normal);let crag=stone(p*.12,normal);
    let nHill=perturbBump(p,normal,f.r*.55+crag.g*.45,mix(.08,.02,smoothstep(60.,240.,d)));
    let treeBand=smoothstep(-2.,4.,p.y)*(1.-smoothstep(6.,11.,p.y))*smoothstep(-10.,-35.,p.x)*smoothstep(.35,.72,crag.r);
    let baseRock=mix(vec3f(.19,.20,.21),vec3f(.30,.31,.33),f.g)*(.72+.52*crag.g);
    let hillAlbedo=mix(baseRock,vec3f(.08,.11,.07),treeBand*.65*(1.-U.wx.z));
    let snowHill=mix(hillAlbedo,vec3f(.86,.91,.98)*(.82+.28*f.g),U.wx.z*smoothstep(.15,.65,nHill.y+.20*(f.r-.5)));
    let litHill=pbrLight(snowHill,nHill,v,sun,mix(.88,.62,U.wx.z),0.,.78+.22*nHill.y,mix(.55,.85,U.wx.z));
    let hfHill=heightFog(p,d,v,litHill);
    let feet=1.-smoothstep(-4.,13.,p.y+(f.r-.5)*4.);
    let mist=clamp(1.-exp(-max(0.,d-22.)*.0052*U.tune1.w)+.28*feet,0.,.92);
    let ridge=mix(hfHill,blue,mist*.72)+.20*U.skyHor.rgb*smoothstep(125.,240.,d);
    let frost=mix(hfHill,U.fogCol.rgb,.32+.50*mist);
    return vec4f(mix(ridge,frost,U.wx.z),1.);
  }
  let broad=map(p.xz*.013);
  let pool=length((p.xz-vec2f(-1.,1.))*vec2f(.075,.068))+.90*(broad.x-.49)+.24*(broad.g-.58);
  let opening=mix(1.,1.-smoothstep(.66,1.56,pool),U.effect.w);
  let ao=textureSampleLevel(ambient,samp,(p+vec3f(80.,17.,80.))/vec3f(160.,32.,160.),0.).r;
  let cont=textureSampleLevel(contacts,samp,clamp(p.xz/112.+.5,vec2f(.001),vec2f(.999)),0.);
  let facing=max(0.,dot(normal,sun));
  var c=vec3f(0.);
  if(id==1u&&U.wx.z>.5){
    let ripple=map(p.xz*vec2f(.055,.22)+broad.r*.15);
    let drift=map(p.xz*vec2f(.024,.090)+.055*ripple.r);
    let g3=groundGrain3(p.xz,d);
    let tr=groundTrackAt(p.xz);
    let trS=groundTrackSlope(p.xz,d);
    let gSlope=(g3.gb-.5)*.26;
    let n=normalize(normal+vec3f(drift.r-.5+gSlope.x+trS.x*.55,0.,ripple.g-.5+gSlope.y+trS.y*.55)*.34);
    let soft=clamp(1.-cont.g*1.35,0.,1.);
    let vis=pcf(p,n,soft,i.clip.xy);
    let slope=dot(n,sun);
    let horizon=smoothstep(-.16,.30,slope);
    let shadeDepth=1.-(.30+.22*horizon)*(1.-vis);
    let snowBase=vec3f(.90,.95,1.0)*(.66+.36*drift.r+.20*ripple.g+.10*g3.r);
    // Compressed boot troughs shift slightly cooler/darker; displaced rims catch bright rim light.
    let trackTint=mix(snowBase,snowBase*vec3f(.74,.82,.94),tr.r*.46)*(1.+tr.g*.14);
    var gs=GroundSurface(trackTint,trS,mix(.68,.38,tr.b),0.,1.-tr.r*.28,1.,-tr.r*.045-(1.-g3.r)*.012,.22);
    groundCavities(&gs,sun,n);
    let baseDark=1.-.62*max(cont.g*.92,cont.r*.95);
    let snowOcc=(.76+.24*ao)*gs.ao*baseDark*shadeDepth;
    let snowShad=(.08+.92*vis)*(.44+.56*opening)*horizon*gs.lit;
    c=pbrLight(gs.colour,n,v,sun,gs.rough,0.,snowOcc,snowShad);
    // Crisp crystalline snow micro-glint (muted inside compressed boot treads, bright on displaced rims).
    let H=normalize(sun+v);
    let glintMask=smoothstep(.78,.96,g3.a)*smoothstep(.58,.90,map(p.xz*3.8+v.xz*.4).r)*(1.-tr.r*.65+tr.g*.35);
    let ndhG=max(0.,dot(n,H));
    let sparkle=key*(ndhG*ndhG/(max(.004,1.-ndhG*ndhG+.004)))*.012*glintMask*vis*horizon*baseDark;
    c+=sparkle;
  }else if(id==1u||id==3u||id==4u){
    let blade=id!=1u;
    let seedTip=id==4u;
    let soft=clamp(1.-cont.r*1.5,0.,1.);
    let vis=pcf(p,normal,soft,i.clip.xy);
    let clump=map(p.xz*.11);
    let surface=map(p.xz*.48);
    let fine=map(p.xz*1.65);
    let mottle=.64*broad.r+.36*clump.g;
    let tuft=mix(.62,1.34,smoothstep(.30,.70,mottle));
    let straw=select(smoothstep(.42,.72,clump.r),.72,seedTip)*select(1.,.18,night);
    let green=smoothstep(.36,.64,clump.g*.64+broad.r*.36);
    let warmHue=mix(U.grass.rgb*vec3f(.28,1.14,.42),vec3f(.96,.38,.20),clamp(green*.38+straw*.50,0.,1.));
    let hue=select(warmHue,mix(U.grass.rgb,vec3f(.20,.30,.46),.65),night);
    let tip=select(.66,select(.24+1.02*i.tint,.20+.68*i.tint,seedTip),blade);
    let fresh=select(.78,1.-smoothstep(.23,1.,i.tint),blade);
    let back=pow(max(0.,dot(-v,sun)),3.0);
    let diffuse=select(.28+.74*facing,.40+.50*back+.24*facing,blade);
    let shadow=mix(.06,1.,vis);
    let glint=opening*diffuse*shadow*(.86-.46*fresh);
    let grain=.66+.42*surface.g+.28*clump.r+.14*fine.b;
    let contactOcc=1.-.62*cont.r*select(1.,1.-.55*i.tint,blade);
    c=amb*vec3f(.80,1.,1.05)*(.46+.26*vis)+hue*key*glint;
    c*=ao*grain*tuft*tip*contactOcc;
    let moss=smoothstep(.27,.64,clump.r*.7+broad.r*.3);
    let growth=select(vec3f(.050,.110,.012),vec3f(.014,.030,.048),night)*(.32+1.02*moss)*(fresh+.19);
    c+=growth*opening*(.08+.92*vis)*grain*min(.85,key.g)*contactOcc;
    c+=select(vec3f(.015,.028,.002),vec3f(.006,.014,.022),night)*key.g*opening*vis*fresh*surface.b;
    // Seamless outer scrub/heather detail so distant slopes never look like bare smooth clay.
    let far=smoothstep(24.,56.,length(p.xz));
    let scrub=amb*(.38+.36*normal.y)*(.68+.52*surface.g+.24*fine.r)+hue*key*facing*vis*.26;
    c=mix(c,scrub*(.75+.25*ao),far*.55);
    // Warm rose-coral golden-hour subsurface glow on sunlit crest grass only (never inside shadow or night).
    let coral=select(vec3f(.24,.048,.055),vec3f(.0),night||seedTip);
    c+=key*opening*vis*back*.052*select(1.,.4,seedTip)+coral*opening*vis*U.effect.w*(.35+.65*(1.-fresh));
    if(!blade){
      // GroundsJS 3-scale grain, summit footpath reveal, sword-base loam, steep basalt splatting & unified GGX PBR.
      let g3=groundGrain3(p.xz,d);
      let tr=groundTrackAt(p.xz);
      let trS=groundTrackSlope(p.xz,d);
      let pDist=hillPathDist(p.xz)+(surface.r-.5)*.45;
      let pathMask=(1.-smoothstep(.55,1.55,pDist))*G.env.z;
      let swordSoil=smoothstep(.24,.78,cont.r)*.74;
      let wearMask=clamp(max(pathMask,max(swordSoil,tr.b*.65)),0.,1.);
      let turfAlbedo=mix(U.grass.rgb*vec3f(.52,.78,.42),hue*.68,.48)*grain*tuft*.62;
      let earthAlbedo=vec3f(.18,.135,.095)*(.68+.58*g3.r)*(1.-tr.r*.16);
      let slopeRock=smoothstep(.24,.58,1.-normal.y+(broad.r-.5)*.14);
      let stHi=stone(p*.58,normal);let stLo=stone(p*.18,normal);
      let rockAlbedo=mix(vec3f(.17,.18,.19),vec3f(.29,.30,.31),stLo.r)*(.68+.58*stHi.g);
      let lawnSurf=GroundSurface(turfAlbedo,(g3.gb-.5)*.22,.86,0.,1.,1.,(g3.r-.55)*.024,.45);
      let earthSurf=GroundSurface(earthAlbedo,(g3.gb-.5)*.40+trS*.42,.90,0.,1.-tr.r*.22,1.,-.018-tr.r*.028,.88);
      var gs=groundReveal(lawnSurf,earthSurf,wearMask,.34);
      let basaltSurf=GroundSurface(rockAlbedo,(g3.gb-.5)*.34,.74+.14*stHi.b,0.,1.,1.,(stHi.r-.52)*.032,.62);
      gs=groundReveal(gs,basaltSurf,slopeRock,.26);
      let nBaseG=normalize(normal+vec3f(gs.slope.x,0.,gs.slope.y)*.44);
      let nG=perturbBump(p,nBaseG,stHi.g*slopeRock+g3.r*(1.-slopeRock)*.45,mix(.085,.022,smoothstep(18.,78.,d)));
      groundCavities(&gs,sun,nG);
      if(!night){groundWetness(&gs,G.env.x+wearMask*.14+tr.a*.55);}
      let gShad=vis*(.22+.78*opening)*gs.lit;
      let gOcc=ao*contactOcc*gs.ao;
      c=pbrLight(gs.colour,nG,v,sun,gs.rough,0.,gOcc,gShad);
    }
  }else{
    // Rocks (id==7u): 2-fetch rotated biplanar detail + derivative micro-bump + GroundsJS cavities/wetness + unified GGX PBR.
    let t=stone(p*1.15,normal);let s=stone(p*.34,normal);
    let g3R=groundGrain3(p.xz+vec2f(p.y*.37,-p.y*.29),d);
    let vis=pcf(p,normal,0.,i.clip.xy);
    let patina=.44*s.r+.40*t.g+.16*g3R.r;
    let grain=.58+.58*patina+.18*t.b;
    let contactOcc=1.-.46*cont.r;
    let mossMask=smoothstep(.45,.78,normal.y)*smoothstep(.40,.75,s.g)*(1.-U.wx.z);
    let rockBase=mix(vec3f(.24,.25,.27),vec3f(.16,.21,.13),mossMask)*grain;
    let nRock=perturbBump(p,normal,s.r*.38+t.g*.44+g3R.r*.18,mix(.105,.025,smoothstep(16.,72.,d)));
    var gsR=GroundSurface(rockBase,(g3R.gb-.5)*.28,mix(.74,.88,mossMask)+.10*(t.b-.5),0.,1.,1.,(t.g-.55)*.030,mix(.55,.72,mossMask));
    groundCavities(&gsR,sun,nRock);
    if(!night){groundWetness(&gsR,G.env.x+cont.r*.18);}
    let rShad=vis*(.24+.76*opening)*gsR.lit;
    let rOcc=ao*contactOcc*gsR.ao;
    c=pbrLight(gsR.colour,nRock,v,sun,gsR.rough,0.,rOcc,rShad);
    if(U.wx.z>.5){
      let cap=smoothstep(.04,.38,nRock.y+.16*(s.g-.5));
      let skirt=smoothstep(.45,-.05,nRock.y)*smoothstep(.3,.7,cont.g)*.65;
      let iceAlb=vec3f(.88,.93,1.0)*(.84+.22*t.r);
      let ice=pbrLight(iceAlb,nRock,v,sun,.54,0.,ao*contactOcc,vis*(.28+.72*opening));
      c=mix(c,ice,max(cap,skirt));
    }
  }
  return vec4f(heightFog(p,d,v,c),1.);
}
`
const motes=common+/*wgsl*/`
struct Flake{@builtin(position) clip:vec4f,@location(0) uv:vec2f,@location(1) alpha:f32,@location(2) col:vec3f};
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) k:u32)->Flake{
 let j=f32(k);let t=U.cam.w;let winter=U.wx.z>.5;
 let r=fract(vec3f(.75487766,.56984029,.41937)*j);
 let a=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1))[id];
 var wind=vec3f(.72*t+.47*sin(j+t),-.17*t+.35*sin(t+j),.19*t+.31*cos(j+t*.62));
 var box=vec3f(28.);
 var span=a*max(.005+r.y*.007,.00065);
 var col=U.sunCol.rgb*.74+vec3f(.08,.06,.03);
 var alpha=.24*(.55+.45*r.y);
 if(winter){
  let isSpin=k%4u==0u;
  let bliz=clamp((U.tune1.w-.6)*.85,0.,1.);
  if(isSpin){
   wind=vec3f((2.8+1.8*bliz)*t+.6*sin(j+2.2*t),-.35*t+.18*sin(t*2.+j),(.85+.55*bliz)*t+.45*cos(j+1.4*t));
   box=vec3f(26.,7.,26.);
   col=mix(U.ambCol.rgb*1.75+U.sunCol.rgb*.32,vec3f(.86,.91,.98),.35);
   alpha=(.26+.34*bliz)*(.55+.45*r.z);
  }else{
   wind=vec3f((1.42+.65*bliz)*t+.46*sin(j+1.8*t)+.62*sin(.81*t),-(1.09+.78*r.x)*t+.11*sin(t+j),.32*t+.4*cos(j+t));
   col=U.ambCol.rgb*1.9+U.sunCol.rgb*.45;
   alpha=.68*(.55+.45*r.y);
  }
 }else{
  let isWisp=k%5u==0u;
  let isEmber=k%7u==0u&&!isWisp;
  if(isWisp){
   wind=vec3f(2.15*t+.62*sin(j+1.6*t),-.08*t+.42*sin(t*1.5+j),.58*t+.48*cos(j+t*.9));
   col=mix(vec3f(.42,.38,.20),U.sunCol.rgb*.72,.45);
   alpha=.34*(.55+.45*r.z);
  }else if(isEmber){
   let eGate=smoothstep(2.2,3.,U.wx.y);
   wind=vec3f(.62*t+.45*sin(j+1.3*t),(0.55+.48*r.y)*t+.22*sin(t*2.1+j),.24*t+.35*cos(j+t*.8));
   col=vec3f(1.85,.58,.14)*(.75+.25*sin(t*6.8+j*4.1));
   alpha=.58*eGate*(.55+.45*r.x);
  }
 }
 var q=fract(r+(wind-U.cam.xyz)/box+.5)*box-box*.5;
 if(winter&&k%4u==0u){q.y-=1.6;}
 let d=length(q);let z=dot(q,U.f.xyz);
 var fade=smoothstep(1.2,3.4,d)*(1.-smoothstep(6.5,12.,d));
 if(winter){
  let isSpin=k%4u==0u;
  let bliz=clamp((U.tune1.w-.6)*.85,0.,1.);
  if(isSpin){
   let sz=max(.010+.016*r.x,.0013*d);
   span=vec2f(a.x*(2.3+1.2*bliz)-.28*a.y,a.y*.42)*sz;
   fade=smoothstep(1.4,3.8,d)*(1.-smoothstep(7.5,13.,d));
  }else{
   let streak=1.15+.45*r.x;
   span=vec2f(a.x-.38*a.y,streak*a.y)*max(.005+.010*r.z,.00072*d);
   fade=smoothstep(1.6,4.2,d)*(1.-smoothstep(7.5,14.,d));
  }
 }else if(k%5u==0u){
  let ang=t*(2.1+2.4*r.x)+j*3.1;let ca=cos(ang);let sa=sin(ang);
  let e=vec2f(a.x*2.4,a.y*.38);
  span=vec2f(e.x*ca-e.y*sa,e.x*sa+e.y*ca)*max(.009+.010*r.y,.00095*d);
 }else if(k%7u==0u){
  span=a*max(.006+.008*r.z,.00085*d);
 }else{
  span=a*max(.005+r.y*.007,.00065*d);
 }
 let xy=vec2f(dot(q,U.r.xyz),dot(q,U.u.xyz))+span;
 return Flake(vec4f(xy/vec2f(U.r.w,U.u.w),.1,z),a,alpha*fade,col);
}
@fragment fn fs(i:Flake)->@location(0) vec4f{
 let soft=max(0.,1.-dot(i.uv,i.uv));
 return vec4f(i.col,i.alpha*soft*soft);
}`
const birds=common+/*wgsl*/`
struct Raven{@builtin(position) clip:vec4f,@location(0) wp:vec3f,@location(1) n:vec3f,@location(2) rim:f32};
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) k:u32)->Raven{
 let j=f32(k);let t=U.cam.w;
 let h=fract(vec3f(.75487766,.56984029,.41937)*(j+1.7));
 let dir=select(1.,-1.,k%3u==0u);
 let spd=(.092+h.x*.064)*dir;
 let ang=t*spd+j*2.39996+h.y*6.28;
 let rx=18.+h.z*26.;let rz=rx*(.74+.18*h.x);
 let cx=-4.+(h.x-.5)*18.;let cz=-18.+(h.y-.5)*22.;
 let alt=14.2+h.y*14.5+1.7*sin(ang*2.+h.x*6.28);
 let pos=vec3f(cx+rx*sin(ang),alt,cz+rz*cos(ang));
 let vel=vec3f(rx*cos(ang)*spd,3.4*cos(ang*2.+h.x*6.28)*spd,-rz*sin(ang)*spd);
 let fwd=normalize(vel);
 let right0=normalize(cross(fwd,vec3f(0.,1.,0.)));
 let up0=cross(right0,fwd);
 let bank=clamp(spd*2.6,-.42,.42);
 let cb=cos(bank);let sb=sin(bank);
 let right=right0*cb+up0*sb;
 let up=up0*cb-right0*sb;
 let soar=smoothstep(.15,.65,sin(t*.42+h.z*6.28));
 let fPh=t*(5.4+h.x*1.4)+j*1.9;
 let fl1=mix(.12,.54*sin(fPh),soar);
 let fl2=mix(.06,.54*sin(fPh)+.42*sin(fPh-1.15),soar);
 let bob=-.045*sin(fPh)*soar;
 let tri=id/3u;let vi=id%3u;
 let side=select(-1.,1.,tri%2u==1u);
 let c1=cos(fl1);let s1=sin(fl1);let c2=cos(fl2);let s2=sin(fl2);
 let wW=vec3f(side*.44*c1,.02+.44*s1,.06);
 let wM=vec3f(side*.42*c1,-.01+.42*s1,-.16);
 let wT=vec3f(side*(.44*c1+.48*c2),.02+.44*s1+.48*s2,-.08);
 var lp=vec3f(0.);var ln=vec3f(0.,1.,0.);var rimW=0.;
 if(tri==0u){
  lp=select(select(vec3f(0.,.03,.42),vec3f(-.09,.02,-.14),vi==1u),vec3f(.09,.02,-.14),vi==2u);
  rimW=.15;
 }else if(tri==1u){
  lp=select(select(vec3f(-.07,.01,-.12),vec3f(.07,.01,-.12),vi==1u),vec3f(0.,-.02,-.46),vi==2u);
  rimW=.35;
 }else if(tri==2u||tri==3u){
  lp=select(select(vec3f(side*.07,.02,.14),vec3f(side*.08,.01,-.13),vi==1u),wW,vi==2u);
  ln=normalize(vec3f(-side*s1,c1,.15));
  rimW=select(.25,.65,vi==2u);
 }else if(tri==4u||tri==5u){
  lp=select(select(vec3f(side*.08,.01,-.13),wW,vi==1u),wM,vi==2u);
  ln=normalize(vec3f(-side*s1,c1,-.1));
  rimW=select(.4,.85,vi!=0u);
 }else{
  lp=select(select(wW,wM,vi==1u),wT,vi==2u);
  ln=normalize(vec3f(-side*s2,c2,-.12));
  rimW=select(.75,1.,vi==2u);
 }
 let sc=.84+.34*h.z;
 let wp=pos+(right*lp.x+up*(lp.y+bob)+fwd*lp.z)*sc;
 let wn=normalize(right*ln.x+up*ln.y+fwd*ln.z);
 let q=wp-U.cam.xyz;
 return Raven(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),wp,wn,rimW);
}
@fragment fn fs(i:Raven)->@location(0) vec4f{
 let eye=U.cam.xyz-i.wp;let d=length(eye);let v=eye/max(d,.001);
 let n=normalize(i.n);let sun=U.sun.xyz;
 let ndv=abs(dot(n,v));let ndl=max(0.,dot(n,sun));
 let H=normalize(sun+v);let spec=pow(max(0.,abs(dot(n,H))),22.);
 let iri=vec3f(.07,.11,.24)*(pow(1.-ndv,2.4)*.45+spec*.65)*(.35+.65*ndl);
 let back=pow(max(0.,dot(-v,sun)),2.4)*i.rim;
 let rimCol=mix(U.sunCol.rgb*vec3f(1.,.78,.52),U.ambCol.rgb*1.4+U.sunCol.rgb*.4,U.wx.z);
 var c=vec3f(.028,.030,.038)*(U.ambCol.rgb*.85+U.sunCol.rgb*(.18+.48*ndl))+iri+rimCol*back*.42;
 let fogAmt=smoothstep(26.,96.,d)*.72;
 return vec4f(mix(c,U.fogCol.rgb,fogAmt),1.);
}
`
const rays=common+light.replace('texture_2d<f32>','texture_3d<f32>').split('fn map')[0]+/*wgsl*/`
@group(0) @binding(5) var depth:DEPTH;
fn zAt(p:vec2i)->f32{return .1/max(.00006,textureLoad(depth,clamp(p,vec2i(0),vec2i(U.res.xy)-1),0));}
fn cloudGate(p:vec3f)->f32{
 let spd=select(1.,1.85,U.wx.z>.5);
 let w=vec3f(U.cam.w*.018*spd,0.,U.cam.w*.009*spd);
 let sy=max(U.sun.y,.12);
 let cp=(p+U.sun.xyz*((22.-p.y)/sy))*.024+w+vec3f(.3,.1,.57);
 let a=textureSampleLevel(tex,samp,cp,0.);
 let cov=mix(.74,.69,U.wx.z)-.06*U.tune1.z;
 let d=clamp((a.r*.95+.18*a.g-cov)*mix(4.2,8.5,U.tune1.z),0.,1.);
 return mix(1.,exp(-d*2.4),.82);
}
@fragment fn march(i:Screen)->@location(0) vec4f{
  let z=zAt(vec2i(i.p.xy*2.));let v=ray(i.uv);let l=length(v);
  let step=min(79.,z*l)/STEPS;let dir=v/l;let dv=step*dir;
  var p=U.cam.xyz+dv*ign(i.p.xy);
  var tr=1.;var beam=0.;
  let y0=select(1.5,2.5,U.wx.z>.5);
  let invH=select(.085,.095,U.wx.z>.5);
  for(var k=0;k<NSTEPS;k++){
    let dist=(f32(k)+.5)*step;
    let nearFade=smoothstep(10.,28.,dist);
    let vis=shade(p)*cloudGate(p);
    let a=textureSampleLevel(tex,samp,p*.021-vec3f(.004*U.cam.w,0.,0.),0.);
    let hDecay=exp(-max(0.,p.y-y0)*invH);
    let rho=U.effect.z*U.tune1.w*hDecay*smoothstep(14.,52.,length(p.xz))*(.55+.75*a.r);
    tr*=exp(-rho*step*2.4);
    beam+=tr*vis*nearFade*exp(-dist*.024)*(.48+a.r);
    p+=dv;
  }
  let mu=max(0.,dot(dir,U.sun.xyz));
  let phase=.32/pow(1.30-1.16*mu,1.5);
  return vec4f(0.,1.-tr,beam*step*.00034*phase,z);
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
 else{c+=b*(.32*U.tune0.y);}
 let shaftFade=smoothstep(10.,28.,z);
 let airPost=mix(U.fogCol.rgb,vec3f(.12,.21,.34),U.effect.w*.75);
 c=mix(c,airPost,fog.y*.42*shaftFade)+U.sunCol.rgb*U.effect.y*fog.z*shaftFade;
 // Recalibrated exposure for AgX default vs ACES fallback; Winter snow gets a deeper cut.
 let useAces=U.wx.w>.5;
 c*=select(1.12,.68,useAces)*U.tune0.x*select(1.,.86,U.wx.z>.5);
 let v=i.uv-.5;c*=(.92-.44*dot(v,v))*U.res.w;
 if(useAces){
  c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),vec3f(0.),vec3f(1.));
 }else{
  c=agxPunchy(c);
 }
 c=mix(c,c*c*(3.-2.*c),clamp(.11*U.tune0.z,0.,.45));
 c=pow(max(c,vec3f(0.)),vec3f(mix(1.,U.tune0.z,.25)));
 let y=dot(c,vec3f(.2126,.7152,.0722));
 c=clamp(mix(vec3f(y),c,1.03*U.tune0.w),vec3f(0.),vec3f(1.));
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
