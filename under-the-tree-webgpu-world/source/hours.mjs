// Compare the five chapter views at their matching camera positions.
import './angle.mjs'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {mkdirSync} from 'node:fs'
const browser=await chromium.launch({args:['--enable-unsafe-webgpu','--ignore-gpu-blocklist']})
try{
 const page=await browser.newPage({viewport:{width:1600,height:900}})
 mkdirSync('verify_out/matching',{recursive:true})
 await page.goto(pathToFileURL('index.html').href)
 await page.click('#enter')
 for(const [index,slug] of ['ch1','ch139','extra1','extra2','extra3'].entries()){
  if(index)await page.keyboard.press('c')
  await page.keyboard.press('Digit'+(index+1))
  await page.waitForTimeout(1200)
  await page.screenshot({path:'verify_out/matching/'+slug+'.jpg',quality:94})
 }
}finally{await browser.close()}
