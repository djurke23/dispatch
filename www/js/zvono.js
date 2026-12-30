// Ronilačko zvono (Svet 2): pravila, komande, slika u 3D-u (DiveOf) i crtež za uređaje bez WebGL-a.
// The diving bell (World 2): rules, controls, the 3D picture (DiveOf) and a drawing for devices without WebGL.
/* Stanje je V sa t:'hack' i dive:1. x ide levo-desno (-DW..DW), y je 0 na površini i pada do -DDEEP.
   rock: dve stene uza zid, s je strana, top visina vrha. find: {k,x,y,s}, s 0 čeka, 1 u mreži, 2 na daskama. jel: meduze. */
const DDEEP=22.5,DW=4.4,DR=.75,DEDGE=2.3,DCL=1.75,DAIR=46;
/* pozivi na kojima se spušta zvono / calls with a dive */
const DIVE={ronilac:['Crevo, duboko u jami','The hose, deep in the hole'],zvonjava:['Za žicom, u plavo','After the wire, into the blue'],flase:['Boce koje su potonule','The bottles that sank']};
function newDive(c){const s=Math.random()<.5?-1:1,r=(a,b)=>a+Math.random()*(b-a),t1=-r(7,8.4),t2=-r(13.6,15.2),bot=c.k=='flase',
  k=[pickR(bot?['boca']:['boca','amfora']),c.k=='zvonjava'?'telefon':bot?'boca':pickR(['fenjer','telefon']),'skrinja'],
  rocks=[{s,top:t1},{s:-s,top:t2}],finds=[{x:s*3.25,y:t1},{x:-s*3.25,y:t2},{x:r(-.9,.9),y:-DDEEP}].map((f,i)=>({...f,x0:f.x,y0:f.y,k:k[i],s:0,q:0,n:0})),jel=[];
 for(let i=0;i<7;i++){const y=-3.4-i*2.5+r(-.4,.4),lo=y<t1+.8&&s<0||y<t2+.8&&s>0?-DEDGE+.5:-DW+.5,hi=y<t1+.8&&s>0||y<t2+.8&&s<0?DEDGE-.5:DW-.5;jel.push({y,a:(lo+hi)/2,b:(hi-lo)/2,w:r(.5,.75)*(i%2?-1:1)*(4/(hi-lo+1)+.35),p:r(0,6.3),c:i%3})}
 const T=DAIR+(c.team.includes('dubina')?14:0);return{t:'hack',dive:1,id:c.id,k:c.k,team:c.team.slice(0,3),rocks,finds,jel,x:0,y:-.1,vx:0,vy:0,tm:0,got:0,bank:0,hits:0,inv:0,T,left:T,pad:0,hold:null,b:[]}}
const jelAt=(v,j)=>[j.a+Math.sin(v.tm*j.w+j.p)*j.b,j.y+Math.sin(v.tm*1.3+j.p*2)*.22];
const diveWall=(v,x,y)=>v.rocks.find(r=>r.s*x>DEDGE-DR&&y<r.top+DCL-.001);
/* gde je zvono na ekranu i koliko tačaka ima jedna jedinica */
function diveAt(){if(gadOn())return W3.cells?.[0];const e=$('#dvn')?.getBoundingClientRect();if(!e)return null;const u=e.width/140*14;return[e.left+e.width/2+V.x*u,e.top+e.height*(60-(V.y-flatY(V))*14)/170,u]}
const diveCarry=v=>v.finds.filter(f=>f.s==1).length;
function diveStep(dt){const v=V,ex=k=>1-Math.exp(-dt*k),lz=S.slow?.55:1;v.tm+=dt*lz;if(v.inv>0)v.inv-=dt;for(const f of v.finds)if(f.s)f.q=Math.min(1,f.q+dt*2.4);
 let wx=0,wy=0;if(!v.end){if(v.pad){wx=(v.pad&2?1:0)-(v.pad&8?1:0);wy=(v.pad&1?1:0)-(v.pad&4?1:0)}
  else if(v.hold){const p=diveAt();if(p){const a=(v.hold[0]-p[0])/p[2],b=(p[1]-v.hold[1])/p[2],d=Math.hypot(a,b),k=clamp((d-.25)/1.5,0,1)/(d||1);wx=a*k;wy=b*k}}}
 /* kad je gotovo, zvono se samo izvlači */else wy=1;
 wx*=4.7;wy*=wy>0?4.8-.35*diveCarry(v):5.3;v.vx+=(wx-v.vx)*ex(4.6);v.vy+=(wy-v.vy)*ex(4.6);
 /* stene su čvrste: prvo u stranu, pa po visini */
 let x=clamp(v.x+v.vx*dt,DR-DW,DW-DR);const a=diveWall(v,x,v.y);if(a){x=a.s*Math.min(a.s*x,Math.max(DEDGE-DR,a.s*v.x));if(diveWall(v,x,v.y))x=a.s*(DEDGE-DR);v.vx=0}v.x=x;
 let y=clamp(v.y+v.vy*dt,DCL-DDEEP,-.1);const b=diveWall(v,x,y);if(b){y=b.top+DCL;v.vy=0}v.y=y;
 if(!v.end){for(const f of v.finds)if(!f.s&&Math.abs(x-f.x)<.95&&y-f.y<DCL+.85&&y>f.y){f.s=1;f.q=0;f.n=v.got%3;v.got++;beep(660,.07);beep(990,.12,.06);buzz('tap')}
  if(y>-.45)for(const f of v.finds)if(f.s==1){f.s=2;f.q=0;f.n=v.bank++;beep(784,.08);beep(1175,.16,.08);buzz('hit')}
  if(v.inv<=0)for(const j of v.jel){const[p,q]=jelAt(v,j);if(Math.hypot(x-p,y-.1-q)<1.12){v.inv=1.4;v.hits++;v.left-=6;v.zap=1;v.vx=Math.sign(x-p||1)*5;v.vy*=.3;beep(140,.18);W3?.shake?.(.25);buzz('shock');break}}
  if(!S.slow)v.left-=dt;
  if(v.bank==3){v.ok=1;v.end=1.7;buzz('win');[660,880,1320].forEach((f,i)=>beep(f,.16,i*.1))}
  else if(v.left<=0){v.left=0;v.ok=v.bank?1:0;v.end=1.7;for(const f of v.finds)if(f.s==1){f.s=0;f.x=f.x0;f.y=f.y0}beep(196,.2,.1);beep(147,.35,.3)}}
 diveDraw()}
const diveBonus=v=>v.bank<3?v.bank*5:clamp(15+Math.round(12*v.left/v.T),15,24);
/* šta piše kad se zvono izvuče */
function diveEnd(c,ok){const v=V;if(ok&&v.bank){const b=diveBonus(v);S.dives++;if(v.bank==3&&!v.hits)S.diveok++;c.bonus=(c.bonus||0)+b;c.note=[`Zvono je izvuklo ${v.bank} od 3: +${b}%.`,`The bell brought up ${v.bank} of 3: +${b}%.`];toast(_('Izvučeno sa dna: +','Brought up from the deep: +')+c.bonus+'%')}else{toast(_('Zvono je prazno. Tim nastavlja sam.','The bell came up empty. The team carries on alone.'));beep(170,.3)}ready(c);achieve();save()}

/* ---------- komande i natpisi ---------- */
const DGL={boca:'M10 2h4v4l2.500 4v10.500a1.500 1.500 0 0 1-1.500 1.500H9a1.500 1.500 0 0 1-1.500-1.500V10L10 6z',amfora:'M9 2h6v2l-1 2q5 3 4 8-1 5-4 8h-4q-3-3-4-8-1-5 4-8L9 4zM5 6q-3 3 0 6M19 6q3 3 0 6',fenjer:'M9 2h6v2h2v3H7V4h2zM7.500 8.500h9L18 18H6zM5 19.500h14V22H5z',telefon:'M2 9q0-5 10-5t10 5v2.500h-5.500V9.500h-9v2H2zM7 12.500h10l3 8.500H4zM12 14.500a2.200 2.200 0 1 0 .01 0z',skrinja:'M3 10q0-6 5-6h8q5 0 5 6zM3 11.500h7.500v3h3v-3H21V21H3z'};
const diveHud=()=>`<span class="dfs" aria-label="${_('Izvučeno','Brought up')}: ${V.bank}/3">${V.finds.map(f=>`<i class="${['','net','ok'][f.s]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${DGL[f.k]}"/></svg></i>`).join('')}</span><span class="dmt"><b>${Math.max(0,Math.round(-V.y*1.6))}</b> m</span>`;
function diveDraw(){const h=$('#dhud');if(!h)return;const k=V.finds.map(f=>f.s).join('')+Math.round(-V.y*1.6);if(h.dataset.k!=k){h.dataset.k=k;h.innerHTML=diveHud()}const e=$('#mt');if(e){e.style.width=Math.max(0,100*V.left/V.T)+'%';e.parentNode.classList.toggle('lo',V.left<V.T*.25)}const g=$('#dvn');if(g)g.innerHTML=diveFlat()}
const flatY=v=>clamp(v.y,-DDEEP+5,-3);
const diveFlat=()=>{const v=V,c=flatY(v),X=x=>70+x*14,Y=y=>60-(y-c)*14,q=f=>f.s==2?'':f.s?[X(v.x)-8+f.n*8,Y(v.y)+20]:[X(f.x),Y(f.y)-6];
 return`<rect class="nb" x="0" y="-80" width="140" height="${Math.max(0,Y(0)+80)}"/>${v.rocks.map(r=>`<rect class="km" x="${r.s>0?X(DEDGE):-10}" y="${Y(r.top)}" width="${80-DEDGE*14}" height="400" rx="6"/>`).join('')}<rect class="ds" x="-5" y="${Y(-DDEEP)}" width="150" height="90"/>${v.finds.map(f=>{const p=q(f);return p?`<rect class="nl" x="${p[0]-4}" y="${p[1]-4}" width="8" height="8" rx="2"/>`:''}).join('')}${v.jel.map(j=>{const[a,b]=jelAt(v,j);return`<path class="md" d="M${X(a)-7} ${Y(b)+2}a7 8 0 0 1 14 0l-2 9-2-7-3 9-3-9-2 7z"/>`}).join('')}<path class="ln" d="M${X(v.x)} -80V${Y(v.y)-10}"/><path class="zv ${v.inv>0?'hit':''}" d="M${X(v.x)-10} ${Y(v.y)+12}q0-22 10-22t10 22z"/>`};
const divePad=()=>`<div class="pad dvp">${[[8,_('Levo','Left'),0],[4,_('Dole','Down'),-90],[1,_('Gore','Up'),90],[2,_('Desno','Right'),180]].map(([d,l,r])=>`<button data-dv="${d}" aria-label="${l}"><svg viewBox="0 0 20 20" aria-hidden="true" style="rotate:${r}deg"><path d="M12.500 4 6.500 10l6 6"/></svg></button>`).join('')}</div>`;
function diveHTML(){const gl=gadOn(),big=V.T>DAIR?_('Barba Dubina drži crevo: vazduha ima više.','Old Man Fathom holds the hose: there is more air.'):'',x=S.dives?big:_('Drži prst tamo gde zvono treba da ide. Pokupi tri stvari i izvuci ih na površinu pre nego što nestane vazduha.','Hold your finger where the bell should go. Pick up three things and bring them to the surface before the air runs out.')+(big?' '+big:''),
  t=`<small>${tr(CALL[V.k].x[0])}</small><h2>${tr(DIVE[V.k]||DIVE.ronilac)}</h2>`,h=`<div id="dhud">${diveHud()}</div>`,f=`<div class="air"><small>${_('Vazduh','Air')}</small><div class="tl"><i id="mt" style="width:${100*V.left/V.T}%"></i></div></div>${divePad()}${B('hackquit','Dosta je, izvuci zvono','That’s enough, pull the bell up')}`;
 return gl?`<div class="gad sld dvg"><header>${t}${x?`<p>${x}</p>`:''}${h}</header><div id="dv" class="gz"></div><footer>${f}</footer></div>`:`<div class="sheet hk slf"><div>${t}</div>${x?`<p>${x}</p>`:''}${h}<div id="dv"><svg id="dvn" viewBox="0 0 140 170">${diveFlat()}</svg></div>${f}</div>`}
/* prst: zvono ide ka njemu dok ga držiš; dugmad i strelice rade isto */
{const on=(n,f)=>document.addEventListener(n,f),KEY={ArrowLeft:8,ArrowRight:2,ArrowUp:1,ArrowDown:4};let who=null;
 on('pointerdown',e=>{if(!V.dive)return;const b=e.target.closest?.('[data-dv]');if(b){V.pad=+b.dataset.dv;who=e.pointerId}else if(!e.target.closest?.('button')&&e.target.closest?.('.gad,#dv')){V.hold=[e.clientX,e.clientY];who=e.pointerId}});
 on('pointermove',e=>{if(V.dive&&V.hold&&who==e.pointerId)V.hold=[e.clientX,e.clientY]});
 for(const n of['pointerup','pointercancel'])on(n,e=>{if(V.dive&&who==e.pointerId){V.pad=0;V.hold=null}});
 on('keydown',e=>{const k=V.dive&&KEY[e.key];if(k){e.preventDefault();V.pad|=k}});on('keyup',e=>{const k=V.dive&&KEY[e.key];if(k)V.pad&=~k})}

/* ---------- slika / the picture ---------- */
window.DiveOf=(K,Q)=>{const{gl,own,mesh,Pt,hex,M,mul,look,px,ft,flush,room}=K,{paint,proj,cast,TN}=Q,RD=window.RoundOf(K),{tap,cyl,box,blob,rope,lathe,smoothL}=RD,{sin,cos,min,max,abs,PI,floor,hypot}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
const CU=K.mt(hex('#a8623a'),1),BR=K.mt(hex('#c79a45'),1),ST=K.mt(hex('#66708a'),1),WD=hex('#7d5636'),WD2=hex('#9a6a42'),DK=hex('#2a2f3c'),RED=hex('#c23b2c'),LIT=[1,.78,.36],JC=[[.95,.42,.72],[.55,.5,1],[1,.62,.4]];
/* glatka površina: f(u,v) daje tačku, c(u,v) boju. Ide pravo u RAW, jer se normale računaju iz same površine. */
let RAW=[];const surf=(f,nu,nv,c,e=-.2,flip=1)=>{const P=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)P.push(f(i/nu,j/nv));const w=nu+1,at=(i,j)=>P[j*w+i],N=(i,j)=>{const a=at(min(nu,i+1),j),b=at(max(0,i-1),j),p=at(i,min(nv,j+1)),q=at(i,max(0,j-1)),u=[0,1,2].map(k=>a[k]-b[k]),v=[0,1,2].map(k=>p[k]-q[k]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=(hypot(...n)||1)*flip;return n.map(k=>k/l)};
 const put=(i,j)=>{const col=typeof c=='function'?c(i/nu,j/nv):c;RAW.push(...at(i,j),...N(i,j),col[0],col[1],col[2],e)};for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){put(i,j);put(i+1,j);put(i+1,j+1);put(i,j);put(i+1,j+1);put(i,j+1)}};
const h2=(a,b)=>{const s=sin(a*127.1+b*311.7)*43758.5;return s-floor(s)},sm=t=>t*t*(3-2*t),ns=(x,y)=>{const i=floor(x),j=floor(y),u=sm(x-i),v=sm(y-j);return mix(mix(h2(i,j),h2(i+1,j),u),mix(h2(i,j+1),h2(i+1,j+1),u),v)},fb=(x,y)=>ns(x,y)*.6+ns(x*2.1+7,y*2.1)*.27+ns(x*4.3,y*4.3+3)*.13;
/* prsten u bilo kojoj ravni: ax 0 vodoravan, 1 okrenut ka igraču, 2 bočno; sx i sy ga izdužuju */
const tor=(x,y,z,R,r,col,ax=0,n=30,sx=1,sy=1,e=-.01)=>surf((u,v)=>{const a=u*TAU,b=v*TAU,q=R+cos(b)*r,A=cos(a)*q*sx,B=sin(a)*q*sy,C=sin(b)*r;return ax==1?[x+A,y+B,z+C]:ax==2?[x+C,y+B,z+A]:[x+A,y+C,z+B]},n,9,col,e,ax==1?1:-1);
const turn=(x,y,z,L,col,n=40,e=-.01)=>surf((u,v)=>{const q=L[Math.round(v*(L.length-1))],a=u*TAU;return[x+cos(a)*q[0],y+q[1],z+sin(a)*q[0]]},n,L.length-1,col,e,-1);
const LIME=[.1,.25,.34],DEEP=[.025,.09,.19],WEED=[.03,.2,.21],rockC=(a,y)=>{const k=min(1,max(0,-y/DDEEP)),g=fb(a*3+9,y*.7),w=fb(a*5,y*1.4+20)>.56?.55:0;return LIME.map((c,i)=>mix(mix(c,DEEP[i],k*.85),WEED[i],w*(y<-.3?1:0))*(.62+g*.75))};
const P={
 zvono(){turn(0,0,0,smoothL([[.8,-.98],[.86,-.94],[.8,-.84],[.75,-.5],[.71,-.05],[.63,.32],[.46,.58],[.22,.7],[.12,.74],[.1,.86],[.001,.88]],5),CU);turn(0,0,0,[[.8,-.98],[.74,-.9],[.68,-.3],[.4,.3],[.001,.4]],DK,30,-.2);tor(0,-.86,0,.83,.055,BR);tor(0,.02,0,.725,.04,BR);tor(0,1,0,.16,.045,ST,1);
  for(let i=0;i<14;i++){const a=(i+.5)/14*TAU;blob(cos(a)*.79,-.7,sin(a)*.79,.035,.07,7,BR)}
  for(const[a,s]of[[0,1],[-1.05,.72],[1.05,.72]]){const c=cos(a),d=sin(a),R=.27*s;surf((u,v)=>{const t=u*TAU,b=v*TAU,q=R+cos(b)*.05,X=cos(t)*q,Y=sin(t)*q,Z=.72+sin(b)*.05;return[X*c+Z*d,-.3+Y,Z*c-X*d]},26,8,BR,-.01);surf((u,v)=>{const t=u*TAU,q=v*R,X=cos(t)*q,Y=sin(t)*q,Z=.72+.05*(1-v*v);return[X*c+Z*d,-.3+Y,Z*c-X*d]},22,5,(u,v)=>LIT.map(n=>n*(.95-.4*v)),1.02)}
  /* neko viri kroz okno */blob(0,-.31,.765,.085,.19,12,[.12,.09,.08],.02);tap(0,-.54,.765,.24,.12,.02,.15,.02,[.12,.09,.08],0,0,.02)},
 mreza(){tor(0,-1.42,0,.6,.028,BR);for(let i=0;i<4;i++){const a=(i+.5)/4*TAU;rope([[cos(a)*.76,-.95,sin(a)*.76],[cos(a)*.6,-1.42,sin(a)*.6]],.016,ST,6)}for(let i=0;i<10;i++){const a=i/10*TAU;rope([0,.25,.5,.75,1].map(u=>[cos(a+u*.6)*.6*cos(u*1.35),-1.42-sin(u*1.35)*.24,sin(a+u*.6)*.6*cos(u*1.35)]),.011,[.72,.66,.5],5)}},
 karika(){tor(0,.12,0,.085,.026,ST,1,16,.8,1.5);tor(0,.36,0,.085,.026,ST,2,16,.8,1.5)},
 greda(){tap(0,3.7,0,13,.3,.36,13,.36,WD);tap(0,4,0,13,.05,.42,13,.42,ST);for(const s of[-1,1]){tap(s*5.3,.4,0,.42,3.35,.42,.34,.34,WD);rope([[s*5.2,2.6,0],[s*4.2,3.7,0]],.1,WD2,8)}},
 kotur(){tor(0,3.42,0,.2,.06,BR,1,26);lathe(0,3.4,-.11,[[.05,0],[.05,.05]],10,ST);for(const z of[-.13,.13])tap(0,3.3,z,.2,.52,.05,.13,.05,DK)},
 daske(){for(let i=0;i<6;i++)tap(0,.86,-1.05+i*.42,3.3,.13,.39,3.3,.39,i%2?WD:WD2);for(const x of[-1.4,1.4])for(const z of[-.8,.8])cyl(x,-.9,z,.1,1.8,10,WD);for(const x of[-1.5,1.5]){cyl(x,.95,-1.15,.05,1.05,8,WD2)}rope([[-1.5,1.9,-1.15],[-.7,1.72,-1.15],[0,1.68,-1.15],[.7,1.72,-1.15],[1.5,1.9,-1.15]],.025,[.72,.66,.5],7)},
 lampa(){cyl(0,.9,0,.05,2.1,8,DK);blob(0,3.1,0,.19,.36,14,LIT,2.2);lathe(0,3.24,0,[[.24,0],[.06,.16],[0,.17]],16,DK)},
 vitlo(){for(const s of[-1,1])tap(s*.42,.98,0,.09,.8,.5,.07,.16,WD);surf((u,v)=>[mix(-.4,.4,v),1.62+cos(u*TAU)*.2,sin(u*TAU)*.2],20,8,(u,v)=>(floor(v*8)%2?ST:DK),-.01);rope([[.5,1.62,0],[.62,1.62,0],[.62,1.95,0],[.8,1.95,0]],.035,BR,8)},
 jama(){/* jama: jedan komad stene oko cele vode */surf((u,v)=>{const y=mix(.75,-DDEEP-2.5,v),q=u*2-1,A=abs(q),k=fb(u*14+3,y*.62+40),g=(k-.5)*1.7+(fb(u*30,y*1.6)-.5)*.5;if(A>.62){const z=mix(-2.2,5,(A-.62)/.38);return[Math.sign(q)*(5.35+g*.75),y,z]}const a=(q/.62)*PI/2;return[sin(a)*(5.35+g*.6),y,-2.2-cos(a)*(4.2+g)]},84,120,(u,v)=>rockC(u*6,mix(.75,-DDEEP-2.5,v)),-.2,-1);surf((u,v)=>[mix(-20,20,u),.75+fb(u*30,v*4)*.25,mix(-3-4*sin(u*PI)**.5,-26,v)],60,14,(u,v)=>[.4,.42,.4].map(c=>c*(.7+.5*fb(u*40,v*9))),-.2,-1);for(const s of[-1,1])surf((u,v)=>[s*mix(5.35,26,u),.75+fb(u*9+s,v*8)*.22,mix(5,-9,v)],16,14,[.38,.4,.38],-.2,s<0?1:-1)},
 stena(){/* vrh je na y=0, unutrašnja ivica na x=DEDGE */surf((u,v)=>{const a=u*TAU,L=26,y=v<.12?0:-(v-.12)/.88*L,e=v<.12?Math.sqrt(1-(1-v/.12)**2)*.93:1,c=cos(a),s=sin(a),q=z=>Math.sign(z)*abs(z)**.62,g=fb(u*9+2,y*.8+5);return[DEDGE+2.4+q(c)*(2.4-g*.42)*e,v<.12?mix(.02,-.1,(v/.12)**3)+(fb(c*e*2+4,s*e*2)-.6)*.16:y-.1,-.75+q(s)*(1.75-g*.4)*e]},46,96,(u,v)=>{const y=v<.12?0:-(v-.12)/.88*26,g=fb(u*12,y*1.1);return v<.17?[.17,.4,.36].map(c=>c*(.75+g*.6)):[.12,.25,.35].map((c,i)=>c*(.55+g*.8)*(i?1:.9))},-.2,-1)},
 dno(){surf((u,v)=>{const x=mix(-7,7,u),z=mix(5,-7.5,v);return[x,(fb(x*.7+20,z*.7)-.55)*.5-.06+max(0,abs(x)-3.6)*.35-(v?0:9),z]},50,40,(u,v)=>[.42,.46,.4].map(c=>c*(.6+.6*fb(u*22,v*18))),-.2,1);for(const[x,z,k]of[[-2.9,-2.4,1],[3,-3,1.3],[-1.4,-4.6,.8]])blob(x,.1,z,.55*k,.7*k,12,[.14,.24,.32])},
 trava(){for(let i=0;i<7;i++){const a=i*2.4,r=.1+i*.05,H=1.3+h2(i,3)*1.5;surf((u,v)=>[cos(a)*r+sin(v*4+i)*.16*v+(u-.5)*.17*(1-v*.8),v*H,sin(a)*r+cos(v*3+i)*.1*v],2,12,(u,v)=>[.13,.36+v*.16,.24],-.2)}},
 koral(){const C=[[.86,.36,.34],[.9,.52,.32],[.66,.34,.6]],g=(p,a,l,r,d,c)=>{const q=[p[0]+sin(a)*l,p[1]+cos(a)*l,p[2]+(h2(a*9,d)-.5)*l*.6];rope([p,[(p[0]+q[0])/2+.02,(p[1]+q[1])/2,(p[2]+q[2])/2],q],[r,r*.86,r*.7],c,8);if(d)for(const s of[-1,1])g(q,a+s*(.4+h2(l,s)*.3),l*.74,r*.7,d-1,c);else blob(...q,r*.95,r*1.9,8,c)};[[0,0,0],[.42,0,.1],[-.4,0,-.1]].forEach((p,i)=>g(p,(i-1)*-.15,.34,.075,3,C[i]))},
 riba(){surf((u,v)=>{const a=u*TAU,r=sin(v*PI)**.7*(1-v*.25);return[mix(-.3,.32,v),cos(a)*r*.13,sin(a)*r*.06]},12,12,(u,v)=>[.5+.3*v,.66,.72],-.01);surf((u,v)=>[.3+v*.16,(u-.5)*.28*v,0],2,3,[.6,.62,.5],-.2)},
 boca(){turn(0,.02,0,smoothL([[.001,0],[.17,0],[.2,.06],[.2,.42],[.16,.55],[.075,.66],[.07,.82],[.09,.84],[.085,.89],[.001,.89]],3),[.16,.5,.36],26,-.06);cyl(0,.86,0,.06,.12,12,hex('#b98d5a'));tap(.0,.12,.0,.2,.34,.2,.2,.2,[.95,.88,.68],0,0,.5)},
 amfora(){const C=hex('#b0683f');turn(0,.02,0,smoothL([[.001,0],[.1,0],[.13,.05],[.3,.36],[.32,.56],[.22,.76],[.11,.86],[.1,1],[.16,1.05],[.13,1.08],[.001,1.04]],4),C,30,-.2);for(const s of[-1,1])rope(smoothL([[.12,.98],[.3,.98],[.36,.84],[.27,.66]],5).map(([x,y])=>[s*x,y,0]),.035,C,8);tor(0,.57,0,.318,.014,[.24,.14,.12],0,30,1,1,-.2);tor(0,.44,0,.308,.012,[.92,.84,.66],0,30,1,1,-.2)},
 fenjer(){lathe(0,0,0,[[.24,0],[.26,.05],[.2,.12]],24,BR);cyl(0,.12,0,.15,.42,20,LIT,1.5);for(let i=0;i<6;i++){const a=i/6*TAU;cyl(cos(a)*.18,.1,sin(a)*.18,.018,.46,6,BR)}lathe(0,.55,0,[[.23,0],[.2,.07],[.08,.18],[.04,.24]],24,BR);tor(0,.87,0,.1,.02,BR,1,18)},
 telefon(){tap(0,0,0,.72,.42,.56,.44,.34,RED);tap(0,.47,0,.86,.13,.16,.86,.16,RED);for(const s of[-1,1]){blob(s*.36,.45,0,.13,.2,14,RED);cyl(s*.15,.4,0,.03,.1,8,DK)}surf((u,v)=>{const a=u*TAU,q=v*.16;return[cos(a)*q,.21+sin(a)*q*.92,.235-sin(a)*q*.3+.02*(1-v)]},24,3,[.95,.88,.72],-.2);for(let i=0;i<9;i++){const a=i/9*TAU;blob(cos(a)*.11,.21+sin(a)*.1,.255-sin(a)*.033,.02,.04,6,DK)}},
 skrinja(){tap(0,0,0,1,.42,.66,1.04,.7,WD);surf((u,v)=>[mix(-.52,.52,u),.42+sin(v*PI)*.3,-cos(v*PI)*.35],4,16,WD2,-.03,-1);for(const s of[-1,1])surf((u,v)=>[s*.52,.42+sin(v*PI)*.3*u,-cos(v*PI)*.35*u],6,16,WD,-.03,s);for(const x of[-.36,0,.36]){tap(x,0,0,.1,.43,.7,.1,.73,BR);surf((u,v)=>[x+mix(-.05,.05,u),.42+sin(v*PI)*.315,-cos(v*PI)*.365],2,16,BR,-.01,-1)}tap(0,.32,.37,.17,.2,.05,.17,.05,BR);tap(0,.415,0,1,.02,.72,1,.72,[1,.78,.3],0,0,1.1)}};
/* zvona meduza: boja svetli iznutra */
JC.forEach((c,i)=>{P['med'+i]=()=>{surf((u,v)=>{const a=u*TAU,L=v*1.55,r=sin(L)*.5*(1+.05*cos(a*8)*v),y=cos(L)*.5-.08;return[cos(a)*r,y,sin(a)*r]},32,14,(u,v)=>c.map(n=>n*(.3+.6*v**2+(cos(u*TAU*8)>.6?.16:0))),1.02,-1);surf((u,v)=>{const a=u*TAU,r=v*.46;return[cos(a)*r,-.06+(1-v)*.12,sin(a)*r]},24,4,c.map(n=>n*.25),1.02)}});
/* pozadina: nebo gore, voda dole, svetlija pri vrhu */
P.pozadina=()=>{const G=[[34,[.012,.016,.05]],[12,[.02,.03,.085]],[.7,[.05,.075,.16]],[.69,[.02,.2,.3]],[-7,[.012,.13,.23]],[-15,[.008,.06,.13]],[-40,[.006,.04,.1]]],c=y=>{for(let i=1;i<G.length;i++)if(y>=G[i][0]){const a=G[i-1],b=G[i],t=(a[0]-y)/(a[0]-b[0]||1);return a[1].map((n,k)=>mix(n,b[1][k],t))}return G.at(-1)[1]};for(let i=1;i<G.length;i++)surf((u,v)=>[mix(-90,90,u),mix(G[i-1][0],G[i][0],v),0],1,8,(u,v)=>c(mix(G[i-1][0],G[i][0],v)-1e-4*(v<.01)),1)};
const PS={},part=k=>PS[k]??=(()=>{RAW=[];const a=RD.smooth(own(P[k])),d=new Float32Array(a.length+RAW.length);d.set(a);d.set(RAW,a.length);RAW=[];return{m:mesh(d,[3,3,3,1]),n:d.length/10}})();
let T=0,id=null,cy=-.6,bub=[],sway=0,tx=0;const SIZ={boca:.95,amfora:.92,fenjer:.95,telefon:1,skrinja:1.05};
/* mehur i zrak idu pravo u prozirni sloj */
const rib=(a,b,w0,w1,c,A,B)=>{ft([[a[0]-w0,a[1],a[2]],c,A],[[a[0]+w0,a[1],a[2]],c,A],[[b[0]+w1,b[1],b[2]],c,B]);ft([[a[0]-w0,a[1],a[2]],c,A],[[b[0]+w1,b[1],b[2]],c,B],[[b[0]-w1,b[1],b[2]],c,B])};
function frame(dt,s,w,h,cv){const v=s.v,r=s.rect,calm=s.calm,ex=k=>1-Math.exp(-dt*k);T+=dt;const t=calm?1.2:T;if(id!=v.finds){id=v.finds;cy=-.6;bub=[];sway=0;tx=v.x}
 cy+=(clamp(v.y-1.1,-DDEEP+3.2,-.6)-cy)*ex(5);sway+=((calm?0:-v.vx*.05)-sway)*ex(5);tx+=(v.x-tx)*ex(9);
 const ppu=min(r.w/9.3,r.h/10.2),d=h/(2*TN*ppu),eye=[(s.mx||0)*.5,cy+2.2,d],L=look(eye,[0,cy,0]),VP=proj(L,w/h,(r.x+r.w/2)/w*2-1,1-(r.y+r.h/2)/h*2),to=(x,y,z)=>{const m=VP,W=m[3]*x+m[7]*y+m[11]*z+m[15];return[((m[0]*x+m[4]*y+m[8]*z+m[12])/W*.5+.5)*w,(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/W*.5)*h]};
 const list=[],put=(k,m)=>list.push([part(k),m]),half=h/ppu/2+2,see=(y,q=1)=>abs(y-cy)<half+q,dp=clamp(-cy/DDEEP,0,1);
 put('pozadina',M([0,0,-15]));put('jama',M([0,0,0]));for(const k of v.rocks)if(cy-half<k.top)put('stena',M([0,k.top,k.s>0?0:-1.5],k.s>0?0:PI));
 if(see(-DDEEP,3)){put('dno',M([0,-DDEEP,0]));for(const[x,z,k,q]of[[-2.6,-3.4,1.1,0],[2.4,-2.6,.95,2],[-3.4,-1.4,.8,4],[.6,-5,1.3,1]])put('trava',M([x,-DDEEP-.1,z],q,0,sin(t*.8+q)*.09,k));put('koral',M([3.1,-DDEEP+.2,-1.2],.4,0,0,1.5));put('koral',M([-1.9,-DDEEP-.05,-2.2],2,0,0,1.15))}
 v.rocks.forEach((k,i)=>{if(!see(k.top,3))return;put('koral',M([k.s*4.2,k.top-.05,-1.7],i*2,0,0,1.1));put('trava',M([k.s*2.85,k.top-.1,-1.7],i,0,sin(t*.8+i)*.1,.62))});
 for(const[y,x,q]of[[-5,-4.6,1],[-10.5,4.6,3],[-17.5,-4.7,2],[-12.5,-4.7,5],[-19,4.7,4]])if(see(y,3))put('trava',M([x,y,-3.2],q,0,sin(t*.7+q)*.1,.9));
 /* gore: greda, daske, tim i fenjer */
 if(see(2,3)){put('greda',M([0,0,0]));put('kotur',M([tx,0,0]));for(const q of[-1,1])put('daske',M([q*3.75,0,-2.7]));put('lampa',M([-5,0,-3.4]));put('lampa',M([5,0,-3.4]));put('vitlo',M([-2.7,0,-2.2]));px([-5,3.1,-3.3],[.8,.5,.2],0,3);px([5,3.1,-3.3],[.8,.5,.2],0,3);
  room.look=1;v.team.forEach((i,j)=>{const c=!v.end||v.ok?0:1,k=v.ok&&v.end?'cheer':c?'sad':j?'look':abs(v.vy)>.6?'haul':'stand';room.figure(i,t+j*1.7,k,M([j?j>1?4.6:3.3:-3.7,1,j?-2.9:-2.4],j?-.45:.75,0,0,.92),list)});room.look=0;
  for(let i=0;i<34;i++)px([(h2(i,1)-.5)*34,2+h2(i,2)*16,-14],[.8,.86,1].map(c=>c*(.3+.5*h2(i,4))),0,.09+h2(i,3)*.1);px([6.5,9.5,-13.5],[.5,.55,.7],0,7);px([6.5,9.5,-13.4],[1.1,1.08,.96],0,2)}
 /* lanac, zvono, mreža */
 const bob=calm?0:sin(t*1.6)*.05,B=M([v.x,v.y+bob,0],0,0,sway+(v.inv>0?sin(v.inv*22)*.1*v.inv:0)),top=[tx,3.3],bt=[v.x-sin(sway)*1.1,v.y+bob+1.02],D=hypot(top[0]-bt[0],top[1]-bt[1]),an=Math.atan2(top[0]-bt[0],top[1]-bt[1]);for(let i=0;i<D/.48;i++){const y=bt[1]+cos(an)*i*.48;if(see(y))put('karika',M([bt[0]+sin(an)*i*.48,y,0],0,0,-an))}
 put('zvono',B);put('mreza',B);
 for(const f of v.finds){const S=SIZ[f.k],e=1-(1-f.q)**3,G=[f.x,f.y,0],N=[B[12]+(f.n-1)*.3+sin(sway)*1.4,B[13]-1.6+(f.n==1?-.02:.03),(f.n==1?.16:-.1)],W=[2.8+f.n*.75,1,-2.1];let p=G,k=S,a=.35;if(f.s==1){p=G.map((n,i)=>mix(n,N[i],e));k=S*mix(1,.56,e)}else if(f.s==2){p=N.map((n,i)=>mix(n,W[i],e));p[1]+=sin(e*PI)*1.4;k=S*mix(.56,.72,e)}if(!see(p[1],2))continue;put(f.k,M(p,a+(f.s?0:sin(t*.6+f.x)*.15),0,f.s==1?sway:0,k));
  if(!f.s){const q=.6+.4*sin(t*2.6+f.x);px([p[0],p[1]+.45,.2],[.75,.52,.18].map(n=>n*q*.7),0,2.5);if(!calm)for(let i=0;i<3;i++){const u=(t*.35+i/3)%1;px([p[0]+sin(i*4+t)*.45,p[1]+.3+u*1.3,.35],[1,.85,.45].map(n=>n*sin(u*PI)),0,.13)}}}
 /* meduze */
 for(const j of v.jel){const[x,y]=jelAt(v,j);if(!see(y))continue;const pu=calm?0:sin(v.tm*3.1+j.p),c=JC[j.c],m=M([x,y+.1,.95],0,0,-Math.cos(v.tm*j.w+j.p)*.22*Math.sign(j.w),1+pu*.05);m[4]*=1-pu*.09;m[5]*=1-pu*.09;m[6]*=1-pu*.09;put('med'+j.c,m);px([x,y+.1,1],c.map(n=>n*.5),0,2.6);
  for(let i=0;i<7;i++){let p=[x+(i-3)*.12,y-.02,.95];for(let q=1;q<=6;q++){const u=q/6,n=[x+(i-3)*.12*(1+u*.2)+sin(t*2.2+u*4+i)*.11*u-Math.cos(v.tm*j.w+j.p)*j.w*.24*u,y-u*(i%2?.95:1.25),.95];rib(p,n,.03*(1.1-u*.7),.03*(1.05-u*.8),c,.75*(1-u*.7),.75*(.9-u*.75));p=n}}}
 /* ribe u daljini */for(let i=0;i<12;i++){const y=-4-floor(i/4)*6.4+sin(i*3)*.7,q=(t*(.5+.12*(i%4))+i*3.1)%13-6.5,b=i/4&1?1:-1;if(see(y))put('riba',M([q*b,y+sin(t*1.5+i)*.12,-3.4-(i%3)*.5],b>0?PI:0,0,0,1.1))}
 /* površina: talas na preseku i odsjaj ispod nje */
 const wv=x=>calm?.02:sin(x*1.4+t*1.7)*.05+sin(x*2.9-t*2.1)*.03;if(see(0,2))for(let i=0;i<34;i++){const a=mix(-9,9,i/34),b=mix(-9,9,(i+1)/34),c=[.5,.9,1];for(const[z,A,o]of[[1.35,.4,.03],[1.35,.09,.13]]){ft([[a,wv(a)-o,z],c,A],[[a,wv(a)+o,z],c,A],[[b,wv(b)+o,z],c,A]);ft([[a,wv(a)-o,z],c,A],[[b,wv(b)+o,z],c,A],[[b,wv(b)-o,z],c,A])}const g=.06+.045*sin(i*2.1+t);ft([[a,0,1.35],c,g],[[b,0,1.35],c,g],[[b,0,-5.5],c,.02]);ft([[a,0,1.35],c,g],[[b,0,-5.5],c,.02],[[a,0,-5.5],c,.02])}
 /* zraci meseca kroz vodu */if(cy>-15)for(let i=0;i<5;i++){const x=-3.6+i*1.9+sin(t*.25+i)*.4;rib([x,-.05,-1.6],[x-1.6,-11-i%2*3,-1.6],.22,.95,[.35,.75,.95],.075+.035*sin(t*.6+i*2),0)}
 /* mehurići i sitna trunja */
 if(!calm){if(v.y<-.8&&Math.random()<dt*(2+hypot(v.vx,v.vy)*2.2))bub.push([v.x+(Math.random()-.5)*1.3,v.y-.9,.8,.05+Math.random()*.08,0]);if(v.zap>.93)for(let i=0;i<9;i++)bub.push([v.x+(Math.random()-.5)*1.6,v.y-.5+Math.random(),.9,.07+Math.random()*.1,0])}
 bub=bub.filter(b=>{b[4]+=dt;b[1]+=dt*(1.6+b[3]*9);b[0]+=sin(T*5+b[3]*90)*dt*.35;px([b[0],b[1],b[2]],[.3,.55,.62],.1,b[3]*2.3);px([b[0]-b[3]*.4,b[1]+b[3]*.4,b[2]+.02],[.8,.95,1],0,b[3]*.7);return b[1]<-.1&&b[4]<6&&bub.length<70});
 for(let i=0;i<(K.low?18:40);i++){const y=cy-half+((h2(i,8)*40+t*(.12+h2(i,9)*.14))%(2*half));if(y<-.2)px([(h2(i,6)-.5)*9.5+sin(t*.4+i)*.3,y,-2.4+h2(i,7)*4],[.35,.55,.6].map(c=>c*(.35+.4*h2(i,5))),0,.05+h2(i,3)*.05)}
 /* svetlo: lampa ispod zvona i okna */
 px([v.x,v.y-1.05,.3],[.9,.62,.28],0,3.4);px([v.x,v.y-.3,.95],[.55,.36,.14],0,1.5);rib([v.x,v.y-.95,.1],[v.x+sway*2,v.y-3.7,.1],.5,1.7,[1,.78,.42],.17,0);
 const hit=max(0,s.zap||0),near=v.jel.map(j=>[...jelAt(v,j),j.c]).filter(j=>see(j[1])).sort((a,b)=>abs(a[1]-v.y)-abs(b[1]-v.y)).slice(0,2),li=[[[v.x,v.y-1.2,1.7],[1,.78,.46],2.7,.085],[[v.x,v.y+.8,2.6],[.75,.9,1],1.05,.12],[[0,cy+4,5],[.35,.72,.95],.62*(1-dp*.5),.018],...near.map(([x,y,c])=>[[x,y,1.8],JC[c],.75,.22]),[[v.x,v.y,2.4],[.7,.3,1],hit*4,.12]];if(see(2,3))li.push([[-5,3,-2.4],[1,.72,.36],1.8,.09],[[5,3,-2.4],[1,.72,.36],1.8,.09],[[0,5,6],[.7,.76,1],.9,.02]);for(const f of v.finds)if(!f.s&&see(f.y)&&li.length<10)li.push([[f.x,f.y+.8,1.2],[1,.74,.3],.9,.35]);
 const fog=[.008,.105,.19].map((c,i)=>mix(c,[.004,.035,.085][i],dp));paint(list,0,cv,VP,eye,cast([],12,[-3,12,6]),li,t,[.16,.3,.42].map(c=>c*(1-dp*.7)),[.07,.19,.28].map(c=>c*(1-dp*.4)),[fog,d+.4,.13]);
 flush(VP,cv.height/2/TN);const b=to(v.x,v.y-.1,0);return[[b[0],b[1],ppu]]}
return{frame,PARTS:P}};
