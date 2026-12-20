(() => {
"use strict";
const W=420,H=740,canvas=document.getElementById("screen"),ctx=canvas.getContext("2d");
const $=id=>document.getElementById(id);
const ui={score:$("score"),tokens:$("tokens"),best:$("best"),start:$("startLayer"),pause:$("pauseLayer"),over:$("overLayer"),pauseBtn:$("pauseBtn"),tiltBtn:$("tiltBtn"),tiltStatus:$("tiltStatus")};
const head=new Image();head.src="pimmldigg-head.png";
const BEST_KEY="pimmldiggCatcherBestV1";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rand=(a,b)=>a+Math.random()*(b-a);
let state="ready",raf=0,last=0,elapsed=0,score=0,tokens=0,travel=0,best=readBest();
let player,platforms=[],pickups=[],particles=[],stars=[];
let left=false,right=false,tiltEnabled=false,tiltX=0,neutralGamma=null,lastSensor=0;
ui.best.textContent=best;
function readBest(){try{return +(localStorage.getItem(BEST_KEY)||0)}catch(_){return 0}}
function saveBest(){try{localStorage.setItem(BEST_KEY,String(best))}catch(_){}}
function round(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function screen(which){ui.start.classList.toggle("hidden",which!=="ready");ui.pause.classList.toggle("hidden",which!=="paused");ui.over.classList.toggle("hidden",which!=="over")}
function updateHud(){ui.score.textContent=score;ui.tokens.textContent=tokens;ui.best.textContent=best}
function platform(y,first=false){let w=first?116:rand(76,105),p={x:first?(W-w)/2:rand(10,W-w-10),y,w,h:13,type:first?"normal":(Math.random()<.13?"spring":Math.random()<.15?"moving":"normal"),phase:rand(0,6.28),baseX:0,range:rand(22,48)};p.baseX=p.x;return p}
function pickup(p){return{x:p.x+p.w/2,y:p.y-rand(40,57),phase:rand(0,6.28),alive:true}}
function reset(){score=tokens=travel=elapsed=0;player={x:W/2,y:584,vx:0,vy:-10.9,w:62,h:90};platforms=[platform(655,true)];pickups=[];particles=[];let y=565;for(let i=0;i<9;i++){let p=platform(y);platforms.push(p);if(i%2===0||Math.random()<.33)pickups.push(pickup(p));y-=rand(83,104)}updateHud()}
function start(){cancelAnimationFrame(raf);reset();state="playing";screen("playing");ui.pauseBtn.disabled=false;ui.pauseBtn.textContent="Ⅱ";last=0;raf=requestAnimationFrame(loop)}
function pause(){if(state!=="playing")return;state="paused";cancelAnimationFrame(raf);screen("paused");ui.pauseBtn.textContent="▶";ui.pauseBtn.setAttribute("aria-label","Spiel fortsetzen")}
function resume(){if(state!=="paused")return;state="playing";screen("playing");ui.pauseBtn.textContent="Ⅱ";ui.pauseBtn.setAttribute("aria-label","Spiel pausieren");last=0;raf=requestAnimationFrame(loop)}
function finish(){if(state!=="playing")return;state="over";cancelAnimationFrame(raf);best=Math.max(best,score);saveBest();updateHud();$("finalScore").textContent=score;$("finalTokens").textContent=tokens;screen("over");ui.pauseBtn.disabled=true}
function spawn(){let min=Math.min(...platforms.map(p=>p.y));while(min>-105){min-=rand(84,106);let p=platform(min);platforms.push(p);if(Math.random()<.58)pickups.push(pickup(p))}}
function burst(x,y){for(let i=0;i<18;i++){let a=rand(0,6.28),s=rand(1,4.2);particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(22,37),max:37,size:rand(1.7,3.8)})}}
function update(dt){
 elapsed+=dt;let input=(right?1:0)-(left?1:0);if(!input&&tiltEnabled)input=tiltX;
 player.vx=clamp((player.vx+input*.72*dt)*Math.pow(.885,dt),-7.3,7.3);player.x+=player.vx*dt;
 if(player.x<-player.w/2)player.x=W+player.w/2;if(player.x>W+player.w/2)player.x=-player.w/2;
 let oldBottom=player.y+player.h/2;player.vy+=.36*dt;player.y+=player.vy*dt;
 for(let p of platforms)if(p.type==="moving")p.x=clamp(p.baseX+Math.sin(elapsed*.0016+p.phase)*p.range,3,W-p.w-3);
 if(player.vy>0){for(let p of platforms){let overlap=player.x+player.w*.28>p.x&&player.x-player.w*.28<p.x+p.w,cross=oldBottom<=p.y+3&&player.y+player.h/2>=p.y;if(overlap&&cross){player.y=p.y-player.h/2;player.vy=p.type==="spring"?-15.1:-11.1;if(p.type==="spring")burst(player.x,p.y);break}}}
 if(player.y<H*.43&&player.vy<0){let shift=H*.43-player.y;player.y+=shift;platforms.forEach(p=>p.y+=shift);pickups.forEach(c=>c.y+=shift);particles.forEach(q=>q.y+=shift);travel+=shift;score=Math.max(score,Math.floor(travel/4))}
 for(let c of pickups){if(!c.alive)continue;let dx=c.x-player.x,dy=c.y-player.y;if(dx*dx+dy*dy<39*39){c.alive=false;tokens++;score+=250;burst(c.x,c.y)}}
 for(let q of particles){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.065*dt;q.life-=dt}
 platforms=platforms.filter(p=>p.y<H+45);pickups=pickups.filter(c=>c.alive&&c.y<H+35);particles=particles.filter(q=>q.life>0);spawn();updateHud();
 if(player.y-player.h/2>H+80)finish();
}
function background(t){
 let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#08051c");g.addColorStop(.52,"#15103d");g.addColorStop(1,"#260a3b");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 for(let s of stars){ctx.globalAlpha=s.a*(.55+.45*Math.sin(t*.001+s.phase));ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.28);ctx.fill()}ctx.globalAlpha=1;
 for(let i=0;i<13;i++){let bw=22+(i*17%24),bh=38+(i*29%85),bx=i*36-8;ctx.fillStyle=i%2?"#31195c55":"#231d5c66";ctx.fillRect(bx,H-bh,bw,bh);ctx.fillStyle="#ff53d538";for(let wy=H-bh+10;wy<H-8;wy+=15){ctx.fillRect(bx+7,wy,3,4);ctx.fillRect(bx+16,wy,3,4)}}
 let m=ctx.createRadialGradient(330,125,3,330,125,75);m.addColorStop(0,"#ffbdf1f5");m.addColorStop(.28,"#bb6fffaa");m.addColorStop(1,"#7d3adb00");ctx.fillStyle=m;ctx.beginPath();ctx.arc(330,125,75,0,6.28);ctx.fill();ctx.strokeStyle="#d29cff7a";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(330,125,83,23,-.22,0,6.28);ctx.stroke()
}
function drawPlatform(p){let spring=p.type==="spring",moving=p.type==="moving",c=spring?"#65fff2":moving?"#e4a4ff":"#c17aff";ctx.save();ctx.shadowColor=c;ctx.shadowBlur=spring?22:14;let g=ctx.createLinearGradient(0,p.y,0,p.y+p.h);g.addColorStop(0,spring?"#cafffa":"#f1c0ff");g.addColorStop(1,spring?"#20abb8":"#743bbd");ctx.fillStyle=g;round(p.x,p.y,p.w,p.h,7);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle="#ffffff80";round(p.x+8,p.y+2,p.w-16,2,2);ctx.fill();if(spring){ctx.strokeStyle="#b5fff8";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x+p.w/2-7,p.y);ctx.lineTo(p.x+p.w/2-3,p.y-8);ctx.lineTo(p.x+p.w/2+3,p.y-8);ctx.lineTo(p.x+p.w/2+7,p.y);ctx.stroke()}ctx.restore()}
function drawPickup(c,t){let bob=Math.sin(t*.004+c.phase)*4;ctx.save();ctx.translate(c.x,c.y+bob);ctx.rotate(Math.sin(t*.002+c.phase)*.12);ctx.shadowColor="#ff38d1";ctx.shadowBlur=24;let g=ctx.createRadialGradient(0,0,2,0,0,27);g.addColorStop(0,"#fff4ff");g.addColorStop(.35,"#ff8be4");g.addColorStop(1,"#db17b5");ctx.fillStyle=g;round(-8,-18,16,29,8);ctx.fill();ctx.beginPath();ctx.ellipse(0,-17,10,7,0,0,6.28);ctx.ellipse(-6,12,7,7,0,0,6.28);ctx.ellipse(6,12,7,7,0,0,6.28);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(-3,-13,2,0,6.28);ctx.fill();ctx.restore()}
function render(t=0){background(t);platforms.forEach(drawPlatform);pickups.forEach(c=>c.alive&&drawPickup(c,t));for(let q of particles){ctx.globalAlpha=clamp(q.life/q.max,0,1);ctx.fillStyle="#ff75df";ctx.shadowColor="#ff33cd";ctx.shadowBlur=9;ctx.beginPath();ctx.arc(q.x,q.y,q.size,0,6.28);ctx.fill()}ctx.globalAlpha=1;ctx.shadowBlur=0;if(head.complete&&head.naturalWidth){let h=104,w=h*head.naturalWidth/head.naturalHeight;ctx.save();ctx.shadowColor="#ff51dbb3";ctx.shadowBlur=17;ctx.drawImage(head,player.x-w/2,player.y-h/2-3,w,h);ctx.restore()}else{ctx.fillStyle="#ff77df";ctx.beginPath();ctx.arc(player.x,player.y,25,0,6.28);ctx.fill()}}
function loop(now){if(state!=="playing")return;let dt=last?clamp((now-last)/16.6667,.5,2.2):1;last=now;update(dt);render(now);if(state==="playing")raf=requestAnimationFrame(loop)}
function setTilt(message){ui.tiltStatus.textContent=message}
function orientation(e){if(typeof e.gamma!=="number")return;lastSensor=Date.now();if(neutralGamma===null)neutralGamma=e.gamma;tiltX=clamp((e.gamma-neutralGamma)/24,-1,1);setTilt("Neigung aktiv · Handy links/rechts kippen")}
async function enableTilt(){if(!("DeviceOrientationEvent"in window)){setTilt("Kein Bewegungssensor. Touch-Steuerung bleibt aktiv.");return}try{if(typeof DeviceOrientationEvent.requestPermission==="function"){let permission=await DeviceOrientationEvent.requestPermission();if(permission!=="granted")throw Error("denied")}window.addEventListener("deviceorientation",orientation,true);tiltEnabled=true;neutralGamma=null;ui.tiltBtn.classList.add("active");ui.tiltBtn.textContent="✓ Neigung aktiv";setTilt("Warte auf Sensorsignal …");setTimeout(()=>{if(tiltEnabled&&Date.now()-lastSensor>1800)setTilt("Kein Sensorsignal. Touch-Steuerung funktioniert weiterhin.")},2000)}catch(_){setTilt("Sensorfreigabe nicht erteilt. Touch-Steuerung bleibt aktiv.")}}
function bindHold(id,dir){let el=$(id),on=e=>{e.preventDefault();if(dir<0)left=true;else right=true;el.classList.add("pressed");try{el.setPointerCapture(e.pointerId)}catch(_){}},off=()=>{if(dir<0)left=false;else right=false;el.classList.remove("pressed")};el.addEventListener("pointerdown",on);["pointerup","pointercancel","lostpointercapture","pointerleave"].forEach(n=>el.addEventListener(n,off))}
bindHold("leftBtn",-1);bindHold("rightBtn",1);
let keyDir={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};
window.addEventListener("keydown",e=>{let d=keyDir[e.code];if(!d)return;e.preventDefault();if(d<0)left=true;else right=true});
window.addEventListener("keyup",e=>{let d=keyDir[e.code];if(!d)return;if(d<0)left=false;else right=false});window.addEventListener("blur",()=>{left=right=false});
$("startBtn").addEventListener("click",start);$("againBtn").addEventListener("click",start);$("resumeBtn").addEventListener("click",resume);ui.pauseBtn.addEventListener("click",()=>state==="playing"?pause():resume());ui.tiltBtn.addEventListener("click",enableTilt);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&state==="playing")pause()});
stars=Array.from({length:105},()=>({x:rand(0,W),y:rand(0,H),r:rand(.5,1.8),a:rand(.25,.85),phase:rand(0,6.28),color:Math.random()<.2?"#ffb8ed":"#f0e5ff"}));
reset();render(0);
})();