import './angle.mjs'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-webgpu','--ignore-gpu-blocklist']})
try{
 for(let touch of [false,true]){
 const p=await browser.newPage({viewport:{width:touch?844:1440,height:touch?390:810},isMobile:touch,hasTouch:touch})
 await p.addInitScript(()=>{
  window.__steps=0
  const start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...a){if(a.length>=3)window.__steps++;return start.apply(this,a)}
  const OAC=window.AudioContext
  window.AudioContext=class extends OAC{constructor(...a){super(...a);window.__ac=this}}
 })
 let errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())})
 p.on('request',r=>{if(!r.url().startsWith('file:'))errors.push(r.url())})
 await p.context().setOffline(true)
 await p.goto(pathToFileURL('index.html').href)
 const ready=async()=>{await p.waitForSelector('#enter:enabled',{timeout:15000});await p.waitForTimeout(500)}
 await ready()
 const level=()=>p.locator('#quality').inputValue()
 console.log('auto',touch,await level())
 if(!touch){
 for(let k of ['1','2','0']){
 await p.selectOption('#quality',k);await p.waitForLoadState('domcontentloaded');await ready();assert.equal(await level(),k)
 }
 await p.addInitScript(()=>localStorage.setItem('skarvLoad','1'));await p.reload();await ready()
 assert.equal(await level(),'1');console.log('switch and crash recovery passed')
 }
 await p.click('#enter');await p.waitForTimeout(300)
 assert(await p.locator('#weather').isVisible())
 assert(await p.locator('#time').isVisible())
 await p.selectOption('#weather','1');await p.waitForTimeout(200)
 assert.equal(await p.locator('#weather').inputValue(),'1')
 await p.locator('#time').fill('19.5');await p.locator('#time').dispatchEvent('input')
 assert.equal(await p.locator('#timeVal').textContent(),'19:30')
 await p.selectOption('#weather','4');await p.waitForTimeout(200)
 assert.equal(await p.locator('#timeVal').textContent(),'19:30')
 assert(await p.locator('#tuneBtn').isVisible())
 if(!touch){await p.keyboard.press('KeyG');await p.waitForTimeout(150);assert(!(await p.evaluate(()=>!!document.pointerLockElement)))}
 else{await p.click('#tuneBtn');await p.waitForTimeout(100)}
 assert(await p.locator('#tune').isVisible())
 assert(await p.locator('#menu').isHidden())
 await p.click('#tGhibli');await p.waitForTimeout(100)
 assert.equal(await p.locator('#tShallowVal').textContent(),'1.15')
 await p.click('#tReset');await p.waitForTimeout(100)
 assert.equal(await p.locator('#tShallowVal').textContent(),'0.70')
 await p.click('#tuneBtn');await p.waitForTimeout(100)
 assert(!(await p.locator('#tune').isVisible()))
 if(!touch){await p.click('#scene');await p.waitForTimeout(150)}
 if(!touch){
 console.log('pointer lock',await p.evaluate(()=>!!document.pointerLockElement))
 assert.equal(await p.evaluate(()=>window.__ac&&window.__ac.state),'running')
 await p.keyboard.press('Digit2');await p.keyboard.down('w')
 await p.waitForTimeout(1900);await p.keyboard.up('w')
 const steps=await p.evaluate(()=>window.__steps)
 assert(steps>0,'footstep voices scheduled while walking')
 console.log('footstep voices',steps)
 await p.keyboard.press('KeyT');await p.keyboard.press('BracketLeft')
 await p.keyboard.press('KeyF');await p.waitForTimeout(450)
 assert.equal(await p.locator('#tour').textContent(),'Stop tour')
 await p.keyboard.press('KeyF');await p.waitForTimeout(150)
 assert.equal(await p.locator('#tour').textContent(),'Tour')
 }else{
 const c=await p.context().newCDPSession(p)
 for(const [type,points] of [['touchStart',[{x:110,y:220}]],['touchMove',[{x:115,y:137}]],['touchEnd',[]]]){
 await c.send('Input.dispatchTouchEvent',{type,touchPoints:points});await p.waitForTimeout(500)
 }
 }
 await p.keyboard.press('h');await p.keyboard.press('m');await p.waitForTimeout(600)
 assert.equal(await p.locator('#sound').textContent(),'Sound off')
 assert(await p.locator('#hud').isVisible());console.log(await p.locator('#hud').textContent())
 await p.screenshot({path:'verify_out/'+(touch?'touch':'walking')+'.png'})
 if(touch)await p.tap('#pause');else await p.keyboard.press('Escape')
 await p.waitForSelector('#menu');assert.deepEqual(errors,[])
 console.log(touch?'touch':'keyboard','controls, weather, menu, offline OK')
 await p.close()
 }
}finally{await browser.close()}
