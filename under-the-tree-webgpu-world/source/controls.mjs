import './angle.mjs'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-webgpu','--ignore-gpu-blocklist']})
try{
 for(let touch of [false,true]){
 const p=await browser.newPage({viewport:{width:touch?844:1440,height:touch?390:810},isMobile:touch,hasTouch:touch})
 let errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())})
 p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 await p.context().setOffline(true)
 await p.goto(pathToFileURL('index.html').href)
 const ready=async()=>{await p.waitForSelector('#enter:enabled',{timeout:15000});await p.waitForTimeout(500)}
 await ready()
 const selected=()=>p.inputValue('#chapter')
 assert.equal(await selected(),'ch1')
 await p.selectOption('#chapter','extra2')
 assert.equal(await p.evaluate(()=>localStorage.underTreeChapter),'extra2')
 const level=()=>p.locator('#quality').inputValue()
 console.log('auto',touch,await level())
 if(!touch){
 for(let k of ['1','2','0']){
 await p.selectOption('#quality',k);await p.waitForLoadState('domcontentloaded');await ready();assert.equal(await level(),k)
 }
 await p.addInitScript(()=>localStorage.setItem('underTreeLoad','1'));await p.reload();await ready()
 assert.equal(await level(),'1');console.log('switch and crash recovery passed')
 }
 assert.equal(await selected(),'extra2')
 await p.click('#enter');await p.waitForTimeout(300)
 await p.keyboard.press('h')
 const coords=async()=>{
  await p.waitForTimeout(450)
  return (await p.locator('#hud').textContent()).split('fps  ')[1].split(', ').map(Number)
 }
 const viewLabels=()=>p.locator('#views option').evaluateAll(a=>a.map(o=>o.textContent))
 const extra2Labels=await viewLabels()
 const initial=await coords()
 assert(initial[0]===2&&Math.abs(initial[1]-25.5)<.06&&initial[2]===29)
 await p.keyboard.press('c')
 assert.equal(await selected(),'extra3')
 const extra3Labels=await viewLabels()
 assert.equal(extra3Labels.length,6)
 assert.notDeepEqual(extra3Labels,extra2Labels)
 const initial3=await coords()
 assert(initial3[0]===118&&Math.abs(initial3[1]-86)<.06&&initial3[2]===235)
 for(let k=1;k<=6;k++){
  await p.keyboard.press('Digit'+k)
  assert.equal(await p.inputValue('#views'),String(k-1))
 }
 await p.keyboard.press('Digit1')
 if(!touch){
 assert(await p.evaluate(()=>!!document.pointerLockElement))
 await p.keyboard.down('w')
 await p.waitForTimeout(1900);await p.keyboard.up('w')
 const walk=await coords()
 assert(walk[2]<initial3[2]-4&&walk[1]>=.45)
 await p.keyboard.press('KeyF');await p.waitForTimeout(1400)
 const flying=await coords()
 assert(Math.hypot(flying[0]-walk[0],flying[1]-walk[1],flying[2]-walk[2])>1)
 await p.keyboard.press('KeyF')
 console.log('walk',walk,'tour',flying)
 }else{
 const c=await p.context().newCDPSession(p)
 for(const [type,points] of [['touchStart',[{x:110,y:220}]],['touchMove',[{x:115,y:137}]],['touchEnd',[]]]){
 await c.send('Input.dispatchTouchEvent',{type,touchPoints:points});await p.waitForTimeout(500)
 }
 }
 if(touch)assert((await coords())[2]<initial3[2]-.5)
 if(!touch){
  await p.keyboard.press('KeyG');await p.waitForTimeout(100)
  assert(await p.locator('#tune').isVisible())
  assert.equal(await p.evaluate(()=>!!document.pointerLockElement),false)
  await p.click('#tGhibli');await p.waitForTimeout(100)
  assert.equal(await p.locator('#tCelVal').textContent(),'0.75')
  await p.click('#tReset');await p.waitForTimeout(100)
  assert.equal(await p.locator('#tCelVal').textContent(),'0.42')
  await p.keyboard.press('KeyG');await p.waitForTimeout(100)
  assert(!(await p.locator('#tune').isVisible()))
 }else{
  await p.locator('#tuneBtn').tap();await p.waitForTimeout(100)
  assert(await p.locator('#tune').isVisible())
  await p.locator('#tGhibli').tap();await p.waitForTimeout(100)
  assert.equal(await p.locator('#tCelVal').textContent(),'0.75')
  await p.locator('#tReset').tap();await p.waitForTimeout(100)
  assert.equal(await p.locator('#tCelVal').textContent(),'0.42')
  await p.locator('#tuneBtn').tap();await p.waitForTimeout(100)
  assert(!(await p.locator('#tune').isVisible()))
 }
 await p.keyboard.press('m');await p.waitForTimeout(600)
 assert.equal(await p.locator('#sound').textContent(),'Sound off')
 assert(await p.locator('#hud').isVisible());console.log(await p.locator('#hud').textContent())
 await p.screenshot({path:'verify_out/'+(touch?'touch':'walking')+'.png'})
 if(touch)await p.tap('#pause');else await p.keyboard.press('Escape')
 await p.waitForSelector('#menu')
 assert.equal(await selected(),'extra3')
 await p.selectOption('#chapter','ch139')
 assert.equal(await p.evaluate(()=>localStorage.underTreeChapter),'ch139')
 const url=pathToFileURL('index.html').href
 for(const slug of ['ch1','extra1','invalid']){
  await p.goto(url+'?chapter='+slug)
  await ready()
  assert.equal(await selected(),slug==='invalid'?'ch139':slug)
  if(slug!=='invalid')await p.selectOption('#chapter','extra2')
  assert.equal(await p.evaluate(()=>localStorage.underTreeChapter),'ch139')
 }
 assert.deepEqual(errors,[])
 await p.close()
 }
}finally{await browser.close()}
