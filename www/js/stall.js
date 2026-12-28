// Svrakina trafika izbliza: tezga, police pune nađenih stvari, svetiljke, ptica i Svraka koja tu bleji.
// The Magpie's kiosk up close: the counter, shelves of found things, lanterns, the bird, and the Magpie herself hanging around.
window.StallOf=(K,Q)=>{
const{gl,box,cone,blob,quad,disc,pan,Pt,hex,M,mul,model,look,eyeOf,px,flush,WOOD,STONE,INK,room}=K,{tap,cyl,flat,paint,proj,cast,make,TN}=Q,{sin,cos,min,max,abs,PI,floor}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
const TE=hex('#2f6f78'),TD=hex('#24545c'),RED=hex('#c8472f'),CR=hex('#f0e2c0'),BR=hex('#e0aa48'),DK=hex('#23222b'),ST=hex('#9aa1ad'),PL=hex('#6b3a63'),GR=hex('#5a8a4e'),BL=hex('#3f5f9a'),LIT=[1,.78,.38],W=hex('#f3eee2'),OAK=hex('#8a5a34');
/* sitnice na policama: svaka oko .3 široka, sedi na y */
const BIT=[
 (x,y,z)=>{cyl(x,y,z,.11,.26,8,hex('#7fb0a8'));cyl(x,y+.26,z,.08,.06,8,BR)},
 (x,y,z)=>{cyl(x,y,z,.14,.05,10,BR);disc(x,y+.2,z+.04,.15,2,CR);cyl(x,y+.04,z,.05,.1,6,BR);box(x,y+.2,z+.06,.02,.1,.02,INK);box(x+.03,y+.19,z+.06,.07,.02,.02,INK)},
 (x,y,z)=>{for(let i=0;i<4;i++)box(x-.12+i*.08,y,z,.07,.26+(i*7%3)*.05,.2,[RED,BL,GR,PL][i])},
 (x,y,z)=>{blob(x,y+.12,z,.14,.24,8,PL);cyl(x,y+.22,z,.05,.07,7,BR);box(x+.17,y+.12,z,.1,.04,.05,PL);box(x-.16,y+.1,z,.03,.12,.03,PL)},
 (x,y,z)=>{box(x,y,z,.3,.22,.18,hex('#a5623a'));cyl(x-.07,y+.07,z+.09,.05,.04,7,DK);pan(x+.07,y+.06,z+.1,.1,.1,0,LIT,2)},
 (x,y,z)=>{cyl(x,y,z,.1,.04,8,DK);cyl(x,y+.04,z,.09,.2,8,LIT,2);cone(x,y+.24,z,.12,.1,8,DK)},
 (x,y,z)=>{blob(x,y+.15,z,.13,.26,9,hex("#8fb4e0"));cyl(x,y,z,.12,.05,8,OAK)},
 (x,y,z)=>{tap(x,y,z,.26,.1,.2,.2,.14,DK);tap(x+.03,y+.1,z,.12,.2,.12,.1,.1,DK)},
 (x,y,z)=>{box(x,y,z,.26,.18,.22,CR);box(x,y,z+.005,.05,.185,.225,RED);box(x,y+.18,z,.14,.05,.05,RED)},
 (x,y,z)=>{for(const s of[-1,1])box(x+s*.08,y,z,.05,.24,.06,ST);box(x,y+.2,z,.2,.06,.06,ST)}];
const PARTS={
 booth(){/* pod, leđa, bokovi */
  box(0,-.12,-.1,4.1,.12,2.9,OAK);for(let i=0;i<9;i++)box(-1.8+i*.45,-.02,-.1,.42,.03,2.86,i%2?hex('#9a683e'):hex('#87572f'));
  for(let i=0;i<9;i++)box(-1.6+i*.4,0,-1.35,.39,3.4,.12,i%2?TE:hex('#2a656e'));for(const s of[-1,1]){for(let i=0;i<4;i++)box(s*1.82,0,-1.15+i*.4,.12,3.4,.39,i%2?TE:TD);box(s*1.82,0,.42,.2,3.45,.2,OAK);box(s*1.82,1.04,.43,.22,.08,.22,BR)}
  /* police i sitnice */
  for(const[y,n,w]of[[1.42,0,3.2],[1.98,4,3.2],[2.54,7,3.2]]){box(0,y,-1.12,w+.3,.06,.42,OAK);for(let i=0;i<8;i++)BIT[(i*3+n)%10](-1.42+i*.405,y+.06,-1.1)}
  /* tezga */
  box(0,0,.42,3.7,.94,.7,TE);for(let i=0;i<6;i++)box(-1.5+i*.6,.12,.78,.5,.7,.04,i%2?TD:hex('#37808a'));box(0,.94,.44,3.95,.1,.92,hex('#b57a45'));box(0,.86,.9,3.95,.08,.05,BR);
  /* na tezgi */
  tap(1.3,1.04,.5,.44,.3,.36,.4,.3,BR);box(1.3,1.34,.4,.4,.16,.16,DK);for(let i=0;i<6;i++)box(1.16+i%3*.14,1.2,.7-(i/3|0)*.07,.09,.06,.05,CR);
  for(let i=0;i<5;i++)box(-1.42+(i%2)*.03,1.04+i*.05,.5,.5,.045,.4,i%2?W:hex('#d9d0b8'));flat(-1.4,1.3,.5,.34,.1,INK);
  cyl(.78,1.04,.62,.12,.24,9,W);for(let i=0;i<5;i++){const a=i*1.3;box(.78+cos(a)*.05,1.2,.62+sin(a)*.05,.02,.36,.02,ST);blob(.78+cos(a)*.06,1.58,.62+sin(a)*.06,.05,.1,6,ST)}
  /* krov i tenda */
  box(0,3.4,-.4,4.1,.14,2.2,hex('#7d2a1e'));for(let i=0;i<9;i++){const x=-1.86+i*.465,q=i%2?CR:RED,p=(X,y,z)=>Pt(X,y,z);quad(p(x-.232,3.5,.5),p(x+.232,3.5,.5),p(x+.232,3.12,1.5),p(x-.232,3.12,1.5),q,0,null,1);quad(p(x-.232,3.12,1.5),p(x+.232,3.12,1.5),p(x+.15,2.92,1.51),p(x-.15,2.92,1.51),q,0,null,1)}
  /* natpis: ključ i dva pera */
  box(0,3.54,.52,1.9,.56,.1,hex('#17213d'));for(const y of[3.54,4.06])box(0,y,.54,1.96,.05,.12,BR);disc(-.42,3.82,.6,.15,2,BR);disc(-.42,3.82,.615,.07,2,hex('#17213d'));box(.02,3.79,.6,.7,.07,.03,BR);for(const x of[.2,.33])box(x,3.68,.6,.07,.12,.03,BR);for(const s of[-1,1])tap(s*.78,3.66,.6,.1,.32,.03,.03,.03,W,s*.08);
  /* gajbe i kišobrani pored */
  box(-2.35,0,.55,.7,.5,.6,OAK);box(-2.3,.5,.5,.56,.4,.5,hex('#a5703f'));for(let i=0;i<6;i++)blob(-2.5+i%3*.2,.94,.4+(i/3|0)*.2,.1,.18,7,[RED,BR,GR][i%3]);
  cyl(2.35,0,.6,.24,.6,10,hex('#5a4a72'));for(let i=0;i<4;i++){const a=i*1.6;tap(2.35+cos(a)*.1,.4,.6+sin(a)*.1,.07,.8,.07,.13,.13,[RED,BL,GR,BR][i],cos(a)*.12,sin(a)*.08)}},
 lant(){cyl(0,0,0,.02,.3,5,DK);cone(0,-.1,0,.13,.12,8,DK);cyl(0,-.34,0,.11,.24,8,LIT,1.7);cyl(0,-.39,0,.12,.05,8,DK)},
 charm(){box(0,-.5,0,.015,.5,.015,CR);disc(0,-.58,0,.08,2,BR);box(0,-.82,0,.03,.18,.03,BR);box(.04,-.82,0,.06,.03,.03,BR);box(.04,-.75,0,.06,.03,.03,BR)},
 plume(){box(0,-.4,0,.015,.4,.015,CR);tap(0,-.82,0,.03,.42,.02,.1,.02,W);tap(0,-.86,0,.03,.12,.025,.05,.025,INK)},
 bird(){blob(0,.2,0,.13,.26,8,INK);blob(0,.15,.05,.11,.18,8,W);for(const s of[-1,1])tap(s*.12,.12,-.04,.04,.2,.24,.03,.16,hex('#2c477f'));for(const x of[-.04,.04])box(x,0,.02,.015,.1,.015,DK)},
 beak(){blob(0,.06,0,.095,.17,8,INK);cone(0,.02,.1,.03,.02,4,DK);tap(0,.03,.12,.05,.05,.12,.02,.04,hex('#3a3a44'));for(const x of[-.05,.05])box(x,.08,.07,.025,.03,.02,W,1)},
 rep(){tap(0,-.03,-.2,.1,.05,.44,.07,.4,hex('#26406e'),0,-.05)}};
const MS={},part=k=>MS[k]??=make(PARTS[k]);
let T=0,lx=0,peck=0;
/* s: rect gde trafika treba da stane, md pokret (bleji, prica, daje), hop kad se nešto proda */
function frame(dt,s,w,h,cv){T+=dt;const t=s.calm?1.4:T,r=s.rect,tall=r.w<r.h*1.25,q=h/(2*TN),fw=tall?4.7:4.6,fh=4.2;lx+=((s.mx||0)-lx)*(1-Math.exp(-dt*3));
 const d=max(fh*q/r.h,fw*q/r.w),c={x:0,y:tall?1.8:1.95,z:.2,d,p:.09,a:.16+(s.calm?0:sin(t*.22)*.1)+lx*.12},eye=eyeOf(c),L=look(eye,[c.x,c.y,c.z]),ox=(r.x+r.w/2)/w*2-1,oy=1-(r.y+r.h/2)/h*2,VP=proj(L,w/h,ox,oy);
 const I=M([0,0,0]),list=[[part('booth'),I]];
 for(const[x,j]of[[-1.5,0],[.5,1],[1.5,2]])list.push([part('lant'),M([x,j==1?3.06:2.92,j==1?.2:1.3],0,0,sin(t*1.1+j*1.7)*.06)]);
 [[-1.12,'plume'],[.78,'charm'],[1.08,'plume'],[-1.78,'charm']].forEach(([x,k],i)=>list.push([part(k),M([x,2.98,1.3],sin(t*.7+i)*.7,0,sin(t*1.3+i*2)*.07)]));
 /* ptica na tezgi: gleda okolo, kljuca i cupne kad se nešto proda */
 const hop=max(0,1-(s.hop??9)/.7),pk=max(0,sin(t*.9))**24,by=1.04+abs(sin(hop*PI*2))*.25,B=mul(M([1.72,by,.72],-.5+sin(t*.31)*.3),M([0,0,0],0,pk*.7));list.push([part('bird'),B],[part('rep'),mul(B,M([0,.2,-.04],0,-.25+sin(t*2.1)*.14))],[part('beak'),mul(B,M([0,.32,.07],sin(floor(t*.8)*2.7)*.8,pk*.5))]);
 room.figure('svraka',t,s.md||'bleji',model([-.42,.62,.62],.12),list);
 const sh=cast(list,4.6,[3.4,11,9]);paint(list,0,cv,VP,eye,sh,[[[-1.5,2.55,1.7],[1,.7,.36],2.3,.12],[[1.5,2.55,1.7],[1,.7,.36],2.1,.12],[[0,2.3,-.5],[1,.72,.42],1.5,.16],[[-3,2.6,4],[.5,.62,1],1.5,.05],[[1,1.8,4.6],[1,.88,.76],1.7,.06]],t,[.66,.62,.66],[.2,.19,.28]);
 for(const[x,y,z]of[[-1.5,2.7,1.35],[.5,2.84,.25],[1.5,2.7,1.35]])px([x,y,z],[.5,.3,.11],0,1);
 if(!s.calm)for(let i=0;i<12;i++){const u=(t*.07+i/12)%1;px([sin(i*2.3+t*.2)*1.9,.8+u*2.2,.9+cos(i*1.7)*.6],[1,.75,.4].map(v=>v*.3*sin(u*PI)),0,.06)}
 if(hop>0)for(let i=0;i<14;i++){const a=i*2.4,u=1-hop;px([-.4+cos(a)*u*1.2,1.9+sin(a)*u*.9,1.3],[1,.8,.3].map(v=>v*hop),0,.14)}
 flush(VP,cv.height/2/TN)}
return{frame,PARTS}};
