// Nova borba sa velikim protivnikom: izmakni se, gađaj slabe tačke, izdrži bes i zadaj poslednji udarac. Borba sama odlučuje ishod.
// The showdown: dodge, hit the weak spots, outlast the rage and land the last blow. The fight itself decides the outcome.
/* BOJ[protivnik]: napadi i rečenice. Prvi napad stiže prvi, drugi drugi, a treći tek od drugog susreta.
   atk[ime]={ty,fx,c,sr,en}: ty je pravilo, fx izgled, c boja. Pravila:
   staze  beži iz crvenih staza (sw: crveno se jednom predomisli)      skok   talas ide preko cele scene, skoči
   zamah  nešto pometi scenu sa strane, skoči kad stigne do tima        redom  staze zasvetle redom, pa istim redom udare
   stoj   ne pomeraj se i ne skači (lure: mamac)                        vetar  gura tim ka crvenoj stazi, prevlači nazad
   hvat   dodirni ono što leti (fake: crveno ne diraj)
   V.t ostaje 'duel', V.boj=1. V.st: prep, in, tel (najava), atk (napad), open (slabe tačke), rage, aim (kazaljka), miss, end. */
const BOJ={
 zmaj:{c:[1,.34,.05],atk:{
   vatra:{ty:'staze',fx:'vatra',cry:1,sr:'Udahnuo je! Beži iz crvenog.',en:'He has breathed in! Get out of the red.'},
   talas:{ty:'skok',fx:'talas',c:[1,.2,.02],sr:'Digao se na zadnje noge! Skoči kad talas stigne.',en:'He has reared up! Jump when the wave arrives.'}},
  open:['Ostao je bez daha. Gađaj svetla mesta!','He is out of breath. Hit the bright spots!'],ragex:['Sada napada brže, i više puta zaredom.','Now he attacks faster, and several times in a row.'],
  fin:['Jedva stoji. Sada svi zajedno!','He can barely stand. Now all together!'],win:['Zmaj je seo. Kaže da mu je, iskreno, laknulo.','The dragon has sat down. Honestly, he says, it’s a relief.'],lose:['Tim se povlači, blago zapečen.','The team is pulling back, lightly toasted.']},
 ala:{c:[.62,.3,1],atk:{
   crep:{ty:'hvat',fx:'crep',cry:1,sr:'Baca crepove! Dodirni svaki pre nego što stigne.',en:'She is throwing roof tiles! Tap each one before it lands.'},
   munja:{ty:'staze',fx:'munja',c:[.6,.5,1],sr:'Oblak pucketa. Beži iz crvenog!',en:'The cloud is crackling. Get out of the red!'},
   vihor:{ty:'vetar',fx:'vihor',c:[.7,.65,1],cry:1,sr:'Vihor vuče ka crvenom. Prevlači na drugu stranu!',en:'The whirlwind pulls toward the red. Keep swiping the other way!'}},
  open:['Progutala je previše vazduha. Gađaj svetla mesta!','She has swallowed too much air. Hit the bright spots!'],ragex:['Oblak je pocrneo. Sada duva sa svih strana.','The cloud has gone black. Now it blows from every side.'],
  fin:['Ostala je bez vetra. Sada svi zajedno!','She is out of wind. Now all together!'],win:['Ala se spustila kao jastuk. Pita ima li nešto za večeru.','The Ala has settled like a pillow. She asks if there is any supper.'],lose:['Tim se povlači. Kape su ostale u oblaku.','The team is pulling back. The hats stayed in the cloud.']},
 voz:{c:[.3,.65,1],atk:{
   juris:{ty:'staze',fx:'loko',cry:1,sr:'Farovi su upaljeni! Sklanjaj se sa crvene pruge.',en:'The headlights are on! Get off the red track.'},
   para:{ty:'skok',fx:'talas',c:[.75,.85,1],sr:'Ispušta paru! Skoči kad oblak stigne.',en:'It is letting off steam! Jump when the cloud arrives.'},
   signali:{ty:'redom',fx:'duh',c:[.35,.75,1],snd:'bell',sr:'Signali pale redom. Zapamti red i izmiči se istim redom!',en:'The signals light up in order. Remember it, and dodge in that order!'}},
  open:['Kočnice cvile. Gađaj svetla mesta!','The brakes are squealing. Hit the bright spots!'],ragex:['Kazaljka pritiska je prešla crveno. Red vožnje više ne važi.','The pressure needle is past the red. The timetable no longer applies.'],
  fin:['Ponestaje pare. Sada svi zajedno!','It is running out of steam. Now all together!'],win:['Voz je stao. Prvi put na vreme.','The train has stopped. On time, for once.'],lose:['Tim se povlači na peron. Voz je opet otišao bez karte.','The team is pulling back to the platform. The train left without a ticket again.']},
 sat:{c:[.42,.4,1],atk:{
   kazaljka:{ty:'zamah',fx:'kaz',cry:1,sr:'Kazaljka kreće sa strane! Skoči kad stigne do tebe.',en:'The clock hand is sweeping in! Jump when it reaches you.'},
   minut:{ty:'staze',fx:'zupcanik',sw:1,sr:'Krade minut: crveno se predomisli. Ne žuri!',en:'She is stealing a minute: the red changes its mind. Don’t rush!'},
   otkucaj:{ty:'redom',fx:'munja',c:[.6,.6,1],snd:'bell',sr:'Otkucava po stazama. Zapamti red i izmiči se!',en:'She is striking lane by lane. Remember the order and dodge!'}},
  open:['Sat je zastao. Gađaj svetla mesta!','The clock has stopped. Hit the bright spots!'],ragex:['Ponoć je otkucala trinaest puta. Vreme sada juri.','Midnight has struck thirteen. Time is racing now.'],
  fin:['Ostao joj je poslednji minut. Sada svi zajedno!','She is down to her last minute. Now all together!'],win:['Ponoć je sela na ivicu kule i pušta jutro da prođe.','Midnight sits down on the edge of the tower and lets the morning through.'],lose:['Tim se povlači. Niko ne zna koliko je sati.','The team is pulling back. Nobody knows what time it is.']},
 obrad:{c:[1,.16,.12],atk:{
   zvoni:{ty:'hvat',fx:'tel',fake:1,sr:'Telefoni lete! Javi se na svetle, a crveni sa iksom ne diraj.',en:'Phones are flying! Answer the bright ones, but never the red one with a cross.'},
   kabl:{ty:'zamah',fx:'kabl',cry:1,sr:'Kabl šiba sa strane! Skoči kad stigne do tebe.',en:'A cable is whipping in! Jump when it reaches you.'},
   glas:{ty:'stoj',fx:'zvuk',c:[1,.3,.25],lure:['Skoči! Brzo!','Jump! Quick!'],sr:'Zove te tvoj glas. Stoj i ne mrdaj, ma šta ti rekao!',en:'Your own voice is calling. Stand still, whatever it tells you!'}},
  open:['Linija je zauzeta. Gađaj svetla mesta!','The line is engaged. Hit the bright spots!'],ragex:['Svi telefoni zvone odjednom. Trinaesti sat se ubrzava.','Every phone is ringing at once. The thirteenth hour is speeding up.'],
  fin:['Veza puca. Sada svi zajedno!','The line is breaking. Now all together!'],win:['Slušalica je spuštena. Nastala je tišina od koje se ne strepi.','The receiver is down. It is the kind of silence nobody fears.'],lose:['Tim se povlači. Vaš poziv nam je veoma važan.','The team is pulling back. Your call is very important to us.']},
 kvar:{c:[.2,1,.45],atk:{
   ruka:{ty:'staze',fx:'saka',cry:1,sr:'Čelična pesnica ide dole! Beži iz crvenog.',en:'A steel fist is coming down! Get out of the red.'},
   struja:{ty:'skok',fx:'talas',c:[.2,1,.5],sr:'Pustila je struju kroz pod! Skoči kad stigne.',en:'She has sent current through the floor! Jump when it arrives.'},
   osigurac:{ty:'redom',fx:'munja',c:[.3,1,.55],sr:'Osigurači iskaču redom. Zapamti red i izmiči se!',en:'The fuses pop in order. Remember it and dodge!'}},
  open:['Pregrejala se. Gađaj svetla mesta!','It has overheated. Hit the bright spots!'],ragex:['Dr Kvar je pritisnula dugme na kome piše NE PRITISKAJ.','Dr Breakdown has pressed the button marked DO NOT PRESS.'],
  fin:['Ostala je na rezervnoj bateriji. Sada svi zajedno!','It is down to the spare battery. Now all together!'],win:['Mašina se ugasila. Na ekranu piše: HVALA NA PAŽNJI.','The machine has shut down. The screen says: THANK YOU FOR LISTENING.'],lose:['Tim se povlači. Kosa će se spustiti do jutra.','The team is pulling back. The hair will lie flat again by morning.']},
 rak:{c:[.15,.85,.9],atk:{
   klesta:{ty:'staze',fx:'klesta',cry:1,sr:'Diže klešta! Beži iz crvenog.',en:'He is raising his claws! Get out of the red.'},
   plima:{ty:'skok',fx:'talas',c:[.1,.55,1],hi:1.25,sr:'More je krenulo za njim! Skoči kad talas stigne.',en:'The sea has come after him! Jump when the wave arrives.'},
   snop:{ty:'stoj',fx:'snop',c:[1,.85,.5],lure:['Svetlo!','The light!'],sr:'Snop sa kule te traži. Stoj i ne mrdaj, da se ne uplaši!',en:'The beam from the tower is looking for you. Stand still, or he will take fright!'}},
  open:['Uvukao se u kulu. Gađaj svetla mesta!','He has pulled into the tower. Hit the bright spots!'],ragex:['Uplašio se, a uplašen rak udara na sve strane.','He has taken fright, and a frightened crab lashes out everywhere.'],
  fin:['Klešta su mu teška. Sada svi zajedno!','His claws are getting heavy. Now all together!'],win:['Mali je seo i pušta mehuriće. To je dobar znak.','Tiny has sat down and is blowing bubbles. That is a good sign.'],lose:['Tim se povlači, mokar do kolena.','The team is pulling back, wet to the knees.']},
 kara:{c:[1,.68,.1],atk:{
   skok:{ty:'staze',fx:'telo',sw:1,cry:1,sr:'Skače ti na leđa, a uvek se predomisli. Prati crveno!',en:'She is jumping for your back, and always changes her mind. Watch the red!'},
   kape:{ty:'hvat',fx:'kapa',sr:'Ukrala je kape i baca ih! Dodirni svaku u letu.',en:'She has stolen the hats and is throwing them! Tap each one in the air.'},
   praporci:{ty:'redom',fx:'zvono',c:[1,.8,.25],snd:'bell',sr:'Praporci zvone po stazama. Zapamti red i izmiči se!',en:'Bells ring lane by lane. Remember the order and dodge!'}},
  open:['Zavrtelo joj se u glavi. Gađaj svetla mesta!','She has made herself dizzy. Hit the bright spots!'],ragex:['Kolo je ubrzalo, a muzike nema.','The dance has sped up, and there is no music.'],
  fin:['Noge joj se pletu. Sada svi zajedno!','Her feet are tangling. Now all together!'],win:['Sela je na zemlju i smeje se. Traži da je neko ponese kući.','She is sitting on the ground, laughing, and wants somebody to carry her home.'],lose:['Tim se povlači. Nečija leđa su zauzeta.','The team is pulling back. Somebody’s back is taken.']},
 sedma:{c:[.6,.25,1],atk:{
   paketi:{ty:'hvat',fx:'paket',sr:'Vraća pakete pošiljaocu! Dodirni svaki u letu.',en:'She is returning parcels to sender! Tap each one in the air.'},
   pecat:{ty:'staze',fx:'pecat',cry:1,sr:'Pečat ide dole! Beži iz crvenog.',en:'The stamp is coming down! Get out of the red.'},
   krak:{ty:'zamah',fx:'krak',cry:1,sr:'Briše pult jednom rukom! Skoči kad stigne do tebe.',en:'She is wiping the counter with one arm! Jump when it reaches you.'}},
  open:['Zatrpala se papirima. Gađaj svetla mesta!','She is buried in paperwork. Hit the bright spots!'],ragex:['Šalter je zatvoren. Sada radi svih sedam ruku.','The counter is closed. Now all seven arms are working.'],
  fin:['Ruke joj klonu jedna po jedna. Sada svi zajedno!','Her arms are drooping one by one. Now all together!'],win:['Sedma je spustila pečat. Kaže: primljeno.','Septima has put down the stamp. She says: received.'],lose:['Tim se povlači. Na čelu piše: NEPOZNAT PRIMALAC.','The team is pulling back. The foreheads read: ADDRESSEE UNKNOWN.']},
 ovan:{c:[.4,.62,1],atk:{
   kopito:{ty:'skok',fx:'talas',c:[.7,.85,1],cry:1,sr:'Diže kopito! Skoči kad se zemlja zatalasa.',en:'He is lifting a hoof! Jump when the ground ripples.'},
   rog:{ty:'staze',fx:'telo',sr:'Spušta rogove! Beži iz crvenog.',en:'He is lowering his horns! Get out of the red.'},
   zvezde:{ty:'redom',fx:'zvezda',c:[.6,.8,1],sr:'Zvezde padaju redom. Zapamti red i izmiči se!',en:'Stars are falling in order. Remember it and dodge!'}},
  open:['Nebo mu je skliznulo na oči. Gađaj svetla mesta!','The sky has slipped over his eyes. Hit the bright spots!'],ragex:['Nebo se nagnulo, a on ne da nikome da pomogne.','The sky has tilted, and he will not let anyone help.'],
  fin:['Kolena mu klecaju. Sada svi zajedno!','His knees are giving way. Now all together!'],win:['Nosač je kleknuo. Nebo stoji pravo, i bez njegovog truda.','The Bearer has knelt. The sky stands straight, even without his effort.'],lose:['Tim se povlači, sa zvezdanom prašinom u čizmama.','The team is pulling back with stardust in its boots.']},
 kuca:{c:[1,.3,.35],atk:{
   kucaj:{ty:'redom',fx:'kamen',c:[1,.55,.4],snd:'knock',sr:'Kuca po stazama. Zapamti red i izmiči se!',en:'He is knocking lane by lane. Remember the order and dodge!'},
   odron:{ty:'staze',fx:'kamen',cry:1,sr:'Svod popušta! Beži iz crvenog.',en:'The roof is giving way! Get out of the red.'},
   slusa:{ty:'stoj',fx:'zvuk',c:[1,.6,.5],lure:['Kuc, kuc?','Knock, knock?'],sr:'Sluša. Stoj i ne mrdaj, čuje svaki korak!',en:'He is listening. Stand still, he can hear every step!'}},
  open:['Izgubio je ritam. Gađaj svetla mesta!','He has lost the rhythm. Hit the bright spots!'],ragex:['Niko mu ne odgovara, pa kuca sve jače.','Nobody is answering, so he knocks harder and harder.'],
  fin:['Šapa mu drhti. Sada svi zajedno!','His paw is shaking. Now all together!'],win:['Kucalo je spustio šapu i čeka da neko kaže: napred.','The Knocker has lowered his paw and is waiting for someone to say: come in.'],lose:['Tim se povlači, sa kamenčićima u svakom džepu.','The team is pulling back with pebbles in every pocket.']},
 koren:{c:[.75,.9,.2],atk:{
   zile:{ty:'staze',fx:'siljci',cry:1,sr:'Žile se miču pod podom! Beži iz crvenog.',en:'Roots are moving under the floor! Get out of the red.'},
   koraci:{ty:'stoj',fx:'zvuk',c:[.8,.9,.35],lure:['Ko to hoda?','Who is walking there?'],sr:'Oseća korake kroz zemlju. Stoj i ne mrdaj!',en:'He can feel footsteps through the ground. Stand still!'},
   vuce:{ty:'vetar',fx:'zile',c:[.55,.7,.2],sr:'Žile vuku ka crvenom. Prevlači na drugu stranu!',en:'The roots pull toward the red. Keep swiping the other way!'}},
  open:['Zadremao je na tren. Gađaj svetla mesta!','He has dozed off for a moment. Hit the bright spots!'],ragex:['Hteo bi da spava, a vi hodate po njemu.','He wants to sleep, and you are walking all over him.'],
  fin:['Prsti mu popuštaju. Sada svi zajedno!','His fingers are loosening. Now all together!'],win:['Koren je izdahnuo. Od tog daha je negde procvetala trešnja.','The Root has breathed out. Somewhere, that breath made a cherry tree bloom.'],lose:['Tim se povlači, sa lišćem u kosi.','The team is pulling back with leaves in its hair.']}};
const BOJL=3,BJUMP=.62,BPOW=[9.6,6,4.5],BFIN=18,BSWP=.34,bojPart=()=>Math.min(3,+duelCall().k.slice(-1)),bojF=()=>BOJ[foeOf(duelCall().k)],bojIs=(...l)=>V.st=='atk'&&l.includes(V.a.ty),JUMPS=/^(skok|zamah)$/;
/* šta ko donosi: Snaga jači udarac, Brzina duža najava, Jezik slabiji bes, Znanje duže svetle tačke, Živci srca; a celu meru daje šansa tima */
function bojStats(c){const f=force(c.team,CALL[c.k].loc),n=8+1.5*extra(),a=f.map(v=>clamp(v/n,0,1.3)),p=Math.min(3,+c.k.slice(-1)),ch=chance(c,c.team),d=[1.22,1,.88][S.diff]??1;
 return{a,ch,hrt:3+(a[4]>.7?1:0)+(a[4]>1.15?1:0)+(c.rope?1:0),tel:(1.28+.45*a[1]-.1*(p-1))*d*(calm?1.2:1),life:(1.1+.45*a[3])*d*(calm?1.2:1),pow:BPOW[p-1]*(.75+.42*a[0])*(.58+.52*ch/94),rs:1.5-.32*Math.min(1,a[2])}}
const newBoj=c=>{const b=bojStats(c);c.bonus=c.bonus||0;return{t:'duel',boj:1,id:c.id,fo:foeOf(c.k),st:'prep',tt:0,b,hp:100,hrt:b.hrt,max:b.hrt,lane:1,jt:0,rd:0,q:[],a:null,sn:{},pts:[],cb:0,best:0,shots:0,good:0,hits:0,rage:0,res:[],r:0,used:{},who:null,msg:'',mk:0,n:0}};
const bojSt=(st,msg='',mk=0)=>{V.st=st;V.tt=0;V.msg=msg;V.mk=mk;show()};
function bojGo(){if(!V.boj||V.st!='prep')return;buzz('tap');cry(foeOf(duelCall().k),.5);W3?.beast('atk');bojSt('in')}
/* red napada: prva dva kola su upoznavanje, a posle toga nijedan ne ide triput zaredom */
function bojRound(){const p=bojPart(),L=Object.keys(bojF().atk).slice(0,p>1?3:2);V.rd++;V.rh=0;const n=V.rage?Math.min(3,p):p==3&&V.rd>1||p==2&&V.rd>2?2:1,q=[];
 for(let i=0;i<n;i++){const last=q.at(-1)??V.la;q.push(!i&&V.rd<=L.length&&(V.rd<3||p>1)?L[V.rd-1]:pickR(L.filter(x=>x!=last||L.length<3&&Math.random()<.35&&!(i>1&&q[i-1]==q[i-2]))??L))}
 V.q=q.map(x=>x??L[0]);V.la=V.q.at(-1);bojNext()}
function bojNext(){const n=V.q.shift(),D=bojF().atk[n],ty=D.ty,r=V.rage?V.b.rs:1,k=V.b.tel/r,o=[0,1,2].filter(x=>x!=V.lane),first=!V.sn[n];V.sn[n]=1;
 const a=V.a={n,ty,l:[V.lane],T:k*({stoj:.85,hvat:.72,vetar:.9}[ty]||1)*(first&&V.rd>1?1.2:1),hit:0,ck:0,i:-1};V.aj=0;V.pts=[];V.out=0;
 /* napad uvek gađa stazu na kojoj tim stoji, a kasnije još jednu */
 if(ty=='staze'){if(D.sw){a.sw=1;a.T*=1.45}else if((V.rage||V.rd>2)&&Math.random()<.7)a.l.push(V.lane==1||V.rage?pickR(o):o.find(x=>Math.abs(x-V.lane)>1))}
 else if(ty=='zamah')a.d=Math.random()<.5?1:-1;
 else if(ty=='redom'){const m=V.rage&&bojPart()>2?4:3;while(a.l.length<m)a.l.push(pickR([0,1,2].filter(x=>x!=a.l.at(-1))));a.g=.36*k+.08;a.G=.5*k+.16;a.T=m*a.g+.4}
 else if(ty=='vetar'){a.d=V.lane==0?1:V.lane==2?-1:Math.random()<.5?1:-1;a.l=[a.d>0?2:0];a.G=.4*k+.06;a.m=V.rage?5:4;a.w=0}
 else if(ty=='hvat'){const m=V.rage?4:3,f=D.fake?1+(Math.random()*(m-1)|0):-1;V.pts=Array.from({length:m},(_x,i)=>({pr:1,i,b:.12+i*(.56/r),l:k*.72+.5,s:0,f:+(i==f),x:(i%3-1)*(i>2?.5:1)}))}
 beep(JUMPS.test(ty)?131:196,.16);beep(JUMPS.test(ty)?165:247,.2,.12);bojSt('tel')}
const bojStir=()=>{/* mirovanje: svaki pokret se čuje */if(!bojIs('stoj'))return 0;if(!V.a.ck&&V.tt>.18){V.a.ck=V.a.hit=1;bojHurt()}return 1};
function bojMove(d){if(!V.boj||!/^(in|tel|atk)$/.test(V.st)||bojStir())return;const n=clamp(V.lane+d,0,BOJL-1);if(n==V.lane)return;V.lane=n;buzz('tap');beep(420,.04);bojHud()}
function bojJump(){if(!V.boj||!/^(in|tel|atk)$/.test(V.st)||V.jt>0||bojStir())return;if(S.slow&&V.st=='tel'&&JUMPS.test(V.a.ty)){V.aj=1;bojBlow();return}V.jt=BJUMP;buzz('tap');beep(520,.06)}
function bojHurt(){V.hits++;V.rh++;V.hrt--;V.hu=1;V.msg=_('Jao!','Ouch!');V.mk=0;mood(pickR(duelCall().team),-5);buzz('miss');sfx('thud',.6,0,.7);W3?.shake(.8);bojHud(1)}
const bojOk=()=>{V.msg=V.a.ty=='hvat'?_('Sve uhvaćeno!','All caught!'):V.a.ty=='stoj'?_('Ni da trepne!','Not a blink!'):_('Izbegnuto!','Dodged!');V.mk=1;beep(880,.08);bojHud(1)};
function bojOpen(){const n=(V.rh?2:3)+(V.rage?1:0),s=shuffle([0,1,2,3,4,5,6]).slice(0,n);V.pts=s.map((k,i)=>({k,b:.3+i*(V.rage?.36:.46),l:V.b.life/(V.rage?1.12:1),s:0}));V.cb=0;bojSt('open')}
const ptOn=p=>!p.s&&V.tt>=p.b&&(S.slow&&!p.f||V.tt<p.b+p.l),ptsOn=()=>V.st=='open'||bojIs('hvat');
function bojTap(i){const p=V.pts[i];if(!V.boj||!ptsOn()||!p||!ptOn(p))return;
 if(p.pr){p.at=V.tt;if(p.f){p.s=-3;if(!V.a.hit){V.a.hit=1;bojHurt()}}else{p.s=1;buzz('hit');beep(620+i*120,.1);V.msg=_('Uhvaćeno!','Caught!');V.mk=1;bojHud(1)}return}
 const q=S.slow||V.tt-p.b<p.l*.48?2:1;p.s=q;V.shots++;V.good++;V.cb++;V.best=Math.max(V.best,V.cb);
 V.hp=Math.max(BFIN,V.hp-V.b.pow*(1+.13*Math.min(5,V.cb-1))*(q>1?1.22:1));const t=duelCall().team,w=V.who=t[V.n++%t.length];W3?.strike(w);W3?.beast('hit',q>1);if(V.cb==1)cry(foeOf(duelCall().k),.2,.3);
 buzz(q>1?'perfect':'hit');sfx('thud',.5,0,1+V.cb*.06);beep(620+V.cb*110,.1);V.msg=V.cb>1?_('Niz ','Streak ')+V.cb:q>1?_('Odlično!','Great!'):_('Pogodak!','Hit!');V.mk=q;bojHud(1)}
function bojMiss(){if(V.st!='open'||!V.pts.some(ptOn))return;V.cb=0;V.shots++;beep(140,.1);V.msg=_('Pored!','Wide!');V.mk=0;bojHud(1)}
function bojAim(){const c=duelCall(),b=V.b.a,t=c.team,i=[...t].sort((x,y)=>eff(y)[0]-eff(x)[0])[0];V.r=2;V.msg='';aimAt(i,clamp(.2+.16*(b[0]+Math.max(...b.slice(1))),.22,.5),FOE[foeOf(c.k)].trick,bojPart());beep(620,.06);show()}
function bojStrike(){const c=duelCall(),q=grade(V.x,V.c,V.w),f=foeOf(c.k);V.fq=q;buzz(['miss','hit','perfect'][q]);
 if(q){for(const[n,i]of c.team.entries())setTimeout(()=>W3?.strike(i),n*110);setTimeout(()=>{W3?.beast('hit',1);W3?.shake(1)},240);sfx('slam',.75);beep(990,.15);beep(1320,.2,.1);V.hp=0;bojOver(1)}
 else{beep(120,.35);V.hp=Math.min(60,V.hp+14);W3?.beast('atk');cry(f,.5);bojSt('miss',_('Promašaj!','Missed!'),0)}}
function bojOver(w){const c=duelCall(),f=foeOf(c.k);V.win=w;duelEnd(f,w?4:0);cry(f,w?.25:.55,w?.3:.1);buzz(w?'win':'shock');if(w)setTimeout(()=>W3?.burst(CALL[c.k].loc,1),350);bojSt('end',w?V.fq>1?_('Savršeno!','Perfect!'):_('Pobeda!','Victory!'):_('Povlačenje!','Fall back!'),w?2:0)}
/* pobeda u poslednjem delu priče prvo pita šta dalje, pa tek onda zatvara poziv */
function bojEnd(){const c=duelCall();if(!c)return close();const g=V.shots?V.good/V.shots:0;V.res=[!V.hits?2:V.hits<V.max-1?1:0,g>.9?2:g>.55?1:0,V.win?V.fq:0];c.sure=V.win?100:0;c.boj=[V.hrt,V.max];
 S.duels++;foeLog(foeOf(c.k),V.res);if(V.res.every(q=>q==2)){S.ace++;c.ace=1}achieve();save();if(V.win&&CALL[c.k].ch){c.s='ask';c.asked=1;c.t=c.T=14;return openPin(c.id)}show(resolve(c))}
const bojNote=c=>{const[h,m]=c.boj;return h==m?['Niko nije ni ogreban.','Nobody got so much as a scratch.']:[`Srca na kraju: ${h} od ${m}.`,`Hearts left: ${h} of ${m}.`]};
/* jedan otkucaj borbe; 0 pušta kazaljku da radi */
function bojTick(dt){const c=duelCall();if(!c){close();return 1}V.hu=Math.max(0,(V.hu||0)-dt*1.3);if(V.st=='aim')return 0;if(V.st=='prep')return 1;V.tt+=dt;if(V.jt>0)V.jt=Math.max(0,V.jt-dt);const t=V.tt,a=V.a;
 if(V.st=='in'){if(t>1)bojRound()}
 else if(V.st=='tel')bojTel(dt,t,a);
 else if(V.st=='atk'){if(bojAtk(dt,t,a)){V.pts=[];V.hrt<=0?bojOver(0):V.q.length?bojNext():bojOpen()}}
 else if(V.st=='open'){const all=V.pts.every(p=>p.s),l=V.pts.at(-1);V.pts.forEach((p,i)=>{if(!p.s&&!S.slow&&t>p.b+p.l){p.s=-1;V.shots++;V.cb=0}});
  if(all||V.hp<=BFIN||!S.slow&&t>l.b+l.l){V.w8=(V.w8||0)+dt;if(V.w8>.55){V.w8=0;if(V.hp<=BFIN||V.rd>11)bojAim();else if(!V.rage&&bojPart()>1&&V.hp<=58)bojRage();else bojRound()}}}
 else if(V.st=='rage'){if(t>2)bojRound()}else if(V.st=='miss'){if(t>1.1)bojRound()}else if(V.st=='end'){if(t>2.4)bojEnd()}
 if(V.boj&&V.t=='duel')V.r=V.rage?2:V.hp<80?1:0;return 1}
/* najava. Bez vremenskog ograničenja čeka da se igrač skloni ili skoči */
function bojTel(dt,t,a){
 if(a.ty=='redom'){const i=Math.min(a.l.length-1,Math.floor((t-.1)/a.g));if(i>a.i&&t>.1){a.i=i;const D=bojF().atk[a.n];D.snd?sfx(D.snd,.5,0,[.84,1,1.19][a.l[i]]):0;beep([262,330,415][a.l[i]],.14)}}
 if(a.sw&&t>a.T*.5&&(!S.slow||!a.l.includes(V.lane))){/* crveno se predomislilo */a.sw=0;a.l=[V.lane];if(V.rage&&Math.random()<.5)a.l.push(pickR([0,1,2].filter(x=>x!=V.lane)));beep(311,.1);beep(233,.14,.08)}
 if(S.slow&&a.ty=='staze'){if(!a.sw&&!a.l.includes(V.lane)&&t>.9){V.out=(V.out||0)+dt;if(V.out>.5){V.out=0;bojBlow()}}else V.out=0}
 else if(S.slow&&JUMPS.test(a.ty))return;
 else if(t>=a.T)bojBlow()}
/* napad; vraća 1 kad je gotov */
function bojAtk(dt,t,a){const hurt=()=>{a.ck=a.hit=1;bojHurt()},pass=()=>{a.ck=1;bojOk()},hold=x=>{/* strpljivo vreme */if(S.slow)V.tt=Math.min(V.tt,x)};
 if(a.ty=='staze'){if(!a.ck&&t>=.22)a.l.includes(V.lane)?hurt():pass();return t>.95}
 if(a.ty=='skok'){if(V.aj&&t>.5){V.aj=0;V.jt=BJUMP}if(!a.ck&&t>=.82)V.jt>0?pass():hurt();return t>1.25}
 if(a.ty=='zamah'){const at=.55+BSWP*(a.d>0?V.lane:2-V.lane);if(V.aj&&t>at-.3){V.aj=0;V.jt=BJUMP}if(!a.ck&&t>=at)V.jt>0?pass():hurt();return t>1.75}
 if(a.ty=='redom'){const i=a.h||0,at=.45+i*a.G;if(i<a.l.length){if(t>=at-.04&&a.l[i]==V.lane)hold(at-.04);if(V.tt>=at){a.h=i+1;sfx('thud',.45,0,.8);W3?.shake(.35);if(a.l[i]==V.lane&&!a.hit)hurt()}}else if(!a.ck&&!a.hit)pass();return i>=a.l.length&&t>.45+(i-1)*a.G+.55}
 if(a.ty=='stoj'){if(!a.lu&&t>.75){a.lu=1;const l=bojF().atk[a.n].lure;if(!a.ck&&l){V.msg=tr(l);V.mk=3;beep(740,.09);beep(740,.09,.14);bojHud(1)}}if(!a.ck&&t>2)pass();return t>2.5}
 if(a.ty=='vetar'){const i=a.h||0,end=(a.m+.6)*a.G,inn=a.l.includes(V.lane);if(i<a.m&&t>=(i+.5)*a.G){a.h=i+1;V.lane=clamp(V.lane+a.d,0,2);beep(150,.08);bojHud()}
  if(inn&&!a.ck){if(S.slow)hold(end-.05);else if((a.w+=dt)>.42)hurt()}if(!a.ck&&t>=end)inn?hurt():pass();return t>end+.45}
 /* hvat */const P=V.pts,real=P.filter(p=>!p.f);for(const p of P)if(!p.s&&t>p.b+p.l&&(!S.slow||p.f)){p.s=p.f?-2:-1;p.at=t;if(!p.f&&!a.hit){a.hit=1;bojHurt()}}
 if(P.every(p=>p.s||p.f&&real.every(x=>x.s>0)&&t<p.b)){if(!a.e){a.e=t;if(!a.hit)pass()}return t>a.e+.5}return 0}
function bojBlow(){const f=foeOf(duelCall().k),D=bojF().atk[V.a.n];W3?.beast('atk');if(D.cry)cry(f,.55,.05);if(/^(skok|zamah)$/.test(V.a.ty)||V.a.ty=='staze'&&D.fx!='vatra'){sfx('slam',.7,V.a.ty=='staze'?.15:0);W3?.shake(1)}bojSt('atk')}
/* drugi dah: pred bes tim povrati jedno srce */
function bojRage(){V.rage=1;V.hrt=Math.min(V.max,V.hrt+1);cry(foeOf(duelCall().k),.65,0);setTimeout(()=>W3?.beast('atk'),200);buzz('shock');beep(98,.6);beep(104,.6,.1);bojSt('rage',_('Bes!','Rage!'),0)}

/* ---------- ekran / the screen ---------- */
const BHRT='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21 3.600 12.600a5.400 5.400 0 0 1 7.600-7.600l.8.8.8-.8a5.400 5.400 0 0 1 7.600 7.600z"/></svg>',ARW=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" d="${d<0?'M15 4 7 12l8 8':d>0?'m9 4 8 8-8 8':'m4 15 8-8 8 8'}"/></svg>`;
const bojHrt=()=>Array.from({length:V.max},(_x,i)=>`<i class="${i<V.hrt?'':'off'}">${BHRT}</i>`).join('');
const bojTx=()=>{const F=bojF(),T=FOE[foeOf(duelCall().k)],s=V.st,D=V.a&&F.atk[V.a.n];return s=='tel'||s=='atk'?V.a.hit?tr(T.miss):V.a.ck?tr(T.hit):_(D.sr,D.en):s=='open'?tr(F.open):s=='rage'?tr(F.ragex):s=='aim'?tr(F.fin):s=='end'?tr(V.win?F.win:F.lose):s=='miss'?_('Nije bilo dovoljno. Još jednom!','That was not enough. Once more!'):_('Prevuci prstom levo ili desno da se tim skloni, a nagore da skoči.','Swipe left or right to move the team, and up to jump.')};
const bojHud=pop=>{if(typeof document=='undefined')return;const h=$('.duel.boj');if(!h)return;h.querySelector('.hp i').style.width=V.hp+'%';const r=h.querySelector('.hrts');if(r.childElementCount)[...r.children].forEach((e,i)=>e.classList.toggle('off',i>=V.hrt));const x=h.querySelector('.mv');if(x)x.textContent=bojTx();if(pop)h.querySelector('.hitmsg').innerHTML=V.msg?`<b class="q${V.mk}">${V.msg}</b>`:''};
function bojHTML(){const c=duelCall(),F=FOE[foeOf(c.k)],b=V.b,s=V.st,mv=/^(in|tel|atk)$/.test(s),num=v=>(Math.round(v*10)/10+'').replace('.',S.lang=='sr'?',':'.'),pc=Math.round((b.pow/BPOW[bojPart()-1]-1)*100);
 const give=[_('udarac ','hit ')+(pc>=0?'+':'')+pc+'%',num(b.tel)+_(' s za izmicanje',' s to dodge'),bojPart()>1?_('u besu brži ','faster in rage ')+Math.round((b.rs-1)*100)+'%':_('bez besa','no rage'),num(b.life)+_(' s svetle tačke',' s per bright spot'),b.hrt+' '+_('srca','hearts')];
 return`<div class="duel boj s-${s} ${V.rage?'rg':''}"><div class="foe"><h2>${tr(F.n)}</h2><div class="hp" role="img" aria-label="${_('Snaga protivnika','Foe strength')} ${Math.round(V.hp)}%"><i style="width:${V.hp}%"></i><u style="left:${BFIN}%"></u></div><div class="hrts" role="img" aria-label="${_('Srca tima','Team hearts')}: ${V.hrt} / ${V.max}">${bojHrt()}</div></div>
 <div class="bws">${ptsOn()?V.pts.map((p,i)=>`<button class="bwp${p.f?' fk':p.pr?' pr':''}" data-bw="${i}" aria-label="${p.f?_('Ne diraj','Do not touch'):p.pr?_('Uhvati','Catch'):_('Slaba tačka','Weak spot')} ${i+1}"><i></i></button>`).join(''):''}</div>
 <div class="hitmsg">${V.msg?`<b class="q${V.mk}">${V.msg}</b>`:''}</div>
 ${s=='prep'?`<div class="arena"><h3>${_('Šta tim donosi u borbu','What the team brings')}</h3><div class="bgv">${STAT.map((n,k)=>`<span>${icon(k)}<b>${tr(n)}</b><em>${give[k]}</em></span>`).join('')}</div><p class="mv">${bojTx()} ${_('Kad se protivnik umori, gađaj svetla mesta.','When your foe tires, hit the bright spots.')}</p><div class="row acts">${B('bojgo','Počni','Start','go')}</div></div>`
 :s=='aim'?`<div class="arena"><p class="mv" aria-live="polite">${bojTx()}</p><div class="aim">${photo(V.who)}<div class="tr">${V.f!=null?`<u id="fz" style="left:${(V.f-V.w/2)*100}%;width:${V.w*100}%"><i></i></u>`:''}<u id="zn" style="left:${(V.c-V.w/2)*100}%;width:${V.w*100}%"><i></i></u><s id="ndl" style="left:${V.x*100}%"></s></div><button class="btn go" data-a="strike">${_('Udari!','Strike!')}</button></div></div>`
 :`<div class="bct"><p class="mv" aria-live="polite">${bojTx()}</p>${mv?`<div class="bmv"><button data-bm="-1" aria-label="${_('Levo','Left')}">${ARW(-1)}</button><button data-bm="0" class="${V.a&&JUMPS.test(V.a.ty)&&s=='tel'?'hot':''}" aria-label="${_('Skoči','Jump')}">${ARW(0)}</button><button data-bm="1" aria-label="${_('Desno','Right')}">${ARW(1)}</button></div>`:''}</div>`}</div>`}
/* dugmad slabih tačaka prate 3D telo */
function bojCells(){const C=W3?.cells;if(!V.boj||!ptsOn())return;document.querySelectorAll('.bwp').forEach((e,i)=>{const p=V.pts[i],q=C?.bw?.[i],on=p&&ptOn(p);e.classList.toggle('on',!!on);e.classList.toggle('dn',p?.s>0);e.disabled=!on;if(p){const x=q?q[0]:innerWidth*(.3+.2*(i%3)),y=q?q[1]:innerHeight*(.3+.12*(i%2));e.style.transform=`translate(${clamp(x,46,innerWidth-46)}px,${clamp(y,120,innerHeight-120)}px)`;e.style.setProperty('--u',S.slow&&!p.f?1:clamp(1-(V.tt-p.b)/p.l,0,1))}})}
if(typeof document!='undefined'){let sw=null;const live=()=>V.t=='duel'&&V.boj;
 document.addEventListener?.('pointerdown',e=>{sw=null;if(!live())return;const w=e.target.closest?.('[data-bw]'),m=e.target.closest?.('[data-bm]');if(w){e.preventDefault();return bojTap(+w.dataset.bw)}if(m){e.preventDefault();const d=+m.dataset.bm;return d?bojMove(d):bojJump()}if(e.target.closest?.('.btn'))return;
  if(ptsOn())/* mali promašaj pored tačke se prašta */{const i=[...document.querySelectorAll('.bwp.on:not(.fk)')].map(b=>{const r=b.getBoundingClientRect();return[Math.hypot(r.x+r.width/2-e.clientX,r.y+r.height/2-e.clientY),+b.dataset.bw]}).sort((a,b)=>a[0]-b[0])[0];if(i&&i[0]<62)return bojTap(i[1]);if(V.st=='open')return bojMiss()}
  if(/^(in|tel|atk)$/.test(V.st))sw={x:e.clientX,y:e.clientY}});
 document.addEventListener?.('pointermove',e=>{if(!sw||!live())return;const x=e.clientX-sw.x,y=e.clientY-sw.y;if(Math.max(Math.abs(x),Math.abs(y))<26)return;sw=null;if(Math.abs(x)>Math.abs(y))bojMove(Math.sign(x));else if(y<0)bojJump()});
 document.addEventListener?.('pointerup',()=>sw=null);document.addEventListener?.('pointercancel',()=>sw=null)}
const bojKey=(k,e)=>{if(V.st=='prep'&&(k=='Enter'||k==' ')){e.preventDefault();bojGo()}else if(k=='ArrowLeft'||k=='ArrowRight'){e.preventDefault();bojMove(k=='ArrowLeft'?-1:1)}else if(k=='ArrowUp'||k==' '){e.preventDefault();if(ptsOn()){const i=V.pts.findIndex(p=>ptOn(p)&&!p.f);i<0||e.repeat||bojTap(i)}else if(!e.repeat)bojJump()}};

/* ---------- ukleta zemlja ----------
   Dok je veliki protivnik u gradu, zemlja oko njega se širi dok god čeka (TURF: od, do, u jedinicama mape), a obični pozivi u njoj
   su teži za TURFP. Meri se na polasku (c.tf), kao nagib i zrak. Ne važi u dnevnoj smeni, posebnim noćima, uvodu i vežbi.
   Pre nego što stigne, zemlja zatrese (q.om), a posle pobede nad poslednjim delom ostaje trag sa zastavom (G.zas). */
const TURF=[125,250],TURFP=8,OMEN=9,turfRule=()=>!!G&&G.mode!=2&&!G.prac&&!G.tut;
const bossCall=()=>G&&!G.over?G.calls.find(c=>foeOf(c.k)&&c.s!='done'):null;
const turfU=c=>c.s=='wait'?clamp(1-c.t/c.T,0,1):c.tu||0,turfR=c=>TURF[0]+(TURF[1]-TURF[0])*turfU(c);
function inTurf(c){if(foeOf(c.k)||!turfRule())return false;if(c.s!='wait')return!!c.tf;const b=bossCall();if(!b)return false;const p=LOC[CALL[c.k].loc],q=LOC[CALL[b.k].loc];return Math.hypot(p[0]-q[0],p[1]-q[1])<turfR(b)}
const omenQ=()=>G?.queue.find(q=>q.om&&foeOf(q.k));
function turfStep(){const q=G.queue.find(q=>!q.om&&foeOf(q.k)&&q.k.endsWith('1')&&q.at-G.t<OMEN);
 if(q){q.om=1;if(q.at-G.t>3&&!G.tut){toast(_('Zemlja podrhtava: ','The ground is shaking: ')+tr(LOC[CALL[q.k].loc][2])+_('. Sačuvaj dobar tim.','. Keep a good team ready.'));buzz('alarm');[58,49,41].forEach((f,i)=>beep(f*2,.7,i*.32));if(!calm)W3?.shake(.55)}}
 if(!G.tfn&&S.tips.l_turf&&G.calls.some(c=>c.s=='wait'&&inTurf(c))){G.tfn=1;toast(_(`Ukleta zemlja se širi: pozivi u njoj su teži za ${TURFP}%`,`The cursed ground is spreading: calls inside it are ${TURFP}% harder`))}}
/* muzika protivnika na mapi: tiha kad stigne, sve glasnija i bogatija kako vreme ističe */
const bossMus=c=>{const u=c.s=='wait'?turfU(c):.6;return{v:.3+.55*u,r:u>.7?2:u>.35?1:0,e:1.3-.3*u,d:u>.35}};

/* ---------- 3D ----------
   BojOf(K).frame postavlja protivnika iza borilišta, crta scenu, tim i napade; spot(p) vraća gde je slaba tačka ili ono što leti. */
window.BojOf=K=>{const{px,ft,model,mul,M,own,mesh,box,cone,blob,hex,mt,ring,shade}=K,{sin,cos,PI,abs,min,max,atan2,floor:fl,sign}=Math,TAU=PI*2,LX=3,Z0=5.9,h1=n=>{const v=sin(n*127.1+3.7)*43758.5;return v-fl(v)},m={x:0,rg:0},mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>max(a,min(b,v)),MS={};
/* borilište: četiri podloge, po jedna za svaki svet, i prag iza na kome stoji protivnik */
const PAL={kam:['#6f6a78','#7d7684','#645f6e','#86796f','#3b3744',8],drvo:['#7a5a3c','#8a6844','#6c4f35','#94734d','#3a2a1e',3],sneg:['#56658a','#62729a','#4c5a7d','#6c7ba0','#c9d6ea',8],rud:['#4a4560','#57506e','#3f3a54','#5f5a78','#25213a',8]},SVT={rak:'drvo',sedma:'drvo',ovan:'sneg',kuca:'rud',koren:'rud'};
const pod=(k,post)=>()=>{const P=PAL[k],q=P[5],a=P.slice(0,4).map(c=>mt(hex(c),q)),d=mt(hex(P[4]),q);box(0,-2.6,0,10,2.5,7.2,d);if(post){box(0,-7.6,-6.5,12.4,7.5,5.8,d);for(let i=0;i<9;i++)for(let j=0;j<4;j++)box(-5.4+i*1.35,-.12,-8.6+j*1.4,1.28,.1+h1(i*7+j)*.05,1.33,a[(h1(i*3+j*11)*4)|0])}
 for(let l=0;l<3;l++)for(let i=0;i<(q==3?3:4);i++)for(let j=0;j<(q==3?2:8);j++){const n=l*40+i*9+j;q==3?box((l-1)*LX-.93+i*.93,-.1,-1.77+j*3.54,.87,.1+h1(n)*.03,3.48,a[(h1(n+5)*4)|0]):box((l-1)*LX-1.05+i*.7,-.1,-3.1+j*.88,.66,.1+h1(n)*.025,.83,a[(h1(n+5)*4)|0])}
 for(const x of[-1.5,1.5])box(x,-.1,0,.16,.16,7.1,d);for(const x of[-4.75,4.75]){box(x,-.1,0,.42,.34,7.2,a[1]);for(const z of[-3.3,3.3]){box(x,0,z,.62,.85,.62,a[0]);box(x,.85,z,.74,.12,.74,d);cone(x,.97,z,.2,.42,8,[1,.7,.3],.26,1.7)}}};
const gv=mt(hex('#7d8796'),1),zl=mt(hex('#d9a441'),1),st=mt(hex('#6a6472'),8),st2=mt(hex('#837b8a'),8),dr=mt(hex('#7a5233'),3),INK=hex('#1c1824');
const SHP={tlo:pod('kam',0),tkam:pod('kam',1),tdrvo:pod('drvo',1),tsneg:pod('sneg',1),trud:pod('rud',1),
 /* žar koji izbije kad se Zmaj razbesni */zar(){const c=[1,.34,.05];for(let i=0;i<7;i++)cone(0,2.3+i*.48,-.85+i*.26,.2-i*.012,.95-i*.05,5,c,.01,1.9);for(const x of[-1,1]){for(let i=0;i<6;i++)cone(x*(1.05-i*.08),2+i*.5,-.35+i*.2,.17,.95,5,[1,.42,.06],.01,1.8);for(let i=0;i<5;i++)cone(x*(1.6+i*.03),.5+i*.35,.1-i*.1,.15,.8,5,c,.01,1.8)}},
 /* ono što pada */
 kamen(){blob(0,.1,0,.85,1.35,6,st);blob(.45,-.15,.3,.5,.8,6,st2);blob(-.5,0,-.2,.45,.7,6,st2)},
 zvezda(){const c=[.75,.88,1];for(let i=0;i<5;i++){const a=i/5*TAU;blob(cos(a)*.55,sin(a)*.55,0,.3,.9,5,c,1.7)}blob(0,0,0,.5,1,7,[1,1,.9],1.9);cone(0,.3,0,.3,2.6,6,[.35,.5,1],.01,1.5)},
 zupcanik(){for(let i=0;i<10;i++){const a=i/10*TAU;box(cos(a)*1.05,-.18,sin(a)*1.05,.4,.36,.4,zl)}cone(0,-.2,0,1,.4,18,zl,1);cone(0,-.24,0,.3,.5,10,INK,.3)},
 zvono(){cone(0,-.7,0,.95,.35,14,zl,.78);cone(0,-.35,0,.78,.75,14,zl,.5);cone(0,.4,0,.5,.25,14,zl,.12);blob(0,-.8,0,.2,.4,8,INK);box(0,.6,0,.16,.35,.16,INK)},
 saka(){box(0,0,0,2.2,1.5,2.2,gv);for(let i=0;i<4;i++)box(-.82+i*.55,-.25,1.2,.46,1,.5,mt(hex('#8f97ad'),1));box(-1.25,.1,.5,.5,.8,1,gv);cone(0,1.5,0,.75,.3,14,zl,.75);for(let i=0;i<7;i++)cone(0,1.8+i*.62,0,.42,.42,10,i%2?gv:mt(hex('#5a5a66'),1),.42);for(const x of[-.7,.7])box(x,.95,1.12,.3,.22,.1,[.2,1,.5],1.8)},
 pecat(){box(0,0,0,2.5,.5,2.8,mt(hex('#4a2f6e'),3));box(0,-.14,0,2.3,.14,2.6,[1,.25,.35],1.2);cone(0,.5,0,.85,.5,14,dr,.4);cone(0,1,0,.38,1.5,12,dr,.34);blob(0,2.8,0,.72,1.2,12,dr)},
 /* ono što se kotrlja sa strane; uspravno, a frame ga obori */
 kaz(){const c=[1,.82,.35];box(0,-3.6,0,.42,5.6,.24,zl);box(0,-3.6,.14,.16,5.6,.06,c,1.6);cone(0,2,0,.95,1.9,4,zl,.01);cone(0,-3.9,0,.62,.5,14,zl,.62);blob(0,-1,0,.5,.9,8,c,1.5)},
 kabl(){for(let i=0;i<15;i++){const y=-3.8+i*.5;blob(sin(i*.9)*.22,y,cos(i*.7)*.12,.33,.62,8,i%3?INK:hex('#8f2329'))}box(0,3.5,0,.7,.6,.5,gv);for(const x of[-.18,.18])box(x,4,0,.12,.4,.12,zl)},
 krak(){const a=hex('#6a3f8e'),b=hex('#c99bd8');for(let i=0;i<16;i++){const y=-3.9+i*.5,r=.62-i*.03;blob(sin(i*.6)*.3,y,0,r,r*1.9,9,a);if(i%2)for(const x of[-.16,.16])blob(sin(i*.6)*.3+x,y,r*.82,.13,.24,7,b)}},
 /* žile iz poda */siljci(){const a=mt(hex('#6b4a2c'),3),b=mt(hex('#87603a'),3),g=hex('#7fae3e');for(let i=0;i<11;i++){const x=(h1(i)-.5)*1.9,z=-2.9+i*.58,h=1.5+h1(i+9)*1.5;cone(x,-.3,z,.3,h*.6,6,i%2?a:b,.17);cone(x+.07,h*.6-.32,z,.17,h*.5,6,i%2?b:a,.01);if(i%3==0)blob(x+.25,h*.5,z,.2,.16,5,g)}},
 /* ono što leti ka timu */
 crep(){const c=mt(hex('#b5482f'),8);for(const x of[-.3,0,.3])box(x,-.08,0,.28,.16+(x?0:.08),1.25,c);box(0,-.14,-.5,.95,.14,.2,hex('#8c3524'))},
 paket(){const c=mt(hex('#b98a55'),8);box(0,-.5,0,1.15,1,1.15,c);box(0,-.52,0,.16,1.05,1.19,hex('#d94f4f'));box(0,-.52,0,1.19,1.05,.16,hex('#d94f4f'));box(.32,.1,.6,.3,.3,.03,hex('#fff3d9'))},
 kapa(){const c=mt(hex('#3e5f8a'),4);cone(0,-.22,0,.62,.5,12,c,.52);cone(0,.28,0,.52,.16,12,c,.1);box(0,-.24,.6,.75,.08,.5,INK);blob(0,-.02,.6,.12,.2,8,zl)},
 tel(){const c=mt(hex('#f2c14e'),5);box(0,.1,0,1.5,.26,.3,c);for(const x of[-.66,.66]){cone(x,-.32,0,.34,.44,12,c,.22);cone(x,-.36,0,.28,.06,12,INK,.28)}},
 telx(){const c=mt(hex('#c02626'),5);box(0,.1,0,1.5,.26,.3,c);for(const x of[-.66,.66]){cone(x,-.32,0,.34,.44,12,c,.22);cone(x,-.36,0,.28,.06,12,INK,.28)}}};
const part=k=>MS[k]??=(()=>{const d=own(SHP[k]);return{m:mesh(d,[3,3,3,1]),n:d.length/10}})(),tf=(A,p)=>[0,1,2].map(i=>A[i]*p[0]+A[4+i]*p[1]+A[8+i]*p[2]+A[12+i]);
/* slabe tačke Zmaja: [deo, mesto na njemu] */const SPOT=[[0,[0,1.5,2]],[0,[0,3.5,1.55]],[2,[2.9,1.3,.1]],[3,[2.9,1.3,.1]],[1,[0,.55,1.3]],[0,[1.25,.55,1.9]],[0,[-1.25,.55,1.9]]];
/* ostali: mera i slabe tačke čitaju se iz samog modela. [visina, lebdenje iznad praga] */
const HGT={ala:[7.6,.3],voz:[4.6,.7],sat:[8.6,.4],obrad:[4.9,1],kvar:[7.6,0],rak:[8.2,0],kara:[6.6,.1],sedma:[7.4,.2],ovan:[6.6,0],kuca:[8,0],koren:[8.4,0]},WISH=[[0,.3],[0,.76],[-.5,.5],[.5,.5],[-.28,.22],[.28,.22],[0,.53]],FIT={};
const fit=X=>FIT[X.k]??=(()=>{const P={},L=[];let x=0,lo=99,hi=-99,zf=-99;X.pose(1,0,0,X.loc).forEach(([n,w],i)=>{const d=P[n]??=own(X.parts[n]);for(let j=0;j<d.length;j+=30){const l=[d[j],d[j+1],d[j+2]],p=tf(w,l);L.push([i,l,p,n]);if(/^(sky|tube|letter|stamp|lift)$/.test(n))continue;x=max(x,abs(p[0]));lo=min(lo,p[1]);hi=max(hi,p[1]);zf=max(zf,p[2])}});
 /* nebo na rogovima i slušalice oko telefona ne ulaze u meru */const[H,up]=HGT[X.k],k=min(H/(hi-lo),5.6/x),got=[];/* tačka bira najbliže mesto koje gleda ka kameri, i beži od ostalih */const sp=WISH.map(([a,b])=>{const X0=a*x,Y0=mix(lo,hi,b);let best=-1e9,r=L[0];for(const q of L){if(/_e$|halo|funnel|tube|sky|letter|stamp/.test(q[3]))continue;const p=q[2];let v=p[2]*.55-Math.hypot(p[0]-X0,p[1]-Y0)*1.15;for(const o of got)v-=max(0,2.05/k-Math.hypot(p[0]-o[0],p[1]-o[1]))*7;if(v>best){best=v;r=q}}got.push(r[2]);return[r[0],r[1]]});
 return{k,lo,hi,x,zf,up,sp,dz:min(0,2.3-zf*k)}})();
let spots=[],fly=[],src=[0,0,0],top=[0,0,0];
const ease=(q,T,e)=>{for(const k in T)q[k]=mix(q[k]??T[k],T[k],e)};
function zmaj(dt,t,v,X,C,o){const{bt,calm,hit,g}=X,{s,a,u,e}=o,q=m.q??={},aim1=a&&a.ty=='staze'?a.l.map(l=>(l-1)*LX):[0],sweep=aim1.length>1?mix(aim1[0],aim1[1],s=='atk'?min(1,v.tt/.5):.5+.5*sin(t*3)):aim1[0],T={yaw:sin(t*.9)*.2,pit:0,hy:0,hz:0,by:0,bp:0,wg:0,sp:0};
 if(s=='tel'&&a.ty=='staze')Object.assign(T,{yaw:atan2(sweep,7),pit:-.5*u,hz:-1*u,hy:.5*u,wg:.35*u,bp:-.1*u});
 if(s=='atk'&&a.ty=='staze')Object.assign(T,{yaw:atan2(sweep,6),pit:.42,hz:1.1,hy:-.5,wg:.5,bp:.1});
 if(s=='tel'&&a.ty=='skok')Object.assign(T,{pit:-.35,hy:.6*u,by:1.5*u,wg:.9*u,bp:-.22*u});
 if(s=='atk'&&a.ty=='skok')Object.assign(T,{pit:.3,hy:-.3,by:0,wg:-.2,bp:.16});
 if(s=='open')Object.assign(T,{yaw:sin(t*1.3)*.12,pit:.2+.06*sin(t*5),hy:-.9+.1*sin(t*5),hz:.5,wg:-.3,bp:.1});
 if(s=='rage')Object.assign(T,{yaw:sin(t*26)*.05,pit:-.12,hy:.5,wg:1,sp:1,bp:-.15});
 if(s=='aim')Object.assign(T,{pit:.12,hy:-.5,wg:-.15,yaw:sin(t*1.8)*.22});
 if(s=='miss')Object.assign(T,{pit:-.3,hy:.6,wg:.7});
 if(s=='end')Object.assign(T,v.win?{pit:.5,hy:-2.3,hz:1.1,wg:-.55,bp:.16,yaw:.15*sin(t*.8)}:{pit:-.5,hy:.7,wg:.8,yaw:sin(t*9)*.05});
 ease(q,T,s=='atk'?1-Math.exp(-dt*22):e);const fp=calm?0:sin(t*(v.rage?4.4:2.4))*(.24+.1*q.sp),hh=hit*hit,B=model([bt.p[0],bt.p[1]-(1-g)*5,bt.p[2]],0,X.scale*(1+.06*m.rg)*max(.01,g)),w=fp+q.wg*.55;
 bt.m=[['body',M([0,q.by,0],q.yaw*.25,q.bp-hh*.2)],['head',M([q.yaw*1.3,5+q.hy+q.by+(calm?0:sin(t*1.6)*.1)+hh*.35,1.9+q.hz-hh*.7],q.yaw,q.pit-hh*.45)],['wing',M([.9,2.4+q.by,-.5],-.25,0,w)],['wing',M([-.9,2.4+q.by,-.5],PI+.25,0,w)]].map(([n,o])=>[n,mul(B,o)]);
 const bd=bt.m[0][1],hd=bt.m[1][1];src=tf(hd,[0,-.15,2]);top=tf(hd,[0,1.5,.4]);spots=SPOT.map(([i,p])=>tf(bt.m[i][1],p));if(m.rg>.05){X.out.push([part('zar'),mul(bd,model([0,-.5*(1-m.rg),0],0,min(1,m.rg)))]);for(const x of[-1,1]){const o=tf(hd,[x*.45,.5,1.1]);px(o,[.9*m.rg,.22*m.rg,.04],0,1.1)}}}
/* svi ostali: njihova sopstvena poza, a borba im menja zamah (a), klonulost (h) i celo telo */
function foe(dt,t,v,X,C,o){const{bt,calm,hit,g}=X,{s,a,u,e}=o,F=fit(X),q=m.q??={},D=a&&BOJ[X.k].atk[a.n],ln=a&&a.ty=='staze'?(a.l[0]-1)*LX:0,train=D&&D.fx=='loko',T={a:0,h:0,x:0,y:0,z:0,yw:0,pit:0};
 if(s=='tel'){T.a=-.3*u;T.pit=-.07*u;if(a.ty=='staze'){T.yw=atan2(ln,9);T.x=ln*.15}if(JUMPS.test(a.ty))T.y=.9*u;if(D.fx=='telo'){T.y=-.35*u;T.x=ln*.3;T.z=-.6*u}if(train){T.yw=PI/2*min(1,u*1.6);T.x=ln;T.z=-3.2;T.a=0;T.pit=0}if(a.ty=='stoj')T.pit=.1*u}
 if(s=='atk'){T.a=a.ty=='stoj'||a.ty=='hvat'?.25+.25*sin(v.tt*7):.9*max(0,1-v.tt*.8);if(a.ty=='staze'){T.yw=atan2(ln,9);T.x=ln*.15}if(a.ty=='stoj')T.pit=.14;if(train){T.yw=PI/2;T.x=ln;T.z=-3.2;T.a=0}}
 if(s=='open'){T.h=.62+.12*sin(t*4);T.pit=.08;T.yw=sin(t*1.3)*.1;T.y=-.15}if(s=='rage'){T.a=.55;T.yw=calm?0:sin(t*26)*.05;T.y=.35;T.pit=-.08}if(s=='aim'){T.h=.4;T.yw=sin(t*1.8)*.14;T.pit=.06}if(s=='miss')T.a=.6;if(s=='end'){if(v.win){T.h=.95;T.pit=.16;T.y=-F.up*.9;T.yw=.1*sin(t*.8)}else{T.a=.8;T.yw=sin(t*9)*.04}}
 ease(q,T,s=='atk'?1-Math.exp(-dt*18):e);let jx=q.x,jy=q.y,jz=q.z;
 /* skok na leđa i nalet rogovima: telo samo doleti na stazu */if(s=='atk'&&D.fx=='telo'){const w=v.tt<.22?v.tt/.22:max(0,1-max(0,v.tt-.5)/.4),hop=X.k=='kara';jx=mix(jx,ln,w);jz=mix(jz,hop?5.2:3.6,w);if(hop)jy+=sin((v.tt<.22?w:cl((v.tt-.5)/.4))*PI)*2.4}
 if(s=='atk'&&train){const w=v.tt<.3?v.tt/.3:max(0,1-max(0,v.tt-.45)/.45);jz=mix(-3.2,4.6,w*w*(3-2*w))}
 const k=F.k*(1+.06*m.rg)*max(.01,g),b=[bt.p[0]+jx,C[1]-F.lo*F.k+F.up+jy-(1-g)*5,bt.p[2]+F.dz+jz],B=mul(model(b,0,k),M([0,0,0],q.yw,q.pit));
 const L=X.pose(calm?1:t*(v.rage?1.5:1),max(q.a,train?0:X.atk*(s=='atk'?.5:1)),max(q.h,hit*hit),X.loc);bt.m=L.map(([n,w])=>[n,mul(B,w)]);
 /* klešta padaju na staze */if(D&&D.fx=='klesta'&&(s=='tel'||s=='atk')){const c=bt.m.filter(x=>x[0]=='claw').sort((p,r)=>p[1][12]-r[1][12]),ls=a.l.length>1?[...a.l].sort():[a.l[0],null];if(ls[1]==null&&ls[0]==2)ls.reverse();ls.forEach((l,i)=>{if(l==null||!c[i])return;const w=c[i][1],up=s=='tel'?u:1-cl(v.tt/.2),back=s=='atk'?cl((v.tt-.55)/.4):0,to=[C[0]+(l-1)*LX,C[1]+.9+4.6*up,C[2]-1.2-2*up],kk=(s=='tel'?u:1)*(1-back);for(let j=0;j<3;j++)w[12+j]=mix(w[12+j],to[j],kk)})}
 /* vihor stane na crvenu stazu */if(D&&D.fx=='vihor'&&(s=='tel'||s=='atk')){const w=bt.m.find(x=>x[0]=='funnel');if(w){const kk=s=='tel'?u:cl((3.4-v.tt)*2),R=mul(model([C[0]+(a.l[0]-1)*LX,C[1]-F.lo*F.k*.9,C[2]-.6],0,k*.9),M([0,0,0],t*7));for(let j=0;j<16;j++)w[1][j]=mix(w[1][j],R[j],kk)}}
 src=tf(B,[0,mix(F.lo,F.hi,.6),F.zf*.7]);top=tf(B,[0,F.hi+.2,0]);spots=F.sp.map(([i,p])=>bt.m[i]?tf(bt.m[i][1],p):src)}
function frame(dt,t,v,X){const{bt,light,calm,room,out,ground}=X,C=[bt.p[0],ground,bt.p[2]+Z0],s=v.st,a=v.a,u=s=='tel'?min(1,v.tt/a.T):0,e=1-Math.exp(-dt*(calm?30:9)),F=BOJ[X.k],D=a&&F.atk[a.n],W=F.c;if(m.v!=v.id+X.k||v.st=='prep'&&m.st!='prep'){m.v=v.id+X.k;m.x=0;m.q=null;m.rg=0}m.st=s;
 m.rg=mix(m.rg,v.rage&&!(s=='end'&&v.win)?1:0,1-Math.exp(-dt*2));const lx=(v.lane-1)*LX,Y=C[1]+.1,o={s,a,u,e};if(X.k!='zmaj')shade([C[0]+(m.q?.x||0),C[1]+.06,bt.p[2]],3.4);X.k=='zmaj'?zmaj(dt,t,v,X,C,o):foe(dt,t,v,X,C,o);
 out.push([part(X.k=='zmaj'?'tlo':'t'+(SVT[X.k]||'kam')),model(C,0)]);
 const sat=c=>{/* zasićenija boja, da pod ne pobeli */const a=Math.min(...c)*.85;return c.map(x=>x-a)},LC=l=>C[0]+(l-1)*LX,mul3=(c,k)=>c.map(x=>x*k);
 /* staze: crvena gori, zelena je sigurna */const strip=(l,c,al)=>{const x=LC(l),A=[x-1.4,Y,C[2]-3.4],D=[x+1.4,Y,C[2]-3.4],E=[x+1.4,Y,C[2]+3.5],F=[x-1.4,Y,C[2]+3.5];ft([A,c,al*.5],[D,c,al*.5],[E,c,al]);ft([A,c,al*.5],[E,c,al],[F,c,al])},RED=[1,.07,.02],GRN=[.15,.9,.35],p=calm?.75:.55+.45*abs(sin(t*(4+u*7)));
 /* udarac na stazu; w=0 je trenutak udara */const boom=(l,w,c,n=26)=>{if(w<0||w>.6)return;const k=w/.6,x=LC(l);for(let i=0;i<n;i++){const an=h1(i)*TAU,r=(.4+h1(i+7)*2.2)*k**.5;px([x+cos(an)*min(1.5,r),Y+.2+sin(k*PI)*h1(i+3)*1.8,C[2]+.4+sin(an)*r*1.7],mul3(c,.8*(1-k)),.16*(1-k),.5+k*1.3)}strip(l,sat(c),.5*(1-k)**2);light([x,Y+1.4,C[2]+.6],c,4*(1-k),.05)};
 const FALL={zupcanik:[[-2,0,2],.95],kamen:[[-2.3,-.5,1,2.5],1],zvezda:[[-1.9,.4,2.4],.85],saka:[[.1],1],pecat:[[.1],1],zvono:[[-1.4,1.3],1]};
 const fall=(fx,l,w,c)=>{const[zs,sc]=FALL[fx],big=fx=='saka'||fx=='pecat';if(w>-.5&&w<0)shade([LC(l),Y+.02,C[2]+.2],1.5*(1+w*2));if(w<-.34||w>.75)return;zs.forEach((z,i)=>{const d=w-(zs.length>1?(i-1)*.03:0),y=d<0?-d*(big?24:32):big?max(0,d-.35)*26:abs(sin(d*9))*.5*max(0,1-d*2.6),k=sc*(big?1:cl((.75-w)*5));if(k>0)out.push([part(fx),M([LC(l)+(zs.length>1?(h1(i+l)-.5)*1.1:0),Y+(fx=='zvono'?.8:big?.25:.6)+y,C[2]+z],big?0:t*(1+i),big?0:d<0?d*9:fx=='zupcanik'?.25:0,fx=='zvono'?sin(d*16)*.4:0,k)])});boom(l,w,c)};
 const bolt=(l,w,c)=>{if(w<-.06||w>.34)return;const al=max(0,1-max(0,w)/.34)*(calm?1:.7+.3*sin(w*90)),sd=fl(w*(calm?1:22));for(let b=0;b<2;b++){let x0=LC(l)+(h1(sd+b*5)-.5)*3,y0=Y+11,z0=C[2]-2+b*2.4;for(let i=1;i<=8;i++){const k=i/8,x1=mix(x0,LC(l),.3)+(i<8?(h1(sd*3+i+b*17)-.5)*1.5:0),y1=Y+11*(1-k),q=.09*(1.3-k*.5);ft([[x0-q,y0,z0],c,al],[[x0+q,y0,z0],c,al],[[x1+q,y1,z0],c,al]);ft([[x0-q,y0,z0],c,al],[[x1+q,y1,z0],c,al],[[x1-q,y1,z0],c,al]);px([(x0+x1)/2,(y0+y1)/2,z0],mul3(c,.35*al),0,1.3);x0=x1;y0=y1}px([LC(l),Y+.4,z0],mul3(c,.9*al),0,3.2)}boom(l,w,c,18)};
 const spike=(l,w)=>{if(w<-.5||w>.8)return;const y=w<0?-2.5+.25*(calm?0:abs(sin(t*23))):w<.1?-2.5+2.5*w/.1:w<.5?0:-(w-.5)*9;out.push([part('siljci'),model([LC(l),Y+y,C[2]],0,1)]);if(w<0)for(let i=0;i<9;i++)px([LC(l)+(h1(i+fl(t*9))-.5)*2,Y+.15,C[2]+(h1(i+3)-.5)*6],[.3,.24,.14],.2,.5);boom(l,w,[.7,.6,.25])};
 const ghost=(l,w,c)=>{if(w<-.3||w>.35)return;const z=C[2]-5+(w+.3)/.65*12,al=min(1,(w+.3)*8)*min(1,(.35-w)*6);for(const x of[-.55,.55]){px([LC(l)+x,Y+1.1,z],mul3([1,.95,.8],.9*al),0,2);ft([[LC(l)+x*1.3,Y+1,z],c,.8*al],[[LC(l)+x*1.3,Y+.2,z],c,.8*al],[[LC(l)+x*1.3,Y+.5,z-5],c,0])}for(let i=0;i<22;i++)px([LC(l)+(h1(i)-.5)*1.8,Y+.3+h1(i+4)*1.8,z-h1(i+8)*4.5],mul3(c,.5*al),.12*al,1.1);light([LC(l),Y+1.5,z],c,4*al,.05);boom(l,w-.04,c,10)};
 const fire=(l,w,n)=>{const q=w+.22,on=min(1,q*7)*cl((.95-q)*3.4);if(q<0||on<=0)return;const G=[LC(l),Y+.2,C[2]+1.2];for(let i=0;i<n;i++){const k=(t*2.1+h1(i))%1;if(k>q*3.2)continue;const r=k*1.15,o=[h1(i+9)-.5,h1(i+19)-.5,h1(i+29)-.5];px([mix(src[0],G[0],k)+o[0]*r*1.9,mix(src[1],G[1]+.6,k**.85)+o[1]*r*1.3,mix(src[2],G[2],k)+o[2]*r*2],(k<.16?[1,.72,.3]:k<.5?[1,.3,.03]:[.8,.1,.01]).map(x=>x*.62*on),.34*on,.7+k*2.1)}
   for(let i=0;i<22;i++){const k=(t*1.9+h1(i+40))%1;px([G[0]+(h1(i+50)-.5)*2.4,Y+k*1.9,C[2]-3+h1(i+60)*6.3],[1,.3-.2*k,.03].map(x=>x*.7*on*(1-k)),.3*on*(1-k),1+k)}light([G[0],Y+1.6,C[2]+.6],[1,.45,.12],4.6*on,.05)};
 const strike=(l,w,one)=>{const c=D.c||W;D.fx=='vatra'?fire(l,w,one?60:38):FALL[D.fx]?fall(D.fx,l,w,c):D.fx=='munja'?bolt(l,w,c):D.fx=='siljci'?spike(l,w):D.fx=='duh'||D.fx=='loko'&&l!=a.l[0]?ghost(l,w,[.35,.75,1]):boom(l,w,D.fx=='loko'?[.8,.85,1]:[.8,.75,.7])};
 if(a&&(s=='tel'||s=='atk')){const atk=s=='atk',T=v.tt,c=D.c||W;
  if(a.ty=='staze'){if(!atk)for(let l=0;l<3;l++)a.l.includes(l)?strip(l,RED,.55+.6*p*(.4+.6*u)):strip(l,GRN,.2);const w=atk?T-.22:min(-.22,T-a.T-.22);if(!a.sw)a.l.forEach(l=>strike(l,w,a.l.length<2));
   if(D.fx=='vatra'&&!atk){for(let i=0;i<14;i++){const k=(t*1.6+i/14)%1,o=1-k,an=i*2.4+t;px([src[0]+cos(an)*o*1.7,src[1]+sin(an*1.3)*o*1.5,src[2]+sin(an)*o],[.9*k*u,.42*k*u,.08*k*u],0,.45)}px(src,[1*u,.5*u,.12*u],0,1+u*2.4);light(src,[1,.45,.12],3.4*u,.05)}
   if(D.fx=='loko')for(const x of[-.5,.5]){const q=[LC(a.l[0])+x,src[1]-.4,bt.p[2]+(atk?3+T*9:1.4)];if(!atk||T<.4)px(q,mul3([1,.92,.7],atk?1:u),0,1.6+u)}}
  if(JUMPS.test(a.ty)&&!atk)for(let i=0;i<3;i++)strip(i,[1,.42,.04],.25+.2*p);
  if(a.ty=='skok'&&atk){const k=T/.82,z=C[2]-3.5+4.6*k,al=cl(1-max(0,k-1)*3),H=1.35*(D.hi||1),c2=c.map(x=>mix(x,1,.35));if(al>0){for(let i=0;i<14;i++){const x0=C[0]-4.5+i*9/14,x1=x0+9/14,y=x=>Y+H*(.75+.25*sin(x*3+t*16)),b=z-.9;ft([[x0,Y,z],c,.75*al],[[x1,Y,z],c,.75*al],[[x1,y(x1),z-.25],c,.12*al]);ft([[x0,Y,z],c,.75*al],[[x1,y(x1),z-.25],c,.12*al],[[x0,y(x0),z-.25],c,.12*al]);ft([[x0,Y+.02,z],c,.5*al],[[x1,Y+.02,z],c,.5*al],[[x1,Y+.02,b],c,0]);ft([[x0,Y+.02,z],c,.5*al],[[x1,Y+.02,b],c,0],[[x0,Y+.02,b],c,0])}for(let i=0;i<40;i++)px([C[0]+(h1(i)-.5)*9,Y+.1+abs(sin(t*9+i))*.9*(D.hi||1),z-h1(i+7)*.9],mul3(c2,.38*al),.3*al,.9+h1(i+3)*1.2)}light([C[0],Y+1,z],c2,2.6*al,.06)}
  if(a.ty=='zamah'){const ps=atk?(T-.55)/BSWP:-1.62-.3*u,x=C[0]+a.d*(ps-1)*LX,kk=atk?cl((1.75-T)*5):min(1,u*4);if(kk>0){out.push([part(D.fx),M([x,Y+.62+(atk?0:.5*(1-u)+(calm?0:sin(t*18)*.05*u)),C[2]],0,PI/2,D.fx=='kaz'?0:sin(t*6)*.15,kk)]);light([x,Y+1.4,C[2]+.5],W,3*kk,.06);if(atk)for(let i=0;i<30;i++)px([x-a.d*h1(i)*1.8,Y+.2+h1(i+5)*.8,C[2]-3.4+h1(i+9)*7],mul3(W,.35*kk),.1,.8+h1(i+2))}}
  if(a.ty=='redom'){if(!atk){for(let i=0;i<3;i++)strip(i,[.3,.35,.5],.12);if(a.i>=0){const w=(T-.1-a.i*a.g)/a.g,l=a.l[a.i];if(w<1){const q=w<.72?1:0;strip(l,sat(c),.62*q);px([LC(l),Y+1.4,C[2]-.6],mul3(c,.7*q*(1-w*.5)),0,3.4);light([LC(l),Y+1.6,C[2]],c,3*q,.06)}}}else a.l.forEach((l,i)=>{const w=T-.45-i*a.G;if(w>-.26&&w<0)strip(l,RED,.7);if(w>-.5&&w<.8)strike(l,w)})}
  if(a.ty=='stoj'){const al=atk?cl((2.3-T)*3):u;if(D.fx=='snop'){const x=C[0]+(atk?sin(T*2.6-1.2)*3.6:-4.6),G=[x,Y,C[2]+1.4],Q=q=>[G[0]+cos(q)*1.7,Y,G[2]+sin(q)*1.5];for(let i=0;i<14;i++){const q=i/14*TAU,r=(i+1)/14*TAU;ft([top,c,.3*al],[Q(q),c,.1*al],[Q(r),c,.1*al]);ft([G,c,.6*al],[Q(q),c,.25*al],[Q(r),c,.25*al])}light([x,Y+2.4,C[2]+1.6],c,3.6*al,.06);px(top,mul3(c,al),0,3)}else for(let i=0;i<4;i++){const r=((calm?.3:t*.55)+i/4)%1;ring(C[0],Y+.03,C[2]-3.4,.6+r*8,.5,c,.55*al*(1-r))}
   if(atk&&a.lu&&T<1.5)strip(v.lane,[1,.6,.1],.4*p)}
  if(a.ty=='vetar'){const al=atk?cl(((a.m+.9)*a.G-T)*3):u;strip(a.l[0],RED,(.5+.5*p)*al);if(!calm)for(let i=0;i<46;i++){const k=(h1(i)+t*(1.1+h1(i+5)*.7))%1,x=C[0]+a.d*(-5+10*k),y=Y+.15+h1(i+9)*(D.fx=='zile'?.4:3.4),z=C[2]-3.3+h1(i+13)*6.8,L=a.d*(D.fx=='zile'?.9:1.7),w=sin(k*PI)*.75*al;ft([[x,y,z],c,w],[[x,y+.07,z],c,w],[[x-L,y+.035,z],c,0])}if(D.fx=='zile')out.push([part('siljci'),model([LC(a.l[0]),Y-2.5+2.3*al+(calm?0:sin(t*7)*.12),C[2]],0,1)]);else light([LC(a.l[0]),Y+1.5,C[2]],c,3*al,.06)}}
 /* ono što leti: luk od protivnika do tima */fly=[];if(a&&a.ty=='hvat'&&s=='atk')v.pts.forEach((q,i)=>{const k=cl((v.tt-q.b)/q.l),kk=S.slow&&!q.f?min(.72,k):k,E=[C[0]+q.x*2.7,Y+1.7,C[2]+2.3],P=[mix(src[0],E[0],kk),mix(src[1],E[1],kk)+sin(kk*PI)*1.5,mix(src[2],E[2],kk)];fly[i]=q.s?q.P||P:P;if(!q.s)q.P=P;const d=q.s?v.tt-(q.at||0):0;if(v.tt<q.b)return;if(q.s){if(d<.4)for(let j=0;j<14;j++){const an=j/14*TAU;px([q.P[0]+cos(an)*d*4,q.P[1]+sin(an)*d*4,q.P[2]],mul3(q.s>0?[1,.85,.35]:[1,.2,.1],1-d/.4),0,.7)}return}
  const fx=q.f?'telx':D.fx,z=1+kk*.25;out.push([part(fx),M(P,calm?.5:t*3+i,calm?.3:t*2.2+i*2,0,z)]);px([P[0],P[1],P[2]-.5],q.f?[.8,.05,.02]:[.4,.33,.14],0,2.6);if(!q.f)shade([P[0],Y+.03,P[2]],.6)});
 /* slabe tačke i bes */if(s=='open')v.pts.forEach((p,i)=>{const o=spots[p.k],on=!p.s&&v.tt>=p.b;if(on){const z=calm?1:.8+.2*sin(t*11+i);px([o[0],o[1],o[2]+.35],[.75*z,.62*z,.2*z],0,2.5);px([o[0],o[1],o[2]+.4],[.5,.48,.38],0,1)}});
 if(m.rg>.05){const c=[src[0],C[1]+2.5,bt.p[2]+3.6];light(X.k=='zmaj'?[bt.p[0],bt.p[1]+2.5,bt.p[2]+3.6]:c,X.k=='zmaj'?[1,.13,.02]:W,(X.k=='zmaj'?6.5:4.6)*m.rg*(calm?1:.8+.2*sin(t*13)),.035);if(!calm)for(let i=0;i<60;i++){const k=(t*.6+h1(i))%1,an=h1(i+8)*TAU,f=i%3==0;px([bt.p[0]+cos(an)*(1.7+h1(i+3)*(f?1:4)),(X.k=='zmaj'?bt.p[1]:C[1])-1+k*(f?6.5:10),bt.p[2]-.4+sin(an)*(f?1.2:2.8)],[W[0],W[1]*(1-.3*k),W[2]].map(x=>x*(f?.5:.9)*(1-k)*m.rg),f?.1*(1-k)*m.rg:0,f?1.3+k:.28+.3*h1(i+5))}}
 if(s=='end'&&v.win&&!calm)for(let i=0;i<6;i++){const an=t*2.6+i/6*TAU;px([top[0]+cos(an)*1.7,top[1]+.4+sin(an*2)*.12,top[2]+sin(an)*1.1],[.95,.8,.3],0,.75)}
 /* tim */const go=lx-m.x,run=abs(go)>.12;m.x+=sign(go)*min(abs(go),dt*(calm?60:15));const jy=v.jt>0?sin((1-v.jt/BJUMP)*PI)*(calm?.9:1.75):0,n=v.tm.length,mv=s=='end'?v.win?['cheer','dance','clap','cheer']:['sad']:v.hu>.35?['scare']:run?['walk']:s=='open'||s=='aim'||s=='atk'&&a.ty=='hvat'?['guard','push','guard']:s=='rage'?['scare','guard']:['stand','guard','stand'];room.look=1;
 v.tm.forEach((id,i)=>{const r=n>1?(i/(n-1)-.5):0,x=C[0]+m.x+r*min(2.1,.95*n),z=C[2]+1.5+(n>2&&i%2?-.75:0)+(i%2?.1:0),w0=s=='end'&&v.win||s=='prep'?r*-.5:run?(go>0?PI/2:-PI/2):PI+(x-C[0]>0?.5:-.5)*(x==C[0]?0:1)+r*.5;room.figure(id,calm||a&&a.ty=='stoj'&&s=='atk'?1.2:t*(run?1.9:1)+i*1.3,mv[i%mv.length],model([x,C[1]+.1+jy*(1-.08*i),z],w0,1.42),out)});room.look=0;
 for(let i=0;i<n;i++){const r=n>1?(i/(n-1)-.5):0;shade([C[0]+m.x+r*min(2.1,.95*n),C[1]+.13,C[2]+1.5],.75*(1-.3*min(1,jy)))}
 light([C[0]+m.x,Y+3.4,C[2]+4.2],[1,.84,.6],1.9,.05);if(v.hu>0)light([C[0]+m.x,Y+1.6,C[2]+2.4],[1,.15,.05],4*v.hu,.1)}
return{frame,fit,parts:Object.keys(SHP),part,get rage(){return m.rg},spot:p=>p.pr?fly[p.i]:spots[p.k]}};
