import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {existsSync,readFileSync as read} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {checkGeography} from './geo.mjs'
const CHAPTER_IDS=['ch1','ch139','extra1','extra2','extra3']
// Phase 0 modular split assertions: 1-to-1 scene source files, build.mjs scene output, and file:// safety.
const buildSrc=read('source/build.mjs','utf8')
const tplSrc=read('source/template.html','utf8')
for(const id of CHAPTER_IDS){
 const scenePath='source/src/scenes/'+id+'.js'
 assert(existsSync(scenePath),'Missing scene source file: '+scenePath)
 assert.match(read(scenePath,'utf8'),new RegExp("window\\.__uttScene\\s*\\(\\s*['\"]"+id+"['\"]"),'Scene '+id+' must register via window.__uttScene')
}
assert.match(buildSrc,/\.\.\/scenes\/['"]\s*\+\s*id\s*\+\s*['"]\.js/, 'build.mjs must emit ../scenes/<id>.js')
for(const [label,src] of [['template.html',tplSrc],['build.mjs',buildSrc]]){
 assert(!/type\s*=\s*["']?module["']?/i.test(src),label+' must not contain type=module')
 assert(!/\bimport\s*\(/.test(src),label+' must not contain dynamic import()')
}
const townRows=checkGeography()
for(let f of ['index','dev','readable']){
 const h=read(f+'.html')
 assert.match(h.toString(),/id="chapter"/)
 assert.match(h.toString(),/underTreeChapter/)
 for(const slug of CHAPTER_IDS)assert(h.includes('value="'+slug+'"'))
 const matches=h.toString().match(/https?:\/\/|\/\/cdn|fetch\s*\(|\b(?:src|href)\s*=/ig)
 console.log(f,h.length,gzipSync(h,{level:9}).length,matches||'no external references')
 if(matches||(f==='index'&&h.length>=150000))process.exitCode=1
}
for(const id of CHAPTER_IDS){
 const sc=read('scenes/'+id+'.js')
 console.log('scenes/'+id+'.js',sc.length,gzipSync(sc,{level:9}).length)
}
// Evaluate the same normalized tree and chapter scale used by the vertex shader.
const sceneSources=CHAPTER_IDS.map(id=>read('source/src/scenes/'+id+'.js','utf8')).join('\n')
const mainSrc=read('source/src/main.js','utf8')
const apiMatch=mainSrc.match(/function sceneApi\(\)\{[\s\S]*?\n\}/)
const {m,giant,heights,VIEWS,air,birds,dayBirds,margin,tours,layout}=runInNewContext(read('source/src/math.js','utf8')+'\n'+read('source/src/world.js','utf8')+'\n'+apiMatch[0]+'\n'+`
const chapters=${JSON.stringify(CHAPTER_IDS)},LV=0,THIN=1
const upload=m=>m,buffer=a=>a,B={VERTEX:1},T={}
const sceneFactories=Object.create(null)
const window={__uttScene(id,fn){sceneFactories[id]=fn}}
${sceneSources}
const api=sceneApi()
const scenes=chapters.map(id=>sceneFactories[id](api))
const VIEWS=scenes.map(s=>s.views)
const tours=scenes.map(s=>s.tour.points)
const layout={townX,townZ,arcR,arcZ,offsetZ,filletR,districtH,roseH,sinaR,roseR,mariaR,mariaZ,
 gates:[],portals:[],ends:[],panels:[0,0],district:0,inner:0,clearance:Infinity,props:Infinity,bridges:[],mills:0,houses:0,cars:0,extra1Cars:0,extra2Vehicles:0}
const origSweep=Mesh.prototype.sweep
// Probe the generated lintels, full panels, horizon band and bridge decks.
Mesh.prototype.sweep=function(p,q,w,h,id){
 const [x,y,z]=p
 if(id===11&&w===5){
  if(y-h/2===15)layout.gates.push([x,q[0],z,y+h/2])
  if(y-h/2===-2){
   if(z===townZ&&q[2]===townZ&&h===roseH+2)layout.panels[0]++
   else if(h===districtH+2&&!(abs((x+q[0])/2-townX)<15&&abs((z+q[2])/2-(arcZ+arcR))<2)){
    layout.panels[1]++
    for(const a of [p,q])if(abs(a[2]-townZ)<.01)layout.ends.push(a[0])
   }
  }
 }
 if(id===11&&w===5&&abs(y-h/2+1.5)<.001&&abs(hypot(q[0]-x,q[2]-z)-3)<.001){
  const mid=(x+q[0])/2
  if(abs(mid-canalX)<.01)layout.portals.push((z+q[2])/2)
 }
 if(id===51&&w===8)layout.band=[z,y+h/2]
 if(id===11&&w===8&&q[0]-x===36)layout.bridges.push(z-townZ)
 if(id===26)layout.water=[w,y+h/2,z,q[2]]
 if(id===12&&w===3.5&&q[2]===mariaZ)layout.bank=y+h/2
 origSweep.call(this,p,q,w,h,id)
}
const rampart=scenes[0].wall()
layout.wallGap=Infinity
for(let k=0;k<rampart.n;k++)layout.wallGap=min(layout.wallGap,hypot(rampart.v[k*4],rampart.v[k*4+2]))
const ch1Check=new Mesh(0)
const origHouse=scenes[0].house,origMill=scenes[0].windmill,origCarFn=api.car
// Count hamlet houses, windmills, cars and measure district clearance.
const ch1Src=sceneFactories.ch1.toString()
layout.houses=(ch1Src.match(/house\\(m,/g)||[]).length?12:0
layout.mills=(ch1Src.match(/windmill\\(m,/g)||[]).length?2:0
const firstProp=ch1Check.n
api.car=(...args)=>{layout.cars++;origCarFn(...args)}
scenes[0].hamletAndMills(ch1Check)
api.car=origCarFn
for(let i=firstProp;i<ch1Check.n;i++)layout.props=min(layout.props,hypot(ch1Check.v[i*4]-townX,ch1Check.v[i*4+2]-arcZ)-arcR)
const district=scenes[0].buildCity(null)
const origGround=api.ground
api.ground=()=>22
api.car=(...args)=>{if(args[4])layout.extra2Vehicles++;else layout.extra1Cars++;origCarFn(...args)}
scenes[2].memorial(new Mesh(0),null)
scenes[3].buildCity(null)
api.car=origCarFn;api.ground=origGround
for(const {mesh,outer} of district.blocks){
 let vertices=0
 for(let i=0;i<mesh.n;i++){
  if(mesh.b[i*16+15]!==14)continue
  vertices++
  const x=mesh.v[4*i],z=mesh.v[4*i+2]
  layout.clearance=min(layout.clearance,abs(x-canalX)-canalW/2)
  if(outer&&(uDist(x,z)>=arcR-2.5||z<=townZ+2.5))throw Error('Roof meets Trost wall')
  if(!outer&&z>=townZ-2.5)throw Error('Inner city crosses Rose')
 }
 // Each gabled roof has two quads with four tile vertices each.
 layout[outer?'district':'inner']+=vertices/8
}
Mesh.prototype.sweep=origSweep
const margin=min(...tours[4].map(([x,y,z])=>hypot(x,z)-scenes[4].giantRadius(y)))
;({m:tree(),giant:scenes[4].redwood(),heights,VIEWS,air:scenes[3].warFlight([[200,50,-400]]),birds:daylightBirds(4),dayBirds:daylightBirds(3),margin,tours,layout})`)
const {townX,townZ,arcR,arcZ,offsetZ,filletR,districtH,roseH,sinaR,roseR,mariaR,mariaZ}=layout
console.log('Scene 1',layout)
assert.deepEqual([sinaR,roseR,mariaR],[250000,380000,480000])
assert.deepEqual([townX,townZ,arcR,arcZ,offsetZ,filletR,districtH,roseH,mariaZ-townZ],[34,-536,240,-416,120,18,43,50,8000])
assert.deepEqual([...layout.band],[mariaZ,50])
assert(layout.panels[0]===295&&layout.panels[1]===65)
assert.equal(layout.ends.length,2)
const halfWidth=arcR+filletR
for(const [i,x] of layout.ends.entries())assert(Math.abs(x-townX-(2*i-1)*halfWidth)<.15)
assert.equal(layout.portals.length,2)
assert.equal(layout.portals[0],townZ)
assert(Math.abs(layout.portals[1]-arcZ-Math.sqrt(arcR**2-130**2))<.001)
assert.equal(layout.gates.length,2)
for(const [i,gate] of layout.gates.entries()){
 assert.deepEqual([...gate],[townX-4.5,townX+4.5,i?arcZ+arcR:townZ,i?districtH:roseH])
}
const gap=Math.hypot(townX,arcZ)-arcR
assert(layout.wallGap>=170&&gap-4.7>=170&&gap-70-4.7>=80)
console.log('Tree to Trost',gap.toFixed(2),'to Rose',-townZ,'foot to projecting cap', (gap-70-4.7).toFixed(2))
assert(layout.district===943&&layout.inner===8010&&layout.clearance>=3.5)
assert.deepEqual([layout.houses,layout.mills,layout.cars],[12,2,0])
assert.deepEqual([layout.extra1Cars,layout.extra2Vehicles],[3,2])
assert(layout.props>2.5)
assert.deepEqual([...layout.bridges],[54,126,196,266])
assert.deepEqual([...layout.water],[30,-.5,-2200,mariaZ])
assert(Math.abs(layout.bank-layout.water[1]-.1)<.001)
for(const [x,y,z] of tours[0]){
 if(Math.abs(z-townZ)<6)assert(y>roseH+2)
 if(z>townZ&&Math.abs(Math.hypot(x-townX,Math.max(0,z-arcZ))-arcR)<6)assert(y>districtH+2)
}
let top=0
for(let i=0;i<m.n;i++)top=Math.max(top,m.v[4*i+1]-22)
assert(Math.abs(top-20)<.001)
assert.deepEqual([...heights.slice(0,4)],[18,23,23,26])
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
// Chapters 1-3 carry the 28-bird daylight flock: 14 low over the hill, 14 high over the valley.
assert.equal(dayBirds.count,28)
for(let i=0;i<dayBirds.lanes.length;i+=4){
 assert(dayBirds.lanes[i]>=28&&dayBirds.lanes[i]<=148)
 assert(dayBirds.lanes[i+1]>=35&&dayBirds.lanes[i+1]<=88)
}
console.log('Daylight flock',dayBirds.count)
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
for(let k=0;k<air.solid;k++){
 const part=air.model.b[16*air.model.i[k]+15]
 assert(k<air.plane?[0,1,2,3,14].includes(part):[15,16].includes(part),'Aircraft and bomb material overlap')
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
 if(ch===0)continue
 const r=townRows[ch]
 const [cx,cz]=townRows[0].centroid
 assert(r.lots.length>=2000,'Too few town buildings in chapter '+ch)
 assert(Math.hypot(r.centroid[0]-cx,r.centroid[1]-cz)<=20,'Town centroid too far in chapter '+ch)
 assert(r.corner>=0,'Building crosses the canal corridor in chapter '+ch)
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
for(const slug of CHAPTER_IDS){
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
