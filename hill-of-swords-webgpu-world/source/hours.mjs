import './angle.mjs'
import {chromium} from 'playwright'
import {createServer} from 'node:http'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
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
    localStorage.setItem('hillSeason','summer')
  })
  async function capture(name){
    assert.deepEqual(await page.evaluate(()=>[document.querySelector('canvas').width,document.querySelector('canvas').height]),[2560,1440])
    assert.equal(await page.inputValue('#quality'),'0')
    assert(await page.isHidden('#menu'))
    await page.screenshot({path:out+'/'+name+'.png'})
    assert.deepEqual(errors,[])
    console.log(name,'High, 2560x1440')
  }
  for(const season of ['summer','winter']){
    const cold=season==='winter'
    for(const slug of ['dawn','noon','dusk','night',...(cold?['golden']:[])]){
      await page.goto('http://127.0.0.1:'+server.address().port+'/dev.html?season='+season+'&hour='+slug)
      await page.waitForTimeout(4000)
      await page.click('#enter')
      await page.waitForTimeout(1000)
      assert.equal(await page.inputValue('#hour'),slug)
      assert.equal(await page.inputValue('#season'),season)
      assert.deepEqual(await page.evaluate(()=>[localStorage.hillHour,localStorage.hillSeason]),['golden','summer'])
      if(slug!=='golden'){
        await page.keyboard.press('Digit1')
        await page.waitForTimeout(1200)
        await capture((cold?'winter-':'')+'hour-'+slug)
        continue
      }
      for(let i=1;i<=6;i++){
        await page.keyboard.press('Digit'+i)
        await page.waitForTimeout(1200)
        await capture('winter_'+i)
      }
      await page.keyboard.press('KeyB')
      for(let i=1;i<=6;i++){
        await page.waitForTimeout(Math.floor(65000/7))
        await capture('winter-fly_'+i)
      }
      await page.waitForTimeout(11285)
      const benchText=await page.textContent('#hud')
      console.log(benchText)
      assert.match(benchText,/Golden hour +Winter +.+ LV 0 2560x1440 GPU 60.0 s/)
      assert.deepEqual(errors,[])
      writeFileSync(out+'/winter.json',JSON.stringify({benchText,errors},null,2))
    }
  }
}finally{
  await browser.close()
  server.close()
}
