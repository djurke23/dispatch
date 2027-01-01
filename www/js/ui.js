// Sitnice koje se vide svuda: ikonice na dugmadima, novčić, novčići koji lete do kese i radio sa stanicama.
// Small things seen everywhere: icons on buttons, the coin, coins that fly to the purse, and the settings radio.

/* ikonica stoji uz radnju (data-a), pa je svako dugme sa istom radnjom dobija samo */
const BICO=(()=>{const l=(d,x='')=>`<path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>${x}`,f=d=>`<path fill="currentColor" fill-rule="evenodd" d="${d}"/>`;return{grad:l('M3 21h18M5 21V10l5-3.500v14.500M10 21V4l9 4v13M13 11h3M13 15h3'),
 play:f('M7 4.5v15l12.5-7.5z'),x:l('M6 6l12 12M18 6 6 18'),
 help:l('M4 5.5q4.5-1.5 8 1 3.5-2.5 8-1v13q-4.5-1.5-8 1-3.5-2.5-8-1zM12 6.5v13'),
 set:l('M4 7h9M17 7h3M4 17h3M11 17h9','<circle cx="15" cy="7" r="2.3" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="9" cy="17" r="2.3" fill="none" stroke="currentColor" stroke-width="2.1"/>'),
 again0:l('M5 12a7 7 0 1 0 2.3-5.2M7 3v4.2h4.2'),menu:l('M10 4H5v16h5M13.5 8l4.5 4-4.5 4M18 12H9.5'),
 team:l('M3.5 19q.5-5 5-5t5 5M15 14.2q4.8-.5 5.5 4.8','<circle cx="8.5" cy="8.5" r="3" fill="none" stroke="currentColor" stroke-width="2.1"/><path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" d="M15.5 5.7a2.9 2.9 0 0 1 0 5.6"/>'),
 gear:l('M4 8h16v12H4zM8.5 8V5.5q0-1.5 1.5-1.5h4q1.5 0 1.5 1.5V8M4 13h6M14 13h6M10 11.5h4v3.5h-4z'),
 hem:f('M8.500 14.500 3.200 9.200a3.700 3.700 0 0 1 5.300-5.200 3.700 3.700 0 0 1 5.300 5.200zM16 20.500l-4.600-4.600 3.900-3.900q.5-.5.9-1.200a3.400 3.400 0 0 1 4.300 5.200z'),
 outing:l('M12 20s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.6 4 4 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z'),
 shop:l('M4 9.5 5.5 4h13L20 9.5q-2 2.5-4 0-2 2.5-4 0-2 2.5-4 0-2 2.5-4 0zM5.5 11.5V20h13v-8.5M10 20v-5h4v5'),
 base:l('M3.5 11.5 12 4.5l8.5 7M6 10v9.5h12V10M10 19.5v-5h4v5'),
 ward:l('M12 8.5V7.3q2-.6 2-2.2a2 2 0 0 0-4 0M12 8.5l8.5 6.3q1 1.7-1 1.7h-15q-2 0-1-1.7z'),
 snap:l('M4 8h3.5L9 5.5h6L16.5 8H20v11H4z','<circle cx="12" cy="13.2" r="3.4" fill="none" stroke="currentColor" stroke-width="2.1"/>'),
 album:l('M6 4h12v16H6zM6 8h12','<circle cx="12" cy="13.5" r="2.6" fill="none" stroke="currentColor" stroke-width="2.1"/>'),
 sharenews:l('M12 15V4M8 7.5 12 3.5l4 4M5 12v8h14v-8'),share:l('M12 15V4M8 7.5 12 3.5l4 4M5 12v8h14v-8'),
 fb:l('M4 5h16v11h-8.5L7 20v-4H4z'),inst:l('M12 4v10M8 10.5l4 4 4-4M5 16v4h14v-4'),upd:l('M5 12a7 7 0 1 0 2.3-5.2M7 3v4.2h4.2'),
 lock:l('M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3'),ask0:l('M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13M10.5 11v5.5M13.5 11v5.5')}})();
const bico=k=>BICO[k]?`<svg class="bi" viewBox="0 0 24 24" aria-hidden="true">${BICO[k]}</svg>`:'';

/* novčić: zlatan, sa sovom od dva oka i kljuna / the coin */
const COINI='<svg class="ci" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12.8" r="10.5" fill="#8a5514"/><circle cx="12" cy="11.5" r="10.5" fill="#f0b33c"/><circle cx="12" cy="11.5" r="8" fill="#ffd875" stroke="#c98a22" stroke-width="1.2"/><path d="M6.5 9.5a6.3 6.3 0 0 1 6-3.9" fill="none" stroke="#fff6d8" stroke-width="1.5" stroke-linecap="round"/><path d="M12 6.3l1.5 3.5 3.8.3-2.9 2.5.9 3.7-3.3-2-3.3 2 .9-3.7-2.9-2.5 3.8-.3z" fill="#b06f14"/></svg>';
const cash=(n,pre='')=>`<span class="csh" role="img" aria-label="${pre}${n} ${_('novčića','coins')}">${pre}${n}${COINI}</span>`;

/* ---------- kesa: broj raste ili pada, a zarađeno doleti ----------
   purse je ono što je igrač poslednji put video; razlika se pokaže čim se pojavi neka kesa na ekranu. */
let purse=null,tapAt2=[0,0,-9e9],purseT=0;
if(typeof document!='undefined')document.addEventListener?.('pointerdown',e=>{tapAt2=[e.clientX,e.clientY,performance.now()]},true);
function coinShow(){const now=S.coins,was=purse,t=ov.querySelector('.coin');if(!t?.getBoundingClientRect||typeof now!='number')return;purse=now;if(was==null||was==now)return;
 const b=t.querySelector('b'),up=now>was,n=up?Math.min(14,3+Math.ceil((now-was)/12)):0,t0=performance.now(),run=up&&!calm?650+n*45:420,id=++purseT,at=up&&!calm?420:0;t.classList.add(up?'up':'dn');b.textContent=was;
 const step=()=>{if(id!=purseT||!b.isConnected)return;const u=Math.min(1,Math.max(0,(performance.now()-t0-at)/(run-at)));b.textContent=Math.round(was+(now-was)*u);u<1?requestAnimationFrame(step):b.textContent=now};step();if(!n||calm)return;
 const r=t.getBoundingClientRect(),fresh2=performance.now()-tapAt2[2]<1500,x0=fresh2?tapAt2[0]:innerWidth/2,y0=fresh2?tapAt2[1]:innerHeight*.6,x1=r.left+18,y1=r.top+r.height/2;
 for(let i=0;i<n;i++){const e=document.createElement('i');e.className='flyc';e.innerHTML=COINI;document.body.append(e);const a=Math.random()*6.28,q=34+Math.random()*50,mx=x0+Math.cos(a)*q,my=y0+Math.sin(a)*q*.8-20;
  const go=e.animate([{transform:`translate(${x0}px,${y0}px) scale(.3)`,opacity:0},{transform:`translate(${mx}px,${my}px) scale(1.15)`,opacity:1,offset:.32,easing:'cubic-bezier(.5,0,.8,.5)'},{transform:`translate(${x1}px,${y1}px) scale(.7)`,opacity:1}],{duration:560+i*45,easing:'cubic-bezier(.2,.8,.4,1)',fill:'both'});
  go.onfinish=()=>{e.remove();if(i%2==0)beep(1180+i*46,.045);if(i==n-1)buzz('tap')}}}

/* ---------- podešavanja su radio: dugme se okreće, igla ide od stanice do stanice ---------- */
const STN=[['Zvuk','Sound'],['Igra','Game'],['Prikaz','Display'],['FPS','FPS'],['Ostalo','More']];let stn=0;
const radioHTML=body=>`<div class="sheet radio" style="--n:${stn}"><h2>${_('Podešavanja','Settings')}</h2><div class="rf"><div class="gls" role="tablist">${STN.map((s,i)=>`<button role="tab" data-stn="${i}" class="${i==stn?'on':''}" aria-selected="${i==stn}">${tr(s)}</button>`).join('')}<i></i></div><button class="knob" data-knob="1" aria-label="${_('Sledeća stanica','Next station')}"><u></u></button><div class="gr" aria-hidden="true"></div></div><div class="stb">${body}</div>${B('back','Zatvori','Close','go')}</div>`;
function tuneTo(n){n=(n+STN.length)%STN.length;if(n==stn)return;stn=n;delete V.sure;const r=ov.querySelector('.radio');if(!r)return;r.style.setProperty('--n',n);r.querySelectorAll('[data-stn]').forEach((b,i)=>{b.classList.toggle('on',i==n);b.setAttribute('aria-selected',i==n)});const s=r.querySelector('.stb');s.innerHTML=stationHTML(n);s.classList.remove('in');s.offsetWidth;s.classList.add('in');r.scrollTop=0;buzz('tap');sfx('stat',.5);beep([523,659,784,698,587][n]||587,.09,.13)}
/* okretanje: svakih 34 stepena jedna stanica; kratak dodir ide na sledeću */
let knob=null;if(typeof document!='undefined'){const ang=e=>Math.atan2(e.clientY-knob.y,e.clientX-knob.x)*57.3;
 document.addEventListener?.('pointerdown',e=>{const b=e.target.closest?.('[data-knob]');if(!b)return;const r=b.getBoundingClientRect();knob={x:r.left+r.width/2,y:r.top+r.height/2,sum:0,far:0};knob.a=ang(e);e.preventDefault()});
 document.addEventListener?.('pointermove',e=>{if(!knob)return;let d=ang(e)-knob.a;d-=360*Math.round(d/360);knob.a+=d;knob.sum+=d;knob.far+=Math.abs(d);if(Math.abs(knob.sum)>34){const n=stn+Math.sign(knob.sum);knob.sum=0;if(STN[n])tuneTo(n)}});
 for(const n of['pointerup','pointercancel'])document.addEventListener?.(n,()=>{if(!knob)return;const f=knob.far;knob=null;if(f<14&&n=='pointerup')tuneTo(stn+1)})}
