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
/* šta se kad pojavi u smenama (redni broj smene od nule), da prvih šest noći ne donese sve odjednom:
   1 pozivi, odluka, releji; 2 moći, vođa, radio-veza; 3 zadaci, nevolja, hemija, veliki protivnik; 4 pozivalac na vezi, vreme, događaj;
   5 zamah, prepreke, lična misija; 6 špic, nastavci, ko krene sam, slobodan dan; 7 sukob poziva i izbori koji se osete sutra.
   Ko je smenu već prešao ili je stvar već upoznao, ne gubi je ni kad ponavlja rane smene. */
const KREC={goal:[2,'l_goal'],hem:[2,'l_hem'],evt:[3],mo:[4,'l_mo'],fork:[4,'l_fork'],pm:[4],drv:[3,'l_drv'],dva:[2,'l_dva'],rush:[5,'l_rush'],rash:[5],off:[5],vs:[6,'l_vs'],next:[6,'l_next']};
const krec=k=>!!G&&(G.mode>0||G.lvl>=KREC[k][0]||past(KREC[k][0])||!!S.tips[KREC[k][1]]);
const OPENS={team:0,shop:0,base:1,shifts:1,album:2,out:2,inv:3,daily:3,endless:4,cri:5,base2:5,week:6,own:7};
/* ko je igrao po starom rasporedu, zadržava sve što je već imao (S.ops) */
const OPOLD={shifts:0,team:0,base:0,album:0,shop:0,daily:1,endless:2,out:2,inv:3,cri:4,week:5,own:6,base2:4};
const opened=k=>past(OPENS[k])||S.ops.includes(k);
function opsFrom(s){const has=i=>s.stars[i]>0||s.ng?.n>0;s.ops=Object.keys(OPOLD).filter(k=>has(OPOLD[k]));s.int=Object.keys(OPENS).filter(k=>has(OPENS[k])||s.ops.includes(k))}
/* Radoje svaku novu stvar objasni jednom rečenicom (S.int: šta je već objasnio) */
const INTRO={
 team:['Ovde vidiš svakoga iz tima. Kad neko napreduje, ti biraš šta mu raste.','Here you see everyone on the team. When somebody levels up, you choose what grows.'],
 shop:['Svraka je otvorila trafiku na pijaci. Oprema od nje ostaje timu zauvek, a sitnice važe jednu noć.','The Magpie has opened her kiosk at the market. Her gear stays with the team for good, the trinkets last one night.'],
 base:['Ovo je naša baza. Ulaži novac u prostorije, i navrati da popričaš s ljudima.','This is our base. Put money into the rooms, and drop by to talk to people.'],
 shifts:['Na mapi su sve smene. Vrati se na svaku na kojoj ti je izmakla zvezdica.','The map holds every shift. Go back to any where a star got away.'],
 album:['U album ide sve što vredi pamtiti. Tamo te čekaju i nagrade za dostignuća.','Everything worth remembering goes in the album. Rewards for achievements wait there too.'],
 out:['Posle smene sada možeš da izvedeš nekoga iz tima. Izlasci su u bazi.','After a shift you can now take someone from the team out. Outings are at the base.'],
 inv:['Neko u gradu nešto krije. Poziv sa lupom donosi trag, a tragovi idu na ovu tablu.','Somebody in town is hiding something. A call with a magnifier brings a clue, and clues go on this board.'],
 daily:['Dnevna smena je ista za sve igrače tog dana. Uporedi rezultat sa drugarima.','The daily shift is the same for every player that day. Compare scores with your friends.'],
 endless:['Beskrajna noć nema zoru. Izdrži što više talasa.','Endless Night has no dawn. Last as many waves as you can.'],
 cri:['Krizna noć: ceo grad zove odjednom. Naći ćeš je među posebnim noćima, u peščaniku.','Crisis Night: the whole town calls at once. Find it among the special nights, in the hourglass.'],
 base2:['Otključane su još četiri prostorije u bazi. Prevuci sobu prstom da ih vidiš.','Four more rooms at the base are unlocked. Drag the room with a finger to see them.'],
 week:['Svake nedelje stiže izazov sa novim pravilom. Čeka te u peščaniku.','Every week brings a challenge with a new rule. It waits in the hourglass.'],
 own:['Sada možeš da sastaviš svoju noć i pošalješ je drugarima kao kod. I to je u peščaniku.','Now you can build your own night and send it to friends as a code. That is in the hourglass too.']};
const ONDESK=['team','shop','base','shifts','album','inv','daily','endless'];
const newIn=()=>Object.keys(OPENS).find(k=>opened(k)&&!S.int.includes(k))||'';
/* samo prva sledeća zaključana stvar stoji na stolu, pod krpom */
const nextIn=()=>ONDESK.find(k=>!opened(k))||'';
const introDone=k=>{if(k&&!S.int.includes(k)){S.int.push(k);save()}};
const introHTML=()=>{const k=desky()?'':newIn();/* sa stolom to radi vodic.js */return k?`<div class="nju" role="status">${photo('radoje','','talk')}<div><b>${tr(OPENN[k])}</b><p>${tr(INTRO[k])}</p></div><button class="btn go" data-a="introk">${_('Jasno','Got it')}</button></div>`:''};
/* šta je ispod krpe */
const covHTML=()=>vn('radoje',_(`Ispod krpe je „${tr(OPENN[V.k])}“. Skidam je čim preživiš ${OPENS[V.k]+1}. smenu.`,`Under the cloth is “${tr(OPENN[V.k])}”. It comes off once you survive shift ${OPENS[V.k]+1}.`),B('back','Dobro','All right','go'),'','row');
const OPENN={shifts:['Sve smene','All shifts'],team:['Tim','Team'],base:['Baza','Base'],album:['Album','Album'],shop:['Svrakina trafika','The Magpie’s Kiosk'],daily:['Dnevna smena','Daily Shift'],endless:['Beskrajna noć','Endless Night'],out:['Izlasci sa timom','Outings with the team'],inv:['Istraga','Investigation'],cri:['Krizna noć','Crisis Night'],week:['Nedeljni izazov','Weekly Challenge'],own:['Napravi svoju noć','Build Your Own Night'],base2:['Još četiri prostorije u bazi','Four more rooms at the base']};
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
function plusGo(r){if(!plusOn())return;const f=fresh(),n=S.ng;Object.assign(S,{ng:{...n,n:n.n+1,r:[...r],st:starry(S),fin:0},lv:0,stars:f.stars,saga:{},gost:{},ev:S.ev.filter(k=>EVT[k]?.od==null),duet:{d:-1,k:Object.fromEntries(Object.keys(S.duet.k).filter(k=>DUET[k]&&!DUET[k].if).map(k=>[k,1]))},nx:[],scn:{},gone:{},part:{},plea:{},off:{},came:[],decs:{},end:'',kv:0,run:null,flags:S.flags.vuk>0?{vuk:1}:{}});
 for(const i of ALL)if(S.bond[i]<50)S.bond[i]=50;S.loy=Math.max(50,S.loy);save();buzz('shock');[784,659,523,392,330].forEach((q,i)=>beep(q,.3,i*.13));prev=[];start(0,0)}
const NGIN=()=>[['radoje','Sat na kuli je otkucao trinaest, pa se vratio na početak. Kalendar kaže: prva noć. Svi se ponašaju kao da se tek upoznajemo.','The tower clock struck thirteen, then went back to the start. The calendar says first night. Everyone acts as if we’ve only just met.'],
 ...(nearEnd()?[[S.near.who,'Čudno. Prvi put smo u istoj sobi, a znam kako piješ kafu.','Strange. We’re in the same room for the first time, and I know how you take your coffee.']]:[]),
 ['radoje','Ali pogledaj im ruke. Ruke pamte svaku smenu. Pozivi su teži nego prvi put, ali i mi smo. Javi se kad zazvoni.','But look at their hands. Their hands remember every shift. The calls are harder than the first time, but so are we. Pick up when it rings.']];
/* sat: šest teških pravila su lampice oko brojčanika, a krug počinje kad kazaljku vratiš unazad za pun krug */
const RICO={brzo:'<path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9"/>',teza:'<path d="M5 20h14l-2-10H7zM9.500 10a2.500 3 0 1 1 5 0"/>',tanko:'<path d="M12 20s-7-4.600-7-10a3.800 3.800 0 0 1 7-2.200A3.800 3.800 0 0 1 19 10c0 5.400-7 10-7 10zM12 8l-2 4 4 2-2 5"/>',umor:'<path d="M19 14a7.500 7.500 0 1 1-8.500-10A6 6 0 0 0 19 14zM15 4h4l-4 5h4"/>',goli:'<path d="M13 3L6 13h5l-1 8 7-11h-5zM4 4l16 16"/>',tama:'<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6zM4 4l16 16"/>'};
const ruleIco=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${RICO[k]}</svg>`;
let ngA=0,ngD=null,ngGo_=0,ngF=0;
/* 3D sat iz casovnik.js; bez WebGL-a ostaje nacrtan */
const clkOn=()=>desky()&&!!W3.clock;
function clkScene(){const e=ov.querySelector('.ngc.d3'),b=e?.getBoundingClientRect();if(!b)return null;const run=S.ng.n&&!plusOn(),r=run?S.ng.r:V.r||S.ng.r,c=W3.clock.cells;
 if(c&&V.ck)[...e.querySelectorAll('.ngl')].forEach((q,i)=>{const z=Math.max(44,c.r*.29);q.style.cssText=`width:${z}px;opacity:${ngF?0:1};left:${(c.l[i][0]-b.x).toFixed(1)}px;top:${(c.l[i][1]-b.y).toFixed(1)}px`});V.ck=1;
 return{clock:{rect:{x:b.x,y:b.y,w:b.width,h:b.height},a:ngA,on:Object.keys(RULE).map(k=>r.includes(k)),run,fin:ngF?Math.min(1,(performance.now()-ngF)/1700):0},menu:true}}
function plusHTML(){const run=S.ng.n&&!plusOn(),r=run?S.ng.r:V.r??=[...S.ng.r],n=run?S.ng.n:S.ng.n+1,p=ngPay(r,n),nx=PRIZE.find(k=>!S.items.includes(k)),ks=Object.keys(RULE),f=V.rk&&RULE[V.rk];ngA=0;ngGo_=0;ngF=0;const d3=clkOn(),head=`<small>${_('Nova igra plus','New game plus')}</small><h2>${_('Krug','Round')} ${n+1}</h2>`,
 lamps=ks.map((k,i)=>{const on=r.includes(k),a=(i*60+30-90)*Math.PI/180;return`<button class="ngl ${on?'on':''} ${V.rk==k?'cur':''}" data-rule="${k}" style="${d3?'opacity:0':`left:${(50+Math.cos(a)*38.8).toFixed(2)}%;top:${(50+Math.sin(a)*38.8).toFixed(2)}%`}" role="switch" aria-checked="${on}" aria-label="${tr(RULE[k][0])}: ${tr(RULE[k][1])}" ${run&&!on?'disabled':''}>${ruleIco(k)}</button>`}).join('');
 return`${d3?`<div class="nv ngv"><header>${head}</header><div class="ngc d3 ${run?'run':''}">${lamps}</div><div class="sheet nvs ngs">`:`<div class="sheet wide ngs"><div class="ngh">${head}</div>
 <div class="ngc ${run?'run':''}"><svg viewBox="0 0 320 320" aria-hidden="true"><defs><radialGradient id="ngf" cx=".4" cy=".3"><stop offset="0" stop-color="#fff8e4"/><stop offset="1" stop-color="#d9c08a"/></radialGradient></defs><circle cx="160" cy="160" r="152" fill="#6b4022"/><circle cx="160" cy="160" r="152" fill="none" stroke="#e2a94a" stroke-width="5"/><circle cx="160" cy="160" r="96" fill="url(#ngf)" stroke="#2a1d0c" stroke-width="4"/>${Array.from({length:12},(q,i)=>{const a=i*Math.PI/6-Math.PI/2,x=v=>(160+Math.cos(a)*v).toFixed(1),y=v=>(160+Math.sin(a)*v).toFixed(1);return i%3?`<path d="M${x(88)} ${y(88)}L${x(80)} ${y(80)}" stroke="#2a1d0c" stroke-width="3" stroke-linecap="round"/>`:`<text x="${x(77)}" y="${(+y(77)+8).toFixed(1)}" text-anchor="middle">${i||12}</text>`}).join('')}<circle id="nga" cx="160" cy="160" r="58" fill="none" stroke="#c8402c" stroke-width="9" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 160 160) scale(1 -1) translate(0 -320)"/></svg>
 <div class="nghd" id="ngm"><i></i></div><div class="nghd sm"><i></i></div>
 ${lamps}</div>`}
 <p class="ngx" role="status">${f?`<b>${tr(f[0])} <i>+${f[2]}%</i></b>${tr(f[1])}`:run?_('Ovo su pravila ovog kruga. Lampicu možeš da ugasiš ako je preteško, ali ne i da je vratiš do sledećeg kruga.','These are the rules of this round. You can switch a lamp off if it’s too hard, but not back on until the next round.'):_('Upali lampice za teža pravila i veću zaradu, pa vrati kazaljku unazad za pun krug.','Light the lamps for harder rules and better pay, then turn the hand back a full circle.')}</p>
 <div class="ngp"><span>${_('Zarada i iskustvo za tebe','Coins and experience for you')}: <b>+${p}%</b></span><small>${nx?`${_('Za ceo krug','For a full round')}: ${tr(ITEM[nx][0])} (${tr(ITEM[nx][1])})`:_('Za ceo krug: 300 novčića','For a full round: 300 coins')}</small></div>
 ${run?'':`<details class="ngk"><summary>${_('Šta ostaje, a šta počinje ispočetka?','What stays and what starts over?')}</summary><p><b>${_('Ostaje','Stays')}.</b> ${_('Tim, nivoi i talenti, oprema, novčići, baza, poverenje, bliskost, spomenici i album. Ceo tim radi od prve noći.','The team, levels and talents, gear, coins, the base, trust, closeness, monuments and the album. The whole team works from the first night.')}</p><p><b>${_('Počinje ispočetka','Starts over')}.</b> ${_('Smene, zvezdice, scene i odluke, i svet 2. Ko je otišao, vraća se.','Shifts, stars, scenes and decisions, and world 2. Anyone who left comes back.')}</p></details>`}
 <div class="row acts">${B('back','Nazad','Back',run?'go':'ghost')}${run?'':B('plusgo','Vrati sat','Turn it back','go send')}</div></div>${d3?'</div>':''}`}
/* a je koliko je kazaljka vraćena, od 0 do 360 stepeni */
function ngTurn(a){const o=ngA;ngA=clamp(a,0,360);const h=ov.querySelector('#ngm'),q=ov.querySelector('.nghd.sm'),c=ov.querySelector('#nga'),d3=clkOn()&&ov.querySelector('.ngc.d3');if(!h&&!d3)return;if(h){h.style.transform=`rotate(${-ngA}deg)`;q.style.transform=`rotate(${-60-ngA/12}deg)`;c.setAttribute('stroke-dasharray',`${ngA/3.6} 100`)}stir(300);if(Math.floor(o/30)!=Math.floor(ngA/30)){buzz('tap');beep(ngA>o?760-ngA:500,.03)}if(ngA>=360&&!ngGo_){ngGo_=1;ngD=null;buzz('shock');const r=V.r||S.ng.r;ov.querySelector('.ngc').classList.add('fin');if(d3&&!calm){ngF=performance.now();stir(2200);for(let i=0;i<3;i++)sfx('f_sat',.5-i*.1,i*.42,1-i*.06)}setTimeout(()=>V.t=='plus'&&plusGo(r),calm?50:d3?1650:700)}}
/* dugme radi isto što i prst: kazaljka se sama vrati */
function ngSpin(){if(ngGo_||!plusOn())return;if(calm||!ov.querySelector('#ngm,.ngc.d3'))return plusGo(V.r||S.ng.r);const t0=performance.now(),a0=ngA,f=n=>{if(V.t!='plus'||ngGo_)return;const u=Math.min(1,(n-t0)/1300);ngTurn(a0+(360-a0)*u*u*(3-2*u));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
if(typeof document!='undefined'){const ang=e=>{const c=clkOn()&&W3.clock.cells;if(c)return Math.atan2(e.clientY-c.c[1],e.clientX-c.c[0])*180/Math.PI;const b=ov.querySelector('.ngc').getBoundingClientRect();return Math.atan2(e.clientY-b.y-b.height/2,e.clientX-b.x-b.width/2)*180/Math.PI};
 document.addEventListener?.('pointerdown',e=>{if(V.t!='plus'||ngGo_||!plusOn()||e.target.closest?.('.ngl')||!e.target.closest?.('.ngc'))return;ngD=ang(e)});
 document.addEventListener?.('pointermove',e=>{if(ngD==null||V.t!='plus')return;const a=ang(e);let d=a-ngD;d-=360*Math.round(d/360);ngD=a;ngTurn(ngA-d)});
 for(const n of['pointerup','pointercancel'])document.addEventListener?.(n,()=>{if(ngD==null)return;ngD=null;/* pusti li se ranije, kazaljka se vraća na dvanaest */const f=()=>{if(ngD!=null||ngGo_||V.t!='plus'||ngA<=0)return;ngTurn(ngA<2?0:ngA*.84);requestAnimationFrame(f)};f()})}
function ruleTap(k){if(!RULE[k])return;V.rk=k;const run=S.ng.n&&!plusOn();if(run){if(!S.ng.r.includes(k))return;S.ng.r=S.ng.r.filter(x=>x!=k);save()}else{const r=V.r??=[...S.ng.r];V.r=r.includes(k)?r.filter(x=>x!=k):[...r,k]}buzz('tap');beep((S.ng.n&&!plusOn()?S.ng.r:V.r).includes(k)?640:300,.05);show()}
const PVIEW={plus:plusHTML};
