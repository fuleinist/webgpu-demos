import './angle.mjs'
import {chromium} from 'playwright'
import {createServer} from 'node:http'
import {readFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'

const html=readFileSync('dev.html'),out='verify_out/desktop-gpu'
mkdirSync(out,{recursive:true})
const server=createServer((req,res)=>{
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'})
  res.end(html)
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const browser=await chromium.launch({args:['--enable-unsafe-webgpu','--enable-features=Vulkan,UseSkiaRenderer,WebGPUDeveloperFeatures','--ignore-gpu-blocklist']})
try{
  const context=await browser.newContext({viewport:{width:2560,height:1440},deviceScaleFactor:1,hasTouch:false,isMobile:false})
  const page=await context.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())})
  await page.addInitScript(()=>{
    localStorage.setItem('worldQuality','0,3686400,1')
    localStorage.setItem('hillHour','golden')
  })
  for(let slug of ['dawn','noon','dusk','night']){
    await page.goto('http://127.0.0.1:'+server.address().port+'/dev.html?hour='+slug)
    await page.waitForTimeout(4000)
    await page.click('#enter')
    await page.waitForTimeout(1000)
    await page.keyboard.press('Digit1')
    await page.waitForTimeout(1200)
    assert.equal(await page.inputValue('#hour'),slug)
    assert.equal(await page.evaluate(()=>localStorage.hillHour),'golden')
    assert.deepEqual(await page.evaluate(()=>[document.querySelector('canvas').width,document.querySelector('canvas').height]),[2560,1440])
    await page.screenshot({path:out+'/hour-'+slug+'.png'})
    assert.deepEqual(errors,[])
    console.log(slug,'pose 1, High, 2560x1440')
  }
}finally{
  await browser.close()
  server.close()
}
