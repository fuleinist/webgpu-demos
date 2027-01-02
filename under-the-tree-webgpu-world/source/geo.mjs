import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {runInNewContext} from 'node:vm'
import {checkTerrainParity,extractFunction} from './terrain.mjs'

// Run in the generator's lexical scope. Count foundations, not roof details or debris.
function measure(D,names){
 const rows=[],sweep=Mesh.prototype.sweep
 const span=2*halfArc*180/PI,width=2*arcR,tip=arcZ+arcR
 const gap=(x,z)=>min(z-townZ,arcR-uDist(x,z))
 const sites=[[66,-376],...bridges.map(s=>[canalX,townZ+s])]
 const margins=sites.map(([x,z])=>gap(x,z))
 console.log('Trost R, leg, fillet, degrees, mouth, belly, tip, keep and bridge margins',arcR,offsetZ,filletR,span,width,2*arcR,tip,...margins,'wall only',...sites.map(([x,z])=>arcR-uDist(x,z)))
 assert(offsetZ>0&&span===180&&width===2*arcR&&filletR===18&&tip<=-176)
 assert(margins.every(d=>d>0))
 // Check the ramps as well as the water crossing.
 for(const s of bridges)for(const side of [-1,1])for(const dz of [-4,4])
  assert(gap(canalX+side*31,townZ+s+dz)>0)
 const counts=[0,0,0,0]
 Mesh.prototype.sweep=function(p,q,w,h,id){
  if(id===11&&w===5){
   if(p[1]-h/2===-2)counts[p[2]===townZ&&q[2]===townZ?0:1]++
   if(p[1]-h/2===15)counts[2]++
  }
  if(id===51&&w===8)counts[3]++
  sweep.call(this,p,q,w,h,id)
 }
 rampart=scenes[0].wall()
 // The summit is a plateau. Locate the centre of the level inner disc along both axes.
 const height=ground(D,0,0)
 function axis(dx,dz){
  let a=0,b=0
  while(a>-70&&ground(D,(a-.5)*dx,(a-.5)*dz)===height)a-=.5
  while(b<70&&ground(D,(b+.5)*dx,(b+.5)*dz)===height)b+=.5
  return (a+b)/2
 }
 const hill=[axis(1,0),axis(0,1),height]
 // Mean of the 40 collar samples at ground level. The hollow tree has an open
 // collar, so recover its centre from the two symmetric arch jambs and radius.
 const base=[0,0],giant=[0,0]
 for(let j=0;j<2;j++){
  for(let k=40;k<80;k++)base[j]+=works.v[k*4+j*2]/40
  giant[j]=(giantTree.v[73*4+j*2]+giantTree.v[145*4+j*2])/2-
   4*sqrt(4.63**2-.825**2)*(j?cos(.46):sin(.46))
 }
 const plan=trost
 for(chapter=0;chapter<names.length;chapter++){
  const foundations=new Map()
  const path=scenes[chapter].tour.points.filter(p=>p[2]<-170)
  let end=0
  trost=(...args)=>{const m=plan(...args);end=m.n;return m}
  Mesh.prototype.sweep=function(p,q,w,h,id){
   if(w>4&&h>4&&q[1]-p[1]>5&&[undefined,13,15,16,24].includes(id)){
    if(!foundations.has(this))foundations.set(this,new Map())
    // Spires stand on existing foundations.
    const key=p[0]+','+p[2],list=foundations.get(this)
    if(!list.has(key))list.set(key,[p[0],p[2],this.n])
   }
   sweep.call(this,p,q,w,h,id)
  }
  const sc=scenes[chapter]=sceneFactories[names[chapter]](sceneApi())
  const cityMesh=cities[chapter]=sc.buildCity(D),pass=[]
  assert(foundations.get(cityMesh)?.has('66,-376'),names[chapter]+' keep')
  scenery(pass,true)
  assert(pass.includes(cityMesh)&&pass.includes(chapter===4?giantTree:works))
  const walls=counts.map(n=>n*pass.filter(m=>m===rampart).length)
  const lots=[],box=[Infinity,-Infinity,Infinity,-Infinity]
  let clearance=Infinity,props=0,corner=Infinity
  for(const m of [cityMesh,...(cityMesh.blocks||[]).map(b=>b.mesh)]){
   assert(pass.includes(m))
   const block=m!==cityMesh
   if(block){
    const pads=Array.from(foundations.get(m).values())
    for(let i=0;i<pads.length;i++){
     const [x,z,start]=pads[i]
     lots.push([x,z])
     if(z>townZ)assert(gap(x,z)>=10,'Outside district '+x+','+z)
     if(!chapter)continue
     // Check the full roof, including any turret, where the later tours cross lots.
     const stop=i+1<pads.length?pads[i+1][2]:m.n
     let top=-Infinity,radius=0
     for(let k=start;k<stop;k++){
      top=max(top,m.v[k*4+1])
      radius=max(radius,hypot(m.v[k*4]-x,m.v[k*4+2]-z))
     }
     assert(!path.some(([a,b,c])=>b<top+.5&&hypot(a-x,c-z)<radius+.5),names[chapter]+' tour near '+x+','+z)
    }
   }
   for(let k=0;k<m.n;k++){
    const x=m.v[k*4],z=m.v[k*4+2],r=hypot(x,z)
    if(chapter){
     const id=m.b[k*16+15]
     assert(id!==11&&id!==51&&id!==26,'Wall or water in '+names[chapter])
    }
    if(!block&&k>=end){
     if(chapter)props=max(props,r)
     continue
    }
    clearance=min(clearance,r)
    if(block){
     box[0]=min(box[0],x);box[1]=max(box[1],x)
     box[2]=min(box[2],z);box[3]=max(box[3],z)
     corner=min(corner,abs(x-canalX)-canalW/2)
     if(chapter>=2&&z>=-232)assert(abs(x-avenueX(z))>=3.5,names[chapter]+' lot on drive')
    }
   }
  }
  const centroid=[0,1].map(j=>lots.reduce((s,p)=>s+p[j],0)/lots.length)
  const footprint=[0,1].flatMap(j=>{
   const axis=lots.map(p=>p[j])
   return [min(...axis),max(...axis)]
  })
  const area=(box[1]-box[0])*(box[3]-box[2])
  rows.push({name:names[chapter],hill,tree:chapter===4?giant:base,lots,centroid,footprint,box,area,clearance,props,corner,walls})
  cities[chapter]=null
 }
 return rows
}

export function checkGeography(root=process.cwd()){
 const {rows:chapters,D,signature}=checkTerrainParity(root)
 assert.equal(signature,'5e036e2f34093ca60b71760e592eab6a99c0297a8684cb847daeb6126d196838')
 const src=name=>readFileSync(resolve(root,'source/src/'+name+'.js'),'utf8')
 const slugs=chapters.map(r=>r.chapter)
 const sceneSources=slugs.map(id=>src('scenes/'+id)).join('\n')
 const rows=runInNewContext([src('math'),src('world'),extractFunction(src('main'),'scenery'),
  'const chapters='+JSON.stringify(slugs),
  'const upload=m=>m,buffer=a=>a,B={VERTEX:1},T={},mesh=(pass,m)=>pass.push(m)',
  'const sceneFactories=Object.create(null);const window={__uttScene(id,fn){sceneFactories[id]=fn}}',
  sceneSources,
  extractFunction(src('main'),'sceneApi'),
  'const scenes=chapters.map(id=>sceneFactories[id](sceneApi()))',
  'const terrain={},valley={},cities=[],works=tree(),giantTree=scenes[4].redwood(D)',
  'let chapter,rampart',measure.toString(),'measure(D,names)'
 ].join('\n'),{D,console,names:slugs,assert,LV:0,THIN:1})
 const ref=rows[0],fmt=a=>a.map(v=>Number(v.toFixed(2))).join(',')
 console.log('Chapter | Hill X,Z,Y | Tree X,Z (extra3 giant) | Lots | Centroid X,Z | Foundation bounds | Mesh minX,maxX,minZ,maxZ | Box m² | Gap m | Props radius | Rose,district,gates,band | Offset X,Z | Signature')
 for(const r of rows){
  r.offset=r.centroid.map((v,j)=>v-ref.centroid[j])
  const sig=createHash('sha256').update(JSON.stringify([r.walls,r.offset])).digest('hex').slice(0,12)
  console.log([r.name,fmt(r.hill),fmt(r.tree),r.lots.length,fmt(r.centroid),fmt(r.footprint),fmt(r.box),Math.round(r.area),
   r.clearance.toFixed(2),r===ref?"n/a":r.props.toFixed(2),r.walls.join(','),fmt(r.offset),sig].join(' | '))
 }
 for(const r of rows){
  assert.deepEqual([...r.hill],[0,0,22],r.name+' summit')
  assert(Math.hypot(...r.tree)<.001,r.name+' tree base')
  assert.deepEqual([...r.footprint],[...ref.footprint],r.name+' footprint')
  assert.deepEqual([...r.offset],[0,0],r.name+' city centre')
  for(let j=0;j<4;j++){
   const k=j&~1
   assert(Math.abs(r.box[j]-ref.box[j])<=.05*(ref.box[k+1]-ref.box[k]),r.name+' extent '+j)
  }
  assert(r.clearance>=170&&r.props<r.clearance,r.name+' hill clearance')
  assert(r.corner>=0,r.name+' canal corridor')
  assert.equal(r.lots.filter(([,z])=>z>-536).length,943,r.name+' district lots')
  assert.equal(r.lots.length,8953,r.name+' total lots')
  assert.deepEqual([...r.walls],r===ref?[295,67,2,1]:[0,0,0,0],r.name+' walls')
  assert(r.lots.length===ref.lots.length&&r.lots.every(([x,z],i)=>x===ref.lots[i][0]&&z===ref.lots[i][1]),r.name+' street plan')
 }
 return rows
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))checkGeography()
