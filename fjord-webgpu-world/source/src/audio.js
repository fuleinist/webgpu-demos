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
 const wet=ac.createConvolver(),send=ac.createGain();wet.buffer=ir;send.gain.value=.23;send.connect(wet).connect(master)
 function band(freq,q){
 let voice=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
 voice.loop=true;voice.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;g.gain.value=0
 voice.connect(f).connect(g);g.connect(master);g.connect(send);voice.start(0,rand()*5)
 return {f:f.frequency,g:g.gain,q:f.Q}
 }
 const wind=band(210,.84),water=band(1460,1.3),fall=band(580,.54),wood=band(340,26),rainBand=band(3200,.72)
 setInterval(()=>{
 let t=ac.currentTime,x=F[0],y=F[1],z=F[2],speed=hypot(F[8],F[9],F[10])
 let d=min(hypot(x+44,z+54,y*.4),hypot(x-44,z+107,y*.4))
 let wxW=curWx.wind,wxR=curWx.rain,wxS=curWx.snow
 wind.f.setTargetAtTime(190+wxW*72+57*sin(t*.37)+43*sin(t*.23)+wxS*140*sin(t*.61),t,.22)
 wind.q.setTargetAtTime(.84+wxS*2.1,t,.25)
 wind.g.setTargetAtTime((.16+speed*.012+y*.002+.08*cos(t*.5))*(.55+wxW*.55)+wxS*.14,t,.21)
 water.g.setTargetAtTime(.21/(1+y*.18),t,.22)
 fall.g.setTargetAtTime(.64/(1+d*d*.0018),t,.2)
 rainBand.g.setTargetAtTime(wxR*.34,t,.25)
 if(abs(z)<2&&abs(x)<48&&abs(y-deck(x))<3&&rand()<.011*speed){
 wood.f.setValueAtTime(270+90*rand(),t);wood.f.linearRampToValueAtTime(185,t+.24)
 wood.g.setTargetAtTime(1.3,t,.023);wood.g.setTargetAtTime(0,t+.064,.09)
 }
 },100)
}

function playStep(kind){
 if(!ac||muted||!stepNoise)return
 const t=ac.currentTime,voice=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain()
 voice.buffer=stepNoise;f.type='bandpass'
 const isWood=kind==='wood',isSnow=kind==='snow',isRock=kind==='rock'
 f.frequency.value=(isWood?215:isSnow?1680:isRock?790:480)+rand()*(isWood?65:isSnow?460:220)
 f.Q.value=isWood?3.2:isSnow?1.6:isRock?2.8:1.3
 const peak=isWood?.22:isSnow?.19:isRock?.14:.12
 const dur=isWood?.11:isSnow?.15:.09
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 voice.connect(f).connect(g).connect(master)
 voice.start(t,rand()*4.5,dur+.04)
}
