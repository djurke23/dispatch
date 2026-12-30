// Zvukovi grada: kiša, grmljavina, more i zvono telefona.
// Town sounds: rain, thunder, sea and the telephone bell. Each one is a short wave, made once and kept.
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
 rain:[1,()=>{const a=seam(highp(lowp(hiss(6.5*WSR|0),5200),500),.5);for(let i=0;i<a.length;i++)a[i]*=.3;/* kapi su kratak šum, bez tona, da kiša ne zvuči kao melodija */for(let i=0;i<900;i++)puff(a,Math.random()*5.9,.004+Math.random()*.012,Math.random()**4*.7,6000,900);return level(a,.8)}],
 wind:[1,()=>{const a=seam(highp(lowp(hiss(9*WSR|0),650),140),1),n=a.length;for(let i=0;i<n;i++){const u=6.283*i/n;a[i]*=.55+.28*Math.sin(u*2)+.17*Math.sin(u*5+1)}return level(a,.8)}],
 sea:[1,()=>{const a=seam(lowp(hiss(13*WSR|0),1500),1),n=a.length;for(let i=0;i<n;i++){const u=(i/n*2)%1;a[i]*=.16+.84*(u<.35?(u/.35)**2:Math.exp(-(u-.35)*4.6))*(1-Math.max(0,u-.9)*4)}return level(a,.8)}],
 /* zvono starog telefona: dva zvonceta i čekić između njih */
 bell:[0,()=>{const a=buf(1.5),P=[[1,1,.2],[2.02,.55,.13],[2.98,.4,.09],[4.2,.22,.05]];for(let i=0;i<20;i++){const f=i%2?1310:1085,t=.004+i*.042;for(const[k,v,d]of P)ping(a,t,f*k,d,v*.5);puff(a,t,.006,.35,7000,1500)}return level(a,.8)}],
 /* prvo pucanj, pa tutnjava koja se kotrlja preko brda */
 thunder:[0,()=>{const n=5.5*WSR|0,a=lowp(hiss(n),330),lo=lowp(hiss(n),95),sw=Array.from({length:7},(_,i)=>[.25+i*.55+Math.random()*.4,.18+Math.random()*.3,(1-i/9)*(.5+Math.random()*.5)]);
  for(let i=0;i<n;i++){const t=i/WSR;let e=.12*Math.min(1,t*6);for(const[c,w,v]of sw)e+=v*Math.exp(-(((t-c)/w)**2));a[i]=(a[i]*2.2+lo[i]*5)*e*Math.exp(-t/2.6)*Math.min(1,(5.5-t)*1.5)}
  level(a,.8);for(let i=0;i<9;i++)puff(a,.02+Math.random()*.32,.05+Math.random()*.12,.12+Math.random()*.3,2600,150);return level(a,.95)}],
 thud:[0,()=>{const a=buf(.4),n=a.length;let p=0;for(let i=0;i<n;i++){const t=i/WSR;p+=6.283*(48+130*Math.exp(-t*28))/WSR;a[i]=Math.sin(p)*Math.exp(-t*11)}puff(a,0,.05,.8,2600,200);return level(a,.9)}]};
const wavs={},beds={};
/* pravi snimci iz www/snd; dok se ne učitaju, ili ako ih nema, čuje se napravljen talas. Izvori su u README */
const RECS={rain:1,thunder:1,bell:1};let recOn=0;
function recLoad(){if(recOn||typeof fetch!='function')return;recOn=1;for(const k in RECS)for(let i=1;i<=RECS[k];i++)fetch(`snd/${k}${RECS[k]>1?i:''}.mp3`).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>AC.decodeAudioData(b)).then(b=>{if(WAVES[k][0])b=recLoop(b);if(RECS[k]>1)(wavs[k+'s']??=[]).push(b);else wavs[k]=b;const h=beds[k];if(h){h.s.stop();h.g.disconnect();delete beds[k]}}).catch(()=>{})}
/* snimak koji se ponavlja: bez tišine na krajevima, a kraj se preliva u početak */
function recLoop(b){const c=b.numberOfChannels,r=b.sampleRate,q=r*.08|0,m=r*.6|0,n=b.length-2*q-m,o=AC.createBuffer(c,n,r);for(let k=0;k<c;k++){const a=b.getChannelData(k).subarray(q,b.length-q),d=o.getChannelData(k);d.set(a.subarray(0,n));for(let i=0;i<m;i++){const w=i/m;d[i]=a[i]*Math.sqrt(w)+a[n+i]*Math.sqrt(1-w)}}return o}
function wavOf(k){if(wavs[k+'s'])return pickR(wavs[k+'s']);if(wavs[k])return wavs[k];const a=WAVES[k][1](),m=WSR*.03|0;if(!WAVES[k][0])for(let i=1;i<=m;i++)a[a.length-i]*=(i-1)/m;const b=AC.createBuffer(1,a.length,WSR);b.getChannelData(0).set(a);return wavs[k]=b}
const canHear=()=>!S.mute&&AC?.state=='running'&&!document.hidden;
/* jedan zvuk: v jačina, w za koliko sekundi, r brzina (visina), p levo ili desno od -1 do 1 */
function sfx(k,v=.5,w=0,r=1,p=0){if(!canHear())return;try{const s=AC.createBufferSource(),g=AC.createGain(),q=AC.createStereoPanner?.();s.buffer=wavOf(k);s.playbackRate.value=r;g.gain.value=v;if(WAVES[k][0]){const t=AC.currentTime+w;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.8);g.gain.linearRampToValueAtTime(0,t+3.4)}s.connect(g);if(q){q.pan.value=clamp(p,-1,1);g.connect(q).connect(out('s'))}else g.connect(out('s'));s.start(AC.currentTime+w);if(WAVES[k][0])s.stop(AC.currentTime+w+3.5)}catch(e){}}
/* zvuk koji traje: polako se pojačava i stišava, a cut ga prigušuje kad smo unutra */
function hum(k,v,cut=9000,r=1){let b=beds[k];if(!b){if(v<.004)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=wavOf(k);s.loop=true;f.type='lowpass';g.gain.value=0;s.connect(f).connect(g).connect(out('s'));s.start(0,Math.random());b=beds[k]={s,f,g}}
 const t=AC.currentTime;if(b.v!==v){b.g.gain.setTargetAtTime(v,t,.45);b.v=v;b.off=t}if(b.c!==cut)b.f.frequency.setTargetAtTime(b.c=cut,t,.3);if(b.r!==r)b.s.playbackRate.setTargetAtTime(b.r=r,t,.25);
 if(v<.004&&t-b.off>3){b.s.stop();b.g.disconnect();delete beds[k]}}
/* koliko se šta čuje u ovom trenutku; bez zvuka se i proverava, pa stoji odvojeno */
function soundMix(){const inn=/^(base|chat|team|gear|night|nights)$/.test(V.t),talk=/^(scn|date|jam|tel|ask)$/.test(V.t),q=V.t=='pause'?.35:talk?.55:1,wx=G?G.wx:V.wx||'';
 return{cut:inn?750:9000,rain:raining()*.3*q*((S.vr??10)/10)**1.6,sea:townOf()==1?(inn?.05:.15)*q:0}}
/* polazak i dolazak kombija su namerno tihi: ni vrata, ni motor, ni koraci. U pozadini je samo kiša, a na moru i more */
let sndAt=0;
function soundTick(dt){if((sndAt+=dt)<.1)return;sndAt=0;if(AC?.state!='running')return;recLoad();try{const m=S.mute?{cut:9000}:soundMix();for(const k of['rain','sea'])hum(k,m[k]||0,m.cut)}catch(e){}}
/* grom kasni za munjom, kao i napolju */
const thunder=()=>{const v=soundMix();if(v.rain>.02)sfx('thunder',v.cut<1e3?.28:.62,.5+Math.random()*1.5,.85+Math.random()*.25,wrnd()*.5)};
if(window.World)window.World.onbolt=thunder;
/* u pozadini igra ćuti */
document.addEventListener('visibilitychange',()=>{if(!AC)return;(document.hidden?AC.suspend():AC.resume())?.catch?.(()=>{})});
