let ac,master,muted=false
function mute(){muted=!muted;$('sound').textContent=muted?'Sound off':'Sound on';if(ac)master.gain.setTargetAtTime(muted?0:.37,ac.currentTime,.05)}
function audioStart(){
 if(ac){ac.resume();return}
 ac=new AudioContext()
 master=ac.createGain();master.gain.value=muted?0:.37;master.connect(ac.destination)
 const rate=ac.sampleRate,noise=ac.createBuffer(2,rate*6,rate),ir=ac.createBuffer(2,rate*3,rate)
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
 const wind=band(210,.84),water=band(1260,2),crunch=band(4700,.8),air=band(107,4),lap=band(580,5)
 let stride=0
 setInterval(()=>{
  const t=ac.currentTime,y=F[1],speed=paused||flying?0:hypot(F[8],F[10])
  const gust=.5+.29*sin(t*.37)+.21*cos(t*.61),shore=exp(-abs(y-1.65)*.65)
  wind.f.setTargetAtTime(155+gust*180,t,.2)
  wind.g.setTargetAtTime(.09+.16*gust+.001*y+.005*speed,t,.21)
  air.g.setTargetAtTime(.16+.07*cos(t*.134),t,.4)
  water.g.setTargetAtTime(shore*(.024+.02*sin(t*2.45)+.003*speed),t,.15)
  lap.f.setTargetAtTime(520+180*gust+95*sin(4*t),t,.07)
  lap.g.setTargetAtTime(shore*.16*max(0,sin(t*2.45+.7*sin(t)))**4,t,.12)
  if(speed>.45&&shore>.95){
   stride+=min(.45,speed*.054)
   if(stride>=1){
    stride--
    for(let j=0;j<4;j++){
     const at=t+j*.019
     crunch.f.setValueAtTime(1700+3800*rand(),at)
     crunch.g.setTargetAtTime(.25*rand()+.05,at,.002)
     crunch.g.setTargetAtTime(0,at+.006,.012)
    }
   }
  }
 },100)
}
