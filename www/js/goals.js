// Zadaci za noć: tri mala cilja u svakoj smeni, za novčiće. Ne važe u dnevnoj smeni ni u posebnim noćima sa kodom.
// Tonight's goals: three small aims in every shift, paid in coins. Not in the daily shift or in nights played from a code.

/* GOAL[ključ]={x tekst (# broj, @ ime), n koliko, v(G,g) dokle je stiglo, ok kad može da se pojavi, end ceni se na kraju noći (v vraća 0 čim propadne)} */
const GPAY=15,GALL=30,gWon=G=>(G.rep||[]).filter(r=>r.w>0);
const gTop=l=>{const m={};for(const k of l)m[k]=(m[k]||0)+1;return Math.max(0,...Object.values(m))};
const GOAL={
 solo:{x:['Reši # poziva sa samo jednom osobom','Solve # calls with a single person'],n:2,v:G=>gWon(G).filter(r=>r.t.length==1).length},
 row:{x:['Reši # poziva zaredom','Solve # calls in a row'],n:4,v:G=>{let b=0,c=0;for(const r of G.rep||[]){if(r.vs)continue;c=r.w>0?c+1:0;b=Math.max(b,c)}return b}},
 risk:{x:['Uspej kad je šansa manja od 60%','Win with odds below 60%'],n:1,v:G=>gWon(G).filter(r=>r.ch&&r.ch<60).length},
 safe:{x:['Reši # poziva sa šansom od bar 85%','Solve # calls with odds of 85% or more'],n:2,v:G=>gWon(G).filter(r=>r.ch>=85).length},
 duo:{x:['Neka isti par reši # poziva','Have the same pair solve # calls'],n:2,v:G=>gTop(gWon(G).flatMap(r=>r.t.flatMap((a,i)=>r.t.slice(i+1).map(b=>[a,b].sort().join('+')))))},
 many:{x:['Pošalji na teren # različitih ljudi','Send # different people out'],n:6,v:G=>new Set((G.rep||[]).flatMap(r=>r.t)).size},
 lead:{x:['Neka tim vode # različite osobe','Have # different people lead a team'],n:3,v:G=>new Set(gWon(G).filter(r=>r.t.length>1).map(r=>r.t[0])).size},
 hero:{x:['@ rešava # poziva','@ solves # calls'],n:2,who:1,v:(G,g)=>gWon(G).filter(r=>r.t.includes(g.i)).length},
 pow:{x:['Upotrebi # moći na dugme','Use # powers'],n:2,ok:G=>(G.mode||G.lvl>1)&&!rule('goli'),v:G=>G.npw||0},
 miss:{x:['Ne propusti nijedan poziv','Miss no calls'],n:1,end:1,v:G=>(G.rep||[]).some(r=>r.w<0&&!r.vs)?0:1},
 hurt:{x:['Neka niko ne bude povređen','Keep everyone unhurt'],n:1,end:1,v:G=>G.ht?0:1},
 trust:{x:['Završi noć sa bar 4 sijalice','End the night with at least 4 lamps'],n:1,end:1,ok:G=>!G.mode&&ngCap()>=5,v:G=>G.trust>=4?1:0}};
/* tri zadatka: najviše jedan se ceni na kraju, a ponavljanje od sinoć se izbegava. Beskrajna noć nema kraj, pa ni takve zadatke. */
function goalPick(G){const l=S.goal.l||[],ks=shuffle(Object.keys(GOAL).filter(k=>(!GOAL[k].ok||GOAL[k].ok(G))&&!(GOAL[k].end&&G.mode==1))),o=[];for(const k of[...ks.filter(k=>!l.includes(k)),...ks.filter(k=>l.includes(k))]){if(o.length>2)break;const g=GOAL[k];if(g.end&&o.some(x=>GOAL[x.k].end))continue;o.push({k,n:k=='many'?Math.min(g.n,G.team.length):g.n,d:0,...g.who?{i:[...G.team].sort((a,b)=>S.h[a].l-S.h[b].l||Math.random()-.5)[Math.floor(Math.random()*Math.min(3,G.team.length))]}:{}})}S.goal.l=o.map(g=>g.k);return o}
const goalOn=m=>past(0)&&krec('goal')&&!real&&m!=2;
const goalV=g=>{const v=GOAL[g.k].v(G,g);return Math.min(g.n,v)},goalLost=g=>GOAL[g.k].end&&!g.d&&(G.over||g.k!='trust')&&!goalV(g);
const goalTx=g=>tr(GOAL[g.k].x).replace('#',g.n).replace('@',g.i?nm(g.i):'');
/* zove se svaki put kad se nešto reši, i još jednom na kraju noći */
function goalTick(end,win){if(!G?.goals||G.prac)return;let n=0;for(const g of G.goals){if(g.d||GOAL[g.k].end&&!(end&&win)||goalV(g)<g.n)continue;g.d=1;n++;G.coins+=GPAY;S.goal.n++;if(!end){toast(_('Zadatak ispunjen: ','Goal done: ')+goalTx(g));buzz('win');[784,988,1319].forEach((f,j)=>beep(f,.14,j*.09))}}
 if(end){const all=G.goals.every(g=>g.d);if(all)G.coins+=GALL;S.goal.s=all?S.goal.s+1:0;S.goal.b=Math.max(S.goal.b,S.goal.s);G.gall=all?1:0}goalPip(n)}
/* dugme u uglu: tri tačke, zlatna je ispunjena, crvena više ne može */
let goalS='';function goalPip(hit){const e=$('#goal');if(!e)return;const l=G&&!G.over&&G.goals;e.hidden=!l;if(!l)return;const s=l.map(g=>g.d?'d':goalLost(g)?'x':'').join();if(s!=goalS||!e.firstElementChild){goalS=s;e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 21V4M7 5h10l-2.500 3.500L17 12H7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg><i>${l.map(g=>`<u class="${g.d?'d':goalLost(g)?'x':''}"></u>`).join('')}</i>`}e.setAttribute('aria-label',`${_('Zadaci za noćas','Tonight’s goals')}: ${l.filter(g=>g.d).length} / ${l.length}`);if(hit){e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit')}}
const goalLi=()=>`<ul class="gls">${G.goals.map(g=>{const v=goalV(g),x=goalLost(g),e=GOAL[g.k].end;return`<li class="${g.d?'d':x?'x':''}"><i>${g.d?'✓':x?'✗':''}</i><span>${goalTx(g)}${!e&&!g.d&&!G.over?`<small>${v} / ${g.n}</small>`:e&&!G.over&&!x?`<small>${_('ceni se na kraju noći','judged at the end of the night')}</small>`:''}</span><b>${cash(GPAY,'+')}</b></li>`}).join('')}</ul>`;
/* prvi trenutak smene: cedulja sa zadacima se spusti i sama ode */
let goalT=0;function goalCard(){const e=$('#gcard');if(!e||!G?.goals||G.gs)return;G.gs=1;e.innerHTML=`<h3>${_('Zadaci za noćas','Tonight’s goals')}</h3>${goalLi()}${nxLi()}`;e.classList.add('on');clearTimeout(goalT);goalT=setTimeout(()=>e.classList.remove('on'),G.now?.length?8500:6500);[523,659].forEach((f,j)=>beep(f,.08,j*.08))}
const goalHide=()=>{clearTimeout(goalT);$('#gcard')?.classList.remove('on')};
/* svaki kadar smene, bez otvorenog prozora */
let goalR='';function goalStep(){if(!G.goals)return;if(!G.gs)goalCard();const r=(G.rep||[]).length+'.'+(G.npw||0)+'.'+(G.ht||0);if(r!=goalR){goalR=r;goalTick()}}
const goalsHTML=()=>`<div class="sheet paper"><div><small>${runName(G)}</small><h2>${_('Zadaci za noćas','Tonight’s goals')}</h2></div>${goalLi()}${nxLi()}<p>${_(`Sva tri donose još ${GALL} novčića.`,`All three bring ${GALL} more coins.`)}${S.goal.s?` ${_(`Noći zaredom sa sva tri: ${S.goal.s}.`,`Nights in a row with all three: ${S.goal.s}.`)}`:''}</p>${B('back','Nazad u smenu','Back to the shift','go')}</div>`;
const goalEnd=()=>G.goals?`<div class="gle"><h3>${_('Zadaci za noćas','Tonight’s goals')} ${G.goals.filter(g=>g.d).length} / ${G.goals.length}</h3>${goalLi()}${G.gall?`<p class="gll">${_('Sva tri!','All three!')} ${cash(GALL,'+')}${S.goal.s>1?` ${_(`Noći zaredom: ${S.goal.s}`,`Nights in a row: ${S.goal.s}`)}`:''}</p>`:''}</div>`:'';
const GVIEW={goals:goalsHTML},GACT={goals(){goalHide();goalTick();sub('goals')}};
