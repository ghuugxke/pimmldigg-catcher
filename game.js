(() => {
"use strict";
const W=420,H=740,canvas=document.getElementById("screen"),ctx=canvas.getContext("2d");
const $=id=>document.getElementById(id);
const head=new Image();head.src="pimmldigg-full-body.png";
const biggyBody=new Image();biggyBody.src="biggy-hero.svg";
const guestHead=new Image();guestHead.src="guest-character.png";
const nyanSprite=new Image();nyanSprite.src="nyan-cat-sprite.png";
const chocolateSprite=new Image();chocolateSprite.src="chocolate-bar-sprite.png";
const pierogiSprite=new Image();pierogiSprite.src="pierogi-token.png";
const boberSprite=new Image();boberSprite.src="bober-token.png";
const worldBackdropFiles=[
 "world-1-neon.webp","world-2-space.webp","world-3-choco-jungle.webp",
 "world-4-palm-beach.webp","world-5-pierogi.webp","world-6-bober.webp"
];
const worldBackdrops=worldBackdropFiles.map(src=>{const img=new Image();img.src=src;return img});
const worlds=[
 {name:"Neon-Nacht",short:"NEON-NACHT",bg:["#09051f","#191044","#351045"],platform:["#eec1ff","#7036b5"],object:"pimmel",sky:"night"},
 {name:"Nyan-Galaxie",short:"NYAN-GALAXIE",bg:["#080b28","#18144d","#35135c"],platform:["#b8c5ff","#564bc6"],object:"star",sky:"galaxy"},
 {name:"Schoko-Dschungel",short:"SCHOKO-DSCHUNGEL",bg:["#173f35","#267f54","#65301e"],platform:["#ffe1aa","#8e4a28"],object:"chocolate",sky:"chocolate"},
 {name:"Palmenstrand",short:"PALMENSTRAND",bg:["#35c7df","#8be2d2","#ffd08b"],platform:["#fff0bd","#c27b45"],object:"cocktail",sky:"beach"},
 {name:"Pierogi-Paradies",short:"PIEROGI-PARADIES",bg:["#30204f","#b45b78","#f4a65e"],platform:["#ffe8b1","#a84c70"],object:"pierogi",sky:"poland"},
 {name:"Bober-Land",short:"BOBER-LAND",bg:["#122d3b","#286b72","#a6bd89"],platform:["#c4f1b1","#70472f"],object:"bober",sky:"beaver"}
];

const TEXT={
de:{
 worlds:["Neon-Nacht","Nyan-Galaxie","Schoko-Dschungel","Palmenstrand","Pierogi-Paradies","Bober-Land"],score:"Punkte",collections:"Sammlungen",best:"Bestwert",
 homeKicker:"ghuugxke night Arcade präsentiert",homeSubtitle:"Sechs Welten. Eine Mission. Möglichst elegant abstürzen.",menuSubtitle:"Sechs Welten. Wo geht dein nächster Sprung hin?",mainStart:"SPIEL STARTEN",mainSettings:"EINSTELLUNGEN",mainHelp:"SPIELREGELN",mainMulti:"⚡ ONLINE MIT JEMANDEM SPIELEN",multiKicker:"ZWEI FIGUREN, EIN CHAOS",multiTitle:"Online-Multiplayer",multiLead:"Erstellt einen Raum oder tretet mit einem Code bei.",multiNameLabel:"Dein Spielername",multiAvatarLabel:"Deine Figur (nur im Online-Spiel)",avatarHero:"Biggy",avatarGuest:"Sandy",multiWorldLabel:"Spielwelt (Host entscheidet)",multiHost:"RAUM ERSTELLEN",multiJoin:"BEITRETEN",multiCodePlaceholder:"BEITRITTS-CODE",multiCodeLabel:"DEIN BEITRITTS-CODE",multiCopy:"KOPIEREN",multiStart:"SPIEL STARTEN",multiLeave:"RAUM VERLASSEN",multiFineprint:"2 Spieler · direkte Verbindung · keine Kamera oder Mikrofon nötig",multiStatusDefault:"Für Online-Spiel ist eine Internetverbindung nötig.",multiLoading:"Verbindung wird aufgebaut …",multiWaiting:"Raum erstellt. Warte auf deinen Mitspieler …",multiConnected:"Mitspieler verbunden. Ihr könnt starten!",multiGuestWaiting:"Verbunden! Der Host startet gleich …",multiHostConnected:"Du bist mit dem Host verbunden.",multiCopied:"Code kopiert!",multiNoPeer:"Online-Verbindung konnte nicht geladen werden. Internet prüfen.",multiBadCode:"Bitte den vollständigen Beitrittscode eingeben.",multiPeerMissing:"Raum nicht gefunden oder bereits geschlossen.",multiPeerError:"Verbindung fehlgeschlagen. Prüft eure Internetverbindung und den Code.",multiOnlyTwo:"Dieser Raum ist bereits voll.",multiLeft:"Du hast den Raum verlassen.",multiOpponent:"Mitspieler",multiHostOnly:"Nur der Host kann das Spiel starten.",multiNetworkLost:"Verbindung zum Mitspieler verloren.",multiCodeCollision:"Der Code ist bereits vergeben. Erstelle bitte einen neuen Raum.",multiHostHeading:"Raum erstellen",multiHostHint:"Du bist der Host und teilst deinen Code.",multiJoinHeading:"Mit Code beitreten",multiJoinHint:"Gib den Code ein, den du bekommen hast.",multiGuestCaption:"MIT DEM HOST VERBUNDEN",multiGuestLeave:"RAUM VERLASSEN",multiRoomValid:"Dein Raum ist jetzt 2 Minuten lang zum Beitreten offen.",multiRoomExpired:"Die 2 Minuten sind abgelaufen. Erstelle einen neuen Raum.",multiJoinExpired:"Der Beitrittsversuch ist nach 2 Minuten abgelaufen. Prüfe den Code und versuche es erneut.",multiWaitOther:"Du bist ausgeschieden. Warte, bis dein Mitspieler die Runde beendet.",multiBothDone:"Beide Spieler sind fertig. Der Host kann jetzt eine neue Runde starten.",multiOpponentFinished:"Dein Mitspieler ist ausgeschieden. Beende deine Runde, dann könnt ihr neu starten.",multiGuestReady:"Du bist in der Lobby. Warte auf die nächste Runde vom Host.",multiStartNeedBoth:"Eine neue Runde startet, sobald beide Spieler fertig sind.",multiRoundFinished:"Deine Runde ist beendet. Endstand: ",onlineFinishKicker:"RUNDE BEENDET",onlineFinishTitle:"Du bist ausgeschieden!",onlineFinishHint:"Du kommst jetzt zurück in eure gemeinsame Online-Lobby.",onlineFinishScoreLabel:"Deine Punkte:",multiWaitOther:"Du bist ausgeschieden. Warte auf deinen Mitspieler …",homeTagline:"„Springen ist Pflicht. Würde ist optional.“",worldBack:"ZURÜCK ZUM STARTBILDSCHIRM",menuKicker:"WELT AUSWÄHLEN",start:"WELT STARTEN",menuTip:"Links/rechts unten · Neigung optional · Ton oben ♪",tagline:"„Springen ist Pflicht. Würde ist optional.“",
 pauseKicker:"KURZE VERSCHNAUFPAUSE",paused:"Pausiert",resume:"WEITERHÜPFEN",worldMenu:"ZUR WELTAUSWAHL",
 overKicker:"DER ABSTIEG WAR UNGEPLANT",gameOver:"Game Over",points:"Punkte",collected:"Gesammelt",retry:"NOCHMAL SPIELEN",otherWorld:"ANDERE WELT WÄHLEN",
 settingsKicker:"FEINTUNING FÜR PROFIS",settings:"Einstellungen",close:"Schließen",language:"Sprache",languageHint:"Menü und Spieltexte",sound:"Spiel-Sound",soundHint:"Musik und Effekte getrennt einstellen",musicVolumeLabel:"Musiklautstärke",musicVolumeHint:"Lautstärke der Hintergrundmusik",effectsVolumeLabel:"Effektlautstärke",effectsVolumeHint:"Sprünge, Sammelobjekte und Spielgeräusche",tiltSetting:"Neigungssteuerung",tiltSettingHint:"Bewegungssteuerung ein- oder ausschalten",tiltCalibrateLabel:"Neigung kalibrieren",tiltCalibrateHint:"Handy gerade halten und die Mitte neu setzen",tiltCalibrate:"MITTE SETZEN",tiltCalibrated:"Neigung neu zentriert",tiltCalibratePrompt:"Mitte wird gesetzt · Handy kurz ruhig halten",tiltCalibrateNeed:"Neigung erst aktivieren",
 tiltSensitivity:"Neigungs-Empfindlichkeit",tiltSensitivityHint:"Wie stark das Handy reagieren soll",tip:"Tipp: Links/Rechts funktioniert immer. Für die Neigung Handy gerade halten und bei Bedarf neu kalibrieren. Auf dem iPhone einmal Sensorfreigabe erlauben.",
 done:"FERTIG",helpKicker:"DAS KLEINE SPIEL-HANDBUCH",faqTitle:"FAQ & Spielregeln",
 faqQ1:"Wie spiele ich?",faqA1:"Auf Plattformen landen, automatisch hochhüpfen und nicht nach unten rausfallen. Das klingt leicht. Ist es nicht. 😏",
 faqQ2:"Wie steuere ich?",faqA2:"Die Pfeile unter dem Spielfeld gedrückt halten oder oben die Neigungsfunktion aktivieren. Am Rechner gehen ←, →, A und D.",
 faqQ3:"Was bringen die Sammelobjekte?",faqA3:"Je höher du kommst, desto mehr Höhenpunkte bekommst du. Jedes Sammelobjekt bringt zusätzlich exakt 50 Bonuspunkte und taucht nur gelegentlich auf.",
 faqQ4:"Warum ist das Spiel so geil?",faqA4:"Sechs Welten, Nyan Cats, Schokolade, Cocktails, Pierogi und ein Biber mit eigenem Staudamm. Was will man mehr?",
 faqQ5:"Wird mein Rekord gespeichert?",faqA5:"Ja, lokal in diesem Browser auf deinem Gerät. Beim Löschen der Website-Daten kann er verschwinden.",
 allClear:"ALLES KLAR!",left:"LINKS",right:"RECHTS",soundOn:"Ton an",soundOff:"Ton aus",soundOnAria:"Ton ausschalten",soundOffAria:"Ton einschalten",
 tiltEnable:"NEIGUNG AKTIVIEREN",tiltDisable:"NEIGUNG AUSSCHALTEN",tiltIdle:"Handy neigen oder Pfeile drücken",tiltActive:"Neigung aktiv · Gerät kippen",tiltDisabled:"Neigung aus · Pfeiltasten verwenden",
 tiltNoSensor:"Kein Sensor · Links/Rechts-Tasten verwenden",tiltDenied:"Sensorfreigabe abgelehnt · Tasten funktionieren weiterhin",tiltWaiting:"Warte auf Sensorsignal …",tiltNoSignal:"Kein Sensorsignal · Tasten funktionieren weiterhin",
 gentle:"Sanft",medium:"Mittel",direct:"Direkt",footerSlogan:"✦ Sechs Welten, null Langeweile",footerScore:"Highscore lokal",tiltPending:"SENSORFREIGABE …",tiltCancel:"ABBRECHEN"
},
en:{
 worlds:["Neon Night","Nyan Galaxy","Choco Jungle","Palm Beach","Pierogi Paradise","Bober-Land"],score:"Score",collections:"Collected",best:"Best",
 homeKicker:"ghuugxke night Arcade presents",homeSubtitle:"Six worlds. One mission. Make the most stylish crash possible.",menuSubtitle:"Six worlds. Where will your next jump take you?",mainStart:"START GAME",mainSettings:"SETTINGS",mainHelp:"HOW TO PLAY",mainMulti:"⚡ PLAY ONLINE WITH SOMEONE",multiKicker:"TWO CHARACTERS, ONE CHAOS",multiTitle:"Online Multiplayer",multiLead:"Create a room or join with a code.",multiNameLabel:"Your player name",multiAvatarLabel:"Your character (online only)",avatarHero:"Biggy",avatarGuest:"Sandy",multiWorldLabel:"Game world (host decides)",multiHost:"CREATE ROOM",multiJoin:"JOIN",multiCodePlaceholder:"JOIN CODE",multiCodeLabel:"YOUR JOIN CODE",multiCopy:"COPY",multiStart:"START GAME",multiLeave:"LEAVE ROOM",multiFineprint:"2 players · direct connection · no camera or microphone needed",multiStatusDefault:"An internet connection is required for online play.",multiLoading:"Connecting …",multiWaiting:"Room created. Waiting for your player …",multiConnected:"Player connected. Ready to start!",multiGuestWaiting:"Connected! Waiting for the host to start …",multiHostConnected:"Connected to the host.",multiCopied:"Code copied!",multiNoPeer:"Could not load online connection. Check your internet.",multiBadCode:"Please enter the complete join code.",multiPeerMissing:"Room not found or already closed.",multiPeerError:"Connection failed. Check your internet and the code.",multiOnlyTwo:"This room is already full.",multiLeft:"You left the room.",multiOpponent:"Opponent",multiHostOnly:"Only the host can start the game.",multiNetworkLost:"Connection to the other player was lost.",multiCodeCollision:"That code is already taken. Please create a new room.",multiHostHeading:"Create a room",multiHostHint:"You are the host. Share your code with the other player.",multiJoinHeading:"Join with a code",multiJoinHint:"Enter the code the host sent you.",multiGuestCaption:"CONNECTED TO HOST",multiGuestLeave:"LEAVE ROOM",multiRoomValid:"Your room is open for joining for 2 minutes.",multiRoomExpired:"The 2-minute window expired. Create a new room.",multiJoinExpired:"The join attempt timed out after 2 minutes. Check the code and try again.",multiWaitOther:"You are out. Wait for the other player to finish the round.",multiBothDone:"Both players are finished. The host can start a new round now.",multiOpponentFinished:"Your opponent is out. Finish your round and then you can play again.",multiGuestReady:"You are in the lobby. Wait for the host to start the next round.",multiStartNeedBoth:"A new round can start once both players have finished.",multiRoundFinished:"Your round is over. Final score: ",onlineFinishKicker:"ROUND FINISHED",onlineFinishTitle:"You are out!",onlineFinishHint:"Taking you back to your shared online lobby now.",onlineFinishScoreLabel:"Your score:",multiWaitOther:"You are out. Waiting for the other player …",homeTagline:"“Jumping is mandatory. Dignity is optional.”",worldBack:"BACK TO TITLE SCREEN",menuKicker:"PICK YOUR PLAYGROUND",start:"START WORLD",menuTip:"Left/right below · Tilt optional · Sound above ♪",tagline:"“Jumping is mandatory. Dignity is optional.”",
 pauseKicker:"QUICK BREATHER",paused:"Paused",resume:"KEEP BOUNCING",worldMenu:"BACK TO WORLDS",
 overKicker:"THAT LANDING WAS... UNPLANNED",gameOver:"Game Over",points:"Score",collected:"Collected",retry:"PLAY AGAIN",otherWorld:"CHOOSE ANOTHER WORLD",
 settingsKicker:"PRO-LEVEL TWEAKS",settings:"Settings",close:"Close",language:"Language",languageHint:"Menus and in-game text",sound:"Game sound",soundHint:"Adjust music and effects separately",musicVolumeLabel:"Music volume",musicVolumeHint:"Background music level",effectsVolumeLabel:"Effects volume",effectsVolumeHint:"Jumps, collectibles and game sounds",tiltSetting:"Tilt control",tiltSettingHint:"Turn motion steering on or off",tiltCalibrateLabel:"Recalibrate tilt",tiltCalibrateHint:"Hold your phone straight and set the center again",tiltCalibrate:"SET CENTER",tiltCalibrated:"Tilt re-centered",tiltCalibratePrompt:"Setting center · Hold your phone still briefly",tiltCalibrateNeed:"Enable tilt first",
 tiltSensitivity:"Tilt sensitivity",tiltSensitivityHint:"How strongly your phone reacts",tip:"Tip: Left/right always works. Hold your phone upright to recalibrate tilt when needed. On iPhone, allow motion access once.",
 done:"DONE",helpKicker:"THE TINY GAME MANUAL",faqTitle:"FAQ & Rules",
 faqQ1:"How do I play?",faqA1:"Land on platforms, bounce automatically and do not fall off the bottom. Sounds easy. It isn't. 😏",
 faqQ2:"How do I steer?",faqA2:"Hold the arrows below the game or enable tilt control. On a computer, use ←, →, A and D.",
 faqQ3:"What do collectibles do?",faqA3:"The higher you climb, the more altitude points you earn. Each collectible adds exactly 50 bonus points and appears only occasionally.",
 faqQ4:"Why is this game so awesome?",faqA4:"Six worlds, Nyan Cats, chocolate, cocktails, pierogi and a beaver with its own dam. What more do you need?",
 faqQ5:"Is my high score saved?",faqA5:"Yes, locally in this browser on your device. It may disappear if you clear website data.",
 allClear:"GOT IT!",left:"LEFT",right:"RIGHT",soundOn:"Sound on",soundOff:"Sound off",soundOnAria:"Turn sound off",soundOffAria:"Turn sound on",
 tiltEnable:"ENABLE TILT",tiltDisable:"TURN TILT OFF",tiltIdle:"Tilt your phone or use the arrows",tiltActive:"Tilt active · Move your phone",tiltDisabled:"Tilt off · Use the arrows",
 tiltNoSensor:"No motion sensor · Use the buttons",tiltDenied:"Motion permission denied · Buttons still work",tiltWaiting:"Waiting for sensor signal …",tiltNoSignal:"No sensor signal · Buttons still work",
 gentle:"Gentle",medium:"Medium",direct:"Direct",footerSlogan:"✦ Six worlds, zero boredom",footerScore:"Local high score",tiltPending:"REQUESTING SENSOR ACCESS …",tiltCancel:"CANCEL"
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
 ["homeKicker","homeSubtitle","menuSubtitle","mainStart","mainSettings","mainHelp","mainMulti","onlineFinishKicker","onlineFinishTitle","onlineFinishHint","onlineFinishScoreLabel","multiKicker","multiTitle","multiLead","multiNameLabel","multiAvatarLabel","avatarHero","avatarGuest","multiWorldLabel","multiHost","multiJoin","multiHostHeading","multiHostHint","multiJoinHeading","multiJoinHint","multiGuestCaption","multiGuestLeave","multiCodeLabel","multiCopy","multiStart","multiLeave","multiFineprint","homeTagline","worldBack","menuKicker","start","menuTip","tagline","pauseKicker","paused","resume","worldMenu","overKicker","gameOver","points","collected","retry","otherWorld","settingsKicker","settings","language","languageHint","sound","soundHint","musicVolumeLabel","musicVolumeHint","effectsVolumeLabel","effectsVolumeHint","tiltSetting","tiltSettingHint","tiltCalibrateLabel","tiltCalibrateHint","tiltSensitivity","tiltSensitivityHint","tip","done","helpKicker","faqTitle","faqQ1","faqA1","faqQ2","faqA2","faqQ3","faqA3","faqQ4","faqA4","faqQ5","faqA5","allClear","left","right","footerSlogan","footerScore"].forEach(key=>{
   const idMap={homeKicker:"homeKicker",homeSubtitle:"homeSubtitle",mainStart:"mainStartBtn",mainSettings:"homeSettingsBtn",mainHelp:"homeHelpBtn",mainMulti:"homeMultiBtn",menuSubtitle:"menuSubtitle",onlineFinishKicker:"onlineFinishKicker",onlineFinishTitle:"onlineFinishTitle",onlineFinishHint:"onlineFinishHint",onlineFinishScoreLabel:"onlineFinishScoreLine",multiKicker:"multiKicker",multiTitle:"multiTitle",multiLead:"multiLead",multiNameLabel:"multiNameLabel",multiAvatarLabel:"multiAvatarLabel",avatarHero:"avatarHeroLabel",avatarGuest:"avatarGuestLabel",multiWorldLabel:"multiWorldLabel",multiHost:"multiHostBtn",multiJoin:"multiJoinBtn",multiHostHeading:"multiHostHeading",multiHostHint:"multiHostHint",multiJoinHeading:"multiJoinHeading",multiJoinHint:"multiJoinHint",multiGuestCaption:"multiGuestCaption",multiGuestLeave:"multiGuestLeaveBtn",multiCodeLabel:"multiCodeLabel",multiCopy:"multiCopyBtn",multiStart:"multiStartBtn",multiLeave:"multiLeaveBtn",multiFineprint:"multiFineprint",homeTagline:"homeTagline",worldBack:"worldBackBtn",start:"startBtn",settings:"settingsTitle",done:"settingsDone",faqTitle:"helpTitle",allClear:"helpDone",worldMenu:"menuBtn",resume:"resumeBtn",retry:"againBtn",otherWorld:"overMenuBtn",paused:"pausedTitle",gameOver:"gameOverTitle",points:"finalPointsLabel",collected:"finalCollectedLabel",settingsKicker:"settingsKicker",helpKicker:"helpKicker",language:"languageLabel",languageHint:"languageHint",sound:"soundSettingLabel",soundHint:"soundSettingHint",musicVolumeLabel:"musicVolumeLabel",musicVolumeHint:"musicVolumeHint",effectsVolumeLabel:"effectsVolumeLabel",effectsVolumeHint:"effectsVolumeHint",tiltSetting:"tiltSettingLabel",tiltSettingHint:"tiltSettingHint",tiltCalibrateLabel:"tiltCalibrateLabel",tiltCalibrateHint:"tiltCalibrateHint",tiltSensitivity:"tiltSensitivityLabel",tiltSensitivityHint:"tiltSensitivityHint",tip:"settingsTip",left:"leftLabel",right:"rightLabel"};
   set(idMap[key]||key,key);
 });
 $("settingsClose").setAttribute("aria-label",tr("close"));
 $("helpClose").setAttribute("aria-label",tr("close"));
 const footerTech=$("footerTech");if(footerTech)footerTech.textContent="HTML5 · Canvas";
 const hud=document.querySelectorAll(".hud small");
 if(hud[0])hud[0].textContent=tr("score");if(hud[1])hud[1].textContent=tr("collections");if(hud[2])hud[2].textContent=tr("best");
 document.querySelectorAll(".world-card").forEach((card,i)=>{
   const strong=card.querySelector("[data-world-title]"),small=card.querySelector("[data-world-name]");
   if(strong)strong.textContent=`${language==="de"?"Welt":"World"} ${i+1}`;
   if(small)small.textContent=tr("worlds")[i];
 });
 updateWorldBestCards();
 $("languageSelect").value=language;
 $("multiCodeInput").placeholder=tr("multiCodePlaceholder");
 if(!$("multiName").dataset.userEdited)$("multiName").value=language==="de"?"Spieler 1":"Player 1";
 const worldNames=language==="de"?["Welt 1 · Neon-Nacht","Welt 2 · Nyan-Galaxie","Welt 3 · Schoko-Dschungel","Welt 4 · Palmenstrand","Welt 5 · Pierogi-Paradies","Welt 6 · Bober-Land"]:["World 1 · Neon Night","World 2 · Nyan Galaxy","World 3 · Choco Jungle","World 4 · Palm Beach","World 5 · Pierogi Paradise","World 6 · Bober-Land"];
 [...$("multiWorldSelect").options].forEach((option,i)=>option.textContent=worldNames[i]);
 updateWorldLabel();updateSoundButton();updateTiltButton();syncSettings();
 window.dispatchEvent(new Event("biggy-language-change"));
}

const ui={
 score:$("score"),tokens:$("tokens"),best:$("best"),home:$("homeLayer"),start:$("startLayer"),pause:$("pauseLayer"),over:$("overLayer"),onlineFinish:$("onlineFinishLayer"),multi:$("multiLayer"),
 pauseBtn:$("pauseBtn"),soundBtn:$("soundBtn"),tiltBtn:$("tiltBtn"),tiltStatus:$("tiltStatus"),
 worldLabel:$("worldLabel"),settings:$("settingsLayer"),help:$("helpLayer")
};
const BEST_KEY="pimmldiggCatcherBestV2",WORLD_BEST_KEY="biggyDiggyWorldBestsV1",SOUND_KEY="pimmldiggCatcherSound",MUSIC_VOL_KEY="pimmldiggMusicVolume",EFFECTS_VOL_KEY="pimmldiggEffectsVolume";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rand=(a,b)=>a+Math.random()*(b-a);
function mapRandom(){
 if(!mapRng)return Math.random();
 let x=mapRng>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;mapRng=x>>>0;
 return mapRng/4294967296;
}
const mapRand=(a,b)=>a+mapRandom()*(b-a);
let state="title",worldIndex=0,raf=0,last=0,elapsed=0,score=0,heightScore=0,peakAltitude=0,tokens=0,travel=0,lastPickupY=NaN,best=readBest(),worldBests=readWorldBests();
let player,platforms=[],pickups=[],particles=[],stars=[];
let left=false,right=false,keyboardLeft=false,keyboardRight=false,tiltEnabled=false,tiltPending=false,tiltX=0,neutralGamma=null,lastSensor=0,tiltRequestToken=0,centerSince=0,lastCenterSync=0,calibrationRequested=false;
let soundOn=readSound(),audio=null,musicVolume=readVolume(MUSIC_VOL_KEY,20),effectsVolume=readVolume(EFFECTS_VOL_KEY,45);
let tiltSensitivity=readSensitivity(),overlayReturnState="title";
const multiplayer={peer:null,conn:null,role:null,code:"",connected:false,inRoom:false,avatar:"hero",name:"",remote:null,remoteSnapshots:[],lastSend:0,sequence:0,lastRemoteSequence:-1,roundSeed:0,roundId:0,roundStarted:false,roundOverLocal:false,roundOverRemote:false,roomExpiryTimer:null,joinExpiryTimer:null,roomCreatedAt:0,finishTransitionTimer:null};
let mapRng=0;
ui.best.textContent=best;
function readBest(){try{return +(localStorage.getItem(BEST_KEY)||0)}catch(_){return 0}}
function saveBest(){try{localStorage.setItem(BEST_KEY,String(best))}catch(_){}}
function readWorldBests(){
 try{const data=JSON.parse(localStorage.getItem(WORLD_BEST_KEY)||"{}");return data&&typeof data==="object"&&!Array.isArray(data)?data:{}}
 catch(_){return {}}
}
function saveWorldBest(index,value){
 const previous=Number(worldBests[index])||0;
 if(value<=previous)return;
 worldBests[index]=Math.max(0,Math.floor(value));
 try{localStorage.setItem(WORLD_BEST_KEY,JSON.stringify(worldBests))}catch(_){}
 updateWorldBestCards();
}
function updateWorldBestCards(){
 document.querySelectorAll(".world-card").forEach(card=>{
   const index=Number(card.dataset.world),value=Number(worldBests[index])||0;
   const bestLabel=card.querySelector("[data-best-label]");
   const bestValue=card.querySelector("[data-best-value]");
   if(bestLabel)bestLabel.textContent=language==="de"?"BESTWERT":"BEST";
   if(bestValue)bestValue.textContent=value>0?value.toLocaleString(language==="de"?"de-DE":"en-US"):"–";
 });
}
function readSound(){try{return localStorage.getItem(SOUND_KEY)!=="off"}catch(_){return true}}
function readSensitivity(){try{return clamp(+(localStorage.getItem("pimmldiggTiltSensitivity")||24),12,42)}catch(_){return 24}}
function readVolume(key,fallback){try{const stored=localStorage.getItem(key);return stored===null?fallback:clamp(+stored,0,100)}catch(_){return fallback}}
function saveVolume(key,value){try{localStorage.setItem(key,String(value))}catch(_){}}
function round(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function screen(which){
 ui.home.classList.toggle("hidden",which!=="title");
 ui.start.classList.toggle("hidden",which!=="ready");
 ui.pause.classList.toggle("hidden",which!=="paused");
 ui.over.classList.toggle("hidden",which!=="over");
 ui.onlineFinish.classList.toggle("hidden",which!=="onlineFinish");
 ui.settings.classList.toggle("hidden",which!=="settings");
 ui.help.classList.toggle("hidden",which!=="help");
 ui.multi.classList.toggle("hidden",which!=="multi");
 const utilityFromMenu=(which==="settings"||which==="help"||which==="multi")&&(overlayReturnState==="title"||overlayReturnState==="ready");
 document.querySelector(".app").classList.toggle("is-menu",which==="title"||which==="ready"||utilityFromMenu);
 document.querySelector(".app").classList.toggle("is-title",which==="title");
}
function updateHud(){ui.score.textContent=score;ui.tokens.textContent=tokens;ui.best.textContent=best}
function updateWorldLabel(){ui.worldLabel.textContent=`${language==="de"?"Welt":"World"} ${worldIndex+1} · ${tr("worlds")[worldIndex]}` }
function selectWorld(index){worldIndex=clamp(index,0,worlds.length-1);document.querySelectorAll(".world-card").forEach(card=>{let chosen=+card.dataset.world===worldIndex;card.classList.toggle("selected",chosen);card.setAttribute("aria-pressed",String(chosen))});updateWorldLabel();updateWorldBestCards();render(0)}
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
let musicBuffer=null,musicBufferPromise=null,musicSource=null,musicGain=null,musicOffset=0,musicStartedAt=0,musicRequest=0;
function createAudio(){
 prepareAudioSession();
 if(!audio){
   const AudioCtx=window.AudioContext||window.webkitAudioContext;
   if(!AudioCtx)return null;
   audio=new AudioCtx();
 }
 if(audio.state==="suspended")audio.resume().catch(()=>{});
 if(!musicGain){musicGain=audio.createGain();musicGain.gain.value=musicVolume/100;musicGain.connect(audio.destination)}
 return audio;
}
function loadMusicBuffer(){
 if(musicBuffer)return Promise.resolve(musicBuffer);
 if(!musicBufferPromise){
   musicBufferPromise=fetch("game-music.mp3",{cache:"force-cache"})
    .then(response=>{if(!response.ok)throw new Error("Music file unavailable");return response.arrayBuffer()})
    .then(bytes=>audio.decodeAudioData(bytes))
    .then(buffer=>(musicBuffer=buffer))
    .catch(error=>{musicBufferPromise=null;throw error});
 }
 return musicBufferPromise;
}
function sfxTone(freq,delay=0,duration=.17,volume=.018,wave="triangle",endFreq=null){
 if(!soundOn||effectsVolume<=0)return;
 const ac=createAudio();if(!ac)return;
 const when=ac.currentTime+delay;
 const osc=ac.createOscillator(),filter=ac.createBiquadFilter(),gain=ac.createGain();
 osc.type=wave;osc.frequency.setValueAtTime(Math.max(1,freq),when);
 if(endFreq)osc.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),when+duration*.88);
 filter.type="lowpass";filter.frequency.setValueAtTime(wave==="triangle"?2300:3300,when);filter.Q.value=.25;
 gain.gain.setValueAtTime(.0001,when);
 gain.gain.linearRampToValueAtTime(volume*(effectsVolume/45),when+.012);
 gain.gain.exponentialRampToValueAtTime(.0001,when+duration);
 osc.connect(filter);filter.connect(gain);gain.connect(ac.destination);
 osc.start(when);osc.stop(when+duration+.025);
}
function musicElement(){return $("backgroundMusic")}
function stopMusic(preserve=true){
 musicRequest++;
 if(musicSource){
   if(preserve&&musicBuffer&&audio)musicOffset=(musicOffset+(audio.currentTime-musicStartedAt))%musicBuffer.duration;
   try{musicSource.stop()}catch(_){}
   try{musicSource.disconnect()}catch(_){}
   musicSource=null;
 }
 const track=musicElement();
 if(track&&!track.paused){if(preserve&&Number.isFinite(track.currentTime))musicOffset=track.currentTime;track.pause()}
}
async function playMusic(restart=false){
 if(!soundOn||musicVolume<=0)return;
 if(musicSource&&!restart){if(musicGain&&audio)musicGain.gain.setTargetAtTime(musicVolume/100,audio.currentTime,.04);return}
 if(restart){stopMusic(false);musicOffset=0}
 const request=++musicRequest;
 const ac=createAudio();if(!ac)return;
 if(musicGain)musicGain.gain.setTargetAtTime(musicVolume/100,ac.currentTime,.05);
 try{
   const buffer=await loadMusicBuffer();
   if(request!==musicRequest||!soundOn||musicVolume<=0)return;
   const source=ac.createBufferSource();source.buffer=buffer;source.loop=true;source.loopStart=0;source.loopEnd=buffer.duration;source.connect(musicGain);
   musicOffset=((musicOffset%buffer.duration)+buffer.duration)%buffer.duration;
   musicStartedAt=ac.currentTime;musicSource=source;
   source.start(0,musicOffset);
 }catch(_){
   // Fallback for browsers that cannot decode Web Audio: the MP3 still loops as media.
   if(request!==musicRequest||!soundOn)return;
   const track=musicElement();if(!track)return;
   track.volume=musicVolume/100;
   try{track.currentTime=musicOffset}catch(_){}
   const promise=track.play();if(promise?.catch)promise.catch(()=>{});
 }
}
function pauseMusic(){stopMusic(true)}
function soundEffect(kind){
 if(!soundOn||effectsVolume<=0)return;
 // Short effects sit underneath the music and never dominate the mix.
 if(kind==="jump"){
   sfxTone(235,0,.11,.013,"triangle",365);
   sfxTone(490,.025,.085,.0045,"sine",610);
 }
 if(kind==="spring"){
   sfxTone(155,0,.23,.018,"triangle",340);
   sfxTone(490,.08,.17,.007,"sine",660);
   sfxTone(790,.16,.12,.0035,"sine");
 }
 if(kind==="collect"){
   // Warm two-note wooden chime, with a tiny upward sparkle rather than a piercing beep.
   sfxTone(523.25,0,.15,.010,"triangle",587.33);
   sfxTone(659.25,.075,.20,.009,"sine",783.99);
   sfxTone(783.99,.15,.16,.0035,"sine");
 }
 if(kind==="start"){
   [392,493.88,587.33].forEach((f,i)=>sfxTone(f,i*.085,.16,.008,"triangle"));
 }
 if(kind==="over"||kind==="crash"){
   // Cartoony falling whistle followed by a soft, rounded thump.
   sfxTone(510,0,.34,.020,"triangle",125);
   sfxTone(168,.24,.34,.026,"sine",62);
   sfxTone(92,.34,.15,.010,"triangle",58);
 }
 if(kind==="ui"){
   sfxTone(540,0,.07,.0055,"sine",690);
 }
}
function updateSoundButton(){ui.soundBtn.classList.toggle("sound-on",soundOn);ui.soundBtn.classList.toggle("sound-off",!soundOn);ui.soundBtn.innerHTML=soundOn?`♪ <span>${tr("soundOn")}</span>`:`♪ <span>${tr("soundOff")}</span>`;ui.soundBtn.setAttribute("aria-label",soundOn?tr("soundOnAria"):tr("soundOffAria"))}
function toggleSound(){soundOn=!soundOn;try{localStorage.setItem(SOUND_KEY,soundOn?"on":"off")}catch(_){}updateSoundButton();syncSettings();if(soundOn){createAudio();if(state==="playing")playMusic(false)}else pauseMusic()}
function makePlatform(y,first=false){let w=first?116:mapRand(76,105),p={x:first?(W-w)/2:mapRand(10,W-w-10),y,w,h:13,type:first?"normal":(mapRandom()<.13?"spring":mapRandom()<.15?"moving":"normal"),phase:mapRand(0,6.28),baseX:0,range:mapRand(22,48)};p.baseX=p.x;return p}
function pickup(p){return{x:p.x+p.w/2,y:p.y-mapRand(42,59),phase:mapRand(0,6.28),alive:true}}
function addPickupSometimes(platform){
 const candidateY=platform.y-50;
 // Keep collectibles at least ~260 px apart vertically, even after one is collected.
 if(mapRandom()<.34&&(!Number.isFinite(lastPickupY)||Math.abs(candidateY-lastPickupY)>260)){
   pickups.push(pickup(platform));lastPickupY=candidateY;
 }
}
function reset(){
 score=heightScore=peakAltitude=tokens=travel=elapsed=0;lastPickupY=NaN;
 player={x:W/2,y:584,vx:0,vy:-10.9,w:62,h:90};
 platforms=[makePlatform(655,true)];pickups=[];particles=[];
 let y=565;
 for(let i=0;i<9;i++){let p=makePlatform(y);platforms.push(p);addPickupSometimes(p);y-=mapRand(83,104)}
 updateHud();
}
function start(seed=null){cancelAnimationFrame(raf);mapRng=Number.isFinite(seed)?((seed>>>0)||1):0;multiplayer.remoteSnapshots=[];multiplayer.sequence=0;multiplayer.lastRemoteSequence=-1;if(multiplayer.remote)multiplayer.remote.finished=false;reset();multiplayer.inRoom=!!(multiplayer.connected&&multiplayer.conn?.open);state="playing";screen("playing");ui.pauseBtn.disabled=false;ui.pauseBtn.textContent="Ⅱ";last=0;createAudio();playMusic(true);soundEffect("start");raf=requestAnimationFrame(loop)}
function pause(){if(state!=="playing")return;state="paused";cancelAnimationFrame(raf);pauseMusic();releaseAllDirectionPointers();screen("paused");ui.pauseBtn.textContent="▶";ui.pauseBtn.setAttribute("aria-label",language==="de"?"Spiel fortsetzen":"Resume game")}
function resume(){if(state!=="paused")return;state="playing";screen("playing");ui.pauseBtn.textContent="Ⅱ";ui.pauseBtn.setAttribute("aria-label",language==="de"?"Spiel pausieren":"Pause game");last=0;playMusic(false);raf=requestAnimationFrame(loop)}
function openMenu(){
 cancelAnimationFrame(raf);pauseMusic();releaseAllDirectionPointers();
 // Leaving a live online round through the pause menu counts as finishing that round,
 // but it must never destroy the shared room or send the player to solo selection.
 if(multiplayer.inRoom&&multiplayer.connected&&multiplayer.conn?.open&&!multiplayer.roundOverLocal){
   multiplayer.roundOverLocal=true;
   multiplayer.inRoom=false;
   sendMultiControl({type:"finish",score,roundId:multiplayer.roundId});
 }
 if(multiplayer.peer&&multiplayer.connected&&multiplayer.conn?.open){
   multiplayer.inRoom=false;state="multi";ui.pauseBtn.disabled=true;
   updateMultiPanel();screen("multi");render(0);
   multiStatus(multiplayer.roundOverLocal&&multiplayer.roundOverRemote?tr("multiBothDone"):tr("multiWaitOther"));
   return;
 }
 if(multiplayer.peer&&!multiplayer.connected)leaveMulti(false);
 state="ready";ui.pauseBtn.disabled=true;screen("ready");render(0);
}
function finish(){
 if(state!=="playing")return;
 const onlineRound=multiplayer.inRoom&&multiplayer.connected&&multiplayer.conn?.open;
 if(onlineRound){
   multiplayer.roundOverLocal=true;
   multiplayer.inRoom=false;
   multiplayer.remoteSnapshots=[];
   sendMultiControl({type:"finish",score,roundId:multiplayer.roundId});
 }
 cancelAnimationFrame(raf);pauseMusic();releaseAllDirectionPointers();
 best=Math.max(best,score);saveBest();saveWorldBest(worldIndex,score);updateHud();
 $("finalScore").textContent=score;$("finalTokens").textContent=tokens;
 ui.pauseBtn.disabled=true;soundEffect("crash");
 if(onlineRound){
   state="onlineFinish";
   $("onlineFinishScore").textContent=score;
   screen("onlineFinish");
   // Give the player a clear, readable game-over moment before returning to the same room.
   if(multiplayer.finishTransitionTimer)clearTimeout(multiplayer.finishTransitionTimer);
   multiplayer.finishTransitionTimer=setTimeout(()=>{
     multiplayer.finishTransitionTimer=null;
     if(state!=="onlineFinish")return;
     state="multi";
     updateMultiPanel();
     screen("multi");
     multiStatus(multiplayer.roundOverRemote?tr("multiBothDone"):tr("multiWaitOther"));
     render(0);
   },2600);
 }else{
   state="over";
   screen("over");
 }
}
function spawn(){let min=Math.min(...platforms.map(p=>p.y));while(min>-105){min-=mapRand(84,106);let p=makePlatform(min);platforms.push(p);addPickupSometimes(p)}}
function burst(x,y){for(let i=0;i<18;i++){let a=rand(0,6.28),s=rand(1,4.2);particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(22,37),max:37,size:rand(1.7,3.8)})}}
function update(dt){
 elapsed+=dt;let input=(right?1:0)-(left?1:0);if(!input&&tiltEnabled)input=tiltX;
 player.vx=clamp((player.vx+input*.72*dt)*Math.pow(.885,dt),-7.3,7.3);player.x+=player.vx*dt;
 if(player.x<-player.w/2)player.x=W+player.w/2;if(player.x>W+player.w/2)player.x=-player.w/2;
 let oldBottom=player.y+player.h/2;player.vy+=.36*dt;player.y+=player.vy*dt;
 for(let p of platforms)if(p.type==="moving")p.x=clamp(p.baseX+Math.sin(elapsed*.0016+p.phase)*p.range,3,W-p.w-3);
 if(player.vy>0){for(let p of platforms){let overlap=player.x+player.w*.28>p.x&&player.x-player.w*.28<p.x+p.w,cross=oldBottom<=p.y+3&&player.y+player.h/2>=p.y;if(overlap&&cross){player.y=p.y-player.h/2;player.vy=p.type==="spring"?-15.1:-11.1;soundEffect(p.type==="spring"?"spring":"jump");break}}}
 if(player.y<H*.43&&player.vy<0){let shift=H*.43-player.y;player.y+=shift;platforms.forEach(p=>p.y+=shift);pickups.forEach(c=>c.y+=shift);particles.forEach(q=>q.y+=shift);travel+=shift;if(Number.isFinite(lastPickupY))lastPickupY+=shift}
 // Score is based on the highest altitude reached, not on collectibles.
 const altitude=Math.max(0,584-player.y+travel);
 peakAltitude=Math.max(peakAltitude,altitude);
 heightScore=Math.floor(peakAltitude/4);
 score=heightScore+tokens*50;
 for(let c of pickups){if(!c.alive)continue;let dx=c.x-player.x,dy=c.y-player.y;if(dx*dx+dy*dy<39*39){c.alive=false;tokens++;score=heightScore+tokens*50;burst(c.x,c.y);soundEffect("collect")}}
 for(let q of particles){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.065*dt;q.life-=dt}
 platforms=platforms.filter(p=>p.y<H+45);pickups=pickups.filter(c=>c.alive&&c.y<H+35);particles=particles.filter(q=>q.life>0);spawn();updateHud();
 if(player.y-player.h/2>H+80)finish();
}
function drawChocolateJungleFX(t){
 for(let i=0;i<18;i++){
   const x=88+(i*47)%245,y=500+((i*73+t*.026)%430);
   ctx.globalAlpha=.22+.4*Math.sin(t*.002+i);
   ctx.fillStyle=i%2?"#ffd58c":"#9dffd1";ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=9;
   ctx.beginPath();ctx.arc(x,y,1.8+(i%3)*.6,0,6.28);ctx.fill();
 }
 ctx.globalAlpha=1;ctx.shadowBlur=0;
}
function drawBeachFX(t){
 for(let row=0;row<8;row++){
   const y=610+row*48;
   ctx.strokeStyle=row%2?"rgba(199,255,247,.22)":"rgba(255,235,195,.24)";
   ctx.lineWidth=row%3===0?2.3:1.2;ctx.beginPath();
   for(let x=0;x<=W;x+=12){
     const yy=y+Math.sin(x*.025+t*.0015+row)*4+Math.sin(x*.06-t*.001)*2;
     if(x===0)ctx.moveTo(x,yy);else ctx.lineTo(x,yy);
   }
   ctx.stroke();
 }
}
function drawPolandFX(t){
 for(let i=0;i<18;i++){
   const x=(i*67+16)%W,y=520+(i*43)%200;
   ctx.globalAlpha=.18+.25*Math.sin(t*.002+i);
   ctx.fillStyle="#fff0b3";ctx.shadowColor="#ffc96b";ctx.shadowBlur=10;
   ctx.beginPath();ctx.arc(x,y,1.5+(i%2),0,6.28);ctx.fill();
 }
 ctx.globalAlpha=1;ctx.shadowBlur=0;
}
function drawBoberFX(t){
 for(let i=0;i<12;i++){
   const y=690+i*28,x=155+((i*37+t*.025)%125);
   ctx.strokeStyle="rgba(225,255,246,.35)";ctx.lineWidth=1.6;
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+10,y-2+Math.sin(t*.002+i)*2,x+27,y);ctx.stroke();
 }
 for(let i=0;i<10;i++){
   const x=180+(i*21)%70,y=530+((t*.075+i*22)%150);
   ctx.globalAlpha=.35+.35*Math.sin(t*.004+i);
   ctx.fillStyle="#e8fff5";ctx.beginPath();ctx.ellipse(x,y,3.8,2,0,0,6.28);ctx.fill();
 }
 ctx.globalAlpha=1;
}
function drawSky(t){
 const image=worldBackdrops[worldIndex];
 if(image&&image.complete&&image.naturalWidth){ctx.drawImage(image,0,0,W,H)}
 else{
   const theme=worlds[worldIndex],g=ctx.createLinearGradient(0,0,0,H);
   g.addColorStop(0,theme.bg[0]);g.addColorStop(.52,theme.bg[1]);g.addColorStop(1,theme.bg[2]);
   ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 }
 ctx.fillStyle="rgba(8,7,24,.10)";ctx.fillRect(0,0,W,H);
 if(worldIndex===0)drawNightSky(t);
 if(worldIndex===1)drawGalaxySky(t);
 if(worldIndex===2)drawChocolateJungleFX(t);
 if(worldIndex===3)drawBeachFX(t);
 if(worldIndex===4)drawPolandFX(t);
 if(worldIndex===5)drawBoberFX(t);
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
function drawPolandSky(t){
 // A lively Polish old-town square at late golden hour, with warm facades and a broad cobbled plaza.
 const haze=ctx.createLinearGradient(0,0,0,H);haze.addColorStop(0,"rgba(255,215,173,.14)");haze.addColorStop(.52,"rgba(255,166,135,.06)");haze.addColorStop(1,"rgba(255,192,128,.08)");ctx.fillStyle=haze;ctx.fillRect(0,0,W,H);
 const sun=ctx.createRadialGradient(330,155,4,330,155,76);sun.addColorStop(0,"#fff1b4");sun.addColorStop(.35,"#ffc16e");sun.addColorStop(1,"rgba(255,146,91,0)");ctx.fillStyle=sun;ctx.beginPath();ctx.arc(330,155,76,0,6.28);ctx.fill();
 for(let layer=0;layer<2;layer++){
   const base=layer?484:440;
   for(let i=0;i<9;i++){
     const x=i*54-13+(layer?18:0),w=48+(i%3)*5,h=120+((i*37+layer*21)%92);
     const y=base-h;const colors=layer?["#7a4c67","#a75d64","#ad6c66","#83516d"]:["#8e5666","#bd776a","#d18a70","#9f6072"];
     ctx.fillStyle=colors[(i+layer)%colors.length];ctx.fillRect(x,y,w,h);
     // Gabled roofs and dormers.
     ctx.fillStyle=layer?"#51344e":"#694056";ctx.beginPath();ctx.moveTo(x-5,y+5);ctx.lineTo(x+w/2,y-19-(i%2)*8);ctx.lineTo(x+w+5,y+5);ctx.closePath();ctx.fill();
     ctx.fillStyle="#ffd69a";for(let wy=y+22;wy<base-12;wy+=26){ctx.fillRect(x+9,wy,7,11);ctx.fillRect(x+w-16,wy,7,11)}
     ctx.fillStyle="rgba(255,231,173,.75)";ctx.fillRect(x+3,y+8,w-6,3);
   }
 }
 // Distinctive but generic Polish old-town spires, no specific city landmark.
 ctx.fillStyle="#5c3c59";ctx.beginPath();ctx.moveTo(187,378);ctx.lineTo(198,246);ctx.lineTo(210,378);ctx.closePath();ctx.fill();ctx.fillRect(192,370,13,91);
 ctx.fillStyle="#e4a77d";ctx.fillRect(193,316,10,26);ctx.fillStyle="#ffe7a7";ctx.fillRect(196,324,4,9);
 ctx.fillStyle="#45314d";ctx.beginPath();ctx.moveTo(56,386);ctx.lineTo(67,284);ctx.lineTo(78,386);ctx.closePath();ctx.fill();
 // Hanging Polish bunting across the square.
 ctx.strokeStyle="rgba(80,45,56,.6)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,292);ctx.quadraticCurveTo(180,330,420,277);ctx.stroke();
 for(let i=0;i<9;i++){
   const x=i*52+5,y=298+Math.sin(i*.65)*11;
   ctx.fillStyle=i%2?"#fff4e8":"#e83d58";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+19,y+3);ctx.lineTo(x+9,y+19);ctx.closePath();ctx.fill();
 }
 // Warm street lamps.
 for(const x of [31,390]){ctx.strokeStyle="#493148";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,510);ctx.lineTo(x,355);ctx.stroke();ctx.fillStyle="#ffe6a0";ctx.shadowColor="#ffc36b";ctx.shadowBlur=15;ctx.beginPath();ctx.arc(x,350,7,0,6.28);ctx.fill();ctx.shadowBlur=0;}
 // Sunset glints on the cobbled square.
 ctx.fillStyle="rgba(255,207,146,.22)";ctx.fillRect(0,520,W,220);
 for(let i=0;i<20;i++){const x=(i*67+11)%W,y=535+(i*31%180);ctx.strokeStyle="rgba(255,228,184,.22)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+18,y+2);ctx.stroke()}

 // Broad cobbled square with perspective seams and little café awnings.
 const plaza=ctx.createLinearGradient(0,540,0,740);
 plaza.addColorStop(0,"#bd806f");plaza.addColorStop(.48,"#8e5c70");plaza.addColorStop(1,"#523a60");
 ctx.fillStyle=plaza;ctx.beginPath();ctx.moveTo(0,555);ctx.lineTo(420,555);ctx.lineTo(420,740);ctx.lineTo(0,740);ctx.closePath();ctx.fill();
 ctx.strokeStyle="rgba(255,222,193,.22)";ctx.lineWidth=1;
 for(let i=0;i<8;i++){const y=566+i*24;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(420,y);ctx.stroke()}
 for(let i=0;i<11;i++){const x=i*45+((i%2)*10);ctx.beginPath();ctx.moveTo(x,556);ctx.lineTo(210+(x-210)*1.8,740);ctx.stroke()}
 for(const x of [93,325]){
   ctx.fillStyle="#fff0d4";ctx.fillRect(x-24,510,48,8);
   ctx.fillStyle=x<200?"#e64e5f":"#f2bc67";
   ctx.beginPath();ctx.moveTo(x-27,510);ctx.lineTo(x-20,489);ctx.lineTo(x+20,489);ctx.lineTo(x+27,510);ctx.closePath();ctx.fill();
   for(let k=0;k<4;k++){ctx.fillStyle="rgba(255,250,229,.5)";ctx.fillRect(x-17+k*11,493,4,14)}
 }
}
function drawBoberSky(t){
 // Bober-Land: a narrow forest stream, a naturally woven beaver dam and a single main spillway.
 const sky=ctx.createLinearGradient(0,0,0,H);
 sky.addColorStop(0,"#102d40");sky.addColorStop(.28,"#315f60");sky.addColorStop(.56,"#8cb18b");sky.addColorStop(.78,"#d4b77e");sky.addColorStop(1,"#e3c18c");
 ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);

 // Sunrise peeking through the canopy.
 const sun=ctx.createRadialGradient(303,148,5,303,148,132);
 sun.addColorStop(0,"rgba(255,244,190,.96)");sun.addColorStop(.22,"rgba(255,221,157,.34)");sun.addColorStop(1,"rgba(255,215,145,0)");
 ctx.fillStyle=sun;ctx.beginPath();ctx.arc(303,148,132,0,6.283);ctx.fill();

 // Distant forest ridges and mist.
 for(let layer=0;layer<3;layer++){
   const y=330+layer*31;
   ctx.fillStyle=["#234f4d","#1e4944","#173e3e"][layer];
   ctx.beginPath();ctx.moveTo(0,y);
   for(let x=0;x<=W;x+=35){
     const peak=y-42-((x*7+layer*31)%82);
     ctx.lineTo(x,peak);ctx.lineTo(x+17,y+((x+layer*18)%20));
   }
   ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
 }
 // Back trees, varied heights and soft layered canopies.
 for(let i=0;i<18;i++){
   const x=i*27-18,base=370+(i%3)*16,h=130+((i*37)%95);
   ctx.fillStyle=i%2?"#173f3d":"#205348";
   ctx.fillRect(x-5,base-h*.35,10,h*.35);
   ctx.beginPath();ctx.moveTo(x,base-h);ctx.lineTo(x-32,base-h*.37);ctx.lineTo(x-13,base-h*.39);
   ctx.lineTo(x-37,base-h*.14);ctx.lineTo(x-14,base-h*.18);
   ctx.lineTo(x,base);ctx.lineTo(x+15,base-h*.18);ctx.lineTo(x+38,base-h*.14);
   ctx.lineTo(x+15,base-h*.39);ctx.lineTo(x+32,base-h*.37);ctx.closePath();ctx.fill();
 }
 // Light shafts and soft drifting pollen.
 ctx.save();ctx.globalAlpha=.12;
 for(let i=0;i<5;i++){
   const x=45+i*82;
   const beam=ctx.createLinearGradient(x,105,x+65,405);
   beam.addColorStop(0,"rgba(255,244,185,.0)");beam.addColorStop(.5,"rgba(255,244,185,.5)");beam.addColorStop(1,"rgba(255,244,185,0)");
   ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(x,105);ctx.lineTo(x+21,105);ctx.lineTo(x+90,410);ctx.lineTo(x+45,410);ctx.closePath();ctx.fill();
 }
 ctx.restore();

 // Forest banks: the river stays relatively narrow, winding from the distance toward the player.
 const leftBank=ctx.createLinearGradient(0,320,0,H);
 leftBank.addColorStop(0,"#477d55");leftBank.addColorStop(.5,"#315f45");leftBank.addColorStop(1,"#1d493d");
 const rightBank=ctx.createLinearGradient(0,320,0,H);
 rightBank.addColorStop(0,"#558657");rightBank.addColorStop(.55,"#315d43");rightBank.addColorStop(1,"#1b453b");
 ctx.fillStyle=leftBank;ctx.beginPath();ctx.moveTo(0,300);ctx.lineTo(160,300);
 ctx.bezierCurveTo(151,385,132,465,99,550);ctx.bezierCurveTo(67,630,35,690,0,740);ctx.closePath();ctx.fill();
 ctx.fillStyle=rightBank;ctx.beginPath();ctx.moveTo(260,300);ctx.lineTo(W,300);ctx.lineTo(W,740);
 ctx.bezierCurveTo(374,681,348,611,318,548);ctx.bezierCurveTo(288,475,270,391,260,300);ctx.closePath();ctx.fill();

 // River channel: narrow in the distance, broad toward the foreground, with curved banks.
 const river=ctx.createLinearGradient(160,315,245,740);
 river.addColorStop(0,"#86c6b0");river.addColorStop(.22,"#3eaaa2");river.addColorStop(.58,"#1e8293");river.addColorStop(1,"#145b76");
 ctx.fillStyle=river;ctx.beginPath();ctx.moveTo(160,300);
 ctx.bezierCurveTo(180,356,135,407,144,465);
 ctx.bezierCurveTo(153,533,78,638,43,740);
 ctx.lineTo(377,740);
 ctx.bezierCurveTo(342,635,267,535,276,465);
 ctx.bezierCurveTo(285,406,240,356,260,300);
 ctx.closePath();ctx.fill();
 // Bank edges, pebbles, moss and ferns.
 ctx.strokeStyle="rgba(224,232,174,.55)";ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(160,303);ctx.bezierCurveTo(180,360,135,408,144,465);ctx.bezierCurveTo(153,533,78,638,43,740);ctx.stroke();
 ctx.beginPath();ctx.moveTo(260,303);ctx.bezierCurveTo(240,360,285,408,276,465);ctx.bezierCurveTo(267,533,342,638,377,740);ctx.stroke();

 // A cosy timber cabin sits back on the right bank.
 ctx.save();ctx.shadowColor="rgba(255,190,103,.35)";ctx.shadowBlur=18;
 ctx.fillStyle="#60452e";ctx.beginPath();ctx.moveTo(304,361);ctx.lineTo(345,304);ctx.lineTo(389,361);ctx.closePath();ctx.fill();
 ctx.fillStyle="#936644";round(315,352,69,68,5);ctx.fill();
 ctx.strokeStyle="#c3945b";ctx.lineWidth=4;
 for(let y=362;y<415;y+=13){ctx.beginPath();ctx.moveTo(319,y);ctx.lineTo(380,y);ctx.stroke()}
 ctx.fillStyle="#ffe19a";ctx.shadowColor="#ffd16d";ctx.shadowBlur=15;round(327,371,15,20,3);ctx.fill();
 ctx.fillStyle="#33231e";round(354,382,17,38,7);ctx.fill();
 ctx.restore();ctx.shadowBlur=0;

 // Upstream pool above the dam, edged by stones and reeds.
 ctx.fillStyle="rgba(159,222,199,.34)";ctx.beginPath();ctx.moveTo(145,390);
 ctx.quadraticCurveTo(207,375,275,392);ctx.lineTo(278,452);
 ctx.quadraticCurveTo(207,467,142,450);ctx.closePath();ctx.fill();

 function stone(x,y,rx,ry,c){
   const grad=ctx.createLinearGradient(x-rx,y-ry,x+rx,y+ry);
   grad.addColorStop(0,"#b4b69a");grad.addColorStop(.45,c);grad.addColorStop(1,"#51645a");
   ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(x-rx,y);
   ctx.quadraticCurveTo(x-rx*.8,y-ry,x,y-ry);
   ctx.quadraticCurveTo(x+rx*1.1,y-ry*.7,x+rx,y);
   ctx.quadraticCurveTo(x+rx*.5,y+ry*.75,x,y+ry*.45);
   ctx.quadraticCurveTo(x-rx,y+ry*.5,x-rx,y);ctx.fill();
   ctx.strokeStyle="rgba(246,239,206,.3)";ctx.lineWidth=1.5;
   ctx.beginPath();ctx.moveTo(x-rx*.42,y-ry*.35);ctx.quadraticCurveTo(x,y-ry*.72,x+rx*.35,y-ry*.25);ctx.stroke();
 }
 for(const s of [[145,431,16,10,"#6e8170"],[274,425,15,11,"#64796c"],[125,510,20,13,"#5b7467"],[292,530,18,13,"#61796c"],[75,662,28,18,"#4f6c62"],[348,678,27,17,"#526b62"]])stone(...s);

 // The dam is a woven bundle of branches anchored between the two banks.
 // Its profile is a shallow crescent across the narrow river, not a raft or wall of parallel boards.
 ctx.save();
 ctx.lineCap="round";ctx.lineJoin="round";
 // Dark twig core, irregular diagonal branches and forked sticks.
 const sticks=[
  [148,465,207,488,11,"#503827"],[164,447,229,486,9,"#694632"],[180,441,245,478,8,"#7a5233"],
  [198,445,257,489,10,"#5b3b2b"],[220,442,270,473,8,"#815738"],[135,476,199,487,8,"#805438"],
  [151,490,214,476,9,"#5d3b2b"],[171,491,242,463,8,"#895d39"],[192,495,269,478,10,"#62412d"],
  [152,455,185,503,7,"#754a30"],[179,448,211,503,7,"#5c3a2a"],[224,449,244,502,7,"#754c31"],
  [246,449,266,493,7,"#533828"],[140,466,171,444,6,"#9a7046"],[238,486,281,462,6,"#9d7045"],
  [167,481,205,446,6,"#9b7049"],[206,472,255,445,6,"#7b5737"]
 ];
 for(const [x1,y1,x2,y2,w,col] of sticks){
   ctx.strokeStyle="rgba(18,34,27,.45)";ctx.lineWidth=w+4;ctx.beginPath();ctx.moveTo(x1+2,y1+4);ctx.lineTo(x2+2,y2+4);ctx.stroke();
   ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
   ctx.strokeStyle="rgba(228,184,121,.43)";ctx.lineWidth=Math.max(1,w*.17);ctx.beginPath();ctx.moveTo(x1+2,y1-2);ctx.lineTo(x2-3,y2-2);ctx.stroke();
 }
 // Forked twig tips make the bundle look hand-built by a beaver.
 for(const [x,y,dir] of [[152,465,-1],[177,450,1],[202,493,-1],[239,446,1],[265,481,1]]){
   ctx.strokeStyle="#6a472e";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dir*11,y-13);ctx.moveTo(x+dir*11,y-13);ctx.lineTo(x+dir*18,y-18);ctx.stroke();
 }
 // Moss and tiny leaves between the branches.
 for(let i=0;i<10;i++){
   const x=150+(i*13)%121,y=448+(i*17)%40;
   ctx.fillStyle=i%2?"#83b76c":"#5f9a5c";ctx.beginPath();
   ctx.ellipse(x,y,5,2.4,Math.sin(i)*.45,0,6.283);ctx.fill();
 }
 ctx.restore();

 // A single main spillway: flowing water passes over the dam into a narrow plunge pool.
 const waterTop=ctx.createLinearGradient(0,477,0,583);
 waterTop.addColorStop(0,"rgba(222,255,236,.84)");
 waterTop.addColorStop(.3,"rgba(123,231,221,.8)");
 waterTop.addColorStop(1,"rgba(73,186,199,.08)");
 ctx.fillStyle=waterTop;ctx.beginPath();
 ctx.moveTo(188,479);ctx.bezierCurveTo(190,505,183+Math.sin(t*.002)*4,538,187,571);
 ctx.quadraticCurveTo(211,586,233,571);
 ctx.bezierCurveTo(236,540,228+Math.sin(t*.0022)*4,508,230,479);
 ctx.closePath();ctx.fill();
 // Falling-water streaks.
 for(let i=0;i<9;i++){
   const x=190+i*5,y=486+((i*17+t*.105)%78);
   ctx.strokeStyle=i%2?"rgba(238,255,245,.75)":"rgba(133,232,224,.78)";
   ctx.lineWidth=i%3===0?2:1.2;ctx.beginPath();
   ctx.moveTo(x,y);ctx.bezierCurveTo(x-2,y+12,x+3,y+22,x+(i%2?1:-1),Math.min(573,y+32));ctx.stroke();
 }
 // Foam at the base of the drop.
 for(let i=0;i<21;i++){
   const x=164+(i*11)%93,y=579+Math.sin(t*.006+i)*5+(i%3)*4;
   ctx.globalAlpha=.35+.45*Math.sin(t*.004+i*1.2);
   ctx.fillStyle="#e5fff5";ctx.beginPath();ctx.ellipse(x,y,4+(i%3),2.1,Math.sin(i)*.2,0,6.283);ctx.fill();
 }
 ctx.globalAlpha=1;

 // Foreground stream lines follow the river's perspective; drifting leaves and bright ripples animate continuously.
 for(let row=0;row<8;row++){
   const y=606+row*19;
   ctx.strokeStyle=row%2?"rgba(184,250,231,.24)":"rgba(83,215,218,.31)";
   ctx.lineWidth=row%3===0?2:1.2;ctx.beginPath();
   for(let x=48;x<=373;x+=8){
     const channelX=210+(x-210)*(1+(y-600)*.0015);
     const yy=y+Math.sin(x*.027+t*.0025+row)*3.1+Math.sin(x*.06-t*.0017+row)*1.3;
     if(x===48)ctx.moveTo(channelX,yy);else ctx.lineTo(channelX,yy);
   }
   ctx.stroke();
 }
 for(let i=0;i<8;i++){
   const x=86+((i*39+t*.022)%245),y=626+(i*23)%101;
   ctx.fillStyle=i%2?"rgba(184,239,190,.85)":"rgba(229,255,238,.5)";
   ctx.beginPath();ctx.ellipse(x,y,7+(i%3)*2,3,Math.sin(t*.001+i)*.15,0,6.283);ctx.fill();
   ctx.strokeStyle="rgba(237,255,242,.5)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+3,y-2);ctx.stroke();
 }

 // Ferns and reeds on the banks.
 for(const side of [-1,1]){
   const baseX=side<0?27:393;
   for(let i=0;i<5;i++){
     const x=baseX+side*i*5,y=682-i*17;
     ctx.strokeStyle=i%2?"#55965b":"#78ad62";ctx.lineWidth=3;ctx.beginPath();
     ctx.moveTo(x,y+20);ctx.quadraticCurveTo(x-side*9,y-4,x-side*(18+i*2),y-23);ctx.stroke();
     for(let leaf=0;leaf<3;leaf++){
       const lx=x-side*(7+leaf*5),ly=y+10-leaf*13;
       ctx.fillStyle=leaf%2?"#79ae62":"#9ac66c";ctx.beginPath();
       ctx.ellipse(lx,ly,8,3,-side*.5,0,6.283);ctx.fill();
     }
   }
 }
 // Fireflies among the trunks.
 for(let i=0;i<14;i++){
   const x=(i*47+20+t*.012)%W,y=175+(i*31)%300;
   ctx.globalAlpha=.3+.45*Math.sin(t*.002+i);
   ctx.fillStyle="#e4ffb4";ctx.shadowColor="#dfff9c";ctx.shadowBlur=12;
   ctx.beginPath();ctx.arc(x,y,1.5+(i%2)*.7,0,6.283);ctx.fill();
 }
 ctx.globalAlpha=1;ctx.shadowBlur=0;
}
function drawPlatform(p){
 let theme=worlds[worldIndex],spring=p.type==="spring",top=theme.platform[0],bottom=theme.platform[1],glow=bottom;
 if(worldIndex===1){top=spring?"#e6f4ff":"#c7a8ff";bottom=spring?"#32eaff":"#6950e8";glow=spring?"#62f4ff":"#a48aff"}
 if(worldIndex===0){top=spring?"#c6ffe9":"#c4b8ff";bottom=spring?"#23d8ac":"#5939a9";glow=spring?"#39ffbf":"#9d83ff"}
 if(worldIndex===2){top="#fff2c9";bottom="#a35f32";glow="#ffbb74"}
 if(worldIndex===3){
   if(spring){
     // Palm Beach: green spring pads stand out clearly from the sandy-yellow normal pads.
     top="#d9ffd0";bottom="#19a956";glow="#78ff83";
   }else{
     top="#fff6cb";bottom="#b56c47";glow="#70f5e1";
   }
 }
 if(worldIndex===4){
   if(spring){top="#e6ffd5";bottom="#18a95b";glow="#7bff83"}
   else{top="#ffe8b4";bottom="#a94f71";glow="#ff9bc5"}
 }
 if(worldIndex===5){
   if(spring){top="#d6ffe0";bottom="#159c83";glow="#69ffd0"}
   else{top="#d0e6a3";bottom="#70472f";glow="#a2df8d"}
 }
 ctx.save();ctx.shadowColor=glow;ctx.shadowBlur=spring?22:worldIndex===1?20:12;
 const g=ctx.createLinearGradient(0,p.y,0,p.y+p.h);g.addColorStop(0,top);g.addColorStop(1,bottom);
 ctx.fillStyle=g;round(p.x,p.y,p.w,p.h,7);ctx.fill();
 ctx.shadowBlur=0;ctx.fillStyle="rgba(255,255,255,.62)";round(p.x+8,p.y+2,p.w-16,2,2);ctx.fill();
 if(worldIndex===1){ctx.fillStyle="rgba(255,255,255,.46)";for(let i=0;i<Math.floor(p.w/18);i++){ctx.beginPath();ctx.arc(p.x+10+i*18,p.y+6,1.3,0,6.28);ctx.fill()}}
 if(worldIndex===4){ctx.strokeStyle="rgba(255,255,255,.28)";ctx.lineWidth=1;for(let x=p.x+13;x<p.x+p.w-5;x+=18){ctx.beginPath();ctx.moveTo(x,p.y+5);ctx.lineTo(x+5,p.y+11);ctx.stroke()}}
 if(worldIndex===5){ctx.strokeStyle="rgba(255,220,170,.43)";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(p.x+12,p.y+5);ctx.lineTo(p.x+p.w-12,p.y+5);ctx.moveTo(p.x+18,p.y+9);ctx.lineTo(p.x+p.w-18,p.y+9);ctx.stroke();ctx.fillStyle="#8cbb78";round(p.x+5,p.y-2,p.w-10,4,2);ctx.fill()}
 if(spring){
   ctx.strokeStyle=(worldIndex===3||worldIndex===4)?"#e8ffd0":worldIndex===5?"#d6fff0":worldIndex===1?"#b8f8ff":"#b5fff8";
   ctx.lineWidth=(worldIndex===3||worldIndex===4||worldIndex===5)?2.6:2;
   ctx.shadowColor=worldIndex===5?"#69ffd0":glow;
   ctx.shadowBlur=(worldIndex===3||worldIndex===4||worldIndex===5)?10:0;
   ctx.beginPath();
   ctx.moveTo(p.x+p.w/2-8,p.y);
   ctx.lineTo(p.x+p.w/2-5,p.y-4);
   ctx.lineTo(p.x+p.w/2-2,p.y-8);
   ctx.lineTo(p.x+p.w/2+2,p.y-8);
   ctx.lineTo(p.x+p.w/2+5,p.y-4);
   ctx.lineTo(p.x+p.w/2+8,p.y);
   ctx.stroke();
   if(worldIndex===3){
     // Small neon-green edge marks make the booster recognizable at a glance.
     ctx.shadowBlur=0;ctx.strokeStyle="rgba(226,255,194,.9)";ctx.lineWidth=1.2;
     ctx.beginPath();ctx.moveTo(p.x+8,p.y+5);ctx.lineTo(p.x+18,p.y+5);
     ctx.moveTo(p.x+p.w-18,p.y+5);ctx.lineTo(p.x+p.w-8,p.y+5);ctx.stroke();
   }
 }
 ctx.restore();
}
function drawPimmelToken(){
 // A deliberately cartoony, glossy neon mascot collectible, not a realistic depiction.
 ctx.save();ctx.shadowColor="#ff2bcf";ctx.shadowBlur=25;
 const body=ctx.createLinearGradient(-14,-28,14,26);
 body.addColorStop(0,"#ffe1f8");body.addColorStop(.25,"#ff8be4");body.addColorStop(.62,"#ff49c8");body.addColorStop(1,"#bd168e");
 ctx.fillStyle=body;ctx.strokeStyle="#85105f";ctx.lineWidth=2.4;ctx.lineJoin="round";
 // Rounded lower base and body.
 ctx.beginPath();ctx.ellipse(-7,13,10,9,0,0,Math.PI*2);ctx.ellipse(7,13,10,9,0,0,Math.PI*2);ctx.fill();ctx.stroke();
 round(-9,-19,18,35,8);ctx.fill();ctx.stroke();
 // Broader rounded cap makes the silhouette readable even at phone size.
 ctx.beginPath();ctx.ellipse(0,-18,14,10,0,Math.PI,Math.PI*2);ctx.fill();ctx.stroke();
 // Glossy highlight and soft inner contour.
 ctx.shadowBlur=0;ctx.strokeStyle="rgba(255,255,255,.82)";ctx.lineWidth=2.5;
 ctx.beginPath();ctx.moveTo(-4,-24);ctx.quadraticCurveTo(-8,-16,-6,-5);ctx.stroke();
 ctx.strokeStyle="rgba(145,15,104,.55)";ctx.lineWidth=1.2;
 ctx.beginPath();ctx.moveTo(6,-8);ctx.quadraticCurveTo(8,0,6,6);ctx.stroke();
 // Tiny friendly arcade face.
 ctx.fillStyle="#50103f";ctx.beginPath();ctx.arc(-3,-2,1.45,0,6.28);ctx.arc(4,-2,1.45,0,6.28);ctx.fill();
 ctx.strokeStyle="#70114e";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(.5,2,3.2,.15,Math.PI-.15);ctx.stroke();
 ctx.fillStyle="rgba(255,255,255,.9)";ctx.beginPath();ctx.arc(18,-22,2.2,0,6.28);ctx.arc(-18,-8,1.4,0,6.28);ctx.fill();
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
function drawSVGPickup(img,maxW,maxH,glow){
 if(img.complete&&img.naturalWidth){
   const ratio=img.naturalWidth/img.naturalHeight;
   const scale=Math.min(maxW/img.naturalWidth,maxH/img.naturalHeight);
   const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
   ctx.save();ctx.shadowColor=glow;ctx.shadowBlur=17;ctx.drawImage(img,-w/2,-h/2,w,h);ctx.restore();
 }else{ctx.fillStyle=glow;ctx.beginPath();ctx.arc(0,0,16,0,6.28);ctx.fill()}
}
function drawPierogiToken(){drawSVGPickup(pierogiSprite,82,60,"#ffc86a")}
function drawBoberToken(){drawSVGPickup(boberSprite,82,62,"#b7794d")}
function drawCocktail(){ctx.shadowColor="#ff9fe7";ctx.shadowBlur=17;ctx.fillStyle="#fff2fb";ctx.beginPath();ctx.moveTo(-15,-15);ctx.lineTo(15,-15);ctx.lineTo(3,2);ctx.lineTo(2,15);ctx.lineTo(9,17);ctx.lineTo(-9,17);ctx.lineTo(-2,15);ctx.lineTo(-3,2);ctx.closePath();ctx.fill();ctx.fillStyle="#ff65c5";ctx.beginPath();ctx.moveTo(-12,-11);ctx.lineTo(12,-11);ctx.lineTo(3,1);ctx.lineTo(-3,1);ctx.closePath();ctx.fill();ctx.strokeStyle="#72f5ee";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(2,-12);ctx.lineTo(10,-27);ctx.stroke();ctx.fillStyle="#ffe57c";ctx.beginPath();ctx.arc(-9,-16,6,Math.PI,0);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-9,-22);ctx.lineTo(-9,-10);ctx.stroke()}
function drawPickup(c,t){let bob=Math.sin(t*.004+c.phase)*4;ctx.save();ctx.translate(c.x,c.y+bob);ctx.rotate(Math.sin(t*.002+c.phase)*.045);switch(worlds[worldIndex].object){case"pimmel":drawPimmelToken();break;case"star":drawStarToken();break;case"chocolate":drawChocolate();break;case"cocktail":drawCocktail();break;case"pierogi":drawPierogiToken();break;case"bober":drawBoberToken();break}ctx.restore()}
function drawBiggyLayered(x,y,alpha=1){
 const height=190,width=height*900/1030,left=x-width/2,top=y-height/2-4;
 ctx.save();ctx.globalAlpha=alpha;ctx.shadowColor="#61efff";ctx.shadowBlur=23;
 if(biggyBody.complete&&biggyBody.naturalWidth){
   ctx.drawImage(biggyBody,left,top,width,height);
   if(head.complete&&head.naturalWidth){
     ctx.save();ctx.translate(left,top);ctx.scale(width/900,height/1030);
     ctx.translate(90,0);ctx.scale(.95,.95);
     ctx.beginPath();ctx.moveTo(384,18);
     ctx.bezierCurveTo(337,17,294,29,265,57);ctx.bezierCurveTo(235,84,219,119,212,158);
     ctx.bezierCurveTo(205,194,196,224,192,260);ctx.bezierCurveTo(187,303,192,346,206,381);
     ctx.bezierCurveTo(222,424,254,465,291,500);ctx.bezierCurveTo(319,526,351,552,385,556);
     ctx.bezierCurveTo(420,557,451,533,482,502);ctx.bezierCurveTo(521,462,548,421,561,380);
     ctx.bezierCurveTo(573,341,569,298,562,260);ctx.bezierCurveTo(554,216,550,171,531,133);
     ctx.bezierCurveTo(508,83,462,34,412,22);ctx.bezierCurveTo(402,20,393,18,384,18);
     ctx.closePath();ctx.clip();ctx.drawImage(head,0,0,768,1140);ctx.restore();
   }
   ctx.restore();
 }else if(head.complete&&head.naturalWidth){
   const h=190,w=h*head.naturalWidth/head.naturalHeight;
   ctx.drawImage(head,x-w/2,y-h/2-4,w,h);ctx.restore();
 }else{
   ctx.fillStyle="#ff77df";ctx.beginPath();ctx.arc(x,y,30,0,6.28);ctx.fill();ctx.restore();
 }
}
function drawAvatarAt(x,y,img,alpha=1,label=""){
 if(img===head)drawBiggyLayered(x,y,alpha);
 else if(img&&img.complete&&img.naturalWidth){
   const h=180,w=h*img.naturalWidth/img.naturalHeight;
   ctx.save();ctx.globalAlpha=alpha;ctx.shadowColor="#61efff";ctx.shadowBlur=23;
   ctx.drawImage(img,x-w/2,y-h/2-4,w,h);ctx.restore();
 }else{
   ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle="#ff77df";ctx.beginPath();ctx.arc(x,y,30,0,6.28);ctx.fill();ctx.restore();
 }
 if(label){
   ctx.save();ctx.font="bold 10px system-ui";const width=ctx.measureText(label).width+14;
   ctx.fillStyle="rgba(13,8,35,.88)";ctx.strokeStyle="rgba(104,239,255,.95)";ctx.lineWidth=1;
   round(x-width/2,y-112,width,18,8);ctx.fill();ctx.stroke();
   ctx.fillStyle="#fff";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(label,x,y-103);ctx.restore();
 }
}
function drawPlayer(){
 // Keep the locally selected online avatar consistent in the lobby and between rounds.
 const onlineIdentity=!!(multiplayer.peer&&multiplayer.connected);
 const img=onlineIdentity&&multiplayer.avatar==="guest"?guestHead:head;
 drawAvatarAt(player.x,player.y,img,1,onlineIdentity?multiplayer.name:"");
}
function wrappedDeltaX(from,to){
 let delta=to-from;
 if(delta>W/2)delta-=W;
 if(delta<-W/2)delta+=W;
 return delta;
}
function wrapWorldX(x){
 return ((x%W)+W)%W;
}
function getRemoteRenderState(frameTime){
 const snapshots=multiplayer.remoteSnapshots;
 if(!snapshots.length)return multiplayer.remote;
 const targetTime=frameTime-110; // keep a small jitter buffer between network snapshots
 if(snapshots.length===1)return snapshots[0];
 if(targetTime<=snapshots[0].receivedAt)return snapshots[0];
 for(let i=0;i<snapshots.length-1;i++){
   const a=snapshots[i],b=snapshots[i+1];
   if(targetTime>=a.receivedAt&&targetTime<=b.receivedAt){
     const span=Math.max(1,b.receivedAt-a.receivedAt);
     const t=clamp((targetTime-a.receivedAt)/span,0,1);
     return {
       x:wrapWorldX(a.x+wrappedDeltaX(a.x,b.x)*t),
       altitude:a.altitude+(b.altitude-a.altitude)*t,
       avatar:b.avatar||a.avatar,
       name:b.name||a.name
     };
   }
 }
 // If a packet is briefly late, extrapolate a short distance using the last two snapshots.
 const a=snapshots[snapshots.length-2],b=snapshots[snapshots.length-1];
 const span=Math.max(1,b.receivedAt-a.receivedAt);
 const ahead=clamp(targetTime-b.receivedAt,0,95);
 const t=ahead/span;
 return {
   x:wrapWorldX(b.x+wrappedDeltaX(a.x,b.x)*t),
   altitude:b.altitude+(b.altitude-a.altitude)*t,
   avatar:b.avatar,name:b.name
 };
}
function drawRemotePlayer(frameTime){
 if(!multiplayer.inRoom||!multiplayer.remote||multiplayer.remote.finished||!player)return;
 const remote=getRemoteRenderState(frameTime||performance.now());
 if(!remote)return;
 const remoteY=584+travel-(remote.altitude||0);
 if(remoteY<-85||remoteY>H+85)return;
 const img=remote.avatar==="guest"?guestHead:head;
 drawAvatarAt(remote.x,remoteY,img,.78,remote.name||tr("multiOpponent"));
}
function render(t=0){drawSky(t);platforms.forEach(drawPlatform);pickups.forEach(c=>c.alive&&drawPickup(c,t));for(let q of particles){ctx.globalAlpha=clamp(q.life/q.max,0,1);ctx.fillStyle=worlds[worldIndex].object==="star"?"#a8efff":"#ff75df";ctx.shadowColor="#ff33cd";ctx.shadowBlur=8;ctx.beginPath();ctx.arc(q.x,q.y,q.size,0,6.28);ctx.fill()}ctx.globalAlpha=1;ctx.shadowBlur=0;if(player){drawRemotePlayer(t);drawPlayer()}}
function loop(now){if(state!=="playing")return;let dt=last?clamp((now-last)/16.6667,.5,2.2):1;last=now;update(dt);syncMultiState(now);render(now);if(state==="playing")raf=requestAnimationFrame(loop)}

function clearMultiTimers(){
 if(multiplayer.finishTransitionTimer){clearTimeout(multiplayer.finishTransitionTimer);multiplayer.finishTransitionTimer=null}
 if(multiplayer.roomExpiryTimer){clearTimeout(multiplayer.roomExpiryTimer);multiplayer.roomExpiryTimer=null}
 if(multiplayer.joinExpiryTimer){clearTimeout(multiplayer.joinExpiryTimer);multiplayer.joinExpiryTimer=null}
}
function startHostRoomExpiry(){
 if(multiplayer.roomExpiryTimer)clearTimeout(multiplayer.roomExpiryTimer);
 multiplayer.roomCreatedAt=Date.now();
 multiplayer.roomExpiryTimer=setTimeout(()=>{
   if(multiplayer.role==="host"&&!multiplayer.connected&&multiplayer.peer){
     leaveMulti(false);
     multiStatus(tr("multiRoomExpired"),true);
     updateMultiPanel();
   }
 },120000);
}
function startGuestJoinExpiry(){
 if(multiplayer.joinExpiryTimer)clearTimeout(multiplayer.joinExpiryTimer);
 multiplayer.joinExpiryTimer=setTimeout(()=>{
   if(multiplayer.role==="guest"&&!multiplayer.connected&&multiplayer.peer){
     leaveMulti(false);
     multiStatus(tr("multiJoinExpired"),true);
     updateMultiPanel();
   }
 },120000);
}
function sendMultiControl(message){
 if(!multiplayer.conn||!multiplayer.conn.open)return false;
 const connection=multiplayer.conn;
 [0,350,850,1500].forEach(delay=>setTimeout(()=>{
   if(multiplayer.conn===connection&&connection.open)sendMulti(message);
 },delay));
 return true;
}
function multiStatus(message,isError=false){
 const el=$("multiStatus");el.textContent=message;el.classList.toggle("error",!!isError);
}
function getPlayerName(){
 const value=$("multiName").value.trim().replace(/[<>]/g,"").slice(0,18);
 return value||(language==="de"?"Spieler":"Player");
}
function normalizedCode(value){return String(value||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)}
function prettyCode(value){return value?value.slice(0,4)+"-"+value.slice(4):"--------"}
function createRoomCode(){
 const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
 const random=new Uint32Array(8);
 if(window.crypto?.getRandomValues)window.crypto.getRandomValues(random);
 else for(let i=0;i<8;i++)random[i]=Math.floor(Math.random()*4294967296);
 return [...random].map(v=>chars[v%chars.length]).join("");
}
function updateMultiPanel(){
 const hasPeer=!!multiplayer.peer;
 const hostActive=hasPeer&&multiplayer.role==="host";
 const showInviteCode=hostActive&&!multiplayer.connected;
 $("multiInviteBlock").classList.toggle("hidden",!showInviteCode);
 const guestActive=hasPeer&&multiplayer.role==="guest";
 $("multiEntryPanel").classList.remove("hidden");
 $("multiHostSection").classList.toggle("hidden",guestActive);
 $("multiJoinSection").classList.toggle("hidden",hostActive);
 $("multiHostBtn").classList.toggle("hidden",hostActive);
 $("multiRoomPanel").classList.toggle("hidden",!hostActive);
 $("multiJoinControls").classList.toggle("hidden",guestActive);
 $("multiGuestRoomPanel").classList.toggle("hidden",!guestActive);
 $("multiRoomCode").textContent=prettyCode(multiplayer.code);
 const bothFinished=multiplayer.roundOverLocal&&multiplayer.roundOverRemote;
 const canStart=multiplayer.role==="host"&&multiplayer.connected&&(!multiplayer.roundStarted||bothFinished);
 $("multiStartBtn").disabled=!canStart;
 $("multiWorldSelect").disabled=multiplayer.role==="guest";
 $("multiHostBtn").disabled=hasPeer;
 $("multiJoinBtn").disabled=hasPeer;
 document.querySelectorAll(".avatar-card").forEach(card=>{
   const selected=card.dataset.avatar===multiplayer.avatar;
   card.classList.toggle("selected",selected);
   card.setAttribute("aria-pressed",String(selected));
 });
 if(multiplayer.remote){
   const label=(language==="de"?"Verbunden mit: ":"Connected to: ")+multiplayer.remote.name;
   $("multiPartner").textContent=label;
   $("multiGuestPartner").textContent=label;
 }else if(multiplayer.role==="guest"){
   $("multiPartner").textContent=language==="de"?"Verbinde mit dem Host …":"Connecting to host …";
   $("multiGuestPartner").textContent=$("multiPartner").textContent;
 }else{
   $("multiPartner").textContent=tr("multiWaiting");
   $("multiGuestPartner").textContent=tr("multiWaiting");
 }
 $("multiStartBtn").textContent=tr("multiStart");
}
function multiProfile(){
 return {name:multiplayer.name,avatar:multiplayer.avatar};
}
function sendMulti(message){
 if(multiplayer.conn&&multiplayer.conn.open){
   try{multiplayer.conn.send(message);return true}catch(_){}
 }
 return false;
}
function setRemoteProfile(data){
 if(!data||typeof data!=="object")return;
 const previousName=multiplayer.remote?.name||"";
 const previousAvatar=multiplayer.remote?.avatar||"";
 const wasFinished=!!multiplayer.remote?.finished;
 multiplayer.remote={
   name:String(data.name||tr("multiOpponent")).replace(/[<>]/g,"").slice(0,18),
   avatar:data.avatar==="guest"?"guest":"hero",
   x:clamp(Number.isFinite(Number(data.x))?Number(data.x):W/2,0,W),
   altitude:Math.max(0,Number(data.altitude)||0),
   score:Math.max(0,Number(data.score)||0),
   tokens:Math.max(0,Number(data.tokens)||0),
   finished:wasFinished
 };
 if(previousName!==multiplayer.remote.name||previousAvatar!==multiplayer.remote.avatar){
   updateMultiPanel();
 }
}
function pushRemoteSnapshot(data){
 if(!data||typeof data!=="object")return;
 const sequence=Number(data.seq);
 if(Number.isFinite(sequence)){
   if(sequence<=multiplayer.lastRemoteSequence)return;
   multiplayer.lastRemoteSequence=sequence;
 }
 const name=String(data.name||multiplayer.remote?.name||tr("multiOpponent")).replace(/[<>]/g,"").slice(0,18);
 const avatar=data.avatar==="guest"?"guest":(data.avatar==="hero"?"hero":(multiplayer.remote?.avatar||"hero"));
 if(!multiplayer.remote||multiplayer.remote.name!==name||multiplayer.remote.avatar!==avatar){
   setRemoteProfile({...data,name,avatar});
 }
 const snapshot={
   receivedAt:performance.now(),
   x:clamp(Number.isFinite(Number(data.x))?Number(data.x):multiplayer.remote.x,0,W),
   altitude:Math.max(0,Number(data.altitude)||0),
   score:Math.max(0,Number(data.score)||0),
   tokens:Math.max(0,Number(data.tokens)||0),
   avatar,name
 };
 multiplayer.remote.x=snapshot.x;
 multiplayer.remote.altitude=snapshot.altitude;
 multiplayer.remote.score=snapshot.score;
 multiplayer.remote.tokens=snapshot.tokens;
 multiplayer.remoteSnapshots.push(snapshot);
 if(multiplayer.remoteSnapshots.length>14)multiplayer.remoteSnapshots.shift();
}
function syncMultiState(now){
 if(!multiplayer.inRoom||!multiplayer.conn||!multiplayer.conn.open||!player||now-multiplayer.lastSend<50)return;
 const channel=multiplayer.conn.dataChannel;
 // Do not build a backlog of old position updates if the network is briefly busy.
 if(channel&&channel.bufferedAmount>16000)return;
 if(Number(multiplayer.conn.bufferSize)>3)return;
 multiplayer.lastSend=now;
 sendMulti({type:"state",player:{
   ...multiProfile(),
   seq:++multiplayer.sequence,
   x:player.x,
   altitude:Math.max(0,584-player.y+travel),
   score:score,
   tokens:tokens
 }});
}
function receiveMultiMessage(message){
 if(!message||typeof message!=="object")return;
 if(message.type==="hello"&&multiplayer.role==="host"){
   clearMultiTimers();
   setRemoteProfile(message.player);
   multiplayer.connected=true;
   sendMulti({type:"welcome",player:{...multiProfile(),x:W/2,altitude:0,score:0,tokens:0}});
   multiStatus(tr("multiConnected"));updateMultiPanel();
 }else if(message.type==="welcome"&&multiplayer.role==="guest"){
   clearMultiTimers();
   setRemoteProfile(message.player);
   multiplayer.connected=true;
   multiStatus(tr("multiGuestReady"));updateMultiPanel();
 }else if(message.type==="profile"){
   setRemoteProfile(message.player);
 }else if(message.type==="state"){
   pushRemoteSnapshot(message.player);
 }else if(message.type==="start"&&multiplayer.role==="guest"){
   const incomingRound=Number(message.roundId)||1;
   if(incomingRound>multiplayer.roundId){
     multiplayer.roundId=incomingRound;
     multiplayer.roundSeed=(Number(message.seed)>>>0)||1;
     multiplayer.roundStarted=true;
     multiplayer.roundOverLocal=false;multiplayer.roundOverRemote=false;
     if(multiplayer.remote)multiplayer.remote.finished=false;
     multiplayer.inRoom=true;
     selectWorld(clamp(Number(message.world)||0,0,worlds.length-1));
     start(multiplayer.roundSeed);
   }
   sendMulti({type:"startAck",roundId:incomingRound});
 }else if(message.type==="startAck"){
   if((Number(message.roundId)||0)===multiplayer.roundId){
     multiStatus(tr("multiConnected"));updateMultiPanel();
   }
 }else if(message.type==="leave"){
   multiplayer.connected=false;multiplayer.remote=null;multiplayer.inRoom=false;
   multiplayer.roundOverRemote=false;clearMultiTimers();
   multiStatus(tr("multiNetworkLost"),true);updateMultiPanel();
 }else if(message.type==="finish"){
   if((Number(message.roundId)||0)===multiplayer.roundId){
     multiplayer.roundOverRemote=true;
     if(multiplayer.remote)multiplayer.remote.finished=true;
     sendMulti({type:"finishAck",roundId:multiplayer.roundId});
     if(!multiplayer.inRoom){
       multiStatus(multiplayer.roundOverLocal?tr("multiBothDone"):tr("multiWaitOther"));
       updateMultiPanel();
     }else{
       multiStatus(tr("multiOpponentFinished"));
       const notice=$("onlineOpponentNotice");if(notice)notice.classList.remove("hidden");
     }
   }
 }else if(message.type==="finishAck"){
   // Round-finished messages are repeated briefly on the best-effort data channel.
 }
}
function attachMultiConnection(connection){
 multiplayer.remoteSnapshots=[];multiplayer.lastRemoteSequence=-1;multiplayer.sequence=0;
 multiplayer.conn=connection;
 connection.on("open",()=>{
   if(multiplayer.role==="guest"){
     const hello={type:"hello",player:{...multiProfile(),x:W/2,altitude:0,score:0,tokens:0}};
     sendMulti(hello);
     [350,850,1500].forEach(delay=>setTimeout(()=>{
       if(multiplayer.role==="guest"&&!multiplayer.connected&&multiplayer.conn===connection&&connection.open)sendMulti(hello);
     },delay));
     multiStatus(tr("multiLoading"));
   }else{
     multiStatus(language==="de"?"Verbindung steht, Anmeldung läuft …":"Connection open, handshaking …");
   }
 });
 connection.on("data",receiveMultiMessage);
 connection.on("close",()=>{
   if(multiplayer.conn!==connection)return;
   const wasGuest=multiplayer.role==="guest";
   multiplayer.connected=false;multiplayer.inRoom=false;multiplayer.remote=null;multiplayer.remoteSnapshots=[];
   multiplayer.conn=null;
   if(wasGuest){
     if(multiplayer.peer){try{multiplayer.peer.destroy()}catch(_){}}
     multiplayer.peer=null;multiplayer.role=null;multiplayer.code="";
   }
   multiStatus(tr("multiNetworkLost"),true);updateMultiPanel();
 });
 connection.on("error",()=>{
   multiplayer.connected=false;multiplayer.inRoom=false;
   multiStatus(tr("multiPeerError"),true);updateMultiPanel();
 });
}
function openMultiplayer(){
 multiplayer.name=getPlayerName();
 $("multiWorldSelect").value=String(worldIndex);
 updateMultiPanel();multiStatus(tr("multiStatusDefault"));
 openUtility("multi");
}
function leaveMulti(showMessage=true){
 clearMultiTimers();
 if(multiplayer.conn){
   try{sendMulti({type:"leave"})}catch(_){}
   try{multiplayer.conn.close()}catch(_){}
 }
 if(multiplayer.peer){try{multiplayer.peer.destroy()}catch(_){}}
 multiplayer.peer=null;multiplayer.conn=null;multiplayer.role=null;multiplayer.code="";
 multiplayer.connected=false;multiplayer.inRoom=false;multiplayer.remote=null;multiplayer.remoteSnapshots=[];multiplayer.lastSend=0;multiplayer.sequence=0;multiplayer.lastRemoteSequence=-1;multiplayer.roundSeed=0;multiplayer.roundId=0;multiplayer.roundStarted=false;multiplayer.roundOverLocal=false;multiplayer.roundOverRemote=false;multiplayer.roomCreatedAt=0;
 $("onlineOpponentNotice").classList.add("hidden");
 updateMultiPanel();
 if(showMessage)multiStatus(tr("multiLeft"));
}
function createMultiRoom(){
 if(typeof window.Peer!=="function"){multiStatus(tr("multiNoPeer"),true);return}
 leaveMulti(false);
 multiplayer.role="host";multiplayer.name=getPlayerName();
 multiplayer.roundId=0;multiplayer.roundStarted=false;multiplayer.roundOverLocal=false;multiplayer.roundOverRemote=false;
 multiplayer.code=createRoomCode();
 multiplayer.avatar=multiplayer.avatar==="guest"?"guest":"hero";
 multiStatus(tr("multiLoading"));updateMultiPanel();
 const peerId="bd-"+multiplayer.code.toLowerCase();
 try{
   multiplayer.peer=new window.Peer(peerId,{debug:0});
   updateMultiPanel();
   multiplayer.peer.on("open",()=>{multiStatus(tr("multiRoomValid"));updateMultiPanel()});
   startHostRoomExpiry();
   multiplayer.peer.on("connection",connection=>{
     if(multiplayer.conn){connection.close();multiStatus(tr("multiOnlyTwo"),true);return}
     attachMultiConnection(connection);
   });
   multiplayer.peer.on("error",error=>{
     if(error&&error.type==="unavailable-id"){
       multiStatus(tr("multiCodeCollision"),true);
       leaveMulti(false);
     }else if(error&&error.type==="peer-unavailable"){
       multiStatus(tr("multiPeerMissing"),true);
     }else{
       multiStatus(tr("multiPeerError"),true);
     }
   });
 }catch(_){leaveMulti(false);multiStatus(tr("multiPeerError"),true)}
}
function joinMultiRoom(){
 if(typeof window.Peer!=="function"){multiStatus(tr("multiNoPeer"),true);return}
 const code=normalizedCode($("multiCodeInput").value);
 if(code.length!==8){multiStatus(tr("multiBadCode"),true);return}
 leaveMulti(false);
 multiplayer.role="guest";multiplayer.name=getPlayerName();multiplayer.code=code;
 multiplayer.avatar=multiplayer.avatar==="guest"?"guest":"hero";
 multiStatus(tr("multiLoading"));updateMultiPanel();
 try{
   multiplayer.peer=new window.Peer(undefined,{debug:0});
   updateMultiPanel();
   multiplayer.peer.on("open",()=>{
     const connection=multiplayer.peer.connect("bd-"+code.toLowerCase(),{reliable:false,serialization:"binary"});
     attachMultiConnection(connection);
     startGuestJoinExpiry();
   });
   multiplayer.peer.on("error",error=>{
     const missing=error&&error.type==="peer-unavailable";
     leaveMulti(false);
     multiStatus(missing?tr("multiPeerMissing"):tr("multiPeerError"),true);
   });
 }catch(_){leaveMulti(false);multiStatus(tr("multiPeerError"),true)}
}
function setMultiAvatar(avatar){
 multiplayer.avatar=avatar==="guest"?"guest":"hero";
 updateMultiPanel();
 sendMulti({type:"profile",player:{...multiProfile(),x:player?.x||W/2,altitude:player?Math.max(0,584-player.y+travel):0,score,tokens}});
}
function startMultiRound(){
 if(multiplayer.role!=="host"||!multiplayer.connected||!multiplayer.conn?.open){
   multiStatus(tr("multiHostOnly"),true);return;
 }
 if(multiplayer.roundStarted&&!(multiplayer.roundOverLocal&&multiplayer.roundOverRemote)){
   multiStatus(tr("multiStartNeedBoth"),true);return;
 }
 const randomSeed=window.crypto?.getRandomValues?crypto.getRandomValues(new Uint32Array(1))[0]:Math.floor(Math.random()*4294967296);
 const seed=(randomSeed>>>0)||1;
 const selectedWorld=clamp(Number($("multiWorldSelect").value)||0,0,worlds.length-1);
 const nextRound=multiplayer.roundId+1;
 multiplayer.roundId=nextRound;
 multiplayer.roundSeed=seed;
 multiplayer.roundStarted=true;
 multiplayer.roundOverLocal=false;multiplayer.roundOverRemote=false;
 $("onlineOpponentNotice").classList.add("hidden");
 if(multiplayer.remote)multiplayer.remote.finished=false;
 multiplayer.inRoom=true;
 sendMultiControl({type:"start",world:selectedWorld,seed,roundId:nextRound});
 selectWorld(selectedWorld);
 start(seed);
}
function leaveToTitle(){
 leaveMulti(false);showTitle();
}
function copyMultiCode(){
 if(!multiplayer.code)return;
 const code=prettyCode(multiplayer.code);
 if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(code).then(()=>multiStatus(tr("multiCopied"))).catch(()=>multiStatus(code));
 }else multiStatus(code);
}

function openUtility(which){
 overlayReturnState=state;
 if(state==="playing"){cancelAnimationFrame(raf);pauseMusic();}
 state=which;screen(which);
}
function closeUtility(){
 state=overlayReturnState;screen(state);
 if(state==="playing"){last=0;playMusic(false);raf=requestAnimationFrame(loop)}else render(0);
}
function showWorldPicker(){state="ready";screen("ready");render(0)}
function showTitle(){cancelAnimationFrame(raf);pauseMusic();releaseAllDirectionPointers();state="title";ui.pauseBtn.disabled=true;screen("title");render(0)}
function syncSettings(){
 $("settingsSoundBtn").textContent=soundOn?tr("soundOn"):tr("soundOff");
 $("settingsSoundBtn").classList.toggle("setting-on",soundOn);
 $("musicVolume").value=String(musicVolume);$("musicVolumeValue").textContent=musicVolume+"%";
 $("effectsVolume").value=String(effectsVolume);$("effectsVolumeValue").textContent=effectsVolume+"%";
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
function changeMusicVolume(value){
 musicVolume=clamp(+value,0,100);saveVolume(MUSIC_VOL_KEY,musicVolume);
 if(musicGain&&audio)musicGain.gain.setTargetAtTime(musicVolume/100,audio.currentTime,.04);
 const track=musicElement();if(track)track.volume=musicVolume/100;
 if(soundOn&&state==="playing"){
   if(musicVolume>0)playMusic(false);else pauseMusic();
 }
 syncSettings();
}
function changeEffectsVolume(value){effectsVolume=clamp(+value,0,100);saveVolume(EFFECTS_VOL_KEY,effectsVolume);syncSettings()}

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
const activeDirectionPointers=new Map();
function syncDirectionState(){
 left=keyboardLeft||[...activeDirectionPointers.values()].includes(-1);
 right=keyboardRight||[...activeDirectionPointers.values()].includes(1);
 $("leftBtn").classList.toggle("pressed",left);
 $("rightBtn").classList.toggle("pressed",right);
}
function releaseDirectionPointer(pointerId){
 if(activeDirectionPointers.delete(pointerId))syncDirectionState();
}
function releaseAllDirectionPointers(){
 activeDirectionPointers.clear();keyboardLeft=false;keyboardRight=false;left=false;right=false;
 const l=$("leftBtn"),r=$("rightBtn");
 if(l)l.classList.remove("pressed");if(r)r.classList.remove("pressed");
}
function bindHold(id,dir){
 const el=$(id);
 el.addEventListener("pointerdown",e=>{
   e.preventDefault();
   if(state!=="playing"||e.button!==undefined&&e.button!==0)return;
   activeDirectionPointers.set(e.pointerId,dir);syncDirectionState();
   try{el.setPointerCapture(e.pointerId)}catch(_){}
 });
 ["pointerup","pointercancel","lostpointercapture"].forEach(name=>
   el.addEventListener(name,e=>{e.preventDefault?.();releaseDirectionPointer(e.pointerId)})
 );
}
bindHold("leftBtn",-1);bindHold("rightBtn",1);
window.addEventListener("pointerup",e=>releaseDirectionPointer(e.pointerId));
window.addEventListener("pointercancel",e=>releaseDirectionPointer(e.pointerId));
window.addEventListener("blur",releaseAllDirectionPointers);
window.addEventListener("pagehide",releaseAllDirectionPointers);
document.addEventListener("visibilitychange",()=>{if(document.hidden)releaseAllDirectionPointers()});
document.addEventListener("selectstart",e=>{if(e.target.closest?.(".app"))e.preventDefault()});
// Disable pinch/double-tap zoom inside the installed game UI on mobile Safari.
document.addEventListener("gesturestart",e=>e.preventDefault(),{passive:false});
document.addEventListener("gesturechange",e=>e.preventDefault(),{passive:false});
document.addEventListener("gestureend",e=>e.preventDefault(),{passive:false});
document.addEventListener("touchmove",e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener("wheel",e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});

document.addEventListener("contextmenu",e=>{if(e.target.closest?.(".app"))e.preventDefault()});
const keyDir={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};
function isTextEntryTarget(target){
 return !!target?.closest?.('input,textarea,select,[contenteditable="true"],[role="textbox"]');
}
window.addEventListener("keydown",e=>{
 const d=keyDir[e.code];if(!d)return;
 // A/D are movement keys only outside text fields. In the join-code field, A must type A.
 if(isTextEntryTarget(e.target))return;
 e.preventDefault();
 if(state!=="playing")return;
 if(d<0)keyboardLeft=true;else keyboardRight=true;
 syncDirectionState();
});
window.addEventListener("keyup",e=>{
 const d=keyDir[e.code];if(!d)return;
 if(d<0)keyboardLeft=false;else keyboardRight=false;
 syncDirectionState();
});
document.querySelectorAll(".world-card").forEach(card=>card.addEventListener("click",()=>selectWorld(+card.dataset.world)));
$("mainStartBtn").addEventListener("click",showWorldPicker);
$("homeMultiBtn").addEventListener("click",openMultiplayer);
$("multiCloseBtn").addEventListener("click",()=>{leaveMulti(false);closeUtility()});
$("multiHostBtn").addEventListener("click",createMultiRoom);
$("multiJoinBtn").addEventListener("click",joinMultiRoom);
$("multiStartBtn").addEventListener("click",startMultiRound);
$("multiLeaveBtn").addEventListener("click",()=>leaveMulti(true));
$("multiGuestLeaveBtn").addEventListener("click",()=>leaveMulti(true));
$("multiCopyBtn").addEventListener("click",copyMultiCode);
$("multiCodeInput").addEventListener("input",()=>{
 const input=$("multiCodeInput");
 input.value=input.value.toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,9);
});
$("multiCodeInput").addEventListener("blur",()=>{
 const code=normalizedCode($("multiCodeInput").value);
 if(code.length===8)$("multiCodeInput").value=prettyCode(code);
});
$("multiWorldSelect").addEventListener("change",()=>{if(multiplayer.role!=="guest")updateMultiPanel()});
$("multiName").addEventListener("input",()=>{$("multiName").dataset.userEdited="true";multiplayer.name=getPlayerName();sendMulti({type:"profile",player:{...multiProfile()}})});
document.querySelectorAll(".avatar-card").forEach(card=>card.addEventListener("click",()=>setMultiAvatar(card.dataset.avatar)));
$("againBtn").removeEventListener?.("click",start);
$("againBtn").addEventListener("click",()=>{
 if(multiplayer.inRoom){
   if(multiplayer.role==="host"){state="multi";screen("multi");startMultiRound()}
   else {multiStatus(tr("multiGuestWaiting"));state="over";screen("over")}
 }else start();
});

$("homeSettingsBtn").addEventListener("click",()=>{syncSettings();openUtility("settings")});
$("homeHelpBtn").addEventListener("click",()=>openUtility("help"));
$("worldBackBtn").addEventListener("click",showTitle);
$("startBtn").addEventListener("click",start);$("resumeBtn").addEventListener("click",resume);$("menuBtn").addEventListener("click",openMenu);$("overMenuBtn").addEventListener("click",openMenu);
ui.pauseBtn.addEventListener("click",()=>state==="playing"?pause():resume());ui.tiltBtn.addEventListener("click",enableTilt);ui.soundBtn.addEventListener("click",toggleSound);
$("settingsBtn").addEventListener("click",()=>{syncSettings();openUtility("settings")});
$("helpBtn").addEventListener("click",()=>openUtility("help"));
["settingsClose","settingsDone","helpClose","helpDone"].forEach(id=>$(id).addEventListener("click",closeUtility));
$("settingsSoundBtn").addEventListener("click",()=>{toggleSound();syncSettings()});
$("settingsTiltBtn").addEventListener("click",enableTilt);
$("musicVolume").addEventListener("input",e=>changeMusicVolume(e.target.value));
$("effectsVolume").addEventListener("input",e=>changeEffectsVolume(e.target.value));
$("tiltCalibrateBtn").addEventListener("click",calibrateTilt);
$("tiltSensitivity").addEventListener("input",e=>changeSensitivity(e.target.value));
$("languageSelect").addEventListener("change",e=>changeLanguage(e.target.value));
document.addEventListener("visibilitychange",()=>{if(document.hidden&&state==="playing")pause();if(document.hidden)releaseAllDirectionPointers()});
stars=Array.from({length:105},()=>({x:rand(0,W),y:rand(0,H),r:rand(.5,1.8),a:rand(.25,.85),phase:rand(0,6.28),color:Math.random()<.2?"#ffb8ed":"#f0e5ff"}));
updateSoundButton();applyLanguage();syncSettings();updateTiltButton();reset();selectWorld(0);screen("title");render(0);
})();