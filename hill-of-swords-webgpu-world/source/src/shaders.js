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
const common=/*wgsl*/`
struct Uniforms {
 cam:vec4f,r:vec4f,u:vec4f,f:vec4f,sun:vec4f,res:vec4f,
 sunCol:vec4f,skyZen:vec4f,skyHor:vec4f,cloud:vec4f,fogCol:vec4f,ambCol:vec4f,grass:vec4f,steel:vec4f,effect:vec4f,wx:vec4f
};
@group(0) @binding(0) var<uniform> U:Uniforms;
fn ign(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));}
fn ray(uv:vec2f)->vec3f{return U.f.xyz+(2.*uv.x-1.)*U.r.xyz*U.r.w+(1.-2.*uv.y)*U.u.xyz*U.u.w;}
fn lightuv(p:vec3f)->vec3f{
 let a=p-vec3f(0,3,4);let r=normalize(cross(vec3f(0,1,0),U.sun.xyz));
 return vec3f(.5+dot(a,r)/100.,.5-dot(a,cross(U.sun.xyz,r))/100.,.5-dot(a,U.sun.xyz)/180.);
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
 let l=lightuv(p);if(any(abs(l-.5)>vec3f(.499))){return 1.;}return textureSampleCompareLevel(shadow,comp,l.xy,l.z-.00021);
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
   let light=exp(-1.8*s-.94*cloud(p+sun*.47)-.6*cloud(p+sun*1.03));
   let rim=pow(max(0.,dot(v,sun)),8.);
      let base=U.cloud.rgb*(.54+.77*smoothstep(1.,2.32,p.y));
      let col=base+U.sunCol.rgb*(light*(.063+rim*.13)+.012*rim);
   let alpha=1.-exp(-d*ds*8.);
   c+=col*(alpha*tr);tr*=1.-alpha;
   if(tr<.012){break;}
  }
  p+=v*ds;
 }
  // Thin strata continue the cloud field down to the horizon.
  let q=v*vec3f(.56,6.3,.56);
  let f=textureSampleLevel(gas,samp,q,0.);
  let g=textureSampleLevel(gas,samp,3.7*q+.17*f.r,0.);
  let layer=smoothstep(.41,.67,f.r+.42*(g.g-.5))*(1.-tr*.13);
  c+=U.cloud.rgb*layer*tr;
  let band=textureSampleLevel(gas,samp,v*vec3f(.38,6.1,.38)+.085*g.g,0.);
  let window=smoothstep(.46,.63,band.r+.15*(g.r-.5))*(1.-smoothstep(.18,.34,v.y));
  let opacity=1.-tr+layer*tr;
  let gap=vec3f(1.2,.35,.31)*U.sunCol.rgb+U.skyHor.rgb*.45;
  let blush=.79*window*U.effect.w*max(0.,dot(v,sun));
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
  let night=U.wx.y==4.;
  let cover=smoothstep(.0,.073,h)*select(.91,.42,night);
  let trans=1.-a.a*cover;
  let glare=U.sunCol.rgb*(.009*mie+.091*exp(-r*5.));
  let disc=select(U.sunCol.rgb*3.6,vec3f(2.,2.45,3.),night)*(1.-smoothstep(.012-.008*U.wx.z,.013+.034*U.wx.z,r));
  var c=(base+glare+disc)*trans+a.rgb*cover+U.sunCol.rgb*.0028*mie;
  if(night){
    let grid=v*380.;
    let d=length(fract(grid)-.5);
    let star=fract(sin(dot(floor(grid),vec3f(14.75,73.31,31.55)))*5192.);
    c+=trans*smoothstep(.97,1.,star)*(1.-smoothstep(.04,.36,d))*smoothstep(.0,.13,h);
  }
  if(U.wx.y==0.){c=mix(c,c*vec3f(.61,.86,1.55)+vec3f(.015,.038,.093),smoothstep(.13,.73,r));}
  return mix(c,base,.29*U.wx.z);
}`
const scene=common+light+dome+/*wgsl*/`
@group(0) @binding(5) var ambient:texture_3d<f32>;
@group(0) @binding(6) var contacts:texture_2d<f32>;
struct VIn{@builtin(instance_index) k:u32,@location(0) p:vec3f,@location(1) n:vec4f,@location(2) obj:vec4f};
struct Out{@builtin(position) clip:vec4f,@location(0) p:vec3f,@location(1) n:vec3f,@location(2) @interpolate(flat) id:u32,@location(3) tint:f32};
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
    p=i.obj.xyz+vec3f(xz.x,p.y*(.78+seed*.43),xz.y)*i.obj.w*(1.-smoothstep(35.*U.res.z,51.*U.res.z,dp));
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
@vertex fn shadowVS(i:VIn)->Out{var o=world(i);let a=lightuv(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;}
@fragment fn shadowFS(i:Out){}
@fragment fn back(i:Screen)->@location(0) vec4f{return vec4f(sky(normalize(ray(i.uv))),1.);}
fn stone(p:vec3f,n:vec3f)->vec4f{
 let w=n*n;
 return w.x*map(p.zy)+w.y*map(p.xz)+w.z*map(p.xy);
}
fn pcf(p:vec3f)->f32{
 if(!PCF&&U.wx.z<.5){return shade(p);}
 let l=lightuv(p);if(any(abs(l-.5)>vec3f(.499))){return 1.;}
 var v=0.;
 if(U.wx.z>.5){
   let step=1.52/vec2f(textureDimensions(shadow));
   for(var x=-1;x<=1;x++){for(var y=-1;y<=1;y++){
     v+=textureSampleCompareLevel(shadow,comp,l.xy+step*vec2f(f32(x),f32(y)),l.z-.00023);
   }}
   return v/9.;
 }
 // Four bilinear comparison taps cover the centre and adjacent texels.
 for(var x=-1;x<=1;x+=2){for(var y=-1;y<=1;y+=2){
  v+=textureSampleCompareLevel(shadow,comp,l.xy+.75*vec2f(f32(x),f32(y))/vec2f(textureDimensions(shadow)),l.z-.00015);
 }}
 return v*.25;
}
@fragment fn foliageFS(i:Out)->@location(0) vec4f{return surface(i);}
@fragment fn fs(i:Out)->@location(0) vec4f{return surface(i);}
fn surface(i:Out)->vec4f{
  let p=i.p;let id=i.id;let normal=normalize(i.n);
  let eye=U.cam.xyz-p;let v=normalize(eye);let d=length(eye);
  let sun=U.sun.xyz;let key=U.sunCol.rgb;
  let amb=U.ambCol.rgb;
  if(id==2u){
    let blue=mix(U.fogCol.rgb,vec3f(.13,.232,.356),U.effect.w*.8);
    let f=stone(p*.038,normal);
    let lit=max(0.,dot(normal,sun));
    let slope=amb*(.29+.56*normal.y)+key*.093*lit;
    let mist=clamp(1.-exp(-max(0.,d-24.)*.006)+.23*(1.-smoothstep(-5.,12.,p.y))+.18*(f.r-.5),0.,.94);
    let ridge=mix(slope*(.21+.95*f.g),blue,mist)+.21*U.skyHor.rgb*smoothstep(126.,243.,d);
    let frost=mix(slope*(.68+.67*f.g),U.fogCol.rgb,.43+.55*mist);
    return vec4f(mix(ridge,frost,U.wx.z),1.);
  }
  let broad=map(p.xz*.013);
  let pool=length((p.xz-vec2f(-1.,1.))*vec2f(.079,.071))+.94*(broad.x-.49)+.26*(broad.g-.58);
  let opening=mix(1.,1.-smoothstep(.59,1.43,pool),U.effect.w);
  let ao=textureSampleLevel(ambient,samp,(p+vec3f(80.,17.,80.))/vec3f(160.,32.,160.),0.).r;
  let facing=max(0.,dot(normal,sun));
  var c=vec3f(0.);
  if(id==1u&&U.wx.z>.5){
    let ripple=map(p.xz*vec2f(.047,.19)+broad.r*.15);
    let drift=map(p.xz*vec2f(.021,.078)+.049*ripple.r);
    let n=normalize(normal+vec3f(drift.r-.5,0.,ripple.g-.5)*.26);
    let vis=pcf(p+vec3f(0.,.064,0.));
    let slope=dot(n,sun);
    let horizon=smoothstep(-.18,.35,slope);
    let fill=amb*(.45+.53*n.y)*(1.-(.11+.16*horizon)*(1.-vis))*(.8+.2*horizon);
    let direct=key*(.14+.79*max(0.,slope))*(.19+.81*vis)*(.37+.63*opening)*horizon;
    let ice=vec3f(.88,.94,.99)*(.61+.44*drift.r+.25*ripple.g+.08*ripple.b);
    let contact=textureSampleLevel(contacts,samp,clamp(p.xz/112.+.5,vec2f(.001),vec2f(.999)),0.).r;
    c=ice*(fill+direct)*(.77+.23*ao)*(1.-.74*contact);
  }else if(id==1u||id==3u||id==4u){
    let blade=id!=1u;
    let vis=shade(p+vec3f(0.,.043,0.));
    let clump=map(p.xz*.11);
    let surface=map(p.xz*.48);
    let mottle=.66*broad.r+.34*clump.g;
    let tuft=mix(.61,1.34,smoothstep(.32,.68,mottle));
    let straw=select(smoothstep(.43,.72,clump.r),.94,id==4u);
    let green=smoothstep(.36,.63,clump.g*.64+broad.r*.36);
    let hue=mix(U.grass.rgb*vec3f(.24,1.32,.55),vec3f(.81,.38,.14),clamp(green*.47+straw*.41,0.,1.));
    let tip=select(.64,.27+1.04*i.tint,blade);
    let fresh=select(.78,1.-smoothstep(.23,1.,i.tint),blade); 
    let back=pow(max(0.,dot(-v,sun)),4.);
    let diffuse=select(.36+.56*facing,.55+.34*back+.18*facing,blade);
    let shadow=mix(.29,1.,vis);
    let glint=opening*diffuse*shadow*(.79-.52*fresh);
    let grain=.69+.46*surface.g+.31*clump.r;
    c=amb*vec3f(.83,1.,.96)*(.55+.29*vis)+hue*key*glint;
    c*=ao*grain*tuft*tip;
    let moss=smoothstep(.27,.64,clump.r*.7+broad.r*.3);
    let growth=vec3f(.061,.126,.013)*(.32+1.03*moss)*(fresh+.19);
    c+=growth*opening*(.32+.68*vis)*grain*min(.81,key.g);
    c+=vec3f(.017,.032,.002)*key.g*opening*fresh*surface.b;
    let far=smoothstep(21.,54.,length(p.xz));
    c=mix(c,c*(.33+.63*normal.y)+amb*(.46*clump.r+.83*facing),far);
    c+=key*opening*back*.032+vec3f(.066,.002,.031)*opening*U.effect.w*(1.-fresh);
  }else{
    let t=stone(p*1.28,normal);let s=stone(p*.32,normal);
    let vis=pcf(p+normal*.018+sun*.014);
    let patina=.46*s.r+.54*t.g;
    let grain=.44+.84*patina+.29*t.b;
    let rim=pow(1.-abs(dot(normal,v)),3.);
    if(id==7u){
      let seam=smoothstep(.0,.078,s.a);
      c=(amb*(.38+.59*max(0.,normal.y))+key*facing*vis*(.23+.28*opening))*grain*ao;
      c*=.63+.37*seam;
    }else if(id==15u||id==16u){
      let bevel=id==16u;
      let pit=smoothstep(.68,.91,t.b)*smoothstep(.37,.62,t.r);
      let rust=smoothstep(.55,.78,patina);
      let reflectY=reflect(-v,normal).y;
      let polish=select(.22,.68,bevel);
      let iron=mix(vec3f(.32,.39,.49),vec3f(.46,.207,.084),rust*.54);
      let mirror=mix(amb,U.skyHor.rgb,smoothstep(-.38,.52,reflectY));
      let gloss=pow(max(0.,dot(normal,normalize(sun+v))),58.+14.*patina);
      c=iron*(mirror*polish+amb*.27+key*vis*(facing*.46+gloss));
      c+=key*(.22+.78*vis)*(rim*.57+select(.0,.104+.19*facing,bevel));
      c*=grain*(1.-.72*pit);
    }else{
      let edge=id==9u;
      let leather=id==8u||id==11u;
      let rough=smoothstep(.31,.73,patina);
      let tint=select(U.steel.rgb,vec3f(.96,.61,.23),id==10u);
      let sky=clamp(.44+.58*reflect(-v,normal).y,0.,1.);
      let sheen=pow(max(0.,dot(normal,normalize(sun+v))),mix(98.,24.,rough));
      let light=vis*(.14+opening*.86);
      let fresnel=rim*(.56+.44*rough);
      c=tint*(amb*(.19+sky*.54+fresnel)+key*light*(facing*.48+sheen*.94));
      let horizon=smoothstep(.0,.49,dot(normal,sun)+.16);
      c+=key*(.21+.79*vis)*(.19+.27*opening)*select(fresnel+.081*horizon,.63,edge);
      c+=key*.16*pow(max(0.,normal.y),4.);
      c+=tint*amb*.39*smoothstep(.52,.77,patina)*select(1.,2.,id==10u);
      if(leather){c=(amb*.28+key*light*facing*.19)*vec3f(.97,.55,.44)*select(.71,1.35,id==11u);}
      c*=grain*ao*(.64+.32*t.g+.29*s.r+.13*t.b);
    }
    if(U.wx.z>.5){
      let cap=smoothstep(.025,.38,normal.y+.14*(s.g-.5));
      let steel=id==5u||id==9u||id==15u||id==16u;
      let frost=select(0.,smoothstep(.61,.79,patina+.04*t.b)*.46,steel);
      let ice=vec3f(.88,.94,.99)*(amb+key*(.14+.75*facing)*vis)*(.83+.26*t.r);
      c=mix(c,ice,max(cap,frost));
    }
  }
  let haze=1.-exp(-U.effect.z*max(0.,d-5.)*(.18+smoothstep(26.,81.,d)));
  let air=mix(U.fogCol.rgb,vec3f(.144,.241,.37),smoothstep(22.,56.,d)*U.effect.w*.8);
  return vec4f(mix(c,air,haze),1.);
}
`
const motes=common+/*wgsl*/`
struct Flake{@builtin(position) clip:vec4f,@location(0) uv:vec2f,@location(1) alpha:f32};
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) k:u32)->Flake{
 let j=f32(k);let t=U.cam.w;
 let r=fract(vec3f(.75487766,.56984029,.41937)*j);
 var wind=vec3f(.72*t+.47*sin(j+t),-.17*t+.35*sin(t+j),.19*t+.31*cos(j+t*.62));
 if(U.wx.z>.5){
   wind=vec3f(1.42*t+.46*sin(j+1.8*t)+.62*sin(.81*t),-(1.09+.78*r.x)*t+.11*sin(t+j),.32*t+.4*cos(j+t));
 }
 let q=fract(r+(wind-U.cam.xyz)/28.+.5)*28.-14.;
 let d=length(q);let z=dot(q,U.f.xyz);
 let a=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1))[id];
 var span=a*max(.006+r.y*.009,.00085*d);
 if(U.wx.z>.5){
   span=vec2f(a.x-.35*a.y,1.3*a.y)*max(.007+.016*r.z,.00093*d);
 }
 let xy=vec2f(dot(q,U.r.xyz),dot(q,U.u.xyz))+span;
 return Flake(vec4f(xy/vec2f(U.r.w,U.u.w),.1,z),a,(.39+.48*U.wx.z)*smoothstep(.42,2.,d)*(1.-smoothstep(7.,14.,d)));
}
@fragment fn fs(i:Flake)->@location(0) vec4f{
 return vec4f(mix(U.sunCol.rgb,U.ambCol.rgb*2.6+U.sunCol.rgb*.39,U.wx.z),i.alpha*max(0.,1.-dot(i.uv,i.uv)));
}`
const birds=common+/*wgsl*/`
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) k:u32)->@builtin(position) vec4f{
 let j=f32(k);let a=U.cam.w*.124+j*.58;
 let tip=id%3u==2u;
 let wing=select(-1.,1.,id>=3u);
 let p=vec3f(-6.+(29.+j)*sin(a),11.+j*.72+sin(a*2.),-44.+12.*cos(a))+
 vec3f(select(0.,wing*.37,tip),select(0.,.18*sin(U.cam.w*6.+j),tip),select(-.21,.14,id%3u==1u));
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
  let step=min(79.,z*l)/STEPS;let dir=v/l;let dv=step*dir;
  var p=U.cam.xyz+dv*ign(i.p.xy);
  var tr=1.;var beam=0.;
  for(var k=0;k<NSTEPS;k++){
    let vis=shade(p);
    let a=textureSampleLevel(tex,samp,p*.021-vec3f(.004*U.cam.w,0.,0.),0.);
    let rho=U.effect.z*smoothstep(17.,52.,length(p.xz))*smoothstep(-5.,5.,2.+(a.r-.5)*9.-p.y);
    tr*=exp(-rho*step*3.);
    beam+=tr*vis*exp(-f32(k)*step*.028)*(.45+a.r);
    p+=dv;
  }
  let mu=max(0.,dot(dir,U.sun.xyz));
  let phase=.28/pow(1.32-1.17*mu,1.5);
  return vec4f(0.,1.-tr,beam*step*.00023*phase,z);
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
  c=mix(c,b/6.,U.effect.x)+b*U.effect.x*.034;
  if(U.wx.x>.5){c=mix(c,b/6.,.89);}
  c=mix(c,mix(U.fogCol.rgb,vec3f(.144,.241,.37),U.effect.w*.72),fog.y*.59)+U.sunCol.rgb*U.effect.y*fog.z;
 let v=i.uv-.5;c*=(.92-.44*dot(v,v))*U.res.w;
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),vec3f(0.),vec3f(1.));
 c=mix(c,c*c*(3.-2.*c),.095);
 let y=dot(c,vec3f(.2126,.7152,.0722));
 c=clamp(mix(vec3f(y),c,.97),vec3f(0.),vec3f(1.));
 c=mix(c,vec3f(y),.14*smoothstep(.76,1.,y));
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
