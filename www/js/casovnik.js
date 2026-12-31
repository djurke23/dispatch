// Sat za Novu igru plus: gradska kula u malom, sa zupčanicima, klatnom, staklom i šest lampica za pravila.
// The New Game Plus clock: the town tower in miniature, with gears, a pendulum, glass and six lamps for the rules.
window.ClockOf=(K,Q,floor)=>{
const{gl,box,quad,pan,Pt,hex,M,mul,model,look,eyeOf,px,flush,WOOD,mt}=K,{tap,flat,paint,proj,cast,make,TN,blow,glaze,smoothL}=Q,R=window.RoundOf(K),{lz,lathe,ell}=R,{sin,cos,min,max,abs,PI,round,sqrt,hypot}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
const BR=mt(hex('#d9a441'),1),B2=mt(hex('#a8762c'),1),CO=mt(hex('#b0683f'),1),ST=mt(hex('#9aa1ad'),1),DB=mt(hex('#3a2a1c'),2),RED=mt(hex('#a81f10'),0),EN=mt(hex('#dfcb9c'),5),E2=mt(hex('#dcc797'),5),INK=mt(hex('#1f1a26'),2),TE=mt(hex('#2f7f86'),5),WA=mt(hex('#7a4a2c'),3),WD=mt(hex('#4a2a1a'),3),CR=mt(hex('#b99a6c'),8),BK=['#a5553c','#9a4a34','#b0623f','#8f4432'].map(h=>mt(hex(h),8)),LIT=[1,.74,.34];
/* sredina brojčanika u prostoru sata; RO je spoljna ivica prstena, RL krug na kom stoje lampice */
const CY=2.32,CZ=.84,RO=1.44,RL=1.175,RD=.93,LR=.2,LA=i=>PI/2-(i*60+30)*PI/180,LX=i=>[cos(LA(i))*RL,CY+sin(LA(i))*RL,CZ+.16];
/* izvučen oblik: tačke obrisa u ravni xy, od z0 do z1 */
const ext=(P,z0,z1,col,e=0)=>{const n=P.length,cx=P.reduce((a,p)=>a+p[0],0)/n,cy=P.reduce((a,p)=>a+p[1],0)/n,o=Pt(cx,cy,(z0+z1)/2);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];quad(Pt(...a,z0),Pt(...b,z0),Pt(...b,z1),Pt(...a,z1),col,e,o);quad(Pt(...a,z1),Pt(...b,z1),Pt(cx,cy,z1),Pt(cx,cy,z1),col,e,o)}},
 bar=(x,y,a,b,w,z0,z1,col,w2=w)=>{const l=hypot(a-x,b-y)||1,nx=-(b-y)/l,ny=(a-x)/l;ext([[x-nx*w,y-ny*w],[a-nx*w2,b-ny*w2],[a+nx*w2,b+ny*w2],[x+nx*w,y+ny*w]],z0,z1,col)},
 /* prsten u ravni xy, od poluprečnika a do b */
 ann=(a,b,z0,z1,col,n=72,e=0)=>{for(let i=0;i<n;i++){const u=i/n*TAU,v=(i+1)/n*TAU,p=(t,r,z)=>Pt(cos(t)*r,sin(t)*r,z),o=Pt(cos((u+v)/2)*(a+b)/2,sin((u+v)/2)*(a+b)/2,(z0+z1)/2);quad(p(u,a,z1),p(v,a,z1),p(v,b,z1),p(u,b,z1),col,e,o);quad(p(u,b,z0),p(v,b,z0),p(v,b,z1),p(u,b,z1),col,e,o);quad(p(u,a,z0),p(v,a,z0),p(v,a,z1),p(u,a,z1),col,e,o)}};
/* obruč bez poklopca: l je [poluprečnik, z] redom od pozadi, spolja, do napred */
const rim=(l,n,col)=>{const p=(i,j)=>{const a=i/n*TAU;return Pt(cos(a)*l[j][0],sin(a)*l[j][0],l[j][1])};for(let i=0;i<n;i++)for(let j=1;j<l.length;j++){const a=(i+.5)/n*TAU,m=RO-.12;quad(p(i,j-1),p(i+1,j-1),p(i+1,j),p(i,j),col,0,Pt(cos(a)*m,sin(a)*m,-.02))}};
/* zupčanik: venac, zupci, paoci i glavčina */
const gear=(r,n,col,sp=5)=>{const ri=r*.74;ann(ri,r*.9,0,.045,col,max(24,n*2));for(let i=0;i<n;i++){const a=i/n*TAU,w=TAU/n*.3,p=(t,q)=>[cos(t)*q,sin(t)*q];ext([p(a-w,r*.88),p(a+w,r*.88),p(a+w*.55,r*1.06),p(a-w*.55,r*1.06)],0,.045,col)}for(let i=0;i<sp;i++){const a=i/sp*TAU;bar(cos(a)*r*.12,sin(a)*r*.12,cos(a)*ri*1.03,sin(a)*ri*1.03,r*.075,.006,.038,col,r*.05)}lz(0,0,0,[[r*.24,0],[r*.24,.05],[r*.1,.07]],20,col)};
/* rimski broj, visok h, sa kratkim crtama gore i dole */
const ROM=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'],roman=(s,h=.17)=>{const W={I:.052,V:.115,X:.118},tw=[...s].reduce((a,c)=>a+W[c],0);let x=-tw/2;for(const c of s){const w=W[c],m=x+w/2,t=h/2,a=w*.33;if(c=='I')bar(m,-t,m,t,.0125,0,.03,INK);else if(c=='V'){bar(m-a,t,m,-t,.015,0,.03,INK);bar(m+a,t,m,-t,.007,0,.029,INK)}else{bar(m-a,t,m+a,-t,.015,0,.03,INK);bar(m+a,t,m-a,-t,.007,0,.029,INK)}x+=w}for(const y of[-h/2,h/2])bar(-tw/2+.004,y,tw/2-.004,y,.007,0,.028,INK)};
const dome=(r,h,n=7)=>Array.from({length:n+1},(_,i)=>{const a=i/n*PI/2;return[max(.001,cos(a)*r),sin(a)*h]});
const PARTS={
 /* kula: stepenasto postolje, zidovi od cigle, venac i krov; prsten sata je ispred nje */
 kula(){tap(0,0,0,3.3,.14,1.9,3.2,1.8,WD);tap(0,.14,0,3.0,.13,1.66,2.9,1.56,WA);box(0,.27,0,2.84,.035,1.5,BR);
  for(let j=0;j<18;j++)for(let i=0;i<7;i++){const y=.31+j*.187,o=j%2?.17:0,x=-1.02+i*.34+o;if(x>1.12)continue;const x0=max(-1.14,x-.165),x1=min(1.14,x+.165);box((x0+x1)/2,y,0,x1-x0,.176,1.16,BK[(i*7+j*5)%4])}box(0,.31,0,2.24,3.36,1.12,CR);
  for(const s of[-1,1])for(let j=0;j<9;j++)box(s*1.16,.31+j*.374,0,j%2?.2:.27,.355,1.24,CR);
  tap(0,3.66,0,2.62,.1,1.42,2.8,1.56,CR);tap(0,3.76,0,2.8,.08,1.56,2.86,1.62,CR);box(0,3.84,0,2.9,.03,1.66,BR);
  /* krov u dva preloma, sa redovima crepa */const F=[[2.96,1.72],[2.3,1.34],[1.62,.98],[1.0,.64],[.42,.32],[.12,.12]];for(let i=1;i<F.length;i++)tap(0,3.86+(i-1)*.27,0,F[i-1][0],.275,F[i-1][1],F[i][0]+.05,F[i][1]+.05,i%2?TE:mt(hex('#286d74'),5));
  /* prozorčić na krovu */box(0,3.92,.7,.5,.4,.3,CR);ext([[-.15,3.98],[.15,3.98],[.15,4.25],[-.15,4.25]],.84,.862,LIT,1.5);box(0,3.98,.868,.022,.27,.02,WD);box(0,4.1,.868,.3,.022,.02,WD);tap(0,4.31,.68,.62,.16,.42,.08,.36,TE);
  lathe(0,5.2,0,[[.07,0],[.045,.06],[.09,.13],[.09,.17],[.03,.24],[.02,.34]],16,BR);
  /* nosači ispod prstena i ukras sa strane */for(const s of[-1,1]){R.rope(smoothL([[s*1.28,.34,.55],[s*1.36,.62,.76],[s*1.16,.86,.84],[s*1.02,1.04,.8]],6),.055,BR,10);ell(s*1.28,.36,.6,.1,.075,.1,BR)}},
 mesec(){const n=26,m=10,p=(i,j)=>{const u=i/n*2-1,a=u*2.15,r=.003+.05*sqrt(max(0,1-u*u))**1.5,b=j/m*TAU,q=.17+cos(b)*r;return Pt(cos(a)*q,sin(a)*q,sin(b)*r)};for(let i=0;i<n;i++){const a=((i+.5)/n*2-1)*2.15,o=Pt(cos(a)*.17,sin(a)*.17,0);for(let j=0;j<m;j++)quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),[1,.82,.42],.9,o)}},
 /* niša sa klatnom u podnožju */
 nisa(){ext([[-.42,.36],[.42,.36],[.42,.78],[.3,.92],[-.3,.92],[-.42,.78]],.57,.6,BR);ext([[-.37,.4],[.37,.4],[.37,.77],[.27,.88],[-.27,.88],[-.37,.77]],.58,.612,hex('#2a1710'),.02);pan(0,.62,.616,.62,.36,0,[.9,.42,.14],.42)},
 klatno(){bar(0,0,0,-.3,.011,-.01,.01,BR);lz(0,-.36,-.025,[[.095,0],[.11,.02],[.095,.045],[.03,.055]],26,BR)},
 /* drveni prsten sa mesinganim ivicama */
 prsten(){rim([[1.2,-.16],[RO-.02,-.12],[RO,-.06],[RO,.05],[RO-.012,.085],[RO-.04,.1]],84,BR);ann(RD+.03,RO-.03,.02,.1,WA,84);ann(RO-.075,RO-.028,.09,.125,BR,84);
  for(let i=0;i<84;i++){const a=i/84*TAU;if(i%2)ell(cos(a)*(RO-.052),sin(a)*(RO-.052),.126,.011,.011,.008,BR,0,2,6)}
  /* rub oko brojčanika, zaobljen */const n=84,m=9,p=(i,j)=>{const a=i/n*TAU,b=j/m*PI*1.1-.16,q=RD+.035+cos(b)*.05;return Pt(cos(a)*q,sin(a)*q,.07+sin(b)*.075)};for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,o=Pt(cos(a)*(RD+.035),sin(a)*(RD+.035),.05);for(let j=0;j<m;j++)quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),BR,0,o)}
  /* zlatni listići između lampica */for(let i=0;i<6;i++){const a=PI/2-i*PI/3;for(const s of[-1,1]){const t=a+s*.1;ext([[cos(a)*(RL-.02),sin(a)*(RL-.02)],[cos(t)*(RL+.05),sin(t)*(RL+.05)],[cos(a+s*.21)*RL,sin(a+s*.21)*RL],[cos(t)*(RL-.05),sin(t)*(RL-.05)]],.1,.116,BR)}lz(cos(a)*RL,sin(a)*RL,.1,[[.034,0],[.034,.016],[.018,.03]],14,BR)}},
 /* emajl sa otvorom, kroz koji se vide zupčanici */
 lice(){ann(.5,RD,-.02,.03,EN,84);ann(.47,.52,-.02,.05,BR,64);ann(.605,.613,.03,.034,B2,72);ann(.845,.853,.03,.034,B2,84);ann(.001,.6,-.16,-.15,mt(hex('#3a2414'),2),48);
  for(let i=0;i<60;i++){const a=i/60*TAU,q=i%5?0:1;bar(cos(a)*(q?.862:.872),sin(a)*(q?.862:.872),cos(a)*.905,sin(a)*.905,q?.012:.004,.03,.037,INK)}for(let i=0;i<12;i++){const a=i/12*TAU+PI/12;lz(cos(a)*.555,sin(a)*.555,.03,[[.012,0],[.006,.012]],8,B2)}},
 z0(){gear(.34,28,BR,6)},z1(){gear(.2,16,CO,5)},z2(){gear(.15,12,ST,4)},z3(){gear(.24,20,B2,5)},
 /* kazaljke: velika ima mesinganu kuglu za koju se vuče */
 velika(){bar(0,-.2,0,.05,.034,0,.03,RED,.026);lz(0,-.21,0,[[.05,0],[.05,.03],[.03,.036]],18,RED);bar(0,.05,0,.4,.026,0,.03,RED,.034);ext([[0,.36],[.062,.47],[.034,.56],[0,.6],[-.034,.56],[-.062,.47]],0,.034,RED);bar(0,.55,0,.72,.02,0,.03,RED,.012);lz(0,.72,-.01,[[.075,0],[.09,.02],[.09,.045]],24,DB);ell(0,.72,.05,.082,.082,.075,BR,0,2,22)},
 mala(){bar(0,-.12,0,.26,.03,0,.026,INK,.022);ext([[0,.24],[.075,.33],[.04,.42],[0,.52],[-.04,.42],[-.075,.33]],0,.03,INK);lz(0,.335,.028,[[.02,0],[.012,.01]],12,BR)},
 kapa(){lz(0,0,0,[[.085,0],[.085,.03],[.06,.055],[.05,.075],[.012,.09]],26,BR);bar(-.032,0,.032,0,.007,.088,.093,DB)},
 crta(){bar(0,-.022,0,.022,.021,0,.014,[1,.28,.1],.021)},crtaS(){ext([[-.021,-.022],[.021,-.022],[.021,.022],[-.021,.022]],0,.014,[1,.3,.1],1.7)},
 /* ležište lampice, ugašena i upaljena sijalica */
 grlo(){lz(0,0,-.07,[[LR+.045,0],[LR+.05,.05],[LR+.03,.085],[LR-.005,.095]],30,BR);lz(0,0,0,[[LR-.01,0],[LR-.01,.03]],24,DB)},
 lamp0(){lz(0,0,.02,dome(LR-.015,.09).map(([r,y])=>[r,y]),26,hex('#3d2f2b'))},lamp1(){lz(0,0,.02,dome(LR-.015,.09),26,[1,.24,.02],1.3)},
 /* mala verzija za sto nema ležišta sa natpisima, samo sijalice */
 zvono(){lathe(0,0,0,[[.2,0],[.215,.02],[.17,.07],[.14,.17],[.12,.24],[.07,.3],[.02,.32]],26,BR);ell(0,-.01,0,.045,.045,.045,DB);bar(0,.3,0,.4,.02,-.02,.02,DB)}};
for(let i=0;i<12;i++)PARTS['r'+i]=()=>roman(ROM[i]);
const MS={},part=k=>MS[k]??=make(PARTS[k]);let T=0,ga=0,lastA=0,lag=0,on=[0,0,0,0,0,0],cover=null,bulb=null,cells=null;
const at=(B,p)=>[0,1,2].map(j=>B[j]*p[0]+B[4+j]*p[1]+B[8+j]*p[2]+B[12+j]);
/* ceo sat: B gde stoji, s.a koliko je kazaljka vraćena u stepenima, s.on koje lampice gore, s.fin od 0 do 1 kad krug počne */
function put(t,dt,s,B,list,panes,glow){const P=(k,m)=>list.push([part(k),mul(B,m)]),f=s.fin||0,a=s.a||0;
 /* zupčanici idu tiho napred, a unazad brzo za prstom */const da=a-lastA;lastA=a;if(dt){lag=mix(lag,da/dt/57.3,1-Math.exp(-dt*9));ga+=dt*(s.calm?0:.35)-da/57.3*1.6-f*dt*16}
 P('kula',M([0,0,0]));P('mesec',M([0,5.68,0],s.calm?0:sin(t*.6)*.5));P('nisa',M([0,0,0]));P('klatno',M([0,.98,.65],0,0,s.calm?0:sin(t*3.1-ga*.2)*.42));
 const C=[0,CY,CZ];P('prsten',M(C));P('lice',M([0,CY,CZ+.04]));
 for(const[k,x,y,z,q]of[['z3',-.2,-.17,-.1,-1.42],['z1',.28,.2,-.09,-1.7],['z2',-.31,.235,-.07,2.3],['z1',.24,-.29,-.07,1.7],['z0',0,0,-.05,1]])P(k,M([x,CY+y,CZ+z],0,0,ga*q));
 for(let i=0;i<12;i++){const w=-i*TAU/12,u=max(0,min(1,(f-.12-((12-i)%12)*.035)*2.1)),e=u*u;/* kad se vreme vrati, brojevi se otkinu jedan po jedan */P('r'+i,M([-sin(w)*(.735+e*2.4),CY+cos(w)*(.735+e*2.4)+e*.4,CZ+.075+e*4.2],e*(i%2?4:-4),e*3,w+e*(i%3-1)*3))}
 const N=round(a/6);for(let i=1;i<=N;i++){const w=i*TAU/60;P('crtaS',M([-sin(w)*.565,CY+cos(w)*.565,CZ+.075],0,0,w))}
 const wm=a/57.2958+(s.wob||0)+f*f*26,wh=PI/3+a/57.2958/12+f*f*2.2;P('mala',M([0,CY,CZ+.115],0,0,wh));P('velika',M([0,CY,CZ+.155],0,0,wm));P('kapa',M([0,CY,CZ+.18]));
 for(let i=0;i<6;i++){const p=LX(i);on[i]=s.calm?+!!s.on[i]:mix(on[i],s.on[i]?1:0,dt?1-Math.exp(-dt*12):1);const k=1+(on[i]>.02&&on[i]<.98?sin(on[i]*PI)*.18:0);P('grlo',M(p));P(s.on[i]||f>.3?'lamp1':'lamp0',M(p,0,0,0,k));panes.push([bulb??=blow(dome(LR+.008,.135,8),30),mul(B,M(p,0,PI/2))]);if(s.on[i]||f>.3)glow.push([at(B,[p[0],p[1],p[2]+.12]),.3+.07*sin(t*2.3+i*2)])}
 panes.push([cover??=blow(dome(RD-.005,.2,12),64),mul(B,M([0,CY,CZ+.1],0,PI/2))])}
/* ceo ekran: s.rect gde staje, a cells su mesta lampica i sredina brojčanika u pikselima, da dugmad stoje tačno preko njih */
let shine=0;function frame(dt,s,w,h,cv){T+=dt;const t=s.calm?1.3:T,r=s.rect,f=s.fin||0,q=h/(2*TN);
 /* prsten mora da bude dovoljno velik za prst, pa krov i postolje na malom ekranu slobodno izađu iz kadra */const full=5.95,D=min(r.w*.93,max(r.h*2*RO/full,min(r.h*.97,r.w*.93,s.min||290))),d=2*(RO+.06)*q/D*(1-f*f*.55),vis=r.h/D*2*RO,cy=vis>full?full/2-.05:mix(CY-.02,2.9,max(0,min(1,(vis-3)/(full-3)))),c={x:0,y:cy,z:0,d,p:.1,a:s.calm?0:sin(t*.31)*.075},eye=eyeOf(c),L=look(eye,[0,mix(cy,CY,f*f),0]),ox=(r.x+r.w/2)/w*2-1,oy=1-(r.y+r.h/2)/h*2,VP=proj(L,w/h,ox,oy);
 const list=[[part('ploca'),model([0,0,-3.4],0)]],panes=[],glow=[],B=M([0,0,0],s.calm?0:sin(t*.23+1)*.05);put(t,dt,{...s,wob:s.calm||s.a||f||s.run?0:.34*max(0,sin(t*1.9))*(sin(t*1.9/4)>.55?1:0)},B,list,panes,glow);
 const n=s.on.filter(Boolean).length;shine=mix(shine,n/6,1-Math.exp(-dt*6));const sh=cast(list.slice(1),6.5,[-5,11,9]);
 paint(list,0,cv,VP,eye,sh,[[[2.6,4.6,5],[1,.84,.6],2.3+f*5,.045],[[-3.6,3,2.4],[.42,.6,1],2.3,.07],[[0,CY,3.6],[1,.86,.66],.7+shine*.3,.12],[[0,CY,CZ-.02],[1,.55,.2],.8+f*3,1.6],[[0,.7,1.5],[1,.6,.3],.9,.5],[[0,CY,2],[1,.55,.18],shine*1.2,.16]],t,[.72,.68,.7],[.2,.2,.3]);
 glaze(panes,VP,eye);for(const[p,k]of glow)px(p,[1*k,.55*k,.16*k],0,1.05);
 if(f>0){const k=f*f;px([0,CY,CZ+.4],[k*1.5,k*1.1,k*.6],0,1+k*7);if(!s.calm)for(let i=0;i<26;i++){const a=i*2.4-f*5,u=(f*1.7+i/26)%1,rr=1.6-u*1.4;px([cos(a)*rr,CY+sin(a)*rr,CZ+.3+u*.6],[1,.7,.3].map(v=>v*(1-u)),0,.12)}}
 else if(!s.calm)for(let i=0;i<9;i++){const u=(t*.05+i/9)%1,a=.22*sin(u*PI);px([sin(i*5.1+t*.2)*1.9,.4+u*4.6,1.1+cos(i*3.3)*.5],[a,a*.8,a*.5],0,.05)}
 flush(VP,cv.height/2/TN);
 const pj=p=>{const[x,y,z]=at(B,p),o=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];return[((VP[0]*x+VP[4]*y+VP[8]*z+VP[12])/o*.5+.5)*w,(.5-(VP[1]*x+VP[5]*y+VP[9]*z+VP[13])/o*.5)*h]},m=pj([0,CY,CZ+.1]),e=pj([RO,CY,CZ+.1]);
 return cells={c:m,r:hypot(e[0]-m[0],e[1]-m[1]),l:[0,1,2,3,4,5].map(i=>{const p=LX(i);return pj([p[0],p[1],p[2]+.1])})}}
PARTS.ploca=floor;
return{frame,put,PARTS,get cells(){return cells}}};
