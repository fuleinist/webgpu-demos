import {PNG} from 'pngjs'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {gzipSync} from 'node:zlib'
for(let f of ['index','dev','readable']){
 const h=read(f+'.html')
 const matches=h.toString().match(/https?:\/\/|\/\/cdn|fetch\s*\(|\b(?:src|href)\s*=/ig)
 console.log(f,h.length,gzipSync(h,{level:9}).length,matches||'no external references')
 if(matches||(f==='index'&&h.length>=150000))process.exitCode=1
}
for(let path of process.argv.slice(2)){
 const report=JSON.parse(read(path+'/verify_report.json'))
 console.log(report.profile,report.passedNoErrors,report.benchText,report.consoleErrors.length,report.pageErrors.length)
 const metrics=report.benchText.match(/LV (\d) (\d+x\d+) GPU [\d.]+ s, n=(\d+), avg ([\d.]+) ms, p99 ([\d.]+) ms, max ([\d.]+) ms, RAF ([\d.]+) fps/)
 const lv=report.qualityLevel
 if(!/^(Summer|Winter) /.test(report.benchText)||report.pageErrors.length||report.consoleErrors.length
   ||!report.passedNoErrors||!metrics||/swiftshader/i.test(report.benchText)
   ||+metrics[1]!==lv||metrics[2]!==report.viewport||!+metrics[3]
   ||+metrics[4]>[11,16.7,33.3][lv]||(!lv&&+metrics[6]>16.7)
   ||(lv===1&&+metrics[5]>20)||+metrics[7]<59.5)process.exitCode=1
 const sheet=new PNG({width:1440,height:1080}),means=[],spread=[]
 for(let j=0;j<12;j++){
 let name=(j<6?'pose':'fly')+'_'+(j%6+1)+'.png'
 const p=PNG.sync.read(read(path+'/'+name))
 if(p.width!==parseInt(report.viewport)*(lv===2?2:1)||p.height!==+report.viewport.split('x')[1]*(lv===2?2:1))throw Error('Wrong capture size for '+name)
 let sum=0,sq=0
 for(let i=0;i<p.data.length;i+=4){
 let l=.21*p.data[i]+.72*p.data[i+1]+.07*p.data[i+2]
 sum+=l;sq+=l*l
 }
 let mean=sum/p.width/p.height,sigma=Math.sqrt(sq/p.width/p.height-mean**2)
 means.push(Math.round(mean));spread.push(Math.round(sigma))
 if(mean<5||sigma<4)process.exitCode=1
 for(let y=0;y<270;y++)for(let x=0;x<480;x++){
 let a=4*((Math.floor(j/3)*270+y)*1440+(j%3)*480+x)
 let b=4*(Math.floor(y*p.height/270)*p.width+Math.floor(x*p.width/480))
 for(let c=0;c<4;c++)sheet.data[a+c]=p.data[b+c]
 }
 }
 console.log('luma',means.join(' '),'sd',spread.join(' '))
 write(path+'/strip.png',PNG.sync.write(sheet))
}
