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
@group(0) @binding(1) var<storage,read> lips:array<vec4f>;
fn box(p:vec3f,r:vec3f)->f32{let q=abs(p)-r;return min(0.,max(q.x,max(q.y,q.z)))+length(max(q,vec3f(0.)));}
fn smin(a:f32,b:f32,k:f32)->f32{let h=max(k-abs(a-b),0.);return min(a,b)-h*h*.25/k;}
@compute @workgroup_size(4,4,4) fn cs(@builtin(global_invocation_id) i:vec3u){
 let p=(vec3f(i)-vec3f(112,4,200))*1.5;
 let a=abs(p.x);let y=p.y;let z=p.z;
 let w=n(p*.021);let q=p+vec3f(14.*w,7.*w,9.*w);
 let f=n(q*vec3f(.053,.019,.041));
 let ridge=1.-abs(2.*n(q*.092)-1.);
 let r=n(q*.29);let rock=4.5*(r-.5)+4.*(ridge-.5)+.54*sin(y*.86+z*.23+f*7.+3.*ridge)+2.8*(n(q*vec3f(.21,.042,.16))-.5);
 let trough=43.+.34*y+14.*(1.-exp(-max(0.,y)*.095))+16.*sin(z*.034+1.2*sign(p.x))+25.*(f-.5)+26.*(w-.5);
 let rockline=1.-abs(2.*n(p*vec3f(.028,.004,.023))-1.);
 let height=13.+.8*(a-48.)+83.*(n(q*.017)-.43)+19.*f+21.*rockline;
 let fractures=abs(n(q*vec3f(.065,.009,.048))-.47);
 let slab=abs(fract((z+.16*y+.21*a+f*3.)*.062)-.5)*7.4;
 let cut=min(3.6,abs(fract((y+.27*a+.11*z+w*5.)*.079)-.5)*11.);
 var d=max(trough-a+(fractures-.17)*18.+slab*.74-1.5,y-height)+rock*.69+cut*.8-1.94;
 d=smin(d,max(y-8.-w*29.-15.*abs(sin(p.x*.06+z*.017)),min(z+243.,135.-z)+f*25.+rock),9.);
 d=max(d,min(-z-185.,min(62.-a,y-28.-23.*f)));
 let dz=abs(z-select(-54.,-107.,p.x>0.));
 var fall=200.;
 for(var k=0;k<3;k++){let l=lips[k];fall=min(fall,max(l.x-a,y-l.y));}
 fall=max(fall,dz-11.-9.*f-3.*ridge);
 let channel=max(89.-a,dz-11.);
 d=mix(d,max(d,channel),1.-smoothstep(9.,22.,dz));
 let buttress=max(max(78.-a,y-85.-7.*f),max(4.8-dz,dz-14.));
 d=smin(d,min(fall,buttress)+rock*(.24+.65*smoothstep(6.,13.,dz)),3.);
 let bank=z-select(-54.,-107.,p.x>0.);
 let shift=select(-1.,1.,p.x>0.);
 let sill1=box(vec3f(a-54.8,y-18.8,bank+3.7*shift),vec3f(10.0,4.0,2.2));
 let sill2=box(vec3f(a-64.8,y-43.0,bank-3.3*shift),vec3f(8.2,4.0,2.6));
 let sillTop=box(vec3f(a-74.0,y-76.8,bank-1.5*shift),vec3f(2.8,2.6,1.8));
 let notchTop=box(vec3f(a-74.8,y-75.8,bank+3.1*shift),vec3f(2.2,3.0,1.2));
 let notchMid=box(vec3f(a-64.5,y-45.0,bank+1.2*shift),vec3f(1.6,2.1,1.3));
 d=smin(d,min(min(sill1,sill2),min(min(sillTop,notchTop),notchMid))+rock*.46,2.2);
 d=max(d,min(24.-dz,y-85.-8.*w-.24*abs(a-82.)));
 let pad=box(vec3f(a-64.,y+4.,z),vec3f(23.,20.58,6.+1.9*sin(a*.68)));
 d=-smin(-d,-min(63.-a,8.6-abs(z)+rock*.72+4.*f),4.);
 d=smin(d,pad+rock*smoothstep(2.,6.,abs(z))*.7,2.);
 d=smin(d,max(43.-a+abs(z)*.6,y-13.+abs(z)*.67)+rock,5.);
 field[i.x+224u*(i.y+112u*i.z)]=d;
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
 sunCol:vec4f,skyZen:vec4f,skyHor:vec4f,fogCol:vec4f,ambCol:vec4f,wx:vec4f,grade:vec4f,menu:vec4f,boatPos:vec4f,boatDir:vec4f,waterStyle:vec4f,artTune:vec4f };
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
fn cloud(p:vec2f)->f32{return map(p).r*.58+map(p*3.72).r*.27+map(p*9.9).r*.15;}
fn sky(v:vec3f)->vec3f{
 let l=U.sun.xyz;
 let mu=max(0.,dot(v,l));
 let h=max(v.y,.0001);
 let lowSun=U.grade.y;
 let overcast=U.grade.x;
 let zenMix=pow(h,mix(.44,.62,overcast));
 var skyCol=mix(U.skyHor.rgb,U.skyZen.rgb,zenMix);
 let horizBand=exp(-h*mix(7.5,3.4,lowSun));
 let sunGlow=pow(max(mu,.0001),mix(4.,2.0,lowSun))*horizBand*(1.-overcast*.78);
 skyCol+=U.sunCol.rgb*sunGlow*mix(.14,.46,lowSun);
 let g=.80;
 let hg=(1.-g*g)/pow(max(.001,1.+g*g-2.*mu*g),1.5);
 let mieCol=mix(vec3f(1.,.86,.68),U.sunCol.rgb*.78,.72);
 let sunVis=1.-overcast*.92;
 let windOff=U.cam.w*(.00055+.00075*U.wx.z);
 let uv=v.xz/(h+.072)*.092+vec2f(windOff,.51+windOff*.28);
 let c1=cloud(uv);
 let c2=cloud(uv*1.85+vec2f(-windOff*.4,.23));
 let c=c1*.68+c2*.32;
 let cover=U.skyZen.w;
 let puff=U.artTune.x;
 let cLo=mix(.64,.16,cover);
 let cHi=mix(mix(.84,.58,cover),cLo+mix(.09,.22,overcast),puff*.72);
 let cloudA=smoothstep(cLo,cHi,c)*smoothstep(.0,.12,h+.04);
 let sunStep=l.xz/(max(l.y,.25)+.4)*.018;
 let cTowardSun=cloud(uv+sunStep);
 let thickness=clamp((cTowardSun-c)*mix(2.8,3.6,puff)+.5,0.,1.);
 let beer=exp(-thickness*mix(1.1,2.4,overcast));
 let beerStyled=mix(beer,smoothstep(.16,.74,beer),puff*.65);
 let cloudDark=mix(mix(U.skyHor.rgb*.48,vec3f(.34,.45,.62)*max(.65,U.skyHor.b),puff*.55),U.fogCol.rgb*.62,overcast);
 let cloudLit=mix(mix(vec3f(1.06,1.06,1.05),vec3f(1.16,1.13,1.05),puff*.65),U.sunCol.rgb*.82+vec3f(.24,.18,.16),lowSun*.84)*(1.-overcast*.46);
 let silver=pow(max(mu,.0001),5.5)*(1.-thickness*.7)*U.grade.w*(1.-overcast*.7);
 let cloudCol=mix(cloudDark,cloudLit,beerStyled)+U.sunCol.rgb*silver*(.38+.26*puff);
 var col=mix(skyCol,cloudCol,cloudA);
 let discMask=(1.-cloudA*.86)*sunVis;
 col+=mieCol*(.016*hg*sunVis*(1.-cloudA*.55)+2.8*smoothstep(.99985,.99998,mu)*discMask);
 col=mix(col,U.fogCol.rgb,exp(-h*mix(18.,7.,clamp(U.skyHor.w*.45,0.,1.)))*mix(.30,.85,overcast));
 return col;
}
fn fog(col:vec3f,p:vec3f,v:vec3f,d:f32)->vec3f{
 let r=vec3f(.0052,.0128,.0315);
 let m=vec3f(.020)*U.skyHor.w*U.artTune.z;
 let h=max(0.,min(p.y,abs(U.cam.y)));
 let dy=max(.01,abs(p.y-abs(U.cam.y)));
 let low=exp(-.082*h)*(1.-exp(-.082*dy))/(dy*.082);
 let t=exp(-(m+r*.30)*(.020+low*.078*U.fogCol.w)*d);
 let s=pow(max(.0001,dot(U.sun.xyz,v)),mix(6.,3.6,U.grade.y))*(1.-U.grade.x*.82);
 let nearFog=mix(U.fogCol.rgb*.56,U.fogCol.rgb,smoothstep(45.,520.,d));
 let inscatter=nearFog+U.sunCol.rgb*.28*s;
 return col*t+(1.-t)*inscatter;
}
fn pbrLight(albedo:vec3f,n:vec3f,v:vec3f,l:vec3f,roughIn:f32,metal:f32,occ:f32,sunShad:f32)->vec3f{
 let r=clamp(roughIn,.06,1.);
 let a=r*r;let a2=a*a;
 let viewDir=-v;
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
 let cel=U.waterStyle.w;
 let celBand=smoothstep(.08,.36,ndl*sunShad)*.68+smoothstep(.52,.78,ndl*sunShad)*.32;
 let effLit=mix(ndl*sunShad,celBand,cel);
 let direct=(kD*albedo/3.1415926+spec*(1.-cel*.65))*U.sunCol.rgb*effLit;
 let skyUp=clamp(.5+.5*n.y,0.,1.);
 let hemi=mix(U.ambCol.rgb,mix(U.skyHor.rgb*.62,U.skyZen.rgb*.78,skyUp),skyUp);
 let bounceDir=normalize(vec3f(-l.x,.26,-l.z));
 let bounce=max(0.,dot(n,bounceDir))*U.sunCol.rgb*mix(.065,.025,U.grade.x);
 let envF=f0+(max(vec3f(1.-r),f0)-f0)*pow(clamp(1.-ndv,0.,1.),5.);
 let refDir=reflect(v,n);
 let envCol=mix(U.ambCol.rgb*.8,mix(U.skyHor.rgb,U.skyZen.rgb,clamp(refDir.y*.8+.2,0.,1.)),smoothstep(-.15,.55,refDir.y));
 let specIBL=envCol*envF*mix(.52,.10,r)*(1.-U.grade.x*.25);
 let aoVis=occ*mix(.55,1.,occ);
 let aoCol=vec3f(aoVis)+albedo*(1.-aoVis)*aoVis*.75;
 let coolFill=mix(vec3f(1.),vec3f(.86,.95,1.16),cel*(1.-celBand));
 let indirect=albedo*(1.-metal)*(hemi*coolFill+bounce)*aoCol*(1.+cel*.22)+specIBL*occ*(1.-cel*.55);
 return direct+indirect;
}
`
const scene=common+light+groundsLib+/*wgsl*/`
@group(0) @binding(5) var ao:texture_3d<f32>;
@group(0) @binding(6) var pine:texture_2d<f32>;
struct VIn{@location(0) p:vec3f,@location(1) n:vec4f,@location(2) obj:vec4f};
struct Out{@builtin(position) clip:vec4f,@location(0) p:vec3f,@location(1) n:vec3f,@location(2) aux:vec4f,@location(3) inst:vec4f};
fn h2(p:vec2f)->f32{return fract(sin(dot(p,vec2f(127.1,311.7)))*43758.5453123);}
fn world(i:VIn)->Out{
 var p=i.p*i.obj.w+i.obj.xyz;let m=round(i.n.w*127.);
 var a=vec4f(m,i.p.xy,i.obj.w);
 var nrm=i.n.xyz;
 var inst=vec4f(0.,0.,1.,i.p.y);
 if(m==6.||m==11.){
  let s1=h2(i.obj.xz+vec2f(1.3,7.1));
  let s2=h2(i.obj.xz*1.73+vec2f(19.4,3.7));
  let s3=h2(i.obj.zx*.91+vec2f(5.2,29.8));
  let s4=h2(vec2f(i.obj.x+i.obj.z,i.obj.w*7.3));
  let yaw=s2*6.283185;
  let ca=cos(yaw);let sa=sin(yaw);
  let width=.72+.58*s3;
  let lean=(s4-.5)*.085*i.p.y;
  let rot=mat2x2f(ca,sa,-sa,ca)*(i.p.xz*width);
  let windAmt=U.wx.z;
  let gust=sin(U.cam.w*(1.05+windAmt*.65)+i.obj.x*.37+i.obj.z*.29)+.35*sin(U.cam.w*(2.3+windAmt)+i.obj.x*.19);
  let sway=gust*.055*windAmt*i.p.y*i.p.y;
  p=i.obj.xyz+i.obj.w*vec3f(rot.x+lean+sway,i.p.y,rot.y+lean*.6+sway*.42);
  inst=vec4f(floor(s1*8.),s4,.72+.56*s3,i.p.y);
  if(m==6.){
   let flip=select(-1.,1.,s2>.5);
   a.y=.5+flip*i.n.x*.49;
   a.z=.992-.99*i.p.y;
   nrm=normalize(vec3f(rot.x,.30+.45*i.p.y,rot.y)+vec3f(0.,.001,0.));
  }else{
   let rN=mat2x2f(ca,sa,-sa,ca)*i.n.xz;
   nrm=normalize(vec3f(rN.x,i.n.y,rN.y));
  }
 }
 if(m==5.){p.z+=.115*sin(p.y*1.38+p.z*2.1+U.cam.w*7.5);p.x+=.078*sin(p.y*1.7+U.cam.w*6.+p.z);}
 if(m==12.){p.z+=.05*sin(p.y*1.9+U.cam.w*8.5);p.x+=.04*cos(p.y*1.6+U.cam.w*7.2);inst.w=i.n.y;}
 if(m==13.||m==14.||m==15.){
  var lp=i.p;
  if(m==14.){
   let pin=clamp((4.52-lp.y)/3.34,0.,1.);
   let flut=sin(lp.y*2.4-U.cam.w*(3.2+U.wx.z*1.8)+lp.x*1.5)*.09*pin*(.6+.5*U.wx.z);
   lp.z+=flut;
  }
  let rB=.045*sin(U.cam.w*1.75)+.022*cos(U.cam.w*1.12);
  let pB=.026*cos(U.cam.w*1.42);
  let crB=cos(rB);let srB=sin(rB);let cpB=cos(pB);let spB=sin(pB);
  let x1=lp.x*crB-lp.y*srB;let y1=lp.x*srB+lp.y*crB;
  let y2=y1*cpB-lp.z*spB;let z2=y1*spB+lp.z*cpB;
  lp=vec3f(x1,y2,z2);
  let nx1=nrm.x*crB-nrm.y*srB;let ny1=nrm.x*srB+nrm.y*crB;
  let ny2=ny1*cpB-nrm.z*spB;let nz2=ny1*spB+nrm.z*cpB;
  let fx=U.boatDir.x;let fz=U.boatDir.y;let rx=-fz;let rz=fx;
  p=U.boatPos.xyz+vec3f(lp.x*rx+lp.z*fx,lp.y,lp.x*rz+lp.z*fz);
  nrm=normalize(vec3f(nx1*rx+nz2*fx,ny2,nx1*rz+nz2*fz));
 }
 if(m==9.){
  let seed=h2(i.obj.xz*.73+vec2f(3.1,7.7));
  let dirS=select(-1.,1.,seed>.5);
  let radX=14.+16.*fract(seed*5.3);
  let radZ=18.+22.*fract(seed*9.7);
  let spd=(.13+.09*fract(seed*3.7))*dirS;
  let ang=U.cam.w*spd+seed*6.283185;
  let ox=sin(ang)*radX+cos(ang*2.)*3.5;
  let oz=cos(ang)*radZ;
  let oy=sin(ang*2.+seed*6.28)*2.6;
  let vx=(cos(ang)*radX-sin(ang*2.)*7.)*spd;
  let vz=(-sin(ang)*radZ)*spd;
  let vy=(cos(ang*2.+seed*6.28)*5.2)*spd;
  let fwd=normalize(vec3f(vx,vy*.35,vz));
  let right0=normalize(cross(vec3f(0.,1.,0.),fwd));
  let up0=cross(fwd,right0);
  let bank=clamp(-dirS*.34-.14*sin(ang*2.),-.52,.52);
  let cb=cos(bank);let sb=sin(bank);
  let bR=right0*cb+up0*sb;let bU=up0*cb-right0*sb;
  let glide=smoothstep(.35,.78,sin(U.cam.w*.45+seed*19.));
  let beat=sin(U.cam.w*(5.2+fract(seed*7.1)*1.8)+seed*12.56);
  let sp=abs(i.p.x);
  let flap=mix(beat*(.40*sp+.26*sp*sp),-.08*sp*sp,glide);
  let lp=vec3f(i.p.x,i.p.y+flap,i.p.z)*i.obj.w;
  p=i.obj.xyz+vec3f(ox,oy,oz)+bR*lp.x+bU*lp.y+fwd*lp.z;
  nrm=normalize(bR*i.n.x+bU*i.n.y+fwd*i.n.z);
 }
 let q=p-U.cam.xyz;
 return Out(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p,nrm,a,inst);
}
@vertex fn vs(i:VIn)->Out{return world(i);}
@vertex fn shadowVS(i:VIn)->Out{var o=world(i);let a=lightuv(o.p);o.clip=vec4f(a.x*2.-1.,1.-a.y*2.,a.z,1.);return o;}
@fragment fn shadowFS(i:Out){
 if(round(i.aux.x)==6.){
  let v=round(i.inst.x);let col=v-4.*floor(v*.25);let row=floor(v*.25);
  let uv=vec2f((col+clamp(i.aux.y,.02,.98))*.25,(row+clamp(i.aux.z,.02,.98))*.5);
  if(textureSampleLevel(pine,samp,uv,1.).a<.38){discard;}
 }
}
@fragment fn back(i:Screen)->@location(0) vec4f{return vec4f(sky(normalize(ray(i.uv))),1.);}
fn rocktex(p:vec3f,n:vec3f)->vec4f{
 let w=n*n;let basis=mat2x2f(.869,-.494,.494,.869);return map(basis*p.zy)*w.x+map(basis*p.xz+.36)*w.y+map(basis*p.xy+.61)*w.z;
}
@fragment fn fs(i:Out)->@location(0) vec4f{
 let m=round(i.aux.x);let p=i.p;
 if(U.f.w<0.&&p.y<0.){discard;}
 let v=normalize(p-U.cam.xyz);let d=distance(p,U.cam.xyz);
 var n=normalize(i.n);let l=U.sun.xyz;
 var diffuse=vec3f(.15,.15,.14);var occ=1.;var alpha=1.;
 var roughMat=.78;var metalMat=0.;
 let wetness=U.sunCol.w;
 let freshSnow=U.ambCol.w;
 var sun=1.;
 if(m!=8.){
  let ndlBase=max(0.,dot(n,l));
  let bias=select(.16,.36,m==1.||m==7.)*(1.+.75*(1.-ndlBase));
  sun=shade(p+n*bias);
  if(PCF&&m!=6.){
   let t=mix(1.1,2.2,U.grade.x)/f32(textureDimensions(shadow).x);
   let uv=lightuv(p+n*bias);
   let ang=ign(i.clip.xy)*6.283185;
   let cs=cos(ang);let sn=sin(ang);
   let rot=mat2x2f(cs,-sn,sn,cs);
   var off=array<vec2f,9>(
    vec2f(0.,0.),vec2f(.85,.15),vec2f(-.82,-.22),vec2f(.22,.88),vec2f(-.26,-.85),
    vec2f(.62,-.64),vec2f(-.66,.60),vec2f(.45,.42),vec2f(-.42,-.46)
   );
   sun=0.;
   for(var k=0;k<9;k++){
    sun+=textureSampleCompareLevel(shadow,comp,uv.xy+(rot*off[k])*t,uv.z-.00055)/9.;
   }
  }
  sun=mix(sun,.42+.58*sun,U.grade.x*.55);
 }
 if(m==1.||m==7.||m==8.){
 let g=normalize(cross(dpdy(p),dpdx(p)));
 n=normalize(mix(n,g*sign(dot(g,n)),.02));
 let nBase=n;
 let warp=map((p.xz+.54*p.y)*.0081).rgb;
 let a=rocktex(p*vec3f(.023,.017,.026)+warp*.22,nBase);
 let b=rocktex(p*vec3f(.098,.185,.125)+a.r*.089+warp*.21,nBase);
 let h=rocktex(p*.24+a.rgb*.18,nBase);
 let micro=rocktex(p*.42+b.rgb*.14,nBase);
 let bed=p.y*.52+(p.x*.065-p.z*.048)+warp.r*6.2+a.r*3.7+b.r*.48;
 let bf=fract(bed);
 let strata=smoothstep(.0,.22,bf)-smoothstep(.68,.92,bf)*.52;
 let strataLip=1.-smoothstep(.0,.14,bf);
 let bed2=p.y*1.48+(p.x*.12-p.z*.085)+a.r*3.2+b.r*1.1;
 let bf2=fract(bed2);
 let strata2=smoothstep(.05,.28,bf2)-smoothstep(.72,.94,bf2)*.48;
 let nearDetail=1.-smoothstep(28.,135.,d);
 let jointUV=vec2f(.38*(p.x+p.z)+p.y*.116,p.y*.034)+.061*a.r+.041*b.g;
 let score=map(jointUV);
 let joints=map(vec2f((p.x+p.z)*.009+p.y*.006,p.y*.018)+.035*b.r+.014*h.r+.04*warp.r);
 let fracture=smoothstep(.47,.68,.64*warp.r+.36*a.r);
 let crackMacro=mix(1.,smoothstep(.02,.12,joints.a+.024*(b.r-.5)),fracture);
 let crackMid=mix(1.,smoothstep(.025,.14,b.a+.02*(h.r-.5)),.68*fracture*nearDetail);
 let crackFine=mix(1.,smoothstep(.03,.16,h.a),fracture*nearDetail);
 let crackMicro=smoothstep(.03,.18,micro.a);
 let seam=smoothstep(.10,.42,score.r+.08*h.g);
 let stria=sin(p.y*2.0+p.x*.82+p.z*.26+7.5*b.r+2.0*h.r);
 let hMacro=strata*.44+strata2*.26*nearDetail+a.r*.20+b.g*.28+crackMacro*.44+crackMid*.30+crackFine*.22*nearDetail+h.g*.16+micro.g*.12*nearDetail;
 let dPdx=dpdx(p);let dPdy=dpdy(p);
 let r1=cross(dPdy,nBase);let r2=cross(nBase,dPdx);
 let detN=dot(dPdx,r1);
 let slope=dpdxFine(hMacro)*r1+dpdyFine(hMacro)*r2;
 let bumpStr=mix(.078,.020,smoothstep(32.,220.,d));
 if(abs(detN)>1e-5){
  let sGrad=slope*sign(detN)*inverseSqrt(detN*detN+.18*dot(slope,slope));
  n=normalize(nBase-sGrad*bumpStr+.20*(b.rgb-.5)+.10*(h.rgb-.5)+.06*(micro.rgb-.5)*nearDetail);
 }
 let veins=smoothstep(.28,.62,b.g+.095*stria);
 let rough=clamp((.24+.52*crackMid+.28*veins)*(.32+.88*b.r+.28*h.r+.16*micro.g+.04*stria),.18,1.52);
 let toneA=vec3f(.046,.054,.062);
 let toneB=vec3f(.230,.218,.200);
 let toneWarm=vec3f(.255,.228,.194);
 diffuse=mix(toneA,mix(toneB,toneWarm,strata*.40+strata2*.24*nearDetail),smoothstep(.20,.78,a.r*.56+b.r*.28+micro.r*.16));
 diffuse*=rough*(.46+.54*seam)*(.68+.58*score.g)*(.82+.14*strataLip+.20*strata)*(.88+.22*micro.b);
 diffuse*=mix(.61,1.,crackMacro)*mix(.76,1.,crackMid)*mix(.91,1.,crackFine)*mix(1.,mix(.94,1.,crackMicro),fracture*nearDetail);
 let mNoise=a.g*.40+b.r*.28+h.g*.22+score.r*.10;
 let mossEdge=nBase.y+(mNoise-.54)*.98-(1.-crackMid)*.12;
 let moss=smoothstep(.52,.74,mossEdge)*smoothstep(.36,.56,nBase.y)*(1.-smoothstep(42.,84.,p.y))*smoothstep(.4,3.2,p.y);
 let mossAmt=moss*select(.88,.34,m==7.)*smoothstep(.50,.74,mNoise+.74*(a.r-.5)+.54*(micro.r-.5)+.18*(micro.b-.5));
 let mossRimAO=1.-smoothstep(.40,.54,mossEdge)*(1.-moss)*smoothstep(.34,.52,nBase.y)*.28;
 let mDeep=vec3f(.024,.048,.017);let mMid=vec3f(.056,.090,.027);let mTip=vec3f(.138,.124,.044);
 let mBlend=clamp(h.r*.52+b.r*.30+micro.g*.18,0.,1.);
 let mossCol=mix(mix(mDeep,mMid,smoothstep(.15,.55,mBlend)),mTip,smoothstep(.52,.92,mBlend))*(.72+.52*micro.r);
 let gUV=mix(vec2f(p.x+p.z,p.y),p.xz,smoothstep(.35,.75,abs(nBase.y)));
 let g3=groundGrain3(gUV,d);
 let fissure=smoothstep(.16,.50,joints.g+.10*h.g);
 let nearFall=abs(p.z-select(-54.,-107.,p.x>0.));
 let inFall=smoothstep(22.,30.,abs(p.x))*(1.-smoothstep(78.,90.,abs(p.x)))*(1.-smoothstep(77.,86.,p.y));
 let wetCore=(1.-smoothstep(3.5,9.5,nearFall+2.*b.r))*inFall;
 let wetFlank=(1.-smoothstep(7.,16.5,nearFall+2.5*b.r))*inFall;
 let wet=max(max(wetCore,wetFlank*.55),wetness*smoothstep(.08,.65,nBase.y+.35));
 let splash=1.-smoothstep(.4,4.2,p.y+1.1*(h.r-.5));
 diffuse*=mossRimAO*mix(.48,1.,fissure)*(.80+.34*score.r)*mix(1.,.32,wetCore)*mix(1.,.68,wetFlank*(1.-wetCore));
 let rockDepth=-(1.-crackMacro)*.032-(1.-crackMid)*.020-(1.-fissure)*.018+(g3.r-.5)*.014;
 let rockSurf=GroundSurface(diffuse*(.86+.28*g3.r),(g3.gb-.5)*.30,.84,0.,1.,1.,rockDepth,.58);
 let mossSurf=GroundSurface(mossCol*(.88+.24*g3.r),(g3.gb-.5)*.22,.94,0.,1.,1.,.012+(h.r-.5)*.016,.84);
 var gs=groundReveal(rockSurf,mossSurf,mossAmt,.30);
 let mossN=normalize(nBase+vec3f((h.r-.5)*.58+(micro.r-.5)*.34,.18,(h.g-.5)*.58+(micro.g-.5)*.34));
 n=normalize(mix(n,mossN,mossAmt*.82));
 let snowLine=mix(89.,3.,freshSnow);
 let snowHi=mix(157.,22.,freshSnow);
 let snowSlope=smoothstep(mix(.34,.18,freshSnow),mix(.84,.58,freshSnow),nBase.y+.88*(b.r-.5)+.36*(.5-score.r)+.68*(.29-joints.a)+freshSnow*.28);
 let snow=smoothstep(snowLine,snowHi,p.y+88.*(a.r-.5)+50.*(warp.g-.58))*snowSlope;
 let snowCol=vec3f(.88,.94,1.)*(.78+.32*b.r)*(.90+.20*g3.r);
 let snowSurf=GroundSurface(snowCol,(g3.gb-.5)*.16,.46,0.,1.,1.,.018+(g3.r-.5)*.014,.32);
 gs=groundReveal(gs,snowSurf,snow,.28);
 var tr=vec4f(0.);
 if(d<26.&&nBase.y>.42){
  tr=groundTrackAt(p.xz);
  groundTrackApply(&gs,tr,groundTrackSlope(p.xz,d),snow);
 }
 gs.colour*=.38+.62*smoothstep(.4,2.8,p.y+1.4*(h.r-.5));
 let gSlopeStr=mix(.30,.06,smoothstep(24.,120.,d));
 n=normalize(n+vec3f(gs.slope.x,0.,gs.slope.y)*gSlopeStr);
 groundCavities(&gs,l,n);
 let localWet=clamp(max(wet,splash*.65)+tr.a*.45,0.,1.)*(1.-snow*.78);
 groundWetness(&gs,localWet);
 if(m!=8.){occ=textureSampleLevel(ao,samp,clamp((p+nBase*2.+vec3f(168,6,300))/vec3f(336,168,480),vec3f(.01),vec3f(.99)),0.).r;}
 var radiance=pbrLight(gs.colour,n,v,l,gs.rough,0.,occ*gs.ao,sun*gs.lit);
 let glint=smoothstep(.68,.92,micro.b*.7+g3.r*.3)*(1.-mossAmt)*(1.-tr.r*.45)*pow(max(.0001,dot(reflect(v,n),l)),mix(28.,64.,snow))*mix(.12,.45,snow)*sun*gs.lit;
 radiance+=U.sunCol.rgb*glint*.45;
 if(snow>.02){
  let sss=pow(max(.0001,dot(v,l)),3.)*.22*sun+(.12*(1.-sun))*U.skyZen.rgb;
  radiance+=vec3f(.12,.22,.34)*snow*(1.-sun)*.14*occ+U.sunCol.rgb*sss*snow*.25;
 }
 return vec4f(fog(radiance,p,v,d),alpha);
 }else if(m==6.){
  let vi=round(i.inst.x);let col=vi-4.*floor(vi*.25);let row=floor(vi*.25);
  let u=clamp(i.aux.y,.02,.98);let tv=clamp(i.aux.z,.016,.98);
  let lod=clamp(log2(1024.*d*U.u.w/(U.res.y*i.aux.w)),0.,4.);
  let a=textureSampleLevel(pine,samp,vec2f((col+u)*.25,(row+tv)*.5),lod);
  if(A2C&&U.f.w>0.){if(a.a<.17){discard;}alpha=smoothstep(.14,.46,a.a);}
  else{if(a.a<.30){discard;}alpha=1.;}
  let hGrad=smoothstep(0.,1.,1.-tv);
  let tint=i.inst.y;let br=i.inst.z;
  let cCool=vec3f(.018,.052,.044);let cMid=vec3f(.029,.068,.035);
  let cWarm=vec3f(.050,.082,.030);let cTip=vec3f(.062,.112,.040);
  let spCol=mix(mix(cCool,cMid,smoothstep(0.,.45,tint)),mix(cWarm,cTip,smoothstep(.45,1.,tint)),smoothstep(.25,.85,a.b));
  let coreShade=mix(.30,1.10,a.r);
  let boughShade=mix(.50,1.18,a.g);
  diffuse=spCol*coreShade*boughShade*mix(.52,1.16,hGrad)*br;
  let pineSnow=freshSnow*smoothstep(.35,.85,a.g)*smoothstep(.15,.75,hGrad)*.72;
  diffuse=mix(diffuse,vec3f(.78,.86,.94),pineSnow);
  diffuse*=mix(1.,.74,wetness*(1.-pineSnow));
  n=normalize(n+.48*(map(p.xy*.19+p.z*.12).rgb-.5));
  let wrap=clamp((dot(n,l)+.55)/1.55,0.,1.);
  let backLit=pow(max(.0001,dot(v,l)),3.5)*a.r*(.35+.65*hGrad)*sun*(1.-U.grade.x*.75);
  occ=mix(.32,1.,hGrad)*mix(.45,1.,a.r);
  let distSoft=smoothstep(55.,190.,d);
  let ambF=mix(U.ambCol.rgb*.85,mix(U.skyHor.rgb*.55,U.skyZen.rgb*.75,.5),clamp(.45+.55*n.y,0.,1.));
  var colF=diffuse*(ambF*occ+U.sunCol.rgb*wrap*sun*(.55+.45*a.r)+U.sunCol.rgb*vec3f(.22,.34,.12)*backLit);
  colF=mix(colF,U.fogCol.rgb*.62,distSoft*.11);
  return vec4f(fog(colF,p,v,d),alpha);
 }else if(m==11.){
  let hGrad=clamp(i.inst.w,0.,1.);
  let tint=i.inst.y;let br=i.inst.z;
  let cBase=mix(vec3f(.015,.042,.034),vec3f(.055,.088,.032),tint);
  let tex=map(p.xz*.23+p.y*.29).g;
  diffuse=mix(cBase*.55,cBase*1.45,tex)*mix(.42,1.12,hGrad)*br;
  diffuse=mix(diffuse,vec3f(.75,.84,.92),freshSnow*hGrad*.65);
  occ=.36+.56*hGrad;
  roughMat=.86;
 }else if(m==12.){
  let t=U.cam.w;
  let drop=min(abs(p.y-46.),min(abs(p.y-22.),abs(p.y)));
  let boil=exp(-drop*.34);
  let ledgeBreak=max(smoothstep(0.,1.,(1.-smoothstep(0.,12.,abs(p.y-42.)))),smoothstep(0.,1.,(1.-smoothstep(0.,11.,abs(p.y-18.)))));
  let q=vec2f(p.z*.62+i.n.z*.55,p.y*.016+t*1.05);
  let f1=map(q*vec2f(1.4,1.0));
  let f2=map(q*vec2f(3.6,1.25)+vec2f(f1.r*.38,t*.62));
  let f3=map(vec2f(p.z*1.15,p.y*.045+t*1.48));
  let chuteEdge=1.-smoothstep(.30,.98,abs(i.n.z));
  let rib=sin(p.z*3.6+f1.r*6.0+ledgeBreak*2.8*f2.g)*.5+.5;
  let streak=clamp((.34*f1.g+.30*f2.r+.28*f3.g+.20*rib-.18)+.15*boil+.20*ledgeBreak*(f2.r-.3),0.,1.);
  let streakP=pow(max(streak,.0001),1.42);
  let ridgeN=normalize(n+vec3f(0.,(f2.r-.5)*.32,(f1.g-.5)*.72));
  let lamW=max(0.,dot(ridgeN,l));
  let deepC=vec3f(.08,.13,.15);let midC=vec3f(.28,.37,.41);let brightC=vec3f(.94,.98,1.02);
  let foamAmt=smoothstep(.18,.78,streakP)*(.48+.52*chuteEdge);
  let wCol=mix(mix(deepC,midC,smoothstep(.08,.44,foamAmt)),brightC,smoothstep(.32,.84,foamAmt));
  let lightW=U.skyHor.rgb*.48+U.sunCol.rgb*.28*(.35+.65*max(sun,lamW*.68));
  let base=wCol*lightW*(.82+.10*boil+.14*ledgeBreak*f3.g);
  let churn=(1.-smoothstep(.0,6.,p.y))*(.68+.95*(f2.g-.5)+.72*(f3.r-.5));
  let gaps=.84*smoothstep(.51,.80,f1.r*.52+f3.g*.48)+.24*(1.-streak);
  let coverage=1.-smoothstep(.50,.99,gaps+churn+abs(i.n.z)+.46*(f2.r-.5)+.38*(f3.g-.5)+.20*(.5-rib)+.18*smoothstep(.87,.98,i.inst.w));
  if(coverage<select(.48,.10,A2C&&U.f.w>0.)){discard;}
  return vec4f(fog(base,p,v,d),coverage);
 }else if(m==5.){
  let t=U.cam.w;
  let height=min(abs(p.y-46.),min(abs(p.y-22.),abs(p.y)));
  let impact=exp(-height*.34);
  let ledgeFan=max(1.-smoothstep(0.,13.,abs(p.y-41.)),1.-smoothstep(0.,11.,abs(p.y-17.)));
  let side=abs(i.n.z);let layer=i.n.y*12.;
  let wind=map(vec2f(p.z*.095+layer*.11,p.y*.014+t*.22));
  let q=vec2f(p.z+.65*(wind.r-.5)+.42*layer,p.y+t*10.4);
  let a=map(q*vec2f(.28,.014));
  let b=map(q*vec2f(1.12,.030)+vec2f(a.r*.30,t*.16));
  let h=map(q*vec2f(1.95,.14)+vec2f(.18*b.r,.88*t));
  let ridge=map(vec2f(p.z*.28,p.y*.009)).g;
  let topMask=1.-smoothstep(74.0+2.6*a.r+1.8*sin(p.z*.75),79.2,p.y);
  let foam=clamp(.38*b.g+.36*h.r+.26*a.g+.44*impact+.24*ledgeFan*h.r,0.,1.);
  let curtain=map(vec2f(p.z*.32+.11*wind.r,p.y*.009+layer*.09));
  let gap=smoothstep(.40,.74,.22*wind.r+.26*a.r+.18*b.g+.12*ridge+.22*curtain.r+.10*ledgeFan);
  let veil=1.-smoothstep(.44+ledgeFan*.14,.99,side+.62*(h.r-.5)+.38*(a.g-.5));
  let powder=smoothstep(.18,.76,foam);
  let fallLit=U.skyHor.rgb*.50+U.sunCol.rgb*.28*(.30+.70*sun);
  let base=mix(vec3f(.12,.20,.24),vec3f(.98,1.02,1.06),powder*powder)*fallLit;
  let spine=map(vec2f(p.z*.22+.18*wind.r,p.y*.012+.09*sin(p.z*.62))).r;
  let channels=smoothstep(.42,.74,spine+.32*(ridge-.5)+.14*ledgeFan*(b.r-.5));
  let alpha=veil*topMask*clamp((.05+.95*channels)*gap*(.26+.64*powder)+.31*impact*(.24+1.14*h.r),.01,.72)*smoothstep(-.9,3.6,p.y+4.*(h.r-.5));
  if(alpha<.02){discard;}
  return vec4f(fog(base,p,v,d),alpha);
 }else if(m==10.){
  diffuse=vec3f(.24,.21,.18)*(.48+.72*map(p.xy*1.9).g);
  roughMat=mix(.42,.20,wetness);
  metalMat=.82;
 }else if(m==4.){
  let strand=.77+.165*sin(6.*atan2(n.z,n.x)+p.y*83.)+.22*map(p.zy*1.4).r;
  diffuse=vec3f(.16,.15,.14)*strand;
  roughMat=mix(.38,.18,wetness);
  metalMat=.78;
 }else if(m==9.){
  let wingTip=smoothstep(.60,.88,abs(i.aux.y));
  let mantle=smoothstep(.15,.65,n.y)*smoothstep(.10,.45,abs(i.aux.y));
  diffuse=mix(vec3f(.88,.89,.86),vec3f(.44,.49,.54),mantle*.75);
  diffuse=mix(diffuse,vec3f(.09,.10,.12),wingTip);
  roughMat=.68;
 }else if(m==13.){
  let lap=abs(fract(i.aux.z*5.8)-.5);
  let seam=1.-.26*smoothstep(.42,.50,lap);
  let gr=map(vec2f(i.aux.y*1.2,i.aux.z*2.4)).r;
  let cedar=mix(vec3f(.14,.072,.038),vec3f(.34,.185,.095),.35+.65*gr)*seam;
  let wetLine=1.-smoothstep(.08,.48,p.y);
  diffuse=cedar*mix(1.,.48,max(wetLine,wetness*.55));
  roughMat=mix(.66,.20,max(wetLine,wetness*.6));
 }else if(m==14.){
  let weave=map(vec2f(i.aux.y*3.2,i.aux.z*3.2)).g;
  let seamS=1.-.10*smoothstep(.45,.50,abs(fract(i.aux.z*1.35)-.5));
  diffuse=vec3f(.88,.83,.72)*(.88+.18*weave)*seamS*mix(1.,.78,wetness*.5);
  roughMat=.88;
  let sss=pow(max(.0001,dot(v,l)),2.2)*(1.-U.grade.x*.75);
  let sailRad=pbrLight(diffuse,n,v,l,roughMat,0.,occ,sun)+diffuse*U.sunCol.rgb*(.24+.42*sss)*sun;
  return vec4f(fog(sailRad,p,v,d),alpha);
 }else if(m==15.){
  let glowL=vec3f(2.6,1.52,.52)*mix(1.,1.45,U.grade.y+U.grade.x*.4);
  return vec4f(fog(glowL,p,v,d),1.);
 }else{
  var q=p.xy;if(m==2.){q=vec2f(p.z,p.x+p.y);}else if(abs(n.y)<.5){q=vec2f(p.y,p.x+p.z);}
  let grain=map(q*vec2f(.18,1.41)+map(q*.39).r*.16+.38*floor(p.x/.34)*select(0.,1.,m==2.));
  let board=floor((p.x+.01)/.34);let plank=fract(board*.618);
  diffuse=mix(vec3f(.043,.025,.016),vec3f(.285,.173,.105),smoothstep(.19,.8,grain.r*.75+.19*grain.b+.185*plank));
  let patina=map(vec2f(q.x*.094,.171*board)+grain.g*.029);
  diffuse=mix(diffuse,vec3f(.159,.135,.107)*(.47+grain.g),.56*smoothstep(.27,.75,patina.r));
  if(m==2.){
   diffuse*=.78+.22*smoothstep(.002,.034,min(fract(p.x/.34),1.-fract(p.x/.34))*.34);
   diffuse*=.7+.37*patina.g;
   let joint=length(vec2f(p.x-2.*round(p.x*.5),abs(p.z)-1.42));
   diffuse*=.41+.59*smoothstep(.056,.35,joint);
   diffuse*=.59+.41*smoothstep(.04,.55,1.61-abs(p.z));
  }
  let puddle=smoothstep(.42,.74,patina.g)*wetness*smoothstep(.5,.9,n.y);
  let bridgeSnow=freshSnow*smoothstep(.45,.88,n.y)*smoothstep(.25,.72,patina.r+.35)*.82;
  if(m==2.){
   let gB=groundGrain3(p.xz,d);
   let gapB=1.-smoothstep(.004,.032,min(fract(p.x/.34),1.-fract(p.x/.34))*.34);
   let woodSurf=GroundSurface(diffuse*(.90+.20*gB.r),(gB.gb-.5)*.22,.74,0.,1.,1.,-gapB*.028+(gB.r-.5)*.008,.66);
   let bSnowSurf=GroundSurface(vec3f(.84,.90,.96)*(.90+.20*gB.r),(gB.gb-.5)*.14,.48,0.,1.,1.,.014+(gB.r-.5)*.010,.30);
   var bgs=groundReveal(woodSurf,bSnowSurf,bridgeSnow,.28);
   var trB=vec4f(0.);
   if(d<26.&&n.y>.5){
    trB=groundTrackAt(p.xz);
    groundTrackApply(&bgs,trB,groundTrackSlope(p.xz,d),bridgeSnow);
   }
   n=normalize(n+vec3f(bgs.slope.x,0.,bgs.slope.y)*.24);
   groundCavities(&bgs,l,n);
   groundWetness(&bgs,clamp(max(wetness*.85,puddle)+trB.a*.5,0.,1.)*(1.-bridgeSnow*.75));
   diffuse=bgs.colour;roughMat=bgs.rough;occ*=bgs.ao;sun*=bgs.lit;
  }else{
   diffuse*=mix(1.,.55,wetness*.8);
   diffuse=mix(diffuse,vec3f(.84,.90,.96),bridgeSnow);
   roughMat=mix(.74,.14,max(puddle,wetness*.65));
   roughMat=mix(roughMat,.48,bridgeSnow);
  }
 }
 if(m==2.||m==3.||m==4.||m==10.){
  let brace=2.*round(p.x*.5);let dz=abs(abs(p.z)-1.42);
  let y=p.y-14.-3.42*pow(min(abs(p.x),46.)/46.,2.);
  let ox=abs(p.x-brace);
  let ground=1.-smoothstep(.0,.23,length(vec2f(ox,dz)));
  let edge=1.-smoothstep(.018,.039,.34*min(fract(p.x/.34),1.-fract(p.x/.34)));
  let clampAO=1.-smoothstep(.05,.19,abs(y-1.11));
  occ*=1.-.46*ground*clampAO-.48*ground*(1.-smoothstep(.06,.43,abs(y)));
  if(m==2.){occ*=1.-.31*edge;}
  if(m==3.&&abs(p.x)>43.){diffuse*=1.16;}
 }
 if(m==2.){
  let drop=p.z+1.42;
  let postDist=abs((p.x-drop)-round((p.x-drop)*.5)*2.);
  let postShadow=(1.-smoothstep(.055,.111,postDist))*smoothstep(-.04,.022,drop)*(1.-smoothstep(.82,.96,drop));
  let rail=1.-smoothstep(.035,.098,min(abs(drop-.84),abs(drop-.321)));
  sun*=1.-max(rail,postShadow)*.85;
  diffuse*=.82+.28*map(p.xz*vec2f(.63,.025)).r;
 }
 let radiance=pbrLight(diffuse,n,v,l,roughMat,metalMat,occ,sun);
 return vec4f(fog(radiance,p,v,d),alpha);
}`
const lake=common+light+/*wgsl*/`
@group(0) @binding(5) var mirror:texture_2d<f32>;
@group(0) @binding(6) var ripple:texture_2d<f32>;
@group(0) @binding(7) var shore:texture_2d<f32>;
struct LakeV{@builtin(position) pos:vec4f,@location(0) p:vec3f};
@vertex fn waterVS(@builtin(vertex_index) id:u32)->LakeV{
 let p=vec3f(select(-174.,174.,id==1u||id==2u||id==4u),0.,select(-314.,192.,id==2u||id>=4u));
 let q=p-U.cam.xyz;
 return LakeV(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),p);
}
@fragment fn waterFS(i:LakeV)->@location(0) vec4f{
 let p=i.p;let v=normalize(p-U.cam.xyz);let d=distance(p,U.cam.xyz);
 let uv=i.pos.xy/U.res.xy;let t=U.cam.w;
 let wind=U.wx.z;let rain=U.wx.x;
 let dWv=p.xz-vec2f(-34.5,-54.);
 let dEv=p.xz-vec2f(34.5,-107.);
 let rW=max(.5,length(dWv));let rE=max(.5,length(dEv));
 let pool=min(length(dWv*vec2f(1.,.78)),length(dEv*vec2f(1.,.78)));
 let poolProx=1.-smoothstep(6.,38.,pool);
 let rot1=mat2x2f(.7986,-.6018,.6018,.7986);
 let rot2=mat2x2f(-.3907,.9205,-.9205,-.3907);
 let uvWarp=(map(p.xz*.017+vec2f(t*.009,-t*.006)*wind).rg-.5)*.34;
 let gust=smoothstep(.25,.80,map(p.xz*.013+vec2f(t*.012,t*.007)*wind).r);
 let lay1=textureSample(ripple,samp,rot1*p.xz*.039+uvWarp+vec2f(t*.026,t*.014)*wind).rg-.5;
 let lay2=textureSample(ripple,samp,rot2*p.xz*.097-uvWarp*.7+vec2f(-t*.038,t*.044)*wind).rg-.5;
 let cap=map(p.xz*.14+uvWarp*.5+vec2f(t*.061,-t*.048)*wind).rg-.5;
 let fine=map(rot1*p.xz*.21+vec2f(-t*.072,t*.064)*wind).rg-.5;
 let fadeMid=1.-smoothstep(28.,115.,d);
 let fadeNear=1.-smoothstep(18.,85.,d);
 let chop=mix(.78,1.55,clamp((wind-.5)*.5,0.,1.));
 let amp=mix(.25,.135,smoothstep(12.,185.,d))*mix(.76,1.40,gust)*chop+.09*poolProx;
 var w=(lay1*.62+lay2*.44+cap*.24*fadeMid+fine*.16*fadeNear)*amp;
 if(rain>.02&&d<95.){
  let rp=p.xz*.55;
  let cell=floor(rp);let fr=fract(rp)-.5;
  let rnd=fract(sin(dot(cell,vec2f(127.1,311.7)))*43758.5453);
  let phase=fract(t*1.65+rnd);
  let distR=length(fr-(vec2f(rnd,fract(rnd*13.7))-.5)*.45);
  let ring=sin((distR-phase*.52)*34.)*exp(-abs(distR-phase*.52)*14.)*(1.-phase);
  let dirR=normalize(fr+vec2f(.0001));
  w+=dirR*ring*rain*(1.-smoothstep(12.,90.,d))*.26;
 }
 let a=map(p.xz*.095+vec2f(t*.018,-t*.011));
 let flowEdge=map(p.xz*.13+vec2f(-t*.017,t*.023));
 let wAmpW=exp(-rW*.044)*smoothstep(2.5,6.5,rW);
 let wAmpE=exp(-rE*.044)*smoothstep(2.5,6.5,rE);
 let rwW=cos(rW*1.45-t*4.1+a.r*2.4)*wAmpW;
 let rwE=cos(rE*1.45-t*3.9+flowEdge.g*2.4)*wAmpE;
 w+=(dWv/rW)*rwW*.19+(dEv/rE)*rwE*.19;
 // Real-time Kelvin V-wake & bow wave from hero skiff
 let relB=p.xz-U.boatPos.xz;
 let bFwd=U.boatDir.xy;
 let bSide=vec2f(bFwd.y,-bFwd.x);
 let along=dot(relB,bFwd);
 let across=dot(relB,bSide);
 let behind=max(0.,3.1-along);
 var wakeFoam=0.;
 if(along<4.2&&behind<46.){
  let armHalf=.68+behind*.36;
  let armDist=abs(abs(across)-armHalf);
  let wakeEnv=exp(-behind*.055)*smoothstep(0.,1.6,behind);
  let wakeArm=exp(-armDist*armDist/(.32+behind*.082))*wakeEnv;
  let wakePhase=behind*2.15-t*5.4-abs(across)*1.35+a.r*2.2;
  let wakeCrest=sin(wakePhase)*.5+.5;
  let wakeDir=normalize(bSide*sign(across+1e-4)-bFwd*.36);
  w+=wakeDir*cos(wakePhase)*wakeArm*.22;
  let stern=exp(-across*across/(.42+behind*.038))*exp(-behind*.085)*smoothstep(2.0,4.2,behind);
  let bowD=vec2f((along-2.8)*1.15,across*1.55);
  let bow=exp(-dot(bowD,bowD));
  wakeFoam=wakeArm*(.45+.55*wakeCrest)*.62+stern*.48+bow*.72;
 }
 let n=normalize(vec3f(w.x,1.,w.y));
 let ndv=max(.001,abs(dot(n,v)));
 let rough=clamp(.12+.24*gust+.22*smoothstep(24.,155.,d)+.42*poolProx+.18*rain+.14*U.wx.y,0.,.90);
 let graz=pow(clamp(1.-ndv,0.,1.),3.6);
 let f=mix(.03+.95*graz,.26,rough*.24);
 let at=clamp(uv+w*vec2f(.14,.32),vec2f(.008),vec2f(.992));
 let blurAmt=mix(.0028,.0125,clamp(smoothstep(14.,130.,d)*.52+poolProx*.65+gust*.32+rain*.35,0.,1.));
 let ox=blurAmt;let oy=blurAmt*1.6;
 var refl=textureSampleLevel(mirror,samp,at,0.).rgb*.20;
 refl+=textureSampleLevel(mirror,samp,clamp(at+vec2f(ox,0.),vec2f(.008),vec2f(.992)),0.).rgb*.11;
 refl+=textureSampleLevel(mirror,samp,clamp(at-vec2f(ox,0.),vec2f(.008),vec2f(.992)),0.).rgb*.11;
 refl+=textureSampleLevel(mirror,samp,clamp(at+vec2f(0.,oy),vec2f(.008),vec2f(.992)),0.).rgb*.12;
 refl+=textureSampleLevel(mirror,samp,clamp(at-vec2f(0.,oy),vec2f(.008),vec2f(.992)),0.).rgb*.12;
 refl+=textureSampleLevel(mirror,samp,clamp(at+vec2f(ox,oy)*.7,vec2f(.008),vec2f(.992)),0.).rgb*.085;
 refl+=textureSampleLevel(mirror,samp,clamp(at+vec2f(-ox,oy)*.7,vec2f(.008),vec2f(.992)),0.).rgb*.085;
 refl+=textureSampleLevel(mirror,samp,clamp(at+vec2f(ox,-oy)*.7,vec2f(.008),vec2f(.992)),0.).rgb*.085;
 refl+=textureSampleLevel(mirror,samp,clamp(at+vec2f(-ox,-oy)*.7,vec2f(.008),vec2f(.992)),0.).rgb*.085;
 refl*=mix(1.0,1.24,graz);
 let sprayNoise=map(p.xz*.46+vec2f(-t*.11,t*.065)).g;
 let fineFoam=map(p.xz*1.15+vec2f(t*.085,-t*.092)).r;
 let ang=select(atan2(dWv.y,dWv.x),atan2(dEv.y,dEv.x),rE<rW);
 let rPool=min(rW,rE);
 let outFlow=map(vec2f(ang*2.15,rPool*.065-t*.19)).g;
 let outStreak=smoothstep(.42,.86,outFlow+.35*sprayNoise-.10)*(1.-smoothstep(5.,26.,rPool));
 let edgeWarp=(flowEdge.r-.5)*9.2+(sprayNoise-.5)*5.6+(fineFoam-.5)*3.4;
 let boil=(1.-smoothstep(1.8,7.2,pool+edgeWarp*.55))*smoothstep(.24,.82,sprayNoise*.65+fineFoam*.55);
 let ringDist=abs(pool-9.8+edgeWarp+3.1*sin(ang*3.+flowEdge.g));
 let foamRing=(1.-smoothstep(.4,3.2,ringDist))*smoothstep(.42,.74,flowEdge.r)*smoothstep(.34,.84,sprayNoise*.58+fineFoam*.42+a.r*.22)*.82;
 let arcBreak=smoothstep(.40,.88,flowEdge.g*.60+outFlow*.55-.12);
 let rippleArc=smoothstep(.54,.94,sin(pool*1.45-t*4.1+edgeWarp*1.32+4.*flowEdge.r)*.5+.5)*(1.-smoothstep(7.,28.,pool))*arcBreak*.13;
 let edge=textureSampleLevel(shore,samp,(p.xz+vec2f(168,300))/vec2f(336,480),0.).r;
 let shallowBoost=U.waterStyle.x;
 let surfStr=U.waterStyle.y;
 let surfWave=.5+.5*sin(edge*28.-t*2.4+a.r*5.2+sprayNoise*2.1);
 let innerSurf=smoothstep(.88,.988,edge)*smoothstep(.32,.84,a.r*.62+sprayNoise*.52+fineFoam*.25);
 let outerSurf=smoothstep(.74,.93,edge)*(1.-smoothstep(.93,.99,edge))*smoothstep(.54,.92,surfWave)*smoothstep(.35,.82,sprayNoise*.65+fineFoam*.45)*.58;
 let shoreFoam=(innerSurf+outerSurf)*surfStr*(.58+.42*poolProx);
 let wakeLace=wakeFoam*smoothstep(.16,.76,sprayNoise*.52+fineFoam*.48+.26);
 let foamMask=clamp((boil+foamRing+outStreak*.55+rippleArc+shoreFoam+wakeLace)*(1.-smoothstep(220.,420.,d)),0.,1.);
 let deepCol=mix(vec3f(.004,.022,.044),vec3f(.006,.032,.068),clamp(shallowBoost*.5,0.,1.));
 let midCol=mix(vec3f(.010,.066,.082),vec3f(.012,.108,.148),clamp(shallowBoost*.75,0.,1.));
 let shoalCol=mix(vec3f(.032,.148,.134),vec3f(.048,.245,.236),clamp(shallowBoost*.85,0.,1.))*(.82+.32*a.r);
 let shoalEdge=clamp(edge*(.85+.30*shallowBoost),0.,1.);
 let basin=mix(deepCol,midCol,smoothstep(.06,.54,shoalEdge));
 var body=mix(basin,shoalCol,smoothstep(.52,.95,shoalEdge));
 body=mix(body,vec3f(.046,.205,.216),(1.-smoothstep(6.,24.,pool))*.64);
 let sunLit=shade(p);
 body*=(U.skyHor.rgb*.65+U.sunCol.rgb*(.22+.12*shallowBoost)*sunLit);
 let specExp=mix(340.,36.,rough);
 let glitter=pow(max(.0001,dot(reflect(v,n),U.sun.xyz)),specExp)*mix(1.45,.42,rough)*(1.-U.grade.x*.85);
 let foamLit=U.skyHor.rgb*.62+U.sunCol.rgb*.30*(.38+.62*sunLit);
 let reflMix=clamp(mix(f*.78,f*1.12,graz)*(1.-rough*.28)*U.waterStyle.z,0.08,0.88)*(1.-foamMask*.76);
 let c=mix(fog(body,p,v,d),refl,reflMix)+foamLit*foamMask*(.29+.62*fineFoam)+U.sunCol.rgb*.48*glitter;
 return vec4f(c,1.);
}`
const spray=common+/*wgsl*/`
@group(0) @binding(1) var samp:sampler;
@group(0) @binding(2) var tex:texture_2d<f32>;
struct Particle{@builtin(position) pos:vec4f,@location(0) uv:vec2f,@location(1) a:f32,@location(2) kind:f32};
@vertex fn vs(@builtin(vertex_index) id:u32,@location(2) obj:vec4f)->Particle{
 let uv=vec2f(select(-1.,1.,id==1u||id==2u||id==4u),select(-1.,1.,id==2u||id>=4u));
 let isDrop=obj.w<0.;
 let sz=abs(obj.w)*select(1.,.52,isDrop);
 let seed=fract(obj.x*2.15+obj.z*1.37+sz*7.1);
 let t=fract(U.cam.w*select(.38,.92,isDrop)+seed);
 var p:vec3f;
 var alpha:f32;
 if(isDrop){
  let ang=seed*6.283185;
  let speed=2.8+sz*18.;
  let vx=-sign(obj.x)*abs(cos(ang))*speed*.85;
  let vz=sin(ang)*speed*.7;
  let vy=(4.2+sz*16.)*t-6.2*t*t;
  let bill=(U.r.xyz*uv.x+U.u.xyz*uv.y*1.45)*sz;
  p=obj.xyz+bill+vec3f(vx*t,vy,vz*t);
  alpha=sin(3.14159*t)*.31;
 }else{
  let rise=t*(2.8+sz*4.2)*select(1.,.62,obj.y<3.);
  let spread=t*(3.6+sz*2.5);
  let bill=(U.r.xyz*uv.x*(1.25+t*1.05)+U.u.xyz*uv.y*(.88+t*.65))*sz*(.92+t*.85);
  p=obj.xyz+bill+vec3f(-sign(obj.x)*spread,rise,(seed-.5)*t*6.2);
  alpha=sin(3.14159*t)*select(.046,.094,obj.y<3.);
 }
 let q=p-U.cam.xyz;
 return Particle(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),uv,alpha,select(0.,1.,isDrop));
}
@fragment fn fs(i:Particle)->@location(0) vec4f{
 let r2=dot(i.uv,i.uv);
 if(r2>1.){discard;}
 let lit=U.skyHor.rgb*.58+U.sunCol.rgb*.24;
 if(i.kind>.5){
  let dotA=(1.-r2)*(1.-r2);
  return vec4f(lit*1.12,i.a*dotA);
 }
 let a=textureSample(tex,samp,i.uv*.42+vec2f(U.cam.w*.055,-U.cam.w*.07)).g;
 let col=mix(U.fogCol.rgb*.75,lit*1.05,smoothstep(-.5,.7,i.uv.y+.3*U.sun.y));
 return vec4f(col,i.a*(1.-r2)*smoothstep(.45,.85,a));
}`
const weather=common+/*wgsl*/`
struct WPart{@builtin(position) pos:vec4f,@location(0) uv:vec2f,@location(1) a:f32,@location(2) mode:f32};
fn whash(n:f32)->f32{return fract(sin(n*127.1+311.7)*43758.5453123);}
@vertex fn vs(@builtin(vertex_index) id:u32,@builtin(instance_index) inst:u32)->WPart{
 let uv=vec2f(select(-1.,1.,id==1u||id==2u||id==4u),select(-1.,1.,id==2u||id>=4u));
 // Dedicated even/odd instance pools allow smooth pop-free Rain <-> Blizzard crossfades
 let isSnow=(inst&1u)==1u;
 let amt=select(U.wx.x,U.wx.y,isSnow);
 if(amt<.005){return WPart(vec4f(2.,2.,2.,1.),uv,0.,0.);}
 let fi=f32(inst>>1u);
 let box=vec3f(44.,26.,44.);
 let seed=vec3f(whash(fi+.13),whash(fi*1.71+19.3),whash(fi*2.39+47.1));
 let t=U.cam.w;
 let wind=U.wx.z;
 let vel=select(vec3f(wind*2.6,-24.-seed.x*6.,wind*1.3),vec3f(wind*3.2,-3.2-seed.x*1.8,wind*1.5),isSnow);
 var drift=vec3f(0.);
 if(isSnow){
  drift=vec3f(sin(t*1.6+fi*.73)*1.1,cos(t*1.1+fi*.41)*.35,cos(t*1.4+fi*.57)*1.1);
 }
 let worldPos=fract((seed*box+vel*t+drift-U.cam.xyz)/box)*box-box*.5+U.cam.xyz;
 let dist=distance(worldPos,U.cam.xyz);
 let fade=smoothstep(1.2,4.2,dist)*(1.-smoothstep(16.,24.,dist))*amt;
 let rDir=U.r.xyz;
 let uDir=select(normalize(vel),U.u.xyz,isSnow);
 let szX=select(.014,.045+seed.y*.045,isSnow);
 let szY=select(.48+seed.z*.28,szX,isSnow);
 let p=worldPos+rDir*(uv.x*szX)+uDir*(uv.y*szY);
 let q=p-U.cam.xyz;
 return WPart(vec4f(dot(q,U.r.xyz)/U.r.w,dot(q,U.u.xyz)/U.u.w,.1,dot(q,U.f.xyz)),uv,fade*select(.26,.72,isSnow),select(0.,1.,isSnow));
}
@fragment fn fs(i:WPart)->@location(0) vec4f{
 if(i.a<.005){discard;}
 if(i.mode>.5){
  let r2=dot(i.uv,i.uv);
  if(r2>1.){discard;}
  let soft=(1.-r2)*(1.-r2);
  let col=mix(U.fogCol.rgb,vec3f(.92,.96,1.),.72)*(U.skyHor.rgb*.55+U.sunCol.rgb*.22+vec3f(.38));
  return vec4f(col,i.a*soft);
 }
 let sx=1.-abs(i.uv.x);
 let sy=1.-abs(i.uv.y);
 let col=U.skyHor.rgb*.75+U.sunCol.rgb*.25+vec3f(.25);
 return vec4f(col,i.a*sx*sx*sy);
}`
const rays=common+light+/*wgsl*/`
@group(0) @binding(5) var depth:DEPTH;
fn zAt(p:vec2i)->f32{return .1/max(.00006,textureLoad(depth,clamp(p,vec2i(0),vec2i(U.res.xy)-1),0));}
@fragment fn march(i:Screen)->@location(0) vec4f{
 let z=zAt(vec2i(i.p.xy*2.));let v=ray(i.uv);let l=length(v);
 let step=min(252.,z*l)/STEPS;let dir=v/l;let dv=step*dir;
 let j=ign(i.p.xy);var p=vec3f(U.cam.x,abs(U.cam.y),U.cam.z)+dv*j;
 var lit=0.;var mist=0.;
 let mistScale=U.fogCol.w;
 for(var k=0;k<NSTEPS;k++){
 let s=shade(p);
 let c=map(p.xz*.0037+vec2f(.0019*U.cam.w*U.wx.z,p.y*.006)).r;
 let cloudiness=smoothstep(.34,.71,c);
 let drift=map(p.xz*.006+U.cam.w*.00073*U.wx.z).g;
 let layer=1.63*exp(-abs(p.y-1.-10.*c*drift)*.33)+.42*exp(-abs(p.y-12.-28.*drift)*.18);
 let rho=cloudiness*layer*mistScale*smoothstep(24.,108.,step*f32(k))*(.11+1.13*smoothstep(.39,.64,map(p.xz*.012+p.y*.003+U.cam.w*.001).r));
 mist+=rho*(.58+.42*s);
 lit+=s*(.12+1.65*rho)*exp(-f32(k)*step*.0065);p+=dv;
 }
 let phase=.10+.90*pow(max(.0001,dot(dir,U.sun.xyz)),5.);
 return vec4f(lit*step*.0032*phase*U.wx.w,1.-exp(-mist*step*.011),0.,z);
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
 else{c+=b*U.artTune.y;}
 let mistCol=mix(U.fogCol.rgb*.78,U.skyHor.rgb*.62,.35);
 c=mix(c,mistCol,clamp(shafts.y,0.,.82))+U.sunCol.rgb*.48*shafts.x;
 let v=i.uv-.5;c*=(.92-.44*dot(v,v))*U.res.w;
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),vec3f(0.),vec3f(1.));
 c=mix(c,c*c*(3.-2.*c),mix(.095,.035,U.waterStyle.w));
 let y=dot(c,vec3f(.2126,.7152,.0722));
 c=clamp(mix(vec3f(y),c,1.+U.grade.z*.24+U.artTune.w),vec3f(0.),vec3f(1.));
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
