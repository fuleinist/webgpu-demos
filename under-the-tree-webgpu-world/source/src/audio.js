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
 const wind=band(210,.84),wash=band(112,1.5),air=band(1410,1.1)
 const fire=band(420,1.2)
 setInterval(()=>{
   const t=ac.currentTime,y=F[1],speed=paused||flying?0:hypot(F[8],F[10])
   const gust=.5+.29*sin(t*.37)+.21*cos(t*.61)
   wind.f.setTargetAtTime(160+gust*175,t,.2)
   wind.g.setTargetAtTime(.10+.21*gust+.002*y+.007*speed,t,.21)
   air.g.setTargetAtTime(.02+.045*gust+.004*speed,t,.4)
   wash.g.setTargetAtTime(.36*gust/(1+hypot(F[0],F[2])*.055),t,.4)
   fire.g.setTargetAtTime(chapter===3?.22+rand()*.27:0,t,.08)
 },100)
}
