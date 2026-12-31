/* Posebne noći: nedeljni izazov i noć koju igrač sam napravi. Obe idu kao dnevna smena (G.mode 2): osnovne osobine, isto za sve,
   a G.cu opisuje noć: {id, k:'week'|'own', rule, n:[ime], wx, gap, foe:[...], team, calls, seed, tg}
   Special nights: the weekly challenge and a night the player builds. Both run like the daily shift, so they are the same for everybody.

   Kod noći: TM1 + seme(2) ime(1) vreme i tempo(1) protivnik(1) tim(2) rezultat(3) pozivi(po 2) provera(2), azbuka je AB32.
   CODE je zapis poziva u kodu: nov poziv ide SAMO na kraj, inače stari kodovi pokazuju pogrešne pozive. */
const newWeek=()=>({id:'',s:0,st:0,won:[]});
const AB32='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const CODE='koza,ormar,duh,paket,svadba,trava,macka,lift,vodenjak,kamen,zvono,trka,kazan,hor,struja,autobus,vuk,most2,mrak,sajam,oluja,riba,rudar,mlin,predstava,sufler,snesko,led,podrum,splav,brana,fenjer,trafo,lopov,golub,sijalice,dvojnik,govornica,senjak,novine,racun,spomenik,kostimi,odjek,mlada,postar,cevi,straza,vasar87,ringispil,selo,semafori,kamere,automat,kvasac,tetka,dimnjacar,jaje,krevet,lavirint,frula,top,kisa,aplauz,utakmica,vetrokaz,konj,razglas,brkovi,jutro,zdravica,stepenice'.split(',');
const CWX=['','magla','sneg','struja','eho'],CFOE=['','zmaj','ala','voz','sat','kara'],CGAP=[8.6,6.8,5.4];
const TITLES=[['Noć bez sna','A Night Without Sleep'],['Sve na jednu kartu','All on One Card'],['Samo još jedan poziv','Just One More Call'],['Kafa nije pomogla','The Coffee Didn’t Help'],['Pun mesec, prazan frižider','Full Moon, Empty Fridge'],['Komšije se žale','The Neighbours Are Complaining'],['Mirno, rekli su','Quiet, They Said'],['Moja omiljena katastrofa','My Favourite Disaster'],['Telefon gori','The Phone Is on Fire'],['Neko je ostavio kapiju','Somebody Left the Gate Open'],['Pre prvih petlova','Before the First Rooster'],['Uradi bolje od mene','Do Better Than Me']];

/* ---------- nedeljni izazov ---------- */
/* g razmak između poziva, n koliko poziva, go šta pravilo menja u noći, t koliko ljudi radi, p koji pozivi smeju */
const WEEK=[
 {k:'tri',n:['Samo troje','Only Three'],x:['Na smeni su samo tri lika. Ko je na terenu, taj fali kod kuće.','Only three of them are on shift. Whoever is out is missing at home.'],g:9.6,c:9,t:3,p:k=>CALL[k].n<3},
 {k:'magla',n:['Mleko u vazduhu','Milk in the Air'],x:['Cela noć je u magli: opisi su nepotpuni, a pozivi čekaju duže.','Fog all night: descriptions are cut short, but calls wait longer.'],g:6.3,c:14,wx:'magla',go(){G.mods.wait*=1.2}},
 {k:'brzo',n:['Trči, ne hodaj','Run, Don’t Walk'],x:['Kombi vozi dvostruko brže, a telefon zvoni bez prestanka.','The van drives twice as fast, and the phone never stops ringing.'],g:6,c:15,go(){G.mods.go*=.5;G.mods.rest*=.7}},
 {k:'samci',n:['Svako za sebe','Each on Their Own'],x:['Svi pozivi su za jednu osobu. Mnogo ih je.','Every call is for one person. There are many of them.'],g:5.6,c:14,p:k=>CALL[k].n==1},
 {k:'budni',n:['Bez odmora','No Rest'],x:['Niko se ne odmara posle posla, ali volja se vraća veoma sporo.','Nobody rests after a job, but heart comes back very slowly.'],g:5.2,c:16,go(){G.mods.rest*=.12;G.mods.mood*=.25;for(const i of G.team)G.h[i].mood=70}},
 {k:'staklo',n:['Stakleni grad','Town of Glass'],x:['Grad prašta samo jednu grešku. Zato je svaka šansa veća za 12%.','The town forgives only one mistake. In return, all odds are 12% better.'],g:7.4,c:12,go(){G.trust=2;G.mods.luck+=12}},
 {k:'dvoje',n:['Dva gosta','Two Guests'],x:['Zmaj i ala stižu iste noći. Između njih malo običnih poziva.','The dragon and the storm serpent come on the same night. A few ordinary calls in between.'],g:9.5,c:8,foe:['zmaj','ala'],t:7,go(){G.mods.luck+=6}},
 {k:'naopako',n:['Naopako','Upside Down'],x:['Osobine su obrnute: ko je bio najjači, sada je najslabiji. Gledaj kartice, ne sećanje.','Stats are turned around: the strongest is now the weakest. Trust the cards, not your memory.'],g:6.2,c:14}];
const WPRIZE={3:'privezak',8:'orden'};
/* nedelja počinje u ponedeljak */
const weekDay=(d=new Date())=>{const m=new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+6)%7,12);return m},weekId=d=>{const m=weekDay(d);return`W${m.getFullYear()}-${String(m.getMonth()+1).padStart(2,'0')}-${String(m.getDate()).padStart(2,'0')}`};
const weekNo=id=>Math.round((Date.UTC(+id.slice(1,5),id.slice(6,8)-1,+id.slice(9,11))-Date.UTC(2026,0,5))/6048e5),weekLeft=(d=new Date())=>7-(d.getDay()+6)%7;
const weekRule=id=>WEEK[(weekNo(id)%WEEK.length+WEEK.length)%WEEK.length];
function weekCu(id){const W=weekRule(id),r=rng(id),ok=k=>CODE.includes(k)&&(!W.p||W.p(k)),ks=shuffle(pool(true).filter(ok),r);let bag=ks.slice(0,W.c);
 return{id,k:'week',rule:W.k,n:W.n,wx:W.wx||'',gap:W.g,foe:W.foe||[],team:shuffle(IDS.slice(0,9),r).slice(0,W.t||6),calls:bag,tg:0}}
const weekOn=()=>opened('week'),weekSt=()=>S.week.id==weekId()?S.week.st:0,weekNew=()=>weekOn()&&S.week.id!=weekId();

/* ---------- noć napravljena rukom ---------- */
const ownOn=()=>opened('own'),ownChk=s=>{let a=7;for(const c of s)a=(a*33+AB32.indexOf(c)+1)%1024;return AB32[a>>5]+AB32[a&31]};
const ownTeam=()=>[...IDS.slice(0,9),...S.flags.vuk>0?['vule']:[]];
function ownCode(o,score=0){const e=(v,n)=>{let s='';for(;n--;v=Math.floor(v/32))s=AB32[v%32]+s;return s};
 const b=e(o.seed,2)+e(o.t,1)+e(o.w+5*o.p,1)+e(o.f,1)+e(o.team.reduce((a,i)=>a|1<<IDS.indexOf(i),0),2)+e(Math.min(32767,Math.max(0,Math.round(score/10))),3)+o.calls.map(k=>e(CODE.indexOf(k),2)).join('');return'TM1'+b+ownChk(b)}
/* čita kod iz cele nalepljene poruke; vraća null ako ne valja */
function ownRead(tx){const all=String(tx||'').toUpperCase(),fix=s=>s.replace(/[\s-]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');
 for(const m of[...all.matchAll(/TM[1IL]([0-9A-Z]{22,40})/g)].map(m=>m[1]).concat(fix(all).startsWith('TM1')?fix(all).slice(3):[])){const s=fix(m),b=s.slice(0,-2);if(s.length%2||/[^0-9A-HJKMNP-TV-Z]/.test(s)||ownChk(b)!=s.slice(-2))continue;
  const d=(a,n)=>[...b.slice(a,a+n)].reduce((v,c)=>v*32+AB32.indexOf(c),0),q=d(3,1),mask=d(5,2),o={seed:d(0,2),t:d(2,1),w:q%5,p:q/5|0,f:d(4,1),team:IDS.filter((_,i)=>mask>>i&1),calls:[]};for(let i=10;i<b.length;i+=2)o.calls.push(CODE[d(i,2)]);
  if(ownOk(o))return{o,tg:d(7,3)*10}}return null}
const OWNMIN=5,OWNMAX=12,ownOk=o=>!!TITLES[o.t]&&o.p<3&&o.f<CFOE.length&&o.team.length>2&&o.team.length<7&&o.calls.length>=OWNMIN&&o.calls.length<=OWNMAX&&new Set(o.calls).size==o.calls.length&&o.calls.every(k=>CALL[k]&&CODE.includes(k));
function ownCu(id){const r=ownRead(id);if(!r)return null;const o=r.o,sv=S.nights.find(x=>x.c==id);return{id,k:'own',rule:'',n:TITLES[o.t],wx:CWX[o.w],gap:CGAP[o.p],foe:o.f?[CFOE[o.f]]:[],team:o.team,calls:o.calls,tg:sv?.tg||0}}
/* u listu: najnovija prva, najviše dvanaest */
function ownKeep(o,f=0,tg=0){const c=ownCode(o),was=S.nights.find(x=>x.c==c);S.nights=[{c,b:was?.b||0,w:was?.w||0,f:was?was.f:f,tg:Math.max(tg,was?.tg||0)},...S.nights.filter(x=>x.c!=c)].slice(0,12);save();return c}

/* ---------- u smeni ---------- */
const cuOf=id=>id[0]=='W'?weekCu(id):ownCu(id);
function cuFill(){const c=G.cu,r=rng(c.id),W=WEEK.find(w=>w.k==c.rule);G.day=c.id;G.queue=c.calls.map((k,i)=>({at:2+i*c.gap,k,mini:!CALL[k].ch&&r()<.3,roll:r()*100}));G.dur=2+c.calls.length*c.gap+14;
 c.foe.forEach((f,i)=>G.queue.push({at:G.dur*(c.foe.length>1?.14+.42*i:.4),k:f+'1',roll:r()*100}));G.fr=Array.from({length:16},()=>r()*100);G.wx=c.wx;W?.go?.()}
const turned=s=>G?.cu?.rule=='naopako'?s.map(v=>Math.max(1,7-v)):s;
/* kraj noći: vraća zvezdice */
function cuDone(win,p){const c=G.cu;let st=0;G.rec=false;
 if(c.k=='week'){st=win?p>=.88&&G.trust>1?3:p>=.7?2:1:0;const w=S.week;if(w.id!=c.id)Object.assign(w,{id:c.id,s:0,st:0});G.rec=G.score>w.s;w.s=Math.max(w.s,G.score);G.coins+=40*Math.max(0,st-w.st);w.st=Math.max(w.st,st);
  if(win&&!w.won.includes(c.rule)){w.won.push(c.rule);G.stamp=c.rule;const z=WPRIZE[w.won.length];if(z&&!S.items.includes(z)){S.items.push(z);G.wz=z}}}
 else{G.coins=0;const n=S.nights.find(x=>x.c==c.id);if(n){G.rec=G.score>n.b;n.b=Math.max(n.b,G.score);if(win)n.w=1}}
 return st}
function cuEnd(){const c=G.cu;if(c.k=='week')return`${V.win?`<div class="stars" role="img" aria-label="${V.st}/3">${[1,2,3].map(i=>star(i<=V.st,i)).join('')}</div>`:''}<div class="big">${G.score}</div>${G.stamp?`<div class="up"><b>${_('Nov pečat','A new stamp')}: ${tr(c.n)}</b>${G.wz?`<br>${_('Posebna nagrada','A special prize')}: ${tr(ITEM[G.wz][0])}, ${tr(ITEM[G.wz][1])}`:''}</div>`:''}`;
 return`<div class="big">${G.score}</div>${c.tg?`<p><b>${G.score>c.tg?_(`Oboreno! Rezultat iz izazova bio je ${c.tg}.`,`Beaten! The score to beat was ${c.tg}.`):_(`Za obaranje: ${c.tg}. Fali još ${c.tg-G.score+1}.`,`To beat: ${c.tg}. ${c.tg-G.score+1} to go.`)}</b></p>`:''}${B('cushare','Pošalji noć drugaru','Send this night to a friend')}`}

/* ---------- prozori ---------- */
const stampHTML=()=>`<div class="stmps">${WEEK.map(w=>{const on=S.week.won.includes(w.k);return`<div class="stmp ${on?'on':''}"><i>${WICO[w.k]}</i><small>${on?tr(w.n):'?'}</small></div>`}).join('')}</div>`;
const wi=p=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const WICO={tri:wi('<circle cx="12" cy="7" r="3"/><circle cx="5.500" cy="16" r="3"/><circle cx="18.500" cy="16" r="3"/>'),magla:wi('<path d="M3 8h12M7 12h14M3 16h13"/>'),brzo:wi('<path d="M13 2 5 13h6l-1 9 8-12h-6z"/>'),samci:wi('<circle cx="12" cy="7" r="4"/><path d="M5 21c0-5 3-7 7-7s7 2 7 7"/>'),budni:wi('<path d="M2 12c4-6 16-6 20 0-4 6-16 6-20 0z"/><circle cx="12" cy="12" r="3"/>'),staklo:wi('<path d="M6 3h12l-2 9a4 4 0 0 1-8 0zM12 16v5M8 21h8M10 6l3 3-2 2"/>'),dvoje:wi('<path d="M4 20c0-8 2-13 8-16 6 3 8 8 8 16l-4-3-4 3-4-3zM9 11h.01M15 11h.01"/>'),naopako:wi('<path d="M7 4v14M3 14l4 4 4-4M17 20V6M13 10l4-4 4 4"/>')};
function weekHTML(){const id=weekId(),W=weekRule(id),st=weekSt(),l=weekLeft(),n=S.week.won.length,nx=Object.keys(WPRIZE).find(k=>!S.items.includes(WPRIZE[k])),c=weekCu(id);
 return`${dioOn()?`<div class="nv ngv shw s-week"><header><h2>${tr(W.n)}</h2><small>${_('Nedeljni izazov, još ','Weekly challenge, ')}${l} ${_(l%10==1?'dan':'dana',l==1?'day left':'days left')}</small></header><div class="shd dst"></div><div class="sheet shs">`:`<div class="sheet wide"><div><small>${_('Nedeljni izazov, još ','Weekly challenge, ')}${l} ${_(l%10==1?'dan':'dana',l==1?'day left':'days left')}</small><h2>${tr(W.n)}</h2></div>`}<div class="wkh"><i>${WICO[W.k]}</i><p>${tr(W.x)}</p></div>
 <div class="wkt">${c.team.map(i=>photo(i)).join('')}</div><small>${_('Isto za sve igrače: osnovne osobine, bez opreme i nivoa.','The same for every player: base stats, no gear, no levels.')}</small>
 <div class="row wks">${`<span class="stars sm" role="img" aria-label="${st}/3">${[1,2,3].map(i=>star(i<=st,i)).join('')}</span>`}<b>${S.week.id==id&&S.week.s?_('Najbolje: ','Best: ')+S.week.s:_('Još bez rezultata','No score yet')}</b></div>
 <h3>${_('Pečati','Stamps')} ${n} / ${WEEK.length}</h3>${stampHTML()}<small>${nx?_(`Sa ${nx} pečata dobijaš: `,`With ${nx} stamps you get: `)+tr(ITEM[WPRIZE[nx]][0])+' ('+tr(ITEM[WPRIZE[nx]][1])+')':_('Obe posebne nagrade su tvoje','Both special prizes are yours')}. ${_('Svaka nova zvezdica: 40 novčića.','Every new star: 40 coins.')}</small>
 <div class="row acts">${B('back','Nazad','Back')}${B('weekgo','Počni noć','Start the night','go')}</div></div>${dioOn()?'</div>':''}`}
const ownInfo=o=>`${_(['mirno','živahno','ludnica'][o.p],['calm','lively','madhouse'][o.p])}, ${o.calls.length} ${_('poziva','calls')}${o.w?', '+_(['','magla','sneg','bez struje','eho'][o.w],['','fog','snow','blackout','echo'][o.w]):''}${o.f?', '+tr(FOE[CFOE[o.f]].n):''}`;
function ownHTML(){return`${dioOn()?`<div class="nv ngv shw s-own"><header><h2>${_('Moje noći','My nights')}</h2></header><div class="shd dst"></div><div class="sheet shs">`:`<div class="sheet wide"><h2>${_('Moje noći','My nights')}</h2>`}<p>${_('Složi noć po svojoj meri i pošalji je. Drugar dobija iste pozive, isto vreme i isti tim, i tvoj rezultat da ga obori.','Build a night the way you like it and send it. Your friend gets the same calls, weather and team, and your score to beat.')}</p>
 <div class="row">${B('mknew','Napravi novu','Build a new one','go')}${B('code','Unesi kod','Enter a code')}</div>
 ${S.nights.length?`<div class="onl">${S.nights.map((x,j)=>{const r=ownRead(x.c);return r?`<div class="on1"><div><b>${tr(TITLES[r.o.t])}</b><small>${x.f?_('Od drugara. ','From a friend. '):''}${ownInfo(r.o)}</small><small>${x.b?_('Najbolje: ','Best: ')+x.b:_('Još nije igrana','Not played yet')}${x.tg?_(', za obaranje: ',', to beat: ')+x.tg:''}</small></div><div class="row"><button class="btn go" data-ow="p${j}">${_('Igraj','Play')}</button><button class="btn" data-ow="s${j}">${_('Pošalji','Send')}</button><button class="btn" data-ow="d${j}">${V.del==j?_('Sigurno?','Sure?'):_('Obriši','Delete')}</button></div></div>`:''}).join('')}</div>`:''}
 ${V.sh?`<div class="est" style="user-select:text;-webkit-user-select:text;overflow-wrap:anywhere">${V.sh}</div>`:''}<div class="row acts">${B('back','Zatvori','Close')}</div></div>${dioOn()?'</div>':''}`}
const mkPool=()=>{const a=pool(true).filter(k=>CODE.includes(k)),b=a.filter(k=>S.known.includes(k));return b.length>7?b:a.filter(k=>pool().includes(k))},mkFoes=()=>CFOE.map((f,i)=>i).filter(i=>!i||past({zmaj:2,ala:5,voz:8,sat:9,kara:11}[CFOE[i]]));
const mkFresh=()=>({seed:Math.random()*1024|0,t:Math.random()*TITLES.length|0,w:0,p:1,f:0,team:ownTeam().slice(0,6),calls:[]});
/* sa 3D-om: maketa gore pokazuje svaki izbor, a dole je po jedna tema */
const MKI={w:wi('<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.600-1.300A4.600 4.600 0 0 1 17 18z"/>'),p:wi('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'),f:wi('<path d="M4 20c0-8 2-13 8-16 6 3 8 8 8 16l-4-3-4 3-4-3zM9 11h.01M15 11h.01"/>'),h:wi('<circle cx="8" cy="8" r="3.500"/><path d="M2 20c0-4 2.500-6 6-6s6 2 6 6M16 5a3.500 3.500 0 0 1 0 6.500M17 14c3 .5 5 2.500 5 6"/>'),c:wi('<path d="M5 3h4l2 5-2.500 1.500a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>')};
function mk3(){const o=V.o,n=o.calls.length,t=V.mt||'w',ch=(k,on,t,x='')=>`<button class="chp ${on?'on':''}" data-mk="${k}" aria-pressed="${!!on}" ${x}>${t}</button>`,wx=CWX[o.w],
 tb=(k,l,s)=>`<button data-mk="m${k}" class="${t==k?'on':''}" aria-pressed="${t==k}">${MKI[k]}<b>${l}</b><small>${s}</small></button>`,WN=[['Vedro','Clear'],['Magla','Fog'],['Sneg','Snow'],['Bez struje','Blackout'],['Eho','Echo']],PN=[['Mirno','Calm'],['Živahno','Lively'],['Ludnica','Madhouse']];
 const body={w:()=>`<div class="chps">${WN.map((t,i)=>ch('w'+i,o.w==i,tr(t))).join('')}</div><p>${wx?tr(WX[wx]):_('Mirno nebo: ništa ti ne smeta','A calm sky: nothing in your way')}.</p>`,
  p:()=>`<div class="chps">${PN.map((t,i)=>ch('p'+i,o.p==i,tr(t))).join('')}</div><p>${_(`Nov poziv na svakih ${Math.round(CGAP[o.p])} sekundi.`,`A new call every ${Math.round(CGAP[o.p])} seconds.`)}</p>`,
  f:()=>`<div class="chps">${mkFoes().map(i=>ch('f'+i,o.f==i,i?tr(FOE[CFOE[i]].n):_('Niko','Nobody'))).join('')}</div><p>${o.f?_('Stiže negde oko sredine noći.','Arrives around the middle of the night.'):_('Samo obični pozivi.','Ordinary calls only.')}</p>`,
  h:()=>`<div class="chps">${ownTeam().map(i=>ch('h'+i,o.team.includes(i),photo(i)+nm(i))).join('')}</div>`,
  c:()=>`<div class="row mkc"><p>${_(`Izaberi od ${OWNMIN} do ${OWNMAX} poziva.`,`Pick ${OWNMIN} to ${OWNMAX} calls.`)}</p><button class="btn" data-mk="r">${_('Nasumično','Random')}</button>${n?`<button class="btn" data-mk="x">${_('Isprazni','Clear')}</button>`:''}</div><div class="chps">${mkPool().map(k=>ch('c'+k,o.calls.includes(k),`${o.calls.includes(k)?`<i>${o.calls.indexOf(k)+1}</i>`:''}${tr(CALL[k].x[0])}`)).join('')}</div>`}[t]();
 return`<div class="nv ngv shw s-mk"><header><h2>${tr(TITLES[o.t])}</h2><button class="btn mkn" data-mk="t">${_('Drugo ime','Other name')}</button></header><div class="shd dst"></div><div class="sheet shs"><div class="mkt" role="group" aria-label="${_('Šta biraš','What to choose')}">${tb('w',_('Vreme','Weather'),tr(WN[o.w]))}${tb('p',_('Tempo','Pace'),tr(PN[o.p]))}${mkFoes().length>1?tb('f',_('Protivnik','Foe'),o.f?_('Da','Yes'):_('Niko','Nobody')):''}${tb('h',_('Tim','Team'),o.team.length+' / 6')}${tb('c',_('Pozivi','Calls'),n+' / '+OWNMAX)}</div>
 <div class="mkb">${body}</div><div class="row acts">${B('back','Nazad','Back')}${ownOk(o)?`<button class="btn go" data-a="mkgo">${_('Sačuvaj i igraj','Save and play')}</button>`:`<button class="btn go" data-mk="m${o.team.length<3?'h':'c'}">${o.team.length<3?_('Treba bar troje','At least three people'):_(`Izaberi još ${OWNMIN-n}`,`Pick ${OWNMIN-n} more`)}</button>`}</div></div></div>`}
function mkHTML(){if(dioOn())return mk3();const o=V.o,n=o.calls.length,ch=(k,on,t,x='')=>`<button class="chp ${on?'on':''}" data-mk="${k}" aria-pressed="${!!on}" ${x}>${t}</button>`,sg=(h,a)=>`<h3>${h}</h3><div class="chps">${a}</div>`;
 return`<div class="sheet wide mk"><div class="row" style="justify-content:space-between;align-items:center"><div><small>${_('Nova noć','A new night')}</small><h2>${tr(TITLES[o.t])}</h2></div><button class="btn" data-mk="t" style="flex:none">${_('Drugo ime','Other name')}</button></div>
 ${sg(_('Vreme','Weather'),[['Vedro','Clear'],['Magla','Fog'],['Sneg','Snow'],['Bez struje','Blackout'],['Eho','Echo']].map((t,i)=>ch('w'+i,o.w==i,tr(t))).join(''))}
 ${sg(_('Tempo','Pace'),[['Mirno','Calm'],['Živahno','Lively'],['Ludnica','Madhouse']].map((t,i)=>ch('p'+i,o.p==i,tr(t))).join(''))}
 ${mkFoes().length>1?sg(_('Protivnik','Major foe'),mkFoes().map(i=>ch('f'+i,o.f==i,i?tr(FOE[CFOE[i]].n):_('Niko','Nobody'))).join('')):''}
 ${sg(_('Ko radi','Who works')+` ${o.team.length} / 6`,ownTeam().map(i=>ch('h'+i,o.team.includes(i),photo(i)+nm(i))).join(''))}
 <div class="row mkc"><h3>${_('Pozivi','Calls')} ${n} / ${OWNMAX}</h3><button class="btn" data-mk="r">${_('Nasumično','Random')}</button>${n?`<button class="btn" data-mk="x">${_('Isprazni','Clear')}</button>`:''}</div>
 <div class="chps">${mkPool().map(k=>ch('c'+k,o.calls.includes(k),`${o.calls.includes(k)?`<i>${o.calls.indexOf(k)+1}</i>`:''}${tr(CALL[k].x[0])}`)).join('')}</div>
 ${V.msg?`<p role="alert"><b>${V.msg}</b></p>`:''}<div class="row">${B('back','Nazad','Back')}<button class="btn go" data-a="mkgo" ${ownOk(o)?'':'disabled'}>${n<OWNMIN?_(`Izaberi još ${OWNMIN-n}`,`Pick ${OWNMIN-n} more`):o.team.length<3?_('Treba bar troje','At least three people'):_('Sačuvaj i igraj','Save and play')}</button></div></div>`}
function mkDo(d){const o=V.o,k=d[0],v=d.slice(1),y=v&&k!='m'?ov.querySelector?.('.mkb')?.scrollTop:0;let msg='';if(k=='m')V.mt=v;else if(k=='t')o.t=(o.t+1)%TITLES.length;else if(k=='w')o.w=+v;else if(k=='p')o.p=+v;else if(k=='f')o.f=+v;
 else if(k=='h'){if(o.team.includes(v))o.team=o.team.filter(i=>i!=v);else if(o.team.length<6)o.team=IDS.filter(i=>o.team.includes(i)||i==v);else msg=_('Najviše šestoro. Prvo skini nekoga.','Six at most. Take somebody off first.')}
 else if(k=='c'){if(o.calls.includes(v))o.calls=o.calls.filter(i=>i!=v);else if(o.calls.length<OWNMAX)o.calls.push(v);else msg=_('Najviše dvanaest poziva.','Twelve calls at most.')}
 else if(k=='r')o.calls=shuffle(mkPool()).slice(0,10);else if(k=='x')o.calls=[];beep(420,.04);if(msg)toast(msg);show();if(y)ov.querySelector('.mkb').scrollTop=y}
const codeHTML=()=>`<div class="sheet"><h2>${_('Unesi kod','Enter a code')}</h2><p>${_('Nalepi kod ili celu poruku od drugara.','Paste the code, or the whole message from your friend.')}</p><textarea id="cin" rows="4" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="${_('Kod noći','Night code')}" placeholder="TM1...">${V.tx||''}</textarea>${V.err?`<p role="alert"><b>${_('Ovaj kod ne valja. Proveri da li je cela poruka tu.','This code doesn’t work. Check that you have the whole message.')}</b></p>`:''}<div class="row">${B('back','Nazad','Back')}${B('codego','Igraj','Play','go')}</div></div>`;
function codeGo(){const t=$('#cin')?.value||'',r=ownRead(t);if(!r){beep(150,.2);return show({...V,err:1,tx:t.replace(/[<&"]/g,'')})}start(2,ownKeep(r.o,1,r.tg))}
const ownText=(o,s)=>_(`Odd Hours, noćna smena „${TITLES[o.t][0]}“.${s?` Moj rezultat: ${s}. Obori ga!`:''} U igri: Posebne noći, Moje noći, Unesi kod. `,`Odd Hours night shift, “${TITLES[o.t][1]}”.${s?` My score: ${s}. Beat it!`:''} In the game: Special nights, My nights, Enter a code. `)+ownCode(o,s);
async function ownSend(id){const r=ownRead(id);if(!r)return;const t=ownText(r.o,S.nights.find(x=>x.c==id)?.b||0),q=await sendText(t);if(q==2)toast(_('Poruka sa kodom je kopirana','The message with the code is copied'));else if(q<0){prev.push(V);show({t:'own',sh:t})}}
function owDo(d){const j=+d.slice(1),x=S.nights[j];if(!x)return;if(d[0]=='p')start(2,x.c);else if(d[0]=='s')ownSend(x.c);else if(V.del==j){S.nights.splice(j,1);save();show({t:'own'})}else show({t:'own',del:j})}
/* ulazi u prozoru sa posebnim noćima */
const cuRows=()=>`${weekOn()?`<button class="btn night" data-a="week"><b>${_('Nedeljni izazov','Weekly challenge')}${weekNew()?` <i class="nw">${_('novo','new')}</i>`:''}</b><small>${tr(weekRule(weekId()).n)}. ${tr(weekRule(weekId()).x)}</small></button>`:''}${ownOn()?`<button class="btn night" data-a="own"><b>${_('Napravi svoju noć','Build your own night')}</b><small>${_('Izaberi pozive, vreme i protivnika, pa pošalji kod drugaru.','Pick the calls, weather and foe, then send a friend the code.')}</small></button>`:''}`;
const OVIEW={week:weekHTML,own:ownHTML,mk:mkHTML,code:codeHTML};
const OACT={week:()=>sub('week'),weekgo:()=>start(2,weekId()),own:()=>sub('own'),mknew(){prev.push(V);show({t:'mk',o:mkFresh()})},mkgo(){if(ownOk(V.o))start(2,ownKeep(V.o))},code:()=>sub('code'),codego:codeGo,cushare:()=>ownSend(G.cu.id)};
