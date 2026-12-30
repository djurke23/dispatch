// Naprave za mini-igre u 3D-u: razvodni ormar sa relejima, lavirint u zidu i terenski radio. Samo slika, pravila su u game.js i tactics.js.
// The mini-game devices in 3D: a switch cabinet with relays, the maze in the wall and the field radio. Only the picture; the rules live in game.js and tactics.js.
window.GadgetOf=(K,Q)=>{
const{gl,own,mesh,box,cone,blob,quad,disc,pan,Pt,hex,M,mul,look,eyeOf,px,ft,flush,WOOD,INK}=K,{tap,cyl,paint,proj,cast,make,TN}=Q,{sin,cos,min,max,abs,PI,floor,hypot}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
const LIT=[1,.8,.34],LT=[1,.58,.13],HOT=[1,.16,.06],GO=[.2,.9,.28],BR=hex('#d9a441'),BD=hex('#9a6f28'),DK=hex('#1d2130'),ST=hex('#8b93a3'),SD=hex('#5b6373'),CR=hex('#f0e2c0'),RED=hex('#c23b2c'),RD=hex('#7a2318'),CU=hex('#a8623a'),BK=hex('#38302f'),BK2=hex('#4a3f3c'),TE=hex('#2f6f78'),TD=hex('#1f4d55'),OL=hex('#6d7a4c'),OD=hex('#4d5836');
/* valjak čija je osa ka igraču, i šipka u ravni table */
const zcyl=(x,y,z,r,h,n,col,e=0,r2=r)=>{const o=Pt(x,y,z+h/2),p=(i,q,d)=>Pt(x+cos(i/n*TAU)*q,y+sin(i/n*TAU)*q,z+d);for(let i=0;i<n;i++){quad(p(i,r,0),p(i+1,r,0),p(i+1,r2,h),p(i,r2,h),col,e,o);quad(p(i,r2,h),p(i+1,r2,h),Pt(x,y,z+h),Pt(x,y,z+h),col,e,o)}};
const rod=(ax,ay,bx,by,z,r,col,e=0,n=6)=>{const L=hypot(bx-ax,by-ay)||1,ux=-(by-ay)/L,uy=(bx-ax)/L,o=Pt((ax+bx)/2,(ay+by)/2,z),p=(i,X,Y)=>{const a=i/n*TAU;return Pt(X+ux*cos(a)*r,Y+uy*cos(a)*r,z+sin(a)*r)};for(let i=0;i<n;i++)quad(p(i,ax,ay),p(i+1,ax,ay),p(i+1,bx,by),p(i,bx,by),col,e,o)};
const DIR=[[0,1],[1,0],[0,-1],[-1,0]],screw=(x,y,z)=>{zcyl(x,y,z,.06,.04,8,BR);box(x,y-.01,z+.045,.08,.02,.01,BD)};
const pipes=(t,col,e)=>{for(let i=0;i<4;i++)if(t>>i&1){const[a,b]=DIR[i];rod(a*.05,b*.05,a*.5,b*.5,.2,.085,col,e);if(!e)zcyl(a*.36,b*.36,.1,.13,.12,8,BD)}blob(0,0,.22,.13,.26,8,col,e)};
/* ---------- delovi / parts ---------- */
const PARTS={
 tile(){box(0,-.47,0,.94,.94,.1,hex('#2c3a5e'));box(0,-.43,.05,.86,.86,.05,hex('#22304f'));for(const x of[-.4,.4])for(const y of[-.4,.4])zcyl(x,y,.07,.03,.03,6,ST)},
 knob(){zcyl(0,0,.06,.45,.08,20,BK2,0,.42);zcyl(0,0,.12,.4,.03,20,BK)},
 alarm(){zcyl(0,0,.06,.45,.08,20,RED,0,.42);zcyl(0,0,.12,.4,.03,20,RD)},
 lock(){zcyl(0,0,.06,.46,.1,20,BR,0,.43);zcyl(0,0,.14,.39,.03,20,BK)},
 bell(){blob(0,0,.3,.12,.22,8,RED)},bellOn(){blob(0,0,.3,.13,.24,8,HOT,2.4)},
 bulbOff(){blob(0,.05,.34,.3,.62,12,hex('#9fb0c8'));zcyl(0,-.02,-.05,.2,.3,10,BR)},bulbOn(){blob(0,.05,.34,.32,.66,12,[1,.7,.26],2.6);zcyl(0,-.02,-.05,.2,.3,10,BR)},
 needle(){box(0,0,0,.035,.5,.02,RED);zcyl(0,0,-.02,.06,.06,10,BR)},
 lever(){box(0,0,0,.1,.62,.1,ST);blob(0,.68,0,.13,.24,8,RED)},
 /* lavirint */
 fuse(){for(const s of[-1,1])rod(s*.16,0,s*.3,0,0,.13,BR,0,8);rod(-.17,0,.17,0,0,.095,[1,.9,.62],1.7,8)},
 flip(){box(0,.02,0,.74,.05,.74,hex('#4b2596'));for(const s of[-1,1]){box(s*-.03,.075,s*.15,.4,.02,.08,[.86,.7,1],2);for(const q of[-1,1])quad(Pt(s*.3,.09,s*.15),Pt(s*.12,.09,s*.15+q*.17),Pt(s*.17,.09,s*.15),Pt(s*.17,.09,s*.15),[.86,.7,1],2,null,1)}},
 spark(){blob(0,0,0,.2,.4,10,[1,.95,.7],2.8)},
 bugB(){blob(0,.2,0,.26,.3,9,RED);blob(0,.2,.24,.15,.22,8,INK);box(0,.33,-.02,.03,.03,.4,INK);for(const x of[-.12,.12])blob(x,.3,-.02,.05,.08,6,INK);for(const x of[-.08,.08])blob(x,.26,.35,.045,.08,6,[1,.85,.3],2)},
 leg(){rod(0,.0,.26,.1,0,.03,INK,0,5);rod(.26,.1,.36,-.14,0,.025,INK,0,5)},
 goal0(){cyl(0,0,0,.36,.1,14,BR);cyl(0,.1,0,.2,.14,10,BD);blob(0,.42,0,.22,.44,10,[.75,.16,.1])},goal1(){cyl(0,0,0,.36,.1,14,BR);cyl(0,.1,0,.2,.14,10,BD);blob(0,.42,0,.24,.48,10,GO,2.2)},goal2(){cyl(0,0,0,.36,.1,14,BR);cyl(0,.1,0,.2,.14,10,BD);blob(0,.44,0,.3,.58,10,[1,.7,.26],2.8)},
 /* radio */
 radio(){const g=OL,d=OD;box(0,-2.25,-.5,5.3,4.55,1.1,g);for(const y of[-2.3,2.2])box(0,y,-.48,5.44,.16,1.2,d);for(const x of[-2.62,2.62])box(x,-2.2,-.48,.14,4.45,1.2,d);for(const x of[-2.42,2.42])for(const y of[-2,2.02])screw(x,y,.06);
  /* ekran */box(-.35,.34,.02,3.9,1.66,.14,BD);box(-.35,.4,.05,3.76,1.54,.14,DK);box(-.35,.46,.09,3.64,1.42,.12,hex('#071a1c'));for(let i=0;i<7;i++)box(-1.85+i*.5,.46,.151,.012,1.42,.004,hex('#1d5a50'));for(let i=0;i<4;i++)box(-.35,.62+i*.36,.151,3.64,.012,.004,hex('#1d5a50'));
  /* skala */box(-.35,-.36,.03,3.9,.44,.1,CR);for(let i=0;i<=20;i++)box(-2.1+i*.175,-.33,.085,.022,i%5?.14:.26,.01,INK);
  /* zvučnik i ploče */for(let i=0;i<6;i++)box(-1.75,-1.92+i*.21,.04,1.2,.1,.06,DK);box(1.98,-.36,.03,.86,2.34,.08,d);for(let i=0;i<5;i++)zcyl(1.98,-.1+i*.42,.06,.13,.05,10,DK);
  zcyl(.25,-1.32,.02,.9,.06,26,d);for(let i=0;i<=16;i++){const a=(-.75+i/16*1.5)*PI+PI/2;box(.25+cos(a)*.82,-1.33+sin(a)*.82,.09,.04,.04,.01,CR)}zcyl(1.98,-1.35,.04,.3,.18,14,BK2);zcyl(1.98,-1.35,.2,.22,.04,14,BR);
  /* ručka i nožice */for(const x of[-1.5,1.5])box(x,2.34,-.5,.14,.34,.2,DK);box(0,2.62,-.5,3.14,.14,.22,hex('#6a4a34'));for(const x of[-2,2])box(x,-2.46,-.3,.5,.2,.9,DK)},
 dial(){zcyl(0,0,.06,.62,.22,24,BK2,0,.56);for(let i=0;i<24;i++){const a=i/24*TAU;box(cos(a)*.6,sin(a)*.6-.025,.17,.05,.05,.18,BK)}zcyl(0,0,.27,.44,.04,20,BR);zcyl(0,0,.3,.36,.03,20,BK);box(0,.16,.33,.07,.24,.03,CR)},
 hand(){box(0,-.4,.12,.05,.52,.04,RED)},led(){zcyl(0,0,.08,.1,.08,10,hex('#33402f'))},ledOn(){zcyl(0,0,.08,.1,.09,10,GO,2.3)},ledMid(){zcyl(0,0,.08,.1,.09,10,LIT,2.3)},
 mast(){rod(0,0,0,1.5,0,.05,ST);rod(0,1.4,0,2.7,0,.028,ST);blob(0,2.75,0,.08,.16,8,RED)}};
/* cevi: po jedan deo za svaki oblik, hladan i pod strujom */
for(const t of[3,5,6,7,9,10,11,12,13,14,15]){PARTS['p'+t]=()=>pipes(t,CU,0);PARTS['P'+t]=()=>pipes(t,LT,2.2)}
/* kućište ormara zavisi od broja redova i od toga gde struja ulazi i izlazi */
const cab=(H,a,b)=>()=>{const h=H/2+.24,g=TE,d=TD,Y=i=>(H-1)/2-i;box(0,-h-.62,-.5,6.9,2*h+2.02,.4,d);box(0,-h,-.24,5.5,2*h,.2,hex('#141b2e'));for(const s of[-1,1]){box(s*2.72,-h,-.2,.24,2*h,.4,g);box(0,s*h-.12,-.2,5.68,.24,.4,g);box(s*3.4,-h-.62,-.3,.2,2*h+2.02,.7,g)}box(0,-h-.72,-.3,7,.2,.7,g);box(0,h+1.32,-.3,7,.2,.7,g);
 for(const x of[-3.12,3.12])for(const y of[-h-.4,h+1.1])screw(x,y,-.08);
 /* merač vremena, zvono i pločica */box(-1.72,h+.24,-.14,1.9,.94,.16,BD);box(-1.72,h+.3,-.1,1.76,.82,.16,CR);for(let i=0;i<=8;i++){const q=PI*(.85-i/8*.7);box(-1.72+cos(q)*.58,h+.4+sin(q)*.58,-.01,i%4?.03:.05,i%4?.08:.14,.01,i<2?RED:INK)}
 box(.95,h+.36,-.14,2.6,.66,.1,hex('#e2b53c'));for(let i=0;i<7;i++)box(-.12+i*.36,h+.36,-.08,.14,.66,.01,INK);box(.95,h+.48,-.07,1.5,.42,.02,CR);{const x=.95,y=h+.69,z=-.045,q=(u,v)=>Pt(x+u,y+v,z);quad(q(-.02,.17),q(.1,.17),q(.02,.02),q(-.12,.0),RED,0,null);quad(q(0,.03),q(.12,.03),q(-.06,-.18),q(-.06,-.18),RED,0,null)}
 for(let i=0;i<5;i++)box(-1.2+i*.6,-h-.5,-.16,.34,.3,.14,i==2?RED:CR);
 /* dovod i sijalica */rod(-3.9,Y(a),-2.44,Y(a),.12,.13,BK);for(let i=0;i<3;i++)zcyl(-2.98+i*.17,Y(a),0,.2,.24,10,CR);rod(2.44,Y(b),2.9,Y(b),.12,.1,BR)};
const live=(H,a,b,w)=>()=>{const Y=i=>(H-1)/2-i;if(w)rod(2.42,Y(b),2.92,Y(b),.13,.115,LT,2.2);else rod(-2.72,Y(a),-2.42,Y(a),.14,.14,LT,2.2)};
const MW=7,MX=p=>p%MW-3,MZ=p=>(p/MW|0)-3;
/* zidovi lavirinta iz maske otvorenih strana */
const walls=m=>()=>{const w=hex('#6f95dc'),c=hex('#a9c6f5'),W=(x,z,a,b)=>{box(x,0,z,a,.4,b,w);box(x,.4,z,a+.03,.05,b+.03,c)};box(0,-.3,0,7.5,.3,7.5,hex('#10262e'));for(const s of[-1,1]){box(s*3.72,-.34,0,.26,.86,7.7,WOOD);box(0,-.34,s*3.72,7.7,.86,.26,WOOD);for(const q of[-1,1]){cyl(s*3.72,.52,q*3.72,.11,.05,8,BR)}}
 for(let p=0;p<m.length;p++){const x=MX(p),z=MZ(p);if(!(m[p]&1))W(x,z-.5,1.1,.1);if(!(m[p]&8))W(x-.5,z,.1,1.1);if(p%MW==MW-1&&!(m[p]&2))W(x+.5,z,.1,1.1);if(p>=m.length-MW&&!(m[p]&4))W(x,z+.5,1.1,.1);
  box(x,0,z,.09,.012,.09,hex('#2f6a68'));for(const[d,a,b]of[[2,.5,0],[4,0,.5]])if(m[p]&d)box(x+a,0,z+b,a?.8:.05,.01,b?.8:.05,hex('#1f4a4c'))}};
const MS={},part=k=>MS[k]??=make(PARTS[k]),built={},form=(slot,key,f)=>{const b=built[slot];if(b?.key==key)return b.q;const q=make(f);built[slot]={key,q};return q};
const sled=K.room&&window.SledOf?.(K,Q),dive=K.room&&window.DiveOf?.(K,Q);
let T=0,lx=0,ly=0,ang=[],lift=[],who=null,sp=null,bg=null,ba=0,ga=0,won=0;
/* s: v je stanje igre (V), rect prozor, zap 0..1, kind wires|maze|radio. Vraća ćelije releja u pikselima. */
function frame(dt,s,w,h,cv){if(s.kind=='sled')return sled.frame(dt,s,w,h,cv);if(s.kind=='dive')return dive.frame(dt,s,w,h,cv);T+=dt;const v=s.v,t=s.calm?1.2:T,r=s.rect,q=h/(2*TN),e=1-Math.exp(-dt*16),id=v.id+s.kind+(v.m?.length||0)+(v.goal??'')+v.from+'_'+v.to;if(id!=who){who=id;ang=[];lift=[];sp=bg=null;ga=1;won=0}
 won=v.ok?min(1,won+dt*2):0;lx+=((s.mx||0)-lx)*(1-Math.exp(-dt*3));ly+=((s.my||0)-ly)*(1-Math.exp(-dt*3));const sw=s.calm?0:1,zap=s.zap||0,list=[],cells=[];let bw,bh,c,li,VP,eye;
 const cam=(b,o,p,a,y=0,z=0)=>{bw=b;bh=o;const d=max(bh*q/r.h,bw*q/r.w)+.6;c={x:0,y,z,d,p,a};eye=eyeOf(c);const L=look(eye,[0,y,z]);VP=proj(L,w/h,(r.x+r.w/2)/w*2-1,1-(r.y+r.h/2)/h*2)};
 const to=(x,y,z)=>{const m=VP,W=m[3]*x+m[7]*y+m[11]*z+m[15];return[((m[0]*x+m[4]*y+m[8]*z+m[12])/W*.5+.5)*w,(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/W*.5)*h]};
 const jag=(a,b,col,n,amp,al)=>{let p=a;for(let i=1;i<=n;i++){const u=i/n,k=i<n?amp:0,o=[0,1,2].map(j=>mix(a[j],b[j],u)+(Math.random()-.5)*k);ft([[p[0],p[1]-.02,p[2]],col,al],[[p[0],p[1]+.02,p[2]],col,al],[o,col,al]);p=o}};
 if(s.kind=='wires'){const H=v.H,Y=i=>(H-1)/2-i,hh=H/2+.24;cam(6.75,2*hh+2.1,.05+ly*-.08,sw*sin(t*.3)*.03+lx*.12,.35);
  list.push([form('cab','c'+H+v.from+v.to,cab(H,v.from,v.to)),M([0,0,0])],[form('in','i'+H+v.from,live(H,v.from,v.to,0)),M([0,0,0])]);
  v.b.forEach((p,i)=>{const x=i%5-2,y=Y(i/5|0),g=p.r*PI/2;if(ang[i]==null)ang[i]=g;const mv=g-ang[i];ang[i]+=mv*(s.calm?1:e);const up=min(1,abs(mv)*1.4)*.22,z=-.04+up;list.push([part('tile'),M([x,y,-.1])],[part(p.lock?'lock':p.a?'alarm':'knob'),M([x,y,z],0,0,-ang[i])],[part((p.on?'P':'p')+p.t),M([x,y,z],0,0,-ang[i])]);if(p.a)list.push([part(p.on||zap>.1&&sin(T*40)>0?'bellOn':'bell'),M([x,y,z])]);
   const a=to(x-.48,y+.48,0),b=to(x+.48,y-.48,0);cells.push([a[0],a[1],b[0]-a[0],b[1]-a[1]]);
   if(p.on){px([x,y,.3],LIT.map(k=>k*.22),0,.8);if(sw)for(let d=0;d<4;d++)if(p.t>>d&1){const u=(t*1.9+i*.37+d*.25)%1,k=((d+p.r)%4),[dx,dy]=DIR[k],f=k==3||k==1&&0?1-u:u;px([x+dx*f*.5,y+dy*f*.5,.32],[1,.95,.7].map(n=>n*sin(u*PI)),0,.13)}}});
  const y=Y(v.to);list.push([part(v.ok?'bulbOn':'bulbOff'),M([3.02,y,.0],0,0,0,1+won*.12*(1+sin(T*20)*.1))]);if(v.ok){list.push([form('out','o'+H+v.to,live(H,v.from,v.to,1)),M([0,0,0])]);px([3.02,y+.05,.7],[1,.75,.32].map(n=>n*(.5+.5*won)),0,4.6);if(sw)for(let i=0;i<12;i++){const u=(T*.9+i/12)%1,a=i*2.4;px([3.02+cos(a)*u*1.5,y+sin(a)*u*1.5,.6],LIT.map(n=>n*(1-u)),0,.16)}}
  px([-2.62,Y(v.from),.3],LIT.map(n=>n*(.4+.15*sin(t*9))),0,.9);
  const left=v.end?ga:max(0,v.left/v.T);ga+=(left-ga)*(s.slow?1:1-Math.exp(-dt*6));list.push([part('needle'),M([-1.72,hh+.42,.02],0,0,(ga-.5)*-1.9*.9+(ga<.25&&sw?sin(T*30)*.03:0))]);
  if(zap>0){for(let i=0;i<5;i++)jag([-2.6+Math.random()*5.2,-hh+.2,.5],[-2.6+Math.random()*5.2,hh-.2,.5],[1,.45,.3],9,.5,zap)}
  li=[[[-3,Y(v.from)+.4,1.8],[1,.72,.34],1.5,.3],[[3.02,y+.1,1.3],[1,.8,.42],v.ok?6:.25,.12],[[0,3,5],[.9,.92,1],2.1,.045],[[-4,1,4],[1,.76,.5],1.3,.06],[[0,0,2.4],[1,.25,.12],zap*7,.1]];
  paint(list,0,cv,VP,eye,cast(list,5.4,[-4,8,11]),li,t,[.62,.6,.66],[.2,.21,.3])}
 else if(s.kind=='maze'){cam(7.9,7.6,1.06+ly*-.1,sw*sin(t*.27)*.05+lx*.16,0,.1);const rev=v.rev>0,open=v.got.length==v.key.length;
  list.push([form('maze',v.m.join(),walls(v.m)),M([0,0,0])]);v.flip.forEach((p,i)=>{const a=.5+.5*sin(t*3+i);list.push([part('flip'),M([MX(p),0,MZ(p)])]);px([MX(p),.2,MZ(p)],[.5*a+.15,.2*a+.06,.9*a+.2].map(n=>n*.4),0,1.3)});
  v.key.forEach((p,i)=>{if(v.got.includes(p))return;list.push([part('fuse'),M([MX(p),.34+sin(t*2.4+i*2)*.07,MZ(p)],t*1.3+i,.25)]);px([MX(p),.4,MZ(p)],[.5,.36,.14],0,1.1)});
  list.push([part(v.ok?'goal2':open?'goal1':'goal0'),M([MX(v.to),0,MZ(v.to)])]);if(open)px([MX(v.to),.5,MZ(v.to)],v.ok?[1,.8,.4]:[.25,.7,.3].map(n=>n*(.7+.3*sin(t*5))),0,v.ok?6*won+1:2);
  const P=[MX(v.at),MZ(v.at)];sp??=P.slice();const k=1-Math.exp(-dt*26);sp[0]+=(P[0]-sp[0])*k;sp[1]+=(P[1]-sp[1])*k;const col=rev?[.75,.4,1]:[1,.72,.3];list.push([part('spark'),M([sp[0],.3,sp[1]],T*3,0,0,1+.1*sin(t*17))]);px([sp[0],.32,sp[1]],col.map(n=>n*.75),0,2.1);px([sp[0],.32,sp[1]],[.7,.7,.6],0,.8);if(sw)for(let i=0;i<3;i++){const a=Math.random()*TAU;jag([sp[0],.3,sp[1]],[sp[0]+cos(a)*.42,.3+Math.random()*.2,sp[1]+sin(a)*.42],[1,.95,.8],3,.14,.8)}
  cells.push(to(sp[0],.3,sp[1]));
  /* trag iskre po podu */const tr=[...v.trail.map(p=>[MX(p),MZ(p)]).slice(0,-1),sp];for(let i=1;i<tr.length;i++){const[a,b]=tr[i-1],[x,z]=tr[i],L=hypot(x-a,z-b);if(L<.01||L>1.6)continue;const nx=-(z-b)/L*.09,nz=(x-a)/L*.09,A=i/tr.length*.75,B=(i+1)/tr.length*.75;ft([[a-nx,.05,b-nz],col,A],[[a+nx,.05,b+nz],col,A],[[x+nx,.05,z+nz],col,B]);ft([[a-nx,.05,b-nz],col,A],[[x+nx,.05,z+nz],col,B],[[x-nx,.05,z-nz],col,B])}
  if(v.bug>=0){const g=[MX(v.bug),MZ(v.bug)];bg??=g.slice();const dx=g[0]-bg[0],dz=g[1]-bg[1],f=1-Math.exp(-dt*7),go=hypot(dx,dz);if(go>.05){let d=Math.atan2(dx,dz)-ba;d-=TAU*Math.round(d/TAU);ba+=d*(1-Math.exp(-dt*12))}bg[0]+=dx*f;bg[1]+=dz*f;const B=M([bg[0],.02+abs(sin(t*14))*.03*min(1,go*3),bg[1]],ba);list.push([part('bugB'),B]);for(const e of[-1,1])for(let i=0;i<3;i++)list.push([part('leg'),mul(B,M([e*.16,.16,.16-i*.17],(e<0?PI:0)+(i-1)*.4*e+sin(T*18+i*2+e)*.28*min(1,.2+go*3)))]);px([bg[0],.4,bg[1]],[.5,.1,.05],0,1)}
  li=[[[sp[0],.95,sp[1]],rev?[.8,.4,1]:[1,.74,.38],4.6,.42],[[MX(v.to),1.2,MZ(v.to)],v.ok?[1,.8,.4]:open?[.4,1,.45]:[1,.3,.2],v.ok?7:1.6,.3],[[-4,5,4],[.6,.72,1],2.4,.05],[[4,5,3],[1,.8,.6],1.5,.05],...v.key.filter(p=>!v.got.includes(p)).map(p=>[[MX(p),1,MZ(p)],[1,.8,.4],1.5,.6]),...v.flip.map(p=>[[MX(p),.8,MZ(p)],[.6,.3,1],1.5,.8])];
  paint(list,0,cv,VP,eye,cast(list,5.8,[-5,11,4]),li,t,rev?[.4,.3,.6]:[.42,.46,.6],rev?[.2,.12,.34]:[.13,.16,.26])}
 else{const f=v.f/100,df=abs(v.f-v.goal),near=max(0,1-df/18),n=[2,6,10,15,22].filter(x=>df<=x).length;cam(5.7,5.7,.04+ly*-.08,sw*sin(t*.3)*.04+lx*.14,.2);if(ang[0]==null)ang[0]=f;ang[0]+=(f-ang[0])*(s.calm?1:e);
  list.push([part('radio'),M([0,0,0])],[part('dial'),M([.25,-1.32,.02],0,0,(.5-ang[0])*PI*1.5)],[part('hand'),M([-2.1+ang[0]*3.5,.02,0])],[part('mast'),M([2.3,2.2,-.7],0,0,-.16+(sw?sin(t*1.3)*.012:0))]);for(let i=0;i<5;i++)list.push([part(i<n?i>2?'ledOn':'ledMid':'led'),M([1.98,-.1+i*.42,0])]);
  /* talasi na ekranu: crveni je pravi, žuti je tvoj */const X0=-2.12,X1=1.42,cy=1.17,N=64,wv=(val,col,th,al,ns,z)=>{let P=null;for(let i=0;i<=N;i++){const u=i/N,x=mix(X0,X1,u),y=cy+.46*sin(u*TAU*(2+val*.07)+(sw?t*1.6:0))+(ns?(Math.random()-.5)*ns:0),A=al*min(1,u*14,(1-u)*14);if(P){for(const[k,a]of[[th,1],[th*3.2,.22]]){const a0=P[2]*a,a1=A*a;ft([[P[0],P[1]-k,z],col,a0],[[P[0],P[1]+k,z],col,a0],[[x,y+k,z],col,a1]);ft([[P[0],P[1]-k,z],col,a0],[[x,y+k,z],col,a1],[[x,y-k,z],col,a1])}}P=[x,y,A]}};
  wv(v.goal,[1,.2,.12],.05,.8,0,.19);wv(mix(v.f,v.f,1),[1,.85,.3],.028,1,sw?(1-near)*.1:0,.21);if(sw)for(let i=0;i<14*(1-near);i++)px([mix(X0,X1,Math.random()),.5+Math.random()*1.34,.2],[.25,.5,.42],0,.05);
  const m=[2.3+.44,4.9,-.7];if(near>.2&&sw)for(let i=0;i<3;i++){const u=(t*.7+i/3)%1;px(m,GO.map(k=>k*near*(1-u)*.5),0,.4+u*2.4)}px([-.35,1.17,.4],[.05,.2,.17],0,4.2);
  li=[[[-.35,1.2,1.7],[.4,1,.8],1.1,.3],[[2,1,1.4],near>.5?GO:LIT,1.2*n/5,.5],[[-3,3.4,5],[1,.84,.6],3.1,.05],[[4,1,4.5],[.6,.72,1],1.6,.05]];paint(list,0,cv,VP,eye,cast(list,4.8,[-5,8,10]),li,t,[.66,.62,.6],[.2,.21,.28]);cells.push([...to(.25,-1.32,.3)])}
 flush(VP,cv.height/2/TN);return cells}
return{frame,PARTS,cab,walls,live}};
