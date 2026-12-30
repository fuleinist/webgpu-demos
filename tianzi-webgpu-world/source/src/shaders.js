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
 let p=vec3f(id)+vec3f(-160,-8,90);
 let q=p+vec3f(6.,1.,5.)*(vec3f(n(p*.061),n(p*.107),n(p*.08+5.))-.5);
 var rim=100.;
 for(var k=0u;k<arrayLength(&masses);k++){
  let m=masses[k];let v=(q.xz-m.xy)/m.zw;
  rim=min(rim,(length(v)-1.)*m.w);
 }
 let cut=abs(n(q*vec3f(.21,.035,.17))-.5);
 let side=rim+9.*cut+.8*sin(q.y*1.7)+.12*(p.y-96.);
 let crest=p.y-99.54-max(0.,min(7.,p.z-121.))*(n(p*.09)-.32);
 field[id.x+320u*(id.y+116u*id.z)]=max(side,crest);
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
 sunCol:vec4f,skyZen:vec4f,skyHor:vec4f,fogCol:vec4f,ambCol:vec4f,wx:vec4f,grade:vec4f
};
@group(0) @binding(0) var<uniform> U:Uniforms;
fn ign(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));}
fn ray(uv:vec2f)->vec3f{return U.f.xyz+(2.*uv.x-1.)*U.r.xyz*U.r.w+(1.-2.*uv.y)*U.u.xyz*U.u.w;}
fn lightuv(p:vec3f)->vec3f{
 let a=p-vec3f(0,81,-33);let r=normalize(cross(vec3f(0,1,0),U.sun.xyz));
 return vec3f(.5+dot(a,r)/620.,.5-dot(a,cross(U.sun.xyz,r))/620.,.5-dot(a,U.sun.xyz)/670.);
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
 let l=lightuv(p);if(any(abs(l-.5)>vec3f(.499))){return 1.;}return textureSampleCompareLevel(shadow,comp,l.xy,l.z-.0005);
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
 let hor=mix(vec3f(.73,.96,1.03),U.skyHor.rgb,sqrt(dawn));
 let haze=exp(-7.8*h);
 var base=mix(U.skyZen.rgb,vec3f(.31,.56,.79),exp(-3.8*h));
 base=mix(base,hor,haze)+vec3f(1.1,.41,.11)*dawn*dawn;
 let cover=smoothstep(.07,.39,h)*smoothstep(.065,.26,r);
 let skycol=base*(1.-a.a*cover)+a.rgb*cover;
 let glare=vec3f(1.,.52,.16)*(.016/(.012+r*r)+.24*exp(-r*8.));
 let disc=vec3f(18.,11.,5.)*(1.-smoothstep(.013,.0145,r));
 return skycol+glare+disc;
}`
const scene=common+light+dome+/*wgsl*/`
@group(0) @binding(5) var ambient:texture_3d<f32>;
struct VIn{@builtin(instance_index) k:u32,@location(0) p:vec3f,@location(1) n:vec4f,@location(2) obj:vec4f};
struct Out{@builtin(position) clip:vec4f,@location(0) p:vec3f,@location(1) n:vec3f,@location(2) @interpolate(flat) id:u32,@location(3) tint:f32};
fn world(i:VIn)->Out{
 let id=u32(round(i.n.w*127.));
 var p=i.p;
 let a=dot(i.obj.xz,vec2f(17.,61.));
 let rot=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
 var norm=i.n.xyz;
 let seed=fract(a*.154);
 if(id==3u||id==4u||id==7u){
  let xz=rot*p.xz;
  p=i.obj.xyz+vec3f(xz.x,p.y*(.78+seed*.43),xz.y)*i.obj.w;
  if(id==3u){p.x+=.025*i.p.y*sin(U.cam.w*1.73+a);}
  let nn=rot*norm.xz;norm=vec3f(nn.x,norm.y,nn.y);
 }else if(id>=10u){
  let side=select(-1.,1.,i.k%2u==1u);
  let travel=f32(i.k/2u)*125.+23.-side*U.cam.w*(2000./1200.);
  let dz=travel-2000.*floor(travel/2000.);
  let span=select(select(200.,109.,dz<200.),91.,dz<91.);
  let t=select(fract(dz/200.),select((dz-91.)/109.,dz/91.,dz<91.),dz<200.);
  p+=vec3f(86.+3.*side,114.-dz*.19-.49*max(0.,dz-91.)-.06*span*t*(1.-t),115.-dz);
 }
 let q=p-U.cam.xyz;
 return Out(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p,norm,id,select(seed,f32(i.k),id==11u));
}
@vertex fn vs(i:VIn)->Out{return world(i);}
@vertex fn shadowVS(i:VIn)->Out{var o=world(i);let a=lightuv(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;}
@fragment fn shadowFS(i:Out){}
@fragment fn back(i:Screen)->@location(0) vec4f{return vec4f(sky(normalize(ray(i.uv))),1.);}
fn stone(p:vec3f,n:vec3f)->vec4f{
 let w=n*n;
 return w.x*map(p.zy)+w.y*map(p.xz)+w.z*map(p.xy);
}
fn pcf(p:vec3f)->f32{
 if(!PCF){return shade(p);}
 let l=lightuv(p);if(any(abs(l-.5)>vec3f(.499))){return 1.;}
 var v=0.;
 for(var x=-1;x<=1;x++){for(var y=-1;y<=1;y++){
  v+=textureSampleCompareLevel(shadow,comp,l.xy+vec2f(f32(x),f32(y))/vec2f(textureDimensions(shadow)),l.z-.00024);
 }}
 return v/9.;
}
// Keep opaque rock eligible for early depth rejection under MSAA.
@fragment fn foliageFS(i:Out)->@location(0) vec4f{
 let c=surface(i);
 if(c.a<.15){discard;}
 return c;
}
@fragment fn fs(i:Out)->@location(0) vec4f{return surface(i);}
fn surface(i:Out)->vec4f{
 let p=i.p;let v=normalize(p-U.cam.xyz);let d=distance(p,U.cam.xyz);let n=normalize(i.n);
 let sun=U.sun.xyz;
 let glow=pow(max(0.,dot(v,sun)),5.);
 let air=mix(vec3f(.36,.63,.78),vec3f(1.08,.82,.56),glow);
 if(i.id==2u){
  let ridge=vec3f(.035,.104,.134)*(.58+map(p.xz*.004).r);
  let distant=mix(air,U.skyHor.rgb,smoothstep(1000.,2550.,d));
  return vec4f(mix(ridge,distant,1.-exp(-.00135*d)),1.);
 }
 let a=stone(p*.052,n);
 let g=stone(p*.33,n);
 let variation=map(p.xz*.017).r;
 var N=normalize(n+(vec3f(a.gb,g.r)-.5)*.83);
 var alb=vec3f(.32,.245,.175);
 var occ=.94;var alpha=1.;
 let leaf=i.id==3u;
 if(i.id==1u||i.id==7u){
  // Sedimentary bedding crosses vertical joints and dark rain streaks.
  let face=stone(p*vec3f(.19,.013,.19),n);
  let stain=stone(p*vec3f(.047,.006,.047),n);
  let seam=p.y*.41+stain.r*1.54+.29*a.r+.099*g.r;
  let bed=fract(seam);
  let fissure=1.-smoothstep(.009,.088,bed);
  let crack=1.-smoothstep(.015,.126,abs(face.g-.47)+.093*g.r);
  let varnish=smoothstep(.34,.63,.62*stain.r+.38*face.r);
  let grit=stone(p*1.18,n);
  alb=mix(alb,vec3f(.049,.064,.069),varnish);
  alb*=(.43+a.g)*(.31+1.19*g.r)*(.37+grit.g)*(.72+.47*fract(floor(seam)*.618));
  occ=(1.-.68*fissure)*(1.-.46*crack)*(.39+.88*face.g);
  alb*=.56+.72*grit.r+.31*a.b;
  let rockN=normalize(cross(dpdy(p),dpdx(p)));
  N=normalize(mix(N,rockN*sign(dot(rockN,n)),.48));
  N=normalize(N+(grit.gbr-.5)*.76+vec3f(0.,fissure*.72,0.));
  let moss=smoothstep(.55,1.,n.y+.58*(a.r-.26)+.36*(g.g-.4));
  alb=mix(alb,vec3f(.074,.119,.027)*(.14+g.r),moss);
  let uv=(p+vec3f(160,8,-90)+n*.8)/vec3f(320,116,96);
  if(all(uv>vec3f(.01))&&all(uv<vec3f(.99))){occ*=textureSampleLevel(ambient,samp,uv,0.).r;}
 }else if(leaf){
  let fleck=map((p.xy+p.zy*vec2f(.69,-.27))*.113);
  let detail=map((p.zy+p.xy*.63)*.51);
  let noise=.37*fleck.g+.39*detail.b+.24*g.g;
  alpha=mix(smoothstep(.42,.656,noise+.075*abs(dot(v,n))),.88,smoothstep(130.,320.,d));

  let gold=smoothstep(.77,1.04,i.tint+.27*(variation-.52));
  alb=mix(vec3f(.047,.115,.046),vec3f(.54,.245,.035),gold);
  if(length(p.xz-vec2f(112,16))<2.7&&p.y>86.&&p.y<89.){alb=mix(vec3f(.81,.065,.026),vec3f(.99,.52,.09),fleck.r);}
  alb*=(.32+i.tint*.74)*(.34+1.2*g.g)*(.24+1.52*noise);
  occ=.42+.52*smoothstep(-.65,.5,n.y);
  N=normalize(N+(detail.rgb-.5)*2.);
 }else{
  alb=vec3f(.09,.041,.017)*(.52+g.g);
  if(i.id==5u){let grain=map(vec2f(.028*(p.x+p.z),p.y*2.3+.09*g.r));
   alb=vec3f(.123,.059,.032)*(.13+1.47*grain.r)*(.31+g.g);
   occ*=.6+.4*smoothstep(.0,.11,abs(p.y-100.));
  }
  if(i.id==6u){let grain=map(p.xz*vec2f(1.81,.13)+.06*g.r);
   alb=vec3f(.183,.109,.071)*(.4+grain.g)*(.65+.53*fract(floor(p.x*4.)*.618));
   let edge=select(114.,108.,abs(p.x)<7.);
   occ*=.41+.59*smoothstep(.01,.44,abs(p.z-edge));}
  if(i.id==9u||i.id==12u){alb=vec3f(.059,.078,.079);}
  if(i.id==10u){alb=vec3f(.39,.033,.021)*(.79+.34*g.g);}
  if(i.id==11u){
   let side=select(-1.,1.,fract(i.tint*.5)>.1);
   let dz=(floor(i.tint*.5)*125.+23.-side*U.cam.w*(2000./1200.));
   let local=p-vec3f(86.+3.*side,114.-dz*.19-.49*max(0.,dz-91.),115.-dz);
   let reflected=reflect(v,n);
   let glass=mix(vec3f(.022,.051,.055),air,smoothstep(-.16,.59,reflected.y));
   let farPane=local+v*(1.95/max(.34,abs(dot(v,n))));
   let mullion=smoothstep(.025,.085,abs(fract((farPane.x+farPane.z)*.83)-.5));
   let interior=vec3f(.009,.018,.018)+mullion*vec3f(.102,.13,.14)*smoothstep(-4.,-3.5,farPane.y);
   let fresnel=.17+.63*pow(1.-abs(dot(n,v)),2.);
   return vec4f(mix(mix(interior,glass,fresnel),air,1.-exp(-d*.0017)),1.);
  }
 }
 let vis=pcf(p+n*.158);
 let wrap=max(0.,dot(N,sun)+select(.03,.26,leaf));
 let diffuse=vec3f(.157,.226,.31)*(.79+.38*N.y)+U.sunCol.rgb*wrap*vis*.84;
 let rim=pow(max(0.,dot(reflect(v,N),sun)),12.+g.g*22.);
 let col=alb*diffuse*occ+vec3f(.042,.032,.019)*vis*rim*(.32+.82*g.g);
 let haze=1.-exp(-.00173*d*smoothstep(62.,237.,d));
 return vec4f(mix(col,air,haze),alpha);
}`
const birds=common+/*wgsl*/`
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) k:u32)->@builtin(position) vec4f{
 let j=f32(k);let a=U.cam.w*.124+j*.58;
 let tip=id%3u==2u;
 let wing=select(-1.,1.,id>=3u);
 let p=vec3f(-13.+(42.+j)*sin(a),105.+j*1.4+sin(a*2.),-54.+30.*cos(a))+
 vec3f(select(0.,wing*.69,tip),select(0.,.32*sin(U.cam.w*6.+j),tip),select(-.21,.14,id%3u==1u));
 let q=p-U.cam.xyz;
 return vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz));
}
@fragment fn fs()->@location(0) vec4f{return vec4f(.11,.087,.12,1.);}
`
const rays=common+light.replace('texture_2d<f32>','texture_3d<f32>').split('fn map')[0]+/*wgsl*/`
@group(0) @binding(5) var depth:DEPTH;
fn zAt(p:vec2i)->f32{return .1/max(.00006,textureLoad(depth,clamp(p,vec2i(0),vec2i(U.res.xy)-1),0));}
@fragment fn march(i:Screen)->@location(0) vec4f{
 let z=zAt(vec2i(i.p.xy*2.));let v=ray(i.uv);let l=length(v);
 let step=min(660.,z*l)/STEPS;let dir=v/l;let dv=step*dir;
 var p=U.cam.xyz+dv*ign(i.p.xy);
 var lit=0.;var tr=1.;var beam=0.;
 let drift=U.cam.w*vec3f(-.72,.028,-.19);
 for(var k=0;k<NSTEPS;k++){
  let vis=shade(p);
  if(p.y<109.){
   let q=(p+drift)*vec3f(.0037,.0061,.0037);
   let a=textureSampleLevel(tex,samp,q,0.);
   let b=textureSampleLevel(tex,samp,q*2.91+a.g*.077-drift*.001,0.);
   // The exposed saddle splits the cloud bank into pockets.
   let basin=smoothstep(46.,157.,length(p.xz*vec2f(.86,1.)));
   let eddy=textureSampleLevel(tex,samp,q*6.5+vec3f(.3,.8,.1),0.).r;
   let ceiling=55.+14.*basin+clamp((a.r-.5)*58.+(b.r-.5)*34.+(eddy-.5)*15.,-17.,12.);
   let h=ceiling-p.y;
   let rho=.057*smoothstep(-8.,13.,h)+.004*smoothstep(-19.,-3.,h);
   let absorb=1.-exp(-step*rho);
   let silver=.1+(.57+.33*vis)*smoothstep(-18.,7.,-h+6.*(b.g-.5));
   lit+=tr*absorb*silver;tr*=1.-absorb;
   if(tr<.005){break;}
  }
  beam+=tr*vis*exp(-f32(k)*step*.007);
  p+=dv;
 }
 let phase=.045+.65*pow(max(.0001,dot(dir,U.sun.xyz)),8.);
 return vec4f(lit,1.-tr,beam*step*.0013*phase,z);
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
@fragment fn post(i:Screen)->@location(0) vec4f{
 let z=zAt(vec2i(i.p.xy));var a=vec4f(0.);
 let p=i.p.xy*.5-.5;let f=fract(p);
 for(var x=0;x<2;x++){for(var y=0;y<2;y++){
 let t=readFog(vec2i(floor(p))+vec2i(x,y));let w=1.-abs(f-vec2f(f32(x),f32(y)));
 a+=vec4f(t.rgb,1.)*(w.x*w.y/(.03+abs(t.a-z)/z));}}
 let fog=a.xyz/a.w;
 var c=textureLoad(hdr,vec2i(i.p.xy),0).rgb;
 let b=textureSample(bloom,samp,i.uv).rgb;
 // Reuse the filtered bloom pyramid under the menu instead of a compositor blur.
 c=mix(c,b,.013)+b*.003;
 if(U.wx.x>.5){c=mix(c,b/6.,.89);}
 let shadeCloud=vec3f(.115,.239,.336);
 c=c*(1.-fog.y)+shadeCloud*fog.y+(U.fogCol.rgb-shadeCloud)*fog.x+U.sunCol.rgb*.54*fog.z;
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
 for(var x=-1;x<=1;x+=2){for(var y=-1;y<=1;y+=2){
 let a=min(sampleAt(i.uv+dx*vec2f(f32(x),f32(y))),vec3f(24.));c+=vec4f(a,1.)/(1.+max(a.x,max(a.y,a.z)));}}
 return vec4f(c.rgb/c.a,1.);
}
@fragment fn tent(i:Screen)->@location(0) vec4f{
 let d=.86/vec2f(textureDimensions(tex));
 let s=sampleAt(i.uv+d)+sampleAt(i.uv-d)+sampleAt(i.uv+vec2f(d.x,-d.y))+sampleAt(i.uv+vec2f(-d.x,d.y));
 return vec4f(sampleAt(i.uv)*.5+s*.125,1.);
}`
