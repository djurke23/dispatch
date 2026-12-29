/* Prelazi: ekran koji odlazi, papir koji se otvara iz poziva i tim koji uleće u kombi.
   Stari ekran se premesti u sloj koji ne prima dodir i tamo završi svoj pokret, pa igra nikad ne čeka animaciju.
   Učitava se pre game.js, a ov, calm i ostalo čita tek kad zatreba. / Leaving screens, unfolding paper, the team boarding the van. */
const MOTION=(()=>{
 let old=null,anim=null,from=null,down=0,fly=[],seal='';
 const EASE='cubic-bezier(.16,1,.3,1)',GO='cubic-bezier(.5,0,.85,.5)',side=()=>innerHeight<561&&innerWidth>559||innerWidth>859;
 const wipe=()=>{old?.remove();old=null};
 /* zove se pre nego što show() zameni sadržaj */
 function leave(next){
  const was=ov.dataset.v;if(calm||!was||was==next||!ov.firstElementChild||!ov.animate||document.hidden){down=0;return wipe()}
  wipe();const g=old=document.createElement('div'),cl=ov.className,el=ov.firstElementChild,tops=[...ov.querySelectorAll('.sheet,.kiosk,.goods')].map(e=>[e,e.scrollTop]).filter(a=>a[1]),t0=ov.scrollTop;
  g.id='ov';g.className=cl+' bye';g.setAttribute('aria-hidden','true');g.inert=true;const d=down;down=0;
  while(ov.firstChild)g.append(ov.firstChild);ov.after(g);g.scrollTop=t0;for(const[e,t]of tops)e.scrollTop=t;
  const sl=seal;seal='';const file=/\bfile\b/.test(cl),sheet=el.classList.contains('sheet'),end=()=>{if(old==g)wipe();else g.remove()};
  let k,ms;
  if(d){el.style.transform='';k=[{transform:`translateY(${d}px)`},{transform:`translateY(${innerHeight}px)`}];ms=Math.max(140,260*(1-d/innerHeight))}
  else if(file){const s=side()?'translateX(104%)':'translateY(104%)';k=[{transform:'none'},{transform:s}];ms=230;if(sl){/* pečat udari, pa list ode */const p=document.createElement('div');p.className='sent';p.textContent=sl;g.append(p);const b=el.getBoundingClientRect();p.style.left=b.x+b.width/2+'px';p.style.top=b.y+Math.min(b.height*.42,innerHeight*.4)+'px';k=[{transform:'none',easing:'linear'},{transform:'scale(.992)',offset:.3},{transform:'none',offset:.56,easing:GO},{transform:s}];ms=520;p.animate([{opacity:0,transform:'translate(-50%,-50%) rotate(-9deg) scale(2.6)'},{opacity:1,transform:'translate(-50%,-50%) rotate(-9deg) scale(1)',offset:.26},{opacity:1,transform:'translate(-50%,-50%) rotate(-9deg) scale(1)',offset:.56},{opacity:0,transform:`translate(-50%,-50%) ${s} rotate(-9deg)`}],{duration:ms,fill:'forwards'})}}
  else if(sheet){k=[{transform:'none',opacity:1},{transform:next?'translateY(-14px) scale(.985)':'translateY(30px) scale(.965)',opacity:0}];ms=next?150:190}
  if(k){el.style.animation='none';const a=el.animate(k,{duration:ms,easing:sl?'linear':d||file?GO:'ease-in',fill:'forwards'});a.onfinish=end}else ms=200;
  g.animate([{opacity:1,backgroundColor:getComputedStyle(g).backgroundColor},{opacity:k&&!sheet||!k?0:1,backgroundColor:'#0000'}],{duration:ms,easing:'ease-in',fill:'forwards'}).onfinish=end;
  if(sheet)g.style.backgroundImage='none';setTimeout(end,ms+120)}
 /* zove se posle: novi list izraste iz papirića ili znaka koji je dodirnut */
 function enter(){const r=from;from=null;const el=ov.firstElementChild;if(!r||calm||!el?.classList.contains('sheet')||!el.animate)return;
  const b=el.getBoundingClientRect();if(b.width<50)return;el.style.animation='none';
  const s=Math.max(.12,r.width/b.width),h=Math.min(b.height,r.height/s),R=r.round?h/2:6;
  anim=el.animate([{transformOrigin:'0 0',transform:`translate(${r.left-b.left}px,${r.top-b.top}px) scale(${s})`,clipPath:`inset(0 0 ${b.height-h}px 0 round ${R}px)`,opacity:.4},{offset:.35,opacity:1},{transformOrigin:'0 0',transform:'none',clipPath:'inset(0 0 0 0 round 0px)',opacity:1}],{duration:420,easing:EASE})}
 const mark=e=>{const r=e?.getBoundingClientRect?.();from=r&&r.width?{left:r.left,top:r.top,width:r.width,height:r.height,round:e.classList.contains('pin')}:null};
 /* slike tima lete sa lista do kombija na mapi, svaka malo posle prethodne */
 function board(ids){if(calm||!W3?.ok)return;ids.forEach((id,i)=>{const e=ov.querySelector(`[data-seat="${id}"] img,.slot[data-seat="${id}"],[data-pick="${id}"] img`),r=e?.getBoundingClientRect();if(!r?.width)return;
   const n=document.createElement('div');n.className='fly';n.innerHTML=photo(id);n.style.width=r.width+'px';n.style.height=r.height+'px';document.body.append(n);fly.push({n,id,x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,t:-i*.07})})}
 function tick(dt){if(!fly.length)return;for(let i=fly.length;i--;){const f=fly[i],k=toks[f.id];f.t+=dt;const u=Math.min(1,Math.max(0,f.t/.56)),e=u*u*(3-2*u);let x=innerWidth/2,y=innerHeight*.4,w=34;if(k&&!k.hidden){const r=k.getBoundingClientRect();if(r.width){x=r.left+r.width/2;y=r.top+r.height/2;w=r.width}}
   if(k)k.style.opacity=u<1?0:'';
   if(u>=1||!G){f.n.remove();fly.splice(i,1);if(G){k?.animate?.([{scale:1.5},{scale:1}],{duration:260,easing:EASE});buzz('tap')}continue}
   const s=1+(w/f.w-1)*e;f.n.style.transform=`translate(${f.x+(x-f.x)*e}px,${f.y+(y-f.y)*e-Math.sin(u*Math.PI)*70}px) translate(-50%,-50%) scale(${s}) rotate(${Math.sin(u*Math.PI)*-10}deg)`;f.n.style.borderRadius=(6+44*e)+'%'}}
 return{leave,enter,stamp:x=>seal=x,mark,board,tick,pull:d=>down=d,busy:()=>!!(old||fly.length)}})();
