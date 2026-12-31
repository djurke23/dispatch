/* Živi portreti, loptica na kartici ishoda, tabela tima i pozivi koji se vraćaju sledeće noći.
   Living portraits, the ball on the outcome card, the team table and calls that come back the next night. */

/* ---------- treptaj, dah i reakcije ----------
   img/<id>-zmur.webp su sklopljene oči (scripts/trepni.py), leže tačno preko slike lika i trepnu na nekoliko sekundi. */
const ZMUR='todorac promaja roga ajvar drekavka moruna mrak kvar bezimeni vule osma dubina soljana hush strmka luca ljiljak'.split(' ');
const zmur=(i,p)=>{const w=p=='wolf';if(p&&!w||!ZMUR.includes(i))return'';const n=ALL.indexOf(i);return`<img class="zm" src="img/${w?'vule-wolf':i}-zmur.webp" alt="" style="animation-delay:-${(n*1.7%5).toFixed(1)}s;animation-duration:${(4.3+n*.37%2.6).toFixed(1)}s">`};
let RE={};
const REACT=2.8,reOf=i=>{const r=RE[i];if(!r)return null;if(performance.now()-r.t>REACT*1e3){delete RE[i];return null}return r};
/* posle posla: ko se vratio, na trenutak pokaže kako mu je bilo */
function react(R){if(calm)return;for(const i of R.crew){if(i=='vule'&&R.zv)continue;RE[i]={w:R.win,p:won(i,R.win),t:performance.now()}}if(sig)sig='x'}
const reCls=i=>{const r=reOf(i);return r?r.w?'yay':'nay':''},reSt=i=>{const r=reOf(i);return r?`--re:-${((performance.now()-r.t)/1e3).toFixed(2)}s;`:''},rePic=i=>{const r=reOf(i);return r&&r.p?`<img class="re" src="img/${pose(i,r.p)}.webp" alt="">`:''};

/* ---------- loptica na kartici ----------
   Kartica prvo pokaže petougao i lopticu, pa tek onda ishod. CWAIT je koliko to traje, tesni ishodi traju duže. */
const CWAIT=1.15,cwOf=R=>calm?0:R.near?1.75:CWAIT;
const pent0=R=>{const F=R.fate??=makeFate(R),P=q=>[0,1,2,3,4].map(k=>px2(PV(k).map(x=>x*q[k]))).join(' ');return`<svg class="bkf" viewBox="12 6 196 186" aria-hidden="true"><polygon class="o" points="${P([1,1,1,1,1])}"/><polygon class="g" points="${P(F.q)}"/><path class="tr" d=""/><circle class="hi" r="12" cx="0" cy="0" opacity="0"/><circle class="ba" r="13" cx="110" cy="104"/></svg>`};
/* putanja iza loptice, od starijeg ka novijem */
const trailD=(F,t,w=.1)=>{let d='';for(let n=0;n<=9;n++){const p=fateAt(F,Math.max(0,t-w+w*n/9));d+=(n?'L':'M')+px2(p).replace(',',' ')}return d};
function cardBall(R,u){const e=$('#back .bkf');if(!e)return;const F=R.fate,t=R.near?u<.62?u/.62*.86:.86+(u-.62)/.38*.14:u,b=fateAt(F,t),a=e.querySelector('.ba'),[x,y]=px2(b).split(',');a.setAttribute('cx',x);a.setAttribute('cy',y);e.querySelector('.tr').setAttribute('d',trailD(F,t,.14));e.classList.toggle('in',inPent(b[0],b[1],F.q));if(b[2]!=F.ci){if(F.ci){const h=e.querySelector('.hi'),p=px2(F.path[F.ci]).split(',');h.setAttribute('cx',p[0]);h.setAttribute('cy',p[1]);h.classList.remove('on');h.getBoundingClientRect();h.classList.add('on')}F.ci=b[2]}}
/* varnice kad loptica u velikom petouglu udari u ivicu, i iskre dok stoji tik uz nju */
function sparks(x,y,n=9,far=1){const s=$('.fate');if(!s||calm||lowG())return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','spk');g.setAttribute('transform',`translate(${x} ${y})`);const a0=Math.atan2(104-y,110-x);g.innerHTML=Array.from({length:n},(_x,k)=>{const a=a0+(Math.random()-.5)*2.6,r=(16+Math.random()*24)*far;return`<circle r="${(1.4+Math.random()*2).toFixed(1)}" style="--x:${(Math.cos(a)*r).toFixed(1)}px;--y:${(Math.sin(a)*r+6).toFixed(1)}px;--k:${k%3}"/>`}).join('');s.append(g);setTimeout(()=>g.remove(),620)}

/* ---------- tabela tima na kraju smene ---------- */
const tallyOf=rep=>G.team.map(i=>{const l=rep.filter(r=>r.t.includes(i));return{i,w:l.filter(r=>r.w>0).length,l:l.filter(r=>!(r.w>0)).length,up:!daily()&&G.l0?.[i]?S.h[i].l-G.l0[i]:0}}).sort((a,b)=>b.w-a.w||a.l-b.l||b.up-a.up);
function teamEnd(){const rep=G.rep||[];if(!rep.length)return'';const l=tallyOf(rep),m=l[0]?.w?l[0]:null,rest=m?l.slice(1):l;
 return`<button class="mvp tmt" data-a="review">${m?`<span class="tms"><em>★</em>${photo(m.i,'',won(m.i,1))}</span><span><small>${_('Zvezda noći','Star of the night')}</small><b>${nm(m.i)}</b><small>${_('rešeno','solved')} ${m.w}${m.l?`, ${_('propalo','failed')} ${m.l}`:''}${m.up>0?`, ${_('nov nivo','new level')} ${S.h[m.i].l}`:''}</small></span>`:`${photo('radoje')}<span><small>${_('Pregled noći','Night review')}</small><b>${_('Šta je pošlo po zlu?','What went wrong?')}</b></span>`}<i>${_('Pregled','Review')} ›</i>
 <span class="tml" style="--n:${Math.min(9,rest.length)}">${rest.map(x=>`<span class="${x.w+x.l?'':'z'}" aria-label="${nm(x.i)}: ${_('rešeno','solved')} ${x.w}, ${_('propalo','failed')} ${x.l}">${photo(x.i)}${x.up>0?'<em>▲</em>':''}<b><u>${x.w}</u>${x.l?`<s>${x.l}</s>`:''}</b></span>`).join('')}</span></button>${dueLine()}${sagaLine()}`}

/* ---------- pozivi koji se vraćaju ----------
   Posle preživljene smene do dva propala ili propuštena poziva čekaju sledeću noć u istom svetu. Tada su teži za 1, ali vrede duplo i vraćaju poverenje. S.due = [poziv] */
const townAt=k=>LOC[CALL[k].loc][3]||0,DUEMAX=2;
function dueSave(){if(G.mode)return;const w=worldOf(G.lvl),rep=G.rep||[],okd=new Set(rep.filter(r=>r.w>0).map(r=>r.k)),l=[...new Set(rep.filter(r=>!(r.w>0)&&!r.vs&&!r.due&&plain(r.k)&&!okd.has(r.k)&&townAt(r.k)==w).map(r=>r.k))].slice(-DUEMAX);S.due=[...(S.due||[]).filter(k=>CALL[k]&&townAt(k)!=w),...l]}
function dueAdd(){if(G.mode||G.lvl<1)return;const l=(S.due||[]).filter(k=>CALL[k]&&townAt(k)==worldOf(G.lvl)).slice(0,DUEMAX);l.forEach((k,n)=>{const q=G.queue.find(q=>q.k==k);if(q)q.due=1;else G.queue.push({at:G.dur*(.28+.3*n),k,due:1})});if(l.length)G.queue.sort((a,b)=>a.at-b.at)}
const dueLine=()=>{if(G.mode||!V.win)return'';const w=worldOf(G.lvl),l=(S.due||[]).filter(k=>townAt(k)==w);return l.length?`<small class="dul">${_('Zvaće ponovo sledeće noći','They will call again next night')}: <b>${l.map(k=>tr(CALL[k].x[0])).join(', ')}</b></small>`:''};
