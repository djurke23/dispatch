// Pravila, prikaz, zvuk i čuvanje / rules, rendering, sound and saving
const $=q=>document.querySelector(q),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pickR=a=>a[Math.random()*a.length|0];

/* ---------- čuvanje ---------- */
const KEY='tmurovac1';
const fresh=()=>({lang:'en',en1:1,cast:2,pm:{},loy:50,kv:0,lv:0,best:0,wave:0,echo:0,pair:{},tr:{},pows:0,cri:[0,0,0],clash:0,tels:0,mem:{},run:null,film:{},...PREF,duels:0,ace:0,jams:0,hacks:0,slow:false,tut:0,tips:{},scn:{},gone:{},part:{},plea:{},off:{},came:[],end:'',ends:[],van:[],sea:0,bond:Object.fromEntries(ALL.map(i=>[i,50])),stars:Array(LEVEL.length).fill(0),known:[],duos:[],mute:false,nomusic:false,nobuzz:false,coins:0,base:{centrala:0,garaza:0,ambulanta:0,kuhinja:0},items:[],eq:{},tal:{},me:{xp:0,l:1,sk:[0,0,0]},sv:0,issue:0,shop:{n:0,seen:-1,it:[],sold:[],re:0,sur:0,tk:0,td:0,rel:0,last:'',met:0,win:0},night:[],trin:[],paid:[],ev:[],chat:{who:[],k:{}},cat:0,flags:{},decs:{},solved:{},ach:[],radio:0,daily:{},dailies:0,h:Object.fromEntries(ALL.map(i=>[i,{st:[...HERO[i].st],xp:0,l:1,pts:0}]))});
/* stari tim (pre slika) predaje svoje iskustvo novom */
const OLD={mile:['todorac',10],ceca:['promaja',10],stana:['roga',11],goca:['ajvar',11],senka:['drekavka',10],ognjen:['moruna',10],zora:['mrak',12],kosta:['kvar',12],vule:['vule',13]};
function load(o){const f=fresh(),s=Object.assign(fresh(),o),old=o.h&&o.cast!=2;
 if(old){for(const k in OLD){const a=o.h[k],[i,b]=OLD[k];if(a)Object.assign(f.h[i],{xp:a.xp,l:a.l,pts:a.pts+a.st.reduce((x,y)=>x+y,0)-b})}s.eq={};s.duos=[];s.daily={};s.cast=2;s.h=f.h}
 else s.h=Object.assign(f.h,o.h||{});for(const i of ALL){const a=s.h[i].st;while(a.length<STAT.length)a.push(HERO[i].st[a.length])}/* peta osobina za stare igrače */if(!o.me){s.me=f.me;meUp(Object.values(o.solved||{}).reduce((a,b)=>a+b,0),s.me)}s.shop=Object.assign(f.shop,o.shop||{});s.base=Object.assign(f.base,o.base||{});s.bond=Object.assign(f.bond,o.bond||{});s.stars=f.stars.map((_,i)=>(o.stars||[])[i]||0);if(s.stars[2]&&s.lv<3)s.lv=3;/* ko je završio prvo poglavlje, otključava drugo */if(s.stars[9]&&s.lv<10)s.lv=10;if(!o.en1)s.lang='en';oldPref(s,o);if(!o.mem)s.mem=memFrom(o.solved);if(!goodRun(s.run))s.run=null;/* ko je već igrao, ne treba mu uvod */if(!o.tips&&s.stars[0]){s.tut=1;for(const k in TIP)s.tips[k]=1}return s}
/* tvoj nivo: iskustvo donose rešeni pozivi i preživljene smene */
const MEMAX=10;function meUp(n,m=S.me){m.xp+=n;while(m.l<MEMAX&&m.xp>=m.l*10){m.xp-=m.l*10;m.l++}}
const parse=t=>{try{const o=JSON.parse(t);return o&&typeof o=='object'?o:null}catch(e){return null}};
let S=fresh();try{S=load(parse(localStorage.getItem(KEY))||{})}catch(e){}
/* Bezimeni posle svoje misije dobija ime */
const nameTag=()=>Object.assign(HERO.bezimeni,S.pm.bezimeni?{n:['Stojan','Stojan'],s:['Stojan','Stojan']}:{n:['Bezimeni','The Nameless'],s:['Bezimeni','Nameless']});nameTag();
/* U aplikaciji se napredak čuva i u trajnoj memoriji telefona (Preferences), jer iOS sme da obriše localStorage.
   Dok se trajna kopija ne pročita (kept), u nju se ne piše, da prazan početak ne bi prešao preko pravog napretka. */
let kept=false;
const keep=t=>native('Preferences')?.nativePromise('Preferences','set',{key:KEY,value:t}).catch(()=>{});
const save=()=>{if(real)return;/* vežba se ne čuva */if(G)S.run=snapRun();S.sv=Date.now();const t=JSON.stringify(S);try{localStorage.setItem(KEY,t)}catch(e){}if(kept)keep(t)};
async function restore(){const C=native('Preferences');if(!C)return;
 try{const o=parse((await C.nativePromise('Preferences','get',{key:KEY}))?.value);kept=true;if(o&&(o.sv||0)>(S.sv||0)&&!G){S=load(o);nameTag();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(V.t=='menu')show()}else keep(JSON.stringify(S))}catch(e){}}
const _=(sr,en)=>S.lang=='en'?en:sr,tr=a=>a[S.lang=='en'?1:0],nm=i=>tr(HERO[i].s||HERO[i].n);
let G=null,V={t:'menu'},prev=[],speed=1,sel=[];
const IP=['M3 7h2V4h2v3h6V4h2v3h2v4h-2v3h-2v-3H7v3H5v-3H3z','M10 1 3 11h5l-1 7 8-10h-5l2-7z','M2 3h16v10H9l-5 5v-5H2z','M2 3c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z','M10 18 2.500 10.500C-1 6 4.500.500 10 5.500 15.500.500 21 6 17.500 10.500z'];
const icon=i=>`<svg class="ic" viewBox="0 0 20 20" fill="currentColor" role="img" aria-label="${tr(STAT[i])}"><path d="${IP[i]}"/></svg>`;

/* ---------- seme za dnevnu smenu ---------- */
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
function rng(str){let a=2166136261;for(const c of str)a=Math.imul(a^c.charCodeAt(0),16777619);return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- pravila ---------- */
const daily=()=>G&&G.mode==2,up=i=>!daily()&&S.pm[i],tal=(i,n)=>!daily()&&S.tal[i]===n,loyal=d=>S.loy=clamp(S.loy+d,0,100),item=i=>daily()?null:S.eq[i],mst=i=>!daily()&&S.h[i].l>=MLVL,on=i=>mst(i)&&G?.team.includes(i),me=k=>daily()?0:S.me.sk[k];
const base=i=>daily()?HERO[i].st:S.h[i].st;
const eff=i=>base(i).map((v,k)=>Math.max(0,v+(item(i)&&ITEM[item(i)][3]===k?2:0)+(i=='todorac'&&k==0&&up(i)?2:0)+(G?.h[i]?.beast?BEAST[k]:0)+(k==0&&G?.h[i]?.buff||0)));
const extra=()=>G.mode==1?Math.floor((G.wave-1)/2):G.mode==3?G.lvl:G.mode==0?LEVEL[G.lvl].x:0;
const helped=k=>G.mode==0&&HELP[k]&&S.flags[HELP[k][0]]>0;
function need(c){const h=(helped(c.k)?2:0)-(c.echo?1:0)+(c.tel?.out&&c.tel.lie==1?2:0);return CALL[c.k].req.map(v=>v?Math.max(1,v+extra()-h):0)}
const late=()=>G.t/G.dur>.75,moon=()=>G.t/G.dur>.42&&G.t/G.dur<.58,sour=()=>G.h.kvar&&!up('kvar')&&G.h.kvar.mood<30;
/* Suvi Zaton: more je napolju do pred zoru, a onda se vraća */
const seaside=()=>!!G&&!G.mode&&G.lvl>=SEA,ebb=()=>G.t/G.dur>.8,unlocked=l=>l<SEA?l<=S.lv:S.stars[9]>0&&(l==SEA||S.stars[l-1]>0),seaNext=()=>{for(let l=SEA;l<=SEAEND;l++)if(unlocked(l)&&!S.stars[l])return l;return 0};
const local=(i,loc)=>(bed(loc)&&on('dubina')?1:0)+(i=='dubina'&&bed(loc)?up(i)?3:2:0)+(i=='moruna'?(NEAR.includes(loc)?up(i)?3:2:FAR.includes(loc)&&!up(i)&&!mst(i)?-1:0)+(mst(i)?1:0):i=='ajvar'&&late()&&!mst(i)?-1:0);
function force(team,loc){const s=seats(team).add;for(const i of team)eff(i).forEach((v,k)=>s[k]+=Math.max(0,v-(G.h[i].hurt?1:0)+local(i,loc)));return s}
/* šta moći i mane trenutno rade na ovom pozivu */
function traits(c,t){const C=CALL[c.k],r=[],add=(sr,en,v=0)=>r.push({x:[sr,en],v});
 if(t.includes('drekavka')&&C.req[0]){const v=up('drekavka')?18:12;add(`Drekavkin krik ruši prepreke: +${v}%.`,`Drekavka’s scream clears the way: +${v}%.`,v)};
 if(t.includes('roga')&&C.loc=='skola')up('roga')?add('Deca obožavaju Baba Rogu: +10%.','The children adore Baba Roga: +10%.',10):add('Deca beže od Baba Roge: -15%.','The children run from Baba Roga: -15%.',-15);
 for(const n of seats(t).notes)r.push({x:n,v:0});
 {const q=SOFT[c.k],b=bestPair(t),w=[...t].sort((a,b)=>runOf(b)-runOf(a))[0];if(q&&force(t,C.loc)[q[0]]>softMax(c))r.push({x:softTx(c).map(x=>x+' -25%.'),v:-25});for(const i of t){const z=TABU[c.k]?.[i];if(z)add(`${z[0]}: -20%.`,`${z[1]}: -20%.`,-20)}
  if(t.some(i=>G.h[i]?.beast)&&C.req[2])add('Zver ne ume da razgovara: -15%.','The beast is no use in a conversation: -15%.',-15);
  if(w&&RUN(runOf(w)))add(`${HERO[w].n[0]} je u naletu: +${RUN(runOf(w))}%.`,`${HERO[w].n[1]} is on a streak: +${RUN(runOf(w))}%.`,RUN(runOf(w)));
  if(b)add(`${HERO[b[0]].n[0]} i ${HERO[b[1]].n[0]} se razumeju bez reči: +${PAIRV[b[2]]}%.`,`${HERO[b[0]].n[1]} and ${HERO[b[1]].n[1]} understand each other without words: +${PAIRV[b[2]]}%.`,PAIRV[b[2]])}
 if(t.includes('kvar')&&sour())add('Dr Kvar je loše volje i sabotira: -25%.','Dr Breakdown is in a foul mood and sabotages: -25%.',-25);
 if(t.includes('moruna')&&NEAR.includes(C.loc))add('Moruna je u svom elementu.','Moruna is in her element.');
 if(t.includes('moruna')&&!up('moruna')&&!mst('moruna')&&FAR.includes(C.loc))add('Moruna se suši daleko od reke.','Moruna dries out far from the river.');
 const T=(i,n,ok,v)=>t.includes(i)&&tal(i,n)&&ok&&add(`${TAL[i][n][0][0]}: +${v}%.`,`${TAL[i][n][0][1]}: +${v}%.`,v);
 T('todorac',0,t.length==1,12);T('promaja',1,C.req[1],10);T('roga',1,C.req[3],10);T('ajvar',1,G.t/G.dur<.5,12);T('drekavka',0,C.req[2],12);T('drekavka',1,BOSS.test(c.k)||c.echo,15);
 if(t.includes('soljana')&&C.req[4]){const v=up('soljana')?18:12;add(`Uz Soljanu se niko ne boji: +${v}%.`,`Nobody is afraid beside Saltina: +${v}%.`,v)}
 if(t.includes('dubina')&&bed(C.loc))add('Barba Dubina je na svom terenu.','Old Man Fathom is on home ground.');
 if(bed(C.loc)&&ebb()&&!BOSS.test(c.k)&&!(t.includes('dubina')&&tal('dubina',0)))add('More se vraća, požurite: -10%.','The sea is coming back, hurry: -10%.',-10);
 T('osma',0,C.req[3],12);T('dubina',0,ebb(),10);T('dubina',1,BOSS.test(c.k),12);T('soljana',1,G.t/G.dur>=.5,12);T('moruna',0,G.wx,10);T('mrak',0,S.known.includes(c.k),10);T('bezimeni',1,t.length>1,5*(t.length-1));T('vule',0,t.length>2,12);
 if(!daily()){const b=t.filter(i=>bond(i)>=TRUSTS);if(b.length)add(`${b.map(i=>nm(i)).join(', ')}: veruje ti, +${3*b.length}%.`,`${b.map(i=>nm(i)).join(', ')}: trusts you, +${3*b.length}%.`,3*b.length)}
 if(!daily()&&memL(C.loc)>1)add('Ovde ti veruju: +3%.','They trust you here: +3%.',3);
 if(BOSS.test(c.k)&&c.s=='wait')add('Veliki protivnik: pravu šansu pravi tek obračun.','A major foe: only the showdown makes the real odds.');
 if(t.includes('ajvar')&&late())mst('ajvar')?add('Gospodar pred zoru: +12%.','Lord Before Dawn: +12%.',12):add('Grof Ajvar slabi pred zoru.','Count Ajvar fades before dawn.');
 if(t.includes('vule')&&mst('vule')&&moon())add('Mesec je naš: +15%.','The Moon Is Ours: +15%.',15);
 return r}
const duosOf=t=>DUO.filter(d=>t.includes(d[0])&&t.includes(d[1]));
function chance(c,team){const r=need(c),f=force(team,CALL[c.k].loc),sum=r.reduce((a,b)=>a+b),fit=r.reduce((a,b,k)=>a+Math.min(b,f[k]),0)/sum;
 const big=BOSS.test(c.k);/* veliki protivnik: ni savršen tim nema više od 76% bez moći i obračuna */
 return Math.round(clamp((big?76:100)*fit**1.6+duosOf(team).reduce((a,d)=>a+d[2],0)+G.mods.luck+(c.bonus||0)+(c.aid||0)+traits(c,team).reduce((a,x)=>a+x.v,0)+(team.some(i=>item(i)=='potkova')?6:0),4,big?94:98))}
/* šansa kad u odluci na terenu izabereš potez j */
function optP(c,j){const[,k,n]=CALL[c.k].ch[j],ok=force(c.team,CALL[c.k].loc)[k]>=n+extra();return ok?BOSS.test(c.k)?Math.min(94,chance(c,c.team)+15):100:risk(c)}
const can=i=>G.h[i].s=='ready'&&!G.h[i].no;
/* u kombiju za more ima pet mesta; ko nije izabran, ulazi po poverenju */
const riders=()=>{const c=crew(),v=(S.van||[]).filter(i=>c.includes(i)).slice(0,SEATS);return[...v,...c.filter(i=>!v.includes(i)).sort((a,b)=>bond(b)-bond(a))].slice(0,Math.max(v.length,Math.min(SEATS,c.length)))};
function squad(mode,lvl){if(mode==2)return IDS.slice(0,6);if(!mode&&lvl>=SEA)return[...riders(),...SEAIDS.slice(0,LEVEL[lvl].sea)];let a=IDS.slice(0,mode?6+(S.lv>=3)+(S.lv>=5)+(S.lv>=7):LEVEL[lvl].team);if(S.flags.vuk>0&&(mode||lvl>2))a.push('vule');a=a.filter(i=>!S.gone[i]||!mode&&lvl<S.gone[i]);if(!mode)a=a.filter(i=>S.off[i]!=lvl||S.stars[lvl]);return S.kv&&(mode||lvl==9)?a.filter(i=>i!='kvar'):a}
function newGame(mode,lvl){if(!mode&&lvl==9){S.kv=S.pm.kvar||S.loy>=60?0:S.loy>=30?1:2;S.flags.kvarok=S.kv?-1:1}
 const b=mode==2?{centrala:0,garaza:0,ambulanta:0,kuhinja:0}:S.base,L=LEVEL[lvl];
 G={v:3,mode,lvl,wave:1,t:0,trust:5,score:0,coins:0,ok:0,bad:0,n:1,calls:[],queue:[],team:squad(mode,lvl),h:{},wx:'',mods:{rest:1-.1*b.kuhinja,go:1-.1*b.garaza,wait:1+.1*b.centrala+(!mode&&S.flags.istina?.1:0),luck:0,heal:1+.33*b.ambulanta,mood:1+.3*b.kuhinja}};
 G.charm=mode!=2?[...S.night]:[];G.shield=gate();if(mode!=2){const[a,p,c]=S.me.sk,m=G.mods;m.wait+=.08*Math.min(a,2);m.luck+=p?2:0;m.rest-=c?.08:0;if(c>1){m.heal*=1.2;m.mood*=1.2}G.miss=a>2?1:0;G.again=Math.max(0,p-1)}
 for(const i of G.team)G.h[i]={s:'ready',t:0,T:1,hurt:0,mood:85,no:0};
 if(mode!=2){const d=DIFF[S.diff]||DIFF[1];G.mods.wait*=d.wait;G.mods.luck+=d.luck}
 for(const k of G.charm)CHARM[k]?.[3](G.mods,G);if(seaside())S.sea=Math.max(S.sea,L.sea);if(on('osma'))G.mods.wait+=.1;
 if(mode==1)waveQ();
 else if(mode==3)crisisQ(lvl);
 else if(mode==2){G.day=today();const r=rng(G.day);G.queue=shuffle(pool(true),r).slice(0,14).map((k,i)=>({at:2+i*7,k,mini:!CALL[k].ch&&r()<.3,roll:r()*100}));G.wx=['','magla','sneg','struja'][r()*4|0];G.dur=2+14*7+14}
 else{const l=typeof L.list=='function'?L.list(S.flags):L.list;G.queue=l.map((k,i)=>({at:2+i*L.gap,k}));G.dur=2+l.length*L.gap+14;G.wx=L.w||'';
  if(lvl>2)G.off=G.dur*(.3+Math.random()*.3);applyDec();if(lvl==9&&S.kv==2)G.queue.push({at:G.dur*.35,k:'kvar1'})}
 if(mode!=2&&S.cat==2)G.mods.mood*=1.15;
 W3?.view?.home();
 if(!mode&&lvl>0)G.evt=G.dur*(.22+Math.random()*.5);
 if(mode==1||!mode&&lvl>3)G.rash=G.dur*(.3+Math.random()*.4);
 if(!mode&&lvl>2)tieClash(.65);if(mode!=2&&mode!=3&&(mode||lvl>0))mission();
 clearMap();sig=''}
/* jedna lična misija po smeni ili talasu, za lika od drugog nivoa */
function mission(){const f=G.team.filter(i=>atSea('p_'+i)==seaside()&&(S.h[i].l>1||bond(i)>=TRUSTS)&&!S.pm[i]&&(S.lv>=3||!NEWLOC.includes(CALL['p_'+i].loc)));if(f.length)G.queue.push({at:G.dur*.45,k:'p_'+pickR(f)})}
const gate=()=>(on('bezimeni')?1:0)+(G.charm.includes('sijalica')?1:0);
function applyDec(){if(!G.mode&&S.flags.potpis&&G.lvl>=CUTAT&&G.lvl<LAST)G.trust=4;if(G.mode||G.lvl<8||G.lvl>9)return;G.shield=gate()+(S.flags.posten?1:0);G.trust=S.flags.mito?4:5}
const pool=all=>Object.keys(CALL).filter(k=>!BOSS.test(k)&&!own(k)&&!atSea(k)&&k!='vukbes'&&k!='porez'&&(all||S.lv>=10||!CH2.includes(k))&&(all||S.lv>=3||!NEWLOC.includes(CALL[k].loc)));
function waveQ(){const w=G.wave,gap=Math.max(4.5,10.5-w*.8),n=Math.min(16,6+w);let bag=[];const p=pool().filter(k=>CALL[k].n<=(w<2?2:3));G.queue=[];
 for(let i=0;i<n;i++){if(!bag.length)bag=shuffle(p);G.queue.push({at:2+i*gap,k:bag.pop()})}
 if(w%3==0)G.queue.push({at:4+n*gap,k:(l=>l[(w/3-1)%l.length])(['zmaj1','ala1','voz1',...S.stars[11]?['kara1']:[],...S.stars[LAST]?['obrad1']:[]])});
 if(w>2)tieClash(.45);G.t=0;G.jams=0;G.ch={};G.trn=0;if(w>1)G.rash=1e9;G.dur=n*gap+14;G.evt=w>1?G.dur*(.2+Math.random()*.5):0;if(w>1)mission();if(w>1)G.rash=G.dur*(.3+Math.random()*.5);G.wx=w>1&&Math.random()<.6?pickR(S.lv>=10?['magla','sneg','struja','eho']:['magla','sneg','struja']):'';G.off=w>2?G.dur*(.3+Math.random()*.3):0}
function spawn(q){const k=q.k,C=CALL[k];if(G.calls.some(c=>CALL[c.k].loc==C.loc)||!pairFree(q))return false;
 const w=(own(k)?60:C.n>2?34:G.mode==3?25:28)*G.mods.wait*memWait(C.loc)*(G.mode==1?Math.max(.6,1-G.wave*.04):1);
 G.calls.push({id:G.n++,k,echo:q.echo,jam:q.jam,vs:q.vs,s:'wait',t:w,T:w,team:[],roll:q.roll,tel:telFor(k,q),mini:q.mini??(!C.ch&&(G.mode||G.lvl>0)&&Math.random()<.3)});{const c=G.calls.at(-1),o=mate(c);if(o)c.t=c.T=o.t=o.T=Math.max(c.t,o.t)}if(V.t==''&&(PIC(k)&&(k.endsWith('1')||PIC(k)=='rak')||k=='kvar1')){const id=G.n-1;playFilm(foeOf(k),ok=>{if(ok){hold(8);toast(_('Ljudi su sklonjeni: pozivi čekaju duže','People are safe: the calls will wait longer'))}show({t:'boss',id})})}ring();buzz('ring');return true}
function hero(i,s,T){Object.assign(G.h[i],{s,t:T,T})}
function mood(i,d){const h=G.h[i];h.mood=clamp(h.mood+(i=='todorac'&&d<0&&!up(i)?d*1.5:d),0,100);if(h.mood<18)h.no=1;else if(h.mood>42)h.no=0}
const restT=(i,x=1)=>11*x*G.mods.rest*(G.h[i].daze?1.5:1)*(G.h[i].tea?.7:1)*(item(i)=='termos'?.7:1)*(i=='osma'?up(i)?.3:.5:1)*(i=='soljana'&&G.h[i].wet&&!up(i)?2:1);
function dispatch(c,team){clashPick(c);const L=LOC[CALL[c.k].loc],d=Math.hypot(L[0]-HQ[0],L[1]-HQ[1]),go=(2.5+d/95)*G.mods.go*(team.includes('promaja')?up('promaja')?.4:.5:1)*(team.includes('bezimeni')?up('bezimeni')?1.1:1.4:1)*(team.includes('vule')&&tal('vule',1)?.7:1)*(on('promaja')?.8:1)*(team.some(i=>item(i)=='sat')?.75:1)*(G.wx=='sneg'?1.4:1),soft=team.includes('todorac')&&tal('todorac',1)?.5:1;
 Object.assign(c,{s:'go',t:go,T:go,team,go});for(const i of team){hero(i,'out',99);mood(i,-17*soft*(item(i)=='naus'?.5:1)*(1.12-.04*eff(i)[4])*(!daily()&&bond(i)<=WARY?1.35:1)*(G.wx=='jugo'?1.35:1)*(on('soljana')?.7:1))}beep(440,.08);
 aided(c,team);
 if(team.includes('mrak')){const w=G.calls.filter(x=>x.s=='wait').sort((a,b)=>a.t-b.t).slice(0,tal('mrak',1)?2:1);if(!up('mrak')&&Math.random()<.2)toast(_('Mrakova senka je otišla svojim poslom','Murk’s shadow wandered off'));else if(w.length){for(const x of w){x.t+=up('mrak')?20:12;x.T=Math.max(x.T,x.t)}toast(_('Senka smiruje poziv: ','The shadow is calming: ')+w.map(x=>tr(CALL[x.k].x[0])).join(', '))}}}
/* posledice noćnih događaja */
const all=d=>G.team.forEach(i=>mood(i,d)),trustUp=()=>G.trust=Math.min(5,G.trust+1);
const hold=(s,n=99)=>G.calls.filter(c=>c.s=='wait').sort((a,b)=>a.t-b.t).slice(0,n).forEach(c=>{c.t=Math.max(4,c.t+s);c.T=Math.max(c.T,c.t)});
const wake=()=>G.team.forEach(i=>{if(G.h[i].s=='rest')hero(i,'ready',0)});
/* prvo događaji koje igrač nije video; govornik mora da bude u centrali */
function pickEvt(){const f=Object.keys(EVT).filter(k=>{const e=EVT[k];return!!e.sea==seaside()&&(!e.if||e.if())&&(NPC[e.who]||G.h[e.who]&&/ready|rest/.test(G.h[e.who].s))}),n=f.filter(k=>!S.ev.includes(k)),g=f.filter(k=>k!=S.lastEv);const k=pickR(n.length?n:g.length?g:f);if(k){S.lastEv=k;if(!S.ev.includes(k))S.ev.push(k)}return k}
function doEvt(k,j){const o=EVT[k].o[j];if(S.coins<o[2])return null;S.coins-=o[2];const r=o[3]();G.did={k,r};save();return r}
function hitTrust(){if(G.shield){G.shield--;if(on('bezimeni'))power('bezimeni');toast(_('Grad ti prašta ovu grešku','The town forgives this one'));return}G.mode==3?cityBy(-17-3*G.lvl):G.trust=Math.max(0,G.trust-1)}
function step(dt){if(!G||G.over||G.prac)return;G.t+=dt;if(G.tut&&G.n>1){/* dok traje uvod, ostali pozivi čekaju */G.dur+=dt;for(const q of G.queue)q.at+=dt}
 moonTick(dt);rashTry();if(G.mode==3)cityBy(-dt*(.38+.08*G.lvl)*G.calls.filter(c=>c.s=='wait').length);
 for(const q of[...G.queue])if(q.at<=G.t&&spawn(q))G.queue.splice(G.queue.indexOf(q),1);
 if(!G.calls.length&&G.queue.length&&G.queue[0].at>G.t+4&&G.t>3&&G.mode!=2)G.queue.forEach(q=>q.at-=dt*2);
 for(const c of[...G.calls]){if(!G.calls.includes(c))continue;c.t-=dt;/* poslednjih 10% čekanja je Osmin dodatak */if(c.s=='wait'&&c.t<c.T*.09&&on('osma'))power('osma');if(c.t>0)continue;const C=CALL[c.k];if(c.tel?.lie==2&&c.s=='go'){prankHit(c);continue}if(c.tel?.lie==2&&c.s=='wait'){drop(c);toast(_('Na vezi više nema nikoga. Bila je šala.','Nobody on the line any more. It was a prank.'));if((V.t=='call'||V.t=='tel')&&V.id==c.id)close();continue}
  if(c.s=='wait'&&!G.cry&&on('drekavka')&&!own(c.k)){G.cry=1;c.t=c.T=15;{const o=mate(c);if(o)o.t=o.T=15}power('drekavka');toast(_('Krik za ceo grad: poziv čeka još malo','A Scream for the Whole Town: the call holds on'));beep(880,.3);continue}
  if(c.s=='wait'){const o=mate(c);if(o)pass(c,o);drop(c);jot(0,c.k,[],-1);if(!own(c.k))memo(c.k,0);toast(_('Niko nije stigao: ','Nobody came: ')+tr(C.x[0]));if(!own(c.k)){G.bad++;if(G.miss){G.miss=0;toast(_('Miran glas: grad ti ovo ne zamera','Calm Voice: the town lets this one go'))}else hitTrust();echo(c)}if(!G.mode&&TRACK.includes(c.k))remember(c.k,-1);chain(c.k);beep(170,.3);if((V.t=='call'||V.t=='tel')&&V.id==c.id)close()}
  else if(c.s=='go'){c.s='work';c.t=c.T=5}
  else if(c.s=='work'){if(BOSS.test(c.k)&&!c.duel){c.duel=1;c.s='duel';c.t=c.T=20;toast(tr(FOE[foeOf(c.k)].n)+': '+_('obračun može da počne','the showdown is on'));beep(196,.3);beep(147,.45,.2)}else if(HACK[c.k]&&!c.asked){c.asked=1;c.s='hack';c.t=c.T=16;beep(740,.1);beep(990,.1,.15)}else if((C.ch||c.mini||starOf(c))&&!c.asked){c.asked=1;c.s=C.ch||starOf(c)?'ask':'mini';c.t=c.T=14;beep(740,.1);beep(740,.1,.15)}else{const j=trouble(c)&&Math.random()<.45;if(j&&foreseen(c))power('mrak');if(!(j&&!foreseen(c)&&jamStart(c)))ready(c)}}
  else if(c.s=='jam'){const o=V.t=='jam'&&V.id==c.id;jamDo(c,'none');toast(nm(c.jam.i)+': '+_('niko se nije javio','nobody answered'));if(o)close()}
  else if(c.s=='help'){c.team=[...c.team,c.h];c.bonus=(c.bonus||0)+6;c.h=null;ready(c)}
  /* bez igrača tim se snalazi sam */
  else if(c.s=='duel'){if(C.ch){c.s='ask';c.asked=1;c.t=c.T=14}else ready(c)}
  else if(c.s=='ask'||c.s=='mini'||c.s=='hack'){if(V.t==c.s&&V.id==c.id)close();ready(c)}
  else c.t=0}
 for(const i of G.team){const h=G.h[i];if(h.s=='back'||h.s=='rest'){h.t-=dt;if(h.t<=0)h.s=='back'?(hero(i,'rest',restT(i,h.hurt?1.8:1)),h.daze=h.tea=h.wet=0):hero(i,'ready',0)}
  if(h.s!='out')mood(i,dt*G.mods.mood*(h.s=='back'?0:.75));
  if(h.hurt&&h.s!='out')h.hurt=Math.max(0,h.hurt-dt*G.mods.heal)}
 if(G.trust<=0)return finish(false);
 if(G.off&&G.t>G.off&&V.t==''){const f=G.team.filter(can).sort((a,b)=>G.h[a].mood-G.h[b].mood)[0];if(f){G.off=0;show({t:'off',id:f})}}
 if(G.evt&&G.t>G.evt&&V.t==''){G.evt=0;const k=pickEvt();if(k){save();beep(520,.1);show({t:'evt',k})}}
 if(!G.queue.length&&!G.calls.length)G.mode==1?wave():finish(true)}
/* u izgubljenom satu promašen poziv zvoni još jednom, teži za 1, i može da vrati poverenje */
function echo(c){if(G.wx!='eho'||c.echo||BOSS.test(c.k)||G.trust<=0)return false;G.queue.push({at:G.t+9,k:c.k,echo:1,mini:false});return true}
function ready(c){c.s='done';c.t=1e9;c.T=1e9;beep(990,.12)}
function drop(c){G.calls.splice(G.calls.indexOf(c),1)}
function chain(k){if(NEXT[k])G.queue.unshift({at:G.t+3,k:NEXT[k]})}
function remember(k,v){if(k=='vukbes'){if(v>0)S.flags.vuk=1}else S.flags[k]=v}
function resolve(c){const ch=c.sure??chance(c,c.team);let r=c.roll??Math.random()*100;const planB=r>=ch&&c.team.includes('kvar')&&tal('kvar',1)&&Math.random()<.25;if(planB)r=Math.random()*ch;let retry=0;if(r>=ch&&G.again){G.again--;r=Math.random()*100;retry=r<ch?2:1}const win=r<ch,R={t:'res',k:c.k,jid:c.id,crew:[...c.team],win,ch,a:1440+r*3.6,need:need(c),f:force(c.team,CALL[c.k].loc),notes:traits(c,c.team).map(x=>x.x),lv:[]},N=(a,b)=>R.notes.push([a,b]),gain=(i,n)=>{const h=S.h[i];h.xp+=n;while(h.xp>=h.l*5){h.xp-=h.l*5;h.l++;h.pts++;if(!R.lv.includes(i))R.lv.push(i);N(`${HERO[i].n[0]} prelazi na nivo ${h.l}.`,`${HERO[i].n[1]} reached level ${h.l}.`)}};
 if(retry)N(retry>1?'Dobra procena: drugi pokušaj je uspeo.':'Dobra procena: ni drugi pokušaj nije uspeo.',retry>1?'Good Judgement: the second try worked.':'Good Judgement: the second try failed too.')
 if(c.note)N(...c.note);if(planB)N('Plan B Dr Kvar je upalio.','Dr Breakdown’s Plan B worked.');
 for(const d of duosOf(c.team)){R.notes.push(d[3]);const n=d[0]+d[1];if(!S.duos.includes(n))S.duos.push(n)}
 {const m=memo(c.k,win);if(m)N(...m)}const rep=jot(win,c.k,c.team);rep.ace=c.ace;rep.ch=ch;if(!win)rep.why=whyLost(c);if(helped(c.k))R.notes.push(HELP[c.k][1]);
 if(!S.known.includes(c.k))S.known.push(c.k);
 if(!G.mode&&TRACK.includes(c.k))remember(c.k,win?1:-1);
 if(!daily()&&c.team.includes('kvar'))loyal(win?4:-5);
 if(win&&own(c.k)){S.pm[own(c.k)]=1;nameTag();if(c.k=='p_kvar')loyal(100);R.up=own(c.k)}
 if(win&&c.echo){G.bad=Math.max(0,G.bad-1);G.trust=Math.min(5,G.trust+1);if(!daily())S.echo++;N('Eho je ispravljen: poverenje se vraća.','The echo is set right: trust returns.')}
 for(const i of c.team){const h=G.h[i];h.buff=0;if(win){h.run=(h.run||0)+1;if(h.run==2||h.run==3)N(`${HERO[i].n[0]} je u naletu.`,`${HERO[i].n[1]} is on a streak.`)}else{if(h.run>2){h.daze=1;N(`${HERO[i].n[0]} pada sa oblaka i odmara se duže.`,`${HERO[i].n[1]} falls back to earth and will rest longer.`)}h.run=0}}
 if(win&&!daily())for(const[a,b]of pairsIn(c.team)){const l=pairL(a,b);S.pair[pk(a,b)]=pairN(a,b)+1;const n=pairL(a,b);if(n>l)N(`${HERO[a].n[0]} i ${HERO[b].n[0]} su sve bolji par: +${PAIRV[n]}% kad rade zajedno.`,`${HERO[a].n[1]} and ${HERO[b].n[1]} make a better and better pair: +${PAIRV[n]}% when they work together.`)}
 if(win&&G.mode==3)cityBy(5);if(c.star){N(...STAR[c.k][2]);G.h[c.star].daze=1}
 if(win){G.ok++;G.score+=100*CALL[c.k].n+(G.mode==1?G.wave*20:0)+Math.max(0,Math.round((c.bonus||0)*2));if(c.pay)N('Izabran je pravi poziv: dupla zarada.','The right call was chosen: double pay.');G.coins+=6*CALL[c.k].n*(c.pay?2:1)*(c.team.includes('ajvar')&&tal('ajvar',0)?2:1)+5*c.team.filter(i=>item(i)=='nova').length;if(c.team.includes('moruna')&&tal('moruna',1))c.team.forEach(i=>G.h[i].hurt=0);S.solved[c.k]=(S.solved[c.k]||0)+1;
  for(const i of c.team){mood(i,8);if(daily())continue;/* smene grade poverenje samo do pola puta, ostalo su razgovori */if(i!='kvar'&&bond(i)<60&&bond(i)>WARY)bondUp(i,1);gain(i,1+CALL[c.k].n+(me(2)>2?1:0))}if(!daily())meUp(BOSS.test(c.k)?3:1)}
 else{c.team.forEach(i=>{mood(i,-9);if(!daily())gain(i,1)/* i neuspeh nečemu nauči */});if(own(c.k))N('Lična misija će se ponovo javiti.','The personal mission will come up again.');else if(G.bad++,c.cover)N('Zaklon je izdržao: poverenje ostaje.','The cover held: no trust was lost.');else if(c.team.includes('ajvar')&&Math.random()<(up('ajvar')?.75:.5))N('Grof Ajvar se naklonio i izvinio. Niko se ne ljuti.','Count Ajvar bowed and apologised. Nobody is angry.');else if(c.team.includes('bezimeni')&&tal('bezimeni',0)&&!G.guard){G.guard=1;N('Štit grada: poverenje ostaje netaknuto.','Shield of the Town: no trust was lost.')}else{hitTrust();N('Grad gubi malo poverenja.','The town loses a little trust.')}
  if(!own(c.k)&&echo(c))N('Ovaj poziv će se vratiti kao eho.','This call will come back as an echo.');
  const v=c.team.filter(i=>item(i)!='kaciga'&&!G.h[i].beast);if(!c.cover&&!c.team.includes('bezimeni')&&!(c.team.includes('soljana')&&tal('soljana',0))&&v.length&&Math.random()<.6){const i=pickR(v);G.h[i].hurt=45;rep.hurt=i;N(`${HERO[i].n[0]} ima povredu: slabiji učinak neko vreme.`,`${HERO[i].n[1]} is hurt and will be weaker for a while.`)}}
 if(c.team.length>1){const o=k=>c.team.filter(i=>i!=k);
  if(c.team.includes('drekavka')&&!up('drekavka')){o('drekavka').forEach(i=>G.h[i].daze=1);N('Tim je ošamućen od krika i odmaraće se duže.','The team is dazed by the scream and will rest longer.')}
  if(c.team.includes('promaja')&&!up('promaja')&&!c.team.includes('bezimeni')&&Math.random()<.25){const i=pickR(o('promaja'));if(!G.h[i].hurt&&item(i)!='kaciga'){G.h[i].hurt=25;rep.cold=i;N(`${HERO[i].n[0]} kija: prehlada od promaje.`,`${HERO[i].n[1]} is sneezing: caught a cold from the draft.`)}}}
 if(!win&&c.team.includes('osma')&&!up('osma')){c.team.forEach(i=>G.h[i].daze=1);N('Osma je pustila mastilo. Tim će se odmarati duže.','Octavia has inked. The team will rest longer.')}
 if(win&&c.team.includes('osma')&&tal('osma',1))c.team.forEach(i=>mood(i,22));if(bed(CALL[c.k].loc)&&c.team.includes('soljana'))G.h.soljana.wet=1;
 if(c.team.includes('roga')&&tal('roga',0))c.team.forEach(i=>G.h[i].tea=1);
 c.team.forEach(i=>hero(i,'back',c.go*(c.team.includes('promaja')&&tal('promaja',0)?.5:1)*(c.team.includes('dubina')&&!up('dubina')?1.4:1)));if(c.team.includes('todorac')&&mst('todorac')&&!G.wind){G.wind=1;hero('todorac','ready',0);power('todorac');N('Drugi dah: Todorac je odmah spreman.','Second Wind: Todorac is ready again.')}
 if(c.team.includes('vule')&&G.h.vule.beast){Object.assign(G.h.vule,{beast:0,daze:1,cd:S.tr.vule>=TRMAX&&!daily()?18:36});N('Vule je ponovo u odelu i traži gde je ostavio cipele.','Vule is back in his suit, looking for his shoes.')}
 drop(c);chain(c.k);achieve();save();return R}
function finish(win){G.over=1;/* iscrpljen tim to pamti */if(!G.mode)for(const i of G.team)if(i!='kvar'&&G.h[i].mood<30)bondUp(i,-5);const p=G.ok/Math.max(1,G.ok+G.bad);let st=0;
 if(G.mode==1){G.rec=G.score>S.best;S.best=Math.max(S.best,G.score);S.wave=Math.max(S.wave,G.wave)}
 else if(G.mode==2){if(win)G.score+=G.trust*50;G.rec=!(S.daily.d==G.day)||G.score>S.daily.s;if(G.rec)S.daily={d:G.day,s:G.score,ok:G.ok,bad:G.bad};S.dailies++}
 else if(G.mode==3){if(win){st=G.city>=70?3:G.city>=40?2:1;G.score+=Math.round(G.city)*10;G.coins+=25*Math.max(0,st-S.cri[G.lvl]);G.rec=st>S.cri[G.lvl];S.cri[G.lvl]=Math.max(S.cri[G.lvl],st)}}
 else if(win){st=p>=.85&&G.trust>=4?3:p>=.6?2:1;G.coins+=20*Math.max(0,st-S.stars[G.lvl]);S.stars[G.lvl]=Math.max(S.stars[G.lvl],st);if(G.lvl<SEA)S.lv=Math.max(S.lv,Math.min(LAST,G.lvl+1));if(G.lvl==9&&S.kv){S.kv=0;S.loy=60}}
 if(win&&G.mode!=2)meUp(5);if(G.mode!=2){S.night=[];newNight(win)}S.coins+=G.coins;achieve();S.issue++;S.chat.who=[];G.paper=makePaper(win);show({t:'news',win,st});save();if(win)buzz('shock');win?[523,659,784].forEach((f,i)=>beep(f,.2,i*.13)):beep(150,.6)}
/* dostignuća: beleže se čim se ispune, natpis čeka da se ishod vidi, a nagradu igrač kupi u albumu */
let popQ=[],popT=0;
function achieve(){if(real)return[];const n=ACH.filter(a=>!S.ach.includes(a[0])&&a[4](S)>=a[3]).map(a=>a[0]);S.ach.push(...n);popQ.push(...n);if(G)(G.ach??=[]).push(...n);return n}
const achOf=k=>ACH.find(a=>a[0]==k),unpaid=()=>ACH.filter(a=>S.ach.includes(a[0])&&!S.paid.includes(a[0])),hid=a=>!S.ach.includes(a[0])&&S.lv<(a[6]||0);
function claim(k){const l=unpaid().filter(a=>k=='all'||a[0]==k),n=l.reduce((a,x)=>a+ACHPAY[x[5]],0);if(!n)return 0;S.paid.push(...l.map(a=>a[0]));S.coins+=n;save();return n}
/* prvo nagrade koje čekaju, pa ono što je najbliže, pa osvojeno, na kraju tajne */
const achSorted=()=>ACH.map((a,i)=>[a,(S.ach.includes(a[0])?S.paid.includes(a[0])?20:0:hid(a)?40:10-Math.min(1,a[4](S)/a[3]))+i/100]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
function achCard(a){const[k,n,d,goal,f,t]=a,got=S.ach.includes(k),pay=got&&!S.paid.includes(k),v=Math.min(goal,f(S));if(hid(a))return`<div class="ac no"><span class="q">?</span><div><b>${_('Tajna','Secret')}</b><small>${_('Otkriva se kasnije u priči.','Revealed later in the story.')}</small></div></div>`;
 return`<div class="ac ${got?'got1':''} ${pay?'pay':''}">${medal(k,t,got?'':'off')}<div><b>${tr(n)}</b><small>${tr(d)}</small>${got?pay?`<button class="btn go" data-claim="${k}">${_('Pokupi','Collect')} ${ACHPAY[t]}</button>`:`<small class="ok">${_('Osvojeno','Earned')}, +${ACHPAY[t]}</small>`:`<div class="pg"><u><i style="width:${100*v/goal}%"></i></u><small>${v} / ${goal}</small></div>`}</div></div>`}
/* kadar za moć: poleti preko ekrana kad moć stvarno pomogne, jednom u smeni za svakog. Čeka da se prozori zatvore, da ne oda ishod. */
let cutQ=[],cutT=0;const CUT=1.6;
function power(i){if(!mst(i)||G.pw?.[i])return;(G.pw??={})[i]=1;cutQ.push([i,MASTER[i][0]])}
/* moći koje rade u pozadini: najviše jedna po slanju */
function aided(c,t){const l=CALL[c.k].loc,i=[['dubina',bed(l)],['moruna',t.includes('moruna')&&!NEAR.includes(l)],['ajvar',t.includes('ajvar')&&late()],['vule',t.includes('vule')&&moon()],['soljana',t.some(i=>G.h[i].mood<70)],['promaja',1],['roga',!S.known.includes(c.k)]].find(([i,ok])=>ok&&on(i)&&!G.pw?.[i]);if(i)power(i[0])}
function cutTick(dt){const e=$('#cut');if(cutT>0){cutT-=dt;if(cutT<=0)e.className='';return}
 if(V.t!='duel')cutQ=cutQ.filter(x=>!x[2]);if(!cutQ.length||popT>0||V.t&&!cutQ[0][2]&&!cutQ[0][3])return;if(cutQ[0][3]=='morph'&&newFilm('vuk')){if(V.t)return;cutQ.shift();return playFilm('vuk',()=>show({t:''}))}const[i,t,w='',fx='']=cutQ.shift(),m=w&&$('.hitmsg')?.getBoundingClientRect();cutT=fx=='morph'?2.3:CUT;e.style.top=m?m.top+m.height/2+'px':'';
 e.style.setProperty('--tint',TINT[i]);e.innerHTML=`<div class="cb ${fx}">${fx=='morph'?`<div class="mo">${photo(i)}${photo(i,'class="zv"','wolf')}<i></i></div>`:photo(i,'',fx?'':'pow')}<div class="ct"><small>${nm(i)}</small><b>${tr(t)}</b></div><i></i></div>`;e.className='on '+w;shout(i);if(fx=='morph'&&!calm)W3?.shake(.5);
 if(!w&&fx!='morph'){buzz('perfect');[294,440,587,880].forEach((f,n)=>beep(f,.16,n*.06))}}
function popTick(dt){const e=$('#medal');if(cutT>0||cutQ.length&&!V.t)return;if(popT>0){popT-=dt;if(popT<=.4)e.classList.remove('on');return}
 if(!popQ.length||V.t=='duel'||V.t=='hack'||V.t=='mini'||V.t=='res'&&!V.seen||V.t=='lvl')return;const a=achOf(popQ.shift());if(!a)return;popT=popQ.length>2?2:3.6;
 e.innerHTML=`${medal(a[0],a[5])}<div><small>${_('Dostignuće','Achievement')}</small><b>${tr(a[1])}</b><small>${_('Nagrada te čeka u albumu','Your reward is in the album')}: ${ACHPAY[a[5]]}</small></div><i></i>`;e.classList.add('on');buzz('win');[784,988,1175,1568].forEach((f,n)=>beep(f,.2,n*.08))}
function wave(){G.score+=150*G.wave;S.wave=Math.max(S.wave,G.wave);show({t:'wave',b:shuffle(BONUS.map((_,i)=>i)).slice(0,3)})}

/* ---------- zvuk i muzika ---------- */
let AC;function note(f,d,t,vol,type,b='m'){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(out(b));o.start(t);o.stop(t+d)}
/* vibracija: u aplikaciji preko Haptics dodatka, u browseru na Androidu preko navigator.vibrate.
   Svaki znak je niz [kašnjenje u ms, metod, vrsta], a drugi član para je zamena za Android */
const BUZZ={tap:[[[0,'impact','LIGHT']],12],ring:[[[0,'impact','MEDIUM'],[140,'impact','MEDIUM']],[35,100,35]],hit:[[[0,'impact','MEDIUM']],30],perfect:[[[0,'impact','HEAVY'],[90,'impact','LIGHT']],[45,45,20]],
 miss:[[[0,'notification','ERROR']],[70,50,70]],win:[[[0,'notification','SUCCESS']],[25,60,40]],alarm:[[[0,'notification','WARNING']],[50,70,50]],shock:[[[0,'impact','HEAVY']],55]};
const native=(p='Haptics')=>{const C=window.Capacitor;return C?.isNativePlatform?.()&&C.isPluginAvailable?.(p)?C:null},canBuzz=()=>!!native()||typeof navigator!='undefined'&&!!navigator.vibrate&&matchMedia('(pointer:coarse)').matches;
function buzz(x){if(S.nobuzz||document.hidden)return;const C=native(),[seq,ms]=BUZZ[x];
 if(C)for(const[t,m,k]of seq){const go=()=>C.nativePromise('Haptics',m,m=='impact'?{style:k}:{type:k}).catch(()=>{});t?setTimeout(go,t):go()}
 else if(canBuzz()&&navigator.userActivation?.hasBeenActive!==false)navigator.vibrate(ms)}
/* zvono starog telefona */
const ring=()=>{for(let i=0;i<10;i++)beep(i%2?920:1150,.05,i*.045+(i>4?.16:0))};
function beep(f,d,w=0){if(S.mute||!AC)return;try{note(f,d,AC.currentTime+w,.09,'triangle','s')}catch(e){}}
addEventListener('pointerdown',()=>{try{AC=AC||new AudioContext();if(AC.state!='running')AC.resume()}catch(e){}});
/* originalna tema: takt 7/8, melodija se sklapa u hodu i ubrzava kad ima više poziva */
const SCS=[0,2,4,7,9,11,12,14],SC=[0,1,4,5,7,8,10,12],BA=[0,0,5,1];let mu={at:0,n:0,mel:[],p:3};
/* bubnjevi: k spušta ton, ostalo je kratak šum */
let nb;function drum(x,t){if(x=='k'){const o=AC.createOscillator(),g=AC.createGain();g.gain.value=0;o.frequency.setValueAtTime(135,t);o.frequency.exponentialRampToValueAtTime(42,t+.13);g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.0008,t+.2);o.connect(g).connect(out());o.start(t);o.stop(t+.2);return}
 if(x=='t'||x=='o')return note(x=='t'?2100:1500,.035,t,.022,'square');
 if(!nb||nb.sampleRate!=AC.sampleRate){nb=AC.createBuffer(1,AC.sampleRate*.2|0,AC.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),l=x=='s'?.14:.045;s.buffer=nb;g.gain.value=0;/* bez ovoga prvi uzorak pukne */f.type='highpass';f.frequency.value=x=='s'?1400:7000;g.gain.setValueAtTime(x=='s'?.07:.026,t);g.gain.exponentialRampToValueAtTime(.0008,t+l);s.connect(f).connect(g).connect(out());s.start(t);s.stop(t+l)}
/* korak n teme za obračun: e je trajanje, a l tonovi i bubnjevi. Što je protivnik slabiji (pw 0 do 6), muzika je brža,
   a svaka runda r dodaje sloj: činele, pa drugi glas */
function duelStep(k,n,pw,r,part=1){const T=THEME[k],at=a=>a[n%a.length],e=T.e*(1-.045*pw)*(1.06-.03*part),l=[],hz=(s,o)=>T.r*2**(o+s/12),b=at(T.b),m=at(T.m),d=at(T.d),v=T.m[(n-T.v[1]+T.m.length)%T.m.length],vol={sawtooth:.026,square:.02,triangle:.05,sine:.055}[T.o];
 if(b!=null)l.push([hz(b,0),e*1.7,.085,'triangle']);if(d&&(d!='h'||r>0))l.push(d);if(m!=null)l.push([hz(m,2),e*T.len,vol,T.o]);
 if(r>1&&v!=null)l.push([hz(v+T.v[0],2),e*T.len,vol*T.v[2],T.o]);return{e,l}}
/* kraj obračuna: uspon ili pad u tonu protivnika */
function duelEnd(k,pw){if(!AC||S.nomusic)return;const T=THEME[k],t=AC.currentTime+.32;(pw>=3?[0,4,7,12,16]:[7,6,3,1,0]).forEach((s,i,a)=>{const z=i==a.length-1;note(T.r*2**(2+s/12),z?1:.26,t+i*.13,.06,'triangle');if(z)note(T.r,1.1,t+i*.13,.1,'triangle')});drum('k',t+.52)}
setInterval(()=>{if(!AC||AC.state!='running'||S.nomusic||document.hidden)return;
 const dc=V.t=='duel'&&duelCall();if(dc){const k=foeOf(dc.k);if(mu.k!=k){mu.k=k;mu.n=0;mu.at=0}if(mu.at<AC.currentTime)mu.at=AC.currentTime+.05;if(V.st=='after'&&V.r>1)return;
  while(mu.at<AC.currentTime+.2){const q=duelStep(k,mu.n++,V.res.reduce((a,x)=>a+x,0),V.r,+dc.k.slice(-1));for(const x of q.l)typeof x=='string'?drum(x,mu.at):note(x[0],x[1],mu.at,x[2],x[3]);mu.at+=q.e}return}
 if(mu.k){mu.k='';mu.n=0;mu.at=AC.currentTime+.6}
 const busy=G&&!G.over?G.calls.filter(c=>c.s=='wait').length:0,e=G?clamp(.235-busy*.022,.16,.235):.27;
 if(mu.at<AC.currentTime)mu.at=AC.currentTime+.05;
 /* na moru tema prelazi u mirnih 6/8 i vedriju lestvicu */const z=G?seaside():cine()&&townOf()>0,N=z?6:7,C=z?SCS:SC;
 while(mu.at<AC.currentTime+.25){const s=mu.n%N,bar=(mu.n/N|0)%4;
  if(mu.n%(N*8)==0){mu.mel=Array.from({length:N*2},(_,i)=>{mu.p=clamp(mu.p+pickR([-2,-1,-1,1,1,2]),0,7);return i%N==0||Math.random()<.62?mu.p:-1})}
  const root=BA[bar];if(z?s%3==0:s==0||s==2||s==4)note(73.4*2**(root/12),s?.22:.38,mu.at,s?.045:.075,'triangle');if(z?s%3:s==2||s==4||s==6)note(293.7*2**((root+7)/12),.07,mu.at,.014,'square');
  const m=mu.mel[mu.n%(N*2)]??-1;if(m>=0)note(293.7*2**(C[m]/12),.34,mu.at,.034,'triangle');
  if(!S.mute&&Math.random()<.02)for(let j=0;j<4;j++)note(4300,.03,mu.at+j*.06,.006,'sine','s');
  mu.at+=e;mu.n++}},80);

/* ---------- grad i HUD / town and HUD ---------- */
const ov=$('#ov'),map=$('#map'),W3=window.World||null;
/* bez WebGL-a ostaje nacrtana mapa */
if(!W3||!W3.init($('#gl'),S.low)){map.insertAdjacentHTML('afterbegin',town('m'));document.body.classList.add('flat')}
let pins={},toks={},sig='',tm,csig='',rect={x:0,y:0,w:1,h:1},seen={},lastTrust=5;
/* poza ako je naslikana, inače osnovna slika; worn je ko se odmara, ko je povređen ili bez volje */
const pose=(i,p)=>p=='wolf'&&!POSE.wolf.includes(i)?i+'-pow':POSE[p]?.includes(i)?`${i}-${p}`:i+'-full',photo=(i,c='',p='')=>`<img src="img/${pose(i,p)}.webp" alt="" ${c}>`;
const worn=i=>{const h=G?.h[i];return h?.beast?'wolf':h&&(h.s=='rest'||h.hurt>0||h.mood<=30)?'low':''};
$('#lb').innerHTML=Object.keys(LOC).map(()=>'<span></span>').join('');
const jot=(w,k,t=[],s=w?1:0)=>{(G.log||=[]).unshift([w,k]);G.log.length=Math.min(G.log.length,9);const r={k,w:s,t:[...t]};(G.rep||=[]).push(r);return r};
function clearMap(){cutQ=[];cutT=0;$('#cut').className='';for(const o of[pins,toks])for(const k in o){o[k].remove();delete o[k]}seen={};lastTrust=5}
/* poruka iznad sobe, gde se obična ne vidi */
function toast2(s){const o=ov.querySelector('.bs');if(!o)return;o.querySelector('.say')?.remove();o.insertAdjacentHTML('beforeend',`<p class="say" role="status">${tr(s)}</p>`)}
function toast(s){const e=$('#toast');e.textContent=s;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2600)}
/* mesto na mapi u pikselima ekrana */
const spot=(x,y,up=0)=>{if(W3?.ok)return W3.screen(x,y,up);const k=Math.min(rect.w/1000,rect.h/640);return[rect.x+rect.w/2+(x-500)*k,rect.y+rect.h/2+(y-320)*k-up*4]};
const way=(l,q)=>W3?.ok?W3.route(l,q):{x:HQ[0]+(LOC[l][0]-HQ[0])*q,y:HQ[1]+(LOC[l][1]-HQ[1])*q};
const put=(e,p)=>e.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`;
function tok(id,p){let e=toks[id];if(!e){e=toks[id]=document.createElement('div');e.className='tok';e.innerHTML=face(id);map.append(e)}e.hidden=false;put(e,p);e.used=1}
const smile=m=>`<svg class="md" viewBox="0 0 20 20" role="img" aria-label="${_('Raspoloženje','Mood')} ${Math.round(m/20)*20}%"><circle cx="10" cy="10" r="9" fill="${m>55?'#69b37c':m>30?'#f0dca8':'#dc452f'}"/><circle cx="7" cy="8" r="1.4"/><circle cx="13" cy="8" r="1.4"/><path d="${m>55?'M6 12q4 4 8 0':m>30?'M6 13h8':'M6 14q4-4 8 0'}" fill="none" stroke="#1c1408" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const beastly=i=>i=='vule'&&!!G?.h.vule?.beast,face3=i=>beastly(i)?'zver':i;
const urgent=c=>/^(ask|mini|hack|duel|jam)$/.test(c.s)||(c.s=='wait'&&c.t/c.T<.35&&!(G.wx=='struja'&&!G.team.includes('kvar')));
/* baza kao soba: ko je tu, i šta kamera gleda */
/* sto, put kroz grad i postolje rade samo uz 3D; bez njega ostaju obične liste */
const desky=()=>!!(W3?.ok&&W3.desk);
const ROAD=[['pozoriste','kafana','groblje','suma','tvrdjava','crkva','pijaca','skola','soliteri','toplana'],['sat','reka','most','stanica','vetrenjaca'],['riva','ribarnica','ulica','olupina','lanterna']],CHAP=()=>[[0,_('Noć','The Night')],[10,_('Trinaesti sat','The Thirteenth Hour')],[SEA,_('Grad bez mora','The Town Without a Sea')]];
const roadOf=()=>{const now=Math.min(S.lv,LAST),ch=V.ch??(now>9?1:0),a=CHAP()[ch][0],m=ROAD[ch].length,open=ROAD[ch].map((_k,i)=>unlocked(a+i)),top=Math.max(0,open.lastIndexOf(true));return{ch,a,m,open,top,n:V.n??(ch<2&&now>=a&&now<a+m?now-a:top)}};
const pipsOf=i=>`<span class="pips" role="img" aria-label="${S.stars[i]||0}/3">${[1,2,3].map(k=>`<i class="${k<=S.stars[i]?'on':''}"></i>`).join('')}</span>`;
function roadHTML(){const{ch,a,open,n,top}=roadOf(),i=a+n,c=CHAP(),see=[1,S.lv>9,S.stars[9]];
 return`<div class="rd"><header><h2>${_('Sve smene','All shifts')}</h2><div class="tabs">${c.map(([,t],k)=>see[k]?`<button data-ch="${k}" class="${k==ch?'on':''}" aria-pressed="${k==ch}">${k+1}. ${t}</button>`:'').join('')}</div></header>${ROAD[ch].map((k,j)=>`<button class="nd ${j==n?'on':''} ${j==top?'now':''} ${S.stars[a+j]?'ok':''}" data-nd="${j}" data-k="${k}" ${open[j]?'':'disabled'} aria-label="${a+j+1}. ${open[j]?tr(LEVEL[a+j].n):_('zaključano','locked')}">${a+j+1}</button>`).join('')}
 <div class="sheet rc"><div class="rn"><b>${i+1}</b><div><h2>${tr(LEVEL[i].n)}</h2><small>${tr(LOC[ROAD[ch][n]][2])}</small></div>${pipsOf(i)}</div><div class="row">${B('back','Nazad','Back')}<button class="btn go" data-lv="${i}">${S.stars[i]?_('Igraj ponovo','Play again'):_('Počni smenu','Start the shift')}</button></div></div></div>`}
function teamHTML(){const m=mine(),i=m.includes(V.i)?V.i:m[0],h=S.h[i];V.i=i;
 return`<div class="tm"><div class="stage" data-spin="1"><button data-turn="-1" aria-label="${_('Prethodni lik','Previous')}">‹</button><button data-turn="1" aria-label="${_('Sledeći lik','Next')}">›</button>${i=='vule'?`<button class="btn go zbt" data-z="1">${V.z?_('Vrati odelo','Back to the suit'):_('Pretvori u zver','Turn into the beast')}</button>`:''}</div><div class="sheet tmc"><div class="strip">${m.map(k=>`<button data-show="${k}" class="${k==i?'on':''}" aria-label="${nm(k)}" aria-pressed="${k==i}">${photo(k)}</button>`).join('')}</div>${points()}
 <div class="row nmr"><h2>${nm(i)}</h2>${coin()}</div><small>${_('Nivo','Level')} ${h.l}${mst(i)?`: <b>${tr(MASTER[i][0])}</b>`:''}</small>${stats(eff(i).map((v,k)=>Math.max(0,v+(V.z&&i=='vule'?BEAST[k]:0))))}<small class="bond">${_('Veruje ti','Trusts you')}<span class="pips" role="img" aria-label="${bond(i)}%">${[1,2,3,4,5].map(k=>`<i class="${bond(i)>=k*20-10?'on':''}"></i>`).join('')}</span></small><p><b>${_('Moć','Power')}:</b> ${tr(HERO[i].perk)}</p><p><b>${_('Mana','Flaw')}:</b> ${tr(HERO[i].flaw)}</p><p><b>${tr(POWER[i].n)}</b> ${trPips(i)}<br>${tr(POWER[i].x)}</p>${pairRow(i)}${S.tal[i]!=null?`<p><b>${tr(TAL[i][S.tal[i]][0])}:</b> ${tr(TAL[i][S.tal[i]][1])}</p>${G&&!G.over?'':`<button class="eq" data-swap="${i}" ${S.coins<TCOST?'disabled':''}>${_('Zameni talenat','Swap talent')}: ${TCOST}</button>`}`:''}${S.items.length?`<button class="eq" data-eq="${i}">${_('Oprema','Gear')}: ${S.eq[i]?tr(ITEM[S.eq[i]][0]):_('ništa','none')}</button>`:''}${gone().length?`<small>${_('Otišli iz tima','Left the team')}: ${gone().map(k=>nm(k)).join(', ')}</small>`:''}
 <div class="row acts">${B('base','Baza','Base')}${B('back','Zatvori','Close','go')}</div></div></div>`}
const turnTo=d=>{V.z=0;const m=mine();V.i=m[(m.indexOf(V.i)+d+m.length)%m.length];hey(V.i);show();ov.querySelector('.strip .on')?.scrollIntoView({block:'nearest',inline:'center'})};
const deskTop=()=>innerWidth<innerHeight?innerHeight*(innerHeight<700?.27:.3):innerHeight*(innerHeight<560?.27:.44);
let deskIt=['phone','map','glass','cal','team','house','album','book','radio'],spinX=null;
const roomOn=()=>/^(base|chat)$/.test(V.t)&&W3?.ok&&W3.room;
/* usred smene u sobi su samo oni koji nisu na terenu */
const indoors=()=>['radoje',...(G&&!G.over?G.team.filter(i=>/ready|rest/.test(G.h[i].s)):mine())];
const chatty=i=>!(G&&!G.over)&&!!CHAT[i]&&!S.chat.who.includes(i)&&(S.chat.k[i]||0)<CHAT[i].length;
function roomScene(dt){const wide=innerWidth>859,f=ov.querySelector('.bs footer')?.getBoundingClientRect(),h=ov.querySelector('.bs header')?.getBoundingClientRect(),low=innerHeight<560;
 rect=V.t=='chat'?wide||low?{x:innerWidth*.36,y:0,w:innerWidth*.64,h:innerHeight*.6}:{x:0,y:0,w:innerWidth,h:innerHeight*.5}:{x:0,y:low?10:h?h.bottom:60,w:low&&f?f.left:innerWidth,h:Math.max(120,low?innerHeight-20:(f?f.top:innerHeight*.7)-(h?h.bottom:60))};
 W3.frame(dt,{room:{base:S.base,who:indoors(),cat:S.cat,finds:S.trin.length,cups:Math.floor(S.ach.length/6),issue:S.issue,rect,look:V.t=='chat'?V.id:V.nook,talk:V.t=='chat'?V.id:'',voice:!!typing,calm}});
 for(const e of ov.querySelectorAll('[data-at]'))put(e,W3.room.at(e.dataset.at))}
/* razgovor u bazi: jednom za noć sa svakim, dok ima šta novo da se kaže */
function talkTo(i){if(i=='cat'){W3.room.pet();buzz('tap');purr();return toast2(pickR(PURR))}const t=chatty(i)&&CHAT[i][S.chat.k[i]||0];show(t?{t:'chat',id:i,l:t[0],q:t.slice(1)}:{t:'chat',id:i,l:pickR(IDLE[i])})}
function reply(j){const o=V.t=='chat'&&V.q?.[j];if(!o)return;const i=V.id;typeEnd();S.chat.who.push(i);S.chat.k[i]=(S.chat.k[i]||0)+1;bondUp(i,o[1]);achieve();save();beep(o[1]>0?620:240,.08);show({t:'chat',id:i,l:o[2],d:o[1]})}
/* jedan kadar 3D grada: šta zove, ko je gde na putu, gde gleda kamera */
/* grad koji se vidi: 1 je Suvi Zaton */
const townOf=()=>V.t=='shop'?0:V.t=='shifts'?+(roadOf().ch==2):cine()?LOC[V.loc]?.[3]||0:+seaside();
/* na početnom ekranu grad već ima svojih briga */
const DEMO=[['krevet','stanica'],['golub','crkva'],['kvasac','pijaca'],['kazan','kafana'],['semafori','most']].map(([k,loc],i)=>({id:'demo'+i,k,loc,st:'wait',team:[]}));
function scene(dt){if(roomOn())return roomScene(dt);if(V.t=='film')return filmScene(dt);W3?.go?.(townOf());const wide=innerWidth>859,m=$('#mapwrap').getBoundingClientRect(),c=G&&/^(call|tel|ask|mini|hack|boss|duel|jam)$/.test(V.t)&&G.calls.find(c=>c.id==V.id),loc=c?CALL[c.k].loc:G&&V.t=='res'?CALL[V.k].loc:V.t=='shop'?'pijaca':cine()||V.t=='jam'?V.loc:null;
 rect=V.t=='shop'&&!wide?{x:0,y:20,w:innerWidth,h:innerHeight*(V.ask?.5:.26)}:cine()||V.t=='jam'?wide?{x:innerWidth*.34,y:0,w:innerWidth*.66,h:innerHeight*.62}:{x:0,y:0,w:innerWidth,h:innerHeight*.46}:loc&&V.t=='duel'?{x:0,y:innerHeight*.12,w:innerWidth,h:innerHeight*(wide?.52:.42)}:loc?wide?{x:0,y:60,w:innerWidth*({call:.52,res:V.show&&!V.seen?1:.36,ask:.3,mini:.3,hack:.3}[V.t]||1),h:innerHeight-90}:V.t=='call'?{x:0,y:44,w:innerWidth,h:innerHeight*.26-52}:{x:0,y:40,w:innerWidth,h:innerHeight*.9}:{x:m.x+4,y:m.y+30,w:Math.max(60,m.width-8),h:Math.max(60,m.height-34)};
 let extra=null;if(W3?.ok&&W3.desk){if(V.t=='team'){const b=ov.querySelector('.stage')?.getBoundingClientRect();if(b)extra={stage:{id:V.z&&V.i=='vule'?'zver':V.i,rect:{x:b.x,y:b.y,w:b.width,h:b.height}},menu:true}}
  else if(V.t=='shifts'){const a=ov.querySelector('.rd header').getBoundingClientRect(),b=ov.querySelector('.rc').getBoundingClientRect(),q=roadOf(),side=innerHeight<560&&innerWidth>=560;rect=side?{x:20,y:a.bottom+20,w:b.left-40,h:innerHeight-a.bottom-40}:{x:16,y:a.bottom+16,w:innerWidth-32,h:b.top-a.bottom-40};extra={menu:false,road:{keys:ROAD[q.ch],done:q.top},tod:.3}}
  else if(!G&&!cine()&&V.t!='shop'){if(V.t=='menu')deskIt=(V.dk??=[...ov.querySelectorAll('[data-it]')]).map(e=>e.dataset.it);extra={desk:{items:deskIt,top:deskTop(),hot:V.t=='menu'?ov.querySelector('[data-it]:is(:hover,:active,:focus-visible)')?.dataset.it:null}}}}
 if(!W3?.ok){const g=map.querySelector('svg');if(g){const k=Math.min(rect.w/1000,rect.h/640);g.style.cssText=`left:${rect.x+rect.w/2-500*k}px;top:${rect.y+rect.h/2-320*k}px;width:${1000*k}px;height:${640*k}px`}return}
 const calls=[],vans=[],home={},jobs=[];
 if(G){for(const c of G.calls){const l=CALL[c.k].loc,h=urgent(c);calls.push({loc:l,hot:h,c:c.s=='done'?[.35,1,.5]:h?[1,.2,.08]:own(c.k)?[1,.75,.2]:c.echo?[.6,.4,1]:c.s=='wait'?[1,.62,.22]:[.3,.6,1]});if(V.t!='jam'||V.id!=c.id)jobs.push({id:c.id,k:c.k,loc:l,foe:!!foeOf(c.k),st:/wait|go/.test(c.s)?'wait':c.s=='done'?'done':'work',team:/wait|go/.test(c.s)?[]:c.team.map(face3)});if(c.team.length)vans.push({loc:l,q:c.s=='go'?1-c.t/c.T:.985,park:c.s!='go'});if(c.s=='help')vans.push({loc:l,q:1-c.t/c.T})}
  for(const i of G.team){const h=G.h[i];if(h.s=='back'&&h.loc)home[h.loc+h.T]={loc:h.loc,q:h.t/h.T,back:1}}vans.push(...Object.values(home))}
 const bc=G&&(V.t=='res'&&foeOf(V.k)&&!(V.seen&&V.win&&!NEXT[V.k])?V:G.calls.find(c=>foeOf(c.k)));
 if(G&&V.t=='res'){const l=CALL[V.k].loc;jobs.push({id:V.jid,k:V.k,loc:l,foe:!!foeOf(V.k),st:V.show||V.seen?V.win?'win':'lose':'done',team:V.crew||[]});vans.push({loc:l,q:.985,park:1})}
 if(!G&&!cine()&&!/^(shop|shifts)$/.test(V.t))jobs.push(...DEMO);
 const dawn=V.t=='dawn'&&V.st!='fate';
 W3.frame(dt,{mem:memScene(),tower:dawn&&V.k=='olupina',beast:dawn&&V.k=='setac'?{k:'rak',loc:'lanterna'}:bc?{k:foeOf(bc.k),loc:CALL[bc.k].loc}:null,menu:!G&&!cine(),near:cine()||V.t=='jam',view:V.t=='shop'?KIOSK:null,rect,focus:loc,calm,calls,vans,jobs,wx:G?G.wx:V.wx||'',min:V.t=='shop'?1420:cine()?330:G?Math.min(480,480*G.t/G.dur)+1320:Date.now()/60000%720,tod:V.t=='shop'?.35:cine()?1.12:!G?.05:V.t=='end'||V.t=='news'?V.win?1.25:.6:G.mode==1?.4:Math.min(1,G.t/G.dur),...extra});
 if(V.t=='menu'&&V.dk&&W3.cells)V.dk.forEach((e,i)=>{const c=W3.cells[i],q=c&&c.map(v=>v.toFixed(1)).join();if(c&&e.q!=q){e.q=q;e.style.cssText+=`;left:${(c[0]-c[2]/2).toFixed(1)}px;top:${(c[1]-c[3]/2).toFixed(1)}px;width:${c[2].toFixed(1)}px;height:${c[3].toFixed(1)}px`}});
 if(V.t=='shifts')for(const e of ov.querySelectorAll('.nd')){const[x,y]=LOC[e.dataset.k];const p=spot(x,y+14,1.6);put(e,[clamp(p[0],30,innerWidth-30),p[1]])}}
/* slušalica koja zvoni na mapi */
const TEL='<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M6.2 2.6 9 2l2.2 5-2.5 2c.9 2.3 3 4.400 5.300 5.300l2-2.500 5 2.200-.6 2.800c-.4 2-2 3.200-4 3.200C9 20 4 15 3 7.600c-.2-2.200 1-4.600 3.200-5z"/></svg>';
function draw(){if(!G)return;
 const m=Math.min(480,480*G.t/G.dur|0),hh=(22+(m/60|0))%24;$('#clock').textContent=G.mode==1?_('Talas ','Wave ')+G.wave:`${String(hh).padStart(2,'0')}:${String(m%60/10|0)}0`;
 $('#prog i').style.width=Math.min(100,100*G.t/G.dur)+'%';const sc=$('#score'),v=+sc.textContent||0;if(v!=G.score)sc.textContent=v<G.score?Math.min(G.score,v+Math.max(1,Math.ceil((G.score-v)/9))):G.score;
 const live={},dark=G.wx=='struja'&&!G.team.includes('kvar'),wide=innerWidth>859,near=!!TOUCH.was;for(const k in toks)toks[k].used=0;
 for(const c of G.calls){live[c.id]=1;const l=CALL[c.k].loc,[x,y,n]=LOC[l];let e=pins[c.id];
  if(!e){e=pins[c.id]=document.createElement('button');e.className='pin';e.innerHTML='<span></span><em></em>';e.dataset.pin=c.id;map.append(e)}
  /* kad je grad zumiran, poziv van kadra čeka na ivici */
  let at=spot(x,y,(W3?.ok?W3.top(l):0)+1.6);if(near){const X=clamp(at[0],34,innerWidth-34),Y=clamp(at[1],rect.y+34,rect.y+rect.h-8),o=X!=at[0]||Y!=at[1];if(e.edge!=o){e.edge=o;e.classList.toggle('edge',o)}at=[X,Y]}else if(e.edge){e.edge=false;e.classList.remove('edge')}
  put(e,at);
  const lab={wait:own(c.k)?'★':c.echo?'↺':'!',go:'…',work:'…',ask:'?',mini:'~',hack:'#',duel:'!!',jam:'!?',help:'…',done:'✓'}[c.s];if(e.lab!=lab+S.lang){e.lab=lab+S.lang;e.classList.toggle('tel',lab=='!');if(lab=='!')e.firstChild.innerHTML=TEL;else e.firstChild.textContent=lab;e.lastChild.textContent=tr(n);e.setAttribute('aria-label',`${tr(CALL[c.k].x[0])}, ${tr(n)}`)}
  const hot=urgent(c),act=/^(ask|mini|hack|duel|jam)$/.test(c.s),p=c.s=='done'||(dark&&c.s=='wait')?100:/go|work|help/.test(c.s)?100-100*c.t/c.T:100*c.t/c.T;
  e.classList.toggle('hot',hot);e.classList.toggle('ok',c.s=='done');e.style.setProperty('--p',p);e.style.setProperty('--c',hot?S.cb?'#ff9a2e':'#ff5a3c':c.s=='wait'||act?'#ffc766':c.s=='done'?S.cb?'#4fa8ff':'#7fd694':S.cb?'#c9d2ea':'#7fb2ff');{const o=mate(c)?_('ili','or'):'';if((e.dataset.vs||'')!=o){if(o)e.dataset.vs=o;else delete e.dataset.vs}}
  if(c.team.length){const r=way(l,c.s=='go'?1-c.t/c.T:.985),pin=spot(x,y,(W3?.ok?W3.top(l):0)+1.6),s=c.s=='go'?spot(r.x,r.y,2.8):foeOf(c.k)?[pin[0]-(wide?52:40)-(c.team.length-1)*(wide?17:13),pin[1]]:[pin[0],pin[1]+(wide?66:42)];c.team.forEach((i,j)=>{tok(i,[s[0]+(j-(c.team.length-1)/2)*(wide?34:26),s[1]]);G.h[i].loc=l})}
  if(c.s=='help'){const r=way(l,1-c.t/c.T);tok(c.h,spot(r.x,r.y,2.8));G.h[c.h].loc=l}}
 for(const k in pins)if(!live[k]){pins[k].remove();delete pins[k]}
 const g={};for(const i of G.team){const h=G.h[i];if(h.s=='back'&&h.loc)(g[h.loc+h.T]||=[]).push(i)}
 for(const a of Object.values(g)){const h=G.h[a[0]],r=way(h.loc,h.t/h.T),s=spot(r.x,r.y,2.8);a.forEach((i,j)=>tok(i,[s[0]+(j-(a.length-1)/2)*(wide?34:26),s[1]]))}
 for(const k in toks)if(!toks[k].used)toks[k].hidden=true;
 const busy=new Set(G.calls.map(c=>CALL[c.k].loc));Object.keys(LOC).forEach((k,i)=>{const e=$('#lb').children[i],s=spot(LOC[k][0],LOC[k][1]+22),t=tr(LOC[k][2]);if(e.textContent!=t)e.textContent=t;e.style.transform=`translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px) translate(-50%,0)`;e.style.display=(LOC[k][3]||0)!=townOf()||busy.has(k)||V.t||(!G.mode&&G.lvl<3&&NEWLOC.includes(k))?'none':''});
 map.style.visibility=V.t&&V.t!='pause'?'hidden':'';
 if(G.trust!=lastTrust){const lost=G.trust<lastTrust;lastTrust=G.trust;if(lost){const f=$('#flash');f.classList.remove('on');f.offsetWidth;f.classList.add('on');W3?.shake(.7);if(V.t!='res')buzz('shock')}}
 const cs=S.lang+G.n+G.calls.map(c=>c.id+c.s+urgent(c)).join()+(G.log||[]).length+G.ok+'/'+G.bad+G.lvl+G.mode;
 if(cs!=csig){csig=cs;const st={wait:_('čeka','waiting'),go:_('tim je na putu','team on the way'),work:_('tim radi','team at work'),ask:_('traži odluku','needs a decision'),mini:_('veza puca','signal breaking up'),hack:_('treba spojiti žice','needs rewiring'),duel:_('obračun čeka','showdown waiting'),jam:_('nevolja, tim zove!','trouble, team calling!'),help:_('pomoć je na putu','help on the way'),done:_('pročitaj ishod','read the outcome')};
  $('#calls').innerHTML=G.calls.map(c=>{const n=!seen[c.id];seen[c.id]=1;return`<button class="tick ${n?'new':urgent(c)?'hot':''} ${c.s=='done'?'ok':''} ${own(c.k)?'star':''}" data-pin="${c.id}">${tr(CALL[c.k].x[0])}<small>${st[c.s]}</small><i data-bar="${c.id}"></i></button>`}).join('')||`<p>${_('Telefon ćuti. Za sada.','The phone is quiet. For now.')}</p>`;
  $('#log').innerHTML=(G.log||[]).map(l=>`<p class="${l[0]?'w':'l'}">${tr(CALL[l[1]].x[0])}: ${l[0]?_('rešeno','solved'):_('propalo','failed')}</p>`).join('')}
 document.querySelectorAll('[data-bar]').forEach(e=>{const c=G.calls.find(c=>c.id==e.dataset.bar);if(c)e.style.width=(c.s=='done'||(dark&&c.s=='wait')?100:100*c.t/c.T)+'%'});
 const lvl=m=>m>55?2:m>30?1:0,s=S.lang+G.wx+G.mode+G.lvl+G.team.map(i=>mst(i)+G.h[i].s+ready4(i)+runOf(i)+(G.h[i].beast||0)+(G.h[i].hurt>0)+G.h[i].no+can(i)+lvl(G.h[i].mood)).join()+G.trust;
 if(s!=sig){const deal=!sig;sig=s;$('#wl').textContent=!G.wx?'':G.wx=='struja'&&!dark?_('Nema struje, ali Dr Kvar drži satove','Blackout, but Dr Breakdown keeps the timers on'):G.wx=='magla'&&G.team.includes('vule')?_('Magla, ali Vule sve nanjuši','Fog, but Vule can smell it all'):tr(WX[G.wx]);
  $('#trust').innerHTML=G.mode==3?`<div class="city"><u><i></i></u><b></b></div>`:[0,1,2,3,4].map(i=>`<i class="${i<G.trust?'':'off'}"></i>`).join('');const R=$('#roster');R.className=(G.team.length>6?'many':'')+(deal?' deal':'');
  R.innerHTML=G.team.map((i,j)=>{const h=G.h[i];return`<button class="hero ${h.s} ${can(i)?h.hurt?'':'idle':'busy'} ${h.hurt?'hurt':''} ${mst(i)?'mst':''} ${h.beast?'beast':''}" style="--i:${j}" data-hero="${i}">${photo(i,'',h.beast?'wolf':worn(i))}${ready4(i)?`<span class="pw" data-pow="${i}">${BOLT}</span>`:''}${h.run>1?`<span class="rn2">${h.run}</span>`:''}${smile(h.mood)}<b>${nm(i)}</b><small>${h.s=='ready'?h.no?_('Odbija','Refuses'):h.hurt?_('Povreda','Hurt'):_('Slobodno','Free'):{out:_('Na terenu','Out'),back:_('Vraća se','Returning'),rest:_('Odmor','Resting')}[h.s]}</small><div class="ln"><i></i></div></button>`}).join('')}
 if(G.mode==3){const e=$('#trust .city');if(e){e.querySelector('i').style.width=G.city+'%';e.querySelector('b').textContent=Math.round(G.city)+'%';e.classList.toggle('low',G.city<35)}}
 document.querySelectorAll('#roster .ln i').forEach((e,j)=>{const h=G.h[G.team[j]];if(h)e.style.width=(h.s=='ready'?100:h.s=='rest'?100-100*h.t/h.T:0)+'%'})}

/* ---------- scene između smena / scenes between shifts ----------
   Poverenje: S.bond[id] od 0 do 100 (Dr Kvar koristi S.loy). Od TRUSTS bonus na terenu, od WARY i manje mana i mogući otkaz. */
const TRUSTS=70,WARY=35,THINK=10;
function bondUp(i,d){if(daily())return;if(i=='kvar')loyal(d);else S.bond[i]=clamp(bond(i)+d,0,100)}
const pending=l=>SCN.find(s=>s.at==l-1&&S.stars[s.at]&&!S.scn[s.id]&&(!s.if||s.if())&&!s.s.some(c=>S.gone[(c.w||c)[0]]&&!c[3]));
const scnOf=()=>SCN.find(s=>s.id==V.id),stepOf=()=>scnOf().s[V.i];
function playScene(s,lvl){G=null;clearMap();prev=[];show({t:'scn',id:s.id,i:0,lvl,mem:[],loc:s.loc,wx:s.wx||'',rep:null,left:THINK})}
function sceneNext(){if(typing)return typeEnd();if(stepOf().w&&!V.rep)return;const s=scnOf();let i=V.i+1;while(s.s[i]&&s.s[i][3]&&(S.gone[s.s[i][0]]||!s.s[i][3]()))i++;if(!s.s[i])return sceneEnd();show({...V,i,rep:null,d:null,left:THINK})}
function sceneEnd(){S.scn[V.id]=V.mem;achieve();save();start(0,V.lvl)}
/* j je izbor, a -1 ćutanje */
function answer(j){const c=stepOf();if(!c?.w||V.rep)return;typeEnd();const d=j<0?c.s[0]:c.o[j][1];V.mem.push(j);for(const i in d)bondUp(i,d[i]);save();beep(j<0?240:620,.08);show({...V,rep:j<0?c.s[1]:c.o[j][2],d})}
function sceneTick(dt){if(!stepOf().w||V.rep||typing||S.slow)return;V.left-=dt;const e=$('#think');if(e)e.style.width=Math.max(0,100*V.left/THINK)+'%';if(V.left<=0)answer(-1)}

/* ---------- hakovanje / rewiring ----------
   Tabla W x H. t = maska veza (1 gore, 2 desno, 4 dole, 8 levo), r = broj okreta, on = ima struje, a = alarm, lock = već spojeno.
   Struja ulazi levo u red `from`, a izlazi desno iz reda `to`. */
const HW=5,turnMask=(t,r)=>{for(r%=4;r--;)t=(t<<1&15)|t>>3;return t};
function newHack(c){if(S.hacks%2)return newMaze(c);const H=!G.mode&&G.lvl<7?3:4,b=Array(HW*H).fill(null),from=Math.random()*H|0;let y=from,inn=8;
 for(let x=0;x<HW;x++){const to=Math.random()*H|0;while(y!=to){const d=to>y?4:1;b[y*HW+x]={t:inn|d,path:1};inn=d==4?1:4;y+=d==4?1:-1}b[y*HW+x]={t:inn|2,path:1};inn=8}
 const path=b.map((p,i)=>p?i:-1).filter(i=>i>=0),rest=shuffle(b.map((p,i)=>p?-1:i).filter(i=>i>=0));
 rest.forEach((i,j)=>b[i]={t:pickR([5,3,3,7]),a:!c.team.includes('mrak')&&j<H-1?1:0});
 b.forEach(p=>p.r=p.path?0:Math.random()*4|0);
 const fix=c.team.includes('kvar')?shuffle(path).slice(0,2):[];fix.forEach(i=>b[i].lock=1);
 const v={t:'hack',id:c.id,k:c.k,b,H,from,to:y};let n=0;do{for(const i of path)if(!b[i].lock)b[i].r=Math.random()*4|0;flow(v)}while((v.ok||b.some(p=>p.a&&p.on))&&n++<60);
 if(v.ok){const i=path.find(i=>!b[i].lock);b[i].r=(b[i].r+1)%4;flow(v)}
 v.T=v.left=24+(H-3)*6+clamp(force(c.team,CALL[c.k].loc)[3]-4,0,8)+(c.team.includes('kvar')?4:0);return v}
function flow(v){const {b,H}=v,m=i=>turnMask(b[i].t,b[i].r),was=b.map(p=>p.on);b.forEach(p=>p.on=0);const q=[];if(m(v.from*HW)&8){b[v.from*HW].on=1;q.push(v.from*HW)}
 while(q.length){const i=q.pop(),x=i%HW,y=i/HW|0;for(const[d,dx,dy,o]of[[1,0,-1,4],[2,1,0,8],[4,0,1,1],[8,-1,0,2]]){const X=x+dx,Y=y+dy,j=Y*HW+X;if(m(i)&d&&X>=0&&X<HW&&Y>=0&&Y<H&&!b[j].on&&m(j)&o){b[j].on=1;q.push(j)}}}
 const e=v.to*HW+HW-1;v.ok=!!(b[e].on&&m(e)&2);return b.filter((p,i)=>p.a&&p.on&&!was[i]).length}
function hackTurn(i){const p=V.b[i];if(V.end||p.lock)return;p.r++;const al=flow(V);if(V.ok){V.end=1;buzz('win');beep(660,.1);beep(880,.1,.1);beep(1320,.25,.2)}else if(al){V.left-=3*al;beep(140,.25);W3?.shake(.3);buzz('shock');const e=$('#hk');e.classList.remove('zap');e.offsetWidth;e.classList.add('zap')}else beep(p.on?520:340,.04);hackDraw()}
function hackDraw(){document.querySelectorAll('[data-hack]').forEach((e,i)=>{const p=V.b[i];e.classList.toggle('on',!!p.on);e.firstChild.style.rotate=p.r*90+'deg'});$('#hk').classList.toggle('won',!!V.ok)}
function hackTick(dt){if(V.maze)mazeStep(dt);if(V.end){V.end-=dt;if(V.end<=0)endHack(1);return}if(S.slow)return;V.left-=dt;const e=$('#mt');if(e)e.style.width=Math.max(0,100*V.left/V.T)+'%';if(V.left<=0)endHack(0)}
function endHack(ok){const c=G.calls.find(c=>c.id==V.id);if(c&&c.s=='hack'){if(ok){S.hacks++;c.bonus=(c.bonus||0)+14+Math.round(8*Math.max(0,S.slow?0:V.left)/V.T);c.note=[`Žice su spojene: +${c.bonus}%.`,`The wires are connected: +${c.bonus}%.`]}toast(ok?_('Struja teče: +','Power is flowing: +')+c.bonus+'%':_('Osigurač je iskočio. Tim nastavlja ručno.','The fuse blew. The team carries on by hand.'));if(!ok)beep(170,.3);ready(c);achieve();save()}close()}

/* ---------- nevolje na terenu / trouble in the field ----------
   Tim zove usred misije (c.s=='jam', c.jam={i: ko zove, j: koja nevolja}). Pomoć +6% i još jedan član, rizik +15% ili -20% i povreda,
   povlačenje vraća poziv u red, a ćutanje -10%. */
const JAMT=12,jamOf=c=>JAM[c.jam.i][c.jam.j];
const trouble=c=>G.mode!=2&&(G.mode||G.lvl>1)&&!c.jam&&!CALL[c.k].ch&&!HACK[c.k]&&!c.mini&&!own(c.k)&&!BOSS.test(c.k)&&(G.jams||0)<2,foreseen=c=>c.team.includes('mrak')&&mst('mrak'),jamable=c=>trouble(c)&&!foreseen(c);
function jamStart(c){const f=c.team.flatMap(i=>JAM[i].map((_,j)=>({i,j}))).filter(x=>!(G.jseen||=[]).includes(x.i+x.j));if(!f.length)return false;c.jam=pickR(f);G.jseen.push(c.jam.i+c.jam.j);G.jams=(G.jams||0)+1;c.s='jam';c.t=c.T=JAMT;buzz('alarm');toast(nm(c.jam.i)+': '+_('nevolja na terenu!','trouble in the field!'));beep(880,.08);beep(660,.08,.12);beep(880,.12,.24);return true}
const jamRisk=c=>{const m=jamOf(c);return Math.round(clamp(60+9*(force(c.team,CALL[c.k].loc)[m.k]-m.n-extra()),25,92))};
const jamHelp=(c,i)=>chance({...c,bonus:(c.bonus||0)+6},[...c.team,i]);
function jamDo(c,x,h){const {i}=c.jam,m=jamOf(c),plus=v=>c.bonus=(c.bonus||0)+v;
 if(x=='help'){if(!h||!can(h))return null;hero(h,'out',99);mood(h,-12);c.s='help';c.h=h;c.t=c.T=Math.max(2,c.go*.7*(h=='promaja'?.5:1));bondUp(i,1);S.jams++;c.note=[`${HERO[h].n[0]} stiže u pomoć: +6%.`,`${HERO[h].n[1]} came to help: +6%.`];save();return['Drž’te se, pomoć je krenula.','Hold on, help is on the way.']}
 if(x=='back'){for(const k of c.team){hero(k,'back',c.go);mood(k,6)}bondUp(i,2);drop(c);G.queue.push({at:G.t+8,k:c.k,echo:c.echo,mini:false,jam:-1});save();return BACK[i]}
 if(x=='risk'){const win=Math.random()*100<jamRisk(c);ready(c);if(win){plus(15);S.jams++;c.note=['Rizik se isplatio: +15%.','The risk paid off: +15%.']}else{plus(-20);bondUp(i,-3);if(item(i)!='kaciga')G.h[i].hurt=30;c.note=['Rizik se nije isplatio: -20%.','The risk didn’t pay off: -20%.']}achieve();save();return win?m.w:m.l}
 plus(-10);bondUp(i,-3);c.note=['Tim je zvao, a niko se nije javio: -10%.','The team called and nobody answered: -10%.'];ready(c);save();return null}
function jamPick(x){const c=G.calls.find(c=>c.id==V.id);if(!c||c.s!='jam')return close();if(typing)typeEnd();
 if(x=='help'||x=='undo')return show({...V,st:x=='help'?'help':''});
 const h=HERO[x]?x:null,i=c.jam.i,out=jamDo(c,h?'help':x,h);if(!out)return;beep(h||x=='back'?520:c.bonus>0?880:180,.15);show({...V,st:'',out,who:h||i,call:x=='risk'})}

/* ---------- odlasci i kraj / departures and the ending ----------
   S.gone[ko] = smena od koje ga nema, S.part[smena] = odluka pre te smene je doneta, S.off[ko] = smena koju preskače */
const CUTAT=11,cine=()=>/^(scn|part|fin|shop|van|dawn)$/.test(V.t),gone=()=>Object.keys(S.gone);
const crew=()=>IDS.filter(i=>!S.gone[i]&&(i!='vule'||S.flags.vuk>0)),unity=()=>{const c=crew();return c.reduce((a,i)=>a+bond(i),0)/c.length};
function parting(l){if(l!=S.lv||S.stars[l]||S.part[l])return null;const p={t:'part',lvl:l,loc:'hq',wx:''};
 if(l==LAST)return gone().length?{...p,k:'back',st:'pick'}:null;
 if(l==CUTAT)return{...p,k:'cut',st:'ask'};
 if(l<4||gone().length>1)return null;
 const q=squad(0,l).filter(i=>i!='kvar'&&bond(i)<=WARY).sort((a,b)=>bond(a)-bond(b))[0];return q?{...p,k:'quit',st:'ask',id:q}:null}
function partDo(x){const i=V.id,l=V.lvl,end=(m,who=i)=>{S.part[l]=1;achieve();save();beep(420,.12);show({...V,st:'end',m,id:who})},leave=()=>{S.gone[i]=l;delete S.eq[i]};
 if(x=='go')return start(0,l);if(V.st=='end')return;
 if(HERO[x]){if(V.k=='cut')return show({...V,st:'sure',id:x});if(V.k=='back'&&S.gone[x]){delete S.gone[x];S.came.push(x);if(x!='kvar')S.bond[x]=Math.max(55,S.bond[x]);return end(PART[x].back,x)}return}
 if(x=='pick')return show({...V,st:'pick',id:null});
 if(x=='undo'&&V.k=='cut')return show({...V,st:'ask',id:null});
 if(x=='none'&&V.k=='back')return end(['Dobro. Onda idemo sa onima koji su tu. Zatvori vrata, duva.','All right. We go with the ones who are here. Shut the door, there’s a draught.'],'radoje');
 if(x=='sign'&&V.k=='cut'){S.flags.potpis=1;crew().forEach(i=>bondUp(i,6));return end(['Potpis je tvoj, pa je i krivica tvoja. Tim je sve čuo kroz vrata. Prave se da nisu, ali neko je već skuvao kafu.','Your signature, so your fault. The team heard it all through the door. They pretend they didn’t, but somebody has already made coffee.'],'radoje')}
 if(x=='yes'&&V.k=='cut'){leave();S.coins+=150;crew().forEach(i=>bondUp(i,-6));return end(PART[i].cut)}
 if(V.k!='quit')return;
 if(x=='sorry'&&!S.plea[i]){S.plea[i]=1;S.off[i]=l;S.bond[i]=48;return end(PART[i].stay)}
 if(x=='pay'&&S.coins>=80){S.coins-=80;S.bond[i]=42;return end(PART[i].stay)}
 if(x=='let'){leave();return end(PART[i].bye)}}
/* završnica */
const finale=()=>{G=null;clearMap();prev=[];show({t:'fin',st:'ask',loc:'sat',wx:'eho'})};
const canShare=()=>!gone().length&&unity()>=60;
function finDo(x){if(x=='ask')return finale();
 if(V.st=='ask'){if(x=='share'&&!canShare())return;const k={share:'zajedno',chair:'stolica'}[x]||(gone().length<2&&unity()>=45?'jutro':'tisina');S.end=k;if(!S.ends.includes(k))S.ends.push(k);achieve();save();beep(520,.2);beep(780,.3,.2);return playFilm('k_'+k,()=>show({t:'fin',st:'txt',k,i:0,loc:ENDS[k].loc,wx:ENDS[k].wx||''}))}
 if(typing)return typeEnd();show(V.i<ENDS[V.k].x.length-1?{...V,i:V.i+1}:{...V,st:'fate'})}

/* ---------- obračun / showdown ----------
   Tri poteza protivnika. Za svaki biraš ko odgovara, pa zaustavljaš kazaljku u zelenom.
   Svaki protivnik ima svoj trik (FOE.trick), jači u kasnijim delovima.
   Uspeh menja c.bonus od -15 do +24, a ishod i dalje presuđuje kazaljka sreće. */
const PTS=[-5,5,8];
function newDuel(c){const r=CALL[c.k].req,F=FOE[foeOf(c.k)],st=STAT.map((_x,k)=>[k,r[k]+Math.random()*2.5]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);c.bonus=0;return{t:'duel',id:c.id,r:0,st:'pick',mv:shuffle(st).map(k=>pickR(F.mv.filter(m=>m[0]==k))),used:{},res:[],who:null}}
const skill=(c,i,k)=>Math.max(0,eff(i)[k]-(G.h[i].hurt?1:0)+local(i,CALL[c.k].loc)-2*(V.used[i]||0)),zone=v=>clamp(.12+v*.045,.12,.58);
const grade=(x,c,w)=>{const d=Math.abs(x-c);return d<w*.15?2:d<w/2?1:0};
const duelCall=()=>G.calls.find(c=>c.id==V.id);
function aim(i){const c=duelCall();if(!c||V.st!='pick'||!c.team.includes(i))return;const w=zone(skill(c,i,V.mv[V.r][0]));aimAt(i,w,FOE[foeOf(c.k)].trick,+c.k.slice(-1));beep(620,.06);show()}
function aimAt(i,w,trick,part){let c,f=null;if(trick=='fake'){w=Math.min(w,.4);c=w/2+.02+Math.random()*(.46-w);f=c+.5;if(Math.random()<.5)[c,f]=[f,c]}else{if(trick=='hop')w=Math.min(w,.42);c=w/2+.06+Math.random()*(.88-w)}
 Object.assign(V,{st:'aim',who:i,w,w0:w,c,c0:c,f,x:0,tt:0,el:0,dir:1,flip:.7+Math.random(),hop:1.3,left:7,trick,pw:[0,.7,1,1.3][part]*(calm?.6:1)})}
function trickTick(dt){const e=V.el+=dt,p=V.pw;let v=1,dim=1;
 if(V.trick=='burn')V.w=V.w0*Math.max(.45,1-.13*p*e);
 else if(V.trick=='wind')V.c=clamp(V.c0+Math.sin(e*1.5)*.15*p,V.w/2,1-V.w/2);
 else if(V.trick=='tide')V.w=V.w0*(.75+.28*Math.cos(e*2.4*p));
 else if(V.trick=='rush')v=1+Math.min(1.4,e*.24*p);
 else if(V.trick=='back'){V.flip-=dt;if(V.flip<=0){V.dir*=-1;V.flip=(.5+Math.random()*1.1)/p}}
 else if(V.trick=='dark')dim=e%1.7<.45+.35*p&&e>.8?0:1;
 /* pre skoka polje zatreperi, pa pređe na drugu polovinu */
 else if(V.trick=='hop'){V.hop-=dt;if(V.hop<=0){const lo=V.w/2,hi=1-V.w/2,far=V.c<.5?[Math.min(hi,V.c+.22),hi]:[lo,Math.max(lo,V.c-.22)];V.c=far[0]+Math.random()*(far[1]-far[0]);V.hop=(1+Math.random()*.7)/p}dim=V.hop<.24?.35:1}
 const z=$('#zn'),f=$('#fz');if(z){z.style.left=(V.c-V.w/2)*100+'%';z.style.width=V.w*100+'%';z.style.opacity=dim}if(f)f.style.opacity=clamp(1-(e-1.1*p)*2,0,1);
 return v*V.dir}
function strike(){const c=duelCall();if(!c||V.st!='aim')return;const q=grade(V.x,V.c,V.w);V.res.push(q);c.bonus+=PTS[q];if(!q)mood(V.who,-6);if(q==2)cutQ.unshift([V.who,['Savršen udarac','Perfect strike'],'duel']);V.st='after';V.left=1.7;if(V.r>1)duelEnd(foeOf(c.k),V.res.reduce((a,x)=>a+x,0));W3?.beast(q?'hit':'atk',q==2);
 buzz(['miss','hit','perfect'][q]);if(q)beep(q==2?990:700,.15),q==2&&beep(1320,.2,.1);else beep(120,.35);show()}
function duelNext(){const c=duelCall();if(!c)return close();V.used[V.who]=(V.used[V.who]||0)+1;if(V.r<2){V.r++;V.st='pick';V.who=null;return show()}
 S.duels++;if(V.res.every(q=>q==2)){S.ace++;c.ace=1}achieve();save();if(CALL[c.k].ch){c.s='ask';c.t=c.T=14;openPin(c.id)}else show(resolve(c))}
function duelTick(dt){if(V.st=='aim'){if(S.slow)V.left=9;V.tt+=dt*(calm?.6:.95+V.r*.17)*trickTick(dt);V.x=1-Math.abs((V.tt%2+2)%2-1);V.left-=dt;const e=$('#ndl');if(e)e.style.left=V.x*100+'%';if(V.left<=0)strike()}else if(V.st=='after'){V.left-=dt;if(V.left<=0)duelNext()}}

/* ---------- prozori ---------- */
const stats=(st,x=0)=>`<div class="st">${st.map((v,i)=>`<span>${icon(i)}${Math.max(0,v-x)}</span>`).join('')}</div>`;
/* petougao: r je šta poziv traži (null dok se ne zna), f šta tim nudi. Svaki vrh je jedna osobina, a stari oblik klizi u novi */
let radWas='';
function radar(r,f,cls=''){const R=52,m=r?Math.max(4,...r)*1.15:Math.max(9,...f),at=(k,q)=>{const a=(k*72-90)*Math.PI/180;return[100+Math.cos(a)*q,80+Math.sin(a)*q]},P=a=>a.map((v,k)=>at(k,R*(.12+.88*Math.min(1,v/m))).map(x=>x.toFixed(1)).join()).join(' '),ring=q=>`<polygon class="g" points="${STAT.map((_x,k)=>at(k,R*q).map(x=>x.toFixed(1)).join()).join(' ')}"/>`,now=P(f),was=radWas&&!calm&&radWas!=now?radWas:'';radWas=now;
 return`<svg class="rad ${cls}" viewBox="12 0 204 152" role="img" aria-label="${STAT.map((s,k)=>r&&!r[k]?'':`${tr(s)} ${f[k]}${r?' / '+r[k]:''}`).filter(Boolean).join(', ')}">${ring(1)}${ring(.6)}${STAT.map((_x,k)=>{const[x,y]=at(k,R);return`<path class="g" d="M100 80L${x.toFixed(1)} ${y.toFixed(1)}"/>`}).join('')}${r?`<polygon class="r" points="${P(r)}"/>`:''}<polygon class="f" points="${now}">${was?`<animate attributeName="points" from="${was}" to="${now}" dur=".35s" calcMode="spline" keyTimes="0;1" keySplines=".16 1 .3 1"/>`:''}</polygon>${STAT.map((_x,k)=>{const[x,y]=at(k,R+(k?17:13)),o=r?!r[k]?'z':f[k]>=r[k]?'y':'n':'';return`<g class="${o}" transform="translate(${(x-(k==1||k==2?8:k==4&&r?31:k?22:15)).toFixed(1)} ${(y-7).toFixed(1)})"><path d="${IP[k]}" transform="scale(.64)"/><text x="16" y="11">${r?r[k]?f[k]+'/'+r[k]:'':f[k]}</text></g>`}).join('')}</svg>`}
const B=(a,sr,en,c='ghost',d='')=>`<button class="btn ${c}" data-a="${a}" ${d}>${_(sr,en)}</button>`;
const mine=()=>[...squad(1),...SEAIDS.slice(0,S.sea)];
/* biranje talenta: dva dugmeta za svakog ko je stigao do trećeg nivoa */
const talBtns=i=>`<div class="tal">${TAL[i].map((t,n)=>`<button data-tal="${i},${n}"><b>${tr(t[0])}</b><small>${tr(t[1])}</small></button>`).join('')}</div>`;
function talents(){const ids=(G?G.team:mine()).filter(i=>S.h[i].l>=TLVL&&S.tal[i]==null);return ids.length?`<h3>${_('Izaberi talenat','Choose a talent')}</h3>${ids.map(i=>`<div class="talrow"><div class="t">${face(i)}<b>${nm(i)}</b></div>${talBtns(i)}</div>`).join('')}`:''}
/* tvoj nivo i izbor veštine */
const meFree=()=>S.me.l-1-S.me.sk.reduce((a,b)=>a+b,0);
function meBox(){if(daily())return'';const m=S.me,n=meFree();return`<div class="mebox ${n?'new':''}"><div class="need"><div><span>${_('Tvoj nivo','Your level')} ${m.l}</span><u><i style="width:${m.l>=MEMAX?100:100*m.xp/m.l/10}%"></i></u><span>${m.l>=MEMAX?'max':m.xp+' / '+m.l*10}</span></div></div>${n?`<b>${_('Izaberi svoju veštinu','Choose your skill')}</b><div class="tal">${SKILL.map((s,k)=>m.sk[k]>2?'':`<button data-me="${k}"><b>${tr(s[0])} ${'I'.repeat(m.sk[k]+1)}</b><small>${tr(s[1][m.sk[k]])}</small></button>`).join('')}</div>`:''}${m.sk.some(x=>x)?`<small>${SKILL.map((s,k)=>m.sk[k]?`<b>${tr(s[0])} ${'I'.repeat(m.sk[k])}</b>: ${s[1].slice(0,m.sk[k]).map(tr).join(' ')}`:'').filter(Boolean).join('<br>')}</small>`:''}</div>`}
const plus=i=>S.h[i].st.map((v,k)=>`<button class="plus" data-up="${i},${k}" aria-label="${tr(STAT[k])} +1" ${v>8?'disabled':''}>${icon(k)}${v} +</button>`).join('');
function points(){if(daily())return'';const ids=(G?G.team:mine()).filter(i=>S.h[i].pts);return meBox()+talents()+(ids.length?`<h3>${_('Novi poeni za tim','New points for the team')}</h3><div class="pick">${ids.map(i=>`<div class="c"><div class="t">${face(i)}${nm(i)}</div>${plus(i)}</div>`).join('')}</div>`:'')}
const star=(on,i,w=70)=>`<svg class="${on?'on':''}" style="--i:${i}" width="${w}" height="${w}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l3.300 7 7.700.900-5.700 5.200 1.500 7.600L12 18l-6.800 3.700 1.500-7.600L1 8.900 8.700 8z"/></svg>`;
const gearList=()=>`<h3>${_('Oprema','Gear')} ${S.items.length} / ${Object.keys(ITEM).length}</h3>${S.items.length?`<div class="own">${S.items.map(k=>`<div>${good(k)}<span><b>${tr(ITEM[k][0])}</b><small>${tr(ITEM[k][1])}</small></span></div>`).join('')}</div>`:''}<small>${shopOn()?_('Opremu prodaje Svraka, u trafici na pijaci.','Gear is sold by the Magpie, at her kiosk on the market.'):_('Trafika na pijaci otvara se kad preživiš prvu noć.','The kiosk on the market opens once you survive the first night.')}</small>`;
const coin=()=>`<span class="tag">${S.coins} ${_('novčića','coins')}</span>`;
const foggy=c=>G.wx=='magla'&&!G.team.includes('vule')&&!G.team.some(i=>item(i)=='lampa')&&!S.known.includes(c.k);
const wavePath=(v,a=34)=>{let p='';for(let x=0;x<=400;x+=4)p+=(x?'L':'M')+x+' '+(60+a*Math.sin(x/400*Math.PI*2*(2+v*.07))).toFixed(1);return p};
const shareText=()=>_(`Tmurovac, dnevna smena ${S.daily.d}: ${S.daily.s} poena, rešeno ${S.daily.ok}, propalo ${S.daily.bad}.`,`Tmurovac daily shift ${S.daily.d}: ${S.daily.s} points, ${S.daily.ok} solved, ${S.daily.bad} failed.`);
const pic=k=>k=='kvar1'||k=='kvar2'?`<img class="ban" src="img/kvar-full.webp" alt="" style="object-position:50% 22%">`:PIC(k)?`<img class="ban" src="img/${PIC(k)}.webp" alt="">`:'';
/* razgovor: veliki portret i tekst koji se ispisuje */
const vn=(id,text,btns,head='',row='')=>`<div class="vn"><div class="vnp">${photo(id,'',V.t=='off'?'low':'talk')}</div><div class="vnb"><b>${tr(NPC[id]||HERO[id].n)}</b>${head}<p data-ty="${id}">${text}</p><div class="vna ${row}">${btns}</div></div></div>`;
const VIEW={...TVIEW,...MVIEW,
 /* ko ide na more: pet mesta u kombiju */
 van:()=>{const c=crew(),n=Math.min(SEATS,c.length);return`<div class="sheet"><div><small>${V.lvl+1}. ${tr(LEVEL[V.lvl].n)}</small><h2>${_('Kombi za more ima pet mesta','The van to the sea has five seats')}</h2></div><p>${_('Do Suvog Zatona ima dva sata puta. Ostali čuvaju Tmurovac, a na obali te čekaju domaći.','Dry Cove is two hours away. The others look after Tmurovac, and locals are waiting for you on the coast.')}</p><div class="deck">${c.map(i=>`<button data-seat="${i}" class="${V.sel.includes(i)?'on':''}" aria-pressed="${V.sel.includes(i)}">${photo(i)}<b>${nm(i)}</b>${stats(eff(i))}</button>`).join('')}</div><div class="row acts">${B('menu','Meni','Menu')}<button class="btn go" data-a="drive" ${V.sel.length<n?'disabled':''}>${_('Kreni','Drive')} ${V.sel.length} / ${n}</button></div></div>`},
 dawn:()=>{const E=DAWN[V.k];if(V.st=='fate')return`<div class="sheet wide"><div><small>${_('Kraj trećeg poglavlja','End of chapter three')}</small><h2>${tr(E.n)}</h2></div><div class="fates">${SEAIDS.map(i=>`<div>${photo(i)}<p><b>${tr(HERO[i].n)}</b>${tr(PART[i].fate[bond(i)>=50?0:1])}</p></div>`).join('')}</div>${B('menu','Meni','Menu','go')}</div>`;
  return`<div class="vn cap"><div class="vnb"><b>${tr(E.n)}</b><p data-ty>${tr(E.x[V.i])}</p><div class="vna row">${B('dawnext','Dalje','Next','go')}</div></div></div>`},
 shop:()=>{const s=S.shop;V.line??=greet();const t=TALKS[s.tk],card=(k,n,x,done,lbl)=>{const p=price(k);return`<button class="gc ${done?'sold':''} ${S.coins<p&&!done?'poor':''}" data-shop="${k}" ${done?'disabled':''}>${good(k)}<b>${n}</b><small>${x}</small><em>${done?lbl||_('Prodato','Sold'):p+' '+_('novčića','coins')}</em></button>`};
  return`<div class="kiosk"><div class="kp ${V.old?'stay':''}">${photo('svraka')}</div><div class="kb"><div class="bub"><div class="row"><b>${tr(NPC.svraka)}</b>${coin()}${s.rel>=PALS?`<small>${_('cena za prijatelje: -10%','friends’ price: -10%')}</small>`:''}</div><p data-ty="svraka">${tr(V.line)}</p>${V.got?`<div class="got">${good(V.got)}<b>${tr(V.n)}</b></div>`:''}
  ${V.ask?`<div class="vna">${[0,1].map(j=>`<button class="btn" data-shop="a${j}">${tr(t[j+1][0])}</button>`).join('')}</div>`:V.then?`<button class="btn go" data-shop="then">${_('Dalje','Next')}</button>`:''}</div>
  ${V.ask?'':`<div class="goods">${s.it.map(k=>{const a=ITEM[k]||CHARM[k];return card(k,tr(a[0]),(CHARM[k]?`<i>${_('Za jednu noć','For one night')}.</i> `:'')+tr(a[1]),s.sold.includes(k))}).join('')}${card('surp',_('Umotano u novine','Wrapped in Newspaper'),_('Ni Svraka ne zna šta je unutra','Even the Magpie doesn’t know what’s inside'),s.sur,_('Otvoreno','Opened'))}</div>
  ${S.night.length?`<small>${_('Spremno za sledeću smenu','Ready for the next shift')}: ${S.night.map(k=>tr(CHARM[k][0])).join(', ')}.</small>`:''}
  <div class="row acts2">${t&&!s.td?`<button class="btn" data-shop="talk">${_('Popričaj','Have a chat')}</button>`:''}${s.re?'':`<button class="btn" data-shop="re" ${S.coins<REROLL?'disabled':''}>${_('Šta još imaš?','What else have you got?')} ${REROLL}</button>`}${S.items.length?B('team','Podeli opremu','Hand out gear',''):''}${B('back','Zatvori','Close','go')}</div>`}</div></div>`},
 /* novi nivo: portret u zracima, poen za osobinu, talenat na trećem i majstorska moć na petom nivou */
 lvl:()=>{const i=V.q[0],h=S.h[i],gold=h.l>=MLVL,old=V.seen;V.seen=1;return`<div class="lvup ${gold?'gold':''} ${old?'still':''}">${h.l==MLVL?`<div class="lvp evo"><i class="rays"></i><img class="was" src="img/${i}-full.webp" alt="">${photo(i,'class="now"','pow')}<i class="fl"></i>${Array.from({length:18},(_x,n)=>`<u style="--a:${n*20+n%3*7}deg;--d:${150+n*53%130}px;--s:${5+n%4*2}px"></u>`).join('')}<b>${h.l}</b></div>`:`<div class="lvp"><i class="rays"></i>${photo(i)}<b>${h.l}</b></div>`}<div class="lvb"><div><small>${_('Novi nivo','Level up')}</small><h2>${tr(HERO[i].n)}</h2></div>
  ${h.l==MLVL?`<div class="up mast"><small>${_('Majstorska moć','Master power')}</small><b>${tr(MASTER[i][0])}</b>${tr(MASTER[i][1])}</div>`:''}${radar(null,eff(i))}
  ${h.pts?`<b>${_('Izaberi šta jača','Choose what gets stronger')}</b><div class="pl5">${plus(i)}</div>`:''}${h.l>=TLVL&&S.tal[i]==null?`<b>${_('Izaberi talenat','Choose a talent')}</b>${talBtns(i)}`:''}${h.pts||h.l>=TLVL&&S.tal[i]==null?B('lvnext','Kasnije, u prozoru Tim','Later, on the Team screen'):B('lvnext','Dalje','Continue','go')}</div></div>`},
 scn:()=>{const s=scnOf(),c=stepOf(),l=V.rep||c.w||c,ask=c.w&&!V.rep,stay=V.last==l[0];V.last=l[0];
  const chips=V.d?Object.entries(V.d).filter(([i,d])=>d&&(i=='kvar'||HERO[i])).map(([i,d])=>[i,d]):[],all=chips.length>5;
  return vn(l[0],_(l[1],l[2]),ask?`<div class="think" ${S.slow?'hidden':''}><i id="think" style="width:${100*V.left/THINK}%"></i></div>${c.o.map((o,j)=>`<button class="btn" data-say="${j}">${tr(o[0])}</button>`).join('')}${S.slow?`<button class="btn ghost" data-say="-1">${_('Ćuti','Say nothing')}</button>`:`<small class="hush">${_('Ćutanje je takođe odgovor.','Silence is an answer too.')}</small>`}`:B('skipscn','Preskoči','Skip')+B('scnext','Dalje','Next','go'),
   `<small class="where">${tr(s.n)}</small>${all?`<div class="chips"><span class="up1">${_('Ceo tim ti više veruje','The whole team trusts you more')}</span></div>`:chips.length?`<div class="chips">${chips.map(([i,d])=>`<span class="${d>0?'up1':'dn1'}">${nm(i)}: ${d>6?_('mnogo više poverenja','much more trust'):d>0?_('više poverenja','more trust'):d<-6?_('mnogo manje poverenja','much less trust'):_('manje poverenja','less trust')}</span>`).join('')}</div>`:''}`,ask?'opts':'row').replace('class="vnp"',`class="vnp${stay?' stay':''}"`)},
 part:()=>{const P=(x,sr,en,c='',d='')=>`<button class="btn ${c}" data-part="${x}" ${d}>${_(sr,en)}</button>`,deck=ids=>`<div class="deck">${ids.map(i=>`<button data-part="${i}">${photo(i)}<b>${nm(i)}</b><span class="v">${_('Veruje ti','Trusts you')} ${bond(i)}%</span></button>`).join('')}</div>`,i=V.id;
  if(V.st=='end')return vn(i,tr(V.m),P('go','Na smenu','To the shift','go'),'','row');
  if(V.k=='quit')return vn(i,tr(PART[i].quit),(S.plea[i]?'':P('sorry','Greška je moja. Uzmi noćas slobodno, pa ostani.','I was wrong. Take tonight off, and stay.'))+P('pay','Ostani. Evo povišice: 80 novčića.','Stay. Here’s a raise: 80 coins.','',S.coins<80?'disabled':'')+P('let','Idi, ako moraš.','Go, if you must.'),`<small class="where">${_('Želi da ode iz tima','Wants to leave the team')}</small>`,'opts');
  if(V.k=='back')return`<div class="sheet"><div><small>${_('Ova odluka se pamti','This decision will be remembered')}</small><h2>${_('Jedan poziv pre poslednje smene','One call before the last shift')}</h2></div><p>${_('Radoje ti gura telefon preko stola. Linija će izdržati još samo jedan razgovor. Koga zoveš nazad?','Radoje pushes the phone across the desk. The line will hold for one more conversation. Who do you call back?')}</p>${deck(gone())}${P('none','Nikoga. Snaći ćemo se.','Nobody. We’ll manage.','ghost')}</div>`;
  if(V.st=='ask')return vn('radoje',_('Iz opštine je stigao dopis. Grad je spasen, pa smo sad preskupi. Traže da jedno ime skinemo sa spiska do noćas. Ili da neko potpiše da odgovara za sve nas.','A letter came from the council. The town is saved, so now we cost too much. They want one name off the list by tonight. Or somebody signs to answer for all of us.'),P('sign','Niko ne ide. Potpisujem ja.<br><small>Tim ti više veruje, ali smene 12, 13 i 14 počinješ sa manje poverenja grada</small>','Nobody goes. I’ll sign.<br><small>The team trusts you more, but shifts 12, 13 and 14 start with less town trust</small>')+P('pick','Daj mi spisak.<br><small>Jedno odlazi. +150 novčića, a ostali to pamte</small>','Give me the list.<br><small>One leaves. +150 coins, and the others remember</small>'),`<small class="where">${_('Ova odluka se pamti','This decision will be remembered')}</small>`,'opts');
  if(V.st=='sure')return`<div class="sheet"><div class="t row">${photo(i,'class="lone"')}<div><h2>${tr(HERO[i].n)}</h2><p>${_('Skidaš ovo ime sa spiska?','Take this name off the list?')}</p></div></div>${P('yes','Da, skini sa spiska','Yes, take it off')}${P('pick','Ne, nazad','No, go back','ghost')}</div>`;
  return`<div class="sheet"><h2>${_('Čije ime skidaš?','Whose name comes off?')}</h2>${deck(squad(0,V.lvl))}${P('undo','Nazad','Back','ghost')}</div>`},
 fin:()=>{const F=(x,sr,en,c='',d='')=>`<button class="btn ${c}" data-fin="${x}" ${d}>${_(sr,en)}</button>`,E=ENDS[V.k];
  if(V.st=='ask')return vn('obrad',_('Izveli ste me, hvala vam. Ali trinaesti sat je i dalje tu, a u njemu zvoni. Čujem ga i odavde. Neko mora da kaže šta ćemo s tim. Ja sam svoje odgovorio, sad je red na vas.','You got me out, thank you. But the thirteenth hour is still there, and it’s ringing. I can hear it from here. Somebody has to say what we do about it. I’ve done my answering. Now it’s your turn.'),
   F('share','Delimo ga, svako po jednu noć.<br><small>'+(canShare()?'Tim ti veruje i svi su tu':gone().length?'Treba da ceo tim bude tu':'Tim ti još ne veruje dovoljno: '+Math.floor(unity())+'% od 60%')+'</small>','We share it, one night each.<br><small>'+(canShare()?'The team trusts you, and everyone is here':gone().length?'This needs the whole team':'The team doesn’t trust you enough yet: '+Math.floor(unity())+'% of 60%')+'</small>','',canShare()?'':'disabled')
   +F('close','Zatvori ga zauvek.<br><small>Pozivi koji su još unutra ostaju unutra</small>','Close it for good.<br><small>The calls still inside stay inside</small>')+F('chair','Ja ostajem da se javljam.<br><small>Neko mora</small>','I’ll stay and answer.<br><small>Somebody has to</small>'),`<small class="where">${_('Poslednja odluka','The last decision')}</small>`,'opts');
  if(V.st=='txt')return`<div class="vn cap"><div class="vnb"><b>${tr(E.n)}</b><p data-ty>${tr(E.x[V.i])}</p><div class="vna row">${F('next','Dalje','Next','go')}</div></div></div>`;
  return`<div class="sheet wide"><div><small>${_('Kraj','Ending')}: ${S.ends.length} / ${Object.keys(ENDS).length}</small><h2>${tr(E.n)}</h2></div><div class="fates">${IDS.filter(i=>i!='vule'||S.flags.vuk>0).map(i=>`<div class="${S.gone[i]?'left':''}">${photo(i)}<p><b>${tr(HERO[i].n)}</b>${S.gone[i]?`<small>${_('Više nije u timu','No longer on the team')}</small>`:''}${tr(PART[i].fate[!S.gone[i]&&bond(i)>=50?0:1])}</p></div>`).join('')}</div><div class="row">${F('ask','Drugačija odluka','Choose differently','ghost')}${B('menu','Meni','Menu','go')}</div></div>`},
 hack:()=>{if(V.maze)return mazeHTML();const c=G.calls.find(c=>c.id==V.id),W=['M50 50V-2','M50 50H102','M50 50V102','M50 50H-2'],d=t=>W.filter((_,i)=>t>>i&1).join(''),tm=c.team,cell=(p,i)=>{const [x,y]=[i%HW,i/HW|0];return`<button data-hack="${i}" class="${p.on?'on':''} ${p.a?'al':''} ${p.lock?'lock':''}" aria-label="${_('Relej','Relay')} ${y+1}, ${x+1}${p.a?', alarm':''}" ${p.lock?'disabled':''}><svg viewBox="0 0 100 100" style="rotate:${p.r*90}deg"><path d="${d(p.t)}"/><circle cx="50" cy="50" r="11"/></svg></button>`};
  return`<div class="sheet hk"><div><small>${tr(CALL[V.k].x[0])}</small><h2>${tr(HACK[V.k])}</h2></div><p>${_('Pritisni relej da ga okreneš. Provedi struju sleva do sijalice desno.','Tap a relay to turn it. Lead the power from the left to the lamp on the right.')}${V.b.some(p=>p.a)?' '+_('Crveni releji su alarm: ako dobiju struju, gubiš 3 sekunde.','Red relays are alarms: if they get power, you lose 3 seconds.'):''}</p>
  <div id="hk" class="${V.ok?'won':''}" style="--h:${V.H}"><i class="src" style="grid-row:${V.from+1}"></i><div class="bd">${V.b.map(cell).join('')}</div><i class="lamp" style="grid-row:${V.to+1}"></i></div>
  <div class="tl" ${S.slow?'hidden':''}><i id="mt" style="width:${100*V.left/V.T}%"></i></div>${tm.includes('kvar')?`<small>${_('Dr Kvar je već spojila dva releja i kupila malo vremena.','Dr Breakdown has already set two relays and bought some time.')}</small>`:''}${tm.includes('mrak')?`<small>${_('Mrakova senka je ugasila alarme.','Murk’s shadow has switched off the alarms.')}</small>`:''}${B('hackquit','Ostavi žice, neka rade ručno','Leave the wires, do it by hand')}</div>`},
 jam:()=>{const c=G.calls.find(c=>c.id==V.id),J=(x,sr,en,d='')=>`<button class="btn" data-jam="${x}" ${d}>${_(sr,en)}</button>`;
  if(V.out)return vn(V.who,tr(V.out),V.call?`<button class="btn go" data-pin="${V.id}">${_('Pročitaj ishod','Read the outcome')}</button>`:B('close','Nazad na posao','Back to work','go'),V.call?`<div class="chips"><span class="${c.bonus>0?'up1':'dn1'}">${tr(c.note)}</span></div>`:'','row');
  const m=jamOf(c),free=G.team.filter(can),bar=`<div class="think" ${S.slow?'hidden':''}><i id="think" style="width:${100*c.t/c.T}%"></i></div>`;
  if(V.st=='help')return`<div class="sheet"><div><small>${tr(CALL[c.k].x[0])}: ${_('sada','now')} ${chance(c,c.team)}%</small><h2>${_('Ko ide u pomoć?','Who goes to help?')}</h2></div>${bar}<div class="deck">${free.map(i=>`<button data-jam="${i}">${photo(i)}<b>${nm(i)}</b><span class="v">${_('Šansa','Odds')} ${jamHelp(c,i)}%</span></button>`).join('')}</div>${J('undo','Nazad','Back')}</div>`;
  return vn(c.jam.i,tr(m.x),bar+J('help',`Šaljem pomoć.<br><small>${free.length?'Još neko ide na teren, a šansa raste':'Niko nije slobodan'}</small>`,`Sending help.<br><small>${free.length?'One more person goes out, and the odds go up':'Nobody is free'}</small>`,free.length?'':'disabled')+J('risk',`${tr(m.r)}.<br><small>${tr(STAT[m.k])}, uspeh ${jamRisk(c)}%. Uspe li: +15% za misiju. Ako ne: -20% i povreda</small>`,`${tr(m.r)}.<br><small>${tr(STAT[m.k])}, ${jamRisk(c)}% to work. If it does: +15% for the mission. If not: -20% and an injury</small>`)+J('back','Povlačite se.<br><small>Tim se vraća bez povreda, a poziv će zvoniti ponovo</small>','Pull out.<br><small>The team comes back unhurt, and the call will ring again</small>'),`<small class="where">${tr(CALL[c.k].x[0])}, ${tr(LOC[CALL[c.k].loc][2])}. ${_('Šansa sada','Odds now')}: ${chance(c,c.team)}%</small>`,'opts')},
 boss:()=>{const c=G.calls.find(c=>c.id==V.id),x=CALL[c.k].x;return`<div class="sheet paper"><img class="ban tall" src="img/${PIC(c.k)||'kvar-full'}.webp" alt=""><div><small>${_('Veliki događaj','Major event')}: ${tr(LOC[CALL[c.k].loc][2])}</small><h2>${tr(x[0])}</h2></div><p>${tr(x[1])}</p>${B('close','Prvo ostali pozivi','Other calls first')}<button class="btn go" data-pin="${c.id}">${_('Biraj tim','Choose the team')}</button></div>`},
 menu:()=>{const l=S.lv,done=S.stars[LAST],it=(d,a,b,x='',c='')=>[d,a,b,x,c],dk=desky(),IT={'data-a="shifts"':'map','data-a="endless"':'glass','data-a="daily"':'cal','data-a="team"':'team','data-a="shop"':'kiosk','data-a="base"':'house','data-a="album"':'album','data-a="help"':'book','data-a="set"':'radio'};return`<div class="title"><button class="lang" data-a="lang">${_('English','Srpski')}</button><div class="logo"><h1>Tmurovac</h1><p>${_('Noćna smena je tvoja. Grad zove, a ti biraš koga šalješ.','The night shift is yours. The town calls, you choose who to send.')}</p></div>
 <nav class="mm ${dk?'dk':''}">${[S.run?it('data-a="resume"','Nastavi smenu','Carry on the shift',runTx(S.run),'main'):0,S.run?0:done&&!S.end?it('data-a="fin"','Završi priču','Finish the story',_('poslednja odluka','the last decision'),'main'):it(`data-lv="${l}"`,done?'Igraj ponovo':S.stars[0]?'Nastavi priču':'Počni prvu noć',done?'Play again':S.stars[0]?'Continue the story':'Start the first night',`${l+1}. ${tr(LEVEL[l].n)}`,'main'),S.stars[9]&&seaNext()?it(`data-lv="${seaNext()}"`,'Treće poglavlje: more','Chapter three: the sea',_(`${seaNext()+1}. smena`,`shift ${seaNext()+1}`)):0,it('data-a="shifts"','Sve smene','All shifts'),it('data-a="endless"','Beskrajna noć','Endless Night',S.best?_('rekord ','best ')+S.best:''),it('data-a="daily"','Dnevna smena','Daily Shift',S.daily.d==today()?_('danas ','today ')+S.daily.s:''),it('data-a="team"','Tim','Team'),shopOn()?it('data-a="shop"','Svrakina trafika','The Magpie’s Kiosk',S.shop.seen!=S.shop.n?_('nova roba','new goods'):''):0,it('data-a="base"','Baza','Base',S.coins+_(' novčića',' coins')),it('data-a="album"','Album','Album',unpaid().length?_('nagrade: ','rewards: ')+unpaid().length:''),it('data-a="help"','Kako se igra','How to play'),it('data-a="set"','Podešavanja','Settings')].filter(x=>x).map(([d,a,b,x,c],i)=>dk?`<button ${d} class="it ${c}" data-it="${i?IT[d]||'ship':'phone'}" style="--i:${i}"><span><b>${_(a,b).split(': ')[0]}</b>${x?`<small>${[_(a,b).split(': ')[1],x].filter(q=>q).join(', ')}</small>`:''}</span></button>`:`<button ${d} class="${c}" style="--i:${i}">${_(a,b)}${x?`<small>${x}</small>`:''}</button>`).join('')}</nav></div>`},
 shifts:()=>{if(desky())return roadHTML();const l=S.lv,g=(a,b)=>`<div class="nights">${LEVEL.slice(a,b).map((x,j)=>{const i=a+j;return`<button data-lv="${i}" class="${i==l||i==seaNext()?'now':''}" ${unlocked(i)?'':'disabled'} aria-label="${i+1}. ${unlocked(i)?tr(x.n):_('zaključano','locked')}, ${S.stars[i]}/3"><b>${i+1}</b><span>${unlocked(i)?tr(x.n):'???'}</span><span class="pips">${[1,2,3].map(k=>`<i class="${k<=S.stars[i]?'on':''}"></i>`).join('')}</span></button>`}).join('')}</div>`;return`<div class="sheet wide"><h2>${_('Sve smene','All shifts')}</h2><h3>${_('Prvo poglavlje: Noć','Chapter one: The Night')}</h3>${g(0,10)}${l>9?`<h3>${_('Drugo poglavlje: Trinaesti sat','Chapter two: The Thirteenth Hour')}</h3>${g(10,15)}`:''}${S.stars[9]?`<h3>${_('Treće poglavlje: Grad bez mora','Chapter three: The Town Without a Sea')}</h3>${g(SEA,SEAEND+1)}`:''}${B('back','Zatvori','Close','go')}</div>`},
 say:()=>{const l=V.l[V.i];return vn(l[0],_(l[1],l[2]),B('skip','Preskoči','Skip')+(V.i<V.l.length-1?B('next','Dalje','Next','go'):B('next','Počni smenu','Start shift','go')),'','row')},
 dec:()=>{const d=LEVEL[G.lvl].dec;return`<div class="sheet paper"><div><small>${_('Ova odluka se pamti','This decision will be remembered')}</small><h2>${tr(d.q)}</h2></div>${d.o.map((o,j)=>`<button class="btn" data-dec="${j}" style="text-align:left">${tr(o[0])}<br><small style="color:var(--soft)">${tr(o[1])}</small></button>`).join('')}</div>`},
 off:()=>vn(V.id,_('Šefe, mogu li malo da odmorim? Kod kuće me čekaju.','Boss, could I take a breather? They’re waiting for me at home.'),`<button class="btn" data-a="offyes">${_('Idi, zaslužio je odmor ceo tim','Go, the team has earned some rest')}<br><small>${_('Nema ga oko pola minuta, a svima raste raspoloženje','Away for about half a minute, but everyone cheers up')}</small></button><button class="btn" data-a="offno">${_('Ne večeras','Not tonight')}<br><small>${_('Ostaje, ali loše volje','Stays, in a bad mood')}</small></button>`),
 plea:()=>vn('obrad',tr(PLEA),`<button class="btn go" data-pin="${V.id}">${_('Ne spuštaj vezu, dolazimo po tebe','Stay on the line, we’re coming for you')}</button>`),
 evt:()=>{const e=EVT[V.k];return vn(e.who,tr(V.out||e.x),V.out?B('close','Nazad na posao','Back to work','go'):e.o.map((o,j)=>`<button class="btn" data-evt="${j}" ${S.coins<o[2]?'disabled':''}>${tr(o[0])}${o[2]?` (${o[2]} ${_('novčića','coins')})`:''}<br><small>${tr(o[1])}</small></button>`).join(''),`<h2>${tr(e.n)}</h2>`,V.out?'row':'')},
 call:()=>{const c=G.calls.find(c=>c.id==V.id),d=CALL[c.k],kn=S.known.includes(c.k)||!!c.seen,r=need(c),ch=sel.length?chance(c,sel):0,rel=duosOf(sel).filter(x=>S.duos.includes(x[0]+x[1]));let tx=tr(d.x[1]);if(foggy(c))tx=tx.split(/(?<=[.!?]) /)[0]+' '+_('Ostatak guta magla...','The fog swallows the rest...');tx=mark(c.k,tx);
  const n=!sel.length?0:ch>84?4:ch>62?3:ch>38?2:1,w=[_(`Izaberi do ${d.n} ${d.n==1?'osobu':'osobe'}`,`Pick up to ${d.n}`),_('Klimavo','Shaky'),_('Može na obe strane','Could go either way'),_('Izgleda dobro','Looks good'),_('Skoro sigurno','Almost certain')][n],ex=n&&(sel.includes('roga')||kn||on('roga')),miss=own(c.k)&&!sel.includes(own(c.k));
  return`<div class="sheet paper file"><span class="loc">${own(c.k)?_('Lična misija','Personal mission')+': '+nm(own(c.k))+', ':''}${c.echo?_('Eho, druga prilika','Echo, a second chance')+': ':''}${tr(LOC[d.loc][2])}</span>${pic(c.k)}<h2>${tr(d.x[0])}</h2><p class="tx">${tx}</p>${telRow(c)}${clashHTML(c)}${memRow(c)}${helped(c.k)?`<small>${tr(HELP[c.k][1])}</small>`:''}${SOFT[c.k]&&!foggy(c)?`<small class="soft">${tr(softTx(c))}</small>`:''}${c.aid?`<small class="soft ok">${_('Pomoć sa strane','Outside help')}: +${c.aid}%</small>`:''}${r[4]&&!kn?`<small class="nerv">${icon(4)}${_('Glas u slušalici drhti: ovde trebaju i Živci.','The voice on the line is shaking: this one takes Nerve too.')}</small>`:''}
  <div class="plan">${radar(kn||on('roga')?r:null,force(sel,d.loc))}<div class="slots">${Array.from({length:d.n},(_x,j)=>`<button class="slot ${sel[j]?'on':''} ${j==0&&d.n>1?'lead':''}" ${sel[j]&&j?`data-lead="${sel[j]}" aria-label="${nm(sel[j])}: ${_('neka vodi','take the lead')}"`:'disabled'}>${sel[j]?photo(sel[j],beastly(sel[j])?'class="zv"':'',beastly(sel[j])?'wolf':''):'?'}${j==0&&d.n>1?`<em>${_('Vodi','Leads')}</em>`:''}</button>`).join('')}</div><div class="odds" aria-live="polite"><b class="${ex&&!miss?'pc':''}">${miss?_('Čeka se ','Waiting for ')+nm(own(c.k)):ex?ch+'%':w}</b><div class="meter" data-n="${miss?0:n}"><i></i><i></i><i></i><i></i></div><small>${sel.length?traits(c,sel).map(x=>tr(x.x)).concat(rel.map(x=>tr(x[3]))).join(' '):G.tut?_('Vreme stoji dok traje uvod.','Time stands still during the intro.'):_('Vreme teče, ali sporije.','Time still runs, but slower.')}</small></div></div>
  ${V.pw&&callPow(V.pw,c)?`<div class="pws"><p><b>${beastly(V.pw)?_('Nazad u odelo','Back in the suit'):tr(POWER[V.pw].n)}.</b> ${powTx(V.pw)}</p><button data-pow="${V.pw}" data-tgt="-2">${_('Upali','Use it')}</button></div>`:''}
  <div class="deck">${G.team.map(i=>{const h=G.h[i];return`<button data-pick="${i}" class="${sel.includes(i)?'on':''} ${mst(i)?'mst':''}" aria-pressed="${sel.includes(i)}" ${can(i)?'':'disabled'}>${photo(i,h.beast?'class="zv"':'',h.beast?'wolf':worn(i))}${callPow(i,c)?`<span class="pw ${V.pw==i?'on':''}" data-pow="${i}">${BOLT}</span>`:''}<b>${nm(i)}</b>${h.run>1?`<span class="rn2">${h.run}</span>`:''}${stats(eff(i),h.hurt?1:0)}</button>`}).join('')}</div>
  <div class="row acts">${B('close','Nazad','Back')}<button class="btn go send" data-a="send" ${sel.length&&!miss?'':'disabled'}>${_('Pošalji','Send')} ${sel.length} / ${d.n}</button></div></div>`},
 ask:()=>{const c=G.calls.find(c=>c.id==V.id),z=starOf(c),d=CALL[c.k].ch||[['Tim ima ideju','The team has an idea']],f=force(c.team,CALL[c.k].loc),x=extra();return`<div class="sheet paper"><div><small>${tr(CALL[c.k].x[0])}</small><h2>${tr(d[0])}</h2></div>${z?`<button class="btn star" data-opt="9">${face(z[0])}<span>${nm(z[0])}: ${tr(z[1])}<br><small>${_('Sigurno uspeva, ali se posle odmara mnogo duže','Certain to work, but needs a much longer rest afterwards')}</small></span></button>`:''}${(d[1]?[1,2]:[]).map(j=>{const[t,k,n]=d[j],ok=f[k]>=n+x;return`<button class="btn" data-opt="${j}" style="text-align:left"><span class="row" style="flex-wrap:nowrap">${icon(k)}<span>${tr(t)}<br><small style="color:var(--soft)">${tr(STAT[k])} ${f[k]} / ${n+x}: ${ok?optP(c,j)==100?_('sigurno prolazi','sure thing'):_('dobar potez, ','good move, ')+optP(c,j)+'%':_('rizično, ','risky, ')+risk(c)+'%'}</small></span></span></button>`}).join('')}<button class="btn ghost" data-opt="0">${_('Neka tim odluči','Let the team decide')}: ${chance(c,c.team)}%</button></div>`},
 duel:()=>{const c=duelCall(),F=FOE[foeOf(c.k)],m=V.mv[V.r],k=m[0],q=V.res[V.r],ch=chance(c,c.team),pw=V.res.reduce((a,q)=>a+q,0);return`<div class="duel"><div class="foe"><small>${tr(LOC[CALL[c.k].loc][2])}</small><h2>${tr(F.n)}</h2><p class="trk">${tr(F.tr)}</p><div class="hp" role="img" aria-label="${_('Otpor protivnika','Foe resistance')} ${Math.round(100-pw*16.6)}%"><i style="width:${100-pw*16.6}%"></i></div></div>
  <div class="hitmsg">${V.st=='after'?`<b class="q${q}">${[_('Promašaj!','Missed!'),_('Pogodak!','Hit!'),_('Savršeno!','Perfect!')][q]}</b>`:''}</div>
  <div class="arena"><div class="moves">${V.mv.map((x,j)=>`<span class="${j==V.r?'now':''} ${V.res[j]!=null?'q'+V.res[j]:''}">${icon(x[0])}<b>${tr(STAT[x[0]])}</b></span>`).join('')}<em>${_('Šansa','Chance')} <b>${ch}%</b></em></div>
  <p class="mv" aria-live="polite">${V.st=='after'?tr(q?F.hit:F.miss):_(m[1],m[2])}</p>
  ${V.st=='aim'?`<div class="aim">${photo(V.who)}<div class="tr">${V.f!=null?`<u id="fz" style="left:${(V.f-V.w/2)*100}%;width:${V.w*100}%"><i></i></u>`:''}<u id="zn" style="left:${(V.c-V.w/2)*100}%;width:${V.w*100}%"><i></i></u><s id="ndl" style="left:${V.x*100}%"></s></div><button class="btn go" data-a="strike">${_('Udari!','Strike!')}</button></div>`
  :`<div class="crew">${c.team.map(i=>`<button data-aim="${i}" class="${V.who==i?'on':''}" ${V.st=='pick'?'':'disabled'}>${photo(i)}<span><b>${nm(i)}</b><span class="v">${icon(k)}${skill(c,i,k)}</span>${V.used[i]?`<small>${_('Umor','Tired')} -${2*V.used[i]}</small>`:''}</span></button>`).join('')}</div>`}
  <small class="tip">${V.st=='aim'?_('Zaustavi kazaljku u zelenom. Zlatna sredina je savršen udarac.','Stop the needle in the green. The gold centre is a perfect strike.'):_('Ko odgovara? Veća osobina daje šire zeleno polje, a ko ponovi potez, umoran je.','Who answers? A higher stat gives a wider green zone. Anyone who goes twice is tired.')}</small></div></div>`},
 mini:()=>`<div class="sheet paper"><div><small>${_('Veza sa terenom puca','The field radio is breaking up')}</small><h2>${_('Uhvati frekvenciju','Find the frequency')}</h2></div><p>${_('Pomeraj klizač dok se žuti talas ne poklopi sa crvenim. Što bliže, to veća šansa za tim.','Move the slider until the yellow wave matches the red one. The closer, the better the team’s chances.')}</p><svg class="wave" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path d="${wavePath(V.goal)}" fill="none" stroke="#c4452f" stroke-width="9"/><path id="mw" d="${wavePath(V.f)}" fill="none" stroke="#ffd24d" stroke-width="4"/></svg><input type="range" id="freq" min="0" max="100" step="1" value="${V.f}" aria-label="${_('Frekvencija','Frequency')}"><div class="tl" ${S.slow?'hidden':''}><i id="mt" style="width:100%"></i></div>${B('tune','To je to','That’s it','go')}</div>`,
 res:()=>`<div class="sheet paper res"><div><small>${_('Šansa','Chance')} ${V.ch}%</small><h2>${tr(CALL[V.k].x[0])}</h2></div>${V.fate??=makeFate(V),fateSVG(V,V.seen||V.show)}<div id="out"><div class="stamp ${V.win?'ok':'no'}">${V.win?_('Rešeno!','Solved!'):_('Nije uspelo','It didn’t work')}</div>${V.win?pic(V.k):''}<p style="font-size:18px">${tr(CALL[V.k].x[V.win?2:3])}</p>${V.up?`<div class="up"><b>${_('Jača moć','Stronger power')}: ${nm(V.up)}</b><br>${tr(PLUS[V.up])}</div>`:''}${radar(V.need,V.f)}${V.notes.length?`<div>${V.notes.map(n=>`<small style="display:block">${tr(n)}</small>`).join('')}</div>`:''}</div>${B('close','Dalje','Continue','go')}</div>`,
 pause:()=>`<div class="sheet"><div><small>${runTx(G)}</small><h2>${V.res?_('Tu si stao','You stopped here'):_('Pauza','Paused')}</h2></div>${B('close','Nastavi','Resume','go')}${B('help','Kako se igra','How to play')}${B('set','Podešavanja','Settings')}${V.sure?`<button class="btn send" data-a="again">${_('Sigurno? Ova smena se briše','Sure? This shift will be erased')}</button>`:B('again0','Ponovi od početka','Restart')}<button class="btn ghost" data-a="menu">${_('Izađi u meni','Quit to menu')}<br><small>${_('Smena se čuva, nastavljaš kad hoćeš','The shift is saved, carry on whenever you like')}</small></button></div>`,
 hero:()=>{const i=V.id,h=S.h[i];return`<div class="sheet"><div class="who"><img src="img/${pose(i,mst(i)?'pow':'')}.webp" alt="" width="640" height="800"><div><h2>${tr(HERO[i].n)}</h2><small>${daily()?_('Dnevna smena: osnovne osobine','Daily shift: base stats'):_(`Nivo ${h.l}, iskustvo ${h.xp} od ${h.l*5}`,`Level ${h.l}, ${h.xp} of ${h.l*5} experience`)}</small><p><b>${_('Moć','Power')}:</b> ${tr(HERO[i].perk)}</p><p><b>${_('Mana','Flaw')}:</b> ${tr(HERO[i].flaw)}</p></div></div>${daily()?'':`<div class="up"><b>${_('Lična misija','Personal mission')}:</b> ${S.pm[i]?tr(PLUS[i]):h.l>1?_('čeka te u nekoj od sledećih smena.','waiting in one of your next shifts.'):_('otključava se na nivou 2, ili kad ti veruje.','unlocks at level 2, or once they trust you.')}</div>`}${daily()?'':S.tal[i]!=null?`<div class="up"><b>${_('Talenat','Talent')}: ${tr(TAL[i][S.tal[i]][0])}</b><br>${tr(TAL[i][S.tal[i]][1])}</div>`:h.l>=TLVL?`<b>${_('Izaberi talenat','Choose a talent')}</b>${talBtns(i)}`:`<small>${_(`Talenat se bira na nivou ${TLVL}.`,`A talent is chosen at level ${TLVL}.`)}</small>`}${daily()?'':`<div class="need"><div><span>${_('Veruje ti','Trusts you')}</span><u><i style="width:${bond(i)}%"></i></u><span>${bond(i)}%</span></div></div>${bond(i)>=TRUSTS?`<small>${_('Kad je u timu, šansa je veća za 3%.','With them on the team, the odds are 3% better.')}</small>`:bond(i)<=WARY?`<small>${_('Drži distancu: brže gubi volju na terenu'+(SEAIDS.includes(i)?'.':' i može da da otkaz.'),'Keeps a distance: loses heart faster out there'+(SEAIDS.includes(i)?'.':' and may quit.'))}</small>`:''}`}${item(i)?`<small>${tr(ITEM[item(i)][0])}: ${tr(ITEM[item(i)][1])}</small>`:''}${daily()?'':`<div class="up ${h.l>=MLVL?'mast':'lock'}"><b>${_('Majstorska moć','Master power')}: ${tr(MASTER[i][0])}</b><br>${h.l>=MLVL?'':_(`Na nivou ${MLVL}. `,`At level ${MLVL}. `)}${tr(MASTER[i][1])}</div>`}${radar(null,eff(i))}${pairRow(i)}${armed()?`<div class="row"><button class="btn go" data-pow="${i}">${_('Moć','Power')}: ${tr(POWER[i].n)}</button>${daily()?'':`<button class="btn" data-train="${i}" ${trainable(i)?'':'disabled'}>${_('Vežbaj','Train')} ${trPips(i)}</button>`}</div>`:`<div class="up"><b>${_('Moć na dugme','Power on a button')}: ${tr(POWER[i].n)}</b><br>${tr(POWER[i].x)}</div>`}${DUO.filter(d=>d.includes(i)&&S.duos.includes(d[0]+d[1])).map(d=>`<small>${tr(d[3])}</small>`).join('')}${B('close','Zatvori','Close','go')}</div>`},
 team:()=>desky()?teamHTML():`<div class="sheet wide"><div class="row" style="justify-content:space-between"><h2>${_('Tim','Team')}</h2>${coin()}</div>${points()}<div class="pick">${mine().map(i=>`<div class="c"><div class="t">${face(i)}<span>${nm(i)}</span></div>${stats(eff(i))}<small class="bond">${_('Veruje ti','Trusts you')}<span class="pips" role="img" aria-label="${bond(i)}%">${[1,2,3,4,5].map(k=>`<i class="${bond(i)>=k*20-10?'on':''}"></i>`).join('')}</span></small><small>${_('Nivo','Level')} ${S.h[i].l}${mst(i)?`: <b>${tr(MASTER[i][0])}</b>`:''}</small><small style="line-height:1.25">${tr(HERO[i].perk)}</small><small style="line-height:1.25"><b>${_('Mana','Flaw')}:</b> ${tr(HERO[i].flaw)}</small>${S.tal[i]!=null?`<small style="line-height:1.25"><b>${tr(TAL[i][S.tal[i]][0])}:</b> ${tr(TAL[i][S.tal[i]][1])}</small>${G&&!G.over?'':`<button class="eq" data-swap="${i}" ${S.coins<TCOST?'disabled':''}>${_('Zameni talenat','Swap talent')}: ${TCOST}</button>`}`:''}${S.items.length?`<button class="eq" data-eq="${i}">${_('Oprema','Gear')}: ${S.eq[i]?tr(ITEM[S.eq[i]][0]):_('ništa','none')}</button>`:''}</div>`).join('')}</div>${gone().length?`<small>${_('Otišli iz tima','Left the team')}: ${gone().map(i=>nm(i)).join(', ')}</small>`:''}${S.items.length?`<small>${_('Pritisni opremu da je promeniš. Svaki komad nosi jedna osoba.','Tap the gear to change it. Each piece is worn by one person.')}</small>`:''}<div class="row">${B('base','Baza','Base')}${B('back','Zatvori','Close','go')}</div></div>`,
 /* baza: 3D soba kad ima WebGL-a, inače spisak; gear je oprema koju već imaš */
 base:()=>{const up=k=>{const l=S.base[k];return`<button class="btn go" data-buy="${k}" ${l>2||S.coins<BCOST[l]?'disabled':''}>${l>2?_('Sređeno do kraja','Fully upgraded'):_('Nadogradi za ','Upgrade for ')+BCOST[l]}</button>`},pips=l=>`<span class="pips" role="img" aria-label="${l}/3">${[1,2,3].map(j=>`<i class="${j<=l?'on':''}"></i>`).join('')}</span>`,kiosk=shopOn()&&!prev.some(p=>p.t=='shop')?B('shop','Svrakina trafika','The Magpie’s Kiosk'):'';
  if(!W3?.ok||!W3.room)return`<div class="sheet wide"><div class="row" style="justify-content:space-between"><h2>${_('Baza','Base')}</h2>${coin()}</div><div class="shop">${Object.entries(BASE).map(([k,b])=>`<div><b>${tr(b[0])}</b><small>${tr(b[1])}</small>${pips(S.base[k])}${up(k)}</div>`).join('')}</div>${gearList()}<div class="row">${kiosk}${B('team','Raspodeli opremu','Hand out gear')}${B('back','Zatvori','Close','go')}</div></div>`;
  const n=V.nook;return`<div class="bs"><header><h2>${_('Baza','Base')}</h2>${coin()}</header>${n?'':[...Object.keys(BASE).map(k=>`<button class="nk" data-nook="${k}" data-at="${k}" aria-label="${tr(BASE[k][0])}">${S.base[k]<3&&S.coins>=BCOST[S.base[k]]?'<i>+</i>':''}</button>`),...indoors().map(i=>`<button class="ph" data-chat="${i}" data-at="${i}" aria-label="${_('Popričaj','Talk to')}: ${tr(NPC[i]||HERO[i].n)}">${chatty(i)?'<i>…</i>':''}<b>${NPC[i]?_('Šef','Chief'):nm(i)}</b></button>`),S.cat>0?`<button class="ph" data-chat="cat" data-at="cat" aria-label="${_('Pomazi mačku','Pet the cat')}"></button>`:''].join('')}
  <footer>${n?`<div class="nkd"><div><b>${tr(BASE[n][0])}</b>${pips(S.base[n])}</div><p>${tr(BASE[n][1])}${S.base[n]<3?_(', za svaki nivo',', for every level'):''}.</p><div class="row"><button class="btn" data-nook="">${_('Cela soba','Whole room')}</button>${up(n)}</div></div>`:`<div class="nks">${Object.entries(BASE).map(([k,b])=>`<button data-nook="${k}"><b>${tr(b[0])}</b>${pips(S.base[k])}</button>`).join('')}</div><div class="row">${B('team','Tim','Team')}${B('gear','Oprema','Gear')}${kiosk?B('shop','Trafika','Kiosk'):''}${B('back','Zatvori','Close','go')}</div>`}</footer></div>`},
 chat:()=>vn(V.id,tr(V.l),V.q?V.q.map((o,j)=>`<button class="btn" data-ans="${j}">${tr(o[0])}</button>`).join(''):B('tobase','Nazad u sobu','Back to the room','go'),V.d?`<small class="where">${V.d>0?_('Veruje ti više','Trusts you more'):_('Veruje ti manje','Trusts you less')}</small>`:'',V.q?'opts':'row'),
 gear:()=>`<div class="sheet wide">${gearList()}<div class="row">${B('team','Raspodeli opremu','Hand out gear')}${B('back','Zatvori','Close','go')}</div></div>`,
 album:()=>{const ks=Object.keys(CALL).filter(k=>S.stars[9]||!atSea(k)),t=V.tab||'ach',T=(k,sr,en,n)=>`<button data-tab="${k}" class="${t==k?'on':''}" aria-pressed="${t==k}">${_(sr,en)}<small>${n}</small></button>`,free=unpaid();return`<div class="sheet wide alb"><div class="row" style="justify-content:space-between"><h2>Album</h2>${coin()}</div>
  <div class="tabs">${T('ach','Dostignuća','Achievements',S.ach.length+' / '+ACH.length)}${T('cases','Slučajevi','Cases',num(S.solved)+' / '+ks.length)}${T('town','Grad','The town',memCount())}${T('more','Zbirka','Collection',S.duos.length+S.trin.length+S.ends.length)}</div>
  ${t=='ach'?`${free.length?`<div class="claim"><b>${_('Čekaju te nagrade','Rewards are waiting')}</b><button class="btn go" data-claim="all">${_('Pokupi sve','Collect all')}: ${free.reduce((a,x)=>a+ACHPAY[x[5]],0)}</button></div>`:''}<div class="achs">${achSorted().map(achCard).join('')}</div>`:t=='town'?memHTML():t=='cases'?`<h3>${_('Rešeni slučajevi','Solved cases')} ${Object.keys(S.solved).length} / ${ks.length}</h3><div class="cases">${ks.map(k=>S.solved[k]?`<b>${tr(CALL[k].x[0])}</b>`:`<span class="no">${tr(LOC[CALL[k].loc][2])}: ???</span>`).join('')}</div>`:`${filmList()}<h3>${_('Parovi','Pairs')} ${S.duos.length} / ${DUO.length}</h3>${DUO.map(d=>S.duos.includes(d[0]+d[1])?`<div><b>${nm(d[0])} + ${nm(d[1])} (${d[2]>0?'+':''}${d[2]}%)</b><br><small>${tr(d[3])}</small></div>`:'').join('')||`<small>${_('Pošalji ih zajedno i saznaćeš ko se s kim slaže.','Send them out together to learn who gets along.')}</small>`}${S.trin.length?`<h3>${_('Neobični nalazi','Curious finds')} ${S.trin.length} / ${Object.keys(TRINK).length}</h3><div class="cases">${S.trin.map(k=>`<b>${tr(TRINK[k])}</b>`).join('')}</div>`:''}<h3>${_('Krajevi','Endings')} ${S.ends.length} / ${Object.keys(ENDS).length}</h3><div class="cases">${Object.keys(ENDS).map(k=>S.ends.includes(k)?`<b>${tr(ENDS[k].n)}</b>`:'<span class="no">???</span>').join('')}</div>`}${B('back','Zatvori','Close','go')}</div>`},
 wave:()=>`<div class="sheet"><div><small>${_(`Talas ${G.wave} je prošao, ${G.score} poena`,`Wave ${G.wave} is over, ${G.score} points`)}</small><h2>${_('Predah. Šta uzimaš?','Breather. What will you take?')}</h2></div>${points()}${V.b.map(i=>`<button class="btn" data-bonus="${i}" style="text-align:left">${tr(BONUS[i][0])}<br><small style="color:var(--soft)">${tr(BONUS[i][1])}</small></button>`).join('')}</div>`,
 news:()=>{prepNews(G.paper);return V.pic?`<div class="sheet"><img class="npic" src="${V.pic}" alt="${tr(NEWS.mast[G.paper.sea])}"><p>${_('Zadrži prst na slici da je sačuvaš ili pošalješ.','Press and hold the picture to save or send it.')}</p>${B('unpic','Nazad','Back','go')}</div>`:`<div class="npw">${newsHTML(G.paper)}<div class="row">${B('sharenews','Podeli novine','Share the paper')}${B('toend','Dalje','Continue','go')}</div></div>`},
 end:()=>`<div class="sheet paper"><div><small>${G.mode==1?_('Stigao si do talasa ','You reached wave ')+G.wave:G.mode==2?_('Dnevna smena ','Daily shift ')+G.day:G.mode==3?_('Krizna noć','Crisis Night'):tr(LEVEL[G.lvl].n)}</small><h2>${G.mode==3?V.win?_('Grad je izdržao!','The town held on!'):_('Grad je stao','The town ground to a halt'):G.mode?(G.rec?_('Novi rekord!','New best!'):_('Noć je gotova','The night is over')):V.win?_('Smena je preživljena','You survived the shift'):_('Grad je izgubio strpljenje','The town lost patience')}</h2></div>${G.mode?`${G.mode==3&&V.win?`<div class="stars" role="img" aria-label="${V.st}/3">${[1,2,3].map(i=>star(i<=V.st,i)).join('')}</div>`:''}<div class="big">${G.score}</div>`:V.win?`<div class="stars" role="img" aria-label="${V.st}/3">${[1,2,3].map(i=>star(i<=V.st,i)).join('')}</div>${pic({2:'zmaj3',5:'ala3',8:'voz3',9:'sat3',14:'obrad3',[SEAEND]:S.flags.rak3>0?'rak3':''}[G.lvl]||'')}<div class="say">${S.gone[LEVEL[G.lvl].out[0]]?photo('radoje')+`<p>${_('Prošlo je i ovo. Skuvao sam jednu kafu previše, iz navike.','That’s over too. I made one coffee too many, out of habit.')}</p>`:photo(LEVEL[G.lvl].out[0])+`<p>${_(LEVEL[G.lvl].out[1],LEVEL[G.lvl].out[2])}</p>`}</div>`:`<p>${_('Poverenje je palo na nulu. Iskustvo tima i novac ti ostaju, pa je sledeći pokušaj lakši.','Trust fell to zero. You keep the experience and the money, so the next try is easier.')}</p>`}<p>${_(`Rešeno ${G.ok}, neuspelo ili propušteno ${G.bad}. Zarada: ${G.coins} novčića.`,`${G.ok} solved, ${G.bad} failed or missed. Earned: ${G.coins} coins.`)}</p>${G.mode==2?`<div class="est" style="user-select:text">${shareText()}</div>${B('share',V.copied?'Kopirano':'Kopiraj rezultat',V.copied?'Copied':'Copy result')}`:''}${G.ach?.length?`<div class="won">${G.ach.map(k=>{const a=achOf(k);return`<div>${medal(k,a[5])}<b>${tr(a[1])}</b></div>`}).join('')}</div>`:''}${!G.mode&&G.lvl==9&&V.win&&!S.stars[SEA]?`<div class="up"><b>${_('Novi grad: Suvi Zaton','A new town: Dry Cove')}</b><br>${_('Zovu sa mora. Treće poglavlje te čeka u meniju, a možeš i da nastaviš priču ovde.','They are calling from the coast. Chapter three is waiting in the menu, or you can carry on with the story here.')}</div>`:''}${mvpBtn()}${points()}<div class="row">${B('menu','Meni','Menu')}${B('news','Novine','Newspaper')}${shopOn()?B('shop','Trafika','Kiosk'):B('base','Baza','Base')}${B('again','Ponovo','Again')}${seaside()&&V.win&&G.lvl==SEAEND?S.flags.rak3>0?B('dawn','Kraj poglavlja','End of the chapter','go'):'':!G.mode&&V.win&&(G.lvl<LAST||seaside())?B('nextlv','Sledeća smena','Next shift','go'):!G.mode&&V.win?B('fin','Završi priču','Finish the story','go'):''}</div></div>`};
const risk=c=>Math.min(95,(c.team.includes('kvar')?mst('kvar')?85:65:35)+(c.team.some(i=>item(i)=='kljuc')?20:0));
/* tekst se ispisuje slovo po slovo, klik ga završava */
let typing=null;const typeEnd=()=>{if(!typing)return;clearInterval(typing.i);typing.e.textContent=typing.s;typing=null};
function typeOn(e){if(typing){clearInterval(typing.i);typing=null}if(!e||V.said==e.textContent)return;const s=V.said=e.textContent,who=e.dataset.ty;if(calm)return hey(who,4);let n=0;e.innerHTML='<span></span><span class="hid"></span>';const[a,b]=e.children,t=()=>{n+=2;a.textContent=s.slice(0,n);b.textContent=s.slice(n);if(VOICE[who])babble(who,s,n-2,n);else if(n%6==0)beep(300+Math.random()*60,.03);if(n>=s.length)typeEnd()};typing={e,s,i:setInterval(t,28)};t()}
function show(v){if(v)V=v;delete V.dk;const top=ov.firstElementChild?.scrollTop||0,same=ov.dataset.v==V.t;ov.dataset.v=V.t;document.body.dataset.s=V.t=='shop'||V.t=='film'||roomOn()||V.t=='team'&&desky()?'scene':G?'play':cine()?'scene':'menu';document.body.dataset.v=V.t;ov.className=V.t?'on '+({menu:'menu',team:desky()?'menu tmv':'',shifts:desky()?'menu rdv':'',scn:'talk scn',jam:V.st=='help'?'':'talk scn',dawn:V.st=='fate'?'':'talk scn',part:/pick|sure/.test(V.st)||V.k=='back'&&V.st!='end'?'':'talk scn',fin:V.st=='fate'?'':'talk scn',say:'talk',tel:'talk',off:'talk',evt:'talk',plea:'talk',call:'file',duel:'fight',lvl:'lvl',shop:'kios',base:W3?.ok&&W3.room?'room':'',chat:'talk',news:'news'}[V.t]||''):'';ov.innerHTML=V.t?VIEW[V.t]():'';document.documentElement.lang=S.lang=='en'?'en':'sr-Latn';for(const[q,a,b]of[['#trust','Poverenje grada','Town trust'],['#spd','Brzina igre','Game speed'],['#pause','Pauza','Pause'],['#home','Ceo grad','Whole town'],['#roster','Tim','Team']])$(q).setAttribute('aria-label',_(a,b));
 if(same&&ov.firstElementChild){ov.firstElementChild.style.animation='none';ov.firstElementChild.scrollTop=top}else if(V.t)ov.focus();
 typeOn(ov.querySelector('[data-ty]'));
 if(V.t=='mini')$('#freq').focus();
 if(V.t=='res'){const v=V,still=v.seen||v.show||calm,hit=()=>{if(v.hit)return;v.hit=1;W3?.burst(CALL[v.k].loc,v.win);buzz(v.win?'win':'miss');v.win?(beep(660,.12,.1),beep(990,.2,.2)):beep(150,.4,.1)},end=()=>{const o=$('#out');if(V==v&&o){o.classList.add('go');fateEnd(v);if(!v.seen){beep(95,.22);hit()}v.seen=1}};
  if(still){v.fate.t=1;end()}else{/* prvo se na terenu vidi kako je prošlo, pa tek onda pečat */const sh=ov.firstElementChild,go=()=>{removeEventListener('pointerdown',go,true);if(V!=v||v.seen)return;clearTimeout(v.tm);ov.classList.remove('peek');sh.classList.remove('away');end()};
   setTimeout(()=>{if(V!=v)return;if(!W3?.ok)return end();v.show=1;sh.classList.add('away');ov.classList.add('peek');hit();v.tm=setTimeout(go,2600);addEventListener('pointerdown',go,true)},1750)}}}
function close(){if(G?.prac)return pracDone();if(V.t=='res'&&V.win&&BOSS.test(V.k)&&!NEXT[V.k]&&newFilm(foeOf(V.k)+2)){const v=V;return playFilm(foeOf(V.k)+2,()=>{V=v;close()},{crew:v.crew})}const q=V.t=='res'&&V.lv?.length&&G&&!G.over?V.lv:null;prev=[];if(!q)return show({t:''});lvShow(q)}
/* peti nivo: zvuk se penje dok stari portret svetli, pa udari kad se pojavi novi */
function lvShow(q){const m=S.h[q[0]].l==MLVL,w=m&&!calm?1.55:0;show({t:'lvl',q});if(w){[196,233,262,311,349,415,466].forEach((f,n)=>beep(f,.2,.35+n*.16));setTimeout(()=>V.t=='lvl'&&V.q==q&&buzz('win'),w*1000)}else buzz('win');[523,659,784,1047].forEach((f,n)=>beep(f,.22,w+n*.11));if(m)[1319,1568].forEach((f,n)=>beep(f,.4,w+.5+n*.14))}
const sub=t=>{if(V.t!=t){prev=prev.filter(p=>p.t!=t);prev.push(V);show({t})}};
function start(mode,lvl,go){if(!G&&goodRun(S.run)){if(V.t!='lose')prev.push(V);return show({t:'lose',a:[mode,lvl,go]})}const sc=!mode&&pending(lvl);if(sc)return playScene(sc,lvl);const pt=!mode&&parting(lvl);prev=[];if(pt){G=null;clearMap();return show(pt)}const fk=!mode&&beforeShift(lvl);if(fk&&newFilm(fk)){G=null;clearMap();return playFilm(fk,ok=>{if(ok)crew().forEach(i=>bondUp(i,2));start(mode,lvl,go)})}if(!mode&&lvl>=SEA&&!go){G=null;clearMap();return show({t:'van',lvl,loc:'hq',wx:'',sel:riders()})}newGame(mode,lvl);if(mode){charmed();return close()}if(!lvl&&!S.tut)G.tut={};let l=LEVEL[lvl].intro;
 if(lvl==9&&S.kv)l=[...l.filter(x=>x[0]!='kvar'),S.kv==1?['radoje','Dr Kvar je noćas spakovala kofer i otišla. Na stolu je ostavila osigurač i cedulju: „Snaći ćete se.“','Dr Breakdown packed her case tonight and left. On the desk she left a fuse and a note: “You’ll manage.”']:['radoje','Dr Kvar je otišla, i to besna. Mislim da ćemo je noćas čuti. Verovatno preko cele rasvete.','Dr Breakdown walked out, furious. I think we’ll hear from her tonight. Probably through every light in town.']];
 l=l.filter(x=>!S.gone[x[0]]||lvl<S.gone[x[0]]);if(!l.length)l=[['radoje','Manje nas je nego ranije. Telefon to ne zna, pa zvoni isto.','There are fewer of us than before. The phone doesn’t know that, so it rings the same.']];
 show({t:'say',i:0,l})}
const charmed=()=>{if(G.charm.length)toast(_('Od Svrake za noćas: ','From the Magpie tonight: ')+G.charm.map(k=>tr(CHARM[k][0])).join(', '))};
function begin(){charmed();if(LEVEL[G.lvl].dec&&!S.decs[G.lvl])show({t:'dec'});else close()}
function endMini(){const c=G.calls.find(c=>c.id==V.id);if(c){const d=Math.abs(V.f-V.goal);c.bonus=Math.max(c.team.includes('kvar')&&tal('kvar',0)?12:0,Math.round(20-d*1.2));if(d<=2)S.radio++;toast(c.bonus?_('Veza je tu: +','Signal found: +')+c.bonus+'%':_('Samo šum...','Only static...'));beep(c.bonus>9?880:220,.2);ready(c);save()}close()}
/* ---------- uvod kroz prvu smenu ----------
   guide() iz stanja igre kaže šta sad treba uraditi: k korak, q šta se ističe, x tekst, stop zaustavlja vreme, ok natpis dugmeta */
function guide(){if(!G||G.over||G.prac)return null;const T=G.tut;
 if(T&&G.n>1){const c=G.calls.find(c=>c.id==1),pin='.pin[data-pin="1"]',got=_('Jasno','Got it');
  if(V.t=='res')return V.seen?{k:'res',q:'.fate',top:1,stop:1,x:_('Zeleno polje je šansa tvog tima, a kuglica odlučuje. Petougao ispod pokazuje šta je poziv tražio. Taj slučaj sada znaš, pa ćeš sledeći put videti tačne brojeve.','The green area is your team’s chance and the ball decides. The pentagon below shows what the call needed. You know this case now, so next time you will see the exact numbers.')}:null;
  if(c&&c.s=='wait'){c.roll=12;
   if(!V.t)return{k:'pin',q:pin,stop:1,x:_('Eno, zvoni! Pritisni krug na mapi da čuješ ko zove.','There, it’s ringing! Tap the circle on the map to hear who is calling.')};
   if(V.t!='call')return null;const r=CALL[c.k].req.map((n,k)=>n?k:-1).filter(k=>k>=0),need=r.map(k=>`<b class="k">${icon(k)}${tr(STAT[k])}</b>`).join(_(' i ',' and ')),b=[...G.team].sort((x,y)=>chance(c,[y])-chance(c,[x]))[0];
   if(!T.read)return{k:'read',q:'.file .tx',top:1,stop:1,ok:got,x:S.hint&&!hard()?_('Prvo pročitaj opis. Istaknute reči su trag: „da je ubedi“ znači Jezik, a „pre nego što potrči“ znači i Brzina.','Read the description first. Highlighted words are the clue: “talk her down” means Talk, and “before she starts running” means some Speed too.'):_('Prvo pročitaj opis. „Da je ubedi“ znači da treba Jezik, a „pre nego što potrči“ da treba i Brzina.','Read the description first. “Talk her down” means Talk, and “before she starts running” means some Speed too.')};
   if(!sel.length)return{k:'pick',q:`[data-pick="${b}"]`,top:1,stop:1,x:_(`Ispod slika su osobine. Ovde trebaju ${need}, a najbolje ih pokriva ${nm(b)}.`,`Stats are under the portraits. This one needs ${need}, and the best fit is ${nm(b)}.`)};
   if(!sel.includes(b))return{k:'swap',q:`[data-pick="${b}"]`,top:1,stop:1,x:_(`Može i tako, ali šansa je manja. Probaj ${need}: ${nm(b)}.`,`That could work, but the odds are lower. For ${need}, try ${nm(b)}.`)};
   return{k:'send',q:'[data-a=send]',top:1,stop:1,x:_('Odličan izbor. Što više upaljenih crtica, to veća šansa. Sad pritisni „Pošalji“.','Great choice. The more bars light up, the better the odds. Now press “Send”.')}}
  if(V.t)return null;
  if(c)return c.s=='done'?{k:'done',q:pin,stop:1,x:_('Posao je gotov. Pritisni „✓“ da saznaš kako je prošlo.','The job is done. Tap “✓” to find out how it went.')}:{k:'go',q:'#spd',x:_('Kombi je krenuo. Kad ti je dosadno da čekaš, ovim dugmetom ubrzavaš vreme.','The van is on its way. If you get tired of waiting, this button speeds up time.')};
  return T.trust?{k:'team',q:'#roster',stop:1,ok:_('Preuzimam smenu','I’ll take it from here'),x:_('Posle posla tim se odmara, a krug na slici pokazuje raspoloženje. Pritisni sliku da vidiš moć i manu. To je sve, telefon je tvoj.','After a job the team rests, and the circle on each portrait shows their mood. Tap a portrait to see a power and a flaw. That’s all, the phone is yours.')}
   :{k:'trust',q:'#trust',stop:1,ok:got,x:_('Ove sijalice su poverenje grada. Propušten ili propao poziv gasi jednu. Kad se ugase sve, smena je izgubljena.','These lamps are the town’s trust. A missed or failed call puts one out. When they are all dark, the shift is lost.')}}
 if(!T&&!V.t&&!G.mode&&G.lvl>0&&!S.tips.moc&&G.t>1&&G.team.some(ready4))return{k:'tipmoc',tip:'moc',q:'#roster .pw',stop:1,ok:_('Jasno','Got it'),x:tr(TIP.moc)};
 if(!T){const l=lesson();if(l)return l}
 if(T||G.mode||V.t)return null;const c=G.calls.find(c=>TIP[c.s]&&!S.tips[c.s]);return c?{k:'tip'+c.s,tip:c.s,q:`.pin[data-pin="${c.id}"]`,stop:1,ok:_('Jasno','Got it'),x:tr(TIP[c.s])}:null}
let gsig='';
function drawGuide(g){const b=$('#tut'),r=$('#ring');if(!g){if(gsig){gsig='';b.hidden=r.hidden=true}return}
 const e=document.querySelector(g.q),s=g.k+S.lang+g.x;if(s!=gsig){gsig=s;b.hidden=false;b.innerHTML=`${photo('radoje')}<div><p>${g.x}</p>${g.ok||!g.tip?`<div class="row">${g.ok?B('tutok',g.ok,g.ok,'go'):''}${g.tip||g.k=='team'?'':`<button class="lnk" data-a="tutskip">${_('Preskoči uvod','Skip the intro')}</button>`}</div>`:''}</div>`;b.style.animation='none';b.offsetWidth;b.style.animation='';if(V.t=='call')e?.scrollIntoView({block:'center'})}
 r.hidden=!e;const w=b.offsetWidth,h=b.offsetHeight,W=innerWidth,H=innerHeight,m=16,q=e?e.getBoundingClientRect():{left:W/2,top:H/2,width:0,height:0,right:W/2,bottom:H/2},cx=clamp(q.left+q.width/2-w/2,10,Math.max(10,W-w-10)),cy=clamp(q.top+q.height/2-h/2,10,Math.max(10,H-h-10));
 if(e)r.style.cssText=`left:${q.left-6}px;top:${q.top-6}px;width:${q.width+12}px;height:${q.height+12}px;border-radius:${e.classList.contains('pin')?'50%':'8px'}`;
 r.classList.toggle('soft',!g.stop);const p=g.top&&H<=560?[10,H-h-10]:g.top&&W<860?[cx,0]:[[cx,q.bottom+m],[cx,q.top-h-m],[q.right+m,cy],[q.left-w-m,cy]].find(([x,y])=>x>=8&&x+w<=W-8&&y>=8&&y+h<=H-8)||[cx,0];
 b.style.left=p[0]+'px';b.style.top=`max(${p[1]}px,calc(var(--st) + 8px))`}
function tutEnd(){S.tut=1;if(G)G.tut=0;save()}
const ACT={tel:telOpen,telback(){typeEnd();show({t:'call',id:V.id})},hang:telHang,home(){W3?.view.home();buzz('tap')},news:()=>show({...V,t:'news',old:1}),toend:()=>show({t:'end',win:V.win,st:V.st}),sharenews:shareNews,unpic(){URL.revokeObjectURL(V.pic);show({...V,pic:'',old:1})},drive(){if(V.t!='van')return;S.van=V.sel;save();buzz('hit');start(0,V.lvl,1)},dawn(){G=null;clearMap();prev=[];const k=S.flags.rak==1?'olupina':'setac';playFilm('k_'+k,()=>show({t:'dawn',k,i:0,loc:'lanterna',wx:''}))},qte,filmskip:filmEnd,filmtap(){if(V.q)return;typing?typeEnd():shotNext()},movie(){S.movie=!S.movie;save();show()},dawnext(){if(typing)return typeEnd();show(V.i<DAWN[V.k].x.length-1?{...V,i:V.i+1}:{...V,st:'fate'})},lvnext(){const q=V.q.slice(1);q.length?lvShow(q):close()},tutok(){const g=guide();if(!g)return;if(g.tip){S.tips[g.tip]=1;save()}else if(g.k=='team')tutEnd();else G.tut[g.k]=1;beep(660,.08)},tutskip:tutEnd,tutor(){S.tut=0;prev=[];start(0,0)},endless:()=>S.stars[4]>0?sub('nights'):start(1,0),endless1:()=>start(1,0),trainhit:trainHit,daily:()=>start(2,0),next:()=>typing?typeEnd():V.i<V.l.length-1?show({...V,i:V.i+1}):begin(),skip:begin,close,
 send(){const c=G.calls.find(c=>c.id==V.id);if(c&&sel.length){if(G.prac){Object.assign(c,{team:[...sel],go:3});return show(resolve(c))}dispatch(c,sel);buzz('hit')}close()},
 menu(){if(G&&!G.over&&!G.prac)save();if(real)pracDone();G=null;clearMap();prev=[];show({t:'menu'})},again(){const{mode,lvl}=G;S.run=null;start(mode,lvl)},again0:()=>show({t:'pause',sure:1}),resume,anew(){const a=V.a;S.run=null;prev=[];start(...a)},prac:()=>sub('prac'),review:()=>show({t:'rev',win:V.win,st:V.st}),hint(){S.hint=!S.hint;save();show()},still(){S.still=!S.still;applyPref();save();show()},cb(){S.cb=!S.cb;applyPref();save();sig=csig='';show()},nextlv:()=>start(0,G.lvl+1),
 gfx(){S.low=!S.low;save();W3?.init($('#gl'),S.low);show()},full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()?.catch?.(()=>{})},shifts:()=>sub('shifts'),
 buzz(){S.nobuzz=!S.nobuzz;save();buzz('perfect');show()},lang(){S.lang=S.lang=='en'?'sr':'en';save();sig=csig='';show()},
 help:()=>sub('help'),team:()=>sub('team'),base:()=>sub('base'),gear:()=>sub('gear'),tobase:()=>show({t:'base'}),album:()=>{achieve();sub('album')},shop(){sub('shop')},set:()=>sub('set'),back:()=>show(prev.pop()||{t:G?'pause':'menu'}),
 ask0:()=>show({t:'set',sure:1}),wipe(){const o=S;S=fresh();popQ=[];for(const k of KEEP)S[k]=o[k];nameTag();save();ACT.menu()},
 fin:finale,hackquit:()=>V.end?endHack(1):endHack(0),tune:endMini,strike,scnext:sceneNext,skipscn:sceneEnd,slow(){S.slow=!S.slow;save();show()},offyes(){bondUp(V.id,V.id=='kvar'?10:6);hero(V.id,'rest',32);G.h[V.id].mood=100;G.team.forEach(i=>mood(i,12));close()},offno(){bondUp(V.id,V.id=='kvar'?-12:-6);mood(V.id,-35);close()},
 async share(){try{await navigator.clipboard.writeText(shareText());V.copied=1;show()}catch(e){toast(_('Označi tekst i kopiraj ga','Select the text to copy it'))}}};
function openPin(id){const c=G.calls.find(c=>c.id==id);if(!c)return;if(TIP[c.s]&&!G.mode&&!S.tips[c.s]){S.tips[c.s]=1;save()}
 if(c.s=='wait'&&c.k=='obrad3'&&!c.heard){c.heard=1;beep(440,.3);show({t:'plea',id})}else if(c.s=='wait'){const o=own(c.k);sel=o&&can(o)?[o]:[];show({t:'call',id})}else if(c.s=='ask')show({t:'ask',id});
 else if(c.s=='duel')show(newDuel(c));else if(c.s=='jam')show({t:'jam',id,loc:CALL[c.k].loc});
 else if(c.s=='hack')show(newHack(c));else if(c.s=='mini'){const goal=10+Math.random()*80|0;show({t:'mini',id,goal,f:goal>50?goal-45:goal+45,left:9})}
 else if(c.s=='done')show(resolve(c));else toast(_('Tim je na zadatku','The team is on it'))}
function pick(i){const c=G.calls.find(c=>c.id==V.id);if(!c||!G.h[i]||!can(i))return;const o=own(c.k),n=CALL[c.k].n;if(i==o){sel=[o,...sel.filter(x=>x!=o)].slice(0,n);return show()}const r=sel.filter(x=>x!=o);sel=[...sel.filter(x=>x==o),...(r.includes(i)?r.filter(x=>x!=i):[...r,i].slice(-(o?n-1:n)))];show()}
function seat(i){if(V.t!='van')return;const s=V.sel;buzz('tap');V.sel=s.includes(i)?s.filter(x=>x!=i):[...s,i].slice(-SEATS);show()}
function buy(k){if(BASE[k]){const l=S.base[k];if(l<3&&S.coins>=BCOST[l]){S.coins-=BCOST[l];S.base[k]++}}achieve();save();beep(780,.12)}
/* ---------- Svrakina trafika ----------
   Svake odigrane noći nova ponuda: do dva komada opreme koje nemaš, a ostalo su sitnice za jednu noć. */
/* kamera: ugao, nagib, daljina */const KIOSK=[1.05,.5,21];
const shopOn=()=>S.stars[0]>0,price=k=>Math.round((k=='surp'?SURP:(ITEM[k]||CHARM[k])[2])*(S.shop.rel>=PALS?.9:1));
const forSale=()=>Object.keys(ITEM).filter(k=>ITEM[k][2]&&!S.items.includes(k));
function newNight(win){Object.assign(S.shop,{n:S.shop.n+1,it:[],sold:[],re:0,sur:0,td:0,win:win?1:-1})}
function stock(skip=[]){const f=a=>{const n=shuffle(a.filter(k=>!skip.includes(k)));return n.length?n:shuffle(a)},g=f(forSale()).slice(0,2);S.shop.sold=[];S.shop.it=[...g,...f(Object.keys(CHARM).filter(k=>!S.night.includes(k))).slice(0,3-g.length)]}
function greet(){const s=S.shop;if(!s.it.length)stock();if(!s.met){s.met=1;s.seen=s.n;save();return MAG.first}
 const fresh=s.seen!=s.n,l=s.last;s.seen=s.n;let r;if(fresh&&l){s.last='';r=MAG.g[l]||MAG.charm}else if(fresh&&s.win&&Math.random()<.5)r=s.win>0?MAG.won:MAG.lost;else r=pickR(MAG.h);save();return r}
function befriend(n){const s=S.shop,was=s.rel;s.rel+=n;return was<PALS&&s.rel>=PALS}
/* iznenađenje: najčešće sitnica ili novčići, ređe oprema ili neobičan nalaz */
function unwrap(r=Math.random()){const ch=Object.keys(CHARM).filter(k=>!S.night.includes(k)),ge=forSale().filter(k=>!S.shop.it.includes(k)),tn=Object.keys(TRINK).filter(k=>!S.trin.includes(k));
 if(r<.4&&ch.length){const k=pickR(ch);S.night.push(k);return{line:MAG.s.charm,got:k,n:CHARM[k][0]}}
 if(r>=.65&&r<.8&&ge.length){const k=pickR(ge);S.items.push(k);return{line:MAG.s.gear,got:k,n:ITEM[k][0]}}
 if(r>=.8&&tn.length){const k=pickR(tn);S.trin.push(k);return{line:MAG.s.trink,got:'surp',n:TRINK[k]}}
 const c=20+5*(Math.random()*9|0);S.coins+=c;return{line:MAG.s.coins,got:'nova',n:[c+' novčića',c+' coins']}}
function shopDo(x){const s=S.shop,say=(line,o={})=>{achieve();save();show({t:'shop',old:1,line,...o})},sold=()=>{beep(780,.1);beep(1170,.16,.09);buzz('hit')};
 if(x=='talk'){const t=TALKS[s.tk];if(t&&!s.td){beep(420,.1);show({t:'shop',old:1,line:t[0],ask:1})}return}
 if(x=='a0'||x=='a1'){const t=TALKS[s.tk];if(!t||s.td||!V.ask)return;const a=t[1+ +x[1]],pal=befriend(a[2]);s.td=1;s.tk++;if(s.tk==TALKS.length&&!S.items.includes('kljuc')){S.items.push('kljuc');buzz('win');beep(660,.15);beep(990,.25,.13);return say(a[1],{got:'kljuc',n:ITEM.kljuc[0]})}return say(a[1],{then:pal?MAG.pals:0})}
 if(x=='then')return say(V.then);
 if(x=='re'){if(s.re||S.coins<REROLL)return;S.coins-=REROLL;s.re=1;stock(s.it);beep(300,.12);return say(MAG.re)}
 if(x=='surp'?s.sur:!s.it.includes(x)||s.sold.includes(x))return;const p=price(x);if(S.coins<p){beep(170,.2);return say(MAG.x)}
 S.coins-=p;const pal=s.sold.length||s.sur?0:befriend(1);sold();
 if(x=='surp'){s.sur=1;return say(null,{...unwrap(),then:pal?MAG.pals:0})}
 s.sold.push(x);s.last=x;if(ITEM[x])S.items.push(x);else S.night.push(x);say(pickR(MAG.b),{then:pal?MAG.pals:0})}
function cycle(i){const free=S.items.filter(k=>S.eq[i]==k||!Object.values(S.eq).includes(k)),n=free.indexOf(S.eq[i])+1;if(n<free.length)S.eq[i]=free[n];else delete S.eq[i];save()}
function decide(j){const o=LEVEL[G.lvl].dec.o[j];S.decs[G.lvl]=o[2];S.flags[o[2]]=1;S.coins+=o[3];if(o[4])loyal(o[4]);applyDec();if(o[2]=='istina')G.mods.wait+=.1;save()}
document.addEventListener('click',e=>{if(typing&&!e.target.closest('button'))return typeEnd();if(e.target==ov&&/^(call|hero)$/.test(V.t))return close();const pb=e.target.closest('span[data-pow]');if(pb)return powTap(pb.dataset.pow,0);const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.prac)return pracStart(d.prac);if(d.cat){V.q='';V.c=+d.cat;show();return}if(d.pref){const[k,v]=d.pref.split(',');beep(420,.04);return setPref(k,+v)}if(d.pow)return powTap(d.pow,d.tgt==null?0:+d.tgt);if(d.rash)return rashDo(d.rash);if(d.train)return trainStart(d.train);if(d.cri)return start(3,+d.cri);if(d.go)return mazeGo(+d.go);if(d.z){V.z=!V.z;if(V.z)howlNow();return show()}if(d.lead){sel=[d.lead,...sel.filter(i=>i!=d.lead)];const o=own(G.calls.find(c=>c.id==V.id)?.k||'');if(o&&sel.includes(o))sel=[o,...sel.filter(i=>i!=o)];buzz('hit');beep(520,.07);return show()}
 if(b.classList.contains('sw')){V.sw=d.a;beep(b.classList.contains('on')?240:420,.04)}
 if(d.a)ACT[d.a]();else if(d.lv)start(0,+d.lv);else if(d.pin)openPin(+d.pin);else if(d.pick){buzz('tap');pick(d.pick);if(sel.includes(d.pick))hey(d.pick)}else if(d.seat){seat(d.seat);if(V.sel.includes(d.seat))hey(d.seat)}else if(d.aim){aim(d.aim);hey(d.aim)}else if(d.say)answer(+d.say);else if(d.hack)hackTurn(+d.hack);else if(d.jam)jamPick(d.jam);else if(d.part)partDo(d.part);else if(d.fin)finDo(d.fin);
 else if(d.hero){hey(d.hero,3);show({t:'hero',id:d.hero})}else if(d.buy){const was=S.base[d.buy];buy(d.buy);show();if(S.base[d.buy]>was){buzz('win');W3?.room?.shine(d.buy)}}else if(d.nook!=null)show({t:'base',nook:d.nook});else if(d.chat)talkTo(d.chat);else if(d.ans)reply(+d.ans);else if(d.eq){cycle(d.eq);show()}else if(d.dec){decide(+d.dec);close()}
 else if(d.up){const[i,k]=d.up.split(',');if(S.h[i].pts&&S.h[i].st[k]<9){S.h[i].pts--;S.h[i].st[k]++;save();buzz('hit');beep(880,.1);show()}}
 else if(d.tal){const[i,n]=d.tal.split(',');if(S.h[i].l>=TLVL&&S.tal[i]==null){S.tal[i]=+n;achieve();save();beep(780,.12);beep(1040,.15,.1);show()}}
 else if(d.me){const k=+d.me;if(meFree()>0&&S.me.sk[k]<3){S.me.sk[k]++;save();beep(780,.12);beep(1040,.15,.1);buzz('win');show()}}
 else if(d.shop)shopDo(d.shop);
 else if(d.ch)show({...V,ch:+d.ch,n:null});else if(d.nd)show({...V,ch:roadOf().ch,n:+d.nd});else if(d.show){V.i=d.show;hey(d.show);show()}else if(d.turn)turnTo(+d.turn);
 else if(d.ask)telAsk(d.ask);else if(d.film){const v=V;playFilm(d.film,()=>show(v),{again:1})}else if(d.tab){V.tab=d.tab;show();ov.firstElementChild.scrollTop=0}else if(d.claim){if(claim(d.claim)){beep(988,.1);beep(1319,.22,.09);buzz('hit');show();ov.querySelector('.tag')?.classList.add('pop')}}
 else if(d.swap){const i=d.swap;if(S.coins>=TCOST&&S.tal[i]!=null){S.coins-=TCOST;S.tal[i]=1-S.tal[i];save();beep(780,.12);show()}}
 else if(d.evt){const r=!V.out&&doEvt(V.k,+d.evt);if(r){beep(660,.1);show({...V,out:r})}}
 else if(d.opt){const c=G.calls.find(c=>c.id==V.id);if(!c)return close();const j=+d.opt;if(j==9){const z=starOf(c);if(z){c.sure=100;c.star=z[0];cutQ.push([z[0],z[1],'','act'])}}else if(j){c.sure=optP(c,j);const[,k,n]=CALL[c.k].ch[j];if(c.team.includes('kvar')&&force(c.team,CALL[c.k].loc)[k]<n+extra())power('kvar')}if(c.k=='rak3')S.flags.rak=j;show(resolve(c))}
 else if(d.bonus){BONUS[d.bonus][2](G.mods,G);G.wave++;G.guard=0;waveQ();sig='';close()}
 else if(b.id=='pause')show({t:'pause'});else if(b.id=='spd'){speed=speed==1?2:1;b.textContent=speed+'×';beep(speed==2?780:520,.06)}});
const k0=e=>{if(!roomOn()||e.key!='Escape')return 0;V.t=='chat'||V.nook?show({t:'base'}):ACT.back();return 1};
/* prevlačenje sobe prstom; dodir posle prevlačenja ne otvara razgovor */
let drg=null;document.addEventListener('pointerdown',e=>{if(V.t=='base'&&!V.nook&&roomOn()&&!e.target.closest('footer')){drg={x:e.clientX,m:0};W3.room.hold(1)}});
document.addEventListener('pointermove',e=>{if(!drg)return;const d=e.clientX-drg.x;drg.x=e.clientX;drg.m+=Math.abs(d);W3.room.slide(d)});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>{if(!drg)return;const m=drg.m;drg=null;W3.room.hold(0);if(m>10){const f=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',f,true);setTimeout(()=>removeEventListener('click',f,true),60)}});
/* svako pravo dugme klikne pod prstom */
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('.btn,.it,.nd,.sw,.strip button,.stage button');if(b&&!b.disabled){buzz('tap');beep(170,.018)}
 if(!b&&e.target.closest?.('.stage')&&desky()){spinX={x:e.clientX,m:0};W3.desk.hold(1)}});
document.addEventListener('pointermove',e=>{if(!spinX)return;const d=e.clientX-spinX.x;spinX.x=e.clientX;spinX.m+=Math.abs(d);W3.desk.spin(d*.013)});
for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>{if(!spinX)return;W3.desk.hold(0);if(spinX.m<6){W3.desk.act();hey(V.i)}spinX=null});
/* lavirint: prevlačenje daje smer, a dodir vodi ka tom mestu */
let mz0=null;document.addEventListener('pointerdown',e=>{mz0=V.maze&&e.target.closest?.('#mz')?[e.clientX,e.clientY]:null});
document.addEventListener('pointerup',e=>{if(!mz0||!V.maze)return;let x=e.clientX-mz0[0],y=e.clientY-mz0[1];mz0=null;if(Math.hypot(x,y)<16){const r=$('#spk').getBoundingClientRect();x=e.clientX-r.left-r.width/2;y=e.clientY-r.top-r.height/2}mazeGo(Math.abs(x)>Math.abs(y)?x>0?2:8:y>0?4:1)});
/* udarac se računa na dodir, ne na puštanje */
document.addEventListener('pointerdown',e=>{if(V.t=='train'&&V.st=='aim'&&e.target.closest('[data-a=trainhit]')){e.preventDefault();trainHit()}});
document.addEventListener('pointerdown',e=>{if(V.t=='duel'&&V.st=='aim'&&e.target.closest('[data-a=strike]')){e.preventDefault();strike()}});
document.addEventListener('input',e=>{const vk=e.target.dataset?.vol;if(vk){setVol(vk,e.target.value);e.target.style.setProperty('--v',S[vk]*10+'%');$('#v_'+vk).textContent=S[vk]||_('isključeno','off');return}if(e.target.id=='hq'){V.q=e.target.value;$('#hcs').innerHTML=cardsHTML();ov.querySelector('.hct').classList.toggle('dim',!!V.q);return}if(e.target.id=='freq'&&V.t=='mini'){V.f=+e.target.value;$('#mw').setAttribute('d',wavePath(V.f))}});
/* proba jačine kad se klizač pusti */
document.addEventListener('change',e=>{const k=e.target.dataset?.vol;if(!k)return;save();if(k=='vs')beep(660,.12);if(k=='vv')hey('radoje',3)});
document.addEventListener('keydown',e=>{if(e.target.matches?.('input')&&e.key!='Escape'&&e.target.id!='freq')return;if(k0(e))return;if(V.t=='scn'){const c=stepOf();if(c.w&&!V.rep){if(c.o[e.key-1])answer(e.key-1)}else if((e.key=='Enter'||e.key==' ')&&!e.target.closest('button')){e.preventDefault();sceneNext()}return}if(!G)return;const k=e.key;
 if(V.t=='duel'){const c=duelCall();if(V.st=='pick'&&c?.team[k-1])aim(c.team[k-1]);else if(V.st=='aim'&&(k==' '||k=='Enter')){e.preventDefault();if(!e.repeat)strike()}return}
 if(V.t=='train'&&(k==' '||k=='Enter')){if(V.st=='aim'){e.preventDefault();if(!e.repeat)trainHit()}return}
 if(V.t=='hack'&&V.maze){const m={ArrowLeft:8,ArrowRight:2,ArrowUp:1,ArrowDown:4}[k];if(m){e.preventDefault();mazeGo(m)}return}
 if(V.t=='hack'){const f=document.activeElement?.dataset?.hack,m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-HW,ArrowDown:HW}[k];if(m){e.preventDefault();let i=f==null?-m:+f;do i+=m;while(V.b[i]?.lock);if(V.b[i])ov.querySelector(`[data-hack="${i}"]`).focus()}return}
 if(V.t=='jam'&&!V.out&&!V.st&&k>0){const b=ov.querySelectorAll('[data-jam]')[k-1];if(b&&!b.disabled)jamPick(b.dataset.jam);return}
 if(k=='Escape'&&V.t=='jam')return V.st?jamPick('undo'):close();
 if(k=='Escape'&&/^(call|hero|pause|boss)$/.test(V.t)||k=='Escape'&&V.t=='evt'&&V.out)close();else if(V.t=='call'&&G.team[k-1])pick(G.team[k-1]);
 else if(k=='Enter'&&V.t=='mini'&&e.target.id=='freq')endMini();
 else if(k=='Enter'&&V.t=='call'&&sel.length&&!$('[data-a=send]').disabled&&!e.target.closest('[data-a]')){e.preventDefault();ACT.send()}
 else if(k==' '&&!V.t){e.preventDefault();show({t:'pause'})}else if(k==' '&&V.t=='pause'&&e.target==ov){e.preventDefault();close()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.over){if(!V.t)show({t:'pause'});save()}});addEventListener('pagehide',()=>{if(G&&!G.over)save()});
let last=0,saveT=0,logo=$('#boot');function loop(n){/* zakazuje se prvo, da jedna greška ne zamrzne igru */requestAnimationFrame(loop);const dt=Math.min(.1,(n-last)/1000);last=n;
 if(G&&!G.over){const held=guide()?.stop;if(!V.t&&(saveT+=dt)>5){saveT=0;save()}const f=V.t==''?speed:V.t=='call'||V.t=='ask'||V.t=='tel'?.25:V.t=='jam'&&!V.out&&!S.slow?.5:0;if(f&&!held)step(dt*f);if(V.t=='duel')duelTick(dt);if(V.t=='train'&&!held)trainTick(dt);if(V.t=='res')fateTick(dt);if(V.t=='hack'&&!held)hackTick(dt);if(V.t=='jam'&&!V.out){const c=G.calls.find(c=>c.id==V.id),e=$('#think');if(c&&e)e.style.width=100*c.t/c.T+'%'}if(V.t=='mini'&&!S.slow){V.left-=dt;const e=$('#mt');if(e)e.style.width=Math.max(0,V.left/9*100)+'%';if(V.left<=0)endMini()}}
 if(V.t=='scn'&&!document.hidden)sceneTick(dt);if(V.t=='film'&&!document.hidden)filmTick(dt);if(V.t=='tel')telTick(dt);
 cutTick(dt);popTick(dt);TOUCH.tick(dt);scene(dt);draw();drawGuide(guide());if(logo){const l=logo;logo=null;l.classList.add('off');setTimeout(()=>l.remove(),600)}}
async function boot(){await Promise.race([restore(),new Promise(r=>setTimeout(r,1500))]);applyPref();matchMedia('(prefers-reduced-motion:reduce)').addEventListener?.('change',applyPref);achieve();show();requestAnimationFrame(loop)}
boot();
