import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {readFileSync as read} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {checkTerrainParity} from './terrain.mjs'
checkTerrainParity(process.cwd())
for(let f of ['index','dev','readable']){
 const h=read(f+'.html')
 assert.match(h.toString(),/id="chapter"/)
 assert.match(h.toString(),/underTreeChapter/)
 for(const slug of ['ch1','ch139','extra1','extra2','extra3'])assert(h.includes('value="'+slug+'"'))
 const matches=h.toString().match(/https?:\/\/|\/\/cdn|fetch\s*\(|\b(?:src|href)\s*=/ig)
 console.log(f,h.length,gzipSync(h,{level:9}).length,matches||'no external references')
 if(matches||(f==='index'&&h.length>=150000))process.exitCode=1
}
// Evaluate the same normalized tree and chapter scale used by the vertex shader.
const {m,giant,heights,VIEWS,townRows,air,birds,margin,tours,layout}=runInNewContext(read('source/src/math.js','utf8')+'\n'+read('source/src/world.js','utf8')+`
const townRows=[]
const layout={outerR,ringR,districtR,removed:{wall:0,gate:0,canal:0},clearance:Infinity,bridges:0}
const reserve=reservedLot
reservedLot=(...args)=>{
 const reason=reserve(...args)
 if(reason)layout.removed[reason]++
 return reason
}
const origSweep=Mesh.prototype.sweep
for(let ch=0;ch<5;ch++){
 let cnt=0,sx=0,sz=0
 Mesh.prototype.sweep=function(p,q,w,h,id){
  let isLot=(ch<2&&id===undefined)||(ch===2&&id===15&&w>6&&h>6)||(ch===3&&id===16&&w>6&&h>6)||(ch===4&&(id===16||id===24)&&w>6&&h>6)
  if(isLot){cnt++;sx+=(p[0]+q[0])/2;sz+=(p[2]+q[2])/2}
  origSweep.call(this,p,q,w,h,id)
 }
 const blocks=town(ch)
 if(!ch)for(let i=0;i<blocks.n;i++){
  if(blocks.b[16*i+15]!==14)continue
  const t=canalOffset(blocks.v[i*4],blocks.v[i*4+2])
  layout.clearance=min(layout.clearance,abs(t)-8)
 }
 Mesh.prototype.sweep=origSweep
 townRows.push({ch,count:cnt,cx:sx/cnt,cz:sz/cnt,dist:hypot(sx/cnt,sz/cnt-townZ)})
}
const upload=m=>m,buffer=a=>a,B={VERTEX:1}
const channel=new Mesh(13)
channel.sweep=function(p,q,w,h,id){
 if(id===11&&canalOffset(p[0],p[2])<-8&&canalOffset(q[0],q[2])>8)layout.bridges++
 origSweep.call(this,p,q,w,h,id)
}
canal(channel)
const samples=layout.samples={}
let first=Infinity,last=-Infinity
for(let i=0;i<channel.n;i++){
 const x=channel.v[i*4],y=channel.v[i*4+1],z=channel.v[i*4+2]
 const s=Math.round(x*canalX+(z-townZ)*canalZ),t=abs(canalOffset(x,z)),id=channel.b[16*i+15]
 if(id===26){first=min(first,s);last=max(last,s)}
 if(![120,600,700].includes(s))continue
 const sample=samples[s]??={}
 if(id===26){sample.width=2*t;sample.water=y}
 if((id===12||id===25)&&y>0)sample.bank=y
}
layout.length=last-first
const props=new Mesh(13)
hamletAndMills(props)
let edge=0
for(let i=0;i<props.n;i++)edge=max(edge,hypot(props.v[i*4]-outerR*sin(aGate),props.v[i*4+2]-townZ-outerR*cos(aGate)))
layout.propRadius=edge
const margin=min(...tours[4].map(([x,y,z])=>hypot(x,z)-giantRadius(y)))
;({m:tree(),giant:redwood(),heights,VIEWS,townRows,air:flight([[200,50,-400]]),birds:flight(null),margin,tours,layout})`)
const {outerR:R,districtR:r,ringR,removed,clearance,bridges,samples}=layout
// Area of the district circle outside Maria, including the two curved ends.
const area=r*r*Math.acos(-r/(2*R))-R*R*Math.acos(1-r*r/(2*R*R))+.5*r*Math.sqrt(4*R*R-r*r)
const fraction=area/(Math.PI*R*R)
assert(fraction<=.02&&layout.propRadius<r-2.5)
assert(ringR.length===2&&removed.wall>0&&removed.gate>0)
assert(layout.length>=1600&&clearance>=3.5&&bridges>=3)
assert.equal(Object.keys(samples).length,3)
for(const [s,{water,bank,width}] of Object.entries(samples)){
 assert(bank-water>=.4&&bank-water<=.8&&Math.abs(width-(s==='700'?28:16))<.001)
 console.log('Canal at',s,'width',width.toFixed(2),'water',water,'bank',bank.toFixed(2))
}
console.log('Canal length',layout.length,'minimum roof setback',clearance.toFixed(3),'bridges',bridges)
console.log('Radii',R,ringR,r,'district',area.toFixed(2),(100*fraction).toFixed(3)+'%','props',layout.propRadius.toFixed(2),'removed',removed)
let top=0
for(let i=0;i<m.n;i++)top=Math.max(top,m.v[4*i+1]-22)
assert(Math.abs(top-20)<.001)
assert.deepEqual([...heights.slice(0,4)],[18,20,20,26])
assert.equal(heights[4],168)
let crown=0
for(let i=0;i<giant.n;i++)crown=Math.max(crown,giant.v[4*i+1])
assert(crown-22>=160,'Giant tree below 160 m')
assert(Math.abs(crown-22-heights[4])<.001,'Unexpected crown height')
assert(margin>0,'Giant tree intersects tour')
console.log('Giant top',crown,'minimum tour margin',margin.toFixed(2))
let orbitGap=Infinity
for(let i=0;i<birds.lanes.length;i+=4){
 assert(birds.lanes[i]>=96&&birds.lanes[i]<=144)
 assert(birds.lanes[i+1]-crown>=8.42&&birds.lanes[i+1]-crown<=21.58)
 for(const [x,y,z] of tours[4]){
  orbitGap=Math.min(orbitGap,Math.hypot(Math.hypot(x,z)-birds.lanes[i],y-birds.lanes[i+1]))
 }
}
assert(orbitGap>2,'Bird orbit intersects tour')
console.log('Bird orbit clearance',orbitGap.toFixed(2))
assert.equal(air.count,48)
assert.equal(air.lanes.length,48*4)
assert.equal(air.model.k-air.solid,3*10*6,'Unexpected geometry after the impact quads')
function extent(begin,end,axis){
 let lo=Infinity,hi=-Infinity
 for(let k=begin;k<end;k++){
  const value=air.model.v[4*air.model.i[k]+axis]
  lo=Math.min(lo,value);hi=Math.max(hi,value)
 }
 return hi-lo
}
const bomb=(air.solid-air.plane)/3
assert(Math.abs(extent(0,air.plane,2)-18.9)<.001)
assert(Math.abs(extent(0,air.plane,0)-11.6)<.001)
assert(Math.abs(extent(air.plane,air.plane+bomb,0)-2.4)<.001)
console.log('Triangles per aircraft',air.plane/3,'per bomb',bomb/3)
console.log('Summit tree heights',heights)
const allLabels=new Set()
for(let ch=0;ch<5;ch++){
 assert.equal(VIEWS[ch].length,6,'Expected 6 views for chapter '+ch)
 for(const v of VIEWS[ch])allLabels.add(v[0])
 const r=townRows[ch]
 assert(r.count>=2000,'Too few town buildings in chapter '+ch+': '+r.count)
 assert(r.dist<=20,'Town centroid too far in chapter '+ch+': '+r.dist)
 console.log('town',ch,'count',r.count,'centroid',r.cx.toFixed(2),r.cz.toFixed(2),'dist',r.dist.toFixed(2))
}
assert.equal(allLabels.size,30,'Expected 30 unique view labels')
function timings(report){
 console.log(report.profile,report.passedNoErrors,report.benchText,report.consoleErrors.length,report.pageErrors.length)
 const metrics=report.benchText.match(/LV (\d) (\d+x\d+) GPU [\d.]+ s, n=(\d+), avg ([\d.]+) ms, p99 ([\d.]+) ms, max ([\d.]+) ms, RAF ([\d.]+) fps/)
 const lv=report.qualityLevel
 if(!/^To You, 2,000 Years From Now +.+ \/ /.test(report.benchText)||report.pageErrors.length||report.consoleErrors.length
   ||!report.passedNoErrors||!metrics||/swiftshader|llvmpipe|software/i.test(report.benchText)
   ||+metrics[1]!==lv||metrics[2]!==report.viewport||!+metrics[3]
   ||+metrics[4]>[11,16.7,33.3][lv]||+metrics[6]>[16.7,22,50][lv]
   ||(lv===1&&+metrics[5]>20)||+metrics[7]<(lv===2?30:59.5))process.exitCode=1
}
for(let path of process.argv.slice(2)){
 const report=JSON.parse(read(path+'/verify_report.json'))
 timings(report)
 const lv=report.qualityLevel
 const names=Array.from({length:12},(_,j)=>(j<6?'pose':'fly')+'_'+(j%6+1))
 const means=[],spread=[]
 for(const [j,base] of names.entries()){
 let name=base+'.png'
 const p=PNG.sync.read(read(path+'/'+name))
 if(p.width!==parseInt(report.viewport)*(lv===2?2:1)||p.height!==+report.viewport.split('x')[1]*(lv===2?2:1))throw Error('Wrong capture size for '+name)
 let sum=0,sq=0
 for(let i=0;i<p.data.length;i+=4){
 let l=.21*p.data[i]+.72*p.data[i+1]+.07*p.data[i+2]
 sum+=l;sq+=l*l
 }
 let mean=sum/p.width/p.height,sigma=Math.sqrt(sq/p.width/p.height-mean**2)
 means.push(Math.round(mean));spread.push(Math.round(sigma))
 assert(mean>=5&&sigma>=4,'Dark or blank frame '+name)
 }
 console.log('luma',means.join(' '),'sd',spread.join(' '))
}
const colours=[],levels=[]
for(const slug of ['ch1','ch139','extra1','extra2','extra3']){
 const dir='verify_out/chapters/'+slug
 const rep=JSON.parse(read(dir+'/verify_report.json'))
 assert(rep.passedNoErrors&&rep.poses.length===1&&!rep.pageErrors.length&&!rep.consoleErrors.length)
 const p=PNG.sync.read(read(dir+'/pose_1.png'))
 assert(p.width===2560&&p.height===1440)
 const rgb=[0,0,0]
 for(let i=0;i<p.data.length;i+=4)for(let j=0;j<3;j++)rgb[j]+=p.data[i+j]
 const mean=rgb.map(v=>v/(p.width*p.height))
 const luma=.2126*mean[0]+.7152*mean[1]+.0722*mean[2]
 assert(luma>=5&&luma<=250)
 for(const prior of colours)assert(Math.hypot(...mean.map((v,j)=>v-prior[j]))>15,'Duplicate chapter '+slug)
 for(const prior of levels)assert(Math.abs(luma-prior)>=7,"Similar chapter luma "+slug)
 levels.push(luma)
 colours.push(mean)
 console.log(slug,mean.map(Math.round),luma.toFixed(2))
}
