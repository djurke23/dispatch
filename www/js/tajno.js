/* Režim za probu: sedam dodira na broj verzije u podešavanjima (Ostalo). Otvara sve likove, smene, sobe i stvari u posebnoj, probnoj igri.
   The test mode: seven taps on the version number in settings (More). It opens every hero, shift, room and item in a separate test game.

   Prava igra ostaje pod KEY i u memoriji telefona, a probna se čuva pod KEY+'-dev' i samo tu. Oznaka je u 'tm-dev'. */
let dev=0,devN=0,devT=0;
try{dev=+localStorage.getItem('tm-dev')||0}catch(e){}
const saveKey=()=>dev?KEY+'-dev':KEY;
function devTap(){const n=Date.now();devN=n-devT<1500?devN+1:1;devT=n;beep(300+devN*60,.03);if(dev||devN>=7){devN=0;buzz('perfect');return sub('dev')}
 const v=ov.querySelector('[data-a=ver]');if(v&&devN>3)v.textContent=_('Još ','Taps left: ')+(7-devN)}
/* cela igra otvorena: lične misije i izbor nagiba ostaju neodigrani, da i to može da se proba */
function devFull(){const s=fresh(),all=o=>Object.fromEntries(Object.keys(o).map(k=>[k,1]));
 for(const k of KEEP)s[k]=S[k];
 s.nv=VER;s.tut=1;s.lv=LAST;s.sea=SEAIDS.length;s.stars=LEVEL.map(()=>3);s.coins=9999;s.ops=Object.keys(OPENS);s.int=[...s.ops];s.tips={...Object.fromEntries(LESSON.map(l=>[l[0],1])),...all(TIP),...Object.fromEntries(Object.keys(TOUR).map(k=>['t_'+k,1]))};s.film=all(FILM);for(const x of SCN)s.scn[x.id]=[0,0];
 s.end='zajedno';s.ends=Object.keys(ENDS);s.flags={istina:1,posten:1,ustava:1,vuk:1,rak:1,rak3:1,sestra:1,sedma3:1,rog:1,ovan3:1,zmaj3:1,trka3:1,kuc:1,kuca3:1,koren:1,koren3:1};LEVEL.forEach((L,i)=>{if(L.dec){s.decs[i]=L.dec.o[0][2];s.flags[L.dec.o[0][2]]=1}});
 s.known=Object.keys(CALL);for(const k of s.known)if(!/^p_/.test(k))s.solved[k]=1;s.mem=memFrom(s.solved);for(const k of FOEK)s.foe[k]={n:3,p:1,b:0,v:2};
 for(const k in s.base)s.base[k]=3;s.items=Object.keys(ITEM);s.trin=Object.keys(TRINK);s.wown=Object.keys(WEAR);s.ach=ACH.map(a=>a[0]);s.paid=[...s.ach];s.cri=[3,3,3];s.loy=90;s.cat=2;s.me={xp:0,l:MEMAX,sk:[3,3,3]};
 for(const i of ALL){s.bond[i]=90;const h=s.h[i];h.l=MLVL;for(let n=1;n<MLVL;n++){const k=h.st.reduce((a,v,j)=>v<9&&(a<0||v>h.st[a])?j:a,-1);h.st[k]++}s.tal[i]=0}
 for(const d of DUO){s.duos.push(d[0]+d[1]);s.pair[pk(d[0],d[1])]=8;s.hem[pk(d[0],d[1])]=3}s.hemn=10;
 return s}
/* prelazak na drugu igru: slika i podešavanja prate onu koja se učita */
function devSwap(s){const a=lowG();S=s;nameTag();popQ=[];G=null;clearMap();prev=[];sig=csig='';applyPref();if(a!=lowG())W3?.init($('#gl'),lowG())}
function devGo(s){if(!dev){save();dev=1;try{localStorage.setItem('tm-dev','1')}catch(e){}}devSwap(s);save();buzz('win');show(homeV())}
async function devBack(){dev=0;try{localStorage.removeItem('tm-dev')}catch(e){}kept=false;let s=null;try{s=parse(localStorage.getItem(KEY))}catch(e){}devSwap(load(s||{}));show({t:'menu'});await restore();if(V.t=='menu')show()}
function devHTML(){const D=(x,sr,en,s1='',s2='',c='')=>`<button class="btn ${c}" data-dev="${x}">${_(sr,en)}${s1?`<br><small>${_(s1,s2)}</small>`:''}</button>`;
 return`<div class="sheet dvs"><div><small>${dev?_('Uključen','On'):_('Isključen','Off')}</small><h2>${_('Režim za probu','Test mode')}</h2></div>
 <p>${dev?_('Ovo je probna igra. Tvoja prava igra čeka netaknuta.','This is the test game. Your real game is waiting, untouched.'):_('Otvara posebnu, probnu igru. Tvoja prava igra ostaje sačuvana i vraćaš joj se kad hoćeš.','Opens a separate test game. Your real game stays saved, and you can go back to it any time.')}</p>
 ${G?dev?`<div class="row">${D('win','Pobedi smenu','Win the shift','','','go')}${D('lose','Izgubi smenu','Lose the shift')}</div>`:`<p><b>${_('Prvo izađi iz smene u meni.','Quit the shift to the menu first.')}</b></p>`
 :`${D('all','Otključaj sve','Unlock everything','Svi likovi na nivou 5, sve smene, sobe, oprema i 9.999 novčića','Everyone at level 5, every shift, room and item, and 9,999 coins','go')}
 ${D('new','Kreni kao nov igrač','Start as a new player','Od prve smene, sa uvodom','From the first shift, with the tutorial')}
 ${dev?`<div class="row">${D('cash','+5.000 novčića','+5,000 coins')}${D('pts','Svima +3 poena','+3 points for all')}</div>${D('back','Vrati se u svoju igru','Back to my real game')}`:''}`}${B('back','Zatvori','Close','ghost')}</div>`}
function devDo(x){if(x=='win'||x=='lose'){if(dev&&G&&!G.over){prev=[];finish(x=='win')}return}if(G)return;if(x=='all')return devGo(devFull());if(x=='new'){const s=fresh();for(const k of KEEP)s[k]=S[k];s.nv=VER;s.fst=0;return devGo(s)}
 if(!dev)return;if(x=='back')return devBack();if(x=='cash')S.coins+=5000;if(x=='pts')for(const i of ALL)S.h[i].pts+=3;save();buzz('hit');toast(_('Dodato','Added'));show()}
const DEVV={dev:devHTML},TACT={ver:devTap,dev:()=>sub('dev')};
