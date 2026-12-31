import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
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
const {m,heights,VIEWS,townRows}=runInNewContext(read('source/src/math.js','utf8')+'\n'+read('source/src/world.js','utf8')+`
const townRows=[]
const origSweep=Mesh.prototype.sweep
for(let ch=0;ch<5;ch++){
 let cnt=0,sx=0,sz=0
 Mesh.prototype.sweep=function(p,q,w,h,id){
  let isLot=(ch<2&&id===undefined)||(ch===2&&id===15&&w>6&&h>6)||(ch===3&&id===16&&w>6&&h>6)||(ch===4&&(id===16||id===24)&&w>6&&h>6)
  if(isLot){cnt++;sx+=(p[0]+q[0])/2;sz+=(p[2]+q[2])/2}
  origSweep.call(this,p,q,w,h,id)
 }
 town(ch)
 Mesh.prototype.sweep=origSweep
 townRows.push({ch,count:cnt,cx:sx/cnt,cz:sz/cnt,dist:hypot(sx/cnt,sz/cnt-townZ)})
}
;({m:tree(),heights,VIEWS,townRows})`)
let top=0
for(let i=0;i<m.n;i++)top=Math.max(top,m.v[4*i+1]-22)
assert(Math.abs(top-20)<.001)
assert.deepEqual([...heights.slice(0,4)],[18,20,20,26])
assert(top*heights[4]/20>=30,'Giant tree below 30 m')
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
