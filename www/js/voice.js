// Glasovi: svako mumla na svoj način, slog po slog, dok se tekst ispisuje. Sve se pravi u hodu, bez snimaka.
// Voices: everyone mumbles in their own way, syllable by syllable, while the text appears. All synthesised, no recordings.
/* f osnovni ton u Hz, o oblik talasa, q pomera samoglasnike (dublje ili tanje grlo), len trajanje sloga, gap razmak između slogova,
   j koliko ton šeta u polutonovima, g kuda klizi u slogu, n udeo šapata, vib [brzina, dubina], two drugi glas u polutonovima, fx prostor, v jačina */
const VOICE={
 todorac:{f:78,o:'sawtooth',q:.78,len:.15,gap:.15,j:1.5,g:-2,n:.08,v:1.1},
 promaja:{f:150,o:'sawtooth',q:1.02,len:.1,gap:.085,j:4,g:2,n:.55,v:1},
 roga:{f:168,o:'sawtooth',q:.95,len:.13,gap:.13,j:2,g:-3,n:.14,vib:[9,.7],v:.95},
 ajvar:{f:118,o:'sawtooth',q:.92,len:.17,gap:.15,j:3,g:-4,n:.04,vib:[5.5,.5],fx:'cave',v:1},
 drekavka:{f:330,o:'sine',q:1.3,len:.08,gap:.12,j:2,g:1,n:.93,v:.62},
 moruna:{f:205,o:'triangle',q:.98,len:.13,gap:.12,j:3,g:4,n:.05,vib:[13,1.1],fx:'water',v:1},
 mrak:{f:98,o:'triangle',q:.82,len:.12,gap:.14,j:.4,g:-.5,n:.12,v:1.5},
 kvar:{f:232,o:'square',q:1.12,len:.07,gap:.085,j:2.5,g:1.5,n:.03,v:.72},
 bezimeni:{f:92,o:'sawtooth',q:.88,len:.17,gap:.19,j:1,g:-1,n:.1,fx:'tin',v:.62},
 vule:{f:112,o:'sawtooth',q:.94,len:.1,gap:.1,j:3.5,g:3,n:.24,vib:[27,.8],v:1},
 osma:{f:262,o:'sawtooth',q:1.08,len:.085,gap:.085,j:4.5,g:2,n:.03,fx:'tel',v:.75},
 dubina:{f:70,o:'sawtooth',q:.72,len:.19,gap:.18,j:1.5,g:-3,n:.2,vib:[4,.6],fx:'cave',v:1.15},
 soljana:{f:290,o:'sine',q:1.1,len:.16,gap:.14,j:2,g:-1.5,n:.16,vib:[5,.35],fx:'cave',v:.36},
 radoje:{f:122,o:'sawtooth',q:.9,len:.11,gap:.11,j:2,g:-2,n:.2,v:1},
 obrad:{f:128,o:'triangle',q:.88,len:.16,gap:.15,j:1,g:-1,n:.1,two:.35,fx:'tel',v:3.1},
 svraka:{f:345,o:'square',q:1.32,len:.055,gap:.07,j:6,g:5,n:.08,v:.45},
 nona:{f:192,o:'sawtooth',q:1.02,len:.12,gap:.105,j:4,g:-2.5,n:.1,vib:[7,.5],v:.95},
 ljiljak:{f:176,o:'triangle',q:.96,len:.095,gap:.085,j:2.2,g:1.3,n:.42,vib:[4.5,.3],v:.78},
 luca:{f:236,o:'triangle',q:1.06,len:.115,gap:.11,j:2.5,g:1.5,n:.1,vib:[6,.45],v:1.05},
 rovko:{f:148,o:'square',q:.98,len:.075,gap:.085,j:5,g:2,n:.16,fx:'cave',v:.5},
 strmka:{f:212,o:'sawtooth',q:1.12,len:.062,gap:.062,j:5,g:3,n:.12,v:.85},
 hush:{f:92,o:'triangle',q:.8,len:.17,gap:.17,j:1.2,g:-2,n:.62,v:.8},
 vedran:{f:104,o:'sawtooth',q:.86,len:.13,gap:.14,j:3,g:-1.5,n:.18,vib:[5,.6],v:1}};
/* dva najjača odzvanjanja grla za svaki samoglasnik; r je slogotvorno u srpskom */
const VOW={a:[780,1250],e:[520,1800],i:[310,2250],o:[470,900],u:[330,720],r:[430,1350],y:[330,2000]};
let vAt=0,vNoise=null;const vBus=new Map();
function noiseOf(C){if(vNoise?.sampleRate==C.sampleRate)return vNoise;const b=C.createBuffer(1,C.sampleRate*.5|0,C.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;return vNoise=b}
/* prostor u kome glas zvuči: limena kanta, slušalica, voda, pećina */
function busOf(C,fx){const k=fx||'dry';let m=vBus.get(C);if(!m)vBus.set(C,m={});if(m[k])return m[k];
 const i=C.createGain(),o=C.createGain(),F=(t,f,Q=.7)=>{const x=C.createBiquadFilter();x.type=t;x.frequency.value=f;x.Q.value=Q;return x},echo=(s,fb,w)=>{const d=C.createDelay(.5),g=C.createGain(),q=C.createGain();d.delayTime.value=s;g.gain.value=fb;q.gain.value=w;i.connect(d);d.connect(g).connect(d);d.connect(q).connect(o)};
 o.connect(out('v'));
 if(fx=='tin'){const p=F('peaking',1150,3);p.gain.value=9;o.disconnect();o.connect(p).connect(out('v'));i.connect(o);echo(.0072,.8,.75);echo(.0113,.72,.6)}
 else if(fx=='tel'){const h=F('highpass',520),l=F('lowpass',2500);i.connect(h).connect(l).connect(o);o.gain.value=1.7}
 else if(fx=='water'){const l=F('lowpass',1500,5),w=C.createOscillator(),g=C.createGain();w.frequency.value=6;g.gain.value=700;w.connect(g).connect(l.frequency);w.start();i.connect(l).connect(o);echo(.05,.25,.25)}
 else if(fx=='cave'){i.connect(o);echo(.13,.36,.3)}else i.connect(o);
 return m[k]=i}
/* jedan slog */
function syl(C,id,ch,t,up=0,loud=1,long=1){const a=VOICE[id],[f1,f2]=VOW[ch]||VOW.a,d=a.len*long*(.85+Math.random()*.3),f=a.f*2**((up+(Math.random()*2-1)*a.j)/12),bus=busOf(C,a.fx),g=C.createGain(),V=.2*a.v*loud,on=[];
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(V,t+Math.min(.018,d*.25));g.gain.setValueAtTime(V,t+d*.55);g.gain.linearRampToValueAtTime(0,t+d);g.connect(bus);
 const band=[[f1,5,1.5],[f2,8,.8]].map(([fr,Q,w])=>{const b=C.createBiquadFilter(),z=C.createGain();b.type='bandpass';b.frequency.value=fr*a.q;b.Q.value=Q;z.gain.value=w;b.connect(z).connect(g);return b}),body=C.createBiquadFilter(),bz=C.createGain();
 /* malo čistog tona ispod, da se čuje čiji je glas i na malom zvučniku */
 body.type='lowpass';body.frequency.value=Math.max(420,f*2.2);bz.gain.value=a.o=='sine'?.7:.28;body.connect(bz).connect(g);
 const osc=(h,w)=>{const o=C.createOscillator(),k=C.createGain();o.type=a.o;o.frequency.setValueAtTime(h,t);o.frequency.exponentialRampToValueAtTime(h*2**(a.g/12),t+d);k.gain.value=w;o.connect(k);for(const b of[...band,body])k.connect(b);if(a.vib){const l=C.createOscillator(),m=C.createGain();l.frequency.value=a.vib[0];m.gain.value=a.vib[1]*100;l.connect(m).connect(o.detune);on.push(l)}on.push(o)};
 if(a.n<.9){osc(f,(1-a.n)*(a.two?.6:1));if(a.two)osc(f*2**(a.two/12),(1-a.n)*.6)}
 if(a.n){const s=C.createBufferSource(),k=C.createGain();s.buffer=noiseOf(C);s.loop=true;k.gain.value=a.n*2.2;s.connect(k);for(const b of band)k.connect(b);on.push(s)}
 for(const o of on){o.start(t);o.stop(t+d+.02)}return d}
const canTalk=id=>VOICE[id]&&S.vv>0&&AC?.state=='running';
/* dok se tekst ispisuje: svaki samoglasnik je mogući slog, a pitanje i uzvik dižu ton na kraju */
/* usta prate glas: svaki samoglasnik ih otvori drugačije. Rade i kad su glasovi isključeni, samo po satu umesto po zvuku.
   lipNow(id) vraća 0 do 1, a koristi ga room.js preko room.lips */
const LIPA={a:1,e:.74,o:.86,i:.44,u:.5,r:.32,y:.42};let lipId='',lipV=0,lipT=0,lipD=1,lipAt=0;
const lipNow=id=>{const u=(performance.now()-lipT)/lipD;return id!=lipId||u<0||u>=1?0:lipV*Math.sin(Math.PI*u**.75)};
function babble(id,s,from,to){const a=VOICE[id];if(!a)return;const on=canTalk(id),now=on?AC.currentTime:performance.now()/1000;for(let i=from;i<to;i++){const c=s[i]?.toLowerCase();if(!VOW[c]||c=='r'&&/[aeiou]/i.test((s[i-1]||'')+(s[i+1]||'')))continue;if(now<(on?vAt:lipAt))return;
  const e=/[.!?]/.exec(s.slice(i)),m=e?.index<9?e[0]:'';if(on)try{syl(AC,id,c,now+.01,m=='?'?5-e.index*.4:m=='!'?2:m?-1.5:0,m=='!'?1.3:1)}catch(x){}lipId=id;lipV=LIPA[c]||.5;lipT=performance.now();lipD=a.len*1350;const nx=now+a.gap*(.85+Math.random()*.3);if(on)vAt=nx;else lipAt=nx;return}}
/* kratko javljanje kad nekoga izabereš, i glasnije kad upali moć */
function hey(id,n=2,loud=.9){if(!canTalk(id))return;const a=VOICE[id],w=(NPC[id]||HERO[id].n)[S.lang=='en'?1:0].toLowerCase().match(/[aeiou]/g)||['a'];let t=AC.currentTime+.01;try{for(let i=0;i<n;i++){syl(AC,id,w[i%w.length],t,i==n-1?2:0,loud);t+=a.gap*1.05}}catch(e){}vAt=t+.05}
function shout(id){if(!canTalk(id))return;if(id!='drekavka')return hey(id,3,1.5);
 /* krik zbog kog pucaju prozori */
 try{const C=AC,t=C.currentTime+.02,g=C.createGain(),b=C.createBiquadFilter(),s=C.createBufferSource(),k=C.createGain();b.type='bandpass';b.frequency.setValueAtTime(1500,t);b.frequency.linearRampToValueAtTime(2700,t+.25);b.frequency.linearRampToValueAtTime(1700,t+1);b.Q.value=2.2;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.06);g.gain.setValueAtTime(.2,t+.6);g.gain.linearRampToValueAtTime(0,t+1.05);b.connect(g).connect(busOf(C,'cave'));
  for(const h of[1,1.007,1.5]){const o=C.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(620*h,t);o.frequency.exponentialRampToValueAtTime(1050*h,t+.22);o.frequency.exponentialRampToValueAtTime(700*h,t+1.05);o.connect(b);o.start(t);o.stop(t+1.1)}
  s.buffer=noiseOf(C);s.loop=true;k.gain.value=.6;s.connect(k).connect(b);s.start(t);s.stop(t+1.1)}catch(e){}}
/* mačka prede: duboko brujanje koje se diže i spušta sa disanjem */
function purr(){if(!S.vv||AC?.state!='running')return;try{const C=AC,t=C.currentTime+.02,g=C.createGain(),f=C.createBiquadFilter(),o=C.createOscillator(),m=C.createOscillator(),k=C.createGain(),a=C.createGain();f.type='lowpass';f.frequency.value=420;o.type='sawtooth';o.frequency.value=52;m.type='square';m.frequency.value=25;k.gain.value=.5;a.gain.value=.5;m.connect(k).connect(a.gain);o.connect(f).connect(a).connect(g).connect(out('v'));
 g.gain.setValueAtTime(0,t);for(let i=0;i<3;i++){g.gain.linearRampToValueAtTime(.32,t+.35+i*.8);g.gain.linearRampToValueAtTime(.1,t+.75+i*.8)}g.gain.linearRampToValueAtTime(0,t+2.7);for(const x of[o,m]){x.start(t);x.stop(t+2.8)}}catch(e){}}
