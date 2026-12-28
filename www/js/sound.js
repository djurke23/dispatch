// Zvukovi grada: kiša, grmljavina, vetar, more, motor, koraci, vrata i zvono telefona.
// Town sounds: rain, thunder, wind, sea, engine, steps, doors and the telephone bell. Each one is a short wave, made once and kept.
const WSR=22050,wrnd=()=>Math.random()*2-1;
/* jednostavan filter: propušta tonove ispod f */
const lowp=(a,f)=>{const k=1-Math.exp(-6.283*f/WSR);let y=0;for(let i=0;i<a.length;i++)a[i]=y+=(a[i]-y)*k;return a},
 highp=(a,f)=>{const l=lowp(a.slice(),f);for(let i=0;i<a.length;i++)a[i]-=l[i];return a},
 hiss=n=>Float32Array.from({length:n},wrnd),
 /* odjek udarca: ton f koji se gasi za d sekundi. loop znači da kraj prelazi u početak */
 ping=(a,at,f,d,v,loop)=>{const n=a.length,s=at*WSR|0,m=d*6*WSR|0;for(let i=0;i<m;i++){let j=s+i;if(j>=n){if(!loop)break;j%=n}a[j]+=v*Math.min(1,i/12)*Math.exp(-i/WSR/d)*Math.sin(6.283*f*i/WSR)}},
 puff=(a,at,len,v,f,g=0)=>{const b=lowp(hiss(len*WSR|0),f);if(g)highp(b,g);const s=at*WSR|0,z=1/Math.max(.08,Math.sqrt(f/9000));for(let i=0;i<b.length&&s+i<a.length;i++)a[s+i]+=b[i]*v*z*Math.min(1,i/40)*(1-i/b.length)**2},
 /* spaja kraj i početak, da se ponavljanje ne čuje */
 seam=(a,s)=>{const m=s*WSR|0,n=a.length-m,o=a.slice(0,n);for(let i=0;i<m;i++){const q=i/m;o[i]=a[i]*Math.sqrt(q)+a[n+i]*Math.sqrt(1-q)}return o},
 level=(a,v)=>{let m=0;for(const x of a)m=Math.max(m,Math.abs(x));for(let i=0;i<a.length;i++)a[i]*=v/(m||1);return a};
const buf=s=>new Float32Array(s*WSR|0);
/* [ponavlja se, talas] */
const WAVES={
 /* radio između dve stanice: šum koji zavija */stat:[0,()=>{const a=highp(lowp(hiss(.42*WSR|0),4200),700),n=a.length;let p=0;for(let i=0;i<n;i++){const u=i/n;p+=(420+900*u*u)/WSR*6.283;a[i]=(a[i]*.55+Math.sin(p)*.16)*Math.min(1,u*14)*(1-u)**1.4}return level(a,.6)}],
 rain:[1,()=>{const a=seam(highp(lowp(hiss(6.5*WSR|0),5200),500),.5);for(let i=0;i<a.length;i++)a[i]*=.3;for(let i=0;i<1500;i++)ping(a,Math.random()*6,900+Math.random()**2*4200,.002+Math.random()*.005,Math.random()**4*.9,1);return level(a,.8)}],
 wind:[1,()=>{const a=seam(highp(lowp(hiss(9*WSR|0),650),140),1),n=a.length;for(let i=0;i<n;i++){const u=6.283*i/n;a[i]*=.55+.28*Math.sin(u*2)+.17*Math.sin(u*5+1)}return level(a,.8)}],
 sea:[1,()=>{const a=seam(lowp(hiss(13*WSR|0),1500),1),n=a.length;for(let i=0;i<n;i++){const u=(i/n*2)%1;a[i]*=.16+.84*(u<.35?(u/.35)**2:Math.exp(-(u-.35)*4.6))*(1-Math.max(0,u-.9)*4)}return level(a,.8)}],
 /* stari dizelaš: četiri cilindra, svaki malo drugačiji */
 engine:[1,()=>{const a=buf(2),c=[1,.8,.93,.72];for(let i=0;i<52;i++){const t=i/26+wrnd()*.0011+.002,v=c[i%4];ping(a,t,88,.02,v,1);ping(a,t,176,.013,v*.6,1);ping(a,t,410,.006,v*.42,1);ping(a,t+.002,1250+wrnd()*220,.0025,v*.2,1)}return level(a,.8)}],
 start:[0,()=>{const a=buf(1.5);for(let i=0;i<6;i++){puff(a,.02+i*.13,.12,.5,1500,200);for(let j=0;j<9;j++)ping(a,.02+i*.13+j*.012,150+j*9,.012,.35*(1-Math.abs(j-4)/6))}for(let t=.82,i=0;t<1.44;t+=.021+.017*Math.min(1,i++/16)){const v=1-(t-.82)*.9;ping(a,t,92,.02,v);ping(a,t,184,.013,v*.7);ping(a,t,430,.006,v*.5)}return level(a,.8)}],
 door:[0,()=>{const a=buf(.45);puff(a,0,.03,.4,5000,900);ping(a,.05,82,.055,1);ping(a,.05,163,.035,.7);ping(a,.052,390,.014,.45);puff(a,.05,.12,.7,1700);puff(a,.12,.05,.2,3500,700);return level(a,.85)}],
 stone:[0,()=>{const a=buf(.2);ping(a,0,175,.013,.8);ping(a,.001,620,.005,.5);puff(a,0,.045,.7,3200,300);puff(a,.05,.09,.22,2600,500);return level(a,.7)}],
 snow:[0,()=>{const a=buf(.3);for(let i=0;i<26;i++)puff(a,i*.0075+Math.random()*.008,.018,.25+Math.random()*.75*Math.sin((i+1)/27*3.14),3800,600);ping(a,.01,120,.02,.4);return level(a,.6)}],
 wood:[0,()=>{const a=buf(.25);ping(a,0,118,.03,1);ping(a,0,241,.018,.5);ping(a,.001,505,.007,.3);puff(a,0,.03,.25,2200);return level(a,.7)}],
 /* zvono starog telefona: dva zvonceta i čekić između njih */
 bell:[0,()=>{const a=buf(1.5),P=[[1,1,.2],[2.02,.55,.13],[2.98,.4,.09],[4.2,.22,.05]];for(let i=0;i<20;i++){const f=i%2?1310:1085,t=.004+i*.042;for(const[k,v,d]of P)ping(a,t,f*k,d,v*.5);puff(a,t,.006,.35,7000,1500)}return level(a,.8)}],
 /* prvo pucanj, pa tutnjava koja se kotrlja preko brda */
 thunder:[0,()=>{const n=5.5*WSR|0,a=lowp(hiss(n),330),lo=lowp(hiss(n),95),sw=Array.from({length:7},(_,i)=>[.25+i*.55+Math.random()*.4,.18+Math.random()*.3,(1-i/9)*(.5+Math.random()*.5)]);
  for(let i=0;i<n;i++){const t=i/WSR;let e=.12*Math.min(1,t*6);for(const[c,w,v]of sw)e+=v*Math.exp(-(((t-c)/w)**2));a[i]=(a[i]*2.2+lo[i]*5)*e*Math.exp(-t/2.6)*Math.min(1,(5.5-t)*1.5)}
  level(a,.8);for(let i=0;i<9;i++)puff(a,.02+Math.random()*.32,.05+Math.random()*.12,.12+Math.random()*.3,2600,150);return level(a,.95)}],
 thud:[0,()=>{const a=buf(.4),n=a.length;let p=0;for(let i=0;i<n;i++){const t=i/WSR;p+=6.283*(48+130*Math.exp(-t*28))/WSR;a[i]=Math.sin(p)*Math.exp(-t*11)}puff(a,0,.05,.8,2600,200);return level(a,.9)}]};
const wavs={},beds={};
/* pravi snimci iz www/snd; dok se ne učitaju, ili ako ih nema, čuje se napravljen talas. Izvori su u README */
const RECS={rain:1,engine:1,start:1,thunder:1,bell:1,stone:3,snow:3};let recOn=0;
function recLoad(){if(recOn||typeof fetch!='function')return;recOn=1;for(const k in RECS)for(let i=1;i<=RECS[k];i++)fetch(`snd/${k}${RECS[k]>1?i:''}.mp3`).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>AC.decodeAudioData(b)).then(b=>{if(WAVES[k][0])b=recLoop(b);if(RECS[k]>1)(wavs[k+'s']??=[]).push(b);else wavs[k]=b;const h=beds[k];if(h){h.s.stop();h.g.disconnect();delete beds[k]}}).catch(()=>{})}
/* snimak koji se ponavlja: bez tišine na krajevima, a kraj se preliva u početak */
function recLoop(b){const c=b.numberOfChannels,r=b.sampleRate,q=r*.08|0,m=r*.6|0,n=b.length-2*q-m,o=AC.createBuffer(c,n,r);for(let k=0;k<c;k++){const a=b.getChannelData(k).subarray(q,b.length-q),d=o.getChannelData(k);d.set(a.subarray(0,n));for(let i=0;i<m;i++){const w=i/m;d[i]=a[i]*Math.sqrt(w)+a[n+i]*Math.sqrt(1-w)}}return o}
function wavOf(k){if(wavs[k+'s'])return pickR(wavs[k+'s']);if(wavs[k])return wavs[k];const a=WAVES[k][1](),m=WSR*.03|0;if(!WAVES[k][0])for(let i=1;i<=m;i++)a[a.length-i]*=(i-1)/m;const b=AC.createBuffer(1,a.length,WSR);b.getChannelData(0).set(a);return wavs[k]=b}
const canHear=()=>!S.mute&&AC?.state=='running'&&!document.hidden;
/* jedan zvuk: v jačina, w za koliko sekundi, r brzina (visina), p levo ili desno od -1 do 1 */
function sfx(k,v=.5,w=0,r=1,p=0){if(!canHear())return;try{const s=AC.createBufferSource(),g=AC.createGain(),q=AC.createStereoPanner?.();s.buffer=wavOf(k);s.playbackRate.value=r;g.gain.value=v;if(WAVES[k][0]){const t=AC.currentTime+w;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.8);g.gain.linearRampToValueAtTime(0,t+3.4)}s.connect(g);if(q){q.pan.value=clamp(p,-1,1);g.connect(q).connect(out('s'))}else g.connect(out('s'));s.start(AC.currentTime+w);if(WAVES[k][0])s.stop(AC.currentTime+w+3.5)}catch(e){}}
const steps=(on,n,w=0,v=.3)=>{for(let i=0;i<n;i++)sfx(on,v*(.8+Math.random()*.35),w+i*.34+Math.random()*.03,.92+Math.random()*.16,i%2?.12:-.12)};
/* zvuk koji traje: polako se pojačava i stišava, a cut ga prigušuje kad smo unutra */
function hum(k,v,cut=9000,r=1){let b=beds[k];if(!b){if(v<.004)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=wavOf(k);s.loop=true;f.type='lowpass';g.gain.value=0;s.connect(f).connect(g).connect(out('s'));s.start(0,Math.random());b=beds[k]={s,f,g}}
 const t=AC.currentTime;if(b.v!==v){b.g.gain.setTargetAtTime(v,t,.45);b.v=v;b.off=t}if(b.c!==cut)b.f.frequency.setTargetAtTime(b.c=cut,t,.3);if(b.r!==r)b.s.playbackRate.setTargetAtTime(b.r=r,t,.25);
 if(v<.004&&t-b.off>3){b.s.stop();b.g.disconnect();delete beds[k]}}
/* koliko se šta čuje u ovom trenutku; bez zvuka se i proverava, pa stoji odvojeno */
function soundMix(){const inn=/^(base|chat|team|gear|night|nights)$/.test(V.t),talk=/^(scn|date|jam|tel|ask)$/.test(V.t),q=V.t=='pause'?.35:talk?.55:1,wx=G?G.wx:V.wx||'',mv=G&&!G.over&&V.t!='pause'?G.calls.filter(c=>c.s=='go').length+new Set(G.team.filter(i=>G.h[i].s=='back').map(i=>G.h[i].loc)).size:0;
 return{cut:inn?750:9000,rain:raining()*.34*q,wind:(wx=='bura'?.4:wx=='sneg'||wx=='jugo'?.16:townOf()==2?.11:.035)*q,sea:townOf()==1?(inn?.05:.15)*q:0,engine:mv?Math.min(.13,.065+mv*.025)*(V.t?.4:1):0,rate:1.25+Math.min(3,mv)*.06}}
const heard={g:null,m:{}};let sndAt=0;
/* svaki polazak pali motor, a na mestu se čuju vrata i koraci */
function soundEvents(){if(!G||G.over){heard.g=null;return}const m={};for(const c of G.calls)m[c.id]=c.s;if(heard.g===G){for(const c of G.calls){const a=heard.m[c.id];if(a==c.s||!a)continue;if(a=='wait'&&c.s=='go'){sfx('door',.3);sfx('start',.34,.22)}else if(a=='go'){sfx('door',.32);steps(G.wx=='sneg'?'snow':'stone',2+c.team.length,.3,.26)}}}heard.g=G;heard.m=m}
function soundTick(dt){if((sndAt+=dt)<.1)return;sndAt=0;soundEvents();if(AC?.state!='running')return;recLoad();try{const m=S.mute?{cut:9000,rate:1}:soundMix();for(const k of['rain','wind','sea','engine'])hum(k,m[k]||0,k=='engine'?Math.min(m.cut,2600):m.cut,k=='engine'?m.rate:1)}catch(e){}}
/* grom kasni za munjom, kao i napolju */
const thunder=()=>{const v=soundMix();if(v.rain>.02)sfx('thunder',v.cut<1e3?.28:.62,.5+Math.random()*1.5,.85+Math.random()*.25,wrnd()*.5)};
if(window.World)window.World.onbolt=thunder;
/* u pozadini igra ćuti */
document.addEventListener('visibilitychange',()=>{if(!AC)return;(document.hidden?AC.suspend():AC.resume())?.catch?.(()=>{})});
