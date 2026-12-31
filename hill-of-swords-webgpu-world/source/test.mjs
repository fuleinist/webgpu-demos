import './angle.mjs'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
// Exercise the actual field builder on level ground without a GPU.
const src=name=>readFileSync('source/src/'+name+'.js','utf8')
const mesh=runInNewContext(src('math')+'\n'+src('world')+'\nswordField(new Float32Array(N))',{upload:m=>m})
let bottom=Infinity,top=-Infinity,radius=0,faces=0
for(let k=0;k<mesh.n;k++){
 const id=mesh.b[16*k+15],x=mesh.v[4*k]+4.4,y=mesh.v[4*k+1],z=mesh.v[4*k+2]
 assert(![12,13,14].includes(id),'Unexpected legacy material '+id)
 if(id===15||id===16){
   faces++
   bottom=Math.min(y,bottom)
   radius=Math.max(radius,Math.hypot(x,z))
 }
 if(Math.hypot(x,z)<.38)top=Math.max(top,y)
}
assert(faces>100&&bottom<0&&Math.abs(radius-.35)<.001&&Math.abs(top-2.888)<.001,'Dragon Slayer dimensions')
const b=await chromium.launch({args:['--enable-unsafe-webgpu','--ignore-gpu-blocklist','--enable-features=Vulkan,UseSkiaRenderer,WebGPUDeveloperFeatures']})
const p=await b.newPage({viewport:{width:1280,height:720}})
let errs=0,external=0
p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'){if(++errs<9)console.log(m.text().slice(0,1250))}})
p.on('pageerror',e=>{if(++errs<9)console.log(e.stack)})
p.on('request',r=>{if(!r.url().startsWith('file:')){console.log('external',r.url());errs++;external++}})
try{
await p.context().setOffline(true)
let t=Date.now()
await p.goto(pathToFileURL(process.argv[2]||'dev.html').href)
await p.waitForSelector('#enter:enabled',{timeout:12000})
console.log('ready',Date.now()-t)
await p.waitForTimeout(700)
await p.screenshot({path:'verify_out/start.png'})
assert.equal(await p.locator('#enter').textContent(),'Explore the hill')
assert.equal(await p.locator('#hour').inputValue(),'golden')
assert.equal(await p.inputValue('#season'),'summer')
assert.equal(await p.locator('#views option').count(),6)
assert.equal(await p.locator('#views option').nth(3).textContent(),'Dragon Slayer')
assert.doesNotMatch(await p.locator('#menu').textContent(),/standard|tower|flag|banner|monument/i)
await p.click('#enter')
for(let i=1;i<=6&&!errs;i++){
 await p.keyboard.press('Digit'+i);await p.waitForTimeout(350);await p.screenshot({path:'verify_out/check'+i+'.png'})
}
await p.keyboard.press('t')
assert.equal(await p.inputValue('#season'),'winter')
await p.keyboard.press('v')
await p.waitForTimeout(500)
assert.equal(await p.locator('#hour').inputValue(),'dawn')
await p.keyboard.press('f');await p.waitForTimeout(600);await p.keyboard.press('f')
await p.keyboard.press('h');await p.keyboard.press('m');await p.waitForTimeout(550)
assert.match(await p.locator('#hud').textContent(),/^Dawn +Winter/)
console.log(await p.locator('#hud').textContent(),await p.locator('#sound').textContent())
await p.keyboard.press('Escape');await p.waitForTimeout(200);console.log('menu',await p.locator('#menu').isVisible())
}catch(e){console.log(e.message);errs++}
console.log('errors',errs,'network requests',external)
await b.close();process.exitCode=errs?1:0
