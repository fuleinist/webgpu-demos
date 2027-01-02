const F=new Float64Array(32),UB=new Float32Array(72),keys=Object.create(null)
const B=GPUBufferUsage,T=GPUTextureUsage,hdr='rgba16float',depth='depth32float'
let dev,ctx,fmt,stamp,solidPipe,solidBG,weaponPipe,weaponBG,scenePipe,skyPipe,shadowPipe,weaponSunPipe,rayPipe,blurPipe,postPipe,karisPipe,downPipe,upPipe
let terrain,hills,works,cells,instances,ambient,contacts,birdPipe,birdBG,vapourMap,forgeTex,groundSys
let uni,tex,shadow,weaponShadow,samp,comp,border,sceneBG,skyBG
let mainPass,rayPass,blurPass,postPass,bloomPass,query,resolve,ring,adapterName
let W,H,dirty=true,paused=true,ready=false,flying=false,bench=false,flyTime=0,camRoll=0,prevYaw=0,hook=null,show=false
let last=0,lastDt=.016,ms=16,dtAvg=16,count=0,elapsed=0,frameId=0
const grass=[],stalks=[],rocks=[],targets=[],submitList=[null],ord=new Uint16Array(256),ranges=new Float32Array(256)
let sunPass,sunBG,weaponSunPass,weaponSunBG,seedPipe,seedBG,iblView,iblBakePipe,iblBakeBG,iblPrefPipe,iblPrefSteps,toneMap=params.get('tonemap')==='aces'?1:0,tuneOpen=false
const tunePresets={
 def:{exp:1,bloom:1,cont:1,sat:1,cel:0,lift:0,cloud:.55,fog:1,tm:0},
 dark:{exp:.94,bloom:1.25,cont:1.28,sat:1.12,cel:.15,lift:-.12,cloud:.82,fog:1.35,tm:0},
 paint:{exp:1.08,bloom:.8,cont:.92,sat:1.18,cel:.58,lift:.38,cloud:.78,fog:1.05,tm:0},
 bliz:{exp:1.04,bloom:.7,cont:.96,sat:.84,cel:.1,lift:.22,cloud:.92,fog:2.1,tm:0}
}
const TUNE={exp:1,bloom:1,cont:1,sat:1,cel:0,lift:0,cloud:.55,fog:1}
function syncTune(){
 UB[63]=toneMap;UB[64]=TUNE.exp;UB[65]=TUNE.bloom;UB[66]=TUNE.cont;UB[67]=TUNE.sat
 UB[68]=TUNE.cel;UB[69]=TUNE.lift;UB[70]=TUNE.cloud;UB[71]=TUNE.fog
}
syncTune()
// Azimuth, elevation, sun, zenith, horizon, clouds, fog, ambient, grass, steel,
// bloom, shafts, extinction and the fraction of direct light through the cloud gap.
const lightSets=[
 [-3,21.5, 2.02,.72,.34, .155,.132,.335, .46,.34,.43, .136,.112,.242, .20,.165,.275, .048,.124,.234, .44,.44,.14, .54,.62,.78, .058,.88,.0065,1],
 [36,9, 1.82,.92,.64, .085,.165,.34, .74,.44,.36, .23,.16,.27, .29,.26,.38, .084,.118,.215, .32,.50,.24, .58,.66,.78, .072,.74,.014,.64],
 [65,62, 1.88,1.72,1.38, .046,.21,.50, .48,.72,.94, .38,.52,.70, .30,.46,.64, .105,.165,.245, .24,.45,.11, .70,.74,.78, .022,.20,.0045,0],
 [-32,7, 2.15,.48,.24, .042,.056,.148, .56,.175,.18, .11,.052,.128, .145,.105,.195, .052,.082,.178, .48,.26,.14, .69,.52,.70, .082,.60,.011,.81],
 [17,12, .18,.34,.70, .014,.022,.046, .040,.060,.104, .020,.032,.062, .034,.054,.098, .042,.060,.104, .16,.26,.42, .48,.66,.94, .042,.30,.008,.2]
]
// Winter zenith, horizon, cloud, fog and ambient in linear RGB.
const snowLight=[
 [.24,.38,.58, .80,.69,.68, .36,.38,.50, .44,.52,.68, .305,.41,.64],
 [.21,.33,.56, .74,.64,.65, .32,.34,.48, .42,.48,.64, .23,.34,.56],
 [.31,.55,.82, .78,.88,.96, .46,.60,.78, .55,.70,.88, .32,.46,.72],
 [.12,.14,.31, .60,.36,.41, .22,.17,.32, .30,.28,.44, .15,.19,.38],
 [.013,.030,.082, .085,.14,.25, .030,.054,.115, .058,.105,.195, .038,.072,.168]
]
function setSeason(cold){
  winter=cold;if(groundSys)groundSys.clear()
  $('season').value=seasons[+winter]
  if(ready&&seasonOverride<0)storage('hillSeason',seasons[+winter])
  updateLight()
}
function setHour(index){
  hour=index
  $('hour').value=hours[hour]
  if(ready&&override<0)storage('hillHour',hours[hour])
  updateLight()
}
function updateLight(){
  const c=lightSets[hour],az=c[0]*PI/180,el=c[1]*PI/180
  UB.set([sin(az)*cos(el),sin(el),-cos(az)*cos(el)],16)
  UB[23]=[.78,.74,.50,.78,.86][hour]
  for(let k=0;k<8;k++)UB.set(c.slice(2+3*k,5+3*k),24+k*4)
  UB.set(c.slice(26),56)
  UB[61]=hour
  UB[62]=+winter
  UB[63]=toneMap
  if(winter){
    const palette=snowLight[hour]
    for(let i=0;i<5;i++)UB.set(palette.slice(i*3,i*3+3),28+i*4)
    UB[24]*=.72;UB[25]*=.74;UB[26]*=.86
    UB[56]*=.72;UB[57]*=.52;UB[58]+=.016;UB[59]*=.38
  }
  if(ready)bakeLight()
}
function buffer(a,usage){
 let b=dev.createBuffer({size:a.byteLength,usage:usage|B.COPY_DST});dev.queue.writeBuffer(b,0,a);return b
}
function upload(m){
 return {v:buffer(m.v.subarray(0,m.n*4),B.VERTEX),u:m.u?buffer(m.u.subarray(0,m.n*5),B.VERTEX):null,i:buffer(m.i.subarray(0,m.k),B.INDEX),n:m.k}
}
function volume(data,w,h,d,format='r8unorm'){
 let bpp=format==='rg8unorm'?2:1
 let t=dev.createTexture({size:[w,h,d],dimension:d>1?'3d':'2d',format,usage:T.TEXTURE_BINDING|T.COPY_DST})
 dev.queue.writeTexture({texture:t},data,{bytesPerRow:w*bpp,rowsPerImage:h},[w,h,d]);return t.createView()
}
function image(w,h,format=hdr,aa=1,fixed=false,extra=0){
 let t=dev.createTexture({size:[w,h],format,sampleCount:aa,usage:T.RENDER_ATTACHMENT|(aa>1&&format===hdr?0:T.TEXTURE_BINDING)|extra})
 if(!fixed)targets.push(t);return t.createView()
}
function group(pipe,...res){
 const entries=[];res.forEach((v,binding)=>{if(v)entries.push({binding,resource:v instanceof GPUBuffer?{buffer:v}:v})})
 return dev.createBindGroup({layout:pipe.getBindGroupLayout(0),entries})
}
function compute(code,res,x,y,z=1){
 let pipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code}),entryPoint:'cs'}})
 let enc=dev.createCommandEncoder(),p=enc.beginComputePass()
 p.setPipeline(pipe);p.setBindGroup(0,group(pipe,...res));p.dispatchWorkgroups(x,y,z);p.end();dev.queue.submit([enc.finish()])
}
const instanceDesc={arrayStride:16,stepMode:'instance',attributes:[{format:'float32x4',offset:0,shaderLocation:2}]}
const vertDesc={arrayStride:16,attributes:[{format:'float32x3',offset:0,shaderLocation:0},{format:'snorm8x4',offset:12,shaderLocation:1}]}
const layouts=[vertDesc,instanceDesc]
const weaponLayouts=[vertDesc,{arrayStride:20,stepMode:'vertex',attributes:[
 {format:'float32x2',offset:0,shaderLocation:2},{format:'float32x2',offset:8,shaderLocation:3},{format:'snorm8x4',offset:16,shaderLocation:4}
]}]
function pipeline(module,fs,format=hdr,vs='full',buffers=[],aa=1,testing=false,blend){
 let sh=fs==='shadowFS'
 return dev.createRenderPipeline({layout:'auto',vertex:{module,entryPoint:vs,buffers},
 fragment:{module,entryPoint:fs,targets:format?[{format,blend}]:[]},
 multisample:{count:aa,alphaToCoverageEnabled:aa>1&&fs==='foliageFS'},
 depthStencil:testing?{format:depth,depthCompare:sh?'less':'greater-equal',depthWriteEnabled:!blend&&vs!=='full'}:undefined})
}
function pipelines(){
 const module=code=>dev.createShaderModule({code:'diagnostic(off, derivative_uniformity);\n'+code})
 let sc=module(scene.replaceAll('PCF',String(LV!==2)).replaceAll('CLOUDN',String(CLOUDN))),bl=module(blit)
 let ra=module(rays.replace('DEPTH',AA>1?'texture_depth_multisampled_2d':'texture_depth_2d').replace('NSTEPS',RAYN).replace('STEPS',RAYN+'.'))
 weaponPipe=pipeline(sc,'weaponFS',hdr,'weaponVS',weaponLayouts,AA,true)
 solidPipe=pipeline(sc,'fs',hdr,'vs',layouts,AA,true)
 scenePipe=pipeline(sc,'foliageFS',hdr,'vs',layouts,AA,true)
 shadowPipe=pipeline(sc,'shadowFS',null,'shadowVS',layouts,1,true)
 weaponSunPipe=pipeline(sc,'shadowFS',null,'weaponShadowVS',layouts,1,true)
 skyPipe=pipeline(sc,'back',hdr,'full',[],AA,true)
 let wing=module(birds)
 birdPipe=pipeline(wing,'fs',hdr,'vs',[],AA,true)
 let seedBlend={srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'}
 seedPipe=pipeline(module(motes),'fs',hdr,'vs',[],AA,true,{color:seedBlend,alpha:{}})
 rayPipe=pipeline(ra,'march');blurPipe=pipeline(ra,'blur');postPipe=pipeline(ra,'post',fmt)
 karisPipe=pipeline(bl,'karis');downPipe=pipeline(bl,'tent')
 let add={srcFactor:'one',dstFactor:'one'}
 upPipe=pipeline(bl,'tent',hdr,'full',[],1,false,{color:add,alpha:add})
}
function pass(view,z,resolveTarget,load=false){
 return {colorAttachments:view?[{view,resolveTarget,loadOp:load?'load':'clear',storeOp:resolveTarget?'discard':'store'}]:[],
 depthStencilAttachment:z?{view:z,depthClearValue:view?0:1,depthLoadOp:'clear',depthStoreOp:'store'}:undefined}
}
function screen(view,pipe,bg,load){return {desc:pass(view,null,undefined,load),pipe,bg}}
function blitPass(enc,o){
 let p=enc.beginRenderPass(o.desc);p.setPipeline(o.pipe);p.setBindGroup(0,o.bg);p.draw(3);p.end()
}
function resize(){
 for(let t of targets)t.destroy();targets.length=0
 let scale=min(devicePixelRatio,sqrt(pix/(innerWidth*innerHeight)))
 W=canvas.width=max(2,Math.round(innerWidth*scale/2)*2);H=canvas.height=max(2,Math.round(innerHeight*scale/2)*2)
 let z=image(W,H,depth,AA),color=image(W,H)
 mainPass=pass(AA>1?image(W,H,hdr,AA):color,z,AA>1?color:undefined)
 let a=image(W/2,H/2),b=image(W/2,H/2)
 rayPass=screen(a,rayPipe,group(rayPipe,uni,samp,vapourMap,shadow,comp,z))
 blurPass=screen(b,blurPipe,group(blurPipe,null,null,null,null,null,null,a))
 let pyr=[color];bloomPass=[]
 for(let k=1;k<=6;k++){
  let pipe=k===1?karisPipe:downPipe
  pyr.push(image(max(1,W>>k),max(1,H>>k)))
  bloomPass.push(screen(pyr[k],pipe,group(pipe,k===1?uni:null,border,pyr[k-1])))
 }
 for(let k=5;k>0;k--)bloomPass.push(screen(pyr[k],upPipe,group(upPipe,null,border,pyr[k+1]),true))
 postPass=screen(color,postPipe,group(postPipe,uni,border,null,null,null,z,b,color,pyr[1]))
 if(stamp){mainPass.timestampWrites={querySet:query,beginningOfPassWriteIndex:0};postPass.desc.timestampWrites={querySet:query,endOfPassWriteIndex:1}}
 dirty=false
}
function mesh(p,m,n=1,j=0){
 p.setVertexBuffer(0,m.v);p.setIndexBuffer(m.i,'uint32');p.drawIndexed(m.n,n,0,0,j)
}
let visible=0
function sortCells(){
 visible=0
 for(let k=0;k<256;k++){
  let c=cells[k],x=c.x-F[0],z=c.z-F[2],d=x*x+z*z
    if(d>(52*det+12)**2||x*F[5]+z*F[7]<-10-abs(F[6])*46)continue
  let j=visible++;while(j&&ranges[j-1]>d){ranges[j]=ranges[j-1];ord[j]=ord[j-1];j--}
  ranges[j]=d;ord[j]=k
 }
}
function drawCells(p,bake){
 for(let i=0;i<(bake?256:visible);i++){
    let c=cells[bake?i:ord[i]],d=bake?0:ranges[i],lod=d>729?2:d>225?1:0
    if(!bake&&!winter&&c.t)mesh(p,grass[lod],c.t,c.start)
    if(!bake&&!winter&&c.s)mesh(p,stalks[lod],c.s,c.start+c.t)
    if(c.b)mesh(p,rocks[d>300?1:0],c.b,c.start+c.t+c.s)
 }
}
function landscape(enc){
 let p=enc.beginRenderPass(mainPass)
 p.setPipeline(weaponPipe);p.setBindGroup(0,weaponBG)
 p.setVertexBuffer(1,works.u);mesh(p,works)
 p.setVertexBuffer(1,works.far.u);mesh(p,works.far)
 p.setVertexBuffer(1,works.collars.u);mesh(p,works.collars)
 p.setPipeline(solidPipe);p.setBindGroup(0,solidBG);p.setVertexBuffer(1,instances)
  mesh(p,terrain);mesh(p,hills)
 p.setPipeline(scenePipe);p.setBindGroup(0,sceneBG);drawCells(p,false)
 p.setPipeline(skyPipe);p.setBindGroup(0,skyBG);p.draw(3)
  if(hour!==4){p.setPipeline(birdPipe);p.setBindGroup(0,birdBG);p.draw(24,BIRDN)}
  p.setPipeline(seedPipe);p.setBindGroup(0,seedBG);p.draw(6,winter?(LV===2?7200:22000):(LV===2?320:1080))
 p.end()
}
function timestampSlot(){
 let b=dev.createBuffer({size:16,usage:B.COPY_DST|B.MAP_READ})
 let s={b,free:true,done(){
  const t=new BigUint64Array(b.getMappedRange());let n=Number(t[1]-t[0])*1e-6
  if(n>0&&n<10000){ms+=.09*(n-ms);if(hook)hook(n)}
  b.unmap();s.free=true
 }}
 return s
}
function render(){
 if(dirty)resize()
 UB[0]=F[0];UB[1]=F[1];UB[2]=F[2];UB[3]=elapsed
 let rx0=cos(F[3]),rz0=sin(F[3])
 let ux0=-sin(F[3])*sin(F[4]),uy0=cos(F[4]),uz0=cos(F[3])*sin(F[4])
 let cr=cos(camRoll),sr=sin(camRoll)
 UB[4]=rx0*cr+ux0*sr;UB[5]=uy0*sr;UB[6]=rz0*cr+uz0*sr;UB[7]=.37*max(1,W/H)
 UB[8]=ux0*cr-rx0*sr;UB[9]=uy0*cr;UB[10]=uz0*cr-rz0*sr;UB[11]=UB[7]*H/W
 UB[12]=F[5];UB[13]=F[6];UB[14]=F[7];UB[15]=1
 UB[20]=W;UB[21]=H;UB[22]=det;UB[60]=paused?1:0
 dev.queue.writeBuffer(uni,0,UB)
 sortCells()
 let enc=dev.createCommandEncoder()
 if(groundSys){groundSys.update(enc,F[0],F[2],F[8],F[10],lastDt,{winter,hour,flying,paused,pathDist:hillPathDist});if(groundSys.stepPulse)playStep(groundSys.lastKind)}
 landscape(enc)
 blitPass(enc,rayPass);blitPass(enc,blurPass)
 for(let i=0;i<bloomPass.length;i++)blitPass(enc,bloomPass[i])
 postPass.desc.colorAttachments[0].view=ctx.getCurrentTexture().createView()
 blitPass(enc,postPass)
 let slot=stamp&&ring[frameId%ring.length]
 if(slot&&slot.free){
  enc.resolveQuerySet(query,0,2,resolve,0);enc.copyBufferToBuffer(resolve,0,slot.b,0,16)
 }else slot=null
 submitList[0]=enc.finish();dev.queue.submit(submitList)
 if(slot){slot.free=false;slot.b.mapAsync(GPUMapMode.READ).then(slot.done)}
 frameId++
}
function bakeForgeMaps(){
 const size=512,levels=10
 const t=dev.createTexture({size:[size,size,5],format:'rgba8unorm',mipLevelCount:levels,usage:T.TEXTURE_BINDING|T.STORAGE_BINDING})
 compute(forgeGen,[t.createView({dimension:'2d-array',baseMipLevel:0,mipLevelCount:1})],size/8,size/8,5)
 const mipPipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:forgeMip}),entryPoint:'cs'}})
 const enc=dev.createCommandEncoder()
 for(let layer=0;layer<5;layer++){
  for(let m=1,w=size>>1;m<levels;m++,w=max(1,w>>1)){
   const p=enc.beginComputePass()
   p.setPipeline(mipPipe)
   p.setBindGroup(0,group(mipPipe,
    t.createView({dimension:'2d',baseArrayLayer:layer,arrayLayerCount:1,baseMipLevel:m-1,mipLevelCount:1}),
    t.createView({dimension:'2d',baseArrayLayer:layer,arrayLayerCount:1,baseMipLevel:m,mipLevelCount:1})))
   p.dispatchWorkgroups(max(1,Math.ceil(w/8)),max(1,Math.ceil(w/8)),1)
   p.end()
  }
 }
 dev.queue.submit([enc.finish()])
 return t.createView({dimension:'2d-array'})
}
function hillPathDist(x,z){
 const seg=(ax,az,bx,bz)=>{const px=x-ax,pz=z-az,dx=bx-ax,dz=bz-az,h=clamp((px*dx+pz*dz)/(dx*dx+dz*dz+1e-6),0,1);return hypot(px-dx*h,pz-dz*h)}
 return min(seg(15,16,6.5,8.5),seg(6.5,8.5,.2,3.2),seg(.2,3.2,-4.4,0))
}
async function bake(){
 let b=dev.createBuffer({size:N*4,usage:B.STORAGE|B.COPY_SRC}),g=dev.createBuffer({size:N*4,usage:B.MAP_READ|B.COPY_DST})
 let shape=buffer(new Float32Array(spine),B.STORAGE)
 compute(density,[b,shape],NX/4,NY/4,NZ/4)
 let enc=dev.createCommandEncoder();enc.copyBufferToBuffer(b,0,g,0,N*4);dev.queue.submit([enc.finish()])
 await g.mapAsync(GPUMapMode.READ);b.destroy();shape.destroy()
 makeWorld(new Float32Array(g.getMappedRange()));g.unmap();g.destroy()
 tex=image(1024,1024,'rgba8unorm',1,true,T.STORAGE_BINDING)
 compute(detail,[tex],128,128)
 forgeTex=bakeForgeMaps()
 groundSys=createGroundSystem(dev,LV)
 weaponShadow=image(SHADOW,SHADOW,depth,1,true)
 shadow=image(SHADOW_WIDE,SHADOW_WIDE,depth,1,true)
 dev.queue.writeBuffer(uni,0,UB)
 let gas=dev.createTexture({size:[128,128,128],dimension:'3d',format:'rgba8unorm',usage:T.TEXTURE_BINDING|T.STORAGE_BINDING})
 vapourMap=gas.createView()
 compute(vapour,[vapourMap],32,32,32)
 let iblTex=dev.createTexture({size:[IBL_SIZE,IBL_SIZE,6],format:hdr,mipLevelCount:5,usage:T.TEXTURE_BINDING|T.STORAGE_BINDING})
 iblView=iblTex.createView({dimension:'cube'})
 let iblMip0Read=iblTex.createView({dimension:'cube',baseMipLevel:0,mipLevelCount:1})
 iblBakePipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:iblSkyBake.replaceAll('CLOUDN','16')}),entryPoint:'cs'}})
 iblBakeBG=group(iblBakePipe,uni,samp,null,null,null,null,null,null,vapourMap,iblTex.createView({dimension:'2d-array',baseMipLevel:0,mipLevelCount:1,baseArrayLayer:0,arrayLayerCount:6}))
 iblPrefPipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:iblPrefilter.replace('IBLSAMP',LV===2?'16u':'32u')}),entryPoint:'cs'}})
 iblPrefSteps=[]
 for(let m=1;m<5;m++){
  let w=IBL_SIZE>>m
  let pb=buffer(new Float32Array([m/4,w,0,0]),B.UNIFORM)
  iblPrefSteps.push({w,bg:group(iblPrefPipe,pb,samp,iblMip0Read,iblTex.createView({dimension:'2d-array',baseMipLevel:m,mipLevelCount:1,baseArrayLayer:0,arrayLayerCount:6}))})
 }
 sunPass=pass(null,shadow);sunBG=group(shadowPipe,uni)
 weaponSunPass=pass(null,weaponShadow);weaponSunBG=group(weaponSunPipe,uni)
 bakeLight()
 weaponBG=group(weaponPipe,uni,samp,tex,shadow,comp,ambient,contacts,weaponShadow,null,forgeTex,groundSys.grainView,groundSys.bedView,groundSys.uni,iblView)
 solidBG=group(solidPipe,uni,samp,tex,shadow,comp,ambient,contacts,weaponShadow,null,null,groundSys.grainView,groundSys.bedView,groundSys.uni,iblView)
 sceneBG=group(scenePipe,uni,samp,tex,shadow,comp,ambient,contacts,weaponShadow,null,null,groundSys.grainView,groundSys.bedView,groundSys.uni,iblView)
 skyBG=group(skyPipe,uni,samp,null,null,null,null,null,null,vapourMap)
 birdBG=group(birdPipe,uni);seedBG=group(seedPipe,uni)
}
function bakeLight(){
 dev.queue.writeBuffer(uni,0,UB)
 let enc=dev.createCommandEncoder()
 {
  let cp=enc.beginComputePass()
  cp.setPipeline(iblBakePipe);cp.setBindGroup(0,iblBakeBG)
  cp.dispatchWorkgroups(IBL_SIZE>>3,IBL_SIZE>>3,6)
  cp.setPipeline(iblPrefPipe)
  for(let i=0;i<iblPrefSteps.length;i++){
   let s=iblPrefSteps[i],wg=max(1,s.w>>3)
   cp.setBindGroup(0,s.bg);cp.dispatchWorkgroups(wg,wg,6)
  }
  cp.end()
 }
 for(let [sp,pipe,bg] of [[weaponSunPass,weaponSunPipe,weaponSunBG],[sunPass,shadowPipe,sunBG]]){
  let p=enc.beginRenderPass(sp)
  p.setPipeline(pipe);p.setBindGroup(0,bg)
  p.setVertexBuffer(1,instances)
  mesh(p,terrain)
  mesh(p,works);mesh(p,works.far)
  if(!LV)drawCells(p,true)
  p.end()
 }
 dev.queue.submit([enc.finish()])
}
function aim(x,y,z,a,b,c){
 F[0]=x;F[1]=y;F[2]=z;F[3]=Math.atan2(a-x,z-c);F[4]=Math.atan2(b-y,hypot(a-x,c-z))
 F[8]=F[9]=F[10]=0
}
function pose(n){$('views').value=n;flying=bench=false;aim(...POSES[n]);camRoll=0;prevYaw=F[3];if(groundSys)groundSys.clear()}
function collide(){
  let x=F[0]=clamp(F[0],-46,46),y=F[1]=clamp(F[1],-12,36),z=F[2]=clamp(F[2],-46,46)
 for(let j=0;j<obstacles.length;j++){
  let a=obstacles[j],dx=x-a[0],dz=z-a[1],r=a[2]+.48
  if(y>a[3]+.55||y<a[4]||abs(dx)>r||abs(dz)>r)continue
  let len=hypot(dx,dz)
  if(len<r){
   if(F[9]<0&&y>a[3]+.23)y=F[1]=a[3]+.55
   else{x=F[0]=a[0]+dx*r/(len||1);z=F[2]=a[1]+dz*r/(len||1)}
  }
 }
 let d=dist(x,y,z)
 if(d<.56){
  let a=dist(x+.24,y,z)-dist(x-.24,y,z),b=dist(x,y+.24,z)-dist(x,y-.24,z),c=dist(x,y,z+.24)-dist(x,y,z-.24)
  let s=(.56-d)/(hypot(a,b,c)||1)
  F[0]+=s*a;F[1]=max(-12,y+s*b);F[2]+=s*c
 }
}
function move(dt){
 let y0=F[3],rollTarget=0
 if(flying&&!paused){
 flyTime+=dt
 let t=flyTime%60
 aim(spline(t,0),spline(t,1),spline(t,2),spline(t,3),spline(t,4),spline(t,5))
 let dyaw=Math.atan2(sin(F[3]-y0),cos(F[3]-y0))/max(dt,.008)
 rollTarget=clamp(-dyaw*.28*max(0,cos(F[4])),-.22,.22)
 }else if(!paused){
    let v=keys.ShiftLeft?13:4.2,x=(keys.KeyD|0)-(keys.KeyA|0)+F[11],z=(keys.KeyW|0)-(keys.KeyS|0)+F[12],u=(keys.Space||keys.KeyE?1:0)-(keys.KeyQ|0)
 let a=1-exp(-13*dt)
 F[8]=mix(F[8],v*(F[5]*z+cos(F[3])*x),a)
 F[9]=mix(F[9],v*u,a)
 F[10]=mix(F[10],v*(F[7]*z+sin(F[3])*x),a)
 let k=max(1,Math.ceil(dt*hypot(F[8],F[9],F[10])/.28))
 for(let i=0;i<k;i++){
 F[0]+=F[8]*dt/k;F[1]+=F[9]*dt/k;F[2]+=F[10]*dt/k
 collide()
 }
 rollTarget=clamp(-x*.032,-.04,.04)
 }
 camRoll=mix(camRoll,rollTarget,1-exp(-(flying?4.5:6)*max(dt,.001)))
 F[5]=sin(F[3])*cos(F[4]);F[6]=sin(F[4]);F[7]=-cos(F[3])*cos(F[4])
}
function tune(){
 if(bench)return
 let prevPix=pix
 if(ms>budget*1.05){
 if(pix>PIXMIN)pix=max(PIXMIN,pix*.8)
 else det=max(.4,det-.08)
 }else if(ms<budget*.71){
 if(det<1)det=min(1,det+.08)
 else if(pix<maxPix)pix=min(maxPix,pix*1.12)
 }
 if(pix!==prevPix)dirty=true
}
function frame(now){
 let dt=last?(now-last)*.001:.016;last=now;lastDt=min(.06,dt)
 dtAvg+=.06*(dt*1000-dtAvg)
 if(!stamp){ms=dtAvg;if(hook)hook(dt*1000)}
 let step=min(dt,.1)
 elapsed+=step
 move(flying?dt:min(.06,dt));render()
 if(++count>=60){count=0;tune()}
 requestAnimationFrame(frame)
}
function pause(){
 paused=true;menu.hidden=false;$('enter').textContent='Resume'
 if(document.pointerLockElement)document.exitPointerLock()
 for(let k in keys)keys[k]=0
 F[11]=F[12]=0
}
function look(x,y){F[3]+=x*.0025;F[4]=clamp(F[4]-y*.0025,-1.48,1.48)}
function controls(){
  $('season').value=seasons[+winter]
  $('season').onchange=e=>setSeason(e.target.value==='winter')
  setHour(hour)
  $('hour').onchange=e=>setHour(hours.indexOf(e.target.value))
 $('quality').value=LV;$('quality').onchange=e=>changeLevel(+e.target.value)
 const tourToggle=()=>{flying=!flying;if(flying){flyTime=0;prevYaw=F[3]}else camRoll=0;bench=false}
 $('tour').onclick=tourToggle
 $('enter').onclick=()=>{
 if(!ready)return
 paused=false;menu.hidden=true
 if(!mob)canvas.requestPointerLock()?.catch(()=>{})
 audioStart()
 }
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&!mob&&!paused&&!tuneOpen)pause()})
 addEventListener('keydown',e=>{
 if(e.repeat)return
 keys[e.code]=1
 if(e.code==='Escape'){if(tuneOpen){tuneOpen=false;$('tune').hidden=true}if(!paused)pause()}
 if(e.code==='KeyT'&&ready)setSeason(!winter)
 if(e.code==='KeyV'&&ready)setHour((hour+1)%hours.length)
 if(e.code==='KeyM')mute()
 if(e.code==='KeyH'){$('hud').hidden=show;show=!show}
 if(e.code==='KeyG'){tuneOpen=!tuneOpen;$('tune').hidden=!tuneOpen;if(tuneOpen&&document.pointerLockElement)document.exitPointerLock()}
 if(e.code==='KeyF'&&!paused)tourToggle()
 if(+e.key>=1&&+e.key<=6)pose(+e.key-1)
 })
 addEventListener('keyup',e=>keys[e.code]=0)
 addEventListener('mousemove',e=>{if(document.pointerLockElement&&!paused)look(e.movementX,e.movementY)})
 addEventListener('resize',()=>dirty=true)
 let left=-1,right=-1,lx,ly,rx,ry
 canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId)
 if(e.clientX<innerWidth*.44&&mob){left=e.pointerId;lx=e.clientX;ly=e.clientY}
 else{right=e.pointerId;rx=e.clientX;ry=e.clientY}
 }
 canvas.onpointermove=e=>{
 if(e.pointerId===left){F[11]=clamp((e.clientX-lx)/50,-1,1);F[12]=clamp((ly-e.clientY)/50,-1,1)}
 if(e.pointerId===right&&!document.pointerLockElement){look((e.clientX-rx)*1.7,(e.clientY-ry)*1.7);rx=e.clientX;ry=e.clientY}
 }
 canvas.onpointerup=canvas.onpointercancel=e=>{if(e.pointerId===left){left=-1;F[11]=F[12]=0}if(e.pointerId===right)right=-1}
 $('views').onchange=e=>pose(+e.target.value);$('pause').onclick=pause;$('sound').onclick=mute
 const tuneSliders=[['tExp','exp'],['tBloom','bloom'],['tCont','cont'],['tSat','sat'],['tCel','cel'],['tLift','lift'],['tCloud','cloud'],['tFog','fog']]
 const presetBtns={def:$('pDef'),dark:$('pDark'),paint:$('pPaint'),bliz:$('pBliz')}
 function refreshTuneUI(active){
  for(const [id,k] of tuneSliders){$(id).value=TUNE[k];$(id+'Val').textContent=TUNE[k].toFixed(2)}
  $('tTM').textContent=toneMap?'Tone: ACES':'Tone: AgX'
  for(const k in presetBtns)presetBtns[k].classList.toggle('on',k===active)
 }
 function applyPreset(name){
  const p=tunePresets[name];if(!p)return
  for(const [,k] of tuneSliders)TUNE[k]=p[k]
  toneMap=p.tm;syncTune();refreshTuneUI(name)
 }
 for(const [id,k] of tuneSliders){
  $(id).oninput=e=>{TUNE[k]=+e.target.value;$(id+'Val').textContent=TUNE[k].toFixed(2);syncTune();for(const pk in presetBtns)presetBtns[pk].classList.remove('on')}
 }
 for(const k in presetBtns)presetBtns[k].onclick=()=>applyPreset(k)
 $('tTM').onclick=()=>{toneMap=toneMap?0:1;syncTune();$('tTM').textContent=toneMap?'Tone: ACES':'Tone: AgX'}
 $('tCopy').onclick=()=>{
  const txt=JSON.stringify({...TUNE,tonemap:toneMap?'aces':'agx'},null,2)
  const done=()=>{$('tCopy').textContent='Copied';setTimeout(()=>$('tCopy').textContent='Copy JSON',1200)}
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(txt).then(done,done);else done()
 }
 refreshTuneUI('def')
 setInterval(()=>{
  if(show&&!bench)$('hud').textContent=hourName()+'  '+seasonName()+'  '+adapterName+' LV '+LV+'  '+W+' x '+H+'  '+ms.toFixed(2)+' ms  '+Math.round(1000/dtAvg)+' fps  '+F[0].toFixed(1)+', '+F[1].toFixed(1)+', '+F[2].toFixed(1)
 },350)
}
async function start(){
 if(!navigator.gpu)throw Error('This browser needs WebGPU.')
 let adapter=await navigator.gpu.requestAdapter()
 if(!adapter)throw Error('The browser cannot find a WebGPU adapter.')
 adapterName=adapter.info.description||adapter.info.vendor+' '+adapter.info.architecture
 stamp=adapter.features.has('timestamp-query')
 dev=await adapter.requestDevice({requiredFeatures:stamp?['timestamp-query']:[]})
 dev.lost.then(info=>{if(info.reason==='destroyed')return
 if(LV<2)changeLevel(LV+1);else{pause();$('state').textContent='The device stopped. Reload this page.'}})
 dev.addEventListener('uncapturederror',e=>console.error(e.error.message))
 ctx=canvas.getContext('webgpu');fmt=navigator.gpu.getPreferredCanvasFormat()
 ctx.configure({device:dev,format:fmt,alphaMode:'opaque'})
 uni=buffer(UB,B.UNIFORM)
 samp=dev.createSampler({minFilter:'linear',magFilter:'linear',mipmapFilter:'linear',addressModeU:'repeat',addressModeV:'repeat',addressModeW:'repeat'})
 border=dev.createSampler({minFilter:'linear',magFilter:'linear'})
 comp=dev.createSampler({compare:'less-equal',magFilter:'linear',minFilter:'linear'})
 if(stamp){query=dev.createQuerySet({type:'timestamp',count:2})
 resolve=dev.createBuffer({size:256,usage:B.QUERY_RESOLVE|B.COPY_SRC});ring=Array.from({length:10},timestampSlot)}
 controls();pose(0);pipelines();await bake()
 ready=true;$('season').disabled=false;$('hour').disabled=false;$('enter').disabled=false;$('state').textContent='';requestAnimationFrame(frame)
 setTimeout(()=>{if(frameId)clearLoad()},15000);setInterval(()=>{if(!bench)persist()},12000)
}
