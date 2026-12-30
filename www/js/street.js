// Život u gradu i kiša / town life and rain: walkers, cars, cats, birds, lightning.
// Zove ga world.js. Ništa ovde ne utiče na pravila igre, samo na sliku.
window.StreetOf=K=>{
const{shell,tyre,gl,mesh,own,box,cone,blob,pan,hex,M,mul,model,px,ft,shade,route,PATH,LOC,flr,vanY,room,prog,INK}=K,{sin,cos,hypot,min,max,abs,floor,PI}=Math,TAU=PI*2;
const mk=f=>{const d=own(f);return{m:mesh(d,[3,3,3,1]),n:d.length/10}},memo={},part=(k,f)=>memo[k]??=mk(f),hsh=n=>{const v=sin(n*127.1+3.7)*43758.5;return v-floor(v)};
const mixA=(a,b,k)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return a+d*k};

/* ---------- delovi / parts ---------- */
const COAT=['#4f6f8f','#8a4a4a','#5d7350','#7a6a94','#b07c42'],SKIN=['#e2b08c','#c98f6a','#f0c8a4','#a9714e','#dba57f'],HAIR=['#3a2a22','#8d8d92','#6b3f22','#221d24','#b98d4a'],CARS=['#c8472f','#d9d3c4','#3f7f86','#d9a441'],BROLLY=['#b5382b','#2f5f66','#2a2430','#d9a441'];
const man=i=>part('p'+i,()=>{const c=hex(COAT[i]),s=hex(SKIN[i]);box(0,-.08,0,.58,.8,.36,c);for(const x of[-.36,.36]){box(x,.05,0,.16,.62,.2,c);box(x,-.08,0,.14,.14,.16,s)}box(0,.74,0,.42,.44,.4,s);box(0,1.06,-.03,.48,.2,.46,hex(HAIR[i]));if(i%2)box(0,.72,-.2,.46,.5,.12,hex(HAIR[i]))}),
 leg=part('leg',()=>{box(0,-.78,0,.2,.8,.24,hex('#2f3448'));box(0,-.78,.07,.21,.13,.36,INK)}),
 brolly=i=>part('u'+i,()=>{cone(0,1.35,0,.95,.36,9,hex(BROLLY[i]));box(0,.3,.0,.05,1.1,.05,INK)}),
 car=i=>part('c'+i,()=>{const c=hex(CARS[i]),g=hex('#ffd998');K.mt(c,5);const M1=hex('#9aa1ad');shell([[-.99,.66,.3,.54],[-.93,.8,.22,.64],[-.6,.88,.19,.68],[.4,.88,.19,.68],[.82,.84,.2,.62],[.95,.76,.24,.56],[1,.6,.32,.48]],c,0,5,24);/* kabina: osvetljena stakla, stubići i krov */shell([[-.72,.7,.6,.72],[-.55,.72,.6,.99],[.2,.72,.6,.99],[.46,.7,.6,.72]],g,.7,7,20);shell([[-.62,.6,.95,1],[-.5,.72,.95,1.07],[.1,.72,.95,1.07],[.25,.6,.95,1]],c,0,5,16);
  for(const z of[-.36,.36]){box(-.14,.62,z,.07,.36,.05,c);for(const[a,b,q]of[[-.72,-.57,-1],[.46,.22,1]]){const s=z<0?-1:1,p=(x,y,k)=>K.Pt(x,y,s*k),o=[0,.8,0],e=-.05;for(const[k0,k1]of[[.372,.352]])K.quad(p(a-q*.1,.62,k0),p(a+q*.02,.62,k0),p(b+q*.03,1,k1),p(b-q*.08,1,k1),c,e,o);K.quad(p(a+q*.02,.62,.372),p(b+q*.03,1,.352),p(b+q*.03,1,.28),p(a+q*.02,.62,.29),c,e,o)}}for(const q of[-1,1.01])shell([[q-.03,.6,.24,.32],[q,.78,.22,.34],[q+.03,.6,.24,.32]],M1,0,4,10);for(const x of[-.58,.6])for(const z of[-1,1])tyre(x,.2,z*.39,.2,.13,z,M1);for(const z of[-.3,.3]){box(.985,.4,z*.9,.05,.13,.16,[1,.92,.7],2);box(-.985,.42,z*.9,.05,.12,.18,[1,.14,.08],2)}if(i==3)box(-.12,1.07,0,.8,.12,.5,hex('#6a452c'))}),
 cat=i=>part('m'+i,()=>{const c=hex(['#2d2a33','#d08a45','#cfc8bd'][i]);box(0,.2,0,.2,.22,.56,c);box(0,.34,.32,.24,.22,.22,c);for(const x of[-.08,.08]){cone(x,.54,.32,.05,.12,4,c);box(x*.7,.42,.44,.04,.05,.02,[.75,1,.35],2)}for(const x of[-.07,.07])for(const z of[-.2,.2])box(x,0,z,.07,.22,.07,c)}),
 tail=i=>part('t'+i,()=>{const c=hex(['#2d2a33','#d08a45','#cfc8bd'][i]);box(0,0,-.02,.07,.46,.07,c)}),
 birdB=sea=>part('b'+sea,()=>{const c=hex(sea?'#eef0f2':'#25232e');blob(0,-.12,0,.16,.26,6,c);box(0,-.07,.28,.14,.13,.5,c);cone(0,-.02,.6,.06,.08,4,hex('#e0a52e'))}),
 wing=sea=>part('w'+sea,()=>{const c=hex(sea?'#dfe4ea':'#1f1d27');box(.42,-.02,0,.8,.04,.3,c);box(.95,-.02,-.06,.4,.03,.18,sea?hex('#4c5160'):c)});

/* ---------- ko gde ide / who goes where ---------- */
const PAIRS=[[['kafana','toplana'],['groblje','stanica'],['pozoriste','suma'],['rudnik','reka']],[['solana','posta'],['kapela','olupina'],['ulica','hotel'],['kino','ribarnica']],[['pilana','zicara'],['jezero','vidikovac'],['katun','skakaonica']],[['krtice','okno'],['ponor','skela'],['opera','gljivar']]];
const towns={},R3=(x,y)=>[(x-500)/10,(y-320)/10];
const town=tn=>towns[tn]??=(()=>{const ks=Object.keys(PATH).filter(k=>(LOC[k][3]||0)==tn);
 return{peds:Array.from({length:15},(_,i)=>({k:ks[(i*5+2)%ks.length],u:hsh(i+tn*50),side:(i%2?1:-1)*(6.4+hsh(i*3)*2),v:7+hsh(i*7)*4,i,dir:i%3?1:-1,a:0,w:0})),
  cats:[0,1,2].map(i=>({k:ks[(i*7+4)%ks.length],u:.3+.2*i,side:i%2?11:-11,dir:1,w:2+i*2,a:0,i})),
  cars:PAIRS[tn].map(([a,b],i)=>({a:PATH[a].L*.82,b:PATH[b].L*.82,A:a,B:b,s:hsh(i+9)*PATH[a].L,dir:i%2?1:-1,w:0,h:null,i,off:3,v:0}))}})();
/* bočno od puta, desno od pravca */
const beside=(k,q,side)=>{const p=route(k,q);return[p.x-sin(p.a)*side,p.y+cos(p.a)*side,p.a]};

/* ---------- kiša i munje / rain and lightning ---------- */
const RVS=`#version 300 es
precision highp float;uniform mat4 uVP;uniform vec3 uC,uE;uniform vec4 uB;uniform float uT,uA;out float a;
vec3 h3(float n){return fract(sin(vec3(n*12.9898,n*78.233+1.7,n*37.719+4.1))*vec3(43758.5,22578.1,19642.3));}
void main(){vec3 h=h3(float(gl_InstanceID)+1.),S=vec3(uB.x,uB.y,uB.x);float v=.8+h.z*.4;vec3 m=h*S+vec3(-uT*uB.z*.16*v,-uT*uB.z*v,0.);vec3 lo=uC-S*vec3(.5,.3,.5);vec3 p=mod(m-lo,S)+lo;
 vec3 d=normalize(vec3(-.16,-1.,0.)),r=normalize(cross(d,uE-p));vec4 c=uVP*vec4(p,1.);float w=.0011*c.w;p+=gl_VertexID==2?d*uB.w:r*(gl_VertexID==0?w:-w);gl_Position=uVP*vec4(p,1.);a=(gl_VertexID==2?1.:.0)*uA*(.5+.5*h.y)*smoothstep(1.,4.,c.w);}`,
 RFS=`#version 300 es
precision highp float;in float a;out vec4 o;void main(){o=vec4(vec3(.62,.74,1.)*a,0.);}`;
let RP=null,va=null,storm=0,next=5,fl=0,bolt=null;
const rain={get flash(){return fl},onbolt:null,
 step(dt,amt,calm){fl=max(0,fl-dt*2.6);if(bolt&&(bolt.t+=dt)>.42)bolt=null;if(calm||amt<.75){next=3+Math.random()*5;return}
  if((next-=dt)<0){next=7+Math.random()*11;fl=.8;const x=-55+Math.random()*110;bolt={t:0,p:[[x,46,-62]]};for(let y=42,X=x;y>4;y-=4)bolt.p.push([X+=(Math.random()-.5)*7,y,-62]);rain.onbolt?.()}
  if(bolt&&bolt.t>.16&&bolt.t<.16+dt*1.5)fl=max(fl,.6)},
 /* munja iza brda */bolt(){if(!bolt)return;const f=(1-bolt.t/.42)*(bolt.t>.1&&bolt.t<.16?.3:1),c=[.8,.85,1.5];for(let i=1;i<bolt.p.length;i++){const a=bolt.p[i-1],b=bolt.p[i];for(const[w,k]of[[.35,1.6],[2.6,.22]])ft([[a[0]-w,a[1],a[2]],c,f*k],[[a[0]+w,a[1],a[2]],c,f*k],[[b[0]-w,b[1],b[2]],c,f*k],[[a[0]+w,a[1],a[2]],c,f*k],[[b[0]+w,b[1],b[2]],c,f*k],[[b[0]-w,b[1],b[2]],c,f*k])}},
 draw(VP,c,eye,T,amt,low){if(amt<.02)return;RP??=prog(RVS,RFS);va??=gl.createVertexArray();const d=min(110,max(10,c.d));gl.useProgram(RP.p);gl.uniformMatrix4fv(RP.u('uVP'),false,VP);gl.uniform3f(RP.u('uC'),c.x,c.y+d*.06,c.z+d*.12);gl.uniform3fv(RP.u('uE'),eye);gl.uniform4f(RP.u('uB'),d*1.15,d*.85,d*.95,d*.035);gl.uniform1f(RP.u('uT'),T%400);gl.uniform1f(RP.u('uA'),.44*amt);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.bindVertexArray(va);gl.drawArraysInstanced(gl.TRIANGLES,0,3,floor((low?500:1500)*amt));gl.depthMask(true)}};

/* ---------- jedan kadar / one frame ---------- */
/* s: {tn,cam,vans:[{m}],beast:[x,y,z]|null,wet,tod,calm,low,busy(x,z)} -> [[mreža, matrica, bezSenke]] */
function frame(dt,T,s){const o=[],w=town(s.tn),far=s.cam.d>58,near=(x,z)=>!far&&hypot(x-s.cam.x,z-s.cam.z)<17,t=s.calm?1.2:T,step=s.calm?0:min(dt,.1),wet=s.wet>.35,put=(q,m)=>o.push([q,m,far]);
 /* prolaznici: na kiši nose kišobrane, od protivnika beže */
 const n=s.low?5:15-floor(5*sin(min(1,s.tod)*PI));
 for(const p of w.peds.slice(0,n)){const L=PATH[p.k].L;if(p.w>0)p.w-=step;else{p.u+=p.dir*step*p.v*(wet?1.35:1)/L;if(p.u>.8||p.u<.1){p.u=min(.8,max(.1,p.u));p.dir*=-1;p.w=1+hsh(p.i+T)*3}}
  const[x,y,a]=beside(p.k,p.u,p.side),[X,Z]=R3(x,y);if(s.busy(X,Z))continue;p.a=mixA(p.a,PI/2-a+(p.dir<0?PI:0),min(1,step*7||1));const Y=flr(X,Z),run=s.beast&&hypot(X-s.beast[0],Z-s.beast[2])<13,S=.68,md=run?'scare':p.w>0?'stand':'walk',B=model([X,Y,Z],p.a,S),ph=t*(wet?9.5:8)+p.i*1.9,q=md=='walk'?sin(ph)*.55:0;
  shade([X,Y+.05,Z],.36);
  if(near(X,Z)&&room)room.figure('f'+p.i%5,t+p.i*1.3,md,B,o);
  else{const j=abs(q)*.08;put(man(p.i%5),mul(B,M([0,.78-j,0])));for(const k of[-1,1])put(leg,mul(B,M([k*.14,.78-j,0],0,k*q)))}
  if(wet&&!run)put(brolly(p.i%4),mul(B,M([.3,.95,.18],0,.1)))}
 /* mačke pretrče pa sednu */
 for(const c of w.cats){const L=PATH[c.k].L;if(c.w>0)c.w-=step;else{c.u+=c.dir*step*26/L;if(c.u>.75||c.u<.2){c.dir*=-1;c.u=min(.75,max(.2,c.u));c.w=3}else if(hsh(floor(T*2)+c.i*17)>.86)c.w=2+hsh(T+c.i)*6}
  const[x,y,a]=beside(c.k,c.u,c.side),[X,Z]=R3(x,y);if(s.busy(X,Z))continue;c.a=mixA(c.a,PI/2-a+(c.dir<0?PI:0),min(1,step*9||1));const run=c.w<=0,Y=flr(X,Z),B=mul(model([X,Y+(run?abs(sin(t*15))*.14:0),Z],c.a,.85),M([0,0,0],0,run?sin(t*15)*.16:-.24));put(cat(c.i),B);put(tail(c.i),mul(B,M([0,.38,-.26],0,-.5+sin(t*2+c.i)*.25,sin(t*3+c.i)*.4)))}
 /* automobili voze desnom stranom i sklone se kad naiđe kombi */
 for(const c of w.cars){const L=c.a+c.b,near2=s.vans.some(v=>v.m&&c.X!=null&&hypot(v.m[12]-c.X,v.m[14]-c.Z)<3.2);c.off+=((near2?5.6:3)-c.off)*min(1,step*4);c.v+=((c.w>0?0:near2?3:19)-c.v)*min(1,step*2.5);
  if(c.w>0)c.w-=step;c.s+=c.dir*c.v*step;if(c.s>L||c.s<0){c.s=min(L,max(0,c.s));c.dir*=-1;c.w=4+hsh(T+c.i)*6;c.v=0}
  const onA=c.s<c.a,k=onA?c.A:c.B,q=(onA?c.a-c.s:c.s-c.a)/PATH[k].L,p=route(k,q),h=p.a+(onA?PI:0)+(c.dir<0?PI:0);c.h=c.h==null?h:mixA(c.h,h,min(1,step*5));
  const x=p.x-sin(c.h)*c.off,y=p.y+cos(c.h)*c.off,[X,Z]=R3(x,y);c.X=X;c.Z=Z;if(s.busy(X,Z))continue;const Y=vanY(x,y),F=[cos(c.h),sin(c.h)],D=[-F[1],F[0]];put(car(c.i),model([X,Y,Z],-c.h,.86));
  if(c.w<=1||c.w>6)for(const e of[-.26,.26]){const b=[X+F[0]*.9+D[0]*e,Y+.42,Z+F[1]*.9+D[1]*e],g=(d,k,al)=>[[X+F[0]*d+D[0]*k,Y+.1,Z+F[1]*d+D[1]*k],[1,.9,.66],al];ft([b,[1,.9,.66],.2],g(4,e-.75,0),g(4,e+.75,0));px(b,[1,.88,.6],0,.62);px([X-F[0]*.9+D[0]*e,Y+.42,Z-F[1]*.9+D[1]*e],[1,.1,.05],0,c.v<9?.7:.42)}}
 /* ptice kruže, a pred kišom se sklone */
 const up=1-min(1,s.wet*1.6);if(up>.05&&!s.low)for(let i=0;i<5;i++){const[bx,by]=LOC[['crkva','luka','dom','opera'][s.tn]],a=t*(.2+i*.02)+i*1.3,r=7+i*2.1,X=(bx-500)/10+cos(a)*r,Z=(by-320)/10+sin(a)*r*.8,Y=11+i*1.1+sin(t*.6+i)*1.2,B=mul(model([X,Y,Z],-a,.95*up),M([0,0,0],0,0,.3)),f=sin(t*(s.tn?4.2:7)+i*2)*(sin(t*.5+i)>.1?.55:.08);o.push([birdB(s.tn),B,1],[wing(s.tn),mul(B,M([0,0,0],0,0,f)),1],[wing(s.tn),mul(B,M([0,0,0],PI,0,f)),1])}
 return o}
return{frame,rain}};
