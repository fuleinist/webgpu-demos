if(window.captureSeason)winter=window.captureSeason==='winter'
let startFrame=0,samples=new Float64Array(60000),total=0,sum=0,peak=0,endText=''
function sample(n){
 if(!bench||total>=samples.length)return
 sum+=n;peak=max(peak,n);samples[total++]=n
}
hook=sample
addEventListener('keydown',e=>{
 if(e.repeat)return
 if(e.code==='KeyB'&&ready){
 startFrame=frameId;total=sum=peak=flyTime=0;bench=flying=true
 pix=innerWidth*innerHeight;det=1;dirty=dirty||W!==innerWidth||H!==innerHeight;endText=''
 }
})
setInterval(()=>{
 if(!bench||!total)return
 let done=flyTime>=60
 {
 let a=samples.slice(0,total).sort()
 const host=window.hostGPU
 let model=host&&host.driverVendor.toLowerCase()===adapterName.split(' ')[0].toLowerCase()?host.deviceString+' / ':''
 endText=seasons[+winter]+'  '+model+adapterName+' LV '+LV+' '+W+'x'+H+' '+(stamp?'GPU':'RAF')+' '+min(flyTime,60).toFixed(1)+' s, n='+total+', avg '+(sum/total).toFixed(3)+' ms, p99 '+a[floor(total*.99)].toFixed(3)+' ms, max '+peak.toFixed(3)+' ms, RAF '+((frameId-startFrame)/flyTime).toFixed(1)+' fps'
 $('hud').textContent=endText
 }
 if(done){bench=flying=false;console.log(endText)}
},250)
