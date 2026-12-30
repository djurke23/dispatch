/* Čisti ekrani: na listu poziva samo osobine koje su sada važne, i tim sa likom preko celog ekrana.
   Cleaner screens: only the stats that matter on a call sheet, and a full-screen hero in the team view. */

/* ---------- list poziva / the call sheet ----------
   Šta poziv traži igra ne odaje. Zato igrač sam označi šta misli da treba, a slike onda pokazuju samo to.
   Kad je poziv već poznat (ili je tu Baba Roga), osobine su izabrane same. */
const callKnown=c=>S.known.includes(c.k)||!!c.seen||on('roga')||!!G.tut&&c.id==1;
function callStats(c){const r=need(c);if(callKnown(c))return r.map((n,k)=>[n,k]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]).sort();
 if(easy()&&S.hint&&HINT[c.k])return[...new Set(HINT[c.k][0].split('|').map(p=>+p[0]))].sort();return c.fs||[]}
/* list poziva mora ceo da stane na ekran: zbija se u koracima (data-f 0 do 7, stilovi su u game.css), i ne vraća se dok je isti poziv otvoren */
const FITS=7;function fitCall(){const s=ov.querySelector('.sheet.file');if(typeof innerWidth=='undefined'||!s?.dataset)return;const k=[V.id,innerWidth,innerHeight].join();if(V.fk!=k){V.fk=k;V.fl=0}
 for(let n=V.fl||0;n<=FITS;n++){s.dataset.f=V.fl=n;if(s.scrollHeight<=s.clientHeight+1)break}V.top=s.getBoundingClientRect().top}
if(typeof addEventListener!='undefined')addEventListener('resize',()=>{if(V?.t=='call')fitCall()});
function statBar(c){if(callKnown(c)||easy()&&S.hint&&HINT[c.k])return'';const f=c.fs||[];
 return`<div class="fsb" role="group" aria-label="${_('Šta misliš da treba','What do you think it needs')}"><small>${_('Šta treba ovde?','What does it take?')}</small>${STAT.map((s,k)=>`<button data-fs="${k}" class="${f.includes(k)?'on':''}" aria-pressed="${f.includes(k)}" aria-label="${tr(s)}">${icon(k)}</button>`).join('')}${f.length==1?`<b>${tr(STAT[f[0]])}</b>`:''}</div>`}
function statTap(k){const c=G?.calls.find(c=>c.id==V.id);if(!c||V.t!='call')return;const f=c.fs||[];c.fs=f.includes(k)?f.filter(x=>x!=k):[...f,k].slice(-3).sort();buzz('tap');beep(f.includes(k)?300:520,.05);show()}
/* na slici: označene osobine krupno, najbolja u timu zlatna; bez oznake dve najjače */
function deckStats(i,c,x){const v=k=>Math.max(0,eff(i)[k]-(G.h[i].hurt?1:0)),ks=callStats(c),own=!ks.length,l=own?[0,1,2,3,4].sort((a,b)=>v(b)-v(a)).slice(0,2):ks,ok=G.team.filter(can);
 return`<div class="st bgs ${own?'own':''}">${l.map(k=>`<span class="${!own&&can(i)&&v(k)>=Math.max(...ok.map(j=>eff(j)[k]-(G.h[j].hurt?1:0)))?'top':''}" aria-label="${tr(STAT[k])} ${v(k)}">${icon(k)}${v(k)}</span>`).join('')}</div>`}

/* ---------- tim: lik preko celog ekrana, tekst u karticama ---------- */
const newFor=i=>!daily()&&(S.h[i].pts||S.h[i].l>=TLVL&&S.tal[i]==null);
/* koliko izbora čeka u timu: poeni, talenti i tvoje veštine. To je crveni broj u meniju */
const teamN=()=>daily()?0:mine().reduce((n,i)=>n+(S.h[i].pts||0)+(S.h[i].l>=TLVL&&S.tal[i]==null?1:0),0)+Math.max(0,meFree());
function heroCards(i){const h=S.h[i],busy=G&&!G.over,l=[],pips=(n,m,t)=>`<span class="pips" role="img" aria-label="${t}">${Array.from({length:m},(_x,k)=>`<i class="${n>k?'on':''}"></i>`).join('')}</span>`;
 if(!daily()&&h.pts)l.push([_('Novi poen','New point'),`<div class="pls">${plus(i)}</div>`,1]);
 if(!daily()&&h.l>=TLVL&&S.tal[i]==null)l.push([_('Izaberi talenat','Choose a talent'),talBtns(i),1]);
 if(!daily()&&meFree()>0)l.push([_('Tvoj nivo','Your level'),meBox(),1]);
 {const o=daily()||newFor(i)?null:mine().find(k=>k!=i&&newFor(k));if(o)l.push([_('Još neko čeka','Someone else is waiting'),`<div class="nxw">${photo(o)}<p>${_(`${nm(o)} ima nov izbor.`,`${nm(o)} has a new choice.`)}</p><button class="btn go" data-show="${o}">${_('Pogledaj','Take a look')}</button></div>`,1])}
 l.push([_('Moć i mana','Power and flaw'),`<p>${tr(HERO[i].perk)}</p><p><b>${_('Mana','Flaw')}:</b> ${tr(HERO[i].flaw)}</p>`]);
 l.push([tr(POWER[i].n),`<p>${tr(POWER[i].x)}</p><small class="bond">${_('Uvežbano','Trained')}${trPips(i)}</small>`]);
 l.push([_('Poverenje','Trust'),`<small class="bond">${_('Veruje ti','Trusts you')}${pips(Math.floor((bond(i)+10)/20),5,bond(i)+'%')}</small>${OUT[i]&&nearOn()?`<small class="bond">${S.near.who==i?S.near.k=='l'?_('Nešto više od prijateljstva','Something more than friendship'):_('Tvoja najbliža osoba','The person closest to you'):_('Izlasci','Outings')}${hearts(i)}</small>`:''}`]);
 if(!daily())l.push([_('Hemija','Chemistry'),pairRow(i)]);
 if(S.tal[i]!=null)l.push([tr(TAL[i][S.tal[i]][0]),`<p>${tr(TAL[i][S.tal[i]][1])}</p>${busy?'':`<button class="eq" data-swap="${i}" ${S.coins<TCOST?'disabled':''}>${_('Zameni talenat','Swap talent')}: ${TCOST}</button>${pkBox('swap',i)}`}`]);
 if(mst(i))l.push([tr(MASTER[i][0]),`<p>${tr(MASTER[i][1])}</p>`]);
 if(S.items.length)l.push([_('Oprema','Gear'),`${S.eq[i]?`<p>${tr(ITEM[S.eq[i]][1])}</p>`:`<p>${_('Ne nosi ništa. Svaki komad nosi jedna osoba.','Wearing nothing. Each piece is worn by one person.')}</p>`}<button class="eq" data-eq="${i}">${S.eq[i]?tr(ITEM[S.eq[i]][0]):_('Daj opremu','Hand out gear')}</button>`]);
 if(gone().length)l.push([_('Otišli iz tima','Left the team'),`<p>${gone().map(k=>nm(k)).join(', ')}</p>`]);
 return l}
/* red sličica gore: ostaje gde ga je prst ostavio, a kad se lik promeni, sam otklizi do njega */
let stT=0;function stripTo(s,i){if(!s)return;if(V.hs!=null)s.scrollLeft=V.hs;if(V.hsi==i)return;const o=s.querySelector('.on'),first=V.hsi==null;V.hsi=i;if(!o||s.scrollWidth<=s.clientWidth+1)return;
 const a=s.getBoundingClientRect(),b=o.getBoundingClientRect(),x0=s.scrollLeft,x=clamp(x0+b.x-a.x-(a.width-b.width)/2,0,s.scrollWidth-s.clientWidth),n=++stT;if(first||calm){s.scrollLeft=V.hs=x;return}
 /* prozor se u međuvremenu može iscrtati ponovo, pa se red traži u svakom kadru */
 const t0=performance.now(),f=q=>{const e=ov.querySelector('.strip');if(n!=stT||!e||V.hsi!=i)return;const u=clamp((q-t0)/320,0,1);e.scrollLeft=V.hs=x0+(x-x0)*(1-(1-u)**3);if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
if(typeof document!='undefined')document.addEventListener?.('pointerdown',e=>{if(e.target.closest?.('.strip'))stT++},true);
/* osobine kao trake: zlatna je najjača, a belega na traci je najbolji u celom timu */
function statRows(i,z=0){const v=eff(i).map((n,k)=>Math.max(0,n+(z?BEAST[k]:0))),top=STAT.map((_s,k)=>Math.max(...mine().map(j=>eff(j)[k]))),m=Math.max(8,...v,...top),b=Math.max(...v);return`<div class="sbs">${v.map((n,k)=>`<div class="${n==b?'top':''}" role="img" aria-label="${tr(STAT[k])}: ${n}">${icon(k)}<b>${n}</b><small>${tr(STAT[k])}</small><u><i style="--w:${n/m}"></i><s style="left:${top[k]/m*100}%"></s></u></div>`).join('')}</div>`}
/* velika slika sa izrazima */
const PORT={full:['Običan dan','Ordinary day'],talk:['U priči','Talking'],joy:['Radost','Joy'],sad:['Tuga','Sadness'],mad:['Ljutnja','Anger'],low:['Umor','Tired'],act:['Moć na delu','Using the power'],pow:['Puna snaga','Full power'],wolf:['Zver','The beast']};
const portTo=()=>{sub('port',{i:V.i,p:V.z&&V.i=='vule'?'wolf':'full'});buzz('tap')};
function portHTML(){const i=V.i,l=Object.keys(PORT).filter(k=>k=='full'||POSE[k]?.includes(i)),p=l.includes(V.p)?V.p:'full',lock=k=>k=='pow'&&!mst(i);
 return`<div class="ptb"><img class="ptg" src="img/${pose(i,lock(p)?'':p)}.webp" alt=""><div class="ptw ${lock(p)?'lk':''}" key="${p}"><img src="img/${pose(i,p)}.webp" alt="${nm(i)}"></div><div class="ptf"><h2>${nm(i)}</h2><p>${lock(p)?_(`Otključava se na nivou ${MLVL}.`,`Unlocks at level ${MLVL}.`):tr(PORT[p])}</p><div class="ptr">${l.map(k=>`<button data-po="${k}" class="${k==p?'on':''} ${lock(k)?'lk':''}" aria-pressed="${k==p}" aria-label="${tr(PORT[k])}"><img src="img/${pose(i,k)}.webp" alt=""></button>`).join('')}</div>${B('back','Nazad','Back','go')}</div></div>`}
function teamHTML(){const m=mine(),i=m.includes(V.i)?V.i:m[0],h=S.h[i];V.i=i;const l=heroCards(i),n=V.hc=Math.min(V.hc||0,l.length-1);
 Promise.resolve().then(()=>{const e=ov.querySelector('.hcs'),s=ov.querySelector('.strip');stripTo(s,i);if(e?.clientWidth)e.scrollLeft=e.clientWidth*n});
 /* na uspravnom telefonu dugme stoji na ivici ploče, da ga ploča nikad ne pokrije */
 const zb=i=='vule'?`<button class="btn go zbt" data-z="1">${V.z?_('Vrati odelo','Back to the suit'):_('Pretvori u zver','Turn into the beast')}</button>`:'';
 return`<div class="tm"><div class="stage" data-spin="1"><button data-turn="-1" aria-label="${_('Prethodni lik','Previous')}">‹</button><button data-turn="1" aria-label="${_('Sledeći lik','Next')}">›</button>${zb}</div>
 <div class="strip">${m.map(k=>`<button data-show="${k}" class="${k==i?'on':''} ${newFor(k)?'nu':''}" aria-label="${nm(k)}" aria-pressed="${k==i}">${photo(k)}</button>`).join('')}</div>
 <div class="sheet tmc">${zb}<div class="row nmr"><button class="nmp" data-a="port" aria-label="${_('Velika slika','Large portrait')}">${photo(i)}</button><h2>${nm(i)}</h2><small>${_('Nivo','Level')} ${h.l}</small>${coin()}</div>${statRows(i,V.z&&i=='vule')}
 <div class="hcs">${l.map(([t,x,w])=>`<section class="${w?'nu':''}"><h3>${t}</h3>${x}</section>`).join('')}</div><div class="hcd">${l.map((x,k)=>`<button data-hc="${k}" class="${k==n?'on':''} ${x[2]?'nu':''}" aria-label="${x[0]}"><i></i></button>`).join('')}</div>
 <div class="row acts">${wardOn()?B('ward','Garderoba','Wardrobe'):B('base','Baza','Base')}${B('back','Zatvori','Close','go')}</div></div></div>`}
function cardGo(k){const e=ov.querySelector('.hcs');V.hc=k;e?.scrollTo({left:e.clientWidth*k,behavior:calm?'auto':'smooth'});cardDots()}
const cardDots=()=>ov.querySelectorAll('.hcd button').forEach((b,j)=>b.classList.toggle('on',j==V.hc));
if(typeof document!='undefined')document.addEventListener?.('scroll',e=>{const t=e.target;if(V.t!='team'||!t.classList)return;if(t.classList.contains('strip'))V.hs=t.scrollLeft;else if(t.classList.contains('hcs')&&t.clientWidth){const k=Math.round(t.scrollLeft/t.clientWidth);if(k!=V.hc){V.hc=k;cardDots();buzz('tap')}}},true);
