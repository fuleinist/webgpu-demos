let stepBuf
function playStep(kind){
 if(!ac||muted||!stepBuf)return
 const t=ac.currentTime,voice=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
 voice.buffer=stepBuf;f.type='bandpass'
 const snow=kind==='snow',earth=kind==='earth'
 f.frequency.value=(snow?1950:earth?640:980)*(0.88+rand()*.24)
 f.Q.value=snow?1.4:earth?1.8:1.1
 const peak=snow?.065:earth?.05:.032,dur=snow?.11:earth?.075:.085
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 voice.connect(f).connect(g).connect(master);voice.start(t,rand()*4,dur+.02)
}
let ac,master,muted=false
function mute(){muted=!muted;$('sound').textContent=muted?'Sound off':'Sound on';if(ac)master.gain.setTargetAtTime(muted?0:.37,ac.currentTime,.05)}
function audioStart(){
 if(ac){ac.resume();return}
 ac=new AudioContext()
 master=ac.createGain();master.gain.value=muted?0:.37;master.connect(ac.destination)
 const rate=ac.sampleRate,noise=ac.createBuffer(2,rate*6,rate),ir=ac.createBuffer(2,rate*3,rate);stepBuf=noise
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
  const bird=tone(2100)
 let call=2
 setInterval(()=>{
  const t=ac.currentTime,y=F[1],speed=paused||flying?0:hypot(F[8],F[10])
    const gust=.5+.29*sin(t*.37)+.21*cos(t*.61),night=hour===4
    wind.f.setTargetAtTime(160+gust*175,t,.2)
    wind.g.setTargetAtTime(.10+.21*gust+.002*y+.007*speed,t,.21)
    air.g.setTargetAtTime((night?.009:.021)+.045*gust+.004*speed,t,.4)
    wash.g.setTargetAtTime(.2+.25*gust,t,.4)
    if(!night&&t>call){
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
