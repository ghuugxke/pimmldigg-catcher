(() => {
"use strict";
const W=420,H=740,canvas=document.getElementById("screen"),ctx=canvas.getContext("2d");
const $=id=>document.getElementById(id);
const head=new Image();head.src="pimmldigg-head.png";
const nyanSprite=new Image();nyanSprite.src="nyan-cat-sprite.png";
const chocolateSprite=new Image();chocolateSprite.src="chocolate-bar-sprite.png";
const worlds=[
 {name:"Neon-Nacht",short:"NEON-NACHT",bg:["#09051f","#191044","#351045"],platform:["#eec1ff","#7036b5"],object:"pimmel",sky:"night"},
 {name:"Nyan-Galaxie",short:"NYAN-GALAXIE",bg:["#080b28","#18144d","#35135c"],platform:["#b8c5ff","#564bc6"],object:"star",sky:"galaxy"},
 {name:"Schoko-Stadt",short:"SCHOKO-STADT",bg:["#6bc7fa","#b5e8ff","#ffe3ae"],platform:["#fff0c1","#b97938"],object:"chocolate",sky:"city"},
 {name:"Palmenstrand",short:"PALMENSTRAND",bg:["#35c7df","#8be2d2","#ffd08b"],platform:["#fff0bd","#c27b45"],object:"cocktail",sky:"beach"}
];
const ui={
 score:$("score"),tokens:$("tokens"),best:$("best"),start:$("startLayer"),pause:$("pauseLayer"),over:$("overLayer"),
 pauseBtn:$("pauseBtn"),soundBtn:$("soundBtn"),tiltBtn:$("tiltBtn"),tiltStatus:$("tiltStatus"),
 worldLabel:$("worldLabel"),settings:$("settingsLayer"),help:$("helpLayer")
};
const BEST_KEY="pimmldiggCatcherBestV2",SOUND_KEY="pimmldiggCatcherSound";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rand=(a,b)=>a+Math.random()*(b-a);
let state="ready",worldIndex=0,raf=0,last=0,elapsed=0,score=0,tokens=0,travel=0,best=readBest();
let player,platforms=[],pickups=[],particles=[],stars=[];
let left=false,right=false,tiltEnabled=false,tiltX=0,neutralGamma=null,lastSensor=0;
let soundOn=readSound(),audio=null,musicStep=0,nextMusic=0;
let tiltSensitivity=readSensitivity(),overlayReturnPlaying=false;
ui.best.textContent=best;
function readBest(){try{return +(localStorage.getItem(BEST_KEY)||0)}catch(_){return 0}}
function saveBest(){try{localStorage.setItem(BEST_KEY,String(best))}catch(_){}}
function readSound(){try{return localStorage.getItem(SOUND_KEY)!=="off"}catch(_){return true}}
function readSensitivity(){try{return clamp(+(localStorage.getItem("pimmldiggTiltSensitivity")||24),12,42)}catch(_){return 24}}
function round(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function screen(which){ui.start.classList.toggle("hidden",which!=="ready");ui.pause.classList.toggle("hidden",which!=="paused");ui.over.classList.toggle("hidden",which!=="over");ui.settings.classList.toggle("hidden",which!=="settings");ui.help.classList.toggle("hidden",which!=="help")}
function updateHud(){ui.score.textContent=score;ui.tokens.textContent=tokens;ui.best.textContent=best}
function updateWorldLabel(){ui.worldLabel.textContent=`Welt ${worldIndex+1} · ${worlds[worldIndex].name}`}
function selectWorld(index){worldIndex=clamp(index,0,worlds.length-1);document.querySelectorAll(".world-card").forEach(card=>{let chosen=+card.dataset.world===worldIndex;card.classList.toggle("selected",chosen);card.setAttribute("aria-pressed",String(chosen))});updateWorldLabel();render(0)}
function createAudio(){if(!audio){const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)return null;audio=new AudioCtx()}if(audio.state==="suspended")audio.resume().catch(()=>{});return audio}
function beep(freq,duration=.12,wave="sine",volume=.06,delay=0,endFreq=null){
 if(!soundOn)return;const ac=createAudio();if(!ac)return;
 const t=ac.currentTime+delay,osc=ac.createOscillator(),gain=ac.createGain();osc.type=wave;osc.frequency.setValueAtTime(freq,t);
 if(endFreq)osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),t+duration);
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(gain);gain.connect(ac.destination);osc.start(t);osc.stop(t+duration+.025);
}
function soundEffect(kind){
 if(!soundOn)return;
 if(kind==="jump"){beep(260,.09,"square",.025,0,420)}
 if(kind==="spring"){beep(190,.16,"triangle",.055,0,720);beep(520,.15,"sine",.035,.08,900)}
 if(kind==="collect"){beep(660,.09,"square",.035);beep(880,.11,"square",.03,.075);beep(1320,.16,"sine",.035,.15)}
 if(kind==="start"){beep(330,.12,"triangle",.035);beep(495,.14,"triangle",.035,.12);beep(660,.2,"triangle",.04,.24)}
 if(kind==="over"){beep(390,.2,"sawtooth",.035,0,220);beep(220,.35,"triangle",.04,.18,95)}
}
function musicTick(){
 if(!soundOn||state!=="playing")return;
 const ac=createAudio();if(!ac)return;
 const melody=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,493.88,587.33,739.99,587.33,440,523.25,659.25,783.99];
 const now=ac.currentTime;
 while(nextMusic<now+.12){
   const f=melody[musicStep%melody.length],t=nextMusic;
   const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.setValueAtTime(f,t);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.012,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+.19);
   o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.21);
   nextMusic+=.245;musicStep++;
 }
}
function updateSoundButton(){ui.soundBtn.classList.toggle("sound-on",soundOn);ui.soundBtn.classList.toggle("sound-off",!soundOn);ui.soundBtn.innerHTML=soundOn?'♪ <span>Ton an</span>':'♪ <span>Ton aus</span>';ui.soundBtn.setAttribute("aria-label",soundOn?"Ton ausschalten":"Ton einschalten")}
function toggleSound(){soundOn=!soundOn;try{localStorage.setItem(SOUND_KEY,soundOn?"on":"off")}catch(_){}updateSoundButton();if(soundOn){createAudio();beep(740,.1,"sine",.025)}}
function makePlatform(y,first=false){let w=first?116:rand(76,105),p={x:first?(W-w)/2:rand(10,W-w-10),y,w,h:13,type:first?"normal":(Math.random()<.13?"spring":Math.random()<.15?"moving":"normal"),phase:rand(0,6.28),baseX:0,range:rand(22,48)};p.baseX=p.x;return p}
function pickup(p){return{x:p.x+p.w/2,y:p.y-rand(42,59),phase:rand(0,6.28),alive:true}}
function reset(){score=tokens=travel=elapsed=0;player={x:W/2,y:584,vx:0,vy:-10.9,w:62,h:90};platforms=[makePlatform(655,true)];pickups=[];particles=[];let y=565;for(let i=0;i<9;i++){let p=makePlatform(y);platforms.push(p);if(i%2===0||Math.random()<.33)pickups.push(pickup(p));y-=rand(83,104)}musicStep=0;nextMusic=audio?audio.currentTime+.05:0;updateHud()}
function start(){cancelAnimationFrame(raf);reset();state="playing";screen("playing");ui.pauseBtn.disabled=false;ui.pauseBtn.textContent="Ⅱ";last=0;createAudio();if(audio)nextMusic=audio.currentTime+.35;soundEffect("start");raf=requestAnimationFrame(loop)}
function pause(){if(state!=="playing")return;state="paused";cancelAnimationFrame(raf);screen("paused");ui.pauseBtn.textContent="▶";ui.pauseBtn.setAttribute("aria-label","Spiel fortsetzen")}
function resume(){if(state!=="paused")return;state="playing";screen("playing");ui.pauseBtn.textContent="Ⅱ";ui.pauseBtn.setAttribute("aria-label","Spiel pausieren");last=0;nextMusic=audio?audio.currentTime+.05:0;raf=requestAnimationFrame(loop)}
function openMenu(){cancelAnimationFrame(raf);state="ready";ui.pauseBtn.disabled=true;screen("ready");render(0)}
function finish(){if(state!=="playing")return;state="over";cancelAnimationFrame(raf);best=Math.max(best,score);saveBest();updateHud();$("finalScore").textContent=score;$("finalTokens").textContent=tokens;screen("over");ui.pauseBtn.disabled=true;soundEffect("over")}
function spawn(){let min=Math.min(...platforms.map(p=>p.y));while(min>-105){min-=rand(84,106);let p=makePlatform(min);platforms.push(p);if(Math.random()<.58)pickups.push(pickup(p))}}
function burst(x,y){for(let i=0;i<18;i++){let a=rand(0,6.28),s=rand(1,4.2);particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(22,37),max:37,size:rand(1.7,3.8)})}}
function update(dt){
 elapsed+=dt;let input=(right?1:0)-(left?1:0);if(!input&&tiltEnabled)input=tiltX;
 player.vx=clamp((player.vx+input*.72*dt)*Math.pow(.885,dt),-7.3,7.3);player.x+=player.vx*dt;
 if(player.x<-player.w/2)player.x=W+player.w/2;if(player.x>W+player.w/2)player.x=-player.w/2;
 let oldBottom=player.y+player.h/2;player.vy+=.36*dt;player.y+=player.vy*dt;
 for(let p of platforms)if(p.type==="moving")p.x=clamp(p.baseX+Math.sin(elapsed*.0016+p.phase)*p.range,3,W-p.w-3);
 if(player.vy>0){for(let p of platforms){let overlap=player.x+player.w*.28>p.x&&player.x-player.w*.28<p.x+p.w,cross=oldBottom<=p.y+3&&player.y+player.h/2>=p.y;if(overlap&&cross){player.y=p.y-player.h/2;player.vy=p.type==="spring"?-15.1:-11.1;soundEffect(p.type==="spring"?"spring":"jump");break}}}
 if(player.y<H*.43&&player.vy<0){let shift=H*.43-player.y;player.y+=shift;platforms.forEach(p=>p.y+=shift);pickups.forEach(c=>c.y+=shift);particles.forEach(q=>q.y+=shift);travel+=shift;score=Math.max(score,Math.floor(travel/4))}
 for(let c of pickups){if(!c.alive)continue;let dx=c.x-player.x,dy=c.y-player.y;if(dx*dx+dy*dy<39*39){c.alive=false;tokens++;score+=250;burst(c.x,c.y);soundEffect("collect")}}
 for(let q of particles){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.065*dt;q.life-=dt}
 platforms=platforms.filter(p=>p.y<H+45);pickups=pickups.filter(c=>c.alive&&c.y<H+35);particles=particles.filter(q=>q.life>0);spawn();updateHud();musicTick();
 if(player.y-player.h/2>H+80)finish();
}
function drawSky(t){
 const theme=worlds[worldIndex],g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,theme.bg[0]);g.addColorStop(.52,theme.bg[1]);g.addColorStop(1,theme.bg[2]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let s of stars){ctx.globalAlpha=s.a*(.55+.45*Math.sin(t*.001+s.phase));ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.28);ctx.fill()}ctx.globalAlpha=1;
 if(worldIndex===0)drawNightSky(t);
 if(worldIndex===1)drawGalaxySky(t);
 if(worldIndex===2)drawCitySky(t);
 if(worldIndex===3)drawBeachSky(t);
}
function drawNightSky(t){
 let m=ctx.createRadialGradient(330,125,3,330,125,80);m.addColorStop(0,"#ffbdf1f5");m.addColorStop(.28,"#bb6fffaa");m.addColorStop(1,"#7d3adb00");ctx.fillStyle=m;ctx.beginPath();ctx.arc(330,125,80,0,6.28);ctx.fill();ctx.strokeStyle="#d29cff7a";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(330,125,85,23,-.22,0,6.28);ctx.stroke();
}
function drawGalaxySky(t){
 // The user's actual Nyan Cat image floats through the galaxy as a living background cameo.
 if(nyanSprite.complete&&nyanSprite.naturalWidth){
   const sw=220,sh=sw*nyanSprite.naturalHeight/nyanSprite.naturalWidth;
   const x=(t*.035)%(W+sw)-sw,y=166+Math.sin(t*.0017)*18;
   ctx.save();ctx.globalAlpha=.98;ctx.shadowColor="#8e72ff";ctx.shadowBlur=19;
   ctx.drawImage(nyanSprite,x,y,sw,sh);ctx.restore();
 }
}
function drawCitySky(t){
 ctx.fillStyle="#ffd36a";ctx.beginPath();ctx.arc(330,112,37,0,6.28);ctx.fill();
 for(let i=0;i<14;i++){let bw=24+(i*19%26),bh=75+(i*31%105),x=i*33-4,y=H-bh;ctx.fillStyle=i%2?"#466c96aa":"#6c82a6aa";ctx.fillRect(x,y,bw,bh);ctx.fillStyle="#fff0b8";for(let wy=y+12;wy<H-10;wy+=19){ctx.fillRect(x+6,wy,5,7);ctx.fillRect(x+15,wy,5,7)}}
}
function drawBeachSky(t){
 ctx.fillStyle="#ffdc8a";ctx.beginPath();ctx.arc(334,112,39,0,6.28);ctx.fill();
 ctx.fillStyle="#22acd0aa";ctx.fillRect(0,520,W,220);
 for(let y=535;y<740;y+=29){ctx.strokeStyle="#a5f2e5a0";ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=W;x+=20){let yy=y+Math.sin(x*.025+t*.001+y)*5;if(x===0)ctx.moveTo(x,yy);else ctx.lineTo(x,yy)}ctx.stroke()}
 // Palm silhouettes.
 for(let px of [25,390]){ctx.strokeStyle="#75472f";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(px,250);ctx.quadraticCurveTo(px+12,190,px+3,145);ctx.stroke();ctx.strokeStyle="#176b55";ctx.lineWidth=8;for(let a=-2.7;a<.8;a+=.55){ctx.beginPath();ctx.moveTo(px+3,148);ctx.quadraticCurveTo(px+Math.cos(a)*43,105+Math.sin(a)*40,px+Math.cos(a)*74,142+Math.sin(a)*50);ctx.stroke()}}
}
function drawPlatform(p){let theme=worlds[worldIndex],spring=p.type==="spring",moving=p.type==="moving";ctx.save();ctx.shadowColor=spring?"#65fff2":theme.platform[1];ctx.shadowBlur=spring?20:13;let g=ctx.createLinearGradient(0,p.y,0,p.y+p.h);g.addColorStop(0,theme.platform[0]);g.addColorStop(1,spring?"#20abb8":theme.platform[1]);ctx.fillStyle=g;round(p.x,p.y,p.w,p.h,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle="#ffffff80";round(p.x+8,p.y+2,p.w-16,2,2);ctx.fill();if(spring){ctx.strokeStyle="#b5fff8";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x+p.w/2-7,p.y);ctx.lineTo(p.x+p.w/2-3,p.y-8);ctx.lineTo(p.x+p.w/2+3,p.y-8);ctx.lineTo(p.x+p.w/2+7,p.y);ctx.stroke()}ctx.restore()}
function drawPimmelToken(){
 // Neon-pink cheeky arcade mascot: obvious silhouette, playful rather than realistic.
 ctx.save();ctx.shadowColor="#ff24ca";ctx.shadowBlur=24;
 const shaft=ctx.createLinearGradient(-11,-15,11,16);
 shaft.addColorStop(0,"#ffc5f2");shaft.addColorStop(.38,"#ff65d9");shaft.addColorStop(1,"#e21bab");
 ctx.fillStyle=shaft;ctx.strokeStyle="#8e146d";ctx.lineWidth=2.2;
 round(-9,-17,18,34,8);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.ellipse(0,-17,13,9,0,Math.PI,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.ellipse(-7,14,9,8,0,0,Math.PI*2);ctx.ellipse(7,14,9,8,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 ctx.shadowBlur=0;ctx.strokeStyle="#ffe0f8";ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(-3,-10);ctx.lineTo(-3,4);ctx.stroke();
 ctx.strokeStyle="#9f1b77";ctx.lineWidth=1.5;
 for(const [x,y] of [[-9,11],[-5,17],[0,18],[6,17],[9,11]]){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-3,y+3,x-2,y+5);ctx.stroke()}
 ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(17,-19,2.3,0,6.28);ctx.arc(-17,-8,1.8,0,6.28);ctx.fill();
 ctx.restore();
}
function drawStarToken(){ctx.shadowColor="#80eaff";ctx.shadowBlur=20;ctx.fillStyle="#fff4a8";ctx.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,r=i%2?9:20;let px=Math.cos(a)*r,py=Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fill();ctx.strokeStyle="#ff9be9";ctx.lineWidth=2;ctx.stroke()}
function drawChocolate(){
 if(chocolateSprite.complete&&chocolateSprite.naturalWidth){
   ctx.save();ctx.shadowColor="#ffb05b";ctx.shadowBlur=18;
   const h=61,w=h*chocolateSprite.naturalWidth/chocolateSprite.naturalHeight;
   ctx.drawImage(chocolateSprite,-w/2,-h/2,w,h);ctx.restore();
 } else {
   ctx.fillStyle="#78402a";round(-13,-18,26,36,4);ctx.fill();
   ctx.fillStyle="#b97849";round(-10,-15,20,30,3);ctx.fill();
 }
}
function drawCocktail(){ctx.shadowColor="#ff9fe7";ctx.shadowBlur=17;ctx.fillStyle="#fff2fb";ctx.beginPath();ctx.moveTo(-15,-15);ctx.lineTo(15,-15);ctx.lineTo(3,2);ctx.lineTo(2,15);ctx.lineTo(9,17);ctx.lineTo(-9,17);ctx.lineTo(-2,15);ctx.lineTo(-3,2);ctx.closePath();ctx.fill();ctx.fillStyle="#ff65c5";ctx.beginPath();ctx.moveTo(-12,-11);ctx.lineTo(12,-11);ctx.lineTo(3,1);ctx.lineTo(-3,1);ctx.closePath();ctx.fill();ctx.strokeStyle="#72f5ee";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(2,-12);ctx.lineTo(10,-27);ctx.stroke();ctx.fillStyle="#ffe57c";ctx.beginPath();ctx.arc(-9,-16,6,Math.PI,0);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-9,-22);ctx.lineTo(-9,-10);ctx.stroke()}
function drawPickup(c,t){let bob=Math.sin(t*.004+c.phase)*4;ctx.save();ctx.translate(c.x,c.y+bob);ctx.rotate(Math.sin(t*.002+c.phase)*.07);switch(worlds[worldIndex].object){case"pimmel":drawPimmelToken();break;case"star":drawStarToken();break;case"chocolate":drawChocolate();break;case"cocktail":drawCocktail();break}ctx.restore()}
function drawPlayer(){if(head.complete&&head.naturalWidth){let h=92,w=h*head.naturalWidth/head.naturalHeight;ctx.save();ctx.shadowColor="#ff51dbb3";ctx.shadowBlur=16;ctx.drawImage(head,player.x-w/2,player.y-h/2-3,w,h);ctx.restore()}else{ctx.fillStyle="#ff77df";ctx.beginPath();ctx.arc(player.x,player.y,25,0,6.28);ctx.fill()}}
function render(t=0){drawSky(t);platforms.forEach(drawPlatform);pickups.forEach(c=>c.alive&&drawPickup(c,t));for(let q of particles){ctx.globalAlpha=clamp(q.life/q.max,0,1);ctx.fillStyle=worlds[worldIndex].object==="star"?"#a8efff":"#ff75df";ctx.shadowColor="#ff33cd";ctx.shadowBlur=8;ctx.beginPath();ctx.arc(q.x,q.y,q.size,0,6.28);ctx.fill()}ctx.globalAlpha=1;ctx.shadowBlur=0;if(player)drawPlayer()}
function loop(now){if(state!=="playing")return;let dt=last?clamp((now-last)/16.6667,.5,2.2):1;last=now;update(dt);render(now);if(state==="playing")raf=requestAnimationFrame(loop)}
function openUtility(which){
 overlayReturnPlaying=(state==="playing");
 if(overlayReturnPlaying)cancelAnimationFrame(raf);
 state=which;screen(which);
}
function closeUtility(){
 state=overlayReturnPlaying?"playing":"ready";screen(state);
 if(state==="playing"){last=0;raf=requestAnimationFrame(loop)}else render(0);
}
function syncSettings(){
 $("settingsSoundBtn").textContent=soundOn?"Ton an":"Ton aus";
 $("settingsSoundBtn").classList.toggle("setting-on",soundOn);
 $("tiltSensitivity").value=String(tiltSensitivity);
 $("tiltValue").textContent=tiltSensitivity<=18?"Sanft":tiltSensitivity>=34?"Direkt":"Mittel";
}
function changeSensitivity(value){
 tiltSensitivity=clamp(+value,12,42);
 try{localStorage.setItem("pimmldiggTiltSensitivity",String(tiltSensitivity))}catch(_){}
 syncSettings();
}
function setTilt(message){ui.tiltStatus.textContent=message}
function orientation(e){if(typeof e.gamma!=="number")return;lastSensor=Date.now();if(neutralGamma===null)neutralGamma=e.gamma;tiltX=clamp((e.gamma-neutralGamma)/tiltSensitivity,-1,1);setTilt("Neigung aktiv · Gerät kippen")}
async function enableTilt(){if(!("DeviceOrientationEvent"in window)){setTilt("Kein Sensor · Links/Rechts-Tasten verwenden");return}try{if(typeof DeviceOrientationEvent.requestPermission==="function"){let permission=await DeviceOrientationEvent.requestPermission();if(permission!=="granted")throw Error("denied")}window.addEventListener("deviceorientation",orientation,true);tiltEnabled=true;neutralGamma=null;ui.tiltBtn.classList.add("active");ui.tiltBtn.innerHTML="✓ <span>AKTIV</span>";setTilt("Neigung aktiv · Gerät kippen");setTimeout(()=>{if(tiltEnabled&&Date.now()-lastSensor>1800)setTilt("Kein Sensorsignal · Tasten funktionieren weiterhin")},2000)}catch(_){setTilt("Sensorfreigabe abgelehnt · Tasten funktionieren weiterhin")}}
function bindHold(id,dir){let el=$(id),on=e=>{e.preventDefault();if(dir<0)left=true;else right=true;el.classList.add("pressed");try{el.setPointerCapture(e.pointerId)}catch(_){}},off=()=>{if(dir<0)left=false;else right=false;el.classList.remove("pressed")};el.addEventListener("pointerdown",on);["pointerup","pointercancel","lostpointercapture","pointerleave"].forEach(n=>el.addEventListener(n,off))}
bindHold("leftBtn",-1);bindHold("rightBtn",1);
const keyDir={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};
window.addEventListener("keydown",e=>{let d=keyDir[e.code];if(!d)return;e.preventDefault();if(d<0)left=true;else right=true});
window.addEventListener("keyup",e=>{let d=keyDir[e.code];if(!d)return;if(d<0)left=false;else right=false});window.addEventListener("blur",()=>{left=right=false});
document.querySelectorAll(".world-card").forEach(card=>card.addEventListener("click",()=>selectWorld(+card.dataset.world)));
$("startBtn").addEventListener("click",start);$("againBtn").addEventListener("click",start);$("resumeBtn").addEventListener("click",resume);$("menuBtn").addEventListener("click",openMenu);$("overMenuBtn").addEventListener("click",openMenu);
ui.pauseBtn.addEventListener("click",()=>state==="playing"?pause():resume());ui.tiltBtn.addEventListener("click",enableTilt);ui.soundBtn.addEventListener("click",toggleSound);
$("settingsBtn").addEventListener("click",()=>{syncSettings();openUtility("settings")});
$("helpBtn").addEventListener("click",()=>openUtility("help"));
["settingsClose","settingsDone","helpClose","helpDone"].forEach(id=>$(id).addEventListener("click",closeUtility));
$("settingsSoundBtn").addEventListener("click",()=>{toggleSound();syncSettings()});
$("tiltSensitivity").addEventListener("input",e=>changeSensitivity(e.target.value));
document.addEventListener("visibilitychange",()=>{if(document.hidden&&state==="playing")pause()});
stars=Array.from({length:105},()=>({x:rand(0,W),y:rand(0,H),r:rand(.5,1.8),a:rand(.25,.85),phase:rand(0,6.28),color:Math.random()<.2?"#ffb8ed":"#f0e5ff"}));
updateSoundButton();syncSettings();reset();selectWorld(0);render(0);
})();