// Glasovi velikih protivnika, Kucalovo kucanje, pobeda i poraz. Čuju se samo kad se nešto desi, nikad u pozadini.
// Voices of the major foes, the Knocker's knock, victory and defeat. They sound only when something happens, never in the background.
const{cry,kucni}=(()=>{const Z=WSR,zsin=Math.sin,T2=6.2832,
 /* svaki uzorak iz funkcije vremena */
 gen=(s,f)=>{const a=buf(s);for(let i=0;i<a.length;i++)a[i]=f(i/Z,i/a.length);return a},
 /* klizanje tona: f(t) je visina, h su jačine viših tonova */
 glide=(s,f,h,env)=>{let p=0;return gen(s,(t,u)=>{p+=T2*f(t,u)/Z;let x=0;for(let k=0;k<h.length;k++)x+=h[k]*zsin(p*(k+1));return x*env(t,u)})},
 mixIn=(a,b,at=0,v=1)=>{const s=at*Z|0;for(let i=0;i<b.length&&s+i<a.length;i++)a[s+i]+=b[i]*v;return a},
 gate=(a,ms=8)=>{const n=a.length,m=ms*Z/1e3|0;for(let i=0;i<m&&i<n;i++){a[i]*=i/m;a[n-1-i]*=i/m}return a},
 /* žica koja se trzne: tambura, ne sintisajzer */
 wire=(a,at,f,v,d=.996)=>{const n=Z/f|0,q=lowp(hiss(n),3800);let m=0;for(const x of q)m=Math.max(m,Math.abs(x));for(let i=at*Z|0,j=0;i<a.length;i++,j++){const k=j%n,y=q[k];a[i]+=y/m*v;q[k]=(y+q[(k+1)%n])*.5*d}return a},
 /* udarac u kamen: telo, pucanj i sitno kamenje */
 stone=(a,at,v=1)=>{for(const[f,d,q]of[[94,.075,1],[186,.05,.75],[331,.032,.6],[612,.018,.45],[1040,.009,.3]])ping(a,at,f,d,q*v);puff(a,at,.03,.9*v,3200,250);for(let i=0;i<7;i++)puff(a,at+.05+Math.random()*.25,.006+Math.random()*.012,.05+Math.random()*.13*v,6500,1500);return a};
Object.assign(WAVES,{
 knock:[0,()=>level(gate(stone(buf(.62),.004)),.95)],
 /* savršen udarac: tupo i odmah iza toga metal */
 slam:[0,()=>{const a=buf(1);mixIn(a,WAVES.thud[1](),0,.8);for(const[f,d,v]of[[523,.16,.3],[1187,.13,.24],[1931,.09,.17],[2843,.06,.1]])ping(a,.015,f,d,v);puff(a,.0,.05,.7,5000,900);return level(gate(a),.92)}],
 /* pobeda: četiri trzaja na tamburi i mali bubanj */
 strum:[0,()=>{const a=buf(1.5);[196,294,392,494,587].forEach((f,i)=>wire(a,.004+i*.034,f,.5));puff(a,.0,.05,.4,1400,120);return level(gate(a,14).map((x,i,q)=>x*Math.min(1,(1-i/q.length)*3)),.8)}],
 /* dobijena smena: kratka fraza na dve tambure, pa akord */
 fanf:[0,()=>{const a=buf(3);[[0,294],[.16,370],[.32,440],[.56,392],[.72,494]].forEach(([t,f])=>{wire(a,t,f,.55);wire(a,t+.012,f/2,.35)});[147,220,294,370,440,587].forEach((f,i)=>wire(a,.98+i*.028,f,.5,.9975));for(const t of[0,.32,.56,.98])mixIn(a,WAVES.thud[1](),t,.28);for(let i=0;i<9;i++)puff(a,.98+i*.055,.05,.1*(1-i/10),7000,3500);return level(gate(a,14).map((x,i,q)=>x*Math.min(1,(1-i/q.length)*2.4)),.85)}],
 /* promašaj: žica popušta */
 flop:[0,()=>{const a=glide(.95,(t,u)=>233*(1-.42*u**.7)+5*zsin(t*38),[.7,.4,.22,.12],(t,u)=>Math.min(1,t*70)*(1-u)**1.6);puff(a,.0,.04,.5,1500,150);mixIn(a,WAVES.thud[1](),.5,.35);return level(gate(a),.75)}],
 /* zmaj: vatra */
 f_zmaj:[0,()=>{const s=1.5,n=highp(lowp(hiss(s*Z|0),1500),160),a=glide(s,(t,u)=>86+34*Math.exp(-t*3)+9*zsin(t*61),[.5,.42,.36,.3,.22,.15],(t,u)=>Math.min(1,t*9)*(1-u)**1.2);for(let i=0;i<a.length;i++){const t=i/Z;a[i]=a[i]*.55+n[i]*3.2*Math.min(1,t*5)*(1-t/s)*(.7+.3*zsin(t*47+zsin(t*13)*3))}return level(gate(a),.9)}],
 /* ala: oluja koja guta */
 f_ala:[0,()=>{const s=1.7,n=hiss(s*Z|0);let x=0,y=0;for(let i=0;i<n.length;i++){const u=i/n.length,f=260+900*zsin(u*3.14)**2,k=2*zsin(3.1416*f/Z);x+=k*(n[i]-x*.16-y);y+=k*x;n[i]=y*zsin(u*3.14)**.7}return level(gate(n,20),.85)}],
 /* voz: pištaljka i para */
 f_voz:[0,()=>{const s=1.5,n=highp(hiss(s*Z|0),2200),a=gen(s,(t,u)=>{const e=Math.min(1,t*14)*(u<.7?1:(1-u)/.3),w=1-.05*Math.exp(-t*9);let x=0;for(const f of[415,523,622])x+=zsin(T2*f*w*t)+.35*zsin(T2*f*2*w*t);return x*.22*e});for(let i=0;i<a.length;i++)a[i]+=n[i]*.13*Math.min(1,i/2e3)*(1-i/a.length);return level(gate(a),.75)}],
 /* sat: veliko zvono i zupčanik */
 f_sat:[0,()=>{const a=buf(1.9);for(const[f,d,v]of[[131,.32,.5],[262,.28,.6],[314,.2,.5],[393,.17,.35],[528,.13,.3],[789,.08,.2]])ping(a,.09,f,d,v);for(let i=0;i<5;i++)puff(a,i*.02,.008,.4,7000,1800);return level(gate(a,20),.85)}],
 /* dr Kvar: varnice */
 f_kvar:[0,()=>{const s=.9,a=gen(s,(t,u)=>{const b=zsin(t*77)+zsin(t*131)>.1?1:.12;return(((t*118)%1)*2-1)*b*(1-u)*.5});const h=highp(hiss(s*Z|0),2600);for(let i=0;i<a.length;i++)a[i]+=h[i]*(Math.random()<.25?.8:.1)*(1-i/a.length);return level(gate(a),.7)}],
 /* karakondžula: režanje */
 f_kara:[0,()=>{const n=lowp(hiss(1.2*Z|0),900),a=glide(1.2,(t,u)=>112-30*u+14*zsin(t*9),[.4,.5,.42,.34,.3,.2,.14],(t,u)=>Math.min(1,t*12)*(1-u)**.9*(.55+.45*zsin(t*T2*27)));for(let i=0;i<a.length;i++)a[i]+=n[i]*.8*(1-i/a.length)*(.5+.5*zsin(i/Z*T2*27));return level(gate(a),.85)}],
 /* Obrad: linija koja puca */
 f_obrad:[0,()=>{const a=buf(1);mixIn(a,WAVES.stat[1](),0,.8);mixIn(a,WAVES.stat[1](),.36,.5);for(let i=0;i<10;i++)puff(a,.1+Math.random()*.7,.01,.5,5000,900);return level(gate(a),.65)}],
 /* rak: oklop o oklop */
 f_rak:[0,()=>{const a=buf(.8);[0,.09,.15,.33,.4].forEach((t,i)=>{for(const[f,d,v]of[[410,.022,.7],[930,.014,.55],[1710,.008,.4]])ping(a,t+.004,f*(1+i%2*.12),d,v);puff(a,t+.004,.02,.6,6000,900)});return level(gate(a),.85)}],
 /* Sedma: more diše ispod vrata */
 f_sedma:[0,()=>{const a=buf(1.5),n=lowp(hiss(1.5*Z|0),700);for(let i=0;i<a.length;i++){const u=i/a.length;a[i]=n[i]*2.4*zsin(u*3.14)**2}for(let i=0;i<22;i++){const t=.1+Math.random()*1.1,f=260+Math.random()*620;mixIn(a,glide(.07,(q,u)=>f*(1+1.1*u),[1,.15],(q,u)=>zsin(u*3.14)),t,.1+Math.random()*.2)}return level(gate(a,20),.8)}],
 /* ovan: dubok glas i praporac */
 f_ovan:[0,()=>{const a=glide(1.25,(t,u)=>176-26*u+11*zsin(t*T2*8.5),[.4,.55,.5,.38,.26,.18,.1],(t,u)=>Math.min(1,t*16)*(1-u)**.8*(.7+.3*zsin(t*T2*8.5)));for(const t of[.1,.34,.62])for(const[f,v]of[[1480,.12],[2230,.09],[3170,.05]])ping(a,t,f,.05,v);return level(gate(a),.8)}],
 /* Kucalo: težak dah kroz nos i udarac */
 f_kuca:[0,()=>{const a=buf(1.2),n=highp(lowp(hiss(.8*Z|0),1100),120);for(let i=0;i<n.length;i++)a[i]=n[i]*1.5*zsin(i/n.length*3.14)**2*(.8+.2*zsin(i/Z*T2*17));stone(a,.72,.9);return level(gate(a),.9)}],
 /* Koren: spor uzdah kroz drvo i tri škripe, kao stara kuća */
 f_koren:[0,()=>{const a=buf(1.9),n=highp(lowp(hiss(1.6*Z|0),420),60);for(let i=0;i<n.length;i++)a[i]=n[i]*2.2*zsin(i/n.length*3.14)**1.6;for(const[t,f,l]of[[.12,74,.5],[.62,62,.55],[1.15,53,.6]]){let p=0;for(let i=0;i<l*Z;i++){const u=i/l/Z;p+=T2*(f*(1+.35*Math.sin(u*9))*(1-.25*u))/Z;const j=(t*Z|0)+i;if(j<a.length)a[j]+=Math.max(0,zsin(p))**9*zsin(u*3.14)*.9}}return level(gate(a),.85)}]});
/* k protivnik, v jačina, w za koliko sekundi */
const cry=(k,v=.45,w=0)=>{if(WAVES['f_'+k])sfx('f_'+k,v,w,.96+Math.random()*.08)};
/* pristojno: tri udarca, pa tišina */
const kucni=(v=.5,w=0)=>[0,.38,.76].forEach((t,i)=>sfx('knock',v,w+t,1-i*.03));
return{cry,kucni}})();
