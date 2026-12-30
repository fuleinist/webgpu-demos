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
 const season=()=>p.getByLabel('Season').inputValue()
 assert.equal(await season(),'summer')
 assert.deepEqual(await p.locator('#season option').allTextContents(),['Summer','Winter'])
 assert.deepEqual((await p.locator('#views option').allTextContents()).slice(2,4),['Sword field','Dragon Slayer'])
 assert.doesNotMatch(await p.locator('#views').textContent(),/standard|flag|banner|tower/i)
 await p.selectOption('#season','winter')
 assert.equal(await p.evaluate(()=>localStorage.hillSeason),'winter')
 const hour=()=>p.locator('#hour').inputValue()
 assert.equal(await hour(),'golden')
 await p.selectOption('#hour','night')
 assert.equal(await hour(),'night')
 const level=()=>p.locator('#quality').inputValue()
 console.log('auto',touch,await level())
 if(!touch){
 for(let k of ['1','2','0']){
 await p.selectOption('#quality',k);await p.waitForLoadState('domcontentloaded');await ready();assert.equal(await level(),k)
 }
 await p.addInitScript(()=>localStorage.setItem('hillLoad','1'));await p.reload();await ready()
 assert.equal(await level(),'1');console.log('switch and crash recovery passed')
 }
 assert.equal(await hour(),'night')
 await p.click('#enter');await p.waitForTimeout(300)
 await p.keyboard.press('h')
 const coords=async()=>{
  await p.waitForTimeout(450)
  return (await p.locator('#hud').textContent()).split('fps  ')[1].split(', ').map(Number)
 }
 const initial=await coords()
 assert.equal(await season(),'winter')
 assert.match(await p.textContent('#hud'),/^Night +Winter/)
 await p.keyboard.press('KeyT')
 assert.deepEqual(await coords(),initial)
 assert.equal(await season(),'summer')
 assert.equal(await p.evaluate(()=>localStorage.hillSeason),'summer')
 assert.match(await p.textContent('#hud'),/^Night +Summer/)
 await p.keyboard.press('KeyT')
 assert.equal(await season(),'winter')
 assert.match(await p.locator('#hud').textContent(),/^Night/)
 await p.keyboard.press('KeyV')
 assert.deepEqual(await coords(),initial)
 assert.equal(await hour(),'golden')
 assert.match(await p.locator('#hud').textContent(),/^Golden hour/)
 assert.equal(initial[2],32)
 for(let expected of ['dawn','noon','dusk','night','golden']){
   await p.keyboard.press('KeyV')
   assert.equal(await hour(),expected)
   assert.equal(await p.evaluate(()=>localStorage.hillHour),expected)
   assert(await p.locator('#menu').isHidden())
 }
 assert.deepEqual(await coords(),initial)
 for(let i=1;i<=6;i++){
  await p.keyboard.press('Digit'+i)
  assert.equal(await p.locator('#views').inputValue(),String(i-1))
  const eye=await coords()
  await p.keyboard.press('KeyT')
  assert.deepEqual(await coords(),eye)
  assert.equal(await season(),'summer')
  await p.keyboard.press('KeyT')
 }
 await p.keyboard.press('Digit1')
 if(!touch){
 assert(await p.evaluate(()=>!!document.pointerLockElement))
 await p.keyboard.down('w')
 await p.waitForTimeout(1900);await p.keyboard.up('w')
 const walk=await coords()
 assert(walk[2]<initial[2]-4&&walk[1]>=.45)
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
 if(touch)assert((await coords())[2]<31.5)
 await p.keyboard.press('m');await p.waitForTimeout(600)
 assert.equal(await p.locator('#sound').textContent(),'Sound off')
 assert(await p.locator('#hud').isVisible());console.log(await p.locator('#hud').textContent())
 await p.screenshot({path:'verify_out/'+(touch?'touch':'walking')+'.png'})
 if(touch)await p.tap('#pause');else await p.keyboard.press('Escape')
 await p.waitForSelector('#menu')
 await p.selectOption('#hour','night')
 assert.equal(await hour(),'night')
 assert.equal(await p.evaluate(()=>localStorage.getItem('hillHour')),'night')
 await p.click('#enter');await p.waitForTimeout(500)
 assert.match(await p.locator('#hud').textContent(),/^Night/)
 assert.deepEqual(errors,[])
 const base=pathToFileURL('index.html').href
 for(const slug of ['dawn','noon','dusk','night','golden']){
   const forced=slug==='night'?'winter':'summer'
   await p.goto(base+'?hour='+slug+'&season='+forced);await ready()
   assert.equal(await season(),forced)
   await p.keyboard.press('t')
   await p.selectOption('#season','summer')
   assert.equal(await p.evaluate(()=>localStorage.hillSeason),'winter')
   assert.equal(await hour(),slug)
   await p.keyboard.press('v')
   await p.selectOption('#hour','noon')
   assert.equal(await p.evaluate(()=>localStorage.getItem('hillHour')),'night')
 }
 await p.goto(base+'?hour=dawn');await ready()
 assert.equal(await hour(),'dawn')
 assert.equal(await season(),'winter')
 await p.selectOption('#season','summer')
 assert.equal(await p.evaluate(()=>localStorage.hillSeason),'summer')
 await p.goto(base+'?season=winter');await ready()
 assert.equal(await p.evaluate(()=>localStorage.hillSeason),'summer')
 assert.equal(await season(),'winter')
 assert.equal(await hour(),'night')
 await p.goto(base+'?hour=unknown&season=unknown');await ready()
 assert.equal(await season(),'summer')
 assert.equal(await hour(),'night')
 await p.goto(base);await ready()
 assert.equal(await season(),'summer')
 assert.equal(await hour(),'night')
 assert.deepEqual(errors,[])
 console.log('Hour and season menus, V, T, HUD and storage passed')
 console.log(touch?'touch':'keyboard','controls, tour, menu, offline OK')
 await p.close()
 }
}finally{await browser.close()}
