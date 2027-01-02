let ac,master,stepNoise,muted=false
function mute(){muted=!muted;$('sound').textContent=muted?'Sound off':'Sound on';if(ac)master.gain.setTargetAtTime(muted?0:.37,ac.currentTime,.05)}
function audioStart(){
 if(ac){ac.resume();return}
 ac=new AudioContext()
 master=ac.createGain();master.gain.value=muted?0:.37;master.connect(ac.destination)
 const rate=ac.sampleRate,noise=ac.createBuffer(2,rate*6,rate),ir=ac.createBuffer(2,rate*3,rate)
 stepNoise=noise
 rseed(113)
 for(let j=0;j<2;j++){
 let a=noise.getChannelData(j),b=ir.getChannelData(j)
 for(let i=0;i<a.length;i++){a[i]=2*rand()-1;if(i<b.length)b[i]=(rand()*2-1)*exp(-i*2.1/rate)}
 }
 const wet=ac.createConvolver(),send=ac.createGain();wet.buffer=ir;send.gain.value=.09;send.connect(wet).connect(master)
 function band(freq,q){
 let voice=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
 voice.loop=true;voice.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;g.gain.value=0
 voice.connect(f).connect(g);g.connect(master);g.connect(send);voice.start(0,rand()*5)
 return {f:f.frequency,g:g.gain,q:f.Q}
 }
 const wind=band(210,.84),wash=band(112,1.5),air=band(1410,1.1)
 function tone(freq){
  let voice=ac.createOscillator(),g=ac.createGain()
  voice.frequency.value=freq;g.gain.value=0;voice.connect(g);g.connect(master);g.connect(send);voice.start()
  return {f:voice.frequency,g:g.gain}
 }
 const motor=tone(88),wire=tone(177),bird=tone(2100)
 let call=2
 setInterval(()=>{
  const t=ac.currentTime,y=F[1],speed=paused||flying?0:hypot(F[8],F[10])
  const gust=.5+.29*sin(t*.37)+.21*cos(t*.61),mist=exp(-abs(y-(winter?61:70))*.041)
  wind.f.setTargetAtTime((winter?257:170)+gust*190,t,.2)
  wind.g.setTargetAtTime(.07+.14*gust+.0007*y+.004*speed,t,.21)
  air.g.setTargetAtTime((winter?.021:.009)+.033*gust,t,.4)
  wash.g.setTargetAtTime((winter?.11:.18)+.29*mist,t,.4)
  const cable=exp(-.054*hypot(F[0]-86,y-110-(F[2]-115)*.19))
  motor.g.setTargetAtTime(cable*(.048+.012*sin(3*t)),t,.16)
  wire.g.setTargetAtTime(cable*.017,t,.2)
  if(!winter&&t>call){
   call=t+5+rand()*10
   for(let i=0;i<3;i++){
    let at=t+i*.18,f=1740+rand()*600
    bird.f.setValueAtTime(f,at);bird.f.exponentialRampToValueAtTime(f*1.31,at+.074)
    bird.f.exponentialRampToValueAtTime(f*.93,at+.128)
    bird.g.setTargetAtTime(.008+rand()*.011,at,.012)
    bird.g.setTargetAtTime(0,at+.081,.018)
   }
  }
 },100)
}

function playStep(kind){
 if(!ac||muted||!stepNoise)return
 const t=ac.currentTime,voice=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
 voice.buffer=stepNoise;f.type='bandpass'
 const isSnow=kind==='snow',isBoard=kind==='board'
 f.frequency.value=(isSnow?1620:isBoard?230:780)+rand()*(isSnow?460:isBoard?70:240)
 f.Q.value=isSnow?1.6:isBoard?3.0:2.6
 const peak=isSnow?.19:isBoard?.21:.14
 const dur=isSnow?.14:isBoard?.10:.085
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 voice.connect(f).connect(g).connect(master)
 voice.start(t,rand()*4.5,dur+.04)
}
