// Tvoj sto u centrali: svaka stvar na stolu otvara deo igre. I postolje na kom se okreće jedan lik.
// Your desk in the switchboard: every thing on it opens a part of the game. Also the stand where one figure turns.
// Raspored se računa u pikselima ekrana, pa se odatle spušta na ploču stola, zato nazivi uvek stoje pod svojim predmetom.
window.DeskOf=K=>{
const{gl,P,mesh,own,box,cone,blob,quad,disc,pan,Pt,hex,M,mul,model,look,eyeOf,px,shade,flush,WOOD,STONE,INK,room,deeds}=K,{sin,cos,min,max,abs,PI,hypot,floor}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
function tap(x,y,z,w,h,d,w2,d2,col,dx=0,dz=0,e=0){const o=Pt(x+dx/2,y+h/2,z+dz/2),b=[[-1,1],[1,1],[1,-1],[-1,-1]],lo=b.map(([a,q])=>Pt(x+a*w/2,y,z+q*d/2)),hi=b.map(([a,q])=>Pt(x+dx+a*w2/2,y+h,z+dz+q*d2/2));for(let i=0;i<4;i++){const j=(i+1)%4;quad(lo[i],lo[j],hi[j],hi[i],col,e,o)}quad(...hi,col,e,o);quad(...lo,col,e,o)}
const cyl=(x,y,z,r,h,n,col,e=0)=>cone(x,y,z,r,h,n,col,r,e);
const RED=hex('#c23b2c'),DR=hex('#8f2a1f'),BR=hex('#d9a441'),CR=hex('#f0e2c0'),TE=hex('#2f7f86'),DK=hex('#23222b'),ST=hex('#9aa1ad'),LIT=[1,.78,.38],W=hex('#f3eee2'),GR=hex('#5a8a4e'),NV=hex('#26365c');
/* ravna ploča okrenuta nagore */
const flat=(x,y,z,w,d,col,e=0)=>quad(Pt(x-w/2,y,z+d/2),Pt(x+w/2,y,z+d/2),Pt(x+w/2,y,z-d/2),Pt(x-w/2,y,z-d/2),col,e,null,1);
/* predmeti su oko jedinice široki, sede na y=0 i gledaju ka igraču (+z) */
const PARTS={
 desk(){for(let j=0;j<22;j++)for(let i=0;i<9;i++){const k=.78+((i*37+j*53)%17)/17*.34,x=-18+i*4+(j%2)*1.7;box(x+2,-.3,.55+j*1.1,3.97,.3,1.07,hex('#7d4f30').map(v=>v*k))}box(0,-.5,-.1,40,.62,.3,hex('#4a2c1a'));box(0,.12,-.1,40,.05,.36,BR);box(0,-3,.1,40,2.6,.1,hex('#3a2215'))},
 body(){tap(0,0,0,1.24,.12,.98,1.2,.94,DR);tap(0,.12,0,1.16,.42,.9,.74,.5,RED,0,-.06);for(const x of[-.3,.3]){box(x,.5,-.06,.13,.2,.34,RED);box(x,.62,-.06,.17,.1,.12,DR)}for(const x of[-.5,.5])for(const z of[-.36,.36])cyl(x,-.03,z,.08,.06,7,DK)},
 dial(){cyl(0,0,0,.29,.05,16,BR);cyl(0,.05,0,.1,.03,10,CR);for(let i=0;i<10;i++){const a=i/10*TAU*.86+.5;cyl(cos(a)*.2,.045,sin(a)*.2,.045,.012,7,DK)}},
 horn(){tap(0,0,0,.86,.13,.17,.78,.15,RED);for(const s of[-1,1]){cyl(s*.46,-.1,0,.17,.2,10,RED);cyl(s*.46,-.13,0,.135,.05,10,DK)}},
 map(){const g=hex('#cdbf8e'),q=hex('#dccfa0');for(let i=0;i<4;i++){const x=-.6+i*.4,u=i%2,a=Pt(x-.2,u?.1:.02,.42),b=Pt(x+.2,u?.02:.1,.42),c=Pt(x+.2,u?.02:.1,-.42),d=Pt(x-.2,u?.1:.02,-.42);quad(a,b,c,d,i%2?g:q,0,null,1)}
  const P0=[[-.62,.24],[-.4,.02],[-.16,.16],[.08,-.12],[.32,.04],[.56,-.24]];P0.forEach(([x,z],i)=>{cyl(x,.075,z,.055,.03,8,RED);if(i){const[a,b]=P0[i-1];for(let k=1;k<4;k++)box(mix(a,x,k/4),.09,mix(b,z,k/4),.045,.02,.045,DR)}});box(-.3,.09,-.25,.28,.02,.16,GR);box(.3,.09,.27,.26,.02,.14,hex('#5f8fa8'));cone(.56,.1,-.24,.02,.3,6,ST);blob(.56,.46,-.24,.1,.19,8,RED)},
 glass(){for(const y of[0,1.02])cyl(0,y,0,.36,.09,12,WOOD);for(let i=0;i<3;i++){const a=i/3*TAU+.5;box(cos(a)*.29,.05,sin(a)*.29,.05,1,.05,BR)}cone(0,.09,0,.25,.47,12,[.5,.68,.78],.04);cone(0,.55,0,.04,.47,12,[.5,.68,.78],.25);cone(0,.1,0,.27,.2,12,LIT,.05,1.1);cone(0,.78,0,.17,.2,12,LIT,.27,1.1);box(0,.3,0,.02,.5,.02,LIT,2)},
 cal(){tap(0,0,-.05,.9,.09,.5,.86,.46,WOOD);tap(0,.09,-.05,.8,.86,.24,.8,.08,W,0,-.16);tap(0,.72,-.02,.82,.24,.18,.82,.12,RED,0,-.05);for(let r=0;r<3;r++)for(let c=0;c<5;c++)box(-.28+c*.14,.16+r*.17,.115-r*.035,.07,.08,.03,r==1&&c==3?RED:hex('#8d8676'));for(const x of[-.24,0,.24])cyl(x,.94,-.12,.035,.1,7,BR)},
 kiosk(){deeds.THING.kiosk()},
 house(){box(0,0,0,.96,.62,.74,hex('#cfae7a'));const o=Pt(0,.6,0),a=[[-.56,.62,.46],[.56,.62,.46],[.56,.62,-.46],[-.56,.62,-.46]].map(q=>Pt(...q)),t=[Pt(-.5,1.04,0),Pt(.5,1.04,0)],r=hex('#a5402f');quad(a[0],a[1],t[1],t[0],r,0,o);quad(a[2],a[3],t[0],t[1],r,0,o);quad(a[1],a[2],t[1],t[1],hex('#cfae7a'),0,o);quad(a[3],a[0],t[0],t[0],hex('#cfae7a'),0,o);for(const x of[-.3,.3])pan(x,.3,.38,.2,.2,0,LIT,2);box(0,0,.37,.2,.42,.04,DR);box(.06,.2,.4,.04,.04,.03,BR);box(.3,.8,-.12,.13,.36,.13,hex('#8a5a48'));box(-.28,.98,0,.025,.5,.025,DK);blob(-.28,1.5,0,.05,.09,6,[1,.3,.15],2);tap(0,-.02,0,1.3,.04,1.02,1.26,1,GR)},
 album(){tap(0,0,0,1.02,.2,.78,1.02,.78,NV);box(.02,.03,.02,1,.13,.78,W);tap(0,.18,0,1.04,.06,.8,1.02,.78,NV);for(const x of[-.44,.44])for(const z of[-.32,.32])box(x,.2,z,.14,.05,.14,BR);cyl(-.02,.24,.1,.1,.05,9,BR);const y=.24;cyl(-.02,y,-.06,.2,.06,10,WOOD);cyl(-.02,y+.06,-.06,.06,.18,8,BR);cone(-.02,y+.22,-.06,.09,.36,12,BR,.27);for(const s of[-1,1]){box(-.02+s*.32,y+.4,-.06,.05,.16,.05,BR);box(-.02+s*.27,y+.54,-.06,.12,.04,.05,BR);box(-.02+s*.25,y+.38,-.06,.13,.04,.05,BR)}},
 book(){tap(0,0,0,1.24,.05,.84,1.24,.84,hex('#7a3a2c'));for(const s of[-1,1]){tap(s*.3,.05,0,.58,.1,.76,.54,.74,W,s*.02);for(let i=0;i<5;i++)box(s*.3,.15,-.26+i*.12,.36-(i%2)*.08,.012,.03,s<0&&i<1?RED:hex('#8d8676'))}box(0,.1,.43,.06,.02,.22,RED);tap(.62,.2,.02,.05,.05,.7,.05,.7,BR);box(.62,.2,-.36,.05,.05,.08,RED)},
 radio(){const w=hex('#8f5a36');tap(0,0,0,1.24,.06,.56,1.2,.52,WOOD);box(0,.06,0,1.16,.7,.5,w);tap(0,.76,0,1.16,.08,.5,1.04,.4,w);for(let i=0;i<6;i++)box(-.3,.16+i*.09,.255,.46,.04,.02,hex('#e0c691'));box(.28,.46,.255,.46,.2,.02,LIT,1.5);box(.33,.46,.27,.02,.2,.02,RED,1);for(const x of[.14,.42]){cyl2(x,.24,.27,.085,BR)}box(.46,.84,-.12,.02,.86,.02,ST);blob(.46,1.7,-.12,.04,.07,6,ST)},
 cork(){tap(0,0,-.1,1.3,.08,.3,1.26,.26,WOOD);box(0,.06,-.12,1.3,.94,.08,WOOD);box(0,.12,-.07,1.18,.82,.04,hex('#b98a56'));const q=[[-.4,.66,W],[0,.72,CR],[.4,.64,W],[-.22,.32,CR],[.26,.3,W]];q.forEach(([x,y,c],i)=>{box(x,y-.1,-.04,.26,.24,.02,c);box(x,y-.03,-.028,.14,.11,.012,NV);blob(x,y+.12,-.02,.035,.07,6,RED)});for(const[a,b]of[[0,1],[1,2],[1,3],[3,4],[2,4]])for(let i=1;i<9;i++){const u=i/9;box(mix(q[a][0],q[b][0],u),mix(q[a][1],q[b][1],u)+.12,-.01,.035,.02,.012,RED)}},
 /* svet 3: planina u snegu, žičara i zvezda koja je zapela o vrh */
 brdo(){const N=hex('#c9d6ee'),K=hex('#565a70');for(let i=0;i<7;i++){const a=i/7*TAU;blob(cos(a)*.5,.06,sin(a)*.44,.17,.16,6,[.72,.8,.95])}cyl(0,.04,0,.56,.1,12,N);for(const[x,z,r,h]of[[-.1,-.12,.4,.95],[.24,-.05,.28,.62]]){cone(x,.1,z,r,h,7,K);cone(x,.1+h*.52,z,r*.52,h*.5,7,N)}for(const[x,z]of[[-.34,.24],[.02,.32],[.4,.2]])cone(x,.1,z,.09,.26,6,hex('#26483f'));box(.2,.12,.3,.2,.14,.16,hex('#8a5c38'));tap(.2,.26,.3,.26,.09,.22,.04,.22,N);const q=[1,.86,.4];for(let i=0;i<5;i++){const a=i/5*TAU+Math.PI/2,o=(t,r)=>Pt(-.06+cos(t)*r,1.12+sin(t)*r,.02);quad(o(a-.63,.06),o(a+.63,.06),o(a,.16),o(a,.16),q,2,null,1)}},
 ship(){cyl(0,0,0,.6,.06,14,hex('#2f6f86'));for(let i=0;i<7;i++){const a=i/7*TAU;blob(cos(a)*.48,.08,sin(a)*.44,.11,.12,6,[.75,.9,.95])}tap(0,.07,0,.5,.24,.26,.86,.38,RED);box(0,.3,0,.84,.05,.4,W);box(-.18,.34,0,.24,.18,.24,W);box(.08,.3,0,.035,.86,.035,WOOD);const o=Pt(.1,.7,-.3);quad(Pt(.12,.42,.02),Pt(.5,.42,.02),Pt(.12,1.08,.02),Pt(.12,1.08,.02),W,0,null,1);quad(Pt(.04,.42,.02),Pt(-.2,.56,.02),Pt(.04,1,.02),Pt(.04,1,.02),CR,0,null,1);box(.08,1.16,.04,.16,.09,.02,RED)},
 stand(){cyl(0,0,0,.62,.07,16,WOOD);cyl(0,.07,0,.58,.02,16,GR)},
 lamp(){cyl(0,0,0,.42,.08,12,BR);tap(0,.08,0,.08,1.1,.08,.07,.07,BR,-.22);tap(-.22,1.14,0,.07,.8,.07,.06,.06,BR,.5);cone(.42,1.62,.1,.5,.42,14,hex('#3f6b4c'),.16);cyl(.42,1.6,.1,.4,.03,12,[1,.9,.62],2)},
 mug(){cyl(0,0,0,.24,.44,12,W);cyl(0,.44,0,.2,.015,12,hex('#3a2216'));box(.29,.1,0,.05,.26,.06,W);box(.25,.32,0,.1,.05,.06,W);box(.25,.08,0,.1,.05,.06,W);box(0,.2,.2,.24,.08,.09,RED)},
 papers(){for(let i=0;i<4;i++){const x=i*.12,z=i*.07;flat(x,.012+i*.012,z,.95,1.2,i%2?CR:W)}for(let i=0;i<6;i++)flat(.3,.055,-.2+i*.13,.6-(i%3)*.12,.03,hex('#9a9282'));flat(.12,.056,-.33,.24,.06,RED)},
 plinth(){cyl(0,-.24,0,1.5,.12,40,hex('#4a2c1a'));cyl(0,-.12,0,1.32,.12,40,WOOD);/* prsten od mesinga, tamnija ploča i meka senka pod nogama */cyl(0,-.03,0,1.34,.045,40,BR);cyl(0,.0,0,1.25,.021,40,hex('#8a5a38'));const r=[1.25,.95,.72,.5,.3],q=[.92,.8,.6,.38,.2],p=(a,k)=>Pt(cos(a)*k,.026,sin(a)*k),C=hex('#8a5a38');for(let j=0;j<5;j++)for(let i=0;i<40;i++){const a=i/40*TAU,b=(i+1)/40*TAU,k=r[j+1]||0;quad(p(a,r[j]),p(b,r[j]),p(b,k),p(a,k),C.map(v=>v*q[j]),0,null,1)}}};
const cyl2=(x,y,z,r,col)=>{const o=Pt(x,y,z-.1),p=(a,k,d)=>Pt(x+cos(a)*k,y+sin(a)*k,z+d);for(let i=0;i<10;i++){const a=i/10*TAU,b=(i+1)/10*TAU;quad(p(a,r,0),p(b,r,0),p(b,r*.8,.09),p(a,r*.8,.09),col,0,o);quad(p(a,r*.8,.09),p(b,r*.8,.09),Pt(x,y,z+.09),Pt(x,y,z+.09),DK,0,o)}};
const MS={},part=k=>MS[k]??=(()=>{const d=own(PARTS[k]);return{m:mesh(d,[3,3,3,1]),n:d.length/10}})();
/* kako se šta crta: [deo, matrica u prostoru predmeta]. t vreme, h koliko je podignut (0..1) */
const DRAW={
 phone(t,h,put){const r=max(0,sin(t*1.35)-.1)>.3?1:0,s=r*sin(t*46);put('body',M([0,0,0],0,0,s*.012));put('dial',M([0,.42,.27],sin(t*.7)*.3+h*2,.82));put('horn',M([s*.012,.74+r*.05+abs(s)*.03+h*.34,-.06],h*.12,0,s*.05-h*.16))},
 team(t,h,put,out,B){put('stand',M([0,0,0],0,0,0,1.1));[['roga',0,-.24],['todorac',-.33,.08],['drekavka',.34,.14]].forEach(([i,x,z],j)=>room.figure(i,t+j*1.7,h>.3?'cheer':sin(t*.6+j*2)>.55?'wave':'stand',mul(B,M([x*1.1,.1,z*1.1],0,0,0,.45)),out))},
 glass(t,h,put){const u=(t*.09)%1,f=u>.9?(u-.9)*10:0;put('glass',M([0,f?sin(f*PI)*.3:0,0],sin(t*.4)*.3,-.34,0))},
 kiosk(t,h,put,out,B){put('kiosk',M([0,0,0],-.25,0,0,.52));room.figure('svraka',t,h>.3?'prica':'bleji',mul(B,M([.34,.2,.3],-.1,0,0,.3)),out)},ship(t,h,put){worldOf(seaNext()||0)>1?put('brdo',M([0,0,.12],-.3+sin(t*.4)*.12,0,0,.82)):put('ship',M([0,0,0],-.35+sin(t*.5)*.1,sin(t*1.3)*.03,sin(t*1.1)*.06))},
 radio(t,h,put){put('radio',M([0,abs(sin(t*4.2))*.018,0],-.16))},cork(t,h,put){put('cork',M([0,0,0],-.1,-.16))},house(t,h,put){put('house',M([0,0,0],.4))},cal(t,h,put){put('cal',M([0,0,0],-.18))},map(t,h,put){put('map',M([0,0,0],.14))},album(t,h,put){put('album',M([0,0,0],.2))},book(t,h,put){put('book',M([0,0,0],-.12))}};
/* ---------- raspored / layout ---------- */
function grid(n,w,h,top){const c=[],H=h-top-(w<h?(h>700?30:8):h*.045);/* n je broj predmeta bez telefona */
 if(w<h){const rows=n<6?3:n<9?3.6:4.15,ch=min(H/rows,w/2.5),cw=w/3;let y=top+ch*.52+max(0,(H-ch*rows)/2),k=0;const row=(m,y0)=>{for(let i=0;i<m;i++,k++)c.push([w/2+(i-(m-1)/2)*cw,y0,cw,ch])};
  const ph=[w/2,y+ch*.12,cw*1.24,ch*1.24],side=y+ch*.1;c.push(ph);k=1;c.push([cw*.44,side,cw*.86,ch],[w-cw*.44,side,cw*.86,ch]);let left=n-2;y+=ch*1.16;while(left>0){const m=left==4?2:min(3,left);row(m,y);left-=m;y+=ch}return c}
 const a=n>5?2:1,cols=Math.ceil(n/a),pad=max(14,w*.02),big=min((w-pad*2)*.24,H*1.02),cw=min((w-pad*2-big)/cols,H/a*1.2),x0=(w-big-cw*cols)/2;c.push([x0+big/2,top+H*.5,big,H*.86]);for(let i=0;i<n;i++){const r=i/cols|0,m=r==a-1?n-cols*r:cols;c.push([x0+big+(i%cols+.5+(cols-m)/2)*cw,top+H*(r+.5)/a,cw,H/a])}return c}
const FOV=.56,TN=Math.tan(FOV/2);let T=0,up={},cells=[],spinA=.3,spinV=0,held=0,act0=-9,lastId='',seenT=-9,dNow=0,yNow=0,dT=-9;
function cast(list,R,dir){const L=look(dir,[0,0,0]),lm=mul(new Float32Array([1/R,0,0,0,0,1/R,0,0,0,0,-2/60,0,0,0,-1,1]),L.m);return[room.cast(list,lm),lm,dir]}
function paint(list,floorN,cv,VP,eye,sh,lights,t,moon,amb){
 K.bind();gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P.m.p);const U=P.m.u,D=new Float32Array(40),E=new Float32Array(30);lights.forEach(([p,q,i,k],j)=>{D.set([...p,k],j*4);E.set(q.map(v=>v*i),j*3)});
 const l=hypot(...sh[2]);gl.uniformMatrix4fv(U('uVP'),false,VP);gl.uniformMatrix4fv(U('uL'),false,sh[1]);gl.uniform3fv(U('uEye'),eye);gl.uniform3fv(U('uMoon'),sh[2].map(v=>v/l));gl.uniform3fv(U('uMC'),moon);gl.uniform3fv(U('uSky'),amb);gl.uniform3fv(U('uGnd'),amb.map(v=>v*.6));gl.uniform3fv(U('uFog'),[.02,.03,.07]);gl.uniform1f(U('uT'),t);for(const[a,b]of[['uPow',0],['uF0',999],['uFD',0],['uMist',0],['uWhite',0],['uSh',1],['uSea',-99]])gl.uniform1f(U(a),b);gl.uniform4fv(U('uD'),D);gl.uniform3fv(U('uDC'),E);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,K.lm());gl.uniform1i(U('uLM'),1);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sh[0]);gl.uniform1i(U('uS'),0);
 for(const[q,m]of list){gl.uniformMatrix4fv(U('uM'),false,m);gl.bindVertexArray(q.m.a);gl.drawArrays(gl.TRIANGLES,0,q.n)}}
const proj=(L,as,ox,oy)=>{const n=.5,f=160;return mul(new Float32Array([1/(TN*as),0,0,0,0,1/TN,0,0,-ox,-oy,-(f+n)/(f-n),-1,0,0,-2*f*n/(f-n),0]),L.m)};
/* s: items [vrsta...] (prvi je telefon), hot, top, calm. Vraća ćelije u pikselima. */
function frame(dt,s,w,h,cv){T+=dt;const t=s.calm?1:T,D=20,c={x:0,y:0,z:0,d:D,p:w<h?.86:.8,a:0},eye=eyeOf(c),L=look(eye,[0,0,0]),as=w/h,upx=D*2*TN/h,VP=proj(L,as,0,0);
 const ray=(X,Y)=>{const a=(X/w*2-1)*TN*as,b=(1-Y/h*2)*TN,d=[0,1,2].map(i=>L.f[i]+L.r[i]*a+L.u[i]*b),k=-eye[1]/d[1];return[eye[0]+d[0]*k,0,eye[2]+d[2]*k,k/D]};
 cells=grid(s.items.length-1,w,h,s.top);const zb=ray(w/2,s.top-h*.012)[2],list=[[part('desk'),model([0,0,zb],0)]],solo=[];
 cells.forEach(([X,Y,cw,ch],i)=>{const k=s.items[i],hot=s.hot==k?1:0;up[k]=mix(up[k]||0,hot,1-Math.exp(-dt*14));const g=up[k],side=min(cw*.98,ch*(i?.76:.8)),p=ray(X,Y+ch*(i?{glass:.1,radio:.06,album:.06,cal:.06,ship:.04}[k]||.02:.04)),S=side*upx*p[3]*({team:.68,glass:.74,map:.62,house:.68,radio:.68}[k]||.72),B=model([p[0],g*.12*S,p[2]],-p[0]*.05,S*(1+g*.06));DRAW[k](t+i*1.3,g,(q,m)=>solo.push([part(q),mul(B,m)]),solo,B);if(i==0){const r=sin(t*1.35)>.4;if(r&&!s.calm)for(let j=0;j<2;j++){const u=(t*1.6+j*.5)%1;K.ring(p[0],.03,p[2],S*(.7+u*.5),.12*S,[1,.45,.2],.35*(1-u))}}});
 /* ukrasi uz ivice, samo gde ima mesta */const tall=w<h,pl=ray(tall?w*1.0:w*.985,s.top+(tall?6:h*.03)),pm=ray(tall?w*.03:w*.03,s.top+h*(tall?.016:.05)),q=(tall?.85:1.15);
 if(tall||h>560)solo.push([part('lamp'),model([pl[0]-(tall?.3:-.35),0,pl[2]+.25],PI+.35,q)]);if(!tall||h>760)solo.push([part('mug'),model([pm[0]+.35,0,pm[2]+.2],.5,q*.8)]);
 list.push(...solo);const sh=cast(list.slice(1),8.5,[-6,15,3.5]);
 const cx=ray(w/2,s.top+(h-s.top)*.45),lamp=[pl[0]-1.1,2.6,pl[2]+.9];
 paint(list,0,cv,VP,eye,sh,[[lamp,[1,.74,.4],2.6,.05],[[cx[0]-1.5,4.5,cx[2]],[1,.7,.42],1.5,.045],[[cx[0],3.6,cx[2]+3.5],[1,.78,.55],1,.05]],t,[.5,.42,.4],[.2,.19,.26]);
 px([lamp[0]+.1,1.55*q*.95,lamp[2]-.6],[.7,.45,.18],0,3.4);if(!s.calm&&(!tall||h>760))for(let i=0;i<4;i++){const u=(t*.25+i/4)%1,a=.13*sin(u*PI);px([pm[0]+.35+sin(t+i*2)*.06,.5+u*.9,pm[2]+.2],[a,a,a],a*.5,.3+u*.6)}
 flush(VP,cv.height/2/TN);return cells}
/* postolje: s.id lik, rect gde treba da stane */
let from=null,slT=9,slD=1;const sets=window.SetsOf?.(K,{tap,cyl});
function stage(dt,s,w,h,cv){T+=dt;const t=s.calm?1:T,r=s.rect;if(s.id!=lastId){/* stari lik odlazi u stranu sa svojim kulisama, novi dolazi za njim */from=lastId&&T-seenT<.4&&!s.calm&&!(s.id=='zver'||lastId=='zver')?lastId:null;slT=from?0:9;slD=s.dir||1;lastId=s.id;act0=T+(from?.3:0);spinV=s.calm||from?0:5;spinA=from?-.9*slD:-1.2}seenT=T;slT+=dt;
 if(!held){spinA+=spinV*dt;spinV*=Math.exp(-dt*2.6);const o=spinA-TAU*Math.round(spinA/TAU)-.12;if(abs(spinV)<.6)spinA-=o*(1-Math.exp(-dt*(from&&slT<.6?1.2:2.2)))}
 const tall=id=>room.F[id].k*(id=='zver'?2.35:2.05),tl=tall(s.id),q=h/(2*TN),dd=k=>max((k+1.1)*q/r.h,3.1*q/r.w);dNow=dNow&&T-dT<.4?mix(dNow,dd(tl),1-Math.exp(-dt*9)):dd(tl);yNow=dNow&&T-dT<.4?mix(yNow,tl*.46,1-Math.exp(-dt*9)):tl*.46;dT=T;
 const c={x:0,y:yNow,z:0,d:dNow,p:.16,a:0},eye=eyeOf(c),L=look(eye,[0,c.y,0]),ox=(r.x+r.w/2)/w*2-1,oy=1-(r.y+r.h/2)/h*2,VP=proj(L,w/h,ox,oy);
 const list=[[part('desk'),model([0,-.24,-3.2],0)]],W=min(9,dNow*TN*(w/h)+2.6),e=1-(1-min(1,slT/.62))**3,one=(id,x,a,md,tt)=>{const B=model([x,0,0],0);list.push([part('plinth'),B]);sets?.put(id,B,tt,list);room.figure(id,tt,md,mul(B,M([0,0,0],a)),list)};
 room.look=s.lk?1:0;if(from&&slT<.62)one(from,-slD*W*e,-slD*(.2+e),'walk',T);else from=null;
 one(s.id,from?slD*W*(1-e):0,spinA,s.calm?'stand':from?'walk':T-act0<1.7?'wave':T-act0<5?room.TRADE[s.id]:'stand',t);
 const lg=sets?.light(s.id)||[1,.8,.6],sh=cast(list.slice(1),4.5,[-5,12,7]);paint(list,0,cv,VP,eye,sh,[[[2.6,3.4,3.2],[1,.8,.56],2.1,.08],[[-3,2.6,-1.2],[.42,.6,1],1.6,.1],[[-1.2,1.8,4.6],[1,.9,.8],.7,.07],[[0,2.7,-.55],lg,1.5,.35],[[1.7,.7,-.4],lg,.9,.7],[[-1.7,.7,-.4],lg,.9,.7]],t,[.62,.56,.5],[.17,.18,.27]);
 room.look=0;if(!s.calm)sets?.dust(s.id,from?slD*W*(1-e):0,t,tl+.6);
 flush(VP,cv.height/2/TN)}
const kit={tap,cyl,flat,paint,proj,cast,TN,make(f){const d=own(f);return{m:mesh(d,[3,3,3,1]),n:d.length/10}}};
return{kit,frame,stage,grid,PARTS,DRAW,spin(v){spinA+=v;spinV=v*30},hold(v){held=v},act(){act0=T-1.7}}};
