const F=new Float64Array(32),UB=new Float32Array(64),keys=Object.create(null)
const B=GPUBufferUsage,T=GPUTextureUsage,hdr='rgba16float',depth='depth32float'
let dev,ctx,fmt,stamp,scenePipe,reflectionPipe,skyPipe,reflectSky,shadowPipe,waterPipe,wavePipe,rayPipe,blurPipe,postPipe,karisPipe,downPipe,upPipe
let terrain,hills,works,cells,instances,ambient,coast,birdPipe,birdRef,birdBG,birdRefBG
let uni,refUni,tex,shadow,samp,comp,border,water,sceneBG,refBG,skyBG,refSkyBG
let waterBG,wavePass,mainPass,refPass,rayPass,blurPass,postPass,bloomPass,query,resolve,ring,adapterName
let W,H,dirty=true,paused=true,ready=false,flying=false,bench=false,flyTime=0,hook=null,show=false
let last=0,ms=16,dtAvg=16,count=0,elapsed=0,frameId=0
const cacti=[],rocks=[],targets=[],submitList=[null],ord=new Uint16Array(256),ranges=new Float32Array(256)
UB.set(unit([.19,.115,-.975]),16)
UB.set([.93,2.6,1.36,.62,0,.036,.135,.34,0,.84,.41,.23,0,.54,.33,.29,0],23)
UB.set([1,1,0,.21,.23,0],46)
function buffer(a,usage){
 let b=dev.createBuffer({size:a.byteLength,usage:usage|B.COPY_DST});dev.queue.writeBuffer(b,0,a);return b
}
function upload(m){return {v:buffer(m.v.subarray(0,m.n*4),B.VERTEX),i:buffer(m.i.subarray(0,m.k),B.INDEX),n:m.k}}
function volume(data,w,h,d){
 let t=dev.createTexture({size:[w,h,d],dimension:d>1?'3d':'2d',format:'r8unorm',usage:T.TEXTURE_BINDING|T.COPY_DST})
 dev.queue.writeTexture({texture:t},data,{bytesPerRow:w,rowsPerImage:h},[w,h,d]);return t.createView()
}
function image(w,h,format=hdr,aa=1,fixed=false,extra=0){
 let t=dev.createTexture({size:[w,h],format,sampleCount:aa,usage:T.RENDER_ATTACHMENT|T.TEXTURE_BINDING|extra})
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
const layouts=[{arrayStride:16,attributes:[{format:'float32x3',offset:0,shaderLocation:0},{format:'snorm8x4',offset:12,shaderLocation:1}]},instanceDesc]
function pipeline(module,fs,format=hdr,vs='full',buffers=[],aa=1,testing=false,blend){
 let sh=vs==='shadowVS'
 return dev.createRenderPipeline({layout:'auto',vertex:{module,entryPoint:vs,buffers},
 fragment:{module,entryPoint:fs,targets:format?[{format,blend}]:[]},
 multisample:{count:aa,alphaToCoverageEnabled:aa>1&&vs==='vs'&&!blend},
 depthStencil:testing?{format:depth,depthCompare:sh?'less':'greater-equal',depthWriteEnabled:!blend&&vs!=='full'}:undefined})
}
function pipelines(){
 const module=code=>dev.createShaderModule({code:'diagnostic(off, derivative_uniformity);\n'+code})
 let sc=module(scene.replace('PCF',String(LV!==2))),bl=module(blit)
 let ra=module(rays.replace('DEPTH',AA>1?'texture_depth_multisampled_2d':'texture_depth_2d').replace('NSTEPS',RAYN).replace('STEPS',RAYN+'.'))
 scenePipe=pipeline(sc,'fs',hdr,'vs',layouts,AA,true)
 reflectionPipe=pipeline(sc,'fs',hdr,'vs',layouts,1,true)
 shadowPipe=pipeline(sc,'shadowFS',null,'shadowVS',layouts,1,true)
 skyPipe=pipeline(sc,'back',hdr,'full',[],AA,true)
 reflectSky=pipeline(sc,'back',hdr,'full',[],1,true)
 waterPipe=pipeline(module(lake),'waterFS',hdr,'waterVS',[],AA,true)
 let wing=module(birds)
 birdPipe=pipeline(wing,'fs',hdr,'vs',[],AA,true)
 birdRef=pipeline(wing,'fs',hdr,'vs',[],1,true)
 wavePipe=pipeline(module(waves),'wave','rgba8unorm')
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
 let aspect=innerWidth/innerHeight,scale=min(devicePixelRatio,sqrt(pix/(innerWidth*innerHeight)))
 W=canvas.width=max(2,Math.round(innerWidth*scale/2)*2);H=canvas.height=max(2,Math.round(innerHeight*scale/2)*2)
 let z=image(W,H,depth,AA),color=image(W,H),rw=max(1,floor(W/(LV+2))),rh=max(1,floor(H/(LV+2))),mirror=image(rw,rh)
 mainPass=pass(AA>1?image(W,H,hdr,AA):color,z,AA>1?color:undefined)
 refPass=pass(mirror,image(rw,rh,depth))
 waterBG=group(waterPipe,uni,samp,tex,shadow,comp,mirror,water,border,coast)
 let a=image(W/2,H/2),b=image(W/2,H/2)
 rayPass=screen(a,rayPipe,group(rayPipe,uni,samp,tex,shadow,comp,z))
 blurPass=screen(b,blurPipe,group(blurPipe,null,null,null,null,null,null,a))
 let pyr=[color];bloomPass=[]
 for(let k=1;k<=6;k++){
  let pipe=k===1?karisPipe:downPipe
  pyr.push(image(max(1,W>>k),max(1,H>>k)))
  bloomPass.push(screen(pyr[k],pipe,group(pipe,k===1?uni:null,border,pyr[k-1])))
 }
 for(let k=5;k>0;k--)bloomPass.push(screen(pyr[k],upPipe,group(upPipe,null,border,pyr[k+1]),true))
 postPass=screen(color,postPipe,group(postPipe,uni,border,null,null,null,z,b,color,pyr[1]))
 if(stamp){wavePass.desc.timestampWrites={querySet:query,beginningOfPassWriteIndex:0};postPass.desc.timestampWrites={querySet:query,endOfPassWriteIndex:1}}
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
  if(d>82000*det*det||x*F[5]+z*F[7]<-34-abs(F[6])*113)continue
  let j=visible++;while(j&&ranges[j-1]>d){ranges[j]=ranges[j-1];ord[j]=ord[j-1];j--}
  ranges[j]=d;ord[j]=k
 }
}
function drawCells(p,bake,ref){
 for(let i=0;i<(bake?256:visible);i++){
  let c=cells[bake?i:ord[i]],d=bake?3000:ranges[i]
  if(c.t)mesh(p,cacti[d>8800?2:ref||d>1800?1:0],c.t,c.start)
  if(c.b&&(!bake||!LV)&&d<21900)mesh(p,rocks[ref||d>2500?1:0],c.b,c.start+c.t)
 }
}
function landscape(enc,ref){
 let p=enc.beginRenderPass(ref?refPass:mainPass)
 p.setPipeline(ref?reflectionPipe:scenePipe);p.setBindGroup(0,ref?refBG:sceneBG);p.setVertexBuffer(1,instances)
 mesh(p,works);mesh(p,terrain);drawCells(p,false,ref);mesh(p,hills)
 p.setPipeline(ref?birdRef:birdPipe);p.setBindGroup(0,ref?birdRefBG:birdBG);p.draw(6,5)
 if(!ref){p.setPipeline(waterPipe);p.setBindGroup(0,waterBG);p.draw(6)}
 p.setPipeline(ref?reflectSky:skyPipe);p.setBindGroup(0,ref?refSkyBG:skyBG);p.draw(3)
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
 UB[4]=cos(F[3]);UB[5]=0;UB[6]=sin(F[3]);UB[7]=.557*max(1,W/H)
 UB[8]=-sin(F[3])*sin(F[4]);UB[9]=cos(F[4]);UB[10]=cos(F[3])*sin(F[4]);UB[11]=UB[7]*H/W
 UB[12]=F[5];UB[13]=F[6];UB[14]=F[7];UB[15]=1
 UB[20]=W;UB[21]=H;UB[22]=det
 UB[52]=paused?1:0;
 dev.queue.writeBuffer(uni,0,UB)
 UB[1]*=-1;UB[9]*=-1;UB[13]*=-1;UB[15]=-1
 dev.queue.writeBuffer(refUni,0,UB)
 sortCells()
 let enc=dev.createCommandEncoder()
 blitPass(enc,wavePass)
 landscape(enc,true);landscape(enc,false)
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
 makeWorld(new Float32Array(g.getMappedRange()));g.unmap();g.destroy()
 tex=image(1024,1024,'rgba8unorm',1,true,T.STORAGE_BINDING)
 compute(detail,[tex],128,128)
 shadow=image(SHADOW,SHADOW,depth,1,true)
 dev.queue.writeBuffer(uni,0,UB)
 let gas=dev.createTexture({size:[128,128,128],dimension:'3d',format:'rgba8unorm',usage:T.TEXTURE_BINDING|T.STORAGE_BINDING})
 compute(vapour,[gas.createView()],32,32,32)
 let sky=image(LV===2?2048:4096,LV===2?512:1024,hdr,1,true)
 let cloudPipe=pipeline(dev.createShaderModule({code:atmosphere}),'clouds')
 enc=dev.createCommandEncoder()
 blitPass(enc,screen(sky,cloudPipe,group(cloudPipe,uni,samp,gas.createView())))
 let p=enc.beginRenderPass(pass(null,shadow))
 p.setPipeline(shadowPipe);p.setBindGroup(0,group(shadowPipe,uni))
 p.setVertexBuffer(1,instances);mesh(p,terrain);mesh(p,works);drawCells(p,true,false);p.end()
 dev.queue.submit([enc.finish()]);gas.destroy()
 sceneBG=group(scenePipe,uni,samp,tex,shadow,comp,ambient)
 refBG=group(reflectionPipe,refUni,samp,tex,shadow,comp,ambient)
 skyBG=group(skyPipe,uni,samp,null,null,null,null,null,null,sky)
 refSkyBG=group(reflectSky,refUni,samp,null,null,null,null,null,null,sky)
 birdBG=group(birdPipe,uni);birdRefBG=group(birdRef,refUni)
 water=image(WATER,WATER,'rgba8unorm',1,true)
 wavePass=screen(water,wavePipe,group(wavePipe,uni))
}
function aim(x,y,z,a,b,c){
 F[0]=x;F[1]=y;F[2]=z;F[3]=Math.atan2(a-x,z-c);F[4]=Math.atan2(b-y,hypot(a-x,c-z))
 F[8]=F[9]=F[10]=0
}
function pose(n){$('views').value=n;flying=bench=false;aim(...POSES[n])}
function collide(){
 let x=F[0]=clamp(F[0],-260,260),y=F[1]=clamp(F[1],1.65,145),z=F[2]=clamp(F[2],-260,260)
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
  F[0]+=s*a;F[1]=max(1.65,y+s*b);F[2]+=s*c
 }
}
function move(dt){
 if(flying&&!paused){
 flyTime+=dt
 let t=flyTime%60
 aim(spline(t,0),spline(t,1),spline(t,2),spline(t,3),spline(t,4),spline(t,5))
 }else if(!paused){
 let walk=F[1]<1.7
 let v=keys.ShiftLeft?21:walk?4.2:8,x=(keys.KeyD|0)-(keys.KeyA|0)+F[11],z=(keys.KeyW|0)-(keys.KeyS|0)+F[12],u=(keys.Space||keys.KeyE?1:0)-(keys.KeyQ|0)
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
 let dt=last?(now-last)*.001:.016;last=now
 dtAvg+=.06*(dt*1000-dtAvg)
 if(!stamp){ms=dtAvg;if(hook)hook(dt*1000)}
 let step=min(dt,.1)
 elapsed+=step
 move(flying?dt:min(.06,dt));render()
 if(++count>=60){count=0;tune()}
 requestAnimationFrame(frame)
}
function pause(){
 paused=true;menu.hidden=false;canvas.classList.add('soft');$('enter').textContent='Resume'
 if(document.pointerLockElement)document.exitPointerLock()
 for(let k in keys)keys[k]=0
 F[11]=F[12]=0
}
function look(x,y){F[3]+=x*.0025;F[4]=clamp(F[4]-y*.0025,-1.48,1.48)}
function controls(){
 $('quality').value=LV;$('quality').onchange=e=>changeLevel(+e.target.value)
 const tourToggle=()=>{flying=!flying;flyTime=0;bench=false}
 $('tour').onclick=tourToggle
 $('enter').onclick=()=>{
 if(!ready)return
 paused=false;menu.hidden=true;canvas.classList.remove('soft')
 if(!mob)canvas.requestPointerLock()?.catch(()=>{})
 audioStart()
 }
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&!mob&&!paused)pause()})
 addEventListener('keydown',e=>{
 if(e.repeat)return
 keys[e.code]=1
 if(e.code==='Escape'&&!paused)pause()
 if(e.code==='KeyM')mute()
 if(e.code==='KeyH'){$('hud').hidden=show;show=!show}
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
 setInterval(()=>{
  if(show&&!bench)$('hud').textContent=adapterName+' LV '+LV+'  '+W+' x '+H+'  '+ms.toFixed(2)+' ms  '+Math.round(1000/dtAvg)+' fps  '+F[0].toFixed(1)+', '+F[1].toFixed(1)+', '+F[2].toFixed(1)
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
 uni=buffer(UB,B.UNIFORM);refUni=buffer(UB,B.UNIFORM)
 samp=dev.createSampler({minFilter:'linear',magFilter:'linear',mipmapFilter:'linear',addressModeU:'repeat',addressModeV:'repeat',addressModeW:'repeat'})
 border=dev.createSampler({minFilter:'linear',magFilter:'linear'})
 comp=dev.createSampler({compare:'less-equal',magFilter:'linear',minFilter:'linear'})
 if(stamp){query=dev.createQuerySet({type:'timestamp',count:2})
 resolve=dev.createBuffer({size:256,usage:B.QUERY_RESOLVE|B.COPY_SRC});ring=Array.from({length:10},timestampSlot)}
 controls();pose(0);pipelines();await bake()
 ready=true;$('enter').disabled=false;$('state').textContent='';requestAnimationFrame(frame)
 setTimeout(()=>{if(frameId)clearLoad()},15000);setInterval(()=>{if(!bench)persist()},12000)
}
