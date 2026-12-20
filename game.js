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

const TEXT={
de:{
 worlds:["Neon-Nacht","Nyan-Galaxie","Schoko-Stadt","Palmenstrand"],score:"Punkte",collections:"Sammlungen",best:"Bestwert",
 menuKicker:"WÄHLE DEINEN SPIELPLATZ",start:"WELT STARTEN",menuTip:"Links/rechts unten · Neigung optional · Ton oben ♪",tagline:"„Springen ist Pflicht. Würde ist optional.“",
 pauseKicker:"KURZE VERSCHNAUFPAUSE",paused:"Pausiert",resume:"WEITERHÜPFEN",worldMenu:"ZUR WELTAUSWAHL",
 overKicker:"DER ABSTIEG WAR UNGEPLANT",gameOver:"Game Over",points:"Punkte",collected:"Gesammelt",retry:"NOCHMAL SPIELEN",otherWorld:"ANDERE WELT WÄHLEN",
 settingsKicker:"FEINTUNING FÜR PROFIS",settings:"Einstellungen",close:"Schließen",language:"Sprache",languageHint:"Menü und Spieltexte",sound:"Spiel-Sound",soundHint:"Musik und Soundeffekte",tiltSetting:"Neigungssteuerung",tiltSettingHint:"Bewegungssteuerung ein- oder ausschalten",tiltCalibrateLabel:"Neigung kalibrieren",tiltCalibrateHint:"Handy gerade halten und die Mitte neu setzen",tiltCalibrate:"MITTE SETZEN",tiltCalibrated:"Neigung neu zentriert",tiltCalibratePrompt:"Mitte wird gesetzt · Handy kurz ruhig halten",tiltCalibrateNeed:"Neigung erst aktivieren",
 tiltSensitivity:"Neigungs-Empfindlichkeit",tiltSensitivityHint:"Wie stark das Handy reagieren soll",tip:"Tipp: Links/Rechts funktioniert immer. Für die Neigung Handy gerade halten und bei Bedarf neu kalibrieren. Auf dem iPhone einmal Sensorfreigabe erlauben.",
 done:"FERTIG",helpKicker:"DAS KLEINE SPIEL-HANDBUCH",faqTitle:"FAQ & Spielregeln",
 faqQ1:"Wie spiele ich?",faqA1:"Auf Plattformen landen, automatisch hochhüpfen und nicht nach unten rausfallen. Das klingt leicht. Ist es nicht. 😏",
 faqQ2:"Wie steuere ich?",faqA2:"Die Pfeile unter dem Spielfeld gedrückt halten oder oben die Neigungsfunktion aktivieren. Am Rechner gehen ←, →, A und D.",
 faqQ3:"Was bringen die Sammelobjekte?",faqA3:"Jedes Objekt bringt 50 Bonuspunkte. In jeder Welt gibt es ein eigenes Sammelmotiv.",
 faqQ4:"Warum ist das Spiel so geil?",faqA4:"Vier Welten, eine wilde Hauptfigur, Nyan Cat, Schokolade, Cocktails und ein Soundtrack mit mehr Persönlichkeit als dein letzter Ex. Wissenschaftlich quasi bewiesen.",
 faqQ5:"Wird mein Rekord gespeichert?",faqA5:"Ja, lokal in diesem Browser auf deinem Gerät. Beim Löschen der Website-Daten kann er verschwinden.",
 allClear:"ALLES KLAR!",left:"LINKS",right:"RECHTS",soundOn:"Ton an",soundOff:"Ton aus",soundOnAria:"Ton ausschalten",soundOffAria:"Ton einschalten",
 tiltEnable:"NEIGUNG AKTIVIEREN",tiltDisable:"NEIGUNG AUSSCHALTEN",tiltIdle:"Handy neigen oder Pfeile drücken",tiltActive:"Neigung aktiv · Gerät kippen",tiltDisabled:"Neigung aus · Pfeiltasten verwenden",
 tiltNoSensor:"Kein Sensor · Links/Rechts-Tasten verwenden",tiltDenied:"Sensorfreigabe abgelehnt · Tasten funktionieren weiterhin",tiltWaiting:"Warte auf Sensorsignal …",tiltNoSignal:"Kein Sensorsignal · Tasten funktionieren weiterhin",
 gentle:"Sanft",medium:"Mittel",direct:"Direkt",footerSlogan:"✦ Vier Welten, null Langeweile",footerScore:"Highscore lokal",tiltPending:"SENSORFREIGABE …",tiltCancel:"ABBRECHEN"
},
en:{
 worlds:["Neon Night","Nyan Galaxy","Choco City","Palm Beach"],score:"Score",collections:"Collected",best:"Best",
 menuKicker:"PICK YOUR PLAYGROUND",start:"START WORLD",menuTip:"Left/right below · Tilt optional · Sound above ♪",tagline:"“Jumping is mandatory. Dignity is optional.”",
 pauseKicker:"QUICK BREATHER",paused:"Paused",resume:"KEEP BOUNCING",worldMenu:"BACK TO WORLDS",
 overKicker:"THAT LANDING WAS... UNPLANNED",gameOver:"Game Over",points:"Score",collected:"Collected",retry:"PLAY AGAIN",otherWorld:"CHOOSE ANOTHER WORLD",
 settingsKicker:"PRO-LEVEL TWEAKS",settings:"Settings",close:"Close",language:"Language",languageHint:"Menus and in-game text",sound:"Game sound",soundHint:"Music and sound effects",tiltSetting:"Tilt control",tiltSettingHint:"Turn motion steering on or off",tiltCalibrateLabel:"Recalibrate tilt",tiltCalibrateHint:"Hold your phone straight and set the center again",tiltCalibrate:"SET CENTER",tiltCalibrated:"Tilt re-centered",tiltCalibratePrompt:"Setting center · Hold your phone still briefly",tiltCalibrateNeed:"Enable tilt first",
 tiltSensitivity:"Tilt sensitivity",tiltSensitivityHint:"How strongly your phone reacts",tip:"Tip: Left/right always works. Hold your phone upright to recalibrate tilt when needed. On iPhone, allow motion access once.",
 done:"DONE",helpKicker:"THE TINY GAME MANUAL",faqTitle:"FAQ & Rules",
 faqQ1:"How do I play?",faqA1:"Land on platforms, bounce automatically and do not fall off the bottom. Sounds easy. It isn't. 😏",
 faqQ2:"How do I steer?",faqA2:"Hold the arrows below the game or enable tilt control. On a computer, use ←, →, A and D.",
 faqQ3:"What do collectibles do?",faqA3:"Every item gives you 50 bonus points. Each world has its own collectible.",
 faqQ4:"Why is this game so awesome?",faqA4:"Four worlds, one chaotic hero, Nyan Cat, chocolate, cocktails and a soundtrack with more personality than your last ex. Peer-reviewed enough.",
 faqQ5:"Is my high score saved?",faqA5:"Yes, locally in this browser on your device. It may disappear if you clear website data.",
 allClear:"GOT IT!",left:"LEFT",right:"RIGHT",soundOn:"Sound on",soundOff:"Sound off",soundOnAria:"Turn sound off",soundOffAria:"Turn sound on",
 tiltEnable:"ENABLE TILT",tiltDisable:"TURN TILT OFF",tiltIdle:"Tilt your phone or use the arrows",tiltActive:"Tilt active · Move your phone",tiltDisabled:"Tilt off · Use the arrows",
 tiltNoSensor:"No motion sensor · Use the buttons",tiltDenied:"Motion permission denied · Buttons still work",tiltWaiting:"Waiting for sensor signal …",tiltNoSignal:"No sensor signal · Buttons still work",
 gentle:"Gentle",medium:"Medium",direct:"Direct",footerSlogan:"✦ Four worlds, zero boredom",footerScore:"Local high score",tiltPending:"REQUESTING SENSOR ACCESS …",tiltCancel:"CANCEL"
}};
let language=readLanguage();
function readLanguage(){try{return localStorage.getItem("pimmldiggLanguage")==="en"?"en":"de"}catch(_){return "de"}}
function tr(key){return TEXT[language][key]??TEXT.de[key]??key}
function applyLanguage(){
 const set=(id,key)=>{const el=$(id);if(el)el.textContent=tr(key)};
 document.documentElement.lang=language;
 $("helpBtn").setAttribute("aria-label",language==="de"?"Hilfe und FAQ":"Help and FAQ");
 $("screen").setAttribute("aria-label",language==="de"?"Springe auf Plattformen und sammle Gegenstände.":"Land on platforms and collect items.");
 $("settingsBtn").setAttribute("aria-label",language==="de"?"Einstellungen":"Settings");
 $("pauseBtn").setAttribute("aria-label",language==="de"?"Spiel pausieren":"Pause game");
 $("leftBtn").setAttribute("aria-label",language==="de"?"Nach links bewegen":"Move left");
 $("rightBtn").setAttribute("aria-label",language==="de"?"Nach rechts bewegen":"Move right");
 ["menuKicker","start","menuTip","tagline","pauseKicker","paused","resume","worldMenu","overKicker","gameOver","points","collected","retry","otherWorld","settingsKicker","settings","language","languageHint","sound","soundHint","tiltSetting","tiltSettingHint","tiltCalibrateLabel","tiltCalibrateHint","tiltSensitivity","tiltSensitivityHint","tip","done","helpKicker","faqTitle","faqQ1","faqA1","faqQ2","faqA2","faqQ3","faqA3","faqQ4","faqA4","faqQ5","faqA5","allClear","left","right","footerSlogan","footerScore"].forEach(key=>{
   const idMap={start:"startBtn",settings:"settingsTitle",done:"settingsDone",faqTitle:"helpTitle",allClear:"helpDone",worldMenu:"menuBtn",resume:"resumeBtn",retry:"againBtn",otherWorld:"overMenuBtn",paused:"pausedTitle",gameOver:"gameOverTitle",points:"finalPointsLabel",collected:"finalCollectedLabel",settingsKicker:"settingsKicker",helpKicker:"helpKicker",language:"languageLabel",languageHint:"languageHint",sound:"soundSettingLabel",soundHint:"soundSettingHint",tiltSetting:"tiltSettingLabel",tiltSettingHint:"tiltSettingHint",tiltCalibrateLabel:"tiltCalibrateLabel",tiltCalibrateHint:"tiltCalibrateHint",tiltSensitivity:"tiltSensitivityLabel",tiltSensitivityHint:"tiltSensitivityHint",tip:"settingsTip",left:"leftLabel",right:"rightLabel"};
   set(idMap[key]||key,key);
 });
 $("settingsClose").setAttribute("aria-label",tr("close"));
 $("helpClose").setAttribute("aria-label",tr("close"));
 const footerTech=$("footerTech");if(footerTech)footerTech.textContent="HTML5 · Canvas";
 const hud=document.querySelectorAll(".hud small");
 if(hud[0])hud[0].textContent=tr("score");if(hud[1])hud[1].textContent=tr("collections");if(hud[2])hud[2].textContent=tr("best");
 document.querySelectorAll(".world-card").forEach((card,i)=>{
   const strong=card.querySelector("strong"),small=card.querySelector("small");
   if(strong)strong.textContent=`${language==="de"?"Welt":"World"} ${i+1}`;
   if(small)small.textContent=tr("worlds")[i];
 });
 $("languageSelect").value=language;
 updateWorldLabel();updateSoundButton();updateTiltButton();syncSettings();
}

const ui={
 score:$("score"),tokens:$("tokens"),best:$("best"),start:$("startLayer"),pause:$("pauseLayer"),over:$("overLayer"),
 pauseBtn:$("pauseBtn"),soundBtn:$("soundBtn"),tiltBtn:$("tiltBtn"),tiltStatus:$("tiltStatus"),
 worldLabel:$("worldLabel"),settings:$("settingsLayer"),help:$("helpLayer")
};
const BEST_KEY="pimmldiggCatcherBestV2",SOUND_KEY="pimmldiggCatcherSound";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rand=(a,b)=>a+Math.random()*(b-a);
let state="ready",worldIndex=0,raf=0,last=0,elapsed=0,score=0,tokens=0,travel=0,best=readBest();
let player,platforms=[],pickups=[],particles=[],stars=[];
let left=false,right=false,tiltEnabled=false,tiltPending=false,tiltX=0,neutralGamma=null,lastSensor=0,tiltRequestToken=0,centerSince=0,lastCenterSync=0,calibrationRequested=false;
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
function updateWorldLabel(){ui.worldLabel.textContent=`${language==="de"?"Welt":"World"} ${worldIndex+1} · ${tr("worlds")[worldIndex]}` }
function selectWorld(index){worldIndex=clamp(index,0,worlds.length-1);document.querySelectorAll(".world-card").forEach(card=>{let chosen=+card.dataset.world===worldIndex;card.classList.toggle("selected",chosen);card.setAttribute("aria-pressed",String(chosen))});updateWorldLabel();render(0)}
function prepareAudioSession(){
 // iOS Safari treats Web Audio as ambient audio by default, which may be
 // silenced by the hardware ring/silent switch. Playback mode is the
 // supported Audio Session API route for audible game/music playback.
 try{
   if(navigator.audioSession&&navigator.audioSession.type!=="playback"){
     navigator.audioSession.type="playback";
   }
 }catch(_){}
}
function createAudio(){
 prepareAudioSession();
 if(!audio){
   const AudioCtx=window.AudioContext||window.webkitAudioContext;
   if(!AudioCtx)return null;
   audio=new AudioCtx();
 }
 if(audio.state==="suspended")audio.resume().catch(()=>{});
 return audio;
}
function pluck(freq,when,duration=.24,volume=.018){
 if(!soundOn)return;const ac=createAudio();if(!ac)return;
 // A soft triangle body plus a quiet sine overtone gives the notes a warmer,
 // rounded arcade sound instead of the bare electronic beep.
 const body=ac.createOscillator(),overtone=ac.createOscillator();
 const filter=ac.createBiquadFilter(),gain=ac.createGain(),overtoneGain=ac.createGain();
 body.type="triangle";body.frequency.setValueAtTime(freq,when);
 body.frequency.exponentialRampToValueAtTime(Math.max(30,freq*.995),when+duration);
 overtone.type="sine";overtone.frequency.setValueAtTime(freq*2.01,when);
 filter.type="lowpass";filter.frequency.setValueAtTime(2300,when);filter.Q.value=.35;
 gain.gain.setValueAtTime(.0001,when);
 gain.gain.linearRampToValueAtTime(volume,when+.025);
 gain.gain.setTargetAtTime(volume*.52,when+.075,.09);
 gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
 overtoneGain.gain.setValueAtTime(.0001,when);
 overtoneGain.gain.linearRampToValueAtTime(volume*.16,when+.035);
 overtoneGain.gain.exponentialRampToValueAtTime(.0001,when+duration*.72);
 body.connect(filter);filter.connect(gain);gain.connect(ac.destination);
 overtone.connect(overtoneGain);overtoneGain.connect(ac.destination);
 body.start(when);overtone.start(when);
 body.stop(when+duration+.04);overtone.stop(when+duration+.03);
}
function beep(freq,duration=.2,wave="sine",volume=.02,delay=0,endFreq=null){
 if(!soundOn)return;const ac=createAudio();if(!ac)return;const when=ac.currentTime+delay;
 pluck(freq,when,duration,volume);
 if(endFreq){const osc=ac.createOscillator(),g=ac.createGain();osc.type="sine";osc.frequency.setValueAtTime(freq,when);osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),when+duration*.85);g.gain.setValueAtTime(.0001,when);g.gain.linearRampToValueAtTime(volume*.22,when+.04);g.gain.exponentialRampToValueAtTime(.0001,when+duration);osc.connect(g);g.connect(ac.destination);osc.start(when);osc.stop(when+duration+.03)}
}
function soundEffect(kind){
 if(!soundOn)return;
 if(kind==="jump"){beep(330,.22,"sine",.017,0,440);beep(660,.1,"sine",.007,.04)}
 if(kind==="spring"){beep(220,.32,"sine",.024,0,520);beep(392,.25,"sine",.012,.07,587)}
 if(kind==="collect"){beep(523,.22,"sine",.021);beep(659,.25,"sine",.017,.09);beep(784,.34,"sine",.014,.18)}
 if(kind==="start"){beep(392,.24,"sine",.014);beep(523,.26,"sine",.014,.12);beep(659,.36,"sine",.014,.24)}
 if(kind==="over"){beep(392,.24,"sine",.016,0,330);beep(294,.34,"sine",.014,.16,220)}
}
function musicTick(){
 if(!soundOn||state!=="playing")return;
 const ac=createAudio();if(!ac)return;
 const melody=[523.25,659.25,783.99,880,783.99,659.25,587.33,659.25,523.25,587.33,659.25,783.99,880,1046.5,880,783.99,659.25,587.33,523.25,659.25];
 const bass=[130.81,146.83,164.81,110];
 const now=ac.currentTime;
 while(nextMusic<now+.14){
   const idx=musicStep%melody.length,when=nextMusic;
   const note=melody[idx];
   pluck(note,when,.36,.0095);
   if(musicStep%4===0)pluck(bass[Math.floor(musicStep/4)%bass.length],when,.62,.0055);
   if(musicStep%8===5)pluck(melody[(idx+3)%melody.length]*1.5,when+.07,.25,.0026);
   // Tiny rests keep it breezy instead of turning the soundtrack into a warning alarm.
   nextMusic+=([.31,.34,.32,.38][musicStep%4]);musicStep++;
 }
}
function updateSoundButton(){ui.soundBtn.classList.toggle("sound-on",soundOn);ui.soundBtn.classList.toggle("sound-off",!soundOn);ui.soundBtn.innerHTML=soundOn?`♪ <span>${tr("soundOn")}</span>`:`♪ <span>${tr("soundOff")}</span>`;ui.soundBtn.setAttribute("aria-label",soundOn?tr("soundOnAria"):tr("soundOffAria"))}
function toggleSound(){soundOn=!soundOn;try{localStorage.setItem(SOUND_KEY,soundOn?"on":"off")}catch(_){}updateSoundButton();syncSettings();if(soundOn){createAudio();beep(659,.18,"sine",.014)}}
function makePlatform(y,first=false){let w=first?116:rand(76,105),p={x:first?(W-w)/2:rand(10,W-w-10),y,w,h:13,type:first?"normal":(Math.random()<.13?"spring":Math.random()<.15?"moving":"normal"),phase:rand(0,6.28),baseX:0,range:rand(22,48)};p.baseX=p.x;return p}
function pickup(p){return{x:p.x+p.w/2,y:p.y-rand(42,59),phase:rand(0,6.28),alive:true}}
function reset(){score=tokens=travel=elapsed=0;player={x:W/2,y:584,vx:0,vy:-10.9,w:62,h:90};platforms=[makePlatform(655,true)];pickups=[];particles=[];let y=565;for(let i=0;i<9;i++){let p=makePlatform(y);platforms.push(p);if(i%2===0||Math.random()<.33)pickups.push(pickup(p));y-=rand(83,104)}musicStep=0;nextMusic=audio?audio.currentTime+.05:0;updateHud()}
function start(){cancelAnimationFrame(raf);reset();state="playing";screen("playing");ui.pauseBtn.disabled=false;ui.pauseBtn.textContent="Ⅱ";last=0;createAudio();if(audio)nextMusic=audio.currentTime+.35;soundEffect("start");raf=requestAnimationFrame(loop)}
function pause(){if(state!=="playing")return;state="paused";cancelAnimationFrame(raf);screen("paused");ui.pauseBtn.textContent="▶";ui.pauseBtn.setAttribute("aria-label",language==="de"?"Spiel fortsetzen":"Resume game")}
function resume(){if(state!=="paused")return;state="playing";screen("playing");ui.pauseBtn.textContent="Ⅱ";ui.pauseBtn.setAttribute("aria-label",language==="de"?"Spiel pausieren":"Pause game");last=0;nextMusic=audio?audio.currentTime+.05:0;raf=requestAnimationFrame(loop)}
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
 for(let c of pickups){if(!c.alive)continue;let dx=c.x-player.x,dy=c.y-player.y;if(dx*dx+dy*dy<39*39){c.alive=false;tokens++;score+=50;burst(c.x,c.y);soundEffect("collect")}}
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
 ctx.save();
 // Flowing northern-light ribbons above a proper dark star field.
 for(let band=0;band<3;band++){
   const shift=Math.sin(t*.00022+band*1.7)*24;
   const grad=ctx.createLinearGradient(0,115+band*38,0,350+band*38);
   grad.addColorStop(0,"rgba(46,255,190,0)");
   grad.addColorStop(.28,band===1?"rgba(73,255,185,.14)":"rgba(91,126,255,.10)");
   grad.addColorStop(.62,band===1?"rgba(164,76,255,.12)":"rgba(38,246,211,.10)");
   grad.addColorStop(1,"rgba(38,246,211,0)");
   ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(-20,300+band*20);
   ctx.bezierCurveTo(55+shift,100+band*22,120-shift,260+band*10,215,145+band*22);
   ctx.bezierCurveTo(285+shift,65+band*18,340-shift,210+band*15,445,100+band*15);
   ctx.lineTo(445,330+band*22);ctx.lineTo(-20,390+band*18);ctx.closePath();ctx.fill();
 }
 const m=ctx.createRadialGradient(330,125,3,330,125,82);
 m.addColorStop(0,"rgba(219,232,255,.78)");m.addColorStop(.25,"rgba(120,153,222,.28)");m.addColorStop(1,"rgba(100,110,220,0)");
 ctx.fillStyle=m;ctx.beginPath();ctx.arc(330,125,82,0,6.28);ctx.fill();
 ctx.fillStyle="#eaf0ff";ctx.beginPath();ctx.arc(330,125,21,0,6.28);ctx.fill();
 // A few restrained shooting stars add life without cluttering the play field.
 for(let i=0;i<3;i++){
   const phase=(t*.055+i*173)%520;
   const x=phase-55,y=75+i*112+Math.sin(t*.0007+i)*13;
   ctx.globalAlpha=.38;
   ctx.strokeStyle=i===1?"#a8fff0":"#d9d5ff";ctx.lineWidth=1.2;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-20,y+8);ctx.stroke();
 }
 ctx.globalAlpha=1;
 ctx.restore();
}
function drawGalaxySky(t){
 ctx.save();ctx.translate(205,300);ctx.rotate(-.43);
 const band=ctx.createLinearGradient(0,-95,0,95);
 band.addColorStop(0,"rgba(97,75,255,0)");band.addColorStop(.35,"rgba(115,132,255,.14)");
 band.addColorStop(.52,"rgba(242,161,255,.25)");band.addColorStop(.7,"rgba(82,218,255,.14)");band.addColorStop(1,"rgba(97,75,255,0)");
 ctx.fillStyle=band;ctx.fillRect(-360,-95,720,190);
 const dust=ctx.createLinearGradient(0,-38,0,40);
 dust.addColorStop(0,"rgba(255,255,255,0)");dust.addColorStop(.42,"rgba(236,215,255,.15)");
 dust.addColorStop(.58,"rgba(255,231,247,.22)");dust.addColorStop(1,"rgba(255,255,255,0)");
 ctx.fillStyle=dust;ctx.fillRect(-360,-42,720,84);
 for(let i=0;i<84;i++){
   const x=((i*83)%700)-350,y=Math.sin(i*1.8)*49+Math.cos(i*.63)*13,r=i%11===0?2.1:0.65+(i%4)*.36;
   ctx.fillStyle=i%4===0?"rgba(255,218,250,.66)":"rgba(181,205,255,.42)";
   ctx.beginPath();ctx.arc(x,y,r,0,6.28);ctx.fill();
 }
 ctx.restore();
 // Small spiral galaxy.
 ctx.save();ctx.translate(88,125);ctx.rotate(t*.00012);ctx.shadowColor="#c89dff";ctx.shadowBlur=22;
 for(let arm=0;arm<2;arm++){ctx.strokeStyle=arm?"rgba(111,213,255,.48)":"rgba(255,174,245,.56)";ctx.lineWidth=7;ctx.beginPath();for(let i=0;i<=70;i++){let f=i/70,a=f*Math.PI*3+arm*Math.PI,r=3+f*35,x=Math.cos(a)*r,y=Math.sin(a)*r*.58;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
 ctx.fillStyle="#fff4dd";ctx.beginPath();ctx.arc(0,0,5,0,6.28);ctx.fill();ctx.restore();
 function planet(x,y,r,c1,c2,ring=false){
   ctx.save();ctx.translate(x,y);
   if(ring){ctx.strokeStyle="rgba(176,207,255,.7)";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,0,r*1.7,r*.48,-.3,0,6.28);ctx.stroke()}
   const g=ctx.createRadialGradient(-r*.35,-r*.4,2,0,0,r*1.2);g.addColorStop(0,c1);g.addColorStop(1,c2);
   ctx.shadowColor=c1;ctx.shadowBlur=15;ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,6.28);ctx.fill();ctx.restore();
 }
 planet(330,280,22,"#ffd4f7","#8043bd",true);planet(52,435,14,"#7ce7ff","#236db7");
 planet(350,520,9,"#ffe7a4","#b15e78");planet(265,95,7,"#ffb2df","#894bd2");
 if(nyanSprite.complete&&nyanSprite.naturalWidth){
   const ratio=nyanSprite.naturalHeight/nyanSprite.naturalWidth;
   const flybys=[
     {size:168,y:162,speed:.027,offset:70,dir:1,alpha:.94},
     {size:96,y:365,speed:.041,offset:255,dir:-1,alpha:.82},
     {size:70,y:545,speed:.023,offset:145,dir:1,alpha:.76}
   ];
   for(const cat of flybys){
     const span=W+cat.size;
     const progress=((t*cat.speed+cat.offset)%span+span)%span;
     const x=cat.dir===1?progress-cat.size:W-progress;
     const y=cat.y+Math.sin(t*.00135+cat.offset*.02)*9;
     ctx.save();ctx.globalAlpha=cat.alpha;ctx.shadowColor="#9b83ff";ctx.shadowBlur=cat.size>120?16:10;
     ctx.drawImage(nyanSprite,x,y,cat.size,cat.size*ratio);
     ctx.restore();
   }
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
function drawPlatform(p){
 let theme=worlds[worldIndex],spring=p.type==="spring",top=theme.platform[0],bottom=theme.platform[1],glow=bottom;
 if(worldIndex===1){top=spring?"#e6f4ff":"#c7a8ff";bottom=spring?"#32eaff":"#6950e8";glow=spring?"#62f4ff":"#a48aff"}
 if(worldIndex===0){top=spring?"#c6ffe9":"#c4b8ff";bottom=spring?"#23d8ac":"#5939a9";glow=spring?"#39ffbf":"#9d83ff"}
 if(worldIndex===2){top="#fff2c9";bottom="#a35f32";glow="#ffbb74"}
 if(worldIndex===3){top="#fff6cb";bottom="#b56c47";glow="#70f5e1"}
 ctx.save();ctx.shadowColor=glow;ctx.shadowBlur=worldIndex===1?20:spring?18:12;
 const g=ctx.createLinearGradient(0,p.y,0,p.y+p.h);g.addColorStop(0,top);g.addColorStop(1,bottom);
 ctx.fillStyle=g;round(p.x,p.y,p.w,p.h,7);ctx.fill();
 ctx.shadowBlur=0;ctx.fillStyle="rgba(255,255,255,.62)";round(p.x+8,p.y+2,p.w-16,2,2);ctx.fill();
 if(worldIndex===1){ctx.fillStyle="rgba(255,255,255,.46)";for(let i=0;i<Math.floor(p.w/18);i++){ctx.beginPath();ctx.arc(p.x+10+i*18,p.y+6,1.3,0,6.28);ctx.fill()}}
 if(spring){ctx.strokeStyle=worldIndex===1?"#b8f8ff":"#b5fff8";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p.x+p.w/2-7,p.y);ctx.lineTo(p.x+p.w/2-3,p.y-8);ctx.lineTo(p.x+p.w/2+3,p.y-8);ctx.lineTo(p.x+p.w/2+7,p.y);ctx.stroke()}
 ctx.restore();
}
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
 $("settingsSoundBtn").textContent=soundOn?tr("soundOn"):tr("soundOff");
 $("settingsSoundBtn").classList.toggle("setting-on",soundOn);
 updateTiltButton();
 $("tiltSensitivity").value=String(tiltSensitivity);
 $("tiltValue").textContent=tiltSensitivity<=18?tr("gentle"):tiltSensitivity>=34?tr("direct"):tr("medium");
 if($("languageSelect"))$("languageSelect").value=language;
}
function changeLanguage(value){
 language=value==="en"?"en":"de";
 try{localStorage.setItem("pimmldiggLanguage",language)}catch(_){}
 applyLanguage();
}
function changeSensitivity(value){
 tiltSensitivity=clamp(+value,12,42);
 try{localStorage.setItem("pimmldiggTiltSensitivity",String(tiltSensitivity))}catch(_){}
 syncSettings();
}
function setTilt(key){ui.tiltStatus.textContent=tr(key)}
function orientation(e){
 if(!tiltEnabled||typeof e.gamma!=="number")return;
 const now=Date.now();
 lastSensor=now;

 // The physical neutral is approximately gamma=0 in portrait orientation.
 // Never learn a strongly tilted pose as the new center just because it is
 // being held for a while.
 if(neutralGamma===null){neutralGamma=calibrationRequested?e.gamma:(Math.abs(e.gamma)<3.5?e.gamma:0);calibrationRequested=false;}
 const delta=e.gamma-neutralGamma;

 // Gently re-sync only while the phone is genuinely close to upright and
 // has stayed there. A sustained deliberate tilt is therefore never adopted.
 if(Math.abs(e.gamma)<2.8&&Math.abs(delta)<3.2){
   if(!centerSince)centerSince=now;
   else if(now-centerSince>1200&&now-lastCenterSync>1500){
     neutralGamma+=(e.gamma-neutralGamma)*.08;
     lastCenterSync=now;
   }
 }else{
   centerSince=0;
 }
 tiltX=clamp((e.gamma-neutralGamma)/tiltSensitivity,-1,1);
 setTilt("tiltActive");
}
function updateTiltButton(){
 const label=tiltPending?tr("tiltCancel"):(tiltEnabled?tr("tiltDisable"):tr("tiltEnable"));
 ui.tiltBtn.classList.toggle("active",tiltEnabled);
 // Keep the toggle clickable even while the iOS permission sheet is open:
 // tapping it again cancels the pending request.
 ui.tiltBtn.disabled=false;
 ui.tiltBtn.setAttribute("aria-pressed",String(tiltEnabled));
 ui.tiltBtn.innerHTML=(tiltEnabled||tiltPending)?`✓ <span>${label}</span>`:`⌁ <span>${label}</span>`;
 const settingsButton=$("settingsTiltBtn");
 if(settingsButton){
   settingsButton.textContent=label;
   settingsButton.disabled=false;
   settingsButton.classList.toggle("tilt-setting-active",tiltEnabled);
   settingsButton.setAttribute("aria-pressed",String(tiltEnabled));
 }
 const calibrateButton=$("tiltCalibrateBtn");
 if(calibrateButton){
   calibrateButton.disabled=!tiltEnabled||tiltPending;
   calibrateButton.textContent=tr("tiltCalibrate");
 }
}
function disableTilt(){
 // Invalidates any permission promise that is still in flight.
 tiltRequestToken++;
 tiltPending=false;
 window.removeEventListener("deviceorientation",orientation,true);
 tiltEnabled=false;tiltX=0;neutralGamma=null;lastSensor=0;
 centerSince=0;lastCenterSync=0;calibrationRequested=false;
 updateTiltButton();setTilt("tiltDisabled");
}
async function enableTilt(){
 // The same switch always toggles: active -> off, pending -> cancel, off -> on.
 if(tiltEnabled||tiltPending){disableTilt();return}
 const MotionEvent=window.DeviceOrientationEvent;
 if(!MotionEvent){setTilt("tiltNoSensor");return}
 const requestToken=++tiltRequestToken;
 tiltPending=true;updateTiltButton();setTilt("tiltPending");
 try{
   if(typeof MotionEvent.requestPermission==="function"){
     const permission=await MotionEvent.requestPermission();
     if(permission!=="granted")throw new Error("permission-denied");
   }
   if(requestToken!==tiltRequestToken)return;
   window.removeEventListener("deviceorientation",orientation,true);
   window.addEventListener("deviceorientation",orientation,{capture:true,passive:true});
   tiltEnabled=true;neutralGamma=null;centerSince=0;lastCenterSync=0;calibrationRequested=false;lastSensor=Date.now();
   setTilt("tiltWaiting");
   setTimeout(()=>{if(tiltEnabled&&Date.now()-lastSensor>1800)setTilt("tiltNoSignal")},2000);
 }catch(_){
   if(requestToken===tiltRequestToken){
     tiltEnabled=false;tiltX=0;
     updateTiltButton();setTilt("tiltDenied");
   }
 }finally{
   if(requestToken===tiltRequestToken){
     tiltPending=false;updateTiltButton();
   }
 }
}
function calibrateTilt(){
 if(!tiltEnabled){setTilt("tiltCalibrateNeed");return}
 // The next orientation sample becomes the new center. The phone should be
 // held in the user's preferred neutral position when this button is tapped.
 neutralGamma=null;centerSince=0;lastCenterSync=0;calibrationRequested=true;
 setTilt("tiltCalibratePrompt");
}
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
$("settingsTiltBtn").addEventListener("click",enableTilt);
$("tiltCalibrateBtn").addEventListener("click",calibrateTilt);
$("tiltSensitivity").addEventListener("input",e=>changeSensitivity(e.target.value));
$("languageSelect").addEventListener("change",e=>changeLanguage(e.target.value));
document.addEventListener("visibilitychange",()=>{if(document.hidden&&state==="playing")pause()});
stars=Array.from({length:105},()=>({x:rand(0,W),y:rand(0,H),r:rand(.5,1.8),a:rand(.25,.85),phase:rand(0,6.28),color:Math.random()<.2?"#ffb8ed":"#f0e5ff"}));
updateSoundButton();applyLanguage();syncSettings();updateTiltButton();reset();selectWorld(0);render(0);
})();