const $=id=>document.getElementById(id), canvas=$('scene'),menu=$('menu')
const mob=matchMedia('(pointer:coarse)').matches, mem=navigator.deviceMemory
function storage(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}}
const saved=(storage('worldQuality')||'').split(',').map(Number)
let LV=saved.length===3&&[0,1,2].includes(saved[0])?saved[0]:mob?(mem>7?1:2):mem<=4?2:0
if(storage('hillLoad')){LV=Math.min(2,LV+1);saved.length=0}
const THIN=1<<LV,AA=LV===2?1:4,SHADOW=[4096,2048,2048][LV],SHADOW_WIDE=[2048,2048,1024][LV],IBL_SIZE=[128,128,64][LV],RAYN=[34,24,12][LV],CLOUDN=[28,20,10][LV],BIRDN=[28,20,10][LV]
const PIXMIN=[500000,350000,250000][LV],budget=LV===2?33.3:16.7
const maxPix=[3686400,mob?921600:2073600,410000][LV]
let pix=saved[1]||maxPix,det=saved[2]||1
function persist(){storage('worldQuality',[LV,pix,det].join(','))}
function clearLoad(){storage('hillLoad',null)}
persist();storage('hillLoad','1');addEventListener('pagehide',clearLoad)
function changeLevel(l){LV=l;pix=det=0;persist();clearLoad();location.reload()}
const hours=['golden','dawn','noon','dusk','night']
const params=new URLSearchParams(location.search)
const override=hours.indexOf(params.get('hour'))
const seasons=['summer','winter']
const seasonOverride=seasons.indexOf(params.get('season'))
let winter=seasonOverride>=0?seasonOverride===1:storage('hillSeason')==='winter'
const seasonName=()=>$('season').selectedOptions[0].text
let hour=override>=0?override:Math.max(0,hours.indexOf(storage('hillHour')))
const hourName=()=>$('hour').selectedOptions[0].text
