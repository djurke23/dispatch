/* Nova igra plus: posle kraja priče sat se vrati na prvu noć. Tim, oprema, bliskost i grad ostaju, a igrač bira teža pravila.
   New game plus: once the story has ended, the clock goes back to the first night. The team, gear, closeness and town stay, and the player picks harder rules.

   S.ng = {n: koji je krug (0 je prva igra), r: izabrana pravila, st: najbolje zvezdice iz ranijih krugova, ok: završeni krugovi, top: najviše pravila u završenom krugu, fin: ovaj krug je završen} */
const newPlus=()=>({n:0,r:[],st:[],ok:0,top:0,fin:0});
/* pravilo: [ime, šta radi, koliko % više nagrade] */
const RULE={
 brzo:[['Nestrpljiv grad','An Impatient Town'],['Pozivi čekaju 20% kraće.','Calls wait 20% less.'],20],
 teza:[['Teška noć','A Heavy Night'],['Svaki poziv traži 2 više od svake osobine.','Every call needs 2 more of each stat.'],30],
 tanko:[['Tanko poverenje','Thin Trust'],['Poverenje grada je najviše 3.','The town’s trust stops at 3.'],30],
 umor:[['Duga smena','A Long Shift'],['Odmor traje 35% duže, a volja se sporije vraća.','Rest takes 35% longer, and heart comes back more slowly.'],20],
 goli:[['Bez trikova','No Tricks'],['Moći na dugme ne rade.','Powers on a button don’t work.'],20],
 tama:[['Po osećaju','By Feel'],['Šansa se ne vidi dok biraš tim.','You can’t see the odds while you pick the team.'],15]};
/* šta se kad otvara: broj je smena posle koje se stvar pojavi u meniju. Po jedna-dve nove stvari na svaku noć. */
const OPENS={shifts:0,team:0,base:0,album:0,shop:0,daily:1,endless:2,out:2,inv:3,cri:4,week:5,own:6,base2:4};
const OPENN={team:['Tim','Team'],base:['Baza','Base'],album:['Album','Album'],shop:['Svrakina trafika','The Magpie’s Kiosk'],daily:['Dnevna smena','Daily Shift'],endless:['Beskrajna noć','Endless Night'],out:['Izlasci sa timom','Outings with the team'],inv:['Istraga','Investigation'],cri:['Krizna noć','Crisis Night'],week:['Nedeljni izazov','Weekly Challenge'],own:['Napravi svoju noć','Build Your Own Night'],base2:['Još četiri prostorije u bazi','Four more rooms at the base']};
/* na kraju smene, samo prvi put */
const openedHTML=()=>{const l=G&&!G.mode&&!S.ng.n&&V.win&&G.first?Object.keys(OPENN).filter(k=>OPENS[k]==G.lvl):[];return l.length?`<div class="up opn"><b>${_('Novo u igri','New in the game')}</b><br>${l.map(k=>tr(OPENN[k])).join(', ')}</div>`:''};
/* posle izgubljene smene Radoje malo pomogne: grad prašta grešku, a šansa raste. Ne na teškoj igri i ne u novim krugovima. */
const helpN=l=>S.flop.l==l&&!hard()&&!S.ng.n?Math.min(2,S.flop.n):0;
const past=i=>S.stars[i]>0||S.ng.n>0,far=()=>S.ng.n?LAST:S.lv,starry=s=>s.stars.map((v,i)=>Math.max(v,s.ng?.st[i]||0));
/* pravila važe samo u smenama priče */
const rule=k=>!!G&&!G.mode&&!G.prac&&S.ng.n>0&&S.ng.r.includes(k),pct=v=>rule('tama')?'?':v;
const ngCap=()=>rule('tanko')?3:5,ngBase=()=>25*Math.min(3,S.ng.n),ngPay=(r=S.ng.r,n=S.ng.n)=>n?25*Math.min(3,n)+r.reduce((a,k)=>a+(RULE[k]?.[2]||0),0):0;
/* rane smene su pravljene za mlad tim, pa ih novi krug podigne */
const ngNeed=l=>S.ng.n?4+(Math.min(3,S.ng.n)-1)*2-Math.floor(LEVEL[l].x*.5)+(rule('teza')?2:0):0;
/* ceo tim radi od prve noći, pa i telefon zvoni češće; prva noć ostaje najmirnija */
const ngGap=l=>S.ng.n?Math.min(1,.75*(LEVEL[l].gap>6.5?6.5/LEVEL[l].gap:1)):1;
function ngMods(){if(!S.ng.n||G.mode)return;const m=G.mods;m.luck-=5*Math.min(3,S.ng.n);if(rule('brzo'))m.wait*=.8;if(rule('umor')){m.rest*=1.35;m.mood*=.75}G.trust=Math.min(G.trust,ngCap())}
const PRIZE=['kazaljka','slusalica','mesec'];
/* krug je završen kad se izabere kraj priče */
function ngDone(){const n=S.ng;if(!n.n||n.fin)return null;n.fin=1;n.ok++;n.top=Math.max(n.top,n.r.length);const k=PRIZE.find(k=>!S.items.includes(k));if(k)S.items.push(k);else S.coins+=300;return k||'nova'}
const plusOn=()=>!!S.end&&S.stars[LAST]>0;
function plusGo(r){if(!plusOn())return;const f=fresh(),n=S.ng;Object.assign(S,{ng:{...n,n:n.n+1,r:[...r],st:starry(S),fin:0},lv:0,stars:f.stars,scn:{},gone:{},part:{},plea:{},off:{},came:[],decs:{},end:'',kv:0,run:null,flags:S.flags.vuk>0?{vuk:1}:{}});
 for(const i of ALL)if(S.bond[i]<50)S.bond[i]=50;S.loy=Math.max(50,S.loy);save();buzz('shock');[784,659,523,392,330].forEach((q,i)=>beep(q,.3,i*.13));prev=[];start(0,0)}
const NGIN=()=>[['radoje','Sat na kuli je otkucao trinaest, pa se vratio na početak. Kalendar kaže: prva noć. Svi se ponašaju kao da se tek upoznajemo.','The tower clock struck thirteen, then went back to the start. The calendar says first night. Everyone acts as if we’ve only just met.'],
 ...(nearEnd()?[[S.near.who,'Čudno. Prvi put smo u istoj sobi, a znam kako piješ kafu.','Strange. We’re in the same room for the first time, and I know how you take your coffee.']]:[]),
 ['radoje','Ali pogledaj im ruke. Ruke pamte svaku smenu. Pozivi su teži nego prvi put, ali i mi smo. Javi se kad zazvoni.','But look at their hands. Their hands remember every shift. The calls are harder than the first time, but so are we. Pick up when it rings.']];
function plusHTML(){const run=S.ng.n&&!plusOn(),r=run?S.ng.r:V.r??=[...S.ng.r],n=run?S.ng.n:S.ng.n+1,p=ngPay(r,n),nx=PRIZE.find(k=>!S.items.includes(k));
 return`<div class="sheet wide"><div><small>${_('Nova igra plus','New game plus')}</small><h2>${_('Krug','Round')} ${n+1}</h2></div>
 ${run?`<p>${_('Pravilo možeš da ugasiš ako je preteško, ali ne i da ga vratiš do sledećeg kruga.','You can switch a rule off if it’s too hard, but not back on until the next round.')}</p>`:`<div class="ngk"><p><b>${_('Ostaje','Stays')}.</b> ${_('Tim, nivoi i talenti, oprema, novčići, baza, poverenje, bliskost, spomenici i album. Ceo tim radi od prve noći.','The team, levels and talents, gear, coins, the base, trust, closeness, monuments and the album. The whole team works from the first night.')}</p><p><b>${_('Počinje ispočetka','Starts over')}.</b> ${_('Smene, zvezdice, scene i odluke, i svet 2. Ko je otišao, vraća se.','Shifts, stars, scenes and decisions, and world 2. Anyone who left comes back.')}</p></div>`}
 <h3>${_('Teža pravila','Harder rules')}</h3><div class="ngr">${Object.keys(RULE).map(k=>{const on=r.includes(k);return`<button class="sw ab ${on?'on':''}" data-rule="${k}" role="switch" aria-checked="${on}" ${run&&!on?'disabled':''}><span>${tr(RULE[k][0])}<small>${tr(RULE[k][1])}</small></span><b>+${RULE[k][2]}%</b></button>`}).join('')}</div>
 <div class="ngp"><b>+${p}%</b><span>${_('više novčića i tvog iskustva u smenama priče','more coins and experience for you in story shifts')}</span></div><small>${nx?`${_('Za ceo krug dobijaš','A full round earns you')}: ${tr(ITEM[nx][0])} (${tr(ITEM[nx][1])}).`:_('Za ceo krug dobijaš 300 novčića.','A full round earns you 300 coins.')}</small>
 <div class="row acts">${B('back','Nazad','Back',run?'go':'ghost')}${run?'':B('plusgo','Vrati sat na prvu noć','Turn the clock back','go send')}</div></div>`}
function ruleTap(k){if(!RULE[k])return;const run=S.ng.n&&!plusOn();if(run){if(!S.ng.r.includes(k))return;S.ng.r=S.ng.r.filter(x=>x!=k);save()}else{const r=V.r??=[...S.ng.r];V.r=r.includes(k)?r.filter(x=>x!=k):[...r,k]}buzz('tap');show()}
const PVIEW={plus:plusHTML};
