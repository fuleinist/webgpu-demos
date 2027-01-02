import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {transformSync} from 'esbuild'
const read=p=>readFileSync(p,'utf8')
const SCENES=['ch1','ch139','extra1','extra2','extra3']
const devOnly=process.argv.includes('--dev')
const minWGSL=s=>s.replace(/\/\*wgsl\*\/`([^`]+)`/g,(_,w)=>'`'+w.replace(/\/\/[^\n]*/g,'').replace(/\s+/g,' ').replace(/ ?([{}()\[\];,:=*\/<>&|!%]) ?/g,'$1')+'`')
for(const name of devOnly?['dev']:['index','readable','dev']){
 const tiny=name==='index',dev=name==='dev'
 let js=['quality','math','../../../shared/grounds/grounds','shaders','world','main','audio',...(dev?['dev']:[])].map(p=>read(p.startsWith('..')?p.slice(3)+'.js':'src/'+p+'.js')).join('\n')
 if(tiny)js=minWGSL(js)
 js='(async()=>{'+js+'\nawait start()})().catch(e=>{document.querySelector("#state").textContent=e.message;console.error(e)})'
 let html=read('template.html')
 if(tiny){
  js=transformSync(js,{minify:true,target:'es2022',legalComments:'none'}).code
  html=html.replace(/<style>([^]*?)<\/style>/,(_,css)=>'<style>'+transformSync(css,{loader:'css',minify:true}).code+'</style>').replace(/>\s+</g,'><')
 }
 html=html.replace('/*APP*/',()=>js)
 if(tiny&&Buffer.byteLength(html)>=150000)throw Error('Reduce index.html below 150000 bytes.')
 writeFileSync('../'+name+'.html',html)
 console.log(name+'.html',Buffer.byteLength(html),gzipSync(html,{level:9}).length)
}
mkdirSync('../scenes',{recursive:true})
for(const id of SCENES){
 let js=read('src/scenes/'+id+'.js')
 if(!devOnly)js=minWGSL(js)
 js='(()=>{\n'+js+'\n})()'
 if(!devOnly)js=transformSync(js,{minify:true,target:'es2022',legalComments:'none'}).code
 writeFileSync('../scenes/'+id+'.js',js)
 console.log('scenes/'+id+'.js',Buffer.byteLength(js),gzipSync(js,{level:9}).length)
}
