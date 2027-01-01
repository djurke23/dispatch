// Spust sankama: pravila, komande, slika u 3D-u (SledOf) i crtež za uređaje bez WebGL-a.
// The sledge run: rules, controls, the 3D picture (SledOf) and a drawing for devices without WebGL.
/* Stanje je V sa t:'hack' i sled:1. Tri staze (0..2), redovi prepreka na rastojanju d od starta.
   red: {d, b:[prepreka u stazi ili 0], log: balvan preko svih staza, bell: staza sa zvoncetom ili -1} */
const SLEN=300,SBLOCK=['jela','kamen','snesa'],SJUMP=.62,shearts=c=>c.team.includes('strmka')?4:3;
function newSled(c){const b=[];let free=1;for(let d=34;d<SLEN-16;d+=11+Math.random()*2.5){const far=d/SLEN,r={d,b:[0,0,0],log:0,bell:-1,x:0},q=Math.random();
  /* slobodna staza je uvek najviše jednu dalje od prethodne */const f=clamp(free+pickR([-1,0,1]),0,2);
  if(q<.2+far*.1&&!b.at(-1)?.log){r.log=1;r.bell=Math.random()<.4?f:-1}
  else{const o=[0,1,2].filter(l=>l!=f),n=Math.random()<.35+far*.45?2:1;if(n==1)o.splice(Math.random()*2|0,1);o.forEach(l=>r.b[l]=pickR(SBLOCK));if(Math.random()<.6)r.bell=f}
  free=f;b.push(r)}
 const hp=shearts(c);return{t:'hack',sled:1,id:c.id,k:c.k,team:c.team.slice(0,3),rows:b,lane:1,x:1,d:0,sp:7,jt:0,y:0,hp,top:hp,hits:0,got:0,bells:b.filter(r=>r.bell>=0).length,inv:0,T:SLEN,left:SLEN,b:[]}}
function sledMove(d){if(!V.sled||V.end)return;if(d==1){if(V.jt<=0){V.jt=SJUMP;beep(420,.06);beep(620,.08,.05);buzz('tap')}return}
 const n=clamp(V.lane+(d==2?1:-1),0,2);if(n!=V.lane){V.lane=n;beep(300,.03);buzz('tap')}}
function sledStep(dt){if(V.inv>0)V.inv-=dt;const go=V.end&&!V.ok?0:(11.5+5*V.d/SLEN)*(S.slow?.55:1);V.sp+=(go-V.sp)*(1-Math.exp(-dt*(V.end&&!V.ok?5:1.6)));const a=V.d;V.d+=V.sp*dt;V.x+=(V.lane-V.x)*(1-Math.exp(-dt*13));
 if(V.jt>0){V.jt=Math.max(0,V.jt-dt*(S.slow?.6:1));V.y=Math.sin((1-V.jt/SJUMP)*Math.PI)*1.5;if(!V.jt){V.y=0;beep(150,.05)}}
 if(!V.end)for(const r of V.rows){if(r.d<=a||r.d>V.d)continue;const l=Math.round(V.x);
  if(r.bell==l){r.bell=-1;V.got++;beep(1180,.07);beep(1570,.12,.06);buzz('tap')}
  if((r.log&&V.y<.45||r.b[l]&&!(r.b[l]=='kamen'&&V.y>.8))&&V.inv<=0){r.x=1;V.hp--;V.hits++;V.inv=1;V.sp=4.5;V.zap=1;beep(120,.2);beep(90,.25,.08);W3?.shake(.35);buzz('shock');if(V.hp<=0){V.end=1.3;beep(196,.2,.1);beep(147,.4,.3)}}}
 if(!V.end&&V.d>=SLEN){V.ok=1;V.end=1.5;buzz('win');beep(660,.1);beep(880,.1,.1);beep(1320,.25,.2)}
 sledDraw()}
const sledBonus=()=>clamp(8+Math.round(10*V.got/Math.max(1,V.bells))+2*V.hp,8,24);
/* pokazivači i, bez WebGL-a, crtež odozgo */
const HART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C5 15 2.500 11.800 2.500 8.300 2.500 5.400 4.700 3.500 7.200 3.500c2 0 3.700 1.100 4.800 3 1.100-1.900 2.800-3 4.800-3 2.500 0 4.700 1.900 4.700 4.800 0 3.500-2.500 6.700-9.500 12.200z"/></svg>',BELLI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a1.500 1.500 0 0 1 1.500 1.500v.4A6 6 0 0 1 18 10.700V15l2 2.500H4L6 15v-4.300a6 6 0 0 1 4.500-5.800v-.4A1.500 1.500 0 0 1 12 3zM9.800 19h4.400a2.200 2.200 0 0 1-4.400 0z"/></svg>';
const sledHud=()=>`<span class="shp" aria-label="${_('Udarci koje sanke još trpe','Knocks the sledge can still take')}: ${V.hp}">${Array.from({length:V.top},(_,i)=>`<i class="${i<V.hp?'':'off'}">${HART}</i>`).join('')}</span><span class="sbl" aria-label="${_('Zvonca','Bells')}: ${V.got}">${BELLI}<b>${V.got}</b></span>`;
function sledDraw(){const h=$('#shud');if(!h)return;const k=V.hp+'.'+V.got;if(h.dataset.k!=k){h.dataset.k=k;h.innerHTML=sledHud()}const e=$('#mt');if(e)e.style.width=Math.min(100,100*V.d/SLEN)+'%';
 const g=$('#sln');if(g){g.innerHTML=sledFlat()}}
const sledFlat=()=>{const X=l=>30+l*40,o=V.rows.filter(r=>r.d>V.d-4&&r.d<V.d+44).map(r=>{const y=150-(r.d-V.d)*3.4;return(r.log?`<rect class="lg" x="12" y="${y-4}" width="116" height="8" rx="4"/>`:r.b.map((b,l)=>b?b=='jela'?`<path class="jl" d="M${X(l)} ${y-18}l11 24h-22z"/>`:b=='kamen'?`<path class="km" d="M${X(l)-12} ${y+5}l5-12 10-3 9 15z"/>`:`<circle class="sn" cx="${X(l)}" cy="${y}" r="9"/>`:'').join(''))+(r.bell>=0?`<circle class="zv" cx="${X(r.bell)}" cy="${y-(r.log?14:0)}" r="5"/>`:'')}).join('');return`${o}<g class="${V.inv>0?'hit':''}" transform="translate(${X(V.x)} ${150-V.y*9})"><rect class="sk" x="-9" y="-14" width="18" height="28" rx="6"/></g>`};
const sledPad=()=>{const D=(d,l,r)=>`<button data-sl="${d}" aria-label="${l}"><svg viewBox="0 0 20 20" aria-hidden="true" style="rotate:${r}deg"><path d="M12.500 4 6.500 10l6 6"/></svg></button>`;return`<div class="pad slp">${D(8,_('Levo','Left'),0)}${D(1,_('Skok','Jump'),90)}${D(2,_('Desno','Right'),180)}</div>`};
function sledHTML(){const gl=gadOn(),x=_('Prevuci levo i desno da menjaš stazu, a nagore da preskočiš balvan. Skupljaj zvonca.','Swipe left and right to change track, and up to jump a log. Collect the bells.')+(V.top>3?' '+_('Strmka vozi: sanke trpe udarac više.','Scarp is driving: the sledge can take one more knock.'):''),t=`<small>${tr(CALL[V.k].x[0])}</small><h2>${tr(SLED[V.k]||SLED.nanos)}</h2>`,
  y=S.sleds&&V.top<4?'':`<p>${S.sleds?_('Strmka vozi: sanke trpe udarac više.','Scarp is driving: the sledge can take one more knock.'):x}</p>`,f=`<div class="tl"><i id="mt" style="width:${100*V.d/SLEN}%"></i></div>${sledPad()}${B('hackquit','Siđite peške','Walk down instead')}`;
 return gl?`<div class="gad sld"><header>${t}${y}<div id="shud" data-k="${V.hp}.${V.got}">${sledHud()}</div></header><div id="sl" class="gz"></div><footer>${f}</footer></div>`:`<div class="sheet hk slf"><div>${t}</div>${y}<div id="shud" data-k="${V.hp}.${V.got}">${sledHud()}</div><div id="sl"><svg id="sln" viewBox="0 0 140 170">${sledFlat()}</svg></div>${f}</div>`}
/* prst: prevlačenje važi čim pređe 22 piksela, a dodir levo, u sredini ili desno radi isto što i dugmad */
let sl0=null;document.addEventListener('pointerdown',e=>{sl0=V.sled&&!e.target.closest?.('button')&&e.target.closest?.('.gad,#sl')?[e.clientX,e.clientY]:null});
document.addEventListener('pointermove',e=>{if(!sl0||!V.sled)return;const x=e.clientX-sl0[0],y=e.clientY-sl0[1];if(Math.hypot(x,y)<22)return;if(Math.abs(x)>Math.abs(y))sledMove(x>0?2:8);else if(y<0)sledMove(1);sl0=[e.clientX,e.clientY,1]});
document.addEventListener('pointerup',e=>{if(sl0&&!sl0[2]&&V.sled){const u=e.clientX/innerWidth;sledMove(u<.36?8:u>.64?2:1)}sl0=null});

/* ---------- slika / the picture ---------- */
window.SledOf=(K,Q)=>{const{box,cone,blob,quad,Pt,hex,M,mul,look,px,flush,WOOD,INK,room}=K,{tap,cyl,paint,cast,make}=Q,{sin,cos,min,max,abs,PI,floor}=Math,TAU=PI*2,W=[.74,.81,.93],W2=[.6,.68,.84],DK=hex('#2a2f3c'),RED=hex('#c23b2c'),BR=hex('#d9a441'),ST=hex('#66708a'),LIT=[1,.78,.36],LN=1.95,SG=4;
const pine=s=>{cone(0,-.4,0,.2*s,1*s,6,WOOD,.15*s);for(const[y,r,h,c]of[[.3,1.05,1.5,'#1f3f3a'],[1.15,.82,1.35,'#26483f'],[1.95,.56,1.25,'#1f3f3a']]){cone(0,y*s,0,r*s,h*s,7,hex(c));cone(0,(y+h*.4)*s,0,r*.64*s,h*.62*s,7,W)}};
const P={
 /* parče staze: utaban sneg, dva traga i nasipi */
 seg(){const n=-SG-.35;const q=(a,ya,b,yb,c)=>quad(Pt(a,ya,0),Pt(b,yb,0),Pt(b,yb,n),Pt(a,ya,n),c,0,Pt((a+b)/2,-9,n/2));q(-3.1,0,3.1,0,W);for(const s of[-1,1]){q(s*3.1,0,s*4.1,.55,W2);q(s*4.1,.55,s*7,.8,W);q(s*7,.8,s*26,3.4,W2)}for(const x of[-LN,0,LN])for(const s of[-.34,.34])box(x+s,-.04,-SG/2,.09,.05,SG,W2)},
 jela(){pine(.95);blob(0,-.1,0,.8,.4,8,W)},bor(){pine(1.7)},
 kamen(){for(const[x,y,z,r,h]of[[0,0,0,.72,.95],[-.45,0,.25,.42,.55],[.5,0,.15,.4,.5]])tap(x,y-.1,z,r*1.5,h,r*1.3,r*.8,r*.7,ST,.06);blob(0,.82,0,.5,.3,8,W)},
 snesa(){blob(0,.45,0,.62,1.05,22,W);blob(0,1.25,0,.45,.8,22,W);blob(0,1.86,0,.33,.6,22,W);cone(0,1.86,.3,.07,.4,12,[1,.45,.12],.02);for(const x of[-.12,.12])blob(x,1.98,.28,.05,.09,10,INK);cyl(0,2.1,0,.38,.06,22,DK);cyl(0,2.14,0,.25,.34,22,DK);cyl(0,1.5,0,.36,.14,20,RED);box(.2,1.16,.36,.15,.42,.07,RED);for(const y of[.75,1.02,1.28])blob(0,y,y>1.1?.44:.58,.05,.09,10,INK);for(const s of[-1,1]){tap(s*.62,1.2,0,.07,.62,.07,.05,.05,WOOD,0,-s*.95)}},
 log(){for(let i=0;i<7;i++)box(-3+i,.02,0,1,.5,.5,i%2?WOOD:hex('#7d5636'));for(const s of[-1,1])tap(s*3.55,-.1,0,.3,1,.3,.22,.22,DK);box(0,.5,0,6.6,.09,.4,W)},
 bell(){cone(0,0,0,.34,.42,10,BR,.17);blob(0,.5,0,.17,.24,8,BR,.6);blob(0,-.02,0,.09,.16,6,LIT,1.6);for(const s of[-1,1])tap(s*.17,.6,0,.26,.18,.08,.14,.05,RED)},
 kapija(){for(const s of[-1,1]){cyl(s*3.6,0,0,.13,4.6,8,WOOD);blob(s*3.6,4.75,0,.26,.46,8,LIT,2.2)}for(let i=0;i<12;i++){const u=i/11,x=-3.5+u*7,y=4.4-sin(u*PI)*.7;tap(x,y-.55,0,.05,.5,.05,.42,.05,[RED,W,hex('#2f6f78')][i%3])}box(0,4.4,0,7.1,.07,.07,DK)},
 stub(){cyl(0,0,0,.05,1.25,6,WOOD);blob(0,1.35,0,.15,.28,8,LIT,1.9)},
 sanke(){for(const x of[-.42,.42]){box(x,.02,0,.08,.08,3,DK);tap(x,.04,-1.55,.08,.44,.1,.08,.08,DK,0,-.14);for(const z of[-1,0,1])box(x,.08,z,.06,.26,.07,WOOD)}for(let i=0;i<4;i++)box(-.36+i*.24,.34,.05,.2,.07,2.9,i%2?WOOD:hex('#9a6a42'));box(0,.36,-1.35,1,.1,.12,RED);cyl(0,.4,-1.5,.03,.34,6,DK);blob(0,.84,-1.5,.13,.24,8,LIT,2.4)},
 /* nebo: trake od obzorja do zenita */nebo(){const q=[[-60,.2,.27,.5],[4,.24,.32,.58],[14,.12,.18,.42],[34,.05,.08,.24],[90,.02,.03,.12]];for(let i=0;i<4;i++){const a=q[i],b=q[i+1];for(let j=0;j<3;j++){const u=j/3,v=(j+1)/3,m=k=>a.map((n,d)=>n+(b[d]-n)*k),A=m(u),B=m(v);quad(Pt(-170,A[0],0),Pt(170,A[0],0),Pt(170,B[0],0),Pt(-170,B[0],0),A.slice(1),1,null,1)}}},
 vrh(){cone(0,0,0,13,17,7,hex('#26304c'));cone(0,8,0,6.9,9.2,7,W2)}};
const PS={},part=k=>PS[k]??=make(P[k]),hs=n=>{const v=sin(n*127.1+3.7)*43758.5;return v-floor(v)};let T=0,tilt=0,crash=0,id=null,spr=[];
function frame(dt,s,w,h,cv){T+=dt;const v=s.v,r=s.rect,up=w<h,t2=up?.7:.46,D=v.d;if(id!=v.rows){id=v.rows;tilt=crash=0;spr=[]}
 const list=[],cx=d=>3.4*sin(d*.021)+1.5*sin(d*.047+1),c1=(cx(D+1)-cx(D-1))/2,X=z=>cx(D-z)-cx(D)+c1*z,Y=z=>z<0?-.0034*z*z:0,yaw=z=>-(X(z-1)-X(z)),at=(x,z,y=0)=>[x+X(z),y+Y(z),z],pit=z=>z<0?-.0068*z*-1:0;
 for(let i=floor(D/SG)-2;i<floor(D/SG)+20;i++){const z=D-i*SG;list.push([part('seg'),M(at(0,z),yaw(z),pit(z))]);
  for(const e of[-1,1]){const q=hs(i*2+(e>0?1:0));if(z<9){list.push([part('bor'),M(at(e*(6.3+q*6),z-q*3,.7+q*.5),q*6,0,0,.75+q*.7)]);if(i%3==0&&z>-50&&z<4)list.push([part('stub'),M(at(e*3.55,z,.25))])}}}
 for(const row of v.rows){const z=D-row.d;if(z>6||z<-72)continue;if(row.log)list.push([part('log'),M(at(0,z),yaw(z),row.x?.5:0,row.x?.12:0)]);row.b.forEach((b,l)=>{if(b)list.push([part(b),M(at((l-1)*LN,z),hs(row.d+l)*.8-.4,row.x&&l==v.lane?-.7:0,0,1)])});
  if(row.bell>=0){const p=at((row.bell-1)*LN,z,row.log?1.5:.75+sin(T*3+row.d)*.08);list.push([part('bell'),M(p,T*2+row.d,0,sin(T*5+row.d)*.15,1.15)]);px([p[0],p[1]+.25,p[2]],[.6,.4,.13],0,1.4)}}
 {const z=D-SLEN-3;if(z>-75&&z<8)list.push([part('kapija'),M(at(0,z),yaw(z))])}
 list.push([part('nebo'),M([0,0,-122])]);for(const[x,z,k,a]of[[-42,-88,1.5,.4],[-12,-96,1.9,1.6],[26,-92,1.7,2.3],[52,-84,1.3,.9]])list.push([part('vrh'),M([x-c1*22,-27,z],a,0,0,k)]);
 /* sanke i posada */const px0=(v.x-1)*LN,go=v.lane-v.x;tilt+=(go*-.3-tilt)*(1-Math.exp(-dt*12));crash+=((v.hp<=0?1:0)-crash)*(1-Math.exp(-dt*5));const bump=s.calm?0:abs(sin(D*1.7))*.03,S0=M([px0,.02+v.y+bump,0],-go*.34+(v.hp<=0?crash*1.2:v.inv>0?sin(v.inv*18)*.16*v.inv:0),v.jt>0?(v.jt/SJUMP-.5)*-.5:0,tilt+crash*1.25);
 list.push([part('sanke'),S0]);room.look=1;const n=v.team.length;v.team.forEach((i,j)=>{const z=n>1?-.75+j*(n>2?.85:1.05):-.1;room.figure(i,s.calm?1.2:T+j*1.37,v.jt>0||v.ok?'sankeup':'sanke',mul(S0,M([0,.36,z],PI,0,0,.8)),list)});room.look=0;
 if(!s.calm&&v.sp>3&&v.y<.1&&spr.length<46)for(const e of[-.42,.42])if(Math.random()<.75)spr.push([px0+e,.1,1.4,(Math.random()-.5)*2+e*2-go*3,1.4+Math.random()*1.8,v.sp*.55,.55]);
 spr=spr.filter(p=>{p[6]-=dt;p[0]+=p[3]*dt;p[1]+=p[4]*dt;p[2]+=p[5]*dt;p[4]-=7*dt;if(p[6]>0)px([p[0],p[1],p[2]],[.5,.56,.68].map(c=>c*p[6]*1.2),.1,.24);return p[6]>0});
 /* pahulje lete u susret */for(let i=0;i<(K.low?26:54);i++){const u=hs(i),z=-46+((D*1.1+(s.calm?0:T*3)+hs(i+90)*60)%60);px([(u-.5)*24+px0*.5,.6+hs(i+40)*9+Y(z)*.6,z],[.5,.56,.68],.1,.09+hs(i+7)*.08)}
 for(let i=0;i<60;i++){const a=(hs(i+200)-.5)*150-c1*20;px([a,-6+hs(i+300)*62,-110],[.85,.88,1].map(c=>c*(.35+.5*hs(i+5))),0,.35+hs(i+17)*.45)}px([-22-c1*20,36,-108],[.5,.55,.68],0,34);px([-22-c1*20,36,-107],[1.1,1.08,.95],0,8);
 const hit=max(0,s.zap||0),k=up?.62:.4,eye=[px0*k+(s.mx||0)*.25,(up?5:3.7)+v.y*.25,up?8.4:7.6],L=look(eye,[px0*k*.9,up?.9:1.1,-6]),as=w/h,n0=.5,f0=170,ox=(r.x+r.w/2)/w*2-1,oy=(1-(r.y+r.h/2)/h*2)*.5,VP=(K.post.eye=[n0,f0,t2*as,t2,ox,oy],mul)(new Float32Array([1/(t2*as),0,0,0,0,1/t2,0,0,-ox,-oy,-(f0+n0)/(f0-n0),-1,0,0,-2*f0*n0/(f0-n0),0]),L.m);
 px([px0,1.2+v.y,-1.6],[.7,.5,.2],0,1.9);const li=[[[px0,1.9+v.y,-3.4],[1,.76,.42],1.15,.07],[[px0,3.4,4.6],[.85,.9,1],.55,.05],[[px0,1.5,0],[1,.25,.12],hit*4,.12]];
 const near=list.filter(([,m])=>m[14]>-15&&abs(m[12])<11);paint(list,0,cv,VP,eye,cast(near,12,[-5,12,5]),li,s.calm?1.2:T,[.44,.5,.74],[.2,.25,.42],[[.05,.08,.18],20,.012]);
 flush(VP,cv.height/2/t2);return[]}
return{frame,PARTS:P}};
