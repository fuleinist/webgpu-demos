import './angle.mjs'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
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
const chapters=['ch1','ch139','extra1','extra2','extra3']
assert.equal(await p.inputValue('#chapter'),'ch1')
assert.equal(await p.locator('#views option').count(),6)
assert.deepEqual(await p.locator('#chapter option').evaluateAll(a=>a.map(o=>o.value)),chapters)
await p.click('#enter')
for(let i=1;i<=6&&!errs;i++){
 await p.keyboard.press('Digit'+i);await p.waitForTimeout(350);await p.screenshot({path:'verify_out/check'+i+'.png'})
}
const seenViews=new Set()
const recordViews=async()=>{
 const labels=await p.locator('#views option').evaluateAll(a=>a.map(o=>o.textContent))
 assert.equal(labels.length,6)
 seenViews.add(labels.join('|'))
}
await recordViews()
for(const step of [1,4]){
 for(let k=1;k<=5;k++){
  await p.keyboard.press(step===1?'c':'x')
  assert.equal(await p.inputValue('#chapter'),chapters[k*step%5])
  assert.equal(await p.evaluate(()=>localStorage.underTreeChapter),chapters[k*step%5])
  await recordViews()
  await p.waitForTimeout(240)
 }
}
assert.equal(seenViews.size,5,'Expected 5 distinct per-chapter view label sets')
await p.keyboard.press('c')
await p.keyboard.press('f');await p.waitForTimeout(600);await p.keyboard.press('f')
await p.keyboard.press('h');await p.keyboard.press('m');await p.waitForTimeout(550)
assert.match(await p.locator('#hud').textContent(),/^Toward the Tree.* · /)
console.log(await p.locator('#hud').textContent(),await p.locator('#sound').textContent())
await p.keyboard.press('Escape');await p.waitForTimeout(200);assert(await p.locator('#menu').isVisible())
}catch(e){console.log(e.message);errs++}
console.log('errors',errs,'network requests',external)
await b.close();process.exitCode=errs?1:0
