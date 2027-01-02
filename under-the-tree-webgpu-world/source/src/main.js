const F=new Float64Array(32),UB=new Float32Array(72),keys=Object.create(null)
const B=GPUBufferUsage,T=GPUTextureUsage,hdr='rgba16float',depth='depth32float'
let dev,ctx,fmt,stamp,solidPipe,solidBG,scenePipe,skyPipe,shadowPipe,closeSunPipe,rayPipe,blurPipe,postPipe,karisPipe,downPipe,upPipe
let terrain,farHills,valley,works,giantTree,cells,instances,ambient,rampart,cities,vapourMap,groundSys,worldDensity
let uni,tex,shadow,closeShadow,samp,comp,border,sceneBG,skyBG
let mainPass,rayPass,blurPass,postPass,bloomPass,query,resolve,ring,adapterName
let W,H,dirty=true,paused=true,ready=false,flying=false,bench=false,flyTime=0,hook=null,show=false,viewIdx=0,tuning=false,copyTimer=0,camRoll=0,fovBoost=0
let last=0,lastDt=.016,ms=16,dtAvg=16,count=0,elapsed=0,frameId=0
const gSurf={kind:'grass',wet:.16,hard:false,depth:.38,rim:.24,wear:.52},gOpts={flying:false,paused:true,surface:gSurf}
const grass=[],stalks=[],rocks=[],targets=[],chapterTargets=[],submitList=[null],ord=new Uint16Array(256),ranges=new Float32Array(256)
let flightPipe,flightBG,burstPipe,burstBG,sunPass,sunBG,closeSunPass,closeSunBG,seedPipe,seedBG,iblView,iblBakePipe,iblBakeBG,iblPrefPipe,iblPrefSteps,toneMap=params.get('tonemap')==='aces'?1:0
const sceneFactories=Object.create(null),sceneCache=Object.create(null),scenePending=Object.create(null)
let activeScene=null,activeGeo=null,chapterGen=0,trackBuffers=null
window.__uttScene=(id,factory)=>{
 sceneFactories[id]=factory
 if(scenePending[id]){const fn=scenePending[id];delete scenePending[id];fn(factory)}
}
function sceneApi(){
 return {
  chapters,heights,LV,THIN,B,T,PI,tau,
  sin,cos,abs,min,max,sqrt,exp,floor,hypot,mix,clamp,
  rseed,rand,hash,noise,fbm,sub,cross,
  Mesh,upload,buffer,ground,fhLevel,rotMeshY,avenueX,
  townX,townZ,districtR,districtH,roseH,sinaR,roseR,mariaR,mariaZ,
  canalX,canalW,bridges,arcR,offsetZ,arcZ,halfArc,filletR,legLen,arcLen,filletLen,canalAngle,uDist,
  roof,car,leaf,spire,towerBody,townLot,keep,trost,headstone,daylightBirds,
  obstacles,nearPose,nearFly,turn,makeTour
 }
}
const scenePromises=Object.create(null)
function loadScene(id){
 if(sceneCache[id])return Promise.resolve(sceneCache[id])
 if(scenePromises[id])return scenePromises[id]
 const p=new Promise((resolve,reject)=>{
  scenePending[id]=resolve
  const s=document.createElement('script')
  s.setAttribute('src','scenes/'+id+'.js')
  s.onload=()=>{
   if(sceneFactories[id]){if(scenePending[id]){delete scenePending[id];resolve(sceneFactories[id])}}
   else{delete scenePending[id];reject(Error('Scene '+id+' did not register.'))}
  }
  s.onerror=()=>{delete scenePending[id];reject(Error('Failed to load scene '+id+'.'))}
  document.head.appendChild(s)
 }).then(factory=>{const scene=factory(sceneApi());sceneCache[id]=scene;delete scenePromises[id];return scene})
 scenePromises[id]=p
 return p
}
function prefetchScenes(){
 for(const id of chapters)if(!sceneCache[id]&&!scenePromises[id])loadScene(id).catch(()=>{})
}
const tuneSliders=[['tExp','exp'],['tBloom','bloom'],['tCel','cel'],['tLift','lift'],['tSSS','sss'],['tFog','fog'],['tCloud','cloud'],['tSat','sat']]
const tunePresets={
 ghi:{exp:1.06,bloom:.85,cel:.78,lift:.32,sss:1.45,fog:.95,cloud:.85,sat:1.18,tm:0},
 gold:{exp:1.08,bloom:1.45,cel:.25,lift:.14,sss:1.30,fog:1.35,cloud:.50,sat:1.12,tm:0},
 war:{exp:.86,bloom:1.35,cel:.15,lift:.04,sss:.65,fog:1.75,cloud:.80,sat:.88,tm:0}
}
const TUNE={exp:1,bloom:1,cel:.55,lift:.22,sss:1,fog:1,cloud:.60,sat:1}
function syncTune(){
 UB[63]=toneMap;UB[64]=TUNE.exp;UB[65]=TUNE.bloom;UB[66]=TUNE.sat;UB[67]=TUNE.sss
 UB[68]=TUNE.cel;UB[69]=TUNE.lift;UB[70]=TUNE.cloud;UB[71]=TUNE.fog
}
function refreshTuneUI(active){
 for(const [id,k] of tuneSliders){if($(id)){$(id).value=TUNE[k];$(id+'Val').textContent=TUNE[k].toFixed(2)}}
 if($('tTM'))$('tTM').textContent=toneMap?'Tone: ACES':'Tone: AgX'
 for(const [k,id] of [['def','pDef'],['ghi','pGhi'],['gold','pGold'],['war','pWar']])if($(id))$(id).classList.toggle('on',k===active)
}
function resetTune(keepTM){
 const s=activeScene?activeScene.style:[.55,.22,.60]
 TUNE.exp=TUNE.bloom=TUNE.sss=TUNE.fog=TUNE.sat=1;TUNE.cel=s[0];TUNE.lift=s[1];TUNE.cloud=s[2]
 if(!keepTM)toneMap=0
 syncTune();refreshTuneUI('def')
}
function runIbl(enc){
 let cp=enc.beginComputePass()
 cp.setPipeline(iblBakePipe);cp.setBindGroup(0,iblBakeBG);cp.dispatchWorkgroups(IBL_SIZE>>3,IBL_SIZE>>3,6)
 cp.setPipeline(iblPrefPipe)
 for(let i=0;i<iblPrefSteps.length;i++){let s=iblPrefSteps[i],wg=max(1,s.w>>3);cp.setBindGroup(0,s.bg);cp.dispatchWorkgroups(wg,wg,6)}
 cp.end()
}
function toggleTune(){
 let el=$('tune');if(!el)return
 let open=el.hidden
 el.hidden=!open;tuning=open
 if($('tuneBtn'))$('tuneBtn').setAttribute('aria-expanded',String(open))
 if(open&&document.pointerLockElement)document.exitPointerLock()
 else if(!open&&!paused&&!mob)canvas.requestPointerLock()?.catch(()=>{})
}
function syncViews(forIndex){
 const idx=forIndex===undefined?chapter:forIndex
 const sel=$('views'),labels=forIndex===undefined&&activeScene&&activeScene.index===idx?activeScene.views.map(v=>v[0]):VIEW_LABELS[idx]
 sel.innerHTML=''
 for(let i=0;i<labels.length;i++){
  let o=document.createElement('option');o.value=i;o.textContent=labels[i];sel.appendChild(o)
 }
 sel.value=viewIdx
}
function destroyChapter(){
 if(activeGeo){
  if(activeGeo.destroy)activeGeo.destroy()
  if(activeGeo._buffers){for(let b of activeGeo._buffers)b.destroy();activeGeo._buffers.length=0}
  activeGeo=null
 }
 for(let t of chapterTargets)t.destroy()
 chapterTargets.length=0
}
function buildChapterPipelines(scene){
 const module=code=>dev.createShaderModule({code:'diagnostic(off, derivative_uniformity);\n'+code})
 const sc=module((sharedCoreWGSL+'\n'+scene.wgsl).replaceAll('PCF',String(LV!==2)).replaceAll('CLOUDN',String(CLOUDN)))
 solidPipe=pipeline(sc,'fs',hdr,'vs',layouts,AA,true)
 scenePipe=pipeline(sc,'foliageFS',hdr,'vs',layouts,AA,true)
 shadowPipe=pipeline(sc,'shadowFS',null,'shadowVS',layouts,1,true)
 closeSunPipe=pipeline(sc,'shadowFS',null,'closeShadowVS',layouts,1,true)
 skyPipe=pipeline(sc,'back',hdr,'full',[],AA,true)
 if(groundSys){
  sunBG=group(shadowPipe,uni)
  closeSunBG=group(closeSunPipe,uni)
  solidBG=group(solidPipe,uni,samp,tex,shadow,comp,ambient,null,closeShadow,null,null,groundSys.grainView,groundSys.bedView,groundSys.uni,iblView)
  sceneBG=group(scenePipe,uni,samp,tex,shadow,comp,ambient,null,closeShadow,null,null,groundSys.grainView,groundSys.bedView,groundSys.uni,iblView)
  skyBG=group(skyPipe,uni,samp,null,null,null,null,null,null,vapourMap)
 }
}
function applyLighting(scene){
 const c=scene.lightSet,az=c[0]*PI/180,el=c[1]*PI/180
 UB.set([sin(az)*cos(el),sin(el),-cos(az)*cos(el)],16)
 UB[23]=c[30]
 for(let k=0;k<8;k++)UB.set(c.slice(2+3*k,5+3*k),24+k*4)
 UB.set(c.slice(26,30),56)
 UB[61]=scene.index
 UB[62]=scene.height/20
}
async function setChapter(index,initial=false){
 const prevView=activeScene?activeScene.views[viewIdx]:null
 const atPrevPose=ready&&!flying&&prevView&&F[0]===prevView[1]&&F[1]===prevView[2]&&F[2]===prevView[3]
 $('chapter').value=chapters[index]
 syncViews(index)
 if(ready&&override<0)storage('underTreeChapter',chapters[index])
 const gen=++chapterGen
 const scene=await loadScene(chapters[index])
 if(gen!==chapterGen)return
 chapter=index
 if(groundSys)groundSys.clear()
 activeScene=scene
 if(initial||atPrevPose)aim(...scene.views[viewIdx].slice(1))
 syncViews()
 applyLighting(scene)
 resetTune(true)
 if(worldDensity){
  destroyChapter()
  obstacles.length=0
  buildChapterPipelines(scene)
  const chBufs=[]
  trackBuffers=chBufs
  let geo
  try{geo=scene.buildGeometry(worldDensity)}finally{trackBuffers=null}
  geo._buffers=chBufs
  activeGeo=geo
  bakeLight()
 }
}
function buffer(a,usage){
 let b=dev.createBuffer({size:a.byteLength,usage:usage|B.COPY_DST});dev.queue.writeBuffer(b,0,a)
 if(trackBuffers)trackBuffers.push(b)
 return b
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
function pipeline(module,fs,format=hdr,vs='full',buffers=[],aa=1,testing=false,blend){
 let sh=fs==='shadowFS'
 return dev.createRenderPipeline({layout:'auto',vertex:{module,entryPoint:vs,buffers},
 fragment:{module,entryPoint:fs,targets:format?[{format,blend}]:[]},
 multisample:{count:aa,alphaToCoverageEnabled:aa>1&&fs==='foliageFS'},
 depthStencil:testing?{format:depth,depthCompare:sh?'less':'greater-equal',depthWriteEnabled:!blend&&vs!=='full'}:undefined})
}
function pipelines(){
 const module=code=>dev.createShaderModule({code:'diagnostic(off, derivative_uniformity);\n'+code})
 let bl=module(blit)
 let ra=module(rays.replace('DEPTH',AA>1?'texture_depth_multisampled_2d':'texture_depth_2d').replace('NSTEPS',RAYN).replace('STEPS',RAYN+'.'))
 let seedBlend={srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'}
 const air=module(airborne)
 flightPipe=pipeline(air,'fs',hdr,'vs',layouts,AA,true)
 burstPipe=pipeline(air,'fs',hdr,'vs',layouts,AA,true,{color:seedBlend,alpha:{}})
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
    if(!bake&&c.t)mesh(p,grass[lod],c.t,c.start)
    if(!bake&&chapter<2&&c.s>=(chapter?8:1))mesh(p,stalks[lod],chapter?c.s>>3:c.s,c.start+c.t)
    if(c.b&&chapter!==2)mesh(p,rocks[d>300?1:0],c.b,c.start+c.t+c.s)
 }
}
function scenery(p,bake=false){
 const geo=typeof activeGeo!=='undefined'&&activeGeo?activeGeo:null
 const hero=chapter===4?(geo?geo.giantTree:giantTree):works
 const wallMesh=geo?geo.rampart:rampart
 const city=geo?geo.city:(cities&&cities[chapter])
 if(hero)mesh(p,hero)
 mesh(p,terrain)
 mesh(p,valley)
 if(!chapter&&wallMesh)mesh(p,wallMesh)
 if(city){
  mesh(p,city)
  if(city.blocks)for(let i=0;i<city.blocks.length;i++){
   const block=city.blocks[i]
   if(!bake){
    const x=block.x-F[0],z=block.z-F[2],y=(block.outer?8:45)-F[1]
    const depth=x*F[5]+y*F[6]+z*F[7],margin=block.outer?105:180
    if(depth< -margin||abs(x*UB[4]+z*UB[6])>depth*UB[7]+margin||
       abs(x*UB[8]+y*UB[9]+z*UB[10])>depth*UB[11]+margin)continue
    if(!chapter&&block.outer&&F[1]<38&&F[2]>-170)continue
   }
   mesh(p,block.mesh)
  }
 }
}
function landscape(enc){
 let p=enc.beginRenderPass(mainPass)
 p.setPipeline(solidPipe);p.setBindGroup(0,solidBG);p.setVertexBuffer(1,instances)
  scenery(p);mesh(p,farHills)
 p.setPipeline(scenePipe);p.setBindGroup(0,sceneBG);drawCells(p,false)
 p.setPipeline(skyPipe);p.setBindGroup(0,skyBG);p.draw(3)
 const geo=typeof activeGeo!=='undefined'&&activeGeo?activeGeo:null
 let air=geo?geo.flight:(cities&&cities[chapter]&&cities[chapter].flight)
 if(air){
  p.setPipeline(flightPipe);p.setBindGroup(0,flightBG);p.setVertexBuffer(1,air.lanes)
  if(chapter!==3)mesh(p,air.model,air.count)
  else{
   p.setVertexBuffer(0,air.model.v);p.setIndexBuffer(air.model.i,'uint32')
   p.drawIndexed(air.solid,air.count)
   p.setPipeline(burstPipe);p.setBindGroup(0,burstBG)
   p.drawIndexed(air.model.n-air.solid,air.count,air.solid)
  }
 }
 p.setPipeline(seedPipe);p.setBindGroup(0,seedBG);p.draw(6,chapter===3?3800:480)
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
 if(!solidPipe||!activeGeo)return
 if(dirty)resize()
 UB[0]=F[0];UB[1]=F[1];UB[2]=F[2];UB[3]=elapsed
 let cr=cos(camRoll),sr=sin(camRoll),r0x=cos(F[3]),r0z=sin(F[3])
 let u0x=-sin(F[3])*sin(F[4]),u0y=cos(F[4]),u0z=cos(F[3])*sin(F[4])
 UB[4]=r0x*cr+u0x*sr;UB[5]=u0y*sr;UB[6]=r0z*cr+u0z*sr
 UB[7]=(.37+fovBoost+(chapter?0:.095*clamp((F[1]-240)/600)))*max(1,W/H)
 UB[8]=u0x*cr-r0x*sr;UB[9]=u0y*cr;UB[10]=u0z*cr-r0z*sr;UB[11]=UB[7]*H/W
 UB[12]=F[5];UB[13]=F[6];UB[14]=F[7];UB[15]=1
 UB[20]=W;UB[21]=H;UB[22]=det;UB[60]=paused?1:0
 dev.queue.writeBuffer(uni,0,UB)
 sortCells()
 let enc=dev.createCommandEncoder()
 if(groundSys){
  const inCanal=chapter===0&&abs(F[0]+96)<24,hardSurf=(chapter===0&&F[2]<-170)||chapter===4
  gSurf.kind=inCanal?'mud':hardSurf?'stone':'grass'
  gSurf.wet=inCanal?.62:chapter===4?.34:chapter===3?.24:.16
  gSurf.hard=hardSurf;gSurf.depth=hardSurf?0:inCanal?.52:.36;gSurf.rim=hardSurf?0:.24;gSurf.wear=hardSurf?.32:.55
  gOpts.flying=flying;gOpts.paused=paused
  groundSys.update(enc,F[0],F[2],F[8],F[10],lastDt,gOpts)
 }
 landscape(enc)
 if(activeScene&&activeScene.extraPasses){
  for(let ep of activeScene.extraPasses)ep(enc,{W,H,mainPass,uni})
 }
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
async function bake(){
 let b=dev.createBuffer({size:N*4,usage:B.STORAGE|B.COPY_SRC}),g=dev.createBuffer({size:N*4,usage:B.MAP_READ|B.COPY_DST})
 let shape=buffer(new Float32Array(spine),B.STORAGE)
 compute(density,[b,shape],NX/4,NY/4,NZ/4)
 let enc=dev.createCommandEncoder();enc.copyBufferToBuffer(b,0,g,0,N*4);dev.queue.submit([enc.finish()])
 await g.mapAsync(GPUMapMode.READ);b.destroy();shape.destroy()
 worldDensity=new Float32Array(g.getMappedRange().slice(0))
 g.unmap();g.destroy()
 makeWorld(worldDensity)
 tex=image(1024,1024,'rgba8unorm',1,true,T.STORAGE_BINDING)
 compute(detail,[tex],128,128)
 groundSys=createGroundSystem(dev,LV)

 closeShadow=image(SHADOW,SHADOW,depth,1,true)
 shadow=image(SHADOW_WIDE,SHADOW_WIDE,depth,1,true)
 dev.queue.writeBuffer(uni,0,UB)
 let gas=dev.createTexture({size:[128,128,128],dimension:'3d',format:'rgba8unorm',usage:T.TEXTURE_BINDING|T.STORAGE_BINDING})
 vapourMap=gas.createView()
 compute(vapour,[vapourMap],32,32,32)
 let iblTex=dev.createTexture({size:[IBL_SIZE,IBL_SIZE,6],format:hdr,mipLevelCount:5,usage:T.TEXTURE_BINDING|T.STORAGE_BINDING})
 iblView=iblTex.createView({dimension:'cube'})
 let iblMip0=iblTex.createView({dimension:'cube',baseMipLevel:0,mipLevelCount:1})
 iblBakePipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:iblSkyBake.replaceAll('CLOUDN','16')}),entryPoint:'cs'}})
 iblBakeBG=group(iblBakePipe,uni,samp,null,null,null,null,null,null,vapourMap,iblTex.createView({dimension:'2d-array',baseMipLevel:0,mipLevelCount:1,baseArrayLayer:0,arrayLayerCount:6}))
 iblPrefPipe=dev.createComputePipeline({layout:'auto',compute:{module:dev.createShaderModule({code:iblPrefilter.replace('IBLSAMP',LV===2?'16u':'32u')}),entryPoint:'cs'}})
 iblPrefSteps=[]
 for(let m=1;m<5;m++){
  let w=IBL_SIZE>>m
  let pb=buffer(new Float32Array([m/4,w,0,0]),B.UNIFORM)
  iblPrefSteps.push({w,bg:group(iblPrefPipe,pb,samp,iblMip0,iblTex.createView({dimension:'2d-array',baseMipLevel:m,mipLevelCount:1,baseArrayLayer:0,arrayLayerCount:6}))})
 }
 sunPass=pass(null,shadow)
 closeSunPass=pass(null,closeShadow)
 flightBG=group(flightPipe,uni);burstBG=group(burstPipe,uni)
 seedBG=group(seedPipe,uni)
 await setChapter(chapter,true)
}
function bakeLight(){
 dev.queue.writeBuffer(uni,0,UB)
 let enc=dev.createCommandEncoder()
 runIbl(enc)
 for(let [sp,pipe,bg] of [[closeSunPass,closeSunPipe,closeSunBG],[sunPass,shadowPipe,sunBG]]){
  let p=enc.beginRenderPass(sp)
  p.setPipeline(pipe);p.setBindGroup(0,bg)
  p.setVertexBuffer(1,instances)
  scenery(p,true)
  if(!LV)drawCells(p,true)
  p.end()
 }
 dev.queue.submit([enc.finish()])
}
function aim(x,y,z,a,b,c){
 F[0]=x;F[1]=y;F[2]=z;F[3]=Math.atan2(a-x,z-c);F[4]=Math.atan2(b-y,hypot(a-x,c-z))
 F[8]=F[9]=F[10]=0
}
function pose(n){
 viewIdx=n;$('views').value=n;flying=bench=false;camRoll=fovBoost=0
 if(activeScene)aim(...activeScene.views[n].slice(1))
 if(groundSys)groundSys.clear()
}
function collide(){
  let x=F[0]=clamp(F[0],-900,900),y=F[1]=clamp(F[1],.56,chapter?450:2000),z=F[2]=clamp(F[2],-1250,260)
 for(let j=0;j<obstacles.length;j++){
  let a=obstacles[j],dx=x-a[0],dz=z-a[1],r=a[2]+.48
  if(chapter!==a[5]||y>a[3]+.55||y<a[4]||abs(dx)>r||abs(dz)>r)continue
  let len=hypot(dx,dz)
  if(len<r){
   if(F[9]<0&&y>a[3]+.23)y=F[1]=a[3]+.55
   else{x=F[0]=a[0]+dx*r/(len||1);z=F[2]=a[1]+dz*r/(len||1)}
  }
 }
 let r=hypot(x,z)
 let limit=chapter===4&&activeScene&&activeScene.giantRadius?activeScene.giantRadius(y):y<22+heights[chapter]*.68?2.45:0
 if(r<limit){F[0]=x=x*limit/(r||1);F[2]=z=r?z*limit/r:limit}
 let d=dist(x,y,z)
 if(d<.56){
  let a=dist(x+.24,y,z)-dist(x-.24,y,z),b=dist(x,y+.24,z)-dist(x,y-.24,z),c=dist(x,y,z+.24)-dist(x,y,z-.24)
  let s=(.56-d)/(hypot(a,b,c)||1)
  F[0]+=s*a;F[1]=max(.56,y+s*b);F[2]+=s*c
 }
}
function move(dt){
 if(flying&&!paused&&activeScene){
 let ox=F[0],oy=F[1],oz=F[2],oyaw=F[3]
 flyTime+=dt
 let t=flyTime%60,sp=activeScene.tour.spline
 if(!activeScene.tour.cameraSpace)aim(sp(t,0),sp(t,1),sp(t,2),sp(t,3),sp(t,4),sp(t,5))
 else{
  for(let j=0;j<5;j++)F[j]=sp(t,j)
  F[8]=F[9]=F[10]=0
 }
 let invDt=1/max(dt,.001)
 let dyaw=turn(F[3]-oyaw)*invDt,spd=hypot(F[0]-ox,F[1]-oy,F[2]-oz)*invDt
 let targetRoll=clamp(-dyaw*.24,-.14,.14)+.008*sin(elapsed*.55)
 camRoll=mix(camRoll,targetRoll,1-exp(-4.5*dt))
 fovBoost=mix(fovBoost,clamp((spd-8)*.0014,0,.065),1-exp(-3*dt))
 }else if(!paused){
 camRoll=mix(camRoll,0,1-exp(-7*dt))
 fovBoost=mix(fovBoost,0,1-exp(-5*dt))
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
 }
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
 paused=true;tuning=false;menu.hidden=false;$('enter').textContent='Resume'
 if($('tune'))$('tune').hidden=true
 if($('tuneBtn'))$('tuneBtn').setAttribute('aria-expanded','false')
 if(document.pointerLockElement)document.exitPointerLock()
 for(let k in keys)keys[k]=0
 F[11]=F[12]=0
}
function look(x,y){F[3]+=x*.0025;F[4]=clamp(F[4]-y*.0025,-1.48,1.48)}
function controls(){
 $('chapter').value=chapters[chapter]
 syncViews()
 $('chapter').onchange=e=>setChapter(chapters.indexOf(e.target.value))
 $('quality').value=LV;$('quality').onchange=e=>changeLevel(+e.target.value)
 const tourToggle=()=>{flying=!flying;flyTime=0;bench=false}
 $('tour').onclick=tourToggle
 if($('tuneBtn'))$('tuneBtn').onclick=toggleTune
 for(const [id,k] of tuneSliders){
  if($(id))$(id).oninput=e=>{TUNE[k]=+e.target.value;$(id+'Val').textContent=TUNE[k].toFixed(2);syncTune();refreshTuneUI('')}
 }
 if($('pDef'))$('pDef').onclick=()=>resetTune(false)
 for(const [k,id] of [['ghi','pGhi'],['gold','pGold'],['war','pWar']]){
  if($(id))$(id).onclick=()=>{const p=tunePresets[k];for(const [,tk] of tuneSliders)TUNE[tk]=p[tk];toneMap=p.tm;syncTune();refreshTuneUI(k)}
 }
 if($('tTM'))$('tTM').onclick=()=>{toneMap=toneMap?0:1;syncTune();$('tTM').textContent=toneMap?'Tone: ACES':'Tone: AgX'}
 if($('tCopy'))$('tCopy').onclick=()=>{
  let btn=$('tCopy')
  let json=JSON.stringify({chapter:chapters[chapter],...TUNE,tonemap:toneMap?'aces':'agx'},null,2)
  const flash=msg=>{btn.textContent=msg;clearTimeout(copyTimer);copyTimer=setTimeout(()=>btn.textContent='Copy JSON',1600)}
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(json).then(()=>flash('Copied'),()=>flash('Copy failed'))
  else flash('Copy failed')
 }
 $('enter').onclick=()=>{
 if(!ready)return
 paused=false;menu.hidden=true
 if(!mob)canvas.requestPointerLock()?.catch(()=>{})
 audioStart()
 }
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&!mob&&!paused&&!tuning)pause()})
 addEventListener('keydown',e=>{
 if(e.repeat)return
 keys[e.code]=1
 if(e.code==='Escape'&&!paused)pause()
 if(e.code==='KeyX'&&ready)setChapter((chapter+4)%5)
 if(e.code==='KeyC'&&ready)setChapter((chapter+1)%5)
 if(e.code==='KeyM')mute()
 if(e.code==='KeyH'){$('hud').hidden=show;show=!show}
 if(e.code==='KeyF'&&!paused)tourToggle()
 if(e.code==='KeyG')toggleTune()
 if(+e.key>=1&&+e.key<=6)pose(+e.key-1)
 })
 addEventListener('keyup',e=>keys[e.code]=0)
 addEventListener('mousemove',e=>{if(document.pointerLockElement&&!paused)look(e.movementX,e.movementY)})
 addEventListener('resize',()=>dirty=true)
 let left=-1,right=-1,lx,ly,rx,ry
 canvas.onpointerdown=e=>{
 if(!mob&&!paused&&!tuning&&!document.pointerLockElement)canvas.requestPointerLock()?.catch(()=>{})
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
 setInterval(()=>{
  const vLabel=activeScene&&activeScene.index===chapter?activeScene.views[viewIdx][0]:VIEW_LABELS[chapter][viewIdx]
  if(show&&!bench)$('hud').textContent=chapterName()+' · '+(flying?'Tour':vLabel)+'  '+adapterName+' LV '+LV+'  '+W+' x '+H+'  '+ms.toFixed(2)+' ms  '+Math.round(1000/dtAvg)+' fps  '+F[0].toFixed(1)+', '+F[1].toFixed(1)+', '+F[2].toFixed(1)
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
 controls();pipelines();await bake()
 ready=true;$('chapter').disabled=false;$('enter').disabled=false;$('state').textContent='';requestAnimationFrame(frame)
 setTimeout(prefetchScenes,0)
 setTimeout(()=>{if(frameId)clearLoad()},15000);setInterval(()=>{if(!bench)persist()},12000)
}
