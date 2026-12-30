// Posebne noći kao makete na postolju: peščani sat, sto za pravljenje noći, planeta bez kraja i grad u krizi.
// Special nights as dioramas on a stand: the hourglass, the night-builder's table, the endless planet and the town in crisis.
window.DioOf=(K,Q,floor)=>{
const{gl,box,cone,blob,quad,disc,pan,Pt,hex,M,mul,model,look,eyeOf,px,flush,WOOD,INK}=K,{tap,cyl,flat,paint,proj,cast,make,TN,blow,glaze,smoothL}=Q,{sin,cos,min,max,abs,PI,round}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
const RND=window.RoundOf(K),{sqrt}=Math,BR=hex('#a87426'),RED=hex('#c23b2c'),CR=hex('#f0e2c0'),DK=hex('#23222b'),ST=hex('#9aa1ad'),GR=hex('#4f7f4a'),LIT=[1,.74,.34],W=hex('#f3eee2'),SAND=K.mt(hex('#b98238'),0),BLU=hex('#24467e'),WL=['#d9b98a','#c9a06a','#b9c0c9','#d8a98a'].map(hex),RF=['#a5402f','#7d3a2c','#3f6f7a','#8a5a34'].map(hex);
/* kućica: sedi na y, prozori svetle */
const hut=(x,z,s,k=0,y=0,h=.5,lit=1.6)=>{box(x,y,z,s,s*h*1.5,s*.86,WL[k%4]);tap(x,y+s*h*1.5,z,s*1.22,s*.55,s*1.1,s*1.1,.02,RF[k%4]);for(const a of[-.24,.24])pan(x+a*s,y+s*h*.55,z+s*.43,s*.2,s*.26,0,LIT,lit);box(x+s*.3,y+s*h*1.5+s*.1,z-s*.12,s*.13,s*.5,s*.13,DK)};
/* obris staklene čaše peščanika, odozdo naviše; pesak ga prati iznutra */
const GLS=(()=>{const a=[[.56,.2],[.69,.3],[.745,.46],[.74,.66],[.65,.86],[.47,1.04],[.25,1.17],[.12,1.25],[.085,1.3]];return smoothL([...a,...a.slice(0,-1).reverse().map(([r,y])=>[r,2.6-y])],4)})();let casa=null,panes=[];
const PARTS={
 base(){cyl(0,-.34,0,1.95,.14,64,hex('#3a2215'));cyl(0,-.2,0,1.82,.16,64,WOOD);cyl(0,-.05,0,1.86,.05,64,BR)},
 /* peščani sat: grad u donjoj čaši, sedam svetiljki okolo */
 sat(){cyl(0,0,0,1.7,.03,64,hex('#2f3f5e'));for(const y of[.03,2.42])cyl(0,y,0,.98,.14,48,WOOD);for(const y of[.17,2.38])cyl(0,y,0,.93,.04,48,BR);/* tri stubića, pozadi i sa strane, da se čaša spreda vidi cela */for(const a of[-PI/2,.12,PI-.12]){const x=cos(a)*.85,z=sin(a)*.85;RND.lathe(x,.18,z,[[.085,0],[.06,.08],[.045,.16],[.04,.5],[.05,.72],[.085,.98],[.05,1.24],[.04,1.7],[.045,2.05],[.06,2.13],[.085,2.21]],18,BR)}
  const Z=GLS.filter(([,y])=>y<.42);for(let i=1;i<Z.length;i++)cone(0,Z[i-1][1],0,Z[i-1][0]*.965,Z[i][1]-Z[i-1][1],36,SAND,Z[i][0]*.965);cone(0,Z.at(-1)[1],0,Z.at(-1)[0]*.965,.16,36,SAND,.3);const U=GLS.filter(([,y])=>y>1.3&&y<1.86);for(let i=1;i<U.length;i++)cone(0,U[i-1][1],0,U[i-1][0]*.95,U[i][1]-U[i-1][1],36,SAND,U[i][0]*.95);hut(-.26,.2,.3,0,.42);hut(.22,.26,.26,1,.44);hut(0,-.12,.34,2,.5);cyl(0,.6,0,.014,.72,8,SAND)},
 dan(){cyl(0,0,0,.11,.05,8,DK);cyl(0,.05,0,.035,.24,6,DK);cone(0,.52,0,.15,.12,8,DK)},svet1(){cyl(0,.29,0,.1,.23,8,LIT,2)},svet0(){cyl(0,.29,0,.1,.23,8,hex('#3b4358'))},
 mesec(){/* srp: debeo u sredini, šiljat na krajevima */const n=28,m=14,p=(i,j)=>{const u=i/n*2-1,a=u*2.15,r=.004+.088*sqrt(max(0,1-u*u))**1.5,b=j/m*TAU,R=.3+cos(b)*r;return Pt(cos(a)*R,sin(a)*R,sin(b)*r)};for(let i=0;i<n;i++){const a=((i+.5)/n*2-1)*2.15,o=Pt(cos(a)*.3,sin(a)*.3,0);for(let j=0;j<m;j++)quad(p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j),[1,.84,.46],1,o)}},
 /* sto za pravljenje: plavi nacrt, kućice, dizalica i olovka */
 nacrt(){cyl(0,0,0,1.7,.03,64,WOOD);flat(0,.05,0,2.7,1.9,BLU);for(let i=0;i<10;i++)flat(-1.2+i*.267,.056,0,.012,1.8,hex('#6f9ad6'),.6);for(let i=0;i<7;i++)flat(0,.056,-.8+i*.267,2.6,.012,hex('#6f9ad6'),.6);
  for(const[x,z]of[[-.8,-.35],[-.75,.4],[.05,-.45]]){for(const[a,b,w,d]of[[0,-.25,.52,.02],[0,.25,.52,.02],[-.25,0,.02,.52],[.25,0,.02,.52]])flat(x+a,.062,z+b,w,d,W,.8)}hut(-.8,-.35,.42,1,.06);hut(-.75,.4,.4,3,.06);
  /* lenjir i makaze */tap(.55,.06,.72,1.2,.04,.2,1.2,.2,BR);for(let i=0;i<11;i++)box(0+i*.11,.1,.66,.014,.008,i%5?.06:.11,INK);
  /* dizalica */box(1.02,.05,-.5,.5,.12,.5,DK);for(let i=0;i<9;i++)box(1.02,.17+i*.22,-.5,i%2?.2:.24,.2,i%2?.2:.24,i%2?hex('#c98a22'):hex('#f0b33c'));box(.42,2.12,-.5,1.9,.12,.16,hex('#f0b33c'));box(1.2,1.9,-.5,.36,.3,.34,DK);pan(1.05,1.96,-.32,.2,.18,0,LIT,1.6);blob(-.5,2.32,-.5,.06,.12,7,[1,.25,.15],2)},
 olovka(){cone(0,0,0,.02,.2,7,hex('#e9cfa0'),.1);cyl(0,.2,0,.1,1.1,7,hex('#d9732f'));cyl(0,1.3,0,.105,.1,7,ST);cyl(0,1.4,0,.1,.14,7,hex('#d98a8a'))},
 uze(){box(0,-.75,0,.02,.75,.02,DK);box(0,-.79,0,.34,.03,.03,DK);hut(0,0,.42,2,-1.13)},
 /* planeta: kuće stoje unaokolo, kombi vozi u krug */
 lopta(){cone(0,-1.02,0,.34,.2,12,GR,.66);cone(0,-.82,0,.66,.34,14,GR,.92);cone(0,-.48,0,.92,.48,14,hex('#57894f'),1.04);cone(0,0,0,1.04,.48,14,hex('#57894f'),.92);cone(0,.48,0,.92,.34,14,GR,.66);cone(0,.82,0,.66,.2,14,GR,.34)},
 kuca0(){hut(0,0,.36,0)},kuca1(){hut(0,0,.32,1,0,.7)},kuca2(){hut(0,0,.34,2)},kuca3(){box(0,0,0,.24,.62,.24,WL[2]);cone(0,.62,0,.22,.34,6,RF[0]);disc(0,.48,.13,.08,0,W,1)},
 jela(){cyl(0,0,0,.035,.1,5,WOOD);cone(0,.08,0,.15,.24,6,hex('#2f5a44'));cone(0,.22,0,.11,.22,6,hex('#386a4e'))},
 put(){for(let i=0;i<40;i++){const a=i/40*TAU,b=(i+1)/40*TAU,p=(t,z)=>Pt(cos(t)*1.09,sin(t)*1.09,z);quad(p(a,-.15),p(b,-.15),p(b,.15),p(a,.15),hex('#3b3d48'),0,Pt(0,0,0));if(i%2)quad(...[[a,-.015],[b,-.015],[b,.015],[a,.015]].map(([t,z])=>Pt(cos(t)*1.1,sin(t)*1.1,z)),CR,.5,Pt(0,0,0))}},
 kombi(){box(0,.05,0,.34,.15,.19,hex('#e0a52e'));box(-.03,.2,0,.24,.1,.17,hex('#e8b545'));box(.095,.2,0,.02,.09,.15,[.6,.85,.95],.4);for(const x of[-.1,.1])for(const z of[-.09,.09])cyl(x,0,z,.04,.06,7,DK);for(const z of[-.06,.06])blob(.18,.12,z,.025,.05,6,[1,.9,.6],2);blob(0,.32,0,.03,.06,6,[1,.3,.15],2)},
 stub(){cyl(0,0,0,1.7,.03,64,hex('#27304f'));for(let i=0;i<16;i++){const a=i*2.4,r=.75+(i*37%80)/100;cyl(cos(a)*r,.03,sin(a)*r,.028+(i%3)*.012,.012,5,[1,.93,.7],1.4)}cyl(0,.03,0,.5,.08,14,BR);tap(0,.08,0,.3,.34,.3,.1,.1,WOOD)},
 /* grad u krizi: pukotine svetle, sirena na tornju */
 pukla(){cyl(0,0,0,1.7,.03,64,hex('#3d3a45'));const q=(a,b,w)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*w,nz=dx/l*w;quad(Pt(a[0]-nx,.042,a[1]-nz),Pt(a[0]+nx,.042,a[1]+nz),Pt(b[0]+nx*.5,.042,b[1]+nz*.5),Pt(b[0]-nx*.5,.042,b[1]-nz*.5),[1,.3,.08],1.8,null,1)},P0=[[[-1.5,.5],[-.8,.28],[-.35,.5],[.2,.22],[.7,.5],[1.45,.3]],[[.2,.22],[.35,-.4],[.1,-.9],[.3,-1.45]],[[-.35,.5],[-.5,1],[-.2,1.5]]];for(const l of P0)for(let i=1;i<l.length;i++)q(l[i-1],l[i],.055)},
 toranj(){tap(0,0,0,.56,1.6,.56,.46,.46,WL[2]);disc(0,1.24,.235,.17,0,W,1);box(0,1.24,.29,.025,.13,.02,INK);box(.05,1.23,.29,.1,.025,.02,INK);tap(0,1.6,0,.6,.1,.6,.6,.6,WOOD);cyl(0,1.7,0,.13,.08,9,DK);cyl(0,1.78,0,.1,.2,9,[1,.16,.08],2);cone(0,1.98,0,.12,.08,9,DK)},
 snop(){},
 igla(){cone(0,.0,0,.012,.26,8,RED,.13);blob(0,.34,0,.17,.3,9,RED);blob(0,.35,.1,.075,.14,7,W,1)}};
const MS={},part=k=>MS[k]??=make(PARTS[k]);let T=0,cur=null,dsk=null;
const HUTS=[[-.95,-.3,1.15,.12],[.92,-.42,1.2,-.1],[-1.05,.86,.95,-.13],[1.05,.86,1.02,.1],[-.42,-1.05,.9,.06]];
/* svaka maketa: (t, dodaj(deo, matrica), stanje, tačka u prostoru) */
const DRAW={
 week(t,put,s,at,B){put('sat',M([0,0,0]));panes.push([casa??=blow(GLS),B]);for(let i=0;i<7;i++){const a=PI/2+(i-3)*.42,m=M([cos(a)*1.45,.03,sin(a)*1.45]);put('dan',m);put(i<s.left?'svet1':'svet0',m)}put('mesec',M([0,2.98+sin(t*.8)*.05,0],sin(t*.5)*.6));if(!s.calm)for(let i=0;i<9;i++){const u=(t*.9+i/9)%1;px(at([sin(i*7)*.02,1.28-u*.5,0]),[1,.75,.35],0,.07)}},
 own(t,put,s,at){put('nacrt',M([0,0,0]));put('olovka',M([-1.22,.06,.98],.4,-.32,.42));const w=.05+sin(t*.35)*.42,y=2.1-.12;put('uze',M([w,y+sin(t*.35)*.1,-.46],sin(t*.5)*.4,0,sin(t*1.5)*.09))},
 endless(t,put,s,at){put('stub',M([0,0,0]));const P=M([0,1.62+sin(t*.7)*.03,0],-.42,.12),R=mul(P,M([0,0,0],0,0,-t*.16));put('lopta',R);put('put',R);for(let i=0;i<9;i++){const a=i/9*TAU,q=i%2?.42:-.42;put('kuca'+i%4,mul(R,mul(M([0,0,0],0,0,a),mul(M([0,0,0],0,q),M([0,1.0,0],0,0,0,.92)))));if(i%2)put('jela',mul(R,mul(M([0,0,0],0,0,a+.34),mul(M([0,0,0],0,q*1.5),M([0,1.0,0])))))}const v=-t*.62;put('kombi',mul(P,mul(M([0,0,0],0,0,v),M([0,1.09,0]))));put('mesec',mul(M([0,1.62,0],.3),mul(M([0,0,0],0,0,t*.11+.7),M([0,1.72,-.2],0,0,0,.72))))},
 crisis(t,put,s,at){put('pukla',M([0,0,0]));const sh=s.calm?0:max(0,sin(t*.9))**6;HUTS.forEach(([x,z,k,l],i)=>put('kuca'+i%3,M([x+sin(t*37+i)*.012*sh,.03,z],i*.5-1,0,l+sin(t*31+i*2)*.03*sh,k*1.35)));put('toranj',M([0,.03,-.12],-.1,0,.05+sin(t*29)*.012*sh));[[-.95,-.3],[.92,-.42],[1.05,.86],[-1.05,.86],[0,-.12]].forEach(([x,z],i)=>{const b=abs(sin(t*2.6+i*1.3));put('igla',M([x,(i==4?2.35:.98)+b*.22,z],t*1.4+i))});
  if(!s.calm)for(let i=0;i<14;i++){const u=(t*.32+i/14)%1,j=i%2;px(at([(j?-.42:.35)+sin(i*2+t*.7)*.14*(1+u),.8+u*2.1,j?-1.05:-.4]),[.13,.1,.11].map(v=>v*sin(u*PI)),.34*sin(u*PI),.35+u*.8)}if(!s.calm)for(let i=0;i<10;i++){const u=(t*.5+i/10)%1;px(at([-1.4+i*.3,.1+u*1.3,.35+sin(i*3)*.2]),[1,.42,.12].map(v=>v*(1-u)),0,.06)}}};
const LG={week:[[1,.76,.42],[.45,.62,1]],own:[[1,.82,.56],[.42,.6,1]],endless:[[1,.84,.6],[.5,.55,1]],crisis:[[1,.42,.2],[1,.2,.1]]};
/* s: ks spisak noći, i koja je na sredini, drag pomeraj prstom u širinama ekrana, left dana, rect gde staje */
function frame(dt,s,w,h,cv){T+=dt;const t=s.calm?2.2:T,r=s.rect;if(cur==null||s.calm)cur=s.i;cur=mix(cur,s.i-(s.drag||0),1-Math.exp(-dt*(s.drag?22:7)));
 const q=h/(2*TN),d=max(4.5*q/r.h,4.35*q/r.w),c={x:0,y:1.42,z:0,d,p:.23,a:s.calm?0:sin(t*.24)*.07},eye=eyeOf(c),L=look(eye,[0,1.42,0]),ox=(r.x+r.w/2)/w*2-1,oy=1-(r.y+r.h/2)/h*2,VP=proj(L,w/h,ox,oy),gap=max(5.2,d*2*TN*w/h*(w>h?.72:1.02));
 dsk??=make(floor);const list=[[dsk,model([0,-.34,-3.4],0)]];let near=s.ks[max(0,min(s.ks.length-1,round(cur)))];panes=[];
 s.ks.forEach((k,i)=>{const x=(i-cur)*gap;if(abs(x)>gap*1.4)return;const B=M([x,0,-abs(i-cur)*1.1],sin(t*.3+i)*.16+(i-cur)*.5),at=p=>[0,1,2].map(j=>B[j]*p[0]+B[4+j]*p[1]+B[8+j]*p[2]+B[12+j]);list.push([part('base'),B]);DRAW[k](t+i*3,(n,m)=>list.push([part(n),mul(B,m)]),s,at,B)});
 const sh=cast(list.slice(1),6,[-5,12,7]),[a,b]=LG[near],si=near=='crisis'&&!s.calm?.5+.5*sin(t*5):1;
 paint(list,0,cv,VP,eye,sh,[[[3,4,3.6],a,4.2,.06],[[-3.6,2.8,1.6],b,3*(.35+.65*si),.07],[[.4,2.6,5],[1,.9,.78],2.4,.06],[[0,1.1,.4],near=='crisis'?[1,.3,.1]:[1,.74,.4],1.3,.3]],t,[.8,.76,.8],[.2,.2,.31]);
 glaze(panes,VP,eye);if(near=='crisis'){const a2=t*3.1,p=[-(cur-round(cur))*gap,2,-.1];for(const o of[0,PI])px([p[0]+cos(a2+o)*.5,p[1],p[2]+sin(a2+o)*.5],[1,.16,.07],0,1.5);px(p,[1,.22,.1],0,1.9)}
 flush(VP,cv.height/2/TN)}
return{frame,reset(){cur=null}}};
