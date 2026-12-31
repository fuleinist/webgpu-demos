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
 let p=(vec3f(id)-vec3f(144,8,104))*.45-vec3f(40,0,28);
 let q=p+(vec3f(n(p*.08),n(p*.096+5.),n(p*.074+17.))-.5)*3.3;
 var d=200.;
 for(var k=0u;k<arrayLength(&masses);k+=2u){
  let v=(q-masses[k].xyz)/masses[k+1].xyz;
  let b=(length(v)-1.)*min(masses[k+1].y,16.);
  let h=max(1.65-abs(d-b),0.);d=min(d,b)-h*h/6.6;
 }
 let r=q*vec3f(.21,.29,.21);
 let a=abs(2.*n(r)-1.)+abs(n(r*2.12)-.5)+.35*n(r*4.4);
 let gullies=abs(n(q*vec3f(.16,.05,.13))-.5);
 field[id.x+288u*(id.y+80u*id.z)]=d+1.86*(a-.74)+3.6*(gullies-.19);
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
 sunCol:vec4f,skyZen:vec4f,skyHor:vec4f,fogCol:vec4f,ambCol:vec4f,wx:vec4f,grade:vec4f,menu:vec4f };
@group(0) @binding(0) var<uniform> U:Uniforms;
fn ign(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));}
fn ray(uv:vec2f)->vec3f{return U.f.xyz+(2.*uv.x-1.)*U.r.xyz*U.r.w+(1.-2.*uv.y)*U.u.xyz*U.u.w;}
fn lightuv(p:vec3f)->vec3f{
 let a=p-vec3f(0,31,-60);let r=normalize(cross(vec3f(0,1,0),U.sun.xyz));
 return vec3f(.5+dot(a,r)/510.,.5-dot(a,cross(U.sun.xyz,r))/510.,.5-dot(a,U.sun.xyz)/540.);
}
struct Screen{@builtin(position) p:vec4f,@location(0) uv:vec2f};
@vertex fn full(@builtin(vertex_index) i:u32)->Screen{
 let a=vec2f(f32((i<<1u)&2u),f32(i&2u));
 return Screen(vec4f(2.*a-1.,0.,1.),vec2f(a.x,1.-a.y));
}
`
const waves=common+/*wgsl*/`
@fragment fn wave(i:Screen)->@location(0) vec4f{
 let spd=.82+U.wx.z*.38;
 var d=vec2f(0.);for(var j=0;j<10;j++){
 let k=f32(j);let v=round(vec2f(cos(2.399*k+.3),sin(2.399*k+.3))*(2.+k*1.9+k*k*.55));
 d+=normalize(v)*cos(dot(i.uv,v)*6.283185+U.cam.w*spd*(.9+k*.57))*.072;
 }return vec4f(.5+d,0.,1.);
}`
const light=/*wgsl*/`
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var tex:texture_2d<f32>;
@group(0) @binding(3) var shadow:texture_depth_2d;
@group(0) @binding(4) var comp:sampler_comparison;
fn shade(p:vec3f)->f32{
 let l=lightuv(p);return textureSampleCompareLevel(shadow,comp,l.xy,l.z-.0005);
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
fn cloud(p:vec3f)->f32{
 let a=textureSampleLevel(gas,samp,p*.099+vec3f(.3,.1,.57),0.);
 let f=textureSampleLevel(gas,samp,p*.39+a.g*.048,0.);
 let b=mix(f,vec4f(.5),.74*smoothstep(4.,14.,length(p)));
 let h=abs(p.y-1.64);
 return clamp((a.r+.27*b.r+.12*b.g+.026*a.b-.732-.16*h*h-.24*smoothstep(.38,.76,h))*9.,0.,1.);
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
   let light=exp(-1.8*s-.94*cloud(p+sun*.47)-.6*cloud(p+sun*1.03));
   let rim=pow(max(0.,dot(v,sun)),8.);
   let base=mix(vec3f(.095,.077,.123),vec3f(.48,.355,.32),smoothstep(1.05,2.48,p.y));
   let col=base+vec3f(1.35,.638,.284)*light*(.61+rim*1.8);
   let alpha=1.-exp(-d*ds*8.);
   c+=col*(alpha*tr);tr*=1.-alpha;
   if(tr<.012){break;}
  }
  p+=v*ds;
 }
 return vec4f(c,1.-tr);
}`
const dome=/*wgsl*/`
@group(0) @binding(8) var panorama:texture_2d<f32>;
fn sky(v:vec3f)->vec3f{
 let h=max(0.,v.y);
 let dir=normalize(v+vec3f(.00086,0.,.00028)*U.cam.w*h);
 let uv=vec2f(atan2(dir.x,-dir.z)*.15915494,clamp(asin(dir.y)*.63662,.001,.999));
 let a=textureSampleLevel(panorama,samp,uv,0.);
 let r=length(v-U.sun.xyz);
 let dawn=exp(-2.3*r);
 let hor=mix(vec3f(.59,.402,.4),U.skyHor.rgb,sqrt(dawn));
 let haze=exp(-7.8*h);
 var base=mix(U.skyZen.rgb,vec3f(.22,.348,.61),exp(-3.8*h));
 base=mix(base,hor,haze)+vec3f(.88,.247,.036)*dawn*dawn;
 let cover=smoothstep(.04,.31,h)*smoothstep(.065,.26,r);
 let skycol=base*(1.-a.a*cover)+a.rgb*cover;
 let glare=vec3f(1.,.52,.16)*(.016/(.012+r*r)+.24*exp(-r*8.));
 let disc=vec3f(18.,11.,5.)*(1.-smoothstep(.013,.0145,r));
 return skycol+glare+disc;
}`
const scene=common+light+dome+/*wgsl*/`
@group(0) @binding(5) var ambient:texture_3d<f32>;
struct VIn{@location(0) p:vec3f,@location(1) n:vec4f,@location(2) obj:vec4f};
struct Out{@builtin(position) clip:vec4f,@location(0) p:vec3f,@location(1) n:vec3f,@location(2) @interpolate(flat) id:u32,@location(3) tint:f32};
fn world(i:VIn)->Out{
 let id=u32(round(i.n.w*127.));
 var p=i.p;
 let a=dot(i.obj.xz,vec2f(17.,61.));
 let rot=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
 var norm=i.n.xyz;
 let seed=fract(a*.154);
 if(id==3u||id>=8u){
  if(id>=8u){
   let split=select(.34,.11,id==9u);
   p.y=p.y*(.54+.57*fract(a*.277))+select(1.36,2.14,id==9u)+fract(a*.91)*.5;
   if(seed>split){p=vec3f(0.);}
  }
  let width=.84+.42*fract(a*.83)-.042*p.y*fract(a*.13);
  p=vec3f(p.x*width+p.y*(.19*fract(a*.72)-.098),p.y,p.z*width+p.y*.063*seed);
  p.y*=.68+.32*fract(a*.31);
 }
 if(id==7u){p.y*=.58+.74*seed;}
 if(id==3u||id>=7u){
  let xz=rot*p.xz*select(1.,1.+.075*U.res.z,id==3u);
  p=i.obj.xyz+vec3f(xz.x,p.y,xz.y)*i.obj.w;
  let nn=rot*norm.xz;norm=vec3f(nn.x,norm.y,nn.y);
 }
 let q=p-U.cam.xyz;
 return Out(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p,norm,select(id,3u,id>=8u),seed);
}
@vertex fn vs(i:VIn)->Out{return world(i);}
@vertex fn shadowVS(i:VIn)->Out{var o=world(i);let a=lightuv(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;}
@fragment fn shadowFS(i:Out){if(i.p.y<0.){discard;}}
@fragment fn back(i:Screen)->@location(0) vec4f{return vec4f(sky(normalize(ray(i.uv))),1.);}
fn stone(p:vec3f,n:vec3f)->vec4f{
 let w=n*n;
 return w.x*map(p.zy)+w.y*map(p.xz)+w.z*map(p.xy);
}
fn pcf(p:vec3f)->f32{
 if(!PCF){return shade(p);}
 let l=lightuv(p);
 var v=0.;
 for(var x=-1;x<=1;x++){for(var y=-1;y<=1;y++){
  v+=textureSampleCompareLevel(shadow,comp,l.xy+vec2f(f32(x),f32(y))/vec2f(textureDimensions(shadow)),l.z-.00024);
 }}
 return v/9.;
}
@fragment fn fs(i:Out)->@location(0) vec4f{
 let p=i.p;if(p.y<-.025){discard;}
 let v=normalize(p-U.cam.xyz);let d=distance(p,U.cam.xyz);let n=normalize(i.n);
 let sun=U.sun.xyz;
 let a=stone(p*.093,n);
 let g=stone(p*.53,n);
 let mottle=map(p.xz*.026).r;
 let bump=(vec3f(a.gb,g.r)-.5)*.72;
 var N=normalize(n+bump);
 var alb=vec3f(.24,.123,.064)*vec3f(.66,.79,.94)*(.38+mottle)*(.46+a.g)*(.46+g.r);
 var occ=.68+.32*smoothstep(.002,.09,a.a);
 let rock=i.id==1u||i.id==7u;
 if(rock){
  let veins=stone(p*1.35,n);
  let strata=.5+.5*sin(p.y*8.3+p.x*.81+4.*a.r);
  let cracks=smoothstep(.008,.076,a.a+.013*strata);
  let basalt=smoothstep(.37,.71,mottle*.48+a.r*.52+.08*strata);
  alb=mix(alb,vec3f(.095,.087,.084)*(.4+g.g),basalt*.86);
  alb*=(.53+.47*cracks)*(.5+veins.g)*(.74+.31*strata);
  N=normalize(N+.41*(veins.gbr-.5));
  let flat=smoothstep(.35,.92,N.y+mottle*.4);
  alb=mix(alb,vec3f(.26,.18,.13)*(.46+g.g),flat*.24);
  // Brine darkens the foot of each outcrop.
  alb*=vec3f(.52,.62,.71)*(.29+.71*smoothstep(.07,1.65,p.y+.46*(a.r-.5)));
  let ao=textureSampleLevel(ambient,samp,(p+vec3f(104.8,3.6,74.8)+n*.6)/vec3f(129.6,36.,93.6),0.).r;
  occ*=ao*ao;
 }else if(i.id==2u){
  let detail=map(p.xz*.0022);
  let lit=clamp(dot(n,sun)+.1,0.,1.);
  var ridge=mix(vec3f(.055,.045,.089),vec3f(.5,.166,.061),lit)*(.42+detail.r);
  ridge+=vec3f(.46,.32,.24)*smoothstep(394.,512.,p.y+detail.g*100.)*smoothstep(.35,.85,n.y);
  let dust=mix(vec3f(.38,.245,.272),vec3f(.84,.35,.12),exp(-4.*length(v-sun)));
  let haze=mix(.14,.49,smoothstep(2000.,4200.,d));
  return vec4f(mix(ridge,dust,mix(haze,.86,exp(-p.y*.014))),1.);
 }else if(i.id==3u){
  let rib=cos(12.*atan2(n.z,n.x));
  let flute=mix(.73+.25*rib,.82,smoothstep(12.,41.,d));
  alb=vec3f(.086,.14,.042)*(.55+i.tint)*(.6+g.g)*flute;
  alb+=vec3f(.36,.24,.065)*pow(1.-abs(dot(n,v)),3.);
 }else{
  let crust=.45+.65*g.r+.4*a.g;
  alb=vec3f(.86,.81,.71)*crust;
  if(i.id==6u){alb*=vec3f(.32,.19,.095);}
  if(i.id==5u){alb*=.7+.31*mottle;}
  occ*=.55+.45*smoothstep(.0,.47,p.y);
 }
 let sunlit=pcf(p+n*.047);
 let wrap=max(0.,dot(N,sun));
 let diffuse=vec3f(.18,.21,.307)*(.73+.32*N.y)*occ+U.sunCol.rgb*wrap*sunlit*.62;
 let rim=pow(max(0.,dot(reflect(v,N),sun)),9.+g.g*17.);
 let bounce=vec3f(.058,.074,.102)*(.65-.3*N.y)*occ;
 let col=alb*(diffuse+bounce)+vec3f(.047,.03,.018)*sunlit*rim*(.32+.82*g.g);
 let air=mix(vec3f(.31,.29,.42),vec3f(.53,.235,.13),pow(max(.0,dot(v,sun)),5.));
 return vec4f(mix(col,air,1.-exp(-.00083*d)),1.);
}`
const lake=common+light+/*wgsl*/`
@group(0) @binding(5) var mirror:texture_2d<f32>;
@group(0) @binding(6) var ripple:texture_2d<f32>;
@group(0) @binding(7) var edge:sampler;
@group(0) @binding(8) var coast:texture_2d<f32>;
struct LakeV{@builtin(position) pos:vec4f,@location(0) p:vec3f};
@vertex fn waterVS(@builtin(vertex_index) id:u32)->LakeV{
 let p=vec3f(select(-5600.,5600.,id==1u||id==2u||id==4u),0.,select(-5600.,5600.,id==2u||id>=4u));
 let q=p-U.cam.xyz;
 return LakeV(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p);
}
// Offset triangular lattice. Return the distance to the closest salt rim.
fn hex(q:vec2f)->f32{
 let pitch=vec2f(1.,1.73205);
 let a=(fract(q/pitch)-.5)*pitch;
 let b=(fract(q/pitch+.5)-.5)*pitch;
 let h=abs(select(a,b,dot(b,b)<dot(a,a)));
 return .5-max(h.x,dot(h,vec2f(.5,.866025)));
}
@fragment fn waterFS(i:LakeV)->@location(0) vec4f{
 let p=i.p.xz;let v=normalize(i.p-U.cam.xyz);let d=distance(i.p,U.cam.xyz);
 let uv=i.pos.xy/U.res.xy;let t=U.cam.w;
 let shoreUV=((p+vec2f(40.,28.))/.45+vec2f(144.5,104.5))/vec2f(textureDimensions(coast));
 let bank=textureSampleLevel(coast,edge,shoreUV,0.).r;
 let shelf=1.-smoothstep(2.,8.,length(p-vec2f(20.,33.)));
 let works=1.-smoothstep(.52,1.,length((p-vec2f(80.,33.))/vec2f(18.,16.)));
 let fringe=max(bank,max(shelf,works));
 let wind=map(p*.014+vec2f(.003*t,0.)).r;
 let gust=smoothstep(.46,.74,wind);
 let slope=textureSampleLevel(ripple,samp,p*vec2f(.091,.19),0.).rg-.5;
 let fine=textureSampleLevel(ripple,samp,p*.49,0.).rg-.5;
 let wave=(slope+fine*.26)*(.00038+.005*gust)*(1.-fringe)/(1.+.035*d);
 let dx=.47/vec2f(textureDimensions(mirror));
 let m=.5*textureSampleLevel(mirror,edge,uv+wave,0.).rgb+
 .25*(textureSampleLevel(mirror,edge,uv+wave+dx,0.).rgb+textureSampleLevel(mirror,edge,uv+wave-dx,0.).rgb);
 let shadowing=shade(i.p);
 let fresnel=.88+.105*pow(1.+v.y,4.);
 var col=m*vec3f(.964,.987,1.)*fresnel+vec3f(.009,.016,.025)*(-v.y);
 // Open water bypasses all salt texture reads. Evaluate the footprint before branching.
 let footprint=max(length(dpdx(p)),length(dpdy(p)));
 if(fringe>0.){
  let a=map(p*.14);
  let b=map(p*.73);
  let warp=(map(p*.056).rg-.5)*.83+(a.rg-.5)*.13+(b.rg-.5)*.035;
  let dist=hex(p*.68+warp);
  let aa=clamp(footprint*.45,.001,.08);
  let raised=1.-smoothstep(.009,.026+aa,dist);
  let seam=1.-smoothstep(0.,.006+aa,dist);
  let grain=map(p*2.38);
  let salt=vec3f(.86,.81,.71)*(.38+.6*b.g+.58*grain.b)*(.27+.41*shadowing);
  let cracks=1.-smoothstep(.002,.023,a.a);
  let crust=salt*(.68+.42*raised-.22*seam-.21*cracks);
  let visible=1.-smoothstep(.04,.32,footprint);
  let cover=smoothstep(.07,.96,fringe*(.76+.48*a.r));
  let relief=visible*(raised*(.18+.44*b.r)+.04*grain.r-.08*cracks);
  col=mix(col,crust,cover*clamp(.13+.76*(-v.y)+relief,0.,1.));
  col*=1.-.52*smoothstep(.64,1.,bank);
 }
 let halfDir=normalize(U.sun.xyz-v);
 let glint=smoothstep(.005,.04,-v.y)*exp(-abs(halfDir.x)*38.-abs(halfDir.z)*6.5);
 let sparkle=smoothstep(.17,.34,abs(slope.x+fine.y*.84));
 col+=vec3f(3.6,1.37,.29)*glint*(.14+sparkle*2.9)*shadowing*(1.-fringe);
 return vec4f(col,1.);
}`
const birds=common+/*wgsl*/`
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) k:u32)->@builtin(position) vec4f{
 let j=f32(k);let a=U.cam.w*.124+j*.58;
 let tip=id%3u==2u;
 let wing=select(-1.,1.,id>=3u);
 let p=vec3f(-42.+(30.+j)*sin(a),26.+j*1.4+sin(a*2.),-31.+21.*cos(a))+
 vec3f(select(0.,wing*.69,tip),select(0.,.32*sin(U.cam.w*6.+j),tip),select(-.21,.14,id%3u==1u));
 let q=p-U.cam.xyz;
 return vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz));
}
@fragment fn fs()->@location(0) vec4f{return vec4f(.11,.087,.12,1.);}
`
const rays=common+light+/*wgsl*/`
@group(0) @binding(5) var depth:DEPTH;
fn zAt(p:vec2i)->f32{return .1/max(.00006,textureLoad(depth,clamp(p,vec2i(0),vec2i(U.res.xy)-1),0));}
@fragment fn march(i:Screen)->@location(0) vec4f{
 let z=zAt(vec2i(i.p.xy*2.));let v=ray(i.uv);let l=length(v);
 let step=min(252.,z*l)/STEPS;let dir=v/l;let dv=step*dir;
 let j=ign(i.p.xy);var p=vec3f(U.cam.x,abs(U.cam.y),U.cam.z)+dv*j;
 var lit=0.;var mist=0.;
 let mistScale=.08;
 for(var k=0;k<NSTEPS;k++){
 let s=shade(p);
 let rho=mistScale*exp(-abs(p.y)*.14)*smoothstep(.3,.7,map(p.xz*.008+U.cam.w*.00069).r);
 mist+=rho;lit+=s*(.14+rho)*exp(-f32(k)*step*.0065);p+=dv;
 }
 let phase=.07+.93*pow(max(.0001,dot(dir,U.sun.xyz)),8.);
 return vec4f(lit*step*.0018*phase,1.-exp(-mist*step*.006),0.,z);
}
@group(0) @binding(6) var fogmap:texture_2d<f32>;
fn readFog(p:vec2i)->vec4f{return textureLoad(fogmap,clamp(p,vec2i(0),vec2i(textureDimensions(fogmap))-1),0);}
@fragment fn blur(i:Screen)->@location(0) vec4f{
 let p=vec2i(i.p.xy);let z=readFog(p).a;var a=vec3f(0.);
 for(var x=-1;x<=1;x++){for(var y=-1;y<=1;y++){
 let t=readFog(p+vec2i(x,y));a+=vec3f(t.rg,1.)/(.03+abs(t.a-z)/z);}}
 return vec4f(a.xy/a.z,0.,z);
}
@group(0) @binding(7) var hdr:texture_2d<f32>;
@group(0) @binding(8) var bloom:texture_2d<f32>;
@fragment fn post(i:Screen)->@location(0) vec4f{
 let z=zAt(vec2i(i.p.xy));var a=vec3f(0.);
 let p=i.p.xy*.5-.5;let f=fract(p);
 for(var x=0;x<2;x++){for(var y=0;y<2;y++){
 let t=readFog(vec2i(floor(p))+vec2i(x,y));let w=1.-abs(f-vec2f(f32(x),f32(y)));
 a+=vec3f(t.rg,1.)*(w.x*w.y/(.03+abs(t.a-z)/z));}}
 let shafts=a.xy/a.z*smoothstep(22.,120.,z);
 var c=textureLoad(hdr,vec2i(i.p.xy),0).rgb;
 let b=textureSample(bloom,samp,i.uv).rgb;
 if(U.menu.x>.5){let bloomAmt=mix(.016,.030,U.grade.y);c=mix(c,b,bloomAmt)+b*.006;}
 else{c+=b*.40;}
 let mistCol=mix(U.fogCol.rgb*.78,U.skyHor.rgb*.62,.35);
 c=mix(c,mistCol,clamp(shafts.y,0.,.82))+U.sunCol.rgb*.48*shafts.x;
 let v=i.uv-.5;c*=(.92-.44*dot(v,v))*U.res.w;
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),vec3f(0.),vec3f(1.));
 c=mix(c,c*c*(3.-2.*c),.095);
 let y=dot(c,vec3f(.2126,.7152,.0722));
 c=clamp(mix(vec3f(y),c,1.+U.grade.z*.24),vec3f(0.),vec3f(1.));
 c=mix(c,vec3f(y),.14*smoothstep(.76,1.,y)*(1.-U.grade.z*.55));
 c=pow(c,vec3f(1./2.2))+(ign(i.p.xy)+ign(i.p.xy+37.)-1.)/255.;
 return vec4f(c,1.);
}`
const blit=common+/*wgsl*/`
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var tex:texture_2d<f32>;
fn sampleAt(uv:vec2f)->vec3f{return textureSampleLevel(tex,samp,uv,0.).rgb;}
@fragment fn karis(i:Screen)->@location(0) vec4f{
 let dx=.5/vec2f(textureDimensions(tex));var c=vec4f(0.);
 let menuOpen=U.menu.x>.5;
 for(var x=-1;x<=1;x+=2){for(var y=-1;y<=1;y+=2){
 var a=min(sampleAt(i.uv+dx*vec2f(f32(x),f32(y))),vec3f(24.));
 if(!menuOpen){let lum=max(a.x,max(a.y,a.z));a*=smoothstep(.68,1.65,lum);}
 c+=vec4f(a,1.)/(1.+max(a.x,max(a.y,a.z)));}}
 return vec4f(c.rgb/c.a,1.);
}
@fragment fn tent(i:Screen)->@location(0) vec4f{
 let d=.86/vec2f(textureDimensions(tex));
 let s=sampleAt(i.uv+d)+sampleAt(i.uv-d)+sampleAt(i.uv+vec2f(d.x,-d.y))+sampleAt(i.uv+vec2f(-d.x,d.y));
 return vec4f(sampleAt(i.uv)*.5+s*.125,1.);
}`
