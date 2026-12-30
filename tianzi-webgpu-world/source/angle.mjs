import {chromium} from 'playwright'
const arg=process.argv.indexOf('--season')
const season=arg<0?'summer':process.argv[arg+1]
if(!['summer','winter'].includes(season))throw Error('Use --season summer or --season winter.')
const launch=chromium.launch.bind(chromium)
chromium.launch=async(options={})=>{
 const args=(options.args||[]).filter(a=>a!=='--disable-frame-rate-limit')
 const browser=await launch({...options,args:[...args,'--enable-gpu','--use-angle=d3d11']})
 // Chrome may expose only vendor and architecture to the page.
 const session=await browser.newBrowserCDPSession()
 const {gpu}=await session.send('SystemInfo.getInfo')
 const device=gpu.devices[0]
 console.log('Chromium GPU',device.deviceString,gpu.auxAttributes.glRenderer)
 const context=browser.newContext.bind(browser)
 browser.newContext=async options=>{
  const c=await context(options)
  await c.addInitScript(({device,season})=>{window.hostGPU=device;window.captureSeason=season},{device,season})
  return c
 }
 return browser
}
