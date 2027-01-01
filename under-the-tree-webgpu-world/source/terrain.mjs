import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'

const CHAPTERS=['ch1','ch139','extra1','extra2','extra3']
const REQUIRED=['terrain','valley','farHills']

function digestMesh(tag,m){
 const h=createHash('sha256')
 h.update(tag+':'+m.n+':'+m.k+':')
 h.update(new Uint8Array(m.v.buffer,m.v.byteOffset,m.n*16))
 h.update(new Uint8Array(m.i.buffer,m.i.byteOffset,m.k*4))
 return h.digest('hex')
}

export function extractFunction(src,name){
 const re=new RegExp('function\\s+'+name+'\\s*\\(')
 const match=re.exec(src)
 if(!match)throw Error('Missing function '+name+' in main.js')
 let i=src.indexOf('{',match.index),depth=0
 for(let j=i;j<src.length;j++){
  if(src[j]==='{')depth++
  else if(src[j]==='}'){
   depth--
   if(depth===0)return src.slice(match.index,j+1)
  }
 }
 throw Error('Unclosed function '+name+' in main.js')
}

function buildDensityField(spine){
 // Exact CPU mirror of the WGSL `density` compute kernel in source/src/shaders.js.
 const NX=320,NY=64,NZ=320,D=new Float32Array(NX*NY*NZ)
 const uhash=(x,y,z)=>{
  let a=Math.imul(x|0,73856093)^Math.imul(y|0,19349663)^Math.imul(z|0,83492791)
  a=Math.imul(a^(a>>>16),2146121005)>>>0
  a=Math.imul(a^(a>>>15),2221713035)>>>0
  return (a^(a>>>16))/4294967296
 }
 const smooth=(e0,e1,x)=>{const t=Math.max(0,Math.min(1,(x-e0)/(e1-e0)));return t*t*(3-2*t)}
 const vn2=(px,pz)=>{
  const ix=Math.floor(px),iz=Math.floor(pz)
  const fx=px-ix,fz=pz-iz
  const hx=fx*fx*(3-2*fx),hz=fz*fz*(3-2*fz)
  const iy=300
  const a00=uhash(ix,iy,iz),a10=uhash(ix+1,iy,iz)
  const a01=uhash(ix,iy,iz+1),a11=uhash(ix+1,iy,iz+1)
  return (a00+(a10-a00)*hx)*(1-hz)+(a01+(a11-a01)*hx)*hz
 }
 const [hx0,hx1,hz0]=spine
 for(let z=0;z<NZ;z++){
  const pz=(z-160)*.5
  for(let x=0;x<NX;x++){
   const px=(x-160)*.5
   const r=Math.hypot(px,pz)
   const h=(1-smooth(hx0,hx1,r))*(hz0+smooth(15,40,r)*(2.6*(vn2(px*.062+300,pz*.062+300)-.5)+.7*(vn2(px*.24+300,pz*.24+300)-.5)))
   const base=x+NX*NY*z
   for(let y=0;y<NY;y++)D[base+y*NX]=(y-8)*.5-h
  }
 }
 return D
}

export function checkTerrainParity(rootDir=process.cwd()){
 const mathSrc=readFileSync(resolve(rootDir,'source/src/math.js'),'utf8')
 const worldSrc=readFileSync(resolve(rootDir,'source/src/world.js'),'utf8')
 const mainSrc=readFileSync(resolve(rootDir,'source/src/main.js'),'utf8')
 const sceneryFn=extractFunction(mainSrc,'scenery')
 const landscapeFn=extractFunction(mainSrc,'landscape')

 const built=[]
 const uploadStub=m=>{
  const handle={id:built.length,mesh:m,n:m.k,v:m,i:m,hash:digestMesh('mesh',m)}
  built.push(handle)
  return handle
 }

 const ctx={
  LV:0,THIN:1,chapter:0,chapters:CHAPTERS,
  B:{VERTEX:1,INDEX:2},
  upload:uploadStub,
  buffer:a=>a,
  volume:a=>a,
  mainPass:{},solidPipe:'solid',solidBG:'solidBG',scenePipe:'scene',sceneBG:'sceneBG',
  skyPipe:'sky',skyBG:'skyBG',seedPipe:'seed',seedBG:'seedBG',instances:'inst',
  drawCells(){},
  mesh(p,h){p._draws.push(h)},
  console,
  Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array,Int32Array,Math,Array,Set,Map
 }
 const sandbox=runInNewContext(
  mathSrc+'\n'+worldSrc+'\n'+sceneryFn+'\n'+landscapeFn+'\n'+
  `const _spine=spine
   const _D=null
   let terrain,valley,farHills,works,giantTree,rampart,cities
   function initTerrain(D){
    clean(D)
    terrain=upload(surfaceNets(D));terrain._role='terrain'
    valley=foothills();valley._role='valley'
    farHills=mountains();farHills._role='farHills'
    works={_role:'works'};giantTree={_role:'giantTree'};rampart={_role:'rampart'}
    cities=chapters.map((_,k)=>({_role:'city_'+k}))
    return {terrain,valley,farHills}
   }
   function runChapter(ch){
    chapter=ch
    const draws=[]
    const pass={
     _draws:draws,
     setPipeline(){},setBindGroup(){},setVertexBuffer(){},draw(){},end(){}
    }
    const enc={beginRenderPass(){return pass}}
    landscape(enc)
    if(draws.filter(h=>h===rampart).length!==(ch===0?1:0))throw Error('Unexpected wall draw in chapter '+ch)
    return draws.filter(h=>h&&['terrain','valley','farHills'].includes(h._role))
   }
   ;({spine:_spine,initTerrain,runChapter})`,
  ctx
 )

 const D=buildDensityField(sandbox.spine)
 const shared=sandbox.initTerrain(D)
 const ridge=shared.farHills.mesh
 let inner=Infinity,peak=0
 for(let i=0;i<ridge.n;i++){
  inner=Math.min(inner,Math.hypot(ridge.v[4*i],ridge.v[4*i+2]+700))
  peak=Math.max(peak,ridge.v[4*i+1])
 }
 if(!(inner>=2200-.001&&peak>=220&&peak<=320))throw Error('Unexpected mountain extent')
 console.log('Mountain radius',inner.toFixed(2),'peak',peak.toFixed(2))
 const buildCount=built.length
 if(buildCount!==3)throw Error('Expected exactly 3 terrain mesh uploads, got '+buildCount)

 // Hash each shared terrain mesh with its explicit role.
 const meshHashes={
  terrain:shared.terrain.hash,
  valley:shared.valley.hash,
  farHills:shared.farHills.hash
 }

 const rows=[]
 for(let ch=0;ch<CHAPTERS.length;ch++){
  const drawn=sandbox.runChapter(ch)
  const roles=drawn.map(h=>h._role)
  const drawData=drawn.map(h=>h._role+':'+h.id+':'+h.hash).join('|')
  const sig=createHash('sha256').update(drawData).digest('hex')
  const hasAll=REQUIRED.every(r=>roles.includes(r))&&roles.length===REQUIRED.length
  rows.push({chapter:CHAPTERS[ch],roles,sig,hasAll})
 }

 const baseSig=rows[0].sig
 let ok=true
 for(const r of rows){
  const match=r.hasAll&&r.sig===baseSig
  if(!match)ok=false
  console.log('terrain',r.chapter.padEnd(7),r.sig,'draws='+r.roles.join(','),match?'PASS':'FAIL')
 }
 console.log('terrain meshes built='+buildCount,'terrain='+meshHashes.terrain.slice(0,12),'valley='+meshHashes.valley.slice(0,12),'farHills='+meshHashes.farHills.slice(0,12))
 if(!ok){
  process.exitCode=1
  throw Error('Terrain parity check failed')
 }
 return {rows,signature:baseSig,meshHashes,buildCount,D}
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  checkTerrainParity(process.cwd())
 }catch(e){
  console.error(e.message)
  process.exit(1)
 }
}
