// Sitnice u gradu: okviri i kapci na prozorima, saksije, badže na krovu, klupe, burad, bicikli i sijalice preko ulice.
// Small things in town: window frames and shutters, flower boxes, dormers, benches, barrels, bicycles and string lights.
// Ne troši R() iz world.js, jer bi se pomerile sve kuće: nasumično je H(i), računa se iz mesta.
window.KutakOf=K=>{
const{at,Pt,box,cone,pan,quad,tri,roof,lamp,dot,hex,pos,WARM,INK,WOOD,STONE}=K,{sin,cos,abs,floor,PI,hypot,atan2}=Math,TAU=PI*2;
const H=i=>{const[x,z]=pos(),v=sin(x*12.9898+z*78.233+i*37.719)*43758.5453;return v-floor(v)},of=(a,i)=>a[floor(H(i)*a.length)];
const CR=hex('#e9dcc0'),SH=['#3f6f78','#7a3a34','#4f6b45','#5a4a72','#8a6a3a','#35506e'].map(hex),FL=['#d9574a','#e8a13a','#d678a0','#f0e2c0'].map(hex),LEAF=hex('#3f6b41'),RED=hex('#b5382b'),BR=hex('#c79a45');
/* okvir, prečke, daska i kapci oko prozora iz win(); stena je u ravni ax */
function trim(x,y,z,w,h,ax,sh,fr=CR){const s=ax==0||ax==2?1:-1,o=(k,...a)=>ax<2?pan(x+a[0],a[1],z+k*s,a[2],a[3],ax,a[4]):pan(x+k*s,a[1],z+a[0],a[2],a[3],ax,a[4]);
 o(-.012,0,y-.05,w+.1,h+.1,fr);o(.012,0,y,.035,h,fr);o(.012,0,y+h*.55,w,.035,fr);if(sh)for(const q of[-1,1])o(-.004,q*(w*.5+.13),y-.03,.19,h+.06,sh);
 if(ax<2)box(x,y-.1,z+.06*s,w+.18,.05,.12,fr);else box(x+.06*s,y-.1,z,.12,.05,w+.18,fr)}
/* zabat sa slemenom po z, za badžu */
function gable(x,y,z,w,h,d,col,wall){const a=x-w/2,b=x+w/2,c=z-d/2,f=z+d/2,o=Pt(x,y,z);for(const q of[a,b])quad(Pt(q,y,c),Pt(q,y,f),Pt(x,y+h,f),Pt(x,y+h,c),col,.004,o);tri(Pt(a+.05,y,f-.05),Pt(b-.05,y,f-.05),Pt(x,y+h-.03,f-.05),wall,0,Pt(x,y,z-9))}
function house(w,d,h,rh,s,wall,rf){const sh=H(1)<.62?of(SH,2):null,fr=H(3)<.75?CR:WOOD,y=h*.42;
 for(const k of[-1,1]){trim(k*w*.31,y,d/2,.38,.46,0,sh,fr);trim(k*w*.31,y,-d/2,.38,.46,1,sh,fr)}trim(w/2,y,0,.4,.46,2,sh,fr);trim(-w/2,y,0,.4,.46,3,sh,fr);
 /* vrata: okvir, prag, kvaka i nadstrešnica ili fenjer */
 pan(0,-.02,d/2-.012,.56,.9,0,fr);box(0,-.1,d/2+.16,.7,.16,.34,STONE);pan(.13,.38,d/2+.012,.05,.05,0,BR);
 if(H(4)<.4){const c=sh||RED;quad(Pt(-.42,1.12,d/2),Pt(.42,1.12,d/2),Pt(.46,.93,d/2+.42),Pt(-.46,.93,d/2+.42),c,0,null,1)}else if(H(4)<.62){box(.36,.78,d/2+.07,.1,.15,.1,WARM[0],.86);lamp(.36,.8,d/2+.3,[1,.62,.25],.35)}
 /* saksije ispod prozora */
 if(H(5)<.5)for(const k of[-1,1]){const x=k*w*.31;box(x,y-.24,d/2+.1,.44,.13,.16,WOOD);for(let i=0;i<4;i++)box(x-.16+i*.105,y-.12+(i%2)*.03,d/2+.1+(i%2-.5)*.05,.1,.09,.1,i%2?LEAF:of(FL,6+i))}
 /* sleme, oluk i kapa na dimnjaku */
 box(0,h+rh-.05,0,w+.44,.09,.14,rf.map(v=>v*.62));for(const q of[-1,1])box(0,h-.06,q*(d/2+.25),w+.42,.07,.07,rf.map(v=>v*.5));box(w*.28,h+1.3,d*.12,.38,.07,.38,INK);
 /* badža: prozorčić na krovu */
 if(H(7)<.34&&rh>.95){const x=-w*.2,z=d*.3,b=h+rh*.2;box(x,b,z-.1,.56,.5,.62,wall);pan(x,b+.12,z+.21,.28,.3,0,WARM[floor(H(8)*3)],.1+H(9)*.75);trim(x,b+.12,z+.21,.28,.3,0,null,fr);gable(x,b+.48,z-.08,.76,.3,.78,rf,wall)}
 /* bure, drva ili bicikl uza zid */
 const q=H(10),x=w/2;if(q<.16)barrel(x+.24,d*.2);else if(q<.32)for(let i=0;i<3;i++)for(let j=0;j<4-i;j++)box(x+.16,i*.13,-.3+j*.16+i*.08,.3,.12,.14,i+j&1?WOOD:hex('#8a6238'));else if(q<.44)bike(x+.2,d*.1)}
const barrel=(x,z,y=0)=>{cone(x,y-.05,z,.16,.24,8,WOOD,.2);cone(x,y+.19,z,.2,.24,8,WOOD,.16);cone(x,y+.1,z,.195,.04,8,INK,.2)};
function wheel(x,y,z,r){for(let i=0;i<9;i++){const a=i/9*TAU;box(x,y+sin(a)*r-.02,z+cos(a)*r,.03,.09,.09,INK)}}
function bike(x,z){wheel(x,.2,z-.32,.18);wheel(x,.2,z+.32,.18);const c=of(SH,11);box(x,.36,z,.035,.035,.52,c);box(x,.2,z-.12,.035,.2,.035,c);box(x,.2,z+.26,.035,.34,.035,c);box(x,.42,z-.12,.07,.04,.15,INK);box(x,.54,z+.26,.28,.03,.03,INK);box(x,.36,z+.38,.2,.13,.14,BR)}
const crate=(x,y,z,s=.3)=>{box(x,y,z,s,s*.8,s,hex('#9a7044'));box(x,y+s*.3,z,s*1.05,s*.16,s*1.05,WOOD)};
/* klupa: livene stranice sa nogama i rukohvatom, letvice prate oblinu sedišta i naslona */
const bench=(c,x=0,z=0,y=0)=>{const o=(a,b,d)=>Pt(x+a,y+b,z+d),bar=(X,A,B,w,t,q)=>{/* gredica u ravni stranice, od A do B [visina,dubina] */const l=hypot(B[0]-A[0],B[1]-A[1])||1,m=-(B[1]-A[1])/l*t,n=(B[0]-A[0])/l*t,L=[[A[0]+m,A[1]+n],[B[0]+m,B[1]+n],[B[0]-m,B[1]-n],[A[0]-m,A[1]-n]],C=o(X,(A[0]+B[0])/2,(A[1]+B[1])/2);for(let i=0;i<4;i++){const u=L[i],v=L[(i+1)%4];quad(o(X-w,...u),o(X+w,...u),o(X+w,...v),o(X-w,...v),q,0,C)}for(const s of[-1,1])quad(...L.map(u=>o(X+s*w,...u)),q,0,C)};
 for(const X of[-.46,.46])for(const[A,B]of[[[0,.2],[.13,.15]],[[.13,.15],[.24,.17]],[[0,-.2],[.13,-.13]],[[.13,-.13],[.26,-.15]],[[.23,.18],[.23,-.15]],[[.24,-.15],[.68,-.27]],[[.24,.15],[.4,.17]],[[.4,.19],[.42,-.18]]])bar(X,A,B,.022,.018,INK);
 const d=c.map(v=>v*.82);[[.262,.17],[.268,.095],[.262,.02],[.262,-.055],[.275,-.125]].forEach(([h,g],i)=>bar(0,[h,g-.031],[h+(i==4?.012:0),g+.031],.55,.014,i%2?c:d));[[.36,-.165],[.45,-.19],[.54,-.215],[.63,-.24]].forEach(([h,g],i)=>bar(0,[h-.034,g+.009],[h+.034,g-.009],.55,.013,i%2?c:d))};
/* stvari pored ulične svetiljke; z+ gleda ka putu */
const P=[[
 ()=>bench(hex('#8a5a34')),()=>{barrel(-.2,0);barrel(.25,-.08);crate(.02,.42,-.04,.26)},()=>{box(0,0,0,.08,.55,.08,INK);box(0,.55,0,.34,.42,.24,RED);box(0,.97,0,.38,.05,.28,INK);pan(0,.78,.12,.2,.04,0,INK)},
 ()=>{for(const x of[-.35,.35]){cone(x,0,0,.17,.28,8,hex('#a5603a'),.22);cone(x,.26,0,.24,.22,7,LEAF,.12);for(let i=0;i<4;i++)box(x+cos(i*1.6)*.14,.4,sin(i*1.6)*.14,.09,.08,.09,of(FL,i))}},()=>bike(0,0),
 ()=>{box(0,0,0,.09,1.7,.09,WOOD);[[1.3,.2],[1.02,-.5],[.76,.8]].forEach(([y,a],i)=>{const w=.62,c=cos(a),s=sin(a);quad(Pt(-c*.12,y,s*.12+.06),Pt(c*w,y,-s*w+.06),Pt(c*w,y+.18,-s*w+.06),Pt(-c*.12,y+.18,s*.12+.06),i&1?CR:hex('#cda66a'),0,null)})},
 ()=>{box(0,0,0,.7,.36,.5,WOOD);for(let i=0;i<5;i++)cone(-.24+i*.12,.34,(i%2-.5)*.16,.1,.14,6,i%2?RED:BR,.05);wheel(-.4,.16,.12,.14);wheel(.4,.16,.12,.14)}],
[()=>bench(hex('#4a7f8f')),()=>{for(const[x,z,s]of[[-.25,0,1],[.2,.06,.8],[0,-.24,.9]]){cone(x,0,z,.09*s,.26*s,8,hex('#b5653e'),.19*s);cone(x,.26*s,z,.19*s,.18*s,8,hex('#b5653e'),.07*s);cone(x,.44*s,z,.09*s,.06*s,8,hex('#c47a50'),.1*s)}},()=>{barrel(-.25,0);crate(.2,0,0,.36);crate(.2,.29,0,.28)},
 ()=>{for(const x of[-.55,.55])box(x,0,0,.06,1,.06,WOOD);for(let i=0;i<6;i++){quad(Pt(-.5+i*.17,.95,0),Pt(-.36+i*.17,.95,0),Pt(-.4+i*.17,.3+i%2*.12,.05),Pt(-.47+i*.17,.3+i%2*.12,.05),hex('#3f7f86').map(v=>v*(i%2?.8:1.1)),0,null,1)}box(0,.95,0,1.2,.05,.05,WOOD)},()=>bike(0,0),()=>{for(let i=0;i<4;i++)cone(0,i*.06,0,.3-i*.03,.07,10,hex('#c9b184'),.29-i*.03);box(.4,0,0,.05,.5,.05,INK);cone(.4,.4,0,.13,.16,6,RED,.05)}],
[()=>bench(hex('#7a4e30')),()=>{for(let i=0;i<4;i++)for(let j=0;j<5-i;j++)cone(-.36+j*.18+i*.09,i*.15,.0,.085,.16,6,i+j&1?hex('#8a6238'):hex('#a87d4c'),.085)},()=>{const w=hex('#d5dfee');cone(0,0,0,.28,.3,9,w,.24);cone(0,.28,0,.2,.26,9,w,.17);cone(0,.52,0,.14,.2,9,w,.1);cone(0,.72,0,.14,.13,8,INK,.12);box(0,.62,.15,.04,.04,.14,hex('#e88a3a'));box(0,.5,.02,.3,.06,.28,RED)},
 ()=>{for(const x of[-.16,.16]){box(x,.02,0,.05,.05,1,RED);box(x,.02,.5,.05,.2,.05,RED)}for(let i=0;i<5;i++)box(0,.16,-.34+i*.15,.42,.035,.11,hex('#a87d4c'))},()=>{barrel(0,0);for(const x of[-.12,.02,.14])box(x,.35,.02,.045,1.1,.03,of(SH,x*9|0))},()=>{box(0,0,0,.09,1.5,.09,WOOD);box(.16,1,.06,.6,.2,.04,hex('#cda66a'));box(-.1,.72,.06,.5,.18,.04,CR)}]];
/* put: niz svetiljki [x,y,ugao,strana] */
function street(ls,tn,ok){ls.forEach(([x,y,a],i)=>{const u=x+cos(a)*7,v=y+sin(a)*7;if(ok(u,v)){at(u,v,-a+PI);const f=P[tn];f[(i*5+tn)%f.length]()}
 /* sijalice preko ulice */
 if(i%6==2&&tn<2){const nx=-sin(a),ny=cos(a),X=x-nx*0,Y=y-ny*0,X2=x+K.over(a,x,y)[0]*16,Y2=y+K.over(a,x,y)[1]*16;if(!ok(X2,Y2,1))return;at(X,Y,0);const h0=pos()[2]+2.55,x0=pos()[0],z0=pos()[1];box(0,2,0,.045,.65,.045,INK);at(X2,Y2,0);const h1=pos()[2]+2.55,x1=pos()[0],z1=pos()[1];box(0,0,0,.08,2.65,.08,INK);
  const c=[WARM[0],[1,.35,.2],[.45,.85,.6],[.5,.7,1]];at(X,Y,0,0);const bx=pos()[0],bz=pos()[1];let pr=null;for(let k=0;k<=10;k++){const t=k/10,q=[x0+(x1-x0)*t-bx,h0+(h1-h0)*t-sin(t*PI)*.42,z0+(z1-z0)*t-bz];if(pr)quad(Pt(pr[0],pr[1],pr[2]),Pt(...q),Pt(q[0],q[1]+.03,q[2]),Pt(pr[0],pr[1]+.03,pr[2]),INK,0,null,1);if(k&&k<10){const e=c[(k+i)%4];box(q[0],q[1]-.15,q[2],.1,.13,.1,e,.87);dot(q[0],q[1]-.1,q[2],e);if(k==5)lamp(q[0],q[1]-.1,q[2],[1,.6,.3],.45)}pr=q}}})}
return{trim,house,street,bench}};
