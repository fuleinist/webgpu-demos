// Shared raw-WebGPU procedural ground system (adapted from GroundsJS, Apache-2.0, Copyright 2026 Max Liebscher).
// Designed for zero-asset offline single-HTML worlds using bindings 10 (grain), 11 (reactive bed), and 12 (GroundUniforms).

const groundGrainGen=/*wgsl*/`
@group(0) @binding(0) var outGrain:texture_storage_2d<rgba8unorm,write>;
fn gHash(p:vec2f,seed:f32)->f32{
 let q=fract(p*vec2f(.1031,.1030)+seed*.071);
 let r=q+dot(q,q.yx+33.33);
 return fract((r.x+r.y)*r.x);
}
fn gTile(uv:vec2f,freq:f32,seed:f32)->f32{
 let p=uv*freq;
 let i=floor(p);let f=fract(p);
 let u=f*f*(3.-2.*f);
 let m=vec2f(freq);
 let a=gHash(i%m,seed);
 let b=gHash((i+vec2f(1.,0.))%m,seed);
 let c=gHash((i+vec2f(0.,1.))%m,seed);
 let d=gHash((i+vec2f(1.,1.))%m,seed);
 return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
fn evalGrain(uv:vec2f)->vec2f{
 let n1=gTile(uv,8.,11.);
 let n2=gTile(uv,24.,29.);
 let n3=gTile(uv,64.,53.);
 let n4=gTile(uv,128.,97.);
 let h=n1*.42+n2*.30+n3*.19+n4*.09;
 let rough=clamp(.45+.34*n2+.22*n3-.14*n1,0.,1.);
 return vec2f(h,rough);
}
@compute @workgroup_size(8,8) fn cs(@builtin(global_invocation_id) id:vec3u){
 let dim=vec2f(textureDimensions(outGrain));
 if(id.x>=u32(dim.x)||id.y>=u32(dim.y)){return;}
 let uv=(vec2f(id.xy)+.5)/dim;
 let e=1./dim.x;
 let c=evalGrain(uv);
 let hx=evalGrain(fract(uv+vec2f(e,0.))).x-evalGrain(fract(uv-vec2f(e,0.))).x;
 let hy=evalGrain(fract(uv+vec2f(0.,e))).x-evalGrain(fract(uv-vec2f(0.,e))).x;
 let sx=clamp(.5-hx*3.6,0.,1.);
 let sy=clamp(.5-hy*3.6,0.,1.);
 textureStore(outGrain,id.xy,vec4f(c.x,sx,sy,c.y));
}
`

const groundTrackClear=/*wgsl*/`
@group(0) @binding(0) var dstBed:texture_storage_2d<rgba8unorm,write>;
@compute @workgroup_size(8,8) fn cs(@builtin(global_invocation_id) id:vec3u){
 let dim=textureDimensions(dstBed);
 if(id.x>=dim.x||id.y>=dim.y){return;}
 textureStore(dstBed,id.xy,vec4f(0.));
}
`

const groundTrackStamp=/*wgsl*/`
struct StampParams {
 win:vec4f,    // originX, originZ, span, wrapShiftFlag
 foot:vec4f,   // footX, footZ, cosYaw, sinYaw
 shape:vec4f,  // depthAmt, rimAmt, wearAmt, wetAmt
 shift:vec4f   // prevOriginX, prevOriginZ, halfLen, halfWid
};
@group(0) @binding(0) var<uniform> S:StampParams;
@group(0) @binding(1) var srcBed:texture_2d<f32>;
@group(0) @binding(2) var dstBed:texture_storage_2d<rgba8unorm,write>;
@compute @workgroup_size(8,8) fn cs(@builtin(global_invocation_id) id:vec3u){
 let dim=textureDimensions(dstBed);
 if(id.x>=dim.x||id.y>=dim.y){return;}
 let fdim=vec2f(dim);
 let uv=(vec2f(id.xy)+.5)/fdim;
 let span=S.win.z;
 let halfSpan=span*.5;
 // Map toroidal texel coordinate back to current world window centered at S.win.xy.
 let worldCell=floor((S.win.xy-halfSpan)/span+1.-uv)*span+uv*span;
 let relCur=worldCell-S.win.xy;
 // Clear texels that just wrapped in from outside the previous window.
 let relPrev=worldCell-S.shift.xy;
 var cur=textureLoad(srcBed,vec2i(id.xy),0);
 if(S.win.w>.5&&(abs(relPrev.x)>halfSpan||abs(relPrev.y)>halfSpan)){
  cur=vec4f(0.);
 }
 if(S.shape.x>.001&&abs(relCur.x)<halfSpan&&abs(relCur.y)<halfSpan){
  let d=worldCell-S.foot.xy;
  // Local boot frame: lx along forward stride, lz across sole width.
  let lx=d.x*S.foot.z+d.y*S.foot.w;
  let lz=-d.x*S.foot.w+d.y*S.foot.z;
  let hl=S.shift.z;let hw=S.shift.w;
  // Asymmetric sole profile: wider forefoot, narrower arch, rounded heel.
  let arch=1.-.26*exp(-pow((lx+.03)/max(.04,hl*.38),2.));
  let wAt=hw*arch*(.88+.18*smoothstep(-hl*.4,hl*.5,lx));
  let q=vec2f(max(0.,abs(lx)-hl*.55),max(0.,abs(lz)-wAt*.48));
  let sd=length(q)-min(hl*.45,wAt*.52);
  let inside=1.-smoothstep(-.025,.035,sd);
  // Heel + ball pressure lobes with subtle tread ribs.
  let tread=.84+.16*sin(lx*48.);
  let press=(.72+.28*smoothstep(-.02,.08,abs(lx)))*tread;
  let dep=inside*press*S.shape.x;
  // Displaced rim ring just outside the sole edge.
  let rim=smoothstep(-.01,.055,sd)*(1.-smoothstep(.055,.19,sd))*S.shape.y;
  let wear=inside*S.shape.z;
  let wet=inside*S.shape.w;
  cur=vec4f(
   clamp(max(cur.r,dep),0.,1.),
   clamp(max(cur.g,rim)*(1.-inside*.65),0.,1.),
   clamp(max(cur.b,wear),0.,1.),
   clamp(max(cur.a,wet),0.,1.)
  );
 }
 textureStore(dstBed,id.xy,cur);
}
`

const groundsLib=/*wgsl*/`
struct GroundUniforms {
 track:vec4f, // originX, originZ, span, active
 env:vec4f    // wetness, prevWetness, wear, tier
};
struct GroundSurface {
 colour:vec3f,
 slope:vec2f,
 rough:f32,
 metal:f32,
 ao:f32,
 lit:f32,
 depth:f32,
 pores:f32
};
@group(0) @binding(10) var groundGrain:texture_2d<f32>;
@group(0) @binding(11) var reactiveBed:texture_2d<f32>;
@group(0) @binding(12) var<uniform> G:GroundUniforms;

// 3-scale rotated mineral grain (0.20 m, 0.355 m rotated, 1.56 m far retention).
fn groundGrain3(p:vec2f,d:f32)->vec4f{
 let farS=textureSampleLevel(groundGrain,samp,p*(1./1.56),clamp(log2(max(1.,d*.12)),0.,5.));
 if(G.env.w>1.5){return farS;}
 let fadeFine=1.-smoothstep(12.,42.,d);
 let midP=vec2f(p.x*.8-p.y*.6,p.x*.6+p.y*.8)*(1./.355);
 let midS=textureSampleLevel(groundGrain,samp,midP,clamp(log2(max(1.,d*.35)),0.,4.));
 if(G.env.w>.5){
  return mix(farS,midS*.62+farS*.38,fadeFine);
 }
 let fineS=textureSampleLevel(groundGrain,samp,p*(1./.20),clamp(log2(max(1.,d*.75)),0.,3.));
 let nearMix=fineS*.46+midS*.34+farS*.20;
 return mix(farS,nearMix,fadeFine);
}

// Low-sun cavity occlusion inside joints, cracks, and micro-recesses.
fn groundCavities(s:ptr<function,GroundSurface>,sunDir:vec3f,n:vec3f){
 if(G.env.w>1.5){return;}
 let rec=clamp(-(*s).depth*18.,0.,1.);
 let lowSun=1.-smoothstep(.08,.55,max(0.,dot(n,sunDir)));
 (*s).lit*=1.-rec*lowSun*.52;
 (*s).ao*=1.-rec*.32;
}

// Pore-before-film wetness model with receding damp rim hysteresis.
fn groundWetness(s:ptr<function,GroundSurface>,localWet:f32){
 if(G.env.w>1.5){return;}
 let w=clamp(localWet,0.,1.);
 let prevW=clamp(G.env.y,0.,1.);
 let dampRim=max(0.,prevW-w)*smoothstep(-.015,.005,(*s).depth);
 let poreAmt=smoothstep(0.,.48,w+dampRim*.45)*(*s).pores;
 let filmAmt=smoothstep(.42,.95,w-max(0.,(*s).depth*8.));
 // Darken porous matrix first while keeping roughness high, then glaze hollows with specular film.
 (*s).colour*=mix(1.,1.-.42*poreAmt,clamp(poreAmt,0.,1.));
 (*s).rough=mix((*s).rough,max(.06,(*s).rough*.24),filmAmt);
 (*s).slope*=1.-filmAmt*.72;
}

// Recess-first layer reveal: upper deposit fills hollows before covering raised ridges.
fn groundReveal(base:GroundSurface,top:GroundSurface,mask:f32,edge:f32)->GroundSurface{
 var a=clamp(mask,0.,1.);
 if(G.env.w<1.5){
  let hBias=clamp(-base.depth*14.,-.45,.45);
  a=smoothstep(max(.001,.5-edge),min(.999,.5+edge),a+hBias*edge);
 }
 return GroundSurface(
  mix(base.colour,top.colour,a),
  mix(base.slope,top.slope,a),
  mix(base.rough,top.rough,a),
  mix(base.metal,top.metal,a),
  mix(base.ao,top.ao,a),
  mix(base.lit,top.lit,a),
  mix(base.depth,top.depth,a),
  mix(base.pores,top.pores,a)
 );
}

// Distance to a 2D line segment for polyline paths and corridors.
fn groundWayDist(p:vec2f,a:vec2f,b:vec2f)->f32{
 let pa=p-a;let ba=b-a;
 let h=clamp(dot(pa,ba)/max(.0001,dot(ba,ba)),0.,1.);
 return length(pa-ba*h);
}

// Sample camera-following toroidal reactive footprint bed.
fn groundTrackAt(p:vec2f)->vec4f{
 if(G.track.w<.5){return vec4f(0.);}
 let span=G.track.z;
 let rel=abs(p-G.track.xy);
 let edge=max(rel.x,rel.y)/(span*.5);
 if(edge>=1.){return vec4f(0.);}
 let fade=1.-smoothstep(.82,1.,edge);
 let uv=fract(p/span);
 return textureSampleLevel(reactiveBed,samp,uv,0.)*fade;
}

// Finite-difference slope from reactive footprint depth & displaced rim.
fn groundTrackSlope(p:vec2f,d:f32)->vec2f{
 if(G.track.w<.5||d>18.){return vec2f(0.);}
 let e=.09;
 let l=groundTrackAt(p-vec2f(e,0.));let r=groundTrackAt(p+vec2f(e,0.));
 let b=groundTrackAt(p-vec2f(0.,e));let f=groundTrackAt(p+vec2f(0.,e));
 let hl=l.g*.55-l.r;let hr=r.g*.55-r.r;
 let hb=b.g*.55-b.r;let hf=f.g*.55-f.r;
 return vec2f(hl-hr,hb-hf)*2.6;
}

// Apply reactive footprint bed to a surface: snow/soft cover gets cool compressed
// troughs with raised rims, bare/hard ground gets damp wear darkening only.
fn groundTrackApply(s:ptr<function,GroundSurface>,tr:vec4f,trS:vec2f,cover:f32){
 if(cover>.12){
  let sTr=tr.r*cover;
  (*s).colour=mix((*s).colour,(*s).colour*vec3f(.78,.86,.98),sTr*.48);
  (*s).colour=mix((*s).colour,min(vec3f(1.),(*s).colour*1.08),tr.g*cover*.38);
  (*s).slope+=trS*cover*.75;
  (*s).rough=mix((*s).rough,.34,sTr*.45);
  (*s).depth-=sTr*.055;
  (*s).ao*=1.-sTr*.22;
 }else{
  (*s).colour*=1.-tr.b*.18;
  (*s).slope+=trS*.35;
  (*s).depth-=tr.r*.024;
 }
}
`

const groundMipGen=/*wgsl*/`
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

function createGroundSystem(dev,lv,mipCode=groundMipGen){
 const gSize=512,gLevels=10
 const grainTex=dev.createTexture({size:[gSize,gSize],format:'rgba8unorm',mipLevelCount:gLevels,usage:T.TEXTURE_BINDING|T.STORAGE_BINDING})
 compute(groundGrainGen,[grainTex.createView({baseMipLevel:0,mipLevelCount:1})],gSize/8,gSize/8)
 const mipPipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:mipCode}),entryPoint:'cs'}})
 {
  const enc=dev.createCommandEncoder()
  for(let m=1,w=gSize>>1;m<gLevels;m++,w=max(1,w>>1)){
   const p=enc.beginComputePass()
   p.setPipeline(mipPipe)
   p.setBindGroup(0,group(mipPipe,grainTex.createView({baseMipLevel:m-1,mipLevelCount:1}),grainTex.createView({baseMipLevel:m,mipLevelCount:1})))
   p.dispatchWorkgroups(max(1,Math.ceil(w/8)),max(1,Math.ceil(w/8)),1)
   p.end()
  }
  dev.queue.submit([enc.finish()])
 }
 const reactive=lv<2
 const bSize=lv===0?512:lv===1?256:4
 const span=24
 const bedTex=dev.createTexture({size:[bSize,bSize],format:'rgba8unorm',usage:T.TEXTURE_BINDING|T.STORAGE_BINDING|T.COPY_SRC|T.COPY_DST})
 const bedPrev=dev.createTexture({size:[bSize,bSize],format:'rgba8unorm',usage:T.TEXTURE_BINDING|T.COPY_DST})
 const clearPipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:groundTrackClear}),entryPoint:'cs'}})
 const stampPipe=reactive?dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:groundTrackStamp}),entryPoint:'cs'}}):null
 const groundUB=new Float32Array(8)
 const stampUB=new Float32Array(16)
 const groundUni=buffer(groundUB,B.UNIFORM)
 const stampUni=buffer(stampUB,B.UNIFORM)
 const clearBG=group(clearPipe,bedTex.createView())
 const stampBG=reactive?group(stampPipe,stampUni,bedPrev.createView(),bedTex.createView()):null
 let ox=0,oz=0,prevOx=0,prevOz=0,lastX=0,lastZ=0,stride=0,footSide=1,hasPos=false
 let curWet=.18,prevWet=.18
 const sys={
  grainView:grainTex.createView(),
  bedView:bedTex.createView(),
  uni:groundUni,
  stepPulse:0,
  lastKind:'grass',
  clear(){
   const enc=dev.createCommandEncoder(),p=enc.beginComputePass()
   p.setPipeline(clearPipe);p.setBindGroup(0,clearBG);p.dispatchWorkgroups(Math.ceil(bSize/8),Math.ceil(bSize/8),1);p.end()
   dev.queue.submit([enc.finish()])
   hasPos=false;stride=0
  },
  surfaceAt(x,z,opts){
   if(opts&&opts.surface)return opts.surface
   const cold=!!(opts&&opts.winter)
   const h=opts&&opts.hour!=null?opts.hour:0
   const wetBase=cold?.12:([.18,.42,.05,.24,0][h]??.18)
   if(cold)return {kind:'snow',wet:wetBase,hard:false}
   // Check if walker is on the worn footpath leading to the Dragon Slayer (-4.4, 0).
   const pathD=opts&&opts.pathDist?opts.pathDist(x,z):99
   if(pathD<1.35)return {kind:'earth',wet:wetBase+.12,hard:false}
   return {kind:'grass',wet:wetBase,hard:false}
  },
  update(enc,x,z,vx,vz,dt,opts){
   const info=sys.surfaceAt(x,z,opts)
   sys.lastKind=info.kind
   const wNew=info.wet!=null?info.wet:0
   if(wNew>=curWet){curWet=wNew;if(wNew>prevWet)prevWet=wNew}
   else{if(curWet>prevWet)prevWet=curWet;curWet=wNew;prevWet=max(curWet,prevWet-(dt||.016)*.08)}
   groundUB[0]=ox;groundUB[1]=oz;groundUB[2]=span;groundUB[3]=reactive?1:0
   groundUB[4]=curWet;groundUB[5]=prevWet;groundUB[6]=opts&&opts.wear!=null?opts.wear:.55;groundUB[7]=lv
   sys.stepPulse=0
   if(!hasPos){ox=prevOx=lastX=x;oz=prevOz=lastZ=z;hasPos=true;groundUB[0]=ox;groundUB[1]=oz;dev.queue.writeBuffer(groundUni,0,groundUB);return}
   const moving=!(opts&&opts.paused)&&!(opts&&opts.flying)
   const dx=x-lastX,dz=z-lastZ,stepD=hypot(dx,dz)
   lastX=x;lastZ=z
   if(!moving||stepD>6){
    if(stepD>6){ox=prevOx=x;oz=prevOz=z;stride=0}
    groundUB[0]=ox;groundUB[1]=oz
    dev.queue.writeBuffer(groundUni,0,groundUB)
    return
   }
   stride+=stepD
   const shifted=hypot(x-ox,z-oz)>1.5
   const cadence=info.kind==='snow'?.64:.72
   const stepped=stride>=cadence
   if(stepped){
    stride-=cadence
    footSide=-footSide
    sys.stepPulse=1
   }
   if(reactive&&(stepped||shifted)){
    prevOx=ox;prevOz=oz
    if(shifted){ox=x;oz=z}
    const spd=hypot(vx,vz),cy=spd>.05?vx/spd:1,sy=spd>.05?vz/spd:0
    // Offset laterally for left/right boot stance.
    const fx=x-sy*footSide*.15,fz=z+cy*footSide*.15
    const isSnow=info.kind==='snow'
    stampUB[0]=ox;stampUB[1]=oz;stampUB[2]=span;stampUB[3]=shifted?1:0
    stampUB[4]=fx;stampUB[5]=fz;stampUB[6]=cy;stampUB[7]=sy
    const soft=stepped&&!info.hard
    const dAmt=info.depth!=null?info.depth:(isSnow?.92:.48)
    const rAmt=info.rim!=null?info.rim:(isSnow?.88:.36)
    const wAmt=info.wear!=null?info.wear:(isSnow?.78:.55)
    stampUB[8]=soft?dAmt:0
    stampUB[9]=soft?rAmt:0
    stampUB[10]=stepped?wAmt:0
    stampUB[11]=stepped?(isSnow?.15:curWet*.7):0
    stampUB[12]=prevOx;stampUB[13]=prevOz
    stampUB[14]=isSnow?.24:.21;stampUB[15]=isSnow?.11:.095
    dev.queue.writeBuffer(stampUni,0,stampUB)
    enc.copyTextureToTexture({texture:bedTex},{texture:bedPrev},[bSize,bSize])
    const p=enc.beginComputePass()
    p.setPipeline(stampPipe);p.setBindGroup(0,stampBG)
    p.dispatchWorkgroups(Math.ceil(bSize/8),Math.ceil(bSize/8),1)
    p.end()
   }
   groundUB[0]=ox;groundUB[1]=oz
   dev.queue.writeBuffer(groundUni,0,groundUB)
  }
 }
 sys.clear()
 return sys
}
