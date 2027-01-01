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
 // Continue bedrock under the short footpath braces and blend it into the ridge.
 let lip=max(abs(q.x+6.)-111.,116.-q.z+4.*cut+.18*(p.y-96.));
 field[id.x+320u*(id.y+116u*id.z)]=max(min(side,lip),crest);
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
 return clamp((a.r+.27*b.r+.12*b.g+.026*a.b-.754+U.wx.y*.085-.16*h*h-.24*smoothstep(.38,.76,h))*9.,0.,1.);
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
   let base=U.ambCol.rgb*(.68+.81*smoothstep(1.05,2.48,p.y));
   let col=base+U.sunCol.rgb*light*(.38+rim*.87);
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
 let mu=dot(v,U.sun.xyz);
 let r=length(v-U.sun.xyz);
 let rayleigh=.75*(1.+mu*mu);
 let g=.79;
 let mie=(1.-g*g)/pow(max(.01,1.+g*g-2.*g*mu),1.5);
 let horizon=exp(-5.6*h);
 let base=mix(U.skyZen.rgb*(.84+.21*rayleigh),U.skyHor.rgb,horizon);
 let cover=smoothstep(.019,.21,h)*mix(.78,1.,U.wx.y);
 let trans=1.-a.a*cover;
 let glare=U.sunCol.rgb*(.027*mie+.23*exp(-r*5.));
 let disc=U.sunCol.rgb*12.*(1.-smoothstep(.0044,.0055,r));
 return (base+glare+disc)*trans+a.rgb*cover;
}`
const groundMip=/*wgsl*/`
@group(0) @binding(0) var srcM:texture_2d<f32>;
@group(0) @binding(1) var dstM:texture_storage_2d<rgba8unorm,write>;
@compute @workgroup_size(8,8) fn cs(@builtin(global_invocation_id) id:vec3u){
 let d=textureDimensions(dstM);
 if(id.x>=d.x||id.y>=d.y){return;}
 let q=vec2i(id.xy)*2;
 let c=(textureLoad(srcM,q,0)+textureLoad(srcM,q+vec2i(1,0),0)+textureLoad(srcM,q+vec2i(0,1),0)+textureLoad(srcM,q+vec2i(1,1),0))*.25;
 textureStore(dstM,id.xy,c);
}
`
const scene=common+light+dome+groundsLib+/*wgsl*/`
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
 if(id==3u||id==15u||id==4u||id==7u){
  if(id==15u&&seed>.78&&U.wx.y>.5){p=vec3f(0.);}
  if(id==3u||id==15u||id==4u){
   // Bend each trunk and its branches together. Vary spread independently of height.
   p.x=p.x*(.81+.44*fract(a*.271))+.036*p.y*p.y*(seed-.5);
   p.z*=.78+.49*fract(a*.062);
  }
  let xz=rot*p.xz;
  p=i.obj.xyz+vec3f(xz.x,p.y*(.78+seed*.43),xz.y)*i.obj.w;
  if(id==3u||id==15u){p.x+=.025*i.p.y*sin(U.cam.w*1.73+a);}
  let nn=rot*norm.xz;norm=vec3f(nn.x,norm.y,nn.y);
 }else if(id==8u){
  // Maintain a continuous cable with a minimum projected width.
  p+=norm*max(0.,1.24*distance(p,U.cam.xyz)*U.u.w/max(1.,U.res.y)-.033);
 }else if((id>=10u&&id<=12u)||id==16u){
  let side=select(-1.,1.,i.k%2u==1u);
  let travel=f32(i.k/2u)*125.+23.-side*U.cam.w*(2000./1200.);
  let dz=travel-2000.*floor(travel/2000.);
  let span=select(select(200.,109.,dz<200.),91.,dz<91.);
  let t=select(fract(dz/200.),select((dz-91.)/109.,dz/91.,dz<91.),dz<200.);
  p.x*=side;norm.x*=side;
  p+=vec3f(86.+3.*side,114.-dz*.19-.49*max(0.,dz-91.)+span*6.*(cosh((t-.5)/6.)-1.003474232),115.-dz);
 }
 let q=p-U.cam.xyz;
 return Out(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p,norm,id,select(seed,i.p.y,id==11u||id==10u));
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
 // Four bilinear comparison taps cover the centre and adjacent texels.
 for(var x=-1;x<=1;x+=2){for(var y=-1;y<=1;y+=2){
  v+=textureSampleCompareLevel(shadow,comp,l.xy+.75*vec2f(f32(x),f32(y))/vec2f(textureDimensions(shadow)),l.z-.00024);
 }}
 return v*.25;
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
 let winter=U.wx.y;
 let glow=pow(max(0.,dot(v,sun)),6.);
 let air=mix(mix(vec3f(.265,.477,.58),vec3f(.3,.407,.484),winter),U.skyHor.rgb,glow*.75);
 let ext=mix(.00112,.00219,winter);
 if(i.id==2u){
  let relief=map(p.xz*.004+p.y*.00037);
  let ridge=mix(vec3f(.016,.045,.059),vec3f(.125,.184,.19),smoothstep(.22,.79,relief.r+.31*(relief.g-.5)));
  let distant=mix(air,U.skyHor.rgb,smoothstep(950.,2460.,d));
  return vec4f(mix(ridge,distant,1.-exp(-ext*.81*d)),1.);
 }
 let a=stone(p*.053,n);
 let g=stone(p*.37,n);
 let geom=normalize(cross(dpdy(p),dpdx(p)));
 let face=select(-geom,geom,dot(geom,n)>0.);
 var N=n;
 var alb=vec3f(.075,.036,.017)*(.48+g.g);
 var occ=.94;var alpha=1.;var rough=.76;var metal=0.;
 var slope=n.y;var groundLit=1.;var groundHandled=false;
 let leaf=i.id==3u||i.id==15u;
 let haze=1.-exp(-ext*d*smoothstep(23.,181.,d));
 if(i.id==1u||i.id==7u){
  // Long rain runs follow fractured vertical faces. Local dip changes at bed boundaries.
  let joint=stone(p*vec3f(.063,.014,.063)+.019*g.r+.049*a.g,n);
  let run=stone(p*vec3f(.186,.033,.186)+.029*a.g+.014*g.g,n);
  let height=p.y+.83*a.r+.19*g.g+.7*joint.r;
  let bed=map(vec2f(height*.064,a.r*.077));
  let lamina=map(vec2f(.058*(p.x+p.z),.38*height+bed.r*.35));
  let fine=stone(p*1.38,n);
  let micro=mix(fine,vec4f(.5),smoothstep(43.,172.,d));
  let seam=1.-smoothstep(.019,.108,abs(lamina.r-.37)+.05*g.b);
  let split=1.-smoothstep(.014,.095,joint.a+.034*g.r);
  let pit=1.-smoothstep(.24,.43,.62*g.g+.38*micro.r);
  let wet=smoothstep(.35,.69,joint.r*.33+run.r*.43+a.r*.24);
  let iron=smoothstep(.31,.64,bed.r*.55+a.r*.45+.18*(g.r-.5));
  let gUV=mix(vec2f(p.x+p.z,p.y),p.xz,smoothstep(.35,.75,abs(n.y)));
  let g3=groundGrain3(gUV,d);
  alb=mix(vec3f(.116,.112,.105),vec3f(.258,.106,.057),iron);
  alb=mix(alb,vec3f(.062,.066,.060),wet*.52);
  alb*=(.29+1.38*lamina.g)*(.42+1.13*g.r)*(.42+1.14*micro.g);
  occ=(1.-.38*seam)*(1.-.88*split)*(1.-.64*pit)*(.48+.87*run.g);
  rough=clamp(.87+.14*(micro.r-.5),.4,.98);
  let bump=(g.gbr-.5)*.66+(micro.brg-.5)*.43+vec3f(run.g-.5,seam*.51,joint.g-.5)*.49;
  N=normalize(mix(n,face,.68)+bump);
  // Require exposed, nearly horizontal stone. Leave bare patches between drifts.
  let drift=smoothstep(.36,.61,.49*a.r+.31*g.g+.2*run.r+.055*n.x+.1*max(n.y,0.));
  slope=smoothstep(.66,.96,face.y)*drift;
  let moss=smoothstep(.53,.93,slope*.71+.44*wet+.68*(a.g-.36)+.42*(g.r-.5));
  let rockDepth=-seam*.022-split*.036-pit*.018+(g3.r-.5)*.012;
  let rockSurf=GroundSurface(alb*(.88+.24*g3.r),(g3.gb-.5)*.28,rough,0.,1.,1.,rockDepth,.62);
  let mossCol=vec3f(.043,.072,.019)*(.11+g.g*1.31)*(.88+.24*g3.r);
  let mossSurf=GroundSurface(mossCol,(g3.gb-.5)*.20,.92,0.,1.,1.,.012+(g.r-.5)*.014,.84);
  var gs=groundReveal(rockSurf,mossSurf,moss,.30);
  let snowR=winter*smoothstep(.18,.63,slope)*smoothstep(.15,.51,slope+.13*n.x+.63*(g.g-.47));
  let snowSurf=GroundSurface(vec3f(.79,.83,.85)*(.89+.21*g.r)*(.92+.16*g3.r),(g3.gb-.5)*.14,.74,0.,1.,1.,.016+(g3.r-.5)*.012,.30);
  gs=groundReveal(gs,snowSurf,snowR,.28);
  var trR=vec4f(0.);
  if(i.id==1u&&d<26.&&face.y>.45){
   trR=groundTrackAt(p.xz);
   let trSR=groundTrackSlope(p.xz,d);
   if(snowR>.12){
    let sTr=trR.r*snowR;
    gs.colour=mix(gs.colour,gs.colour*vec3f(.78,.86,.98),sTr*.46);
    gs.colour=mix(gs.colour,min(vec3f(1.),gs.colour*1.08),trR.g*snowR*.35);
    gs.slope+=trSR*snowR*.72;
    gs.rough=mix(gs.rough,.42,sTr*.45);
    gs.depth-=sTr*.050;
    gs.ao*=1.-sTr*.22;
   }else{
    gs.colour*=1.-trR.b*.16;
    gs.slope+=trSR*.28;
   }
  }
  N=normalize(mix(N,normalize(vec3f(n.x*.43,1.,n.z*.43)),snowR*.72)+vec3f(gs.slope.x,0.,gs.slope.y)*mix(.28,.06,smoothstep(24.,120.,d)));
  groundCavities(&gs,sun,N);
  groundWetness(&gs,clamp(wet*.88+trR.a*.40,0.,1.)*(1.-snowR*.80));
  alb=gs.colour;rough=gs.rough;occ*=gs.ao;groundLit=gs.lit;groundHandled=true;
  let uv=(p+vec3f(160,8,-90)+n*.8)/vec3f(320,116,96);
  if(all(uv>vec3f(.01))&&all(uv<vec3f(.99))){occ*=textureSampleLevel(ambient,samp,uv,0.).r;}
 }else if(leaf){
  let fleck=map((p.xy+p.zy*vec2f(.69,-.27))*.113);
  let detail=map((p.zy+p.xy*.63)*.51);
  let noise=.37*fleck.g+.39*detail.b+.24*g.g;
  let needles=map((p.xy-p.zy*.67)*.87).g;
  alpha=mix(smoothstep(.39,.63,noise+.32*(needles-.5)+.043*abs(dot(v,n))),.9,smoothstep(118.,310.,d));
  alb=mix(vec3f(.017,.057,.026),vec3f(.063,.116,.027),i.tint);
  alb=mix(alb,vec3f(.013,.035,.024),winter*.77);
  alb*=(.24+1.42*g.g)*(.17+1.61*noise);
  occ=.46+.52*smoothstep(-.65,.5,n.y);
  N=normalize(n+(detail.rgb-.5)*1.73);
  slope=max(0.,face.y)*smoothstep(-.36,.53,n.y)*smoothstep(.24,.6,needles+.34*(noise-.5));
 }else if(i.id==5u||i.id==6u){
  let plank=i.id==6u;
  let board=floor(p.x*6.);
  let seed=fract(board*.618034);
  let coord=select(vec2f(p.y+p.z,p.x),vec2f(p.x,p.z),plank);
  let uv=vec2f(coord.x*6.,coord.y*.53+seed);
  let knot=fract(uv)-vec2f(.24+.49*seed,.51);
  let radius=length(knot*vec2f(1.,3.7));
  let bend=exp(-radius*6.);
  let grain=map(vec2f(uv.x*.48+.05*g.g+bend*.32,uv.y*.092));
  let rings=.5+.5*sin(127.*radius+grain.r*6.);
  let pore=map(vec2f(uv.x*1.51+.11*grain.g,uv.y*.17));
  let mask=smoothstep(.018,.083,min(fract(uv.x),1.-fract(uv.x)));
  alb=mix(vec3f(.108,.054,.026),vec3f(.204,.153,.111),grain.g);
  alb*=(.75+.46*seed)*(.28+1.26*grain.r+.29*pore.b)*(1.-bend*(.98-.52*rings));
  N=normalize(n+vec3f(pore.g-.5,grain.g-.5,pore.b-.5)*.28);
  rough=.54+.27*grain.g;
  if(plank){
   let edge=min(abs(p.z-select(114.,108.,abs(p.x)<7.)),length(vec2f(abs(p.x)-7.,max(p.z-114.,0.))));
   occ=(.53+.47*mask)*(.38+.62*smoothstep(.01,.58,edge));
   slope*=.36+.64*mask;
   let gB=groundGrain3(p.xz,d);
   let gapD=-(1.-mask)*.030+(gB.r-.5)*.008;
   let woodSurf=GroundSurface(alb*(.90+.20*gB.r),(gB.gb-.5)*.20,rough,0.,1.,1.,gapD,.68);
   let snowB=winter*smoothstep(.18,.63,slope)*smoothstep(.15,.51,slope+.13*n.x+.63*(g.g-.47));
   let snowBSurf=GroundSurface(vec3f(.79,.83,.85)*(.89+.21*g.r)*(.92+.16*gB.r),(gB.gb-.5)*.14,.70,0.,1.,1.,.014+(gB.r-.5)*.010,.30);
   var bgs=groundReveal(woodSurf,snowBSurf,snowB,.26);
   var trB=vec4f(0.);
   if(d<26.&&n.y>.5){
    trB=groundTrackAt(p.xz);
    let trSB=groundTrackSlope(p.xz,d);
    if(snowB>.12){
     let sTr=trB.r*snowB;
     bgs.colour=mix(bgs.colour,mix(bgs.colour*vec3f(.78,.86,.98),woodSurf.colour,sTr*.35),sTr*.55);
     bgs.colour=mix(bgs.colour,min(vec3f(1.),bgs.colour*1.08),trB.g*snowB*.35);
     bgs.slope+=trSB*snowB*.70;
     bgs.rough=mix(bgs.rough,.42,sTr*.42);
     bgs.depth-=sTr*.045;
     bgs.ao*=1.-sTr*.22;
    }else{
     bgs.colour*=1.-trB.b*.14;
     bgs.slope+=trSB*.20;
    }
   }
   N=normalize(mix(N,normalize(vec3f(n.x*.43,1.,n.z*.43)),snowB*.72)+vec3f(bgs.slope.x,0.,bgs.slope.y)*.24);
   groundCavities(&bgs,sun,N);
   let mistWet=G.env.x*(.65+.35*grain.g);
   groundWetness(&bgs,clamp(mistWet+trB.a*.45,0.,1.)*(1.-snowB*.82));
   alb=bgs.colour;rough=bgs.rough;occ*=bgs.ao;groundLit=bgs.lit;groundHandled=true;
  }
 }else if(i.id==13u){
  let gM=groundGrain3(p.xz+p.y*.2,d);
  alb=vec3f(.185,.174,.151)*(.31+1.2*g.g)*(.88+.24*gM.r);
  N=normalize(n+.42*(g.rgb-.5)+vec3f(gM.g-.5,0.,gM.b-.5)*.22);
 }else if(i.id==11u){
  let reflected=reflect(v,n);
  let horizon=smoothstep(-.08,.18,reflected.y+.13*(a.g-.5));
  let glass=mix(vec3f(.02,.051,.048),mix(air,U.skyZen.rgb,horizon),horizon);
  let interior=mix(vec3f(.009,.023,.027),vec3f(.056,.086,.084),smoothstep(-2.48,-1.76,i.tint));
  let fresnel=.23+.68*pow(1.-abs(dot(n,v)),4.);
  let streak=map(p.xy*vec2f(.54,.048)).r;
  let glint=pow(max(0.,dot(reflected,sun)),215.);
  return vec4f(mix(mix(interior,glass,fresnel)+.023*streak+glint*U.sunCol.rgb,air,haze),1.);
 }else if(i.id!=4u){
  let steel=i.id==14u||i.id==16u;
  let wear=smoothstep(.58,.72,g.r+.22*(a.r-.5));
  alb=mix(vec3f(.033,.046,.048),vec3f(.183,.175,.159),select(wear*.68,1.,steel));
  metal=select(.27,.81,steel);rough=.34+.34*g.g;
  if(i.id==8u){alb=vec3f(.034);slope=0.;}
  if(i.id==10u){
   alb=vec3f(.242,.035,.024)*(.72+.41*g.r);
   alb*=.67+.33*smoothstep(-3.24,-2.85,i.tint);
   rough=.32;metal=.12;
  }
  occ*=.42+.58*smoothstep(0.,.21,abs(p.y-100.));
 }
 if(!groundHandled){
  // Snow collects on upward facets and on the windward lips of ledges.
  let snow=winter*smoothstep(.18,.63,slope)*smoothstep(.15,.51,slope+.13*n.x+.63*(g.g-.47));
  alb=mix(alb,vec3f(.79,.83,.85)*(.89+.21*g.r),snow);
  N=normalize(mix(N,normalize(vec3f(n.x*.43,1.,n.z*.43)),snow*.72));
  rough=mix(rough,.82,snow);metal*=1.-snow;
 }
 let vis=pcf(p+n*.153)*groundLit;
 let nl=max(0.,dot(N,sun));
 let nv=max(.04,dot(N,-v));
 let halfDir=normalize(sun-v);
 let nh=max(0.,dot(N,halfDir));
 let a2=pow(rough,4.);
 let den=1.+nh*nh*(a2-1.);
 let k=(rough+1.)*(rough+1.)*.125;
 let spec=a2/(4.*den*den*mix(nv,1.,k)*mix(nl,1.,k));
 let f0=mix(vec3f(.033),alb,metal);
 let fresnel=f0+(1.-f0)*pow(1.-clamp(dot(sun,halfDir),0.,1.),5.);
 let ambientLight=mix(U.ambCol.rgb*vec3f(.36,.32,.27),U.ambCol.rgb,.5+.5*N.y);
 let diffuse=alb*(1.-metal)*(1.-fresnel);
 let wrap=select(nl,max(0.,dot(N,sun)+.21),leaf);
 let direct=(diffuse*wrap+fresnel*min(2.,spec*nl))*U.sunCol.rgb*vis;
 let col=(direct+ambientLight*(alb+f0*.14))*occ;
 return vec4f(mix(col,air,haze),alpha);
}`
// A periodic volume in world space keeps nearby flakes in parallax.
const flakes=common+/*wgsl*/`
struct Flake{@builtin(position) clip:vec4f,@location(0) uv:vec2f,@location(1) alpha:f32};
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) k:u32)->Flake{
 let j=f32(k);let t=U.cam.w;
 let r=fract(vec3f(.75487766,.56984029,.41937)*j);
 let wind=vec3f(.72*t+.47*sin(j+t),-t*(.56+.65*r.z),.19*t+.31*cos(j+t*.62));
 let q=fract(r+(wind-U.cam.xyz)/28.+.5)*28.-14.;
 let d=length(q);let z=dot(q,U.f.xyz);
 let a=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1))[id];
 let xy=vec2f(dot(q,U.r.xyz),dot(q,U.u.xyz))+a*max(.006+r.y*.009,.00085*d);
 return Flake(vec4f(xy/vec2f(U.r.w,U.u.w),.1,z),a,.65*smoothstep(.42,2.,d)*(1.-smoothstep(7.,14.,d)));
}
@fragment fn fs(i:Flake)->@location(0) vec4f{
 return vec4f(.89,.96,1.,i.alpha*max(0.,1.-dot(i.uv,i.uv)));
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
 let drift=U.cam.w*vec3f(-.72,.012,-.19)*(1.+.48*U.wx.y);
 for(var k=0;k<NSTEPS;k++){
  let vis=shade(p);
  if(p.y<109.){
   let q=(p+drift)*vec3f(.0037,.0061,.0037);
   let a=textureSampleLevel(tex,samp,q,0.);
   let b=textureSampleLevel(tex,samp,q*2.91+a.g*.077-drift*.001,0.);
   // The exposed saddle splits the cloud bank into pockets.
   let basin=smoothstep(46.,157.,length(p.xz*vec2f(.86,1.)));
   let eddy=textureSampleLevel(tex,samp,q*6.5+vec3f(.3,.8,.1),0.).r;
   let gap=smoothstep(.38,.59,a.g*.67+b.r*.33);
   let ceiling=U.wx.z+U.wx.w*basin+clamp((a.r-.5)*76.+(b.r-.5)*51.+(eddy-.5)*23.,-22.,18.)-11.*gap;
   let h=ceiling-p.y;
   let veil=smoothstep(.36,.63,.61*eddy+.39*b.g);
   let rho=mix(.042,.076,U.wx.y)*(1.-.74*gap)*smoothstep(-6.,16.,h)
     +mix(.003,.008,U.wx.y)*veil*smoothstep(-23.,-4.,h);
   let absorb=1.-exp(-step*rho);
   let topLight=exp(-max(0.,h+4.-(b.g-.5)*12.)*.093);
   let silver=.07+(.26+.61*vis)*topLight;
   lit+=tr*absorb*silver;tr*=1.-absorb;
   if(tr<.005){break;}
  }
  beam+=tr*vis*exp(-f32(k)*step*.007);
  p+=dv;
 }
 let mu=max(0.,dot(dir,U.sun.xyz));
 let phase=.66/pow(1.34-1.16*mu,1.5);
 return vec4f(lit*(.94+.078*phase),1.-tr,beam*step*.00018*phase,z);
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
 if(U.wx.x>.5){c=mix(c,b/6.,.89);}
 else{c+=b*.40;}
 let shadeCloud=U.grade.rgb;
 c=c*(1.-fog.y)+shadeCloud*fog.y+(U.fogCol.rgb-shadeCloud)*fog.x+U.sunCol.rgb*.54*fog.z;
 let v=i.uv-.5;c*=(.92-.44*dot(v,v))*U.res.w;
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),vec3f(0.),vec3f(1.));
 c=mix(c,c*c*(3.-2.*c),.095);
 let y=dot(c,vec3f(.2126,.7152,.0722));
 c=clamp(mix(vec3f(y),c,.945-.035*U.wx.y),vec3f(0.),vec3f(1.));
 c=mix(c,vec3f(y),.14*smoothstep(.76,1.,y)*(1.-U.wx.y*.21));
 c=pow(c,vec3f(1./2.2))+(ign(i.p.xy)+ign(i.p.xy+37.)-1.)/255.;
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
 if(!menuOpen){let lum=max(a.x,max(a.y,a.z));a*=smoothstep(.68,1.65,lum);}
 c+=vec4f(a,1.)/(1.+max(a.x,max(a.y,a.z)));}}
 return vec4f(c.rgb/c.a,1.);
}
@fragment fn tent(i:Screen)->@location(0) vec4f{
 let d=.86/vec2f(textureDimensions(tex));
 let s=sampleAt(i.uv+d)+sampleAt(i.uv-d)+sampleAt(i.uv+vec2f(d.x,-d.y))+sampleAt(i.uv+vec2f(-d.x,d.y));
 return vec4f(sampleAt(i.uv)*.5+s*.125,1.);
}`
