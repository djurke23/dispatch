/* Prsti: grad se pomera i zumira, lik se prevlači na poziv, držanje pokazuje kartu, list se spušta nadole.
   Učitava se pre game.js, a V, G i ostalo čita tek kad prst dodirne ekran. / Everything the fingers do. */
const TOUCH=(()=>{
 const $1=q=>document.querySelector(q),P=new Map();let map0=null,hold=0,hold0=null,drag=null,lastTap=0,tapAt=[0,0],glide=null;
 /* dodir posle prevlačenja ne sme ništa da pritisne */
 const eat=()=>{const f=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',f,true);setTimeout(()=>removeEventListener('click',f,true),80)};
 const free=()=>!V.t&&G&&!G.over&&W3?.ok&&!guide()?.stop;

 /* ---- grad ---- */
 const onMap=t=>!t.closest('#roster,#calls,#log,#tut,#ctl,#ov,#home');
 const mid=()=>{const a=[...P.values()];return[a.reduce((s,p)=>s+p.x,0)/a.length,a.reduce((s,p)=>s+p.y,0)/a.length,a.length>1?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0]};
 function mapDown(e){glide=null;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const m=mid();map0={x:m[0],y:m[1],d:m[2],two:P.size>1,far:map0?.far||0,vx:0,vy:0,at:performance.now()};W3.view.hold(1)}
 function mapMove(e){const p=P.get(e.pointerId);if(!p||!map0)return;p.x=e.clientX;p.y=e.clientY;const[x,y,d]=mid(),dx=x-map0.x,dy=y-map0.y,n=performance.now(),q=Math.max(12,n-map0.at);
  map0.far+=Math.hypot(dx,dy)+Math.abs(d-map0.d);if(map0.far<9)return;hideCard();
  W3.view.pan(dx,dy);if(d&&map0.d){W3.view.zoom(d/map0.d,x,y);map0.two=1}
  Object.assign(map0,{x,y,d,at:n,vx:map0.vx*.6+dx/q*.4,vy:map0.vy*.6+dy/q*.4})}
 function mapUp(e){if(!P.delete(e.pointerId)||!map0)return;if(P.size){const m=mid();Object.assign(map0,{x:m[0],y:m[1],d:m[2]});return}
  const m=map0;map0=null;W3.view.hold(0);const now=performance.now();
  if(m.far>9){eat();if(now-m.at<60&&!calm&&!m.two)glide=[m.vx,m.vy];return}
  if(e.target.closest?.('button'))return;
  if(now-lastTap<320&&Math.hypot(e.clientX-tapAt[0],e.clientY-tapAt[1])<40){lastTap=0;W3.view.near()?W3.view.home():W3.view.zoom(2.3,e.clientX,e.clientY);buzz('tap')}else{lastTap=now;tapAt=[e.clientX,e.clientY]}}

 /* ---- karta lika dok se drži prst ---- */
 let card=null;
 function showCard(i,el){const h=G?.h[i],r=el.getBoundingClientRect(),st=eff(i);hideCard();card=document.createElement('div');card.id='peek';
  card.innerHTML=`${photo(i,'',worn(i))}<div><h2>${nm(i)}</h2>${stats(st)}<p><b>${_('Moć','Power')}:</b> ${tr(HERO[i].perk)}</p><p><b>${_('Mana','Flaw')}:</b> ${tr(HERO[i].flaw)}</p><p><b>${tr(POWER[i].n)}:</b> ${powTx(i)}</p>${h?`<small>${_('Raspoloženje','Mood')} ${Math.round(h.mood)}%${h.hurt?', '+_('povreda','hurt'):''}</small>`:''}</div>`;
  document.body.append(card);const w=card.offsetWidth,H=card.offsetHeight,x=clamp(r.left+r.width/2-w/2,10,innerWidth-w-10),y=r.top-H-14>8?r.top-H-14:Math.min(innerHeight-H-8,r.bottom+14);card.style.left=x+'px';card.style.top=y+'px';card.style.transformOrigin=`${r.left+r.width/2-x}px ${y<r.top?'100%':'0'}`;buzz('hit');hey(i,3)}
 function hideCard(){clearTimeout(hold);hold=0;hold0=null;if(card){card.remove();card=null;return true}return false}
 const who=t=>{const b=t.closest('[data-hero],[data-pick],[data-seat],[data-aim]');return b&&[b,b.dataset.hero||b.dataset.pick||b.dataset.seat||b.dataset.aim]};

 /* ---- lik se vuče na poziv ---- */
 const goals=()=>G.calls.filter(c=>c.s=='wait').flatMap(c=>[...document.querySelectorAll(`.pin[data-pin="${c.id}"],.tick[data-pin="${c.id}"]`)].map(e=>({c,e,pin:e.classList.contains('pin')})));
 const aimAtCall=(x,y)=>{let best=null,d=1e9;for(const g of goals()){const r=g.e.getBoundingClientRect(),q=g.pin?Math.hypot(x-r.left-r.width/2,y-r.top-r.height/2):x>r.left-6&&x<r.right+6&&y>r.top-6&&y<r.bottom+6?30:1e9;if(q<(g.pin?78:60)&&q<d){d=q;best=g}}return best};
 function lift(e){const{b,i}=drag;if(!can(i)){b.classList.remove('nope');b.offsetWidth;b.classList.add('nope');buzz('miss');const h=G.h[i];toast(nm(i)+': '+(h.s=='ready'?h.no?_('odbija da ide','refuses to go'):_('sada ne može','can’t go now'):{out:_('na terenu je','is out on a job'),back:_('vraća se','is on the way back'),rest:_('odmara se','is resting')}[h.s]));drag=null;eat();return}
  drag.on=1;hideCard();const g=drag.g=document.createElement('div');g.id='ghost';g.innerHTML=photo(i)+`<b>${nm(i)}</b><em></em>`;document.body.append(g);b.classList.add('gone');document.body.classList.add('drag');buzz('tap');hey(i)}
 function haul(e){const g=drag.g,x=e.clientX,y=e.clientY,t=aimAtCall(x,y);drag.r=(drag.r||0)*.8+(x-(drag.px??x))*.25;drag.px=x;let gx=x,gy=y-(e.pointerType=='touch'?46:10);
  if(t!=drag.t&&t?.c!=drag.t?.c){document.querySelectorAll('.snap').forEach(e=>e.classList.remove('snap'));if(t){document.querySelectorAll(`[data-pin="${t.c.id}"]`).forEach(e=>e.classList.add('snap'));buzz('tap');beep(640,.05)}g.querySelector('em').textContent=t?tr(CALL[t.c.k].x[0]):''}
  /* natpis ne izlazi sa ekrana */const em=g.querySelector('em'),hw=em.offsetWidth/2;em.style.marginLeft=(clamp(gx,hw+12,Math.max(hw+12,innerWidth-hw-12))-gx)+'px';
  drag.t=t;g.classList.toggle('lock',!!t);g.style.transform=`translate(${gx}px,${gy}px) translate(-50%,-50%) perspective(500px) rotateY(${clamp(drag.r*4,-28,28)}deg) rotateZ(${clamp(drag.r*1.4,-10,10)}deg)`}
 function drop(ok){const{g,b,t,i,on}=drag;drag=null;if(!on)return;eat();document.body.classList.remove('drag');document.querySelectorAll('.snap').forEach(e=>e.classList.remove('snap'));document.querySelectorAll('.gone').forEach(e=>e.classList.remove('gone'));
  if(ok&&t&&!V.t&&G.calls.includes(t.c)&&t.c.s=='wait'){g.remove();buzz('hit');beep(420,.08);openPin(t.c.id);if(V.t=='call'&&!sel.includes(i))pick(i);return}
  const r=(document.querySelector(`#roster [data-hero="${i}"]`)||b).getBoundingClientRect();g.style.transition='transform .28s cubic-bezier(.2,.8,.3,1),opacity .28s';g.style.transform=`translate(${r.left+r.width/2}px,${r.top+r.height/2}px) translate(-50%,-50%) scale(.9)`;g.style.opacity=0;setTimeout(()=>g.remove(),300)}

 document.addEventListener('pointerdown',e=>{if(e.button)return;const w=who(e.target);
  if(w){hold0=[e.clientX,e.clientY,e.pointerId];clearTimeout(hold);hold=setTimeout(()=>{hold=0;showCard(w[1],w[0])},380);if(w[0].closest('#roster')&&free())drag={b:w[0],i:w[1],x:e.clientX,y:e.clientY,id:e.pointerId};return}
  if(free()&&onMap(e.target)&&P.size<2)mapDown(e)});
 document.addEventListener('pointermove',e=>{if(P.has(e.pointerId))return mapMove(e);
  if(hold0?.[2]==e.pointerId&&Math.hypot(e.clientX-hold0[0],e.clientY-hold0[1])>10&&(hold||!drag)){clearTimeout(hold);hold=0;if(!card)hold0=null}
  if(drag?.id==e.pointerId){if(!drag.on&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>12){if(!free()){drag=null;return}lift(e)}if(drag?.on)haul(e)}});
 document.addEventListener('pointerup',e=>{mapUp(e);if(hideCard())eat();if(drag?.id==e.pointerId)drop(1)});
 document.addEventListener('pointercancel',e=>{P.delete(e.pointerId);if(!P.size&&map0){map0=null;W3.view.hold(0)}hideCard();if(drag?.id==e.pointerId)drop(0)});
 document.addEventListener('contextmenu',e=>{if(!e.target.closest('.npic'))e.preventDefault()});
 document.addEventListener('dragstart',e=>e.preventDefault());
 document.addEventListener('wheel',e=>{if(!free()||!onMap(e.target))return;glide=null;W3.view.zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.clientX,e.clientY)},{passive:true});

 /* ---- list se spušta prstom ---- */
 const DOWN=/^(call|hero|team|album|gear|set|help|shifts|boss|pause)$/;let sh=null;
 const exit=()=>V.t=='call'||V.t=='hero'||V.t=='boss'||V.t=='pause'?close():ov.querySelector('[data-a=tobase]')?ACT.tobase():ACT.back();
 document.addEventListener('touchstart',e=>{sh=null;if(e.touches.length>1||!DOWN.test(V.t)||guide()?.stop)return;const el=e.target.closest('.sheet');if(!el||e.target.closest('input'))return;sh={el,x:e.touches[0].clientX,y:e.touches[0].clientY,top:el.scrollTop,at:performance.now(),d:0,on:0}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!sh)return;const x=e.touches[0].clientX-sh.x,y=e.touches[0].clientY-sh.y;
  if(!sh.on){if(sh.top>0||y<-4||Math.abs(x)>Math.abs(y)+4||card){sh=null;return}if(y<8){if(y>0&&e.cancelable)e.preventDefault();return}sh.on=1;clearTimeout(hold);hold=0;hold0=null;sh.el.style.animation='none';sh.el.style.transition='none'}
  if(e.cancelable)e.preventDefault();sh.d=Math.max(0,y-8);sh.el.style.transform=`translateY(${sh.d}px)`;const go=sh.d>110;if(go!=sh.go){sh.go=go;if(go)buzz('tap')}},{passive:false});
 const lay=c=>{const s=sh;sh=null;if(!s?.on)return;eat();const fast=s.d>40&&s.d/(performance.now()-s.at)>.55;if(!c&&(s.go||fast)){s.el.style.transition='transform .2s ease-in';s.el.style.transform=`translateY(${innerHeight}px)`;const v=V;setTimeout(()=>{if(V==v)exit()},calm?0:170)}else{s.el.style.transition='transform .32s cubic-bezier(.2,1.2,.4,1)';s.el.style.transform=''}};
 document.addEventListener('touchend',()=>lay(0));document.addEventListener('touchcancel',()=>lay(1));

 /* prevlačenje levo ili desno menja svet na putu kroz smene */
 let wl=null;document.addEventListener('touchstart',e=>{wl=V.t=='shifts'&&e.touches.length==1&&!e.target.closest('.sheet,header')?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
 document.addEventListener('touchend',e=>{if(!wl||V.t!='shifts')return;const t=e.changedTouches[0],x=t.clientX-wl[0],y=t.clientY-wl[1];wl=null;if(Math.abs(x)<60||Math.abs(x)<Math.abs(y)*1.4)return;const n=roadOf().ch+(x<0?1:-1);if(ROAD[n]){eat();buzz('tap');show({...V,ch:n,n:null})}});

 return{tick(dt){if(glide){const k=dt*1000;W3.view.pan(glide[0]*k,glide[1]*k);const f=Math.exp(-dt*5);glide[0]*=f;glide[1]*=f;if(Math.hypot(...glide)<.02||!free())glide=null}
   if(drag?.on&&(!G||V.t))drop(0);const n=!!(G&&!V.t&&W3?.ok&&W3.view.moved());if(n!=TOUCH.was){TOUCH.was=n;$1('#home').hidden=!n;document.body.classList.toggle('near',n)}},
  busy:()=>!!drag?.on}})();
