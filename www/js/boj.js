// Nova borba sa velikim protivnikom: izmakni se, gađaj slabe tačke, izdrži bes i zadaj poslednji udarac. Borba sama odlučuje ishod.
// The new showdown: dodge, hit the weak spots, outlast the rage and land the last blow. The fight itself decides the outcome.
/* BOJ[protivnik]: napadi, rečenice i slabe tačke. Ko nema red ovde, ima stari obračun sa kazaljkom (newDuel u game.js).
   V.t ostaje 'duel', V.boj=1. V.st: prep, in, tel (najava), atk (napad), open (slabe tačke), rage, aim (kazaljka), miss, end. */
const BOJ={zmaj:{
 atk:{
  vatra:{sr:'Udahnuo je! Beži iz crvenog.',en:'He has breathed in! Get out of the red.'},
  talas:{sr:'Digao se na zadnje noge! Skoči kad talas stigne.',en:'He has reared up! Jump when the wave arrives.'}},
 open:['Ostao je bez daha. Gađaj svetla mesta!','He is out of breath. Hit the bright spots!'],
 rage:['Zmaj se zažario!','The dragon is glowing hot!'],ragex:['Sada napada brže, i više puta zaredom.','Now he attacks faster, and several times in a row.'],
 fin:['Jedva stoji. Sada svi zajedno!','He can barely stand. Now all together!'],
 win:['Zmaj je seo. Kaže da mu je, iskreno, laknulo.','The dragon has sat down. Honestly, he says, it’s a relief.'],
 lose:['Tim se povlači, blago zapečen.','The team is pulling back, lightly toasted.'],
 dodge:['Oprljio je samo vazduh.','He scorched nothing but air.'],hit:['Obrve će porasti ponovo.','The eyebrows will grow back.']}};
const BOJL=3,BJUMP=.62,BPOW=[9.6,6,4.5],BFIN=18,bojOn=c=>!!BOJ[foeOf(c.k)],bojPart=()=>Math.min(3,+duelCall().k.slice(-1));
/* šta ko donosi: Snaga jači udarac, Brzina duža najava, Jezik slabiji bes, Znanje duže svetle tačke, Živci srca; a celu meru daje šansa tima */
function bojStats(c){const f=force(c.team,CALL[c.k].loc),n=8+1.5*extra(),a=f.map(v=>clamp(v/n,0,1.3)),p=Math.min(3,+c.k.slice(-1)),ch=chance(c,c.team),d=[1.22,1,.88][S.diff]??1;
 return{a,ch,hrt:3+(a[4]>.7?1:0)+(a[4]>1.15?1:0)+(c.rope?1:0),tel:(1.28+.45*a[1]-.1*(p-1))*d*(calm?1.2:1),life:(1.1+.45*a[3])*d*(calm?1.2:1),pow:BPOW[p-1]*(.75+.42*a[0])*(.58+.52*ch/94),rs:1.5-.32*Math.min(1,a[2])}}
const newBoj=c=>{const b=bojStats(c);c.bonus=c.bonus||0;return{t:'duel',boj:1,id:c.id,st:'prep',tt:0,b,hp:100,hrt:b.hrt,max:b.hrt,lane:1,jt:0,rd:0,q:[],a:null,pts:[],cb:0,best:0,shots:0,good:0,hits:0,rage:0,res:[],r:0,used:{},who:null,msg:'',mk:0,n:0}};
const bojSt=(st,msg='',mk=0)=>{V.st=st;V.tt=0;V.msg=msg;V.mk=mk;show()};
function bojGo(){if(!V.boj||V.st!='prep')return;buzz('tap');cry(foeOf(duelCall().k),.5);W3?.beast('atk');bojSt('in')}
function bojRound(){const p=bojPart();V.rd++;V.rh=0;const n=V.rage?Math.min(3,p):p==3&&V.rd>1||p==2&&V.rd>2?2:1,q=[];for(let i=0;i<n;i++)q.push(i>1&&q[i-1]==q[i-2]?/* nikad isto triput */(q[i-1]=='vatra'?'talas':'vatra'):V.rd==1&&!i?'vatra':V.rd==2&&!i?'talas':q.at(-1)=='vatra'&&Math.random()<.6?'talas':Math.random()<.65?'vatra':'talas');V.q=q;bojNext()}
function bojNext(){const ty=V.q.shift(),l=[V.lane];/* vatra uvek gađa stazu na kojoj tim stoji, a kasnije još jednu */
 if(ty=='vatra'&&(V.rage||V.rd>2)&&Math.random()<.7){const o=[0,1,2].filter(x=>x!=V.lane);l.push(V.lane==1||V.rage?pickR(o):o.find(x=>Math.abs(x-V.lane)>1))}
 V.a={ty,l,T:V.b.tel/(V.rage?V.b.rs:1),hit:0};V.aj=0;beep(ty=='vatra'?196:131,.16);beep(ty=='vatra'?247:165,.2,.12);bojSt('tel')}
function bojMove(d){if(!V.boj||!/^(in|tel|atk)$/.test(V.st))return;const n=clamp(V.lane+d,0,BOJL-1);if(n==V.lane)return;V.lane=n;buzz('tap');beep(420,.04);bojHud()}
function bojJump(){if(!V.boj||!/^(in|tel|atk)$/.test(V.st)||V.jt>0)return;if(S.slow&&V.st=='tel'&&V.a.ty=='talas'){V.aj=1;bojSt('atk');return}V.jt=BJUMP;buzz('tap');beep(520,.06)}
function bojHurt(){V.hits++;V.rh++;V.hrt--;V.hu=1;V.msg=_('Jao!','Ouch!');V.mk=0;mood(pickR(duelCall().team),-5);buzz('miss');sfx('thud',.6,0,.7);W3?.shake(.8);bojHud(1)}
function bojOpen(){const n=(V.rh?2:3)+(V.rage?1:0),s=shuffle([0,1,2,3,4,5,6]).slice(0,n);V.pts=s.map((k,i)=>({k,b:.3+i*(V.rage?.36:.46),l:V.b.life/(V.rage?1.12:1),s:0}));V.cb=0;bojSt('open')}
const ptOn=p=>!p.s&&V.tt>=p.b&&(S.slow||V.tt<p.b+p.l);
function bojTap(i){const p=V.pts[i];if(!V.boj||V.st!='open'||!p||!ptOn(p))return;const q=S.slow||V.tt-p.b<p.l*.48?2:1;p.s=q;V.shots++;V.good++;V.cb++;V.best=Math.max(V.best,V.cb);
 V.hp=Math.max(BFIN,V.hp-V.b.pow*(1+.13*Math.min(5,V.cb-1))*(q>1?1.22:1));const t=duelCall().team,w=V.who=t[V.n++%t.length];W3?.strike(w);W3?.beast('hit',q>1);if(V.cb==1)cry(foeOf(duelCall().k),.2,.3);
 buzz(q>1?'perfect':'hit');sfx('thud',.5,0,1+V.cb*.06);beep(620+V.cb*110,.1);V.msg=V.cb>1?_('Niz ','Streak ')+V.cb:q>1?_('Odlično!','Great!'):_('Pogodak!','Hit!');V.mk=q;bojHud(1)}
function bojMiss(){if(V.st!='open'||!V.pts.some(ptOn))return;V.cb=0;V.shots++;beep(140,.1);V.msg=_('Pored!','Wide!');V.mk=0;bojHud(1)}
function bojAim(){const c=duelCall(),b=V.b.a,t=c.team,i=[...t].sort((x,y)=>eff(y)[0]-eff(x)[0])[0];V.r=2;V.msg='';aimAt(i,clamp(.2+.16*(b[0]+Math.max(...b.slice(1))),.22,.5),FOE[foeOf(c.k)].trick,bojPart());beep(620,.06);show()}
function bojStrike(){const c=duelCall(),q=grade(V.x,V.c,V.w),f=foeOf(c.k);V.fq=q;buzz(['miss','hit','perfect'][q]);
 if(q){for(const[n,i]of c.team.entries())setTimeout(()=>W3?.strike(i),n*110);setTimeout(()=>{W3?.beast('hit',1);W3?.shake(1)},240);sfx('slam',.75);beep(990,.15);beep(1320,.2,.1);V.hp=0;bojOver(1)}
 else{beep(120,.35);V.hp=Math.min(60,V.hp+14);W3?.beast('atk');cry(f,.5);bojSt('miss',_('Promašaj!','Missed!'),0)}}
function bojOver(w){const c=duelCall(),f=foeOf(c.k);V.win=w;duelEnd(f,w?4:0);cry(f,w?.25:.55,w?.3:.1);buzz(w?'win':'shock');if(w)setTimeout(()=>W3?.burst(CALL[c.k].loc,1),350);bojSt('end',w?V.fq>1?_('Savršeno!','Perfect!'):_('Pobeda!','Victory!'):_('Povlačenje!','Fall back!'),w?2:0)}
function bojEnd(){const c=duelCall();if(!c)return close();const g=V.shots?V.good/V.shots:0;V.res=[!V.hits?2:V.hits<V.max-1?1:0,g>.9?2:g>.55?1:0,V.win?V.fq:0];c.sure=V.win?100:0;c.boj=1;
 S.duels++;foeLog(foeOf(c.k),V.res);if(V.res.every(q=>q==2)){S.ace++;c.ace=1}const h=V.hrt,m=V.max;achieve();save();const R=resolve(c);R.boj=1;R.seen=1;if(V.boj&&R.win)R.notes.unshift(h==m?['Niko nije ni oprljen.','Nobody was even singed.']:[`Srca na kraju: ${h} od ${m}.`,`Hearts left: ${h} of ${m}.`]);show(R)}
/* jedan otkucaj borbe; 0 pušta staru kazaljku da radi */
function bojTick(dt){const c=duelCall();if(!c){close();return 1}V.hu=Math.max(0,(V.hu||0)-dt*1.3);if(V.st=='aim')return 0;if(V.st=='prep')return 1;V.tt+=dt;if(V.jt>0)V.jt=Math.max(0,V.jt-dt);const t=V.tt,a=V.a;
 if(V.st=='in'){if(t>1)bojRound()}
 else if(V.st=='tel'){if(S.slow){if(a.ty=='vatra'&&!a.l.includes(V.lane)&&t>.9){V.out=(V.out||0)+dt;if(V.out>.5){V.out=0;bojBlow()}}else V.out=0}else if(t>=a.T)bojBlow()}
 else if(V.st=='atk'){const at=a.ty=='vatra'?.22:.82;if(V.aj&&t>.5){V.aj=0;V.jt=BJUMP}
  if(!a.ck&&t>=at){a.ck=1;if(a.ty=='vatra'?a.l.includes(V.lane):!(V.jt>0)){a.hit=1;bojHurt()}else{V.msg=_('Izbegnuto!','Dodged!');V.mk=1;beep(880,.08);bojHud(1)}}
  if(t>(a.ty=='vatra'?.95:1.25))V.hrt<=0?bojOver(0):V.q.length?bojNext():bojOpen()}
 else if(V.st=='open'){const all=V.pts.every(p=>p.s),l=V.pts.at(-1);V.pts.forEach((p,i)=>{if(!p.s&&!S.slow&&t>p.b+p.l){p.s=-1;V.shots++;V.cb=0}});
  if(all||V.hp<=BFIN||!S.slow&&t>l.b+l.l){V.w8=(V.w8||0)+dt;if(V.w8>.55){V.w8=0;if(V.hp<=BFIN||V.rd>11)bojAim();else if(!V.rage&&bojPart()>1&&V.hp<=58)bojRage();else bojRound()}}}
 else if(V.st=='rage'){if(t>2)bojRound()}else if(V.st=='miss'){if(t>1.1)bojRound()}else if(V.st=='end'){if(t>2.4)bojEnd()}
 if(V.boj&&V.t=='duel')V.r=V.rage?2:V.hp<80?1:0;return 1}
function bojBlow(){const f=foeOf(duelCall().k);W3?.beast('atk');if(V.a.ty=='vatra')cry(f,.55,.05);else{sfx('slam',.7);W3?.shake(1)}bojSt('atk')}
function bojRage(){V.rage=1;cry(foeOf(duelCall().k),.65,0);setTimeout(()=>W3?.beast('atk'),200);buzz('shock');beep(98,.6);beep(104,.6,.1);bojSt('rage',_('Bes!','Rage!'),0)}

/* ---------- ekran / the screen ---------- */
const BHRT='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21 3.600 12.600a5.400 5.400 0 0 1 7.600-7.600l.8.8.8-.8a5.400 5.400 0 0 1 7.600 7.600z"/></svg>',ARW=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" d="${d<0?'M15 4 7 12l8 8':d>0?'m9 4 8 8-8 8':'m4 15 8-8 8 8'}"/></svg>`;
const bojHrt=()=>Array.from({length:V.max},(_x,i)=>`<i class="${i<V.hrt?'':'off'}">${BHRT}</i>`).join('');
const bojTx=()=>{const F=BOJ[foeOf(duelCall().k)],s=V.st;return s=='tel'||s=='atk'?V.a.ck?tr(V.a.hit?F.hit:F.dodge):_(F.atk[V.a.ty].sr,F.atk[V.a.ty].en):s=='open'?tr(F.open):s=='rage'?tr(F.ragex):s=='aim'?tr(F.fin):s=='end'?tr(V.win?F.win:F.lose):s=='miss'?_('Došao je do daha. Opet!','He has caught his breath. Again!'):_('Prevuci prstom levo ili desno da se tim skloni, a nagore da skoči.','Swipe left or right to move the team, and up to jump.')};
const bojHud=pop=>{if(typeof document=='undefined')return;const h=$('.duel.boj');if(!h)return;h.querySelector('.hp i').style.width=V.hp+'%';const r=h.querySelector('.hrts');if(r.childElementCount)[...r.children].forEach((e,i)=>e.classList.toggle('off',i>=V.hrt));const x=h.querySelector('.mv');if(x)x.textContent=bojTx();if(pop)h.querySelector('.hitmsg').innerHTML=V.msg?`<b class="q${V.mk}">${V.msg}</b>`:''};
function bojHTML(){const c=duelCall(),F=FOE[foeOf(c.k)],b=V.b,s=V.st,mv=/^(in|tel|atk)$/.test(s),num=v=>(Math.round(v*10)/10+'').replace('.',S.lang=='sr'?',':'.'),pc=Math.round((b.pow/BPOW[bojPart()-1]-1)*100);
 const give=[_('udarac ','hit ')+(pc>=0?'+':'')+pc+'%',num(b.tel)+_(' s za izmicanje',' s to dodge'),bojPart()>1?_('u besu brži ','faster in rage ')+Math.round((b.rs-1)*100)+'%':_('bez besa','no rage'),num(b.life)+_(' s svetle tačke',' s per bright spot'),b.hrt+' '+_('srca','hearts')];
 return`<div class="duel boj s-${s} ${V.rage?'rg':''}"><div class="foe"><h2>${tr(F.n)}</h2><div class="hp" role="img" aria-label="${_('Snaga protivnika','Foe strength')} ${Math.round(V.hp)}%"><i style="width:${V.hp}%"></i><u style="left:${BFIN}%"></u></div><div class="hrts" role="img" aria-label="${_('Srca tima','Team hearts')}: ${V.hrt} / ${V.max}">${bojHrt()}</div></div>
 <div class="bws">${s=='open'?V.pts.map((p,i)=>`<button class="bwp" data-bw="${i}" aria-label="${_('Slaba tačka','Weak spot')} ${i+1}"><i></i></button>`).join(''):''}</div>
 <div class="hitmsg">${V.msg?`<b class="q${V.mk}">${V.msg}</b>`:''}</div>
 ${s=='prep'?`<div class="arena"><h3>${_('Šta tim donosi u borbu','What the team brings')}</h3><div class="bgv">${STAT.map((n,k)=>`<span>${icon(k)}<b>${tr(n)}</b><em>${give[k]}</em></span>`).join('')}</div><p class="mv">${bojTx()} ${_('Kad se umori, gađaj svetla mesta.','When he tires, hit the bright spots.')}</p><div class="row acts">${B('bojgo','Počni','Start','go')}</div></div>`
 :s=='aim'?`<div class="arena"><p class="mv" aria-live="polite">${bojTx()}</p><div class="aim">${photo(V.who)}<div class="tr"><u id="zn" style="left:${(V.c-V.w/2)*100}%;width:${V.w*100}%"><i></i></u><s id="ndl" style="left:${V.x*100}%"></s></div><button class="btn go" data-a="strike">${_('Udari!','Strike!')}</button></div></div>`
 :`<div class="bct"><p class="mv" aria-live="polite">${bojTx()}</p>${mv?`<div class="bmv"><button data-bm="-1" aria-label="${_('Levo','Left')}">${ARW(-1)}</button><button data-bm="0" class="${V.a?.ty=='talas'&&s=='tel'?'hot':''}" aria-label="${_('Skoči','Jump')}">${ARW(0)}</button><button data-bm="1" aria-label="${_('Desno','Right')}">${ARW(1)}</button></div>`:''}</div>`}</div>`}
/* dugmad slabih tačaka prate 3D telo */
function bojCells(){const C=W3?.cells;if(!V.boj||V.st!='open')return;document.querySelectorAll('.bwp').forEach((e,i)=>{const p=V.pts[i],q=C?.bw?.[i],on=p&&ptOn(p);e.classList.toggle('on',!!on);e.classList.toggle('dn',p?.s>0);e.disabled=!on;if(p){const x=q?q[0]:innerWidth*(.3+.2*(i%3)),y=q?q[1]:innerHeight*(.3+.12*(i%2));e.style.transform=`translate(${clamp(x,46,innerWidth-46)}px,${clamp(y,120,innerHeight-120)}px)`;e.style.setProperty('--u',S.slow?1:clamp(1-(V.tt-p.b)/p.l,0,1))}})}
if(typeof document!='undefined'){let sw=null;const live=()=>V.t=='duel'&&V.boj;
 document.addEventListener?.('pointerdown',e=>{sw=null;if(!live())return;const w=e.target.closest?.('[data-bw]'),m=e.target.closest?.('[data-bm]');if(w){e.preventDefault();return bojTap(+w.dataset.bw)}if(m){e.preventDefault();const d=+m.dataset.bm;return d?bojMove(d):bojJump()}if(e.target.closest?.('.btn'))return;
  if(V.st=='open')/* mali promašaj pored tačke se prašta */{const i=[...document.querySelectorAll('.bwp.on')].map(b=>{const r=b.getBoundingClientRect();return[Math.hypot(r.x+r.width/2-e.clientX,r.y+r.height/2-e.clientY),+b.dataset.bw]}).sort((a,b)=>a[0]-b[0])[0];return i&&i[0]<62?bojTap(i[1]):bojMiss()}
  if(/^(in|tel|atk)$/.test(V.st))sw={x:e.clientX,y:e.clientY}});
 document.addEventListener?.('pointermove',e=>{if(!sw||!live())return;const x=e.clientX-sw.x,y=e.clientY-sw.y;if(Math.max(Math.abs(x),Math.abs(y))<26)return;sw=null;if(Math.abs(x)>Math.abs(y))bojMove(Math.sign(x));else if(y<0)bojJump()});
 document.addEventListener?.('pointerup',()=>sw=null);document.addEventListener?.('pointercancel',()=>sw=null)}
const bojKey=(k,e)=>{if(V.st=='prep'&&(k=='Enter'||k==' ')){e.preventDefault();bojGo()}else if(k=='ArrowLeft'||k=='ArrowRight'){e.preventDefault();bojMove(k=='ArrowLeft'?-1:1)}else if(k=='ArrowUp'||k==' '){e.preventDefault();if(V.st=='open'){const i=V.pts.findIndex(ptOn);i<0||e.repeat||bojTap(i)}else if(!e.repeat)bojJump()}};

/* ---------- 3D ----------
   BojOf(K).frame menja pozu protivnika, crta borilište, tim, vatru i talas; cells vraća gde su slabe tačke na ekranu. */
window.BojOf=K=>{const{px,ft,model,mul,M,own,mesh,box,cone,hex,mt}=K,{sin,cos,PI,abs,min,max,atan2,floor:fl}=Math,TAU=PI*2,LX=3,Z0=5.9,h1=n=>{const v=sin(n*127.1+3.7)*43758.5;return v-fl(v)},m={x:0,p:{}},mix=(a,b,t)=>a+(b-a)*t;let MS={};
const SHP={tlo(){const a=['#6f6a78','#7d7684','#645f6e','#86796f'].map(c=>mt(hex(c),8)),d=mt(hex('#3b3744'),8);box(0,-2.6,0,10,2.5,7.2,d);for(let l=0;l<3;l++)for(let i=0;i<4;i++)for(let j=0;j<8;j++){const k=l*40+i*9+j;box((l-1)*LX-1.05+i*.7,-.1,-3.1+j*.88,.66,.1+h1(k)*.025,.83,a[(h1(k+5)*4)|0])}for(const x of[-1.5,1.5])box(x,-.1,0,.16,.16,7.1,d);for(const x of[-4.75,4.75])box(x,-.1,0,.42,.34,7.2,a[1]);for(const x of[-4.75,4.75])for(const z of[-3.3,3.3]){box(x,0,z,.62,.85,.62,a[0]);box(x,.85,z,.74,.12,.74,d);cone(x,.97,z,.2,.42,8,[1,.7,.3],.26,1.7)}},
 /* žar koji izbije kad se razbesni */zar(){const c=[1,.34,.05];for(let i=0;i<7;i++)cone(0,2.3+i*.48,-.85+i*.26,.2-i*.012,.95-i*.05,5,c,.01,1.9);for(const x of[-1,1]){for(let i=0;i<6;i++)cone(x*(1.05-i*.08),2+i*.5,-.35+i*.2,.17,.95,5,[1,.42,.06],.01,1.8);for(let i=0;i<5;i++)cone(x*(1.6+i*.03),.5+i*.35,.1-i*.1,.15,.8,5,c,.01,1.8)}}};
const part=k=>MS[k]??=(()=>{const d=own(SHP[k]);return{m:mesh(d,[3,3,3,1]),n:d.length/10}})(),tf=(A,p)=>[0,1,2].map(i=>A[i]*p[0]+A[4+i]*p[1]+A[8+i]*p[2]+A[12+i]);
/* slabe tačke: [deo, mesto na njemu] */const SPOT=[[0,[0,1.5,2]],[0,[0,3.5,1.55]],[2,[2.9,1.3,.1]],[3,[2.9,1.3,.1]],[1,[0,.55,1.3]],[0,[1.25,.55,1.9]],[0,[-1.25,.55,1.9]]];
let spots=[];
function frame(dt,t,v,X){const{bt,light,calm,room,out,hit,ground,g}=X,C=[bt.p[0],ground,bt.p[2]+Z0],s=v.st,a=v.a,u=s=='tel'?min(1,v.tt/a.T):0,e=1-Math.exp(-dt*(calm?30:9));if(m.id!=v.id||v.st=='prep'){m.id=v.id;if(m.k!=v){m.k=v;m.x=0;m.p={}}}
 const lx=(v.lane-1)*LX,aim1=a&&a.ty=='vatra'?a.l.map(l=>(l-1)*LX):[0],sweep=aim1.length>1?mix(aim1[0],aim1[1],s=='atk'?min(1,v.tt/.5):.5+.5*sin(t*3)):aim1[0],T={yaw:sin(t*.9)*.2,pit:0,hy:0,hz:0,by:0,bp:0,wg:0,sp:0};
 if(s=='tel'&&a.ty=='vatra')Object.assign(T,{yaw:atan2(sweep,7),pit:-.5*u,hz:-1*u,hy:.5*u,wg:.35*u,bp:-.1*u});
 if(s=='atk'&&a.ty=='vatra')Object.assign(T,{yaw:atan2(sweep,6),pit:.42,hz:1.1,hy:-.5,wg:.5,bp:.1});
 if(s=='tel'&&a.ty=='talas')Object.assign(T,{pit:-.35,hy:.6*u,by:1.5*u,wg:.9*u,bp:-.22*u});
 if(s=='atk'&&a.ty=='talas')Object.assign(T,{pit:.3,hy:-.3,by:0,wg:-.2,bp:.16});
 if(s=='open')Object.assign(T,{yaw:sin(t*1.3)*.12,pit:.2+.06*sin(t*5),hy:-.9+.1*sin(t*5),hz:.5,wg:-.3,bp:.1});
 if(s=='rage')Object.assign(T,{yaw:sin(t*26)*.05,pit:-.12,hy:.5,wg:1,sp:1,bp:-.15});
 if(s=='aim')Object.assign(T,{pit:.12,hy:-.5,wg:-.15,yaw:sin(t*1.8)*.22});
 if(s=='miss')Object.assign(T,{pit:-.3,hy:.6,wg:.7});
 if(s=='end')Object.assign(T,v.win?{pit:.5,hy:-2.3,hz:1.1,wg:-.55,bp:.16,yaw:.15*sin(t*.8)}:{pit:-.5,hy:.7,wg:.8,yaw:sin(t*9)*.05});
 const q=m.q??={...T},fast=s=='atk'?1-Math.exp(-dt*22):e;for(const k in T)q[k]=mix(q[k],T[k],fast);const fp=calm?0:sin(t*(v.rage?4.4:2.4))*(.24+.1*q.sp),hh=hit*hit,bk=X.scale*(1+.06*(m.rg=mix(m.rg||0,v.rage&&!(s=='end'&&v.win)?1:0,1-Math.exp(-dt*2)))),B=model([bt.p[0],bt.p[1]-(1-g)*5,bt.p[2]],0,bk*max(.01,g)),w=fp+q.wg*.55;
 bt.m=[['body',M([0,q.by,0],q.yaw*.25,q.bp-hh*.2)],['head',M([q.yaw*1.3,5+q.hy+q.by+(calm?0:sin(t*1.6)*.1)+hh*.35,1.9+q.hz-hh*.7],q.yaw,q.pit-hh*.45)],['wing',M([.9,2.4+q.by,-.5],-.25,0,w)],['wing',M([-.9,2.4+q.by,-.5],PI+.25,0,w)]].map(([n,o])=>[n,mul(B,o)]);
 const bd=bt.m[0][1],hd=bt.m[1][1],mouth=tf(hd,[0,-.15,2]);spots=SPOT.map(([i,p])=>tf(bt.m[i][1],p));
 out.push([part('tlo'),model(C,0)]);if(m.rg>.05)out.push([part('zar'),mul(bd,model([0,-.5*(1-m.rg),0],0,min(1,m.rg)))]);
 /* staze: crvena gori, zelena je sigurna */const Y=C[1]+.1,strip=(l,c,al)=>{const x=C[0]+(l-1)*LX,A=[x-1.4,Y,C[2]-3.4],D=[x+1.4,Y,C[2]-3.4],E=[x+1.4,Y,C[2]+3.5],F=[x-1.4,Y,C[2]+3.5];ft([A,c,al*.5],[D,c,al*.5],[E,c,al]);ft([A,c,al*.5],[E,c,al],[F,c,al])};
 if(s=='tel'){const p=calm?.75:.55+.45*abs(sin(t*(4+u*7)));if(a.ty=='vatra')for(let l=0;l<3;l++)a.l.includes(l)?strip(l,[1,.07,.02],.55+.6*p*(.4+.6*u)):strip(l,[.15,.9,.35],.2);else{for(let i=0;i<3;i++)strip(i,[1,.42,.04],.25+.2*p)}}
 if(s=='tel'&&a.ty=='vatra'){for(let i=0;i<14;i++){const k=(t*1.6+i/14)%1,o=1-k,an=i*2.4+t;px([mouth[0]+cos(an)*o*1.7,mouth[1]+sin(an*1.3)*o*1.5,mouth[2]+sin(an)*o],[.9*k*u,.42*k*u,.08*k*u],0,.45)}px(mouth,[1*u,.5*u,.12*u],0,1+u*2.4);light(mouth,[1,.45,.12],3.4*u,.05)}
 if(s=='atk'&&a.ty=='vatra'){const on=min(1,v.tt*7)*max(0,min(1,(.95-v.tt)*3.4));for(const l of a.l){const G=[C[0]+(l-1)*LX,Y+.2,C[2]+1.2],n=a.l.length>1?38:60;for(let i=0;i<n;i++){const k=(t*2.1+h1(i))%1;if(k>v.tt*3.2)continue;const r=k*1.15,o=[h1(i+9)-.5,h1(i+19)-.5,h1(i+29)-.5];px([mix(mouth[0],G[0],k)+o[0]*r*1.9,mix(mouth[1],G[1]+.6,k**.85)+o[1]*r*1.3,mix(mouth[2],G[2],k)+o[2]*r*2],(k<.16?[1,.72,.3]:k<.5?[1,.3,.03]:[.8,.1,.01]).map(x=>x*.62*on),.34*on,.7+k*2.1)}
   for(let i=0;i<22;i++){const k=(t*1.9+h1(i+40))%1;px([G[0]+(h1(i+50)-.5)*2.4,Y+k*1.9,C[2]-3+h1(i+60)*6.3],[1,.3-.2*k,.03].map(x=>x*.7*on*(1-k)),.3*on*(1-k),1+k)}light([G[0],Y+1.6,C[2]+.6],[1,.45,.12],4.6*on,.05)}}
 if(a&&a.ty=='talas'&&s=='atk'){const k=v.tt/.82,z=C[2]-3.5+4.6*k,al=max(0,1-max(0,k-1)*3),H=1.35;if(al>0){const c=[1,.2,.02];for(let i=0;i<14;i++){const x0=C[0]-4.5+i*9/14,x1=x0+9/14,y=(x)=>Y+H*(.75+.25*sin(x*3+t*16)),b=z-.9;ft([[x0,Y,z],c,.75*al],[[x1,Y,z],c,.75*al],[[x1,y(x1),z-.25],c,.12*al]);ft([[x0,Y,z],c,.75*al],[[x1,y(x1),z-.25],c,.12*al],[[x0,y(x0),z-.25],c,.12*al]);ft([[x0,Y+.02,z],c,.5*al],[[x1,Y+.02,z],c,.5*al],[[x1,Y+.02,b],c,0]);ft([[x0,Y+.02,z],c,.5*al],[[x1,Y+.02,b],c,0],[[x0,Y+.02,b],c,0])}for(let i=0;i<40;i++)px([C[0]+(h1(i)-.5)*9,Y+.1+abs(sin(t*9+i))*.9,z-h1(i+7)*.9],[.42*al,.2*al,.09*al],.34*al,.9+h1(i+3)*1.2)}light([C[0],Y+1,z],c0,2.6*al,.06)}
 /* slabe tačke i bes */if(s=='open')v.pts.forEach((p,i)=>{const o=spots[p.k],on=!p.s&&v.tt>=p.b;if(on){const z=calm?1:.8+.2*sin(t*11+i);px([o[0],o[1],o[2]+.35],[.75*z,.62*z,.2*z],0,2.5);px([o[0],o[1],o[2]+.4],[.5,.48,.38],0,1)}});
 if(m.rg>.05){light([bt.p[0],bt.p[1]+2.5,bt.p[2]+3.6],[1,.13,.02],6.5*m.rg*(calm?1:.8+.2*sin(t*13)),.035);if(!calm)for(let i=0;i<60;i++){const k=(t*.6+h1(i))%1,an=h1(i+8)*TAU,f=i%3==0;px([bt.p[0]+cos(an)*(1.7+h1(i+3)*(f?1:4)),bt.p[1]-1+k*(f?6.5:10),bt.p[2]-.4+sin(an)*(f?1.2:2.8)],[1,.3-.15*k,.03].map(x=>x*(f?.5:.9)*(1-k)*m.rg),f?.1*(1-k)*m.rg:0,f?1.3+k:.28+.3*h1(i+5))}for(const x of[-1,1]){const o=tf(hd,[x*.45,.5,1.1]);px(o,[.9*m.rg,.22*m.rg,.04],0,1.1)}}
 if(s=='end'&&v.win&&!calm)for(let i=0;i<6;i++){const o=tf(hd,[0,1.5,.4]),an=t*2.6+i/6*TAU;px([o[0]+cos(an)*1.7,o[1]+.4+sin(an*2)*.12,o[2]+sin(an)*1.1],[.95,.8,.3],0,.75)}
 /* tim */const go=lx-m.x,run=abs(go)>.12;m.x+=Math.sign(go)*min(abs(go),dt*(calm?60:15));const jy=v.jt>0?sin((1-v.jt/BJUMP)*PI)*(calm?.9:1.75):0,n=v.tm.length,mv=s=='end'?v.win?['cheer','dance','clap','cheer']:['sad']:v.hu>.35?['scare']:run?['walk']:s=='open'||s=='aim'?['guard','push','guard']:s=='rage'?['scare','guard']:['stand','guard','stand'];room.look=1;
 v.tm.forEach((id,i)=>{const r=n>1?(i/(n-1)-.5):0,x=C[0]+m.x+r*min(2.1,.95*n),z=C[2]+1.5+(n>2&&i%2?-.75:0)+(i%2?.1:0),w0=s=='end'&&v.win||s=='prep'?r*-.5:run?(go>0?PI/2:-PI/2):PI+(x-C[0]>0?.5:-.5)*(x==C[0]?0:1)+r*.5;room.figure(id,calm?1.2:t*(run?1.9:1)+i*1.3,mv[i%mv.length],model([x,C[1]+.1+jy*(1-.08*i),z],w0,1.42),out)});room.look=0;
 for(let i=0;i<n;i++){const r=n>1?(i/(n-1)-.5):0;K.shade([C[0]+m.x+r*min(2.1,.95*n),C[1]+.13,C[2]+1.5],.75*(1-.3*min(1,jy)))}
 light([C[0]+m.x,Y+3.4,C[2]+4.2],[1,.84,.6],1.9,.05);if(v.hu>0)light([C[0]+m.x,Y+1.6,C[2]+2.4],[1,.15,.05],4*v.hu,.1)}
const c0=[1,.6,.2];
return{frame,get rage(){return m.rg||0},spot:i=>spots[i]}};
