import assert from 'node:assert/strict'
import {PNG} from 'pngjs'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {gzipSync} from 'node:zlib'
for(let f of ['index','dev','readable']){
 const h=read(f+'.html')
 assert.match(h.toString(),/id="season"[^>]*><option value="summer">Summer<\/option><option value="winter">Winter/)
 assert.match(h.toString(),/hillSeason/)
 assert.match(h.toString(),/>Dragon Slayer</)
 assert.doesNotMatch(h.toString(),/\b(?:flag|banner|standard|monument|tower|whistle)s?\b|id\s*==\s*1[234]u/i)
 const matches=h.toString().match(/https?:\/\/|\/\/cdn|fetch\s*\(|\b(?:src|href)\s*=/ig)
 console.log(f,h.length,gzipSync(h,{level:9}).length,matches||'no external references')
 if(matches||(f==='index'&&h.length>=150000))process.exitCode=1
}
assert.match(read('source/src/world.js','utf8'),/dragonSlayer\(m,ground\(D,-4\.4,0\)\)/)
function timings(report){
 console.log(report.profile,report.passedNoErrors,report.benchText,report.consoleErrors.length,report.pageErrors.length)
 const metrics=report.benchText.match(/LV (\d) (\d+x\d+) GPU [\d.]+ s, n=(\d+), avg ([\d.]+) ms, p99 ([\d.]+) ms, max ([\d.]+) ms, RAF ([\d.]+) fps/)
 const lv=report.qualityLevel
 if(!/^(Golden hour|Dawn|Noon|Dusk|Night) +(Summer|Winter) +.+ \/ /.test(report.benchText)||report.pageErrors.length||report.consoleErrors.length
   ||!report.passedNoErrors||!metrics||/swiftshader|llvmpipe|software/i.test(report.benchText)
   ||+metrics[1]!==lv||metrics[2]!==report.viewport||!+metrics[3]
   ||+metrics[4]>[11,16.7,33.3][lv]||+metrics[6]>[16.7,22,50][lv]
   ||(lv===1&&+metrics[5]>20)||+metrics[7]<(lv===2?30:59.5))process.exitCode=1
}
for(let path of process.argv.slice(2)){
 const report=JSON.parse(read(path+'/verify_report.json'))
 assert.match(report.benchText,/^Golden hour +Summer /)
 timings(report)
 const lv=report.qualityLevel
 for(const cold of lv?[false]:[false,true]){
 if(cold){
   const winter=JSON.parse(read(path+'/winter.json'))
   assert.deepEqual(winter.errors,[])
   assert.match(winter.benchText,/^Golden hour +Winter /)
   timings({...report,benchText:winter.benchText})
 }
 const sheet=new PNG({width:1440,height:1080}),means=[],spread=[]
 const names=Array.from({length:12},(_,j)=>(j<6?(cold?'winter':'pose'):(cold?'winter-fly':'fly'))+'_'+(j%6+1))
 if(!lv)for(const slug of ['dawn','noon','dusk','night'])names.push((cold?'winter-hour-':'hour-')+slug)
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
 if(cold&&j<6){
   let white=0
   for(let i=4*p.width*Math.floor(p.height*.55);i<p.data.length;i+=4){
     if(Math.min(p.data[i],p.data[i+1],p.data[i+2])>140&&p.data[i+2]>=p.data[i]-20)white++
   }
   assert(white>.12*p.width*p.height,'Insufficient snow in '+name)
 }
 if(j>=12)continue
 for(let y=0;y<270;y++)for(let x=0;x<480;x++){
 let a=4*((Math.floor(j/3)*270+y)*1440+(j%3)*480+x)
 // Average each thumbnail pixel to retain fine grass and sword edges.
 let r=0,g=0,b=0,n=0
 const right=Math.floor((x+1)*p.width/480),bottom=Math.floor((y+1)*p.height/270)
 for(let v=Math.floor(y*p.height/270);v<bottom;v++){
   for(let u=Math.floor(x*p.width/480);u<right;u++){
     let off=4*(v*p.width+u)
     r+=p.data[off];g+=p.data[off+1];b+=p.data[off+2];n++
   }
 }
 sheet.data[a]=Math.round(r/n);sheet.data[a+1]=Math.round(g/n)
 sheet.data[a+2]=Math.round(b/n);sheet.data[a+3]=255
 }
 }
 console.log('luma',means.join(' '),'sd',spread.join(' '))
 write(path+(cold?'/winter-strip.png':'/strip.png'),PNG.sync.write(sheet))
 }
}
