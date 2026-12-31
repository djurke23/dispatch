// Knjiga odluka: šta je dežurni odlučio i šta je iz toga ispalo / The book of decisions: what the night desk decided and what came of it
// Učitava se posle dosije.js. Ništa se ne čuva posebno: sve se čita iz S.decs, S.flags, S.solved, S.ev i S.gost.
/* izbori u velikim pozivima: [oznaka, poziv, dva kraja] */
const ODB=[['rak','rak3',['olupina','setac']],['sestra','sedma3',['salter','plima']],['rog','ovan3',['pravonebo','penzija']],['kuc','kuca3',['vrata','linija']],['koren','koren3',['teret','smene4']]];
/* događaji koji su odjek odluke, po oznaci */
const ODE={istina:'odistina',cutanje:'odcutanje',mito:'odmito',posten:'odposten',ustava:'odustava',rak1:'odrak1',rak2:'odrak2',sestra1:'odsed1',sestra2:'odsed2',rog1:'odrog1',rog2:'odrog2',zmaj3:'odzmaj'};
const ODG={zmaj3:'gostzmaj',rak3:'gostrak',ovan3:'gostovan'};
const odDone=k=>!!S.solved[k]||S.known.includes(k);
/* posledice jedne oznake: [desilo se, svet, tekst]; ono što tek dolazi je samo nagoveštaj */
const odWhat=f=>{const l=[];for(const k in HELP)if(HELP[k][0]==f)l.push(odDone(k)?[1,wOf(k),HELP[k][1],caseOf(k)]:[0,wOf(k)]);
 const e=EVT[ODE[f]];if(e)l.push(S.ev.includes(ODE[f])?[1,e.sea||0,e.n]:[0,e.sea||0]);
 const g=ODG[f];if(g)l.push(odDone(g)?[1,wOf(g),CALL[g].x[2],caseOf(g)]:[0,wOf(g)]);return l};
/* odluke sveta w: {n, q, o:[dva izbora], on koji je izabran, fx neposredno, l posledice} */
const odRows=w=>{const r=[];LEVEL.forEach((L,i)=>{if(worldOf(i)!=w)return;const d=L.dec,k=S.decs[i];if(d&&k)r.push({i,n:L.n,q:d.q,o:d.o.map(o=>o[0]),on:d.o.findIndex(o=>o[2]==k),fx:d.o.find(o=>o[2]==k)?.[1],l:odWhat(k)});
  for(const[f,c,en]of ODB)if(L.list.includes?.(c)&&S.flags[c]>0&&S.flags[f])r.push({i,big:foeOf(c),n:caseOf(c),o:CALL[c].ch.slice(1).map(o=>o[0]),on:S.flags[f]-1,fx:DAWN[en[S.flags[f]-1]].n,end:1,l:[...odWhat(f+S.flags[f]),...odWhat(c)]})});
 /* dobra dela: rešen poziv koji se kasnije vratio */
 const dec=new Set([...LEVEL.flatMap(L=>L.dec?L.dec.o.map(o=>o[2]):[]),...ODB.map(b=>b[1])]);for(const f of new Set(Object.values(HELP).map(h=>h[0])))if(!dec.has(f)&&CALL[f]&&wOf(f)==w&&S.flags[f]>0)r.push({i:99,n:caseOf(f),fx:CALL[f].x[2],good:1,l:odWhat(f)});return r};
const odLeft=w=>{let n=0;LEVEL.forEach((L,i)=>{if(worldOf(i)==w){n+=!!L.dec&&!S.decs[i];for(const[f,c]of ODB)n+=!!L.list.includes?.(c)&&!(S.flags[c]>0&&S.flags[f])}});return n};
const odOpen=w=>!w||[0,past(9),past(SEAMID),past(HILLEND)][w],odAll=()=>[0,1,2,3].reduce((a,w)=>a+odRows(w).filter(r=>!r.good).length,0);
const odDoor=()=>`<button data-a="odl">${_('Odluke','Decisions')}<small>${odAll()}</small></button>`;
const odlHTML=()=>{const w=V.w??=Math.max(0,...[0,1,2,3].filter(w=>odRows(w).length)),R=odRows(w),n=odLeft(w);return`<div class="sheet paper wide odl"><div><small>${_('Šta je ovaj sto odlučio','What this desk decided')}</small><h2>${_('Knjiga odluka','The Book of Decisions')}</h2></div>
 <div class="odt" role="group">${[0,1,2,3].map(x=>`<button data-odw="${x}" class="${x==w?'on':''}" aria-pressed="${x==w}" ${odOpen(x)?'':'disabled'}><b>${odOpen(x)?WORLDN(x):'???'}</b></button>`).join('')}</div>
 <div class="odg">${R.map(r=>`<article class="${r.big?'odb':r.good?'odd':''}">${r.big?`<img src="img/${r.big}.webp" alt="">`:''}<header><small>${r.good?_('Dobro delo','A good deed'):_('Smena','Shift')+' '+(r.i+1)}</small><h3>${tr(r.n)}</h3></header>${r.q?`<p class="odq">${tr(r.q)}</p>`:''}${r.o?`<div class="odo">${r.o.map((o,j)=>`<span class="${j==r.on?'on':''}">${tr(o)}</span>`).join('')}</div>`:''}
  <ul>${r.fx?`<li class="ok">${r.end?_('Kraj: ','Ending: '):''}${tr(r.fx)}</li>`:''}${r.l.map(e=>e[0]?`<li class="ok"><b>${WORLDN(e[1])}${e[3]?', '+tr(e[3]):''}</b>${tr(e[2])}</li>`:`<li><b>${odOpen(e[1])?WORLDN(e[1]):'???'}</b>${_('Ovo će se još vratiti.','This will come back one day.')}</li>`).join('')}</ul></article>`).join('')||`<p>${_('Ovde još ništa nije odlučeno. Papir čeka.','Nothing has been decided here yet. The paper is waiting.')}</p>`}</div>
 ${n?`<p class="odn">${_(`Još ${n} ${n%10==1&&n%100!=11?'odluka te čeka':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'odluke te čekaju':'odluka te čeka'} u ovom svetu.`,`${n} more ${n==1?'decision is':'decisions are'} waiting in this world.`)}</p>`:''}${B('back','Nazad','Back','go')}</div>`};
const ODV={odl:odlHTML},ODA={odl:()=>sub('odl')};
function odTap(d){if(V.t!='odl'||d.odw==null)return 0;V.w=+d.odw;buzz('tap');beep(420+V.w*60,.05);show();return 1}
