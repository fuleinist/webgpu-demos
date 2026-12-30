import {chromium} from 'playwright'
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
  await c.addInitScript(device=>{window.hostGPU=device},device)
  return c
 }
 return browser
}
