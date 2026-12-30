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
 const season=()=>p.locator('#season').inputValue()
 assert.equal(await season(),'Summer')
 await p.selectOption('#season','Winter')
 assert.equal(await season(),'Winter')
 const level=()=>p.locator('#quality').inputValue()
 console.log('auto',touch,await level())
 if(!touch){
 for(let k of ['1','2','0']){
 await p.selectOption('#quality',k);await p.waitForLoadState('domcontentloaded');await ready();assert.equal(await level(),k)
 }
 await p.addInitScript(()=>localStorage.setItem('tianziLoad','1'));await p.reload();await ready()
 assert.equal(await level(),'1');console.log('switch and crash recovery passed')
 }
 assert.equal(await season(),'Winter')
 await p.click('#enter');await p.waitForTimeout(300)
 await p.keyboard.press('h')
 const coords=async()=>{
  await p.waitForTimeout(450)
  return (await p.locator('#hud').textContent()).split('fps  ')[1].split(', ').map(Number)
 }
 const initial=await coords()
 assert.match(await p.locator('#hud').textContent(),/^Winter/)
 await p.keyboard.press('KeyV')
 assert.deepEqual(await coords(),initial)
 assert.equal(await season(),'Summer')
 assert.match(await p.locator('#hud').textContent(),/^Summer/)
 assert.equal(initial[2],107)
 for(let i=1;i<=6;i++){
  await p.keyboard.press('Digit'+i)
  assert.equal(await p.locator('#views').inputValue(),String(i-1))
 }
 await p.keyboard.press('Digit1')
 if(!touch){
 assert(await p.evaluate(()=>!!document.pointerLockElement))
 await p.keyboard.down('w')
 await p.waitForTimeout(1900);await p.keyboard.up('w')
 const walk=await coords()
 assert(walk[2]<initial[2]-4&&walk[1]>=101)
 await p.keyboard.press('KeyF');await p.waitForTimeout(1400)
 const flying=await coords()
 assert(flying[0]>3)
 await p.keyboard.press('KeyF')
 await p.keyboard.press('Digit3')
 await p.keyboard.down('Shift');await p.keyboard.down('w')
 await p.waitForTimeout(1550);await p.keyboard.up('w');await p.keyboard.up('Shift')
 const [x,y,z]=await coords()
 assert(y>=101.6&&z>=108.4)
 console.log('walk',walk,'tour',flying,'deck',[x,y,z])
 }else{
 const c=await p.context().newCDPSession(p)
 for(const [type,points] of [['touchStart',[{x:110,y:220}]],['touchMove',[{x:115,y:137}]],['touchEnd',[]]]){
 await c.send('Input.dispatchTouchEvent',{type,touchPoints:points});await p.waitForTimeout(500)
 }
 }
 if(touch)assert((await coords())[2]<106.5)
 await p.keyboard.press('m');await p.waitForTimeout(600)
 assert.equal(await p.locator('#sound').textContent(),'Sound off')
 assert(await p.locator('#hud').isVisible());console.log(await p.locator('#hud').textContent())
 await p.screenshot({path:'verify_out/'+(touch?'touch':'walking')+'.png'})
 if(touch)await p.tap('#pause');else await p.keyboard.press('Escape')
 await p.waitForSelector('#menu')
 await p.selectOption('#season','Winter')
 assert.equal(await season(),'Winter')
 assert.equal(await p.evaluate(()=>localStorage.getItem('tianziSeason')),'Winter')
 await p.click('#enter');await p.waitForTimeout(500)
 assert.match(await p.locator('#hud').textContent(),/^Winter/)
 assert.deepEqual(errors,[])
 console.log('Season menu, V, HUD and storage passed')
 console.log(touch?'touch':'keyboard','controls, tour, menu, offline OK')
 await p.close()
 }
}finally{await browser.close()}
