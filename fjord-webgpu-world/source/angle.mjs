import {chromium} from 'playwright'
const launch=chromium.launch.bind(chromium)
chromium.launch=options=>launch({...options,args:[...options.args.filter(a=>a!=='--disable-frame-rate-limit'),'--enable-gpu','--use-angle=d3d11']})
