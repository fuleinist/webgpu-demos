import './angle.mjs'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {mkdirSync} from 'node:fs'
const b=await chromium.launch({args:['--enable-unsafe-webgpu','--ignore-gpu-blocklist','--enable-features=Vulkan,UseSkiaRenderer,WebGPUDeveloperFeatures']})
const p=await b.newPage({viewport:{width:1280,height:720}})
let errs=0
p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){if(++errs<9)console.log(m.text().slice(0,1250))}})
p.on('pageerror',e=>{if(++errs<9)console.log(e.stack)})
p.on('request',r=>{if(!r.url().startsWith('file:')){console.log('external',r.url());errs++}})
try{
await p.context().setOffline(true)
let t=Date.now()
await p.goto(pathToFileURL(process.argv[2]||'dev.html').href)
await p.waitForSelector('#enter:enabled',{timeout:12000})
console.log('ready',Date.now()-t)
await p.waitForTimeout(700)
await p.screenshot({path:'verify_out/start.png'})
await p.click('#enter')
for(let i=1;i<=6&&!errs;i++){
 await p.keyboard.press('Digit'+i);await p.waitForTimeout(350);await p.screenshot({path:'verify_out/check'+i+'.png'})
}
for(let w=0;w<6&&!errs;w++){
 await p.selectOption('#weather',String(w));await p.waitForTimeout(300)
}
await p.keyboard.press('BracketLeft');await p.keyboard.press('BracketRight');await p.keyboard.press('KeyT')
await p.keyboard.press('h');await p.keyboard.press('m');await p.waitForTimeout(550)
console.log(await p.locator('#hud').textContent(),await p.locator('#sound').textContent())
await p.keyboard.press('Escape');await p.waitForTimeout(200);console.log('menu',await p.locator('#menu').isVisible())
}catch(e){console.log(e.message);errs++}
console.log('errors',errs)
await b.close();process.exitCode=errs?1:0
