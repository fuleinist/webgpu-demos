const F=new Float64Array(32),UB=new Float32Array(72),keys=Object.create(null)
const B=GPUBufferUsage,T=GPUTextureUsage,hdr='rgba16float',depth='depth32float'
let dev,ctx,fmt,stamp,scenePipe,reflectionPipe,skyPipe,reflectSky,shadowPipe,waterPipe,sprayPipe,weatherPipe,wavePipe,rayPipe,blurPipe,postPipe,karisPipe,downPipe,upPipe
let fallPipe,fallRef,fallBG,fallRefBG,shadowBG,weatherBG,shadowPassDesc
let terrain,hills,span,cascadeCore,cascade,birds,sprays,flock,drops,cells,instances,ambient,coast
let uni,refUni,tex,pine,shadow,samp,comp,border,water,sceneBG,refBG,skyBG,refSkyBG,sprayBG,grounds,lastStepDt=.016
let drawMain,drawReflect,backMain,backReflect,waterBG,wavePass,mainPass,refPass,rayPass,blurPass,postPass,bloomPass,query,resolve,ring,adapterName
let W,H,dirty=true,paused=true,ready=false,activePose=0,flying=false,bench=false,flyTime=0,hook=null,show=false,camRoll=0,prevYaw=0
let last=0,ms=16,dtAvg=16,count=0,elapsed=0,prev=0,frameId=0,gpuTime=0
const trees=[],rocks=[],targets=[],submitList=[null],ord=new Uint16Array(256),ranges=new Float32Array(256)
const WX_COUNT=[3200,1800,900][LV]
const PRESETS=[
 {name:'Clear Alpine',time:15.5,setTime:false,cloud:.28,fog:.68,mist:.85,rain:0,snow:0,wind:.75,wet:0,snowCov:0,overcast:.08,shafts:1.05,exp:1.02},
 {name:'Sunrise',time:5.55,setTime:true,cloud:.42,fog:.72,mist:1.05,rain:0,snow:0,wind:.48,wet:.16,snowCov:0,overcast:.08,shafts:1.85,exp:1.04},
 {name:'Sunset',time:20.45,setTime:true,cloud:.50,fog:.68,mist:.82,rain:0,snow:0,wind:.65,wet:.06,snowCov:0,overcast:.10,shafts:1.95,exp:1.05},
 {name:'Fjord Mist',time:9.5,setTime:false,cloud:.74,fog:2.05,mist:2.60,rain:0,snow:0,wind:.38,wet:.34,snowCov:0,overcast:.58,shafts:1.45,exp:1.08},
 {name:'Rain',time:13.5,setTime:false,cloud:.92,fog:1.55,mist:1.35,rain:1,snow:0,wind:1.95,wet:.95,snowCov:0,overcast:.86,shafts:.28,exp:1.18},
 {name:'Blizzard',time:12.0,setTime:false,cloud:.96,fog:2.35,mist:1.85,rain:0,snow:1,wind:2.75,wet:.20,snowCov:.90,overcast:.90,shafts:.22,exp:1.15}
]
let wxIdx=0,targetTime=15.5,curTime=15.5,timeLocked=false,shadowDirty=true,lastSunX=0,lastSunY=0,lastSunZ=0,toastTimer=0
const curWx={cloud:.28,fog:.68,mist:.85,rain:0,snow:0,wind:.75,wet:0,snowCov:0,overcast:.08,shafts:1.05,exp:1.02}
let tgtWx={...PRESETS[0]}
const TUNE_DEF={shallow:.70,surf:.68,refl:.68,cel:.20,cloud:.45,haze:1.00,bloom:.40,sat:.10}
const TUNE_GHIBLI={shallow:1.15,surf:1.10,refl:.45,cel:.65,cloud:.85,haze:1.25,bloom:.48,sat:.25}
const art={...TUNE_DEF}
const TUNE_KEYS=[['shallow','tShallow'],['surf','tSurf'],['refl','tRefl'],['cel','tCel'],['cloud','tCloud'],['haze','tHaze'],['bloom','tBloom'],['sat','tSat']]
function syncTuneUI(){
 for(let [k,id] of TUNE_KEYS){
  if($(id))$(id).value=String(art[k])
  if($(id+'Val'))$(id+'Val').textContent=art[k].toFixed(2)
 }
}
function applyTune(preset,label){
 Object.assign(art,preset);syncTuneUI()
 if(label)showToast(label)
}
function hideTune(){
 let el=$('tune');if(!el||el.hidden)return
 el.hidden=true
 if($('tuneBtn'))$('tuneBtn').setAttribute('aria-expanded','false')
}
function toggleTune(){
 let el=$('tune');if(!el)return
 el.hidden=!el.hidden
 if(!el.hidden&&document.pointerLockElement)document.exitPointerLock()
 if($('tuneBtn'))$('tuneBtn').setAttribute('aria-expanded',String(!el.hidden))
}
function formatTime(h){let hr=floor(h),mn=floor((h-hr)*60);return String(hr).padStart(2,'0')+':'+String(mn).padStart(2,'0')}
function showToast(msg){
 let el=$('toast');if(!el)return
 el.textContent=msg;el.hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2200)
}
function setWeather(idx,quiet=false){
 wxIdx=(idx%PRESETS.length+PRESETS.length)%PRESETS.length
 let p=PRESETS[wxIdx]
 tgtWx={...p}
 if(p.setTime){targetTime=p.time;timeLocked=false}
 else if(!timeLocked){targetTime=p.time}
 if($('weather'))$('weather').value=String(wxIdx)
 if($('time'))$('time').value=String(targetTime)
 if($('timeVal'))$('timeVal').textContent=formatTime(targetTime)
 if(!quiet)showToast(p.name+' · '+formatTime(targetTime))
}
function setTimeOfDay(h,quiet=false){
 targetTime=clamp(h,5,21);timeLocked=true
 if($('time'))$('time').value=String(targetTime)
 if($('timeVal'))$('timeVal').textContent=formatTime(targetTime)
 if(!quiet)showToast(PRESETS[wxIdx].name+' · '+formatTime(targetTime))
}
function updateAtmosphere(dt){
 let k=dt>0?1-exp(-2.8*dt):1
 curTime=mix(curTime,targetTime,k)
 for(let key of ['cloud','fog','mist','rain','snow','wind','wet','snowCov','overcast','shafts','exp']){
  curWx[key]=mix(curWx[key],tgtWx[key],k)
 }
 // Nordic high-latitude solar arc (~61 deg N) from East (+X,-Z) through North to West (-X,-Z)
 let u=clamp((curTime-5)/16,0,1)
 let arc=max(0,sin(u*PI))
 let alt=mix(.12,.84,Math.pow(arc,.82))
 let az=mix(1.22,-1.22,u)
 let sx=sin(az)*cos(alt),sy=sin(alt),sz=-cos(az)*cos(alt)
 if(hypot(sx-lastSunX,sy-lastSunY,sz-lastSunZ)>.005){
  lastSunX=sx;lastSunY=sy;lastSunZ=sz;shadowDirty=true
 }
 // Physically-inspired solar & sky color temperature (rose-gold Sunrise, crisp alpine noon, copper Sunset)
 let elev=clamp((sy-.12)/.66,0,1)
 let low=1-elev,ov=curWx.overcast,bliz=curWx.snow
 let pm=clamp((curTime-11.5)/3,0,1)
 let sunLow=[mix(3.9,4.2,pm),mix(1.28,1.02,pm),mix(.68,.24,pm)],sunHigh=[2.55,2.28,1.92]
 let ePow=Math.pow(elev,.58)
 let sR=mix(sunLow[0],sunHigh[0],ePow)*(1-ov*.78)
 let sG=mix(sunLow[1],sunHigh[1],ePow)*(1-ov*.78)
 let sB=mix(sunLow[2],sunHigh[2],ePow)*(1-ov*.76)
 let zDay=[.075,.21,.46],zLow=[mix(.13,.06,pm),mix(.10,.07,pm),mix(.27,.21,pm)],zStorm=[.16,.20,.25],zBliz=[.30,.36,.44]
 let hDay=[.64,.82,1.02],hLow=[mix(1.18,1.32,pm),mix(.46,.38,pm),mix(.38,.14,pm)],hStorm=[.27,.33,.39],hBliz=[.52,.59,.68]
 let zR=mix(mix(zLow[0],zDay[0],Math.pow(elev,.52)),mix(zStorm[0],zBliz[0],bliz),ov)
 let zG=mix(mix(zLow[1],zDay[1],Math.pow(elev,.52)),mix(zStorm[1],zBliz[1],bliz),ov)
 let zB=mix(mix(zLow[2],zDay[2],Math.pow(elev,.52)),mix(zStorm[2],zBliz[2],bliz),ov)
 let hR=mix(mix(hLow[0],hDay[0],Math.pow(elev,.62)),mix(hStorm[0],hBliz[0],bliz),ov)
 let hG=mix(mix(hLow[1],hDay[1],Math.pow(elev,.62)),mix(hStorm[1],hBliz[1],bliz),ov)
 let hB=mix(mix(hLow[2],hDay[2],Math.pow(elev,.62)),mix(hStorm[2],hBliz[2],bliz),ov)
 let fR=mix(hR*.64+.04,mix(.24,.56,bliz),ov*.65)
 let fG=mix(hG*.68+.04,mix(.29,.63,bliz),ov*.65)
 let fB=mix(hB*.76+.06,mix(.35,.72,bliz),ov*.65)
 let aR=mix(mix(.12,.14,pm),.17,elev)*(1-ov*.3)+bliz*.14
 let aG=mix(mix(.10,.09,pm),.21,elev)*(1-ov*.25)+bliz*.17
 let aB=mix(mix(.17,.14,pm),.25,elev)*(1-ov*.2)+bliz*.22
 // Pack into Uniforms buffer (UB[16..51])
 UB[16]=sx;UB[17]=sy;UB[18]=sz;UB[19]=elev
 UB[23]=curWx.exp
 UB[24]=sR;UB[25]=sG;UB[26]=sB;UB[27]=curWx.wet
 UB[28]=zR;UB[29]=zG;UB[30]=zB;UB[31]=curWx.cloud
 UB[32]=hR;UB[33]=hG;UB[34]=hB;UB[35]=curWx.fog
 UB[36]=fR;UB[37]=fG;UB[38]=fB;UB[39]=curWx.mist
 UB[40]=aR;UB[41]=aG;UB[42]=aB;UB[43]=curWx.snowCov
 UB[44]=curWx.rain;UB[45]=curWx.snow;UB[46]=curWx.wind;UB[47]=curWx.shafts
 UB[48]=ov;UB[49]=low;UB[50]=low*(1-ov*.85);UB[51]=mix(.32,.95,low)
 UB[64]=art.shallow;UB[65]=art.surf;UB[66]=art.refl;UB[67]=art.cel
 UB[68]=art.cloud;UB[69]=art.bloom;UB[70]=art.haze;UB[71]=art.sat
}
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
 let sc=module(scene.replace('PCF',String(LV!==2)).replaceAll('A2C',String(AA>1))),bl=module(blit)
 let ra=module(rays.replace('DEPTH',AA>1?'texture_depth_multisampled_2d':'texture_depth_2d').replace('NSTEPS',RAYN).replace('STEPS',RAYN+'.'))
 scenePipe=pipeline(sc,'fs',hdr,'vs',layouts,AA,true)
 reflectionPipe=pipeline(sc,'fs',hdr,'vs',layouts,1,true)
 shadowPipe=pipeline(sc,'shadowFS',null,'shadowVS',layouts,1,true)
 skyPipe=pipeline(sc,'back',hdr,'full',[],AA,true)
 reflectSky=pipeline(sc,'back',hdr,'full',[],1,true)
 waterPipe=pipeline(module(lake),'waterFS',hdr,'waterVS',[],AA,true)
 let over={srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'}
 fallPipe=pipeline(sc,'fs',hdr,'vs',layouts,AA,true,{color:over,alpha:over})
 fallRef=pipeline(sc,'fs',hdr,'vs',layouts,1,true,{color:over,alpha:over})
 sprayPipe=pipeline(module(spray),'fs',hdr,'vs',[instanceDesc],AA,true,{color:over,alpha:over})
 weatherPipe=pipeline(module(weather),'fs',hdr,'vs',[],AA,true,{color:over,alpha:over})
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
 waterBG=group(waterPipe,uni,samp,tex,shadow,comp,mirror,water,coast)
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
  if(d>40000*det*det||x*F[5]+z*F[7]<-34-abs(F[6])*113)continue
  let j=visible++;while(j&&ranges[j-1]>d){ranges[j]=ranges[j-1];ord[j]=ord[j-1];j--}
  ranges[j]=d;ord[j]=k
 }
}
function drawCells(p,bake,ref){
 for(let i=0;i<(bake?256:visible);i++){
  let c=cells[bake?i:ord[i]],d=bake?3000:ranges[i]
  if(c.t&&(!bake||LV<2))mesh(p,trees[ref||d>8700?2:d>2600?1:0],c.t,c.start)
  if(c.b&&(!bake||!LV)&&d<21500)mesh(p,rocks[ref||d>3600?1:0],c.b,c.start+c.t)
 }
}
function landscape(enc,ref){
 let p=enc.beginRenderPass(ref?refPass:mainPass)
 p.setPipeline(ref?reflectionPipe:scenePipe);p.setBindGroup(0,ref?refBG:sceneBG);p.setVertexBuffer(1,instances)
 mesh(p,span);mesh(p,boat);mesh(p,terrain);mesh(p,cascadeCore);drawCells(p,false,ref);mesh(p,hills)
 p.setVertexBuffer(1,flock);mesh(p,birds,BIRD_COUNT)
 if(!ref){p.setPipeline(waterPipe);p.setBindGroup(0,waterBG);p.draw(6)}
 p.setPipeline(ref?reflectSky:skyPipe);p.setBindGroup(0,ref?refSkyBG:skyBG);p.draw(3)
 p.setPipeline(ref?fallRef:fallPipe);p.setBindGroup(0,ref?fallRefBG:fallBG);p.setVertexBuffer(1,instances);mesh(p,cascade)
 if(!ref){
  p.setPipeline(sprayPipe);p.setBindGroup(0,sprayBG);p.setVertexBuffer(0,sprays);p.draw(6,drops)
  if(curWx.rain>.01||curWx.snow>.01){
   p.setPipeline(weatherPipe);p.setBindGroup(0,weatherBG);p.draw(6,WX_COUNT)
  }
 }
 p.end()
}
function timestampSlot(){
 let b=dev.createBuffer({size:16,usage:B.COPY_DST|B.MAP_READ})
 let s={b,free:true,done(){
  const t=new BigUint64Array(b.getMappedRange());let n=Number(t[1]-t[0])*1e-6
  if(n>0&&n<10000){gpuTime=n;ms+=.09*(n-ms);if(hook)hook(n)}
  b.unmap();s.free=true
 }}
 return s
}
function updateBoat(t){
 let ph=t*.055
 let bx=10.5*sin(ph)+3.2*sin(ph*2+.4)
 let bz=-32+68*cos(ph)
 let vx=10.5*cos(ph)+6.4*cos(ph*2+.4),vz=-68*sin(ph)
 let sp=hypot(vx,vz)||1,fx=vx/sp,fz=vz/sp
 let by=.06*sin(t*2.1)+.03*cos(t*1.4)
 UB[56]=bx;UB[57]=by;UB[58]=bz;UB[59]=Math.atan2(fx,fz)
 UB[60]=fx;UB[61]=fz;UB[62]=clamp(sp/68,0,1);UB[63]=t
}
function render(){
 if(dirty)resize()
 updateBoat(elapsed)
 let rx0=cos(F[3]),rz0=sin(F[3])
 let ux0=-sin(F[3])*sin(F[4]),uy0=cos(F[4]),uz0=cos(F[3])*sin(F[4])
 let cr=cos(camRoll),sr=sin(camRoll)
 UB[0]=F[0];UB[1]=F[1];UB[2]=F[2];UB[3]=elapsed
 UB[4]=rx0*cr+ux0*sr;UB[5]=uy0*sr;UB[6]=rz0*cr+uz0*sr;UB[7]=.557*max(1,W/H)
 UB[8]=ux0*cr-rx0*sr;UB[9]=uy0*cr;UB[10]=uz0*cr-rz0*sr;UB[11]=UB[7]*H/W
 UB[12]=F[5];UB[13]=F[6];UB[14]=F[7];UB[15]=1
 UB[20]=W;UB[21]=H;UB[22]=det
 UB[52]=paused?1:0
 dev.queue.writeBuffer(uni,0,UB)
 UB[1]*=-1;UB[5]*=-1;UB[9]*=-1;UB[13]*=-1;UB[15]=-1
 dev.queue.writeBuffer(refUni,0,UB)
 sortCells()
 let enc=dev.createCommandEncoder()
 if(shadowDirty){
  let sp=enc.beginRenderPass(shadowPassDesc)
  sp.setPipeline(shadowPipe);sp.setBindGroup(0,shadowBG)
  sp.setVertexBuffer(1,instances);mesh(sp,terrain);mesh(sp,span);drawCells(sp,true,false);sp.end()
  shadowDirty=false
 }
 if(grounds){
  const onBridge=abs(F[0])<52&&abs(F[2])<1.85&&abs(F[1]-deck(F[0])-1.71)<1.35
  const nearGround=onBridge||dist(F[0],F[1]-1.75,F[2])<1.35
  let surface
  if(onBridge){
   surface=curWx.snowCov>.35?{kind:'snow',wet:curWx.wet,hard:false,depth:.82,rim:.72,wear:.68}:{kind:'wood',wet:curWx.wet,hard:curWx.wet<.35,depth:curWx.wet*.12,rim:0,wear:curWx.wet*.35}
  }else if(curWx.snowCov>.35||F[1]>72){
   surface={kind:'snow',wet:curWx.wet,hard:false,depth:.92,rim:.88,wear:.78}
  }else if(F[1]>3.2&&F[1]<48){
   surface={kind:'moss',wet:curWx.wet,hard:false,depth:.38,rim:.24,wear:.46}
  }else{
   surface={kind:'rock',wet:curWx.wet,hard:true,depth:0,rim:0,wear:curWx.wet*.25}
  }
  grounds.update(enc,F[0],F[2],F[8],F[10],lastStepDt,{paused:paused||flying||!nearGround,flying:flying||!nearGround,wear:curWx.snowCov>.35?.75:.55,surface})
  if(grounds.stepPulse&&!paused&&!flying&&nearGround)playStep(grounds.lastKind)
 }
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
 let shape=buffer(new Float32Array(lips),B.STORAGE)
 compute(density,[b,shape],NX/4,NY/4,NZ/4)
 let enc=dev.createCommandEncoder();enc.copyBufferToBuffer(b,0,g,0,N*4);dev.queue.submit([enc.finish()])
 await g.mapAsync(GPUMapMode.READ);b.destroy();shape.destroy()
 makeWorld(new Float32Array(g.getMappedRange()));g.unmap();g.destroy()
 tex=image(1024,1024,'rgba8unorm',1,true,T.STORAGE_BINDING)
 compute(detail,[tex],128,128)
 let c=document.createElement("canvas");c.width=2048;c.height=1024
 let ctx2=c.getContext("2d")
 for(let k=0;k<8;k++)ctx2.drawImage(pineTexture(k),(k&3)*512,(k>>2)*512)
 let t=dev.createTexture({size:[2048,1024],format:'rgba8unorm',mipLevelCount:9,usage:T.TEXTURE_BINDING|T.COPY_DST|T.RENDER_ATTACHMENT})
 for(let k=0;k<9;k++){
  dev.queue.copyExternalImageToTexture({source:c},{texture:t,mipLevel:k},[c.width,c.height])
  let q=document.createElement('canvas');q.width=c.width/2;q.height=c.height/2;q.getContext('2d').drawImage(c,0,0,q.width,q.height);c=q
 }
 pine=t.createView()
 shadow=image(SHADOW,SHADOW,depth,1,true)
 shadowPassDesc=pass(null,shadow)
 shadowBG=group(shadowPipe,uni,samp,null,null,null,null,pine)
 updateAtmosphere(0)
 dev.queue.writeBuffer(uni,0,UB)
 enc=dev.createCommandEncoder();let p=enc.beginRenderPass(shadowPassDesc)
 p.setPipeline(shadowPipe);p.setBindGroup(0,shadowBG)
 p.setVertexBuffer(1,instances);mesh(p,terrain);mesh(p,span);drawCells(p,true,false);p.end()
 dev.queue.submit([enc.finish()]);shadowDirty=false
 grounds=createGroundSystem(dev,LV)
 fallBG=group(fallPipe,uni,samp,tex,shadow,comp,ambient,pine,null,null,null,grounds.grainView,grounds.bedView,grounds.uni)
 fallRefBG=group(fallRef,refUni,samp,tex,shadow,comp,ambient,pine,null,null,null,grounds.grainView,grounds.bedView,grounds.uni)
 sceneBG=group(scenePipe,uni,samp,tex,shadow,comp,ambient,pine,null,null,null,grounds.grainView,grounds.bedView,grounds.uni)
 refBG=group(reflectionPipe,refUni,samp,tex,shadow,comp,ambient,pine,null,null,null,grounds.grainView,grounds.bedView,grounds.uni)
 skyBG=group(skyPipe,uni,samp,tex);refSkyBG=group(reflectSky,refUni,samp,tex)
 sprayBG=group(sprayPipe,uni,samp,tex)
 weatherBG=group(weatherPipe,uni)
 water=image(WATER,WATER,'rgba8unorm',1,true)
 wavePass=screen(water,wavePipe,group(wavePipe,uni))
}
function aim(x,y,z,a,b,c){
 F[0]=x;F[1]=y;F[2]=z;F[3]=Math.atan2(a-x,z-c);F[4]=Math.atan2(b-y,hypot(a-x,c-z))
 F[8]=F[9]=F[10]=0
}
function pose(n){activePose=n;flying=bench=false;aim(...POSES[n]);camRoll=0;prevYaw=F[3];if($('tour'))$('tour').textContent='Tour'}
function collide(){
 let x=F[0]=clamp(F[0],-147,147),y=F[1]=clamp(F[1],1.35,145),z=F[2]=clamp(F[2],-265,150)
 if(abs(x)<51&&abs(z)<1.75&&y>deck(x)-.87){
 F[1]=max(y,deck(x)+1.71)
 if(y<deck(x)+2.7&&abs(z)>1.17)F[2]=Math.sign(z)*1.17
 }
 let d=dist(x,y,z)
 if(d<.5){
 let a=dist(x+.72,y,z)-dist(x-.72,y,z),b=dist(x,y+.72,z)-dist(x,y-.72,z),c=dist(x,y,z+.72)-dist(x,y,z-.72)
 let s=(.5-d)/(hypot(a,b,c)||1)
 F[0]+=s*a;F[1]+=s*b;F[2]+=s*c
 }
}
function move(dt){
 let y0=F[3],rollTarget=0
 if(flying){
 flyTime+=dt
 let t=flyTime%60
 aim(spline(t,0),spline(t,1),spline(t,2),spline(t,3),spline(t,4),spline(t,5))
 let dyaw=Math.atan2(sin(F[3]-y0),cos(F[3]-y0))/max(dt,.008)
 rollTarget=clamp(-dyaw*.28,-.22,.22)
 }else if(!paused){
 let walk=abs(F[2])<1.72&&abs(F[0])<51&&abs(F[1]-deck(F[0])-1.71)<.51&&!keys.Space&&!keys.KeyE
 let v=keys.ShiftLeft?21:walk?4.2:8,x=(keys.KeyD|0)-(keys.KeyA|0)+F[11],z=(keys.KeyW|0)-(keys.KeyS|0)+F[12],u=(keys.Space||keys.KeyE?1:0)-(keys.KeyQ|0)
 rollTarget=clamp(-x*.032,-.04,.04)
 let a=1-exp(-13*dt)
 F[8]=mix(F[8],v*(F[5]*z+cos(F[3])*x),a)
 F[9]=mix(F[9],v*(u+(walk?0:F[6]*z)),a)
 F[10]=mix(F[10],v*(F[7]*z+sin(F[3])*x),a)
 let k=max(1,Math.ceil(dt*hypot(F[8],F[9],F[10])/.28))
 for(let i=0;i<k;i++){
 F[0]+=F[8]*dt/k;F[1]+=F[9]*dt/k;F[2]+=F[10]*dt/k
 if(walk&&abs(F[0])<51)F[1]=deck(F[0])+1.71
 collide()
 }
 }
 camRoll=mix(camRoll,rollTarget,1-exp(-(flying?4.5:6)*max(dt,.001)))
 prevYaw=F[3]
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
 lastStepDt=step
 elapsed+=step
 updateAtmosphere(step)
 move(flying?dt:min(.06,dt));render()
 if(++count>=60){count=0;tune()}
 requestAnimationFrame(frame)
}
function pause(){
 paused=true;menu.hidden=false;canvas.classList.add('soft');$('enter').textContent='Resume'
 hideTune()
 if(document.pointerLockElement)document.exitPointerLock()
 for(let k in keys)keys[k]=0
 F[11]=F[12]=0
}
function look(x,y){F[3]+=x*.0025;F[4]=clamp(F[4]-y*.0025,-1.48,1.48)}
function controls(){
 $('quality').value=LV;$('quality').onchange=e=>changeLevel(+e.target.value)
 if($('weather')){$('weather').value='0';$('weather').onchange=e=>setWeather(+e.target.value)}
 if($('time')){$('time').oninput=e=>setTimeOfDay(+e.target.value,true)}
 const toggleTour=()=>{
  flying=!flying;bench=false
  if(flying){flyTime=0;prevYaw=F[3]}else camRoll=0
  if($('tour'))$('tour').textContent=flying?'Stop tour':'Tour'
  showToast(flying?'Cinematic tour':'Free explore')
 }
 if($('tour'))$('tour').onclick=toggleTour
 if($('tuneBtn'))$('tuneBtn').onclick=toggleTune
 for(let [k,id] of TUNE_KEYS){
  if($(id))$(id).oninput=e=>{art[k]=+e.target.value;if($(id+'Val'))$(id+'Val').textContent=art[k].toFixed(2)}
 }
 if($('tGhibli'))$('tGhibli').onclick=()=>applyTune(TUNE_GHIBLI,'Preset · Ghibli Coast')
 if($('tReset'))$('tReset').onclick=()=>applyTune(TUNE_DEF,'Tuning reset')
 if($('tCopy'))$('tCopy').onclick=()=>{
  let json=JSON.stringify({weather:PRESETS[wxIdx].name,time:+targetTime.toFixed(2),...art},null,2)
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(json).then(()=>showToast('Preset JSON copied'),()=>showToast('Copy unavailable'))
  else showToast('Copy unavailable')
 }
 syncTuneUI()
 $('enter').onclick=()=>{
 if(!ready)return
 paused=false;menu.hidden=true;canvas.classList.remove('soft')
 if(!mob)canvas.requestPointerLock()?.catch(()=>{})
 audioStart()
 }
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&!mob&&!paused&&($('tune')?.hidden??true))pause()})
 addEventListener('keydown',e=>{
 if(e.repeat&&e.code!=='BracketLeft'&&e.code!=='BracketRight')return
 keys[e.code]=1
 if(e.code==='Escape'&&!paused)pause()
 if(e.code==='KeyM')mute()
 if(e.code==='KeyH'){$('hud').hidden=show;show=!show}
 if(e.code==='KeyF'&&!paused)toggleTour()
 if(e.code==='KeyT')setWeather(wxIdx+1)
 if(e.code==='KeyG')toggleTune()
 if(e.code==='BracketLeft')setTimeOfDay(targetTime-.35)
 if(e.code==='BracketRight')setTimeOfDay(targetTime+.35)
 if(+e.key>=1&&+e.key<=6)pose(+e.key-1)
 })
 addEventListener('keyup',e=>keys[e.code]=0)
 addEventListener('mousemove',e=>{if(document.pointerLockElement&&!paused)look(e.movementX,e.movementY)})
 addEventListener('resize',()=>dirty=true)
 let left=-1,right=-1,lx,ly,rx,ry
 canvas.onpointerdown=e=>{
 if(!mob&&!paused&&!document.pointerLockElement){
  hideTune()
  canvas.requestPointerLock()?.catch(()=>{})
  return
 }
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
 setInterval(()=>{if(show&&!bench)$('hud').textContent=adapterName+'  •  '+W+' × '+H+'  •  '+ms.toFixed(2)+' ms  •  '+Math.round(1000/dtAvg)+' fps  •  '+PRESETS[wxIdx].name+' '+formatTime(targetTime)},350)
}
async function start(){
 if(!navigator.gpu)throw Error('This browser needs WebGPU.')
 let adapter=await navigator.gpu.requestAdapter()
 if(!adapter)throw Error('The browser cannot find a WebGPU adapter.')
 adapterName=adapter.info.vendor+' '+adapter.info.architecture
 stamp=adapter.features.has('timestamp-query')
 dev=await adapter.requestDevice({requiredFeatures:stamp?['timestamp-query']:[]})
 dev.lost.then(info=>{if(info.reason==='destroyed')return
 if(LV<2)changeLevel(LV+1);else{pause();$('state').textContent='The device stopped. Reload this page.'}})
 dev.addEventListener('uncapturederror',e=>console.error(e.error.message))
 ctx=canvas.getContext('webgpu');fmt=navigator.gpu.getPreferredCanvasFormat()
 ctx.configure({device:dev,format:fmt,alphaMode:'opaque'})
 uni=buffer(UB,B.UNIFORM);refUni=buffer(UB,B.UNIFORM)
 samp=dev.createSampler({minFilter:'linear',magFilter:'linear',mipmapFilter:'linear',addressModeU:'repeat',addressModeV:'repeat'})
 border=dev.createSampler({minFilter:'linear',magFilter:'linear'})
 comp=dev.createSampler({compare:'less-equal',magFilter:'linear',minFilter:'linear'})
 if(stamp){query=dev.createQuerySet({type:'timestamp',count:2})
 resolve=dev.createBuffer({size:256,usage:B.QUERY_RESOLVE|B.COPY_SRC});ring=Array.from({length:10},timestampSlot)}
 controls();pose(0);pipelines();await bake()
 ready=true;$('enter').disabled=false;$('state').textContent='';requestAnimationFrame(frame)
 setTimeout(()=>{if(frameId)clearLoad()},15000);setInterval(()=>{if(!bench)persist()},12000)
}
