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
 const initial=await coords()
 assert(initial[0]===28&&Math.abs(initial[1]-21.85)<.06&&initial[2]===6)
 await p.keyboard.press('c')
 assert.equal(await selected(),'extra3')
 assert.deepEqual(await coords(),initial)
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
 assert(walk[0]<initial[0]-4&&walk[1]>=.45)
 await p.keyboard.press('KeyF');await p.waitForTimeout(1400)
 const flying=await coords()
 assert(flying[0]>1)
 await p.keyboard.press('KeyF')
 console.log('walk',walk,'tour',flying)
 }else{
 const c=await p.context().newCDPSession(p)
 for(const [type,points] of [['touchStart',[{x:110,y:220}]],['touchMove',[{x:115,y:137}]],['touchEnd',[]]]){
 await c.send('Input.dispatchTouchEvent',{type,touchPoints:points});await p.waitForTimeout(500)
 }
 }
 if(touch)assert((await coords())[0]<27.5)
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
