import {readFileSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {transformSync} from 'esbuild'
const read=p=>readFileSync(p,'utf8')
for(const name of process.argv.includes('--dev')?['dev']:['index','readable','dev']){
 const tiny=name==='index', dev=name==='dev'
 let js=['quality','math','../../../shared/grounds/grounds','shaders','world','main','audio',...(dev?['dev']:[])].map(p=>read(p.startsWith('..')?p.slice(3)+'.js':'src/'+p+'.js')).join('\n')
 if(tiny)js=js.replace(/\/\*wgsl\*\/`([^`]+)`/g,(_,s)=>'`'+s.replace(/\/\/[^\n]*/g,'').replace(/\s+/g,' ').replace(/ ?([{}()\[\];,:=*\/<>&|!%]) ?/g,'$1')+'`')
 js='(async()=>{'+js+'\nawait start()})().catch(e=>{document.querySelector("#state").textContent=e.message;console.error(e)})'
 let html=read('template.html')
 if(tiny){
 js=transformSync(js,{minify:true,target:'es2022',legalComments:'none'}).code
 html=html.replace(/<style>([^]*?)<\/style>/,(_,css)=>'<style>'+transformSync(css,{loader:'css',minify:true}).code+'</style>').replace(/>\s+</g,'><')
 }
 html=html.replace('/*APP*/',()=>js)
 if(tiny&&Buffer.byteLength(html)>=150000)throw Error('Reduce index.html below 150000 bytes.')
 writeFileSync('../'+name+'.html',html)
 console.log(name,Buffer.byteLength(html),gzipSync(html,{level:9}).length)
}
