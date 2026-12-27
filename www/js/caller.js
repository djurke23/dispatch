/* Razgovor sa pozivaocem: neki pozivi imaju nekoga na vezi. Imaš dva pitanja, a linija glasa zadrhti kad neko ne govori istinu.
   Talking to the caller: some calls have someone on the line. You get two questions, and the voice line shakes when they are not telling the truth.

   c.tel = {p: ko zove, lie: 0 iskreno, 1 preteruje, 2 šala, q: [postavljena pitanja], out: 1 kad je istina izašla} */
const ASKS=2,CALLER=[
 {id:'c_dara',n:['Dara sa drugog sprata','Dara from the Second Floor'],v:{f:216,o:'sawtooth',q:1.05,len:.09,gap:.085,j:4,g:-1,n:.1,fx:'tel',v:.85},hat:'<path class="h" d="M31 38c0-24 38-24 38 0l3 14-9-9H37l-9 9z"/><circle class="h" cx="50" cy="13" r="9"/>',
  x:['Dobro veče! Ili dobro jutro, zavisi koga pitate. Zovem zbog ovoga ispod mog prozora.','Good evening! Or good morning, depending on who you ask. I’m calling about the thing under my window.']},
 {id:'c_sreten',n:['Čika Sreten','Old Sreten'],v:{f:102,o:'sawtooth',q:.86,len:.16,gap:.15,j:1.5,g:-3,n:.2,fx:'tel',v:1},hat:'<path class="h" d="M27 34q23-18 46 0l9 3-9 2H27z"/><path class="h" d="M38 58q12 8 24 0-3-7-12-5-9-2-12 5z"/>',
  x:['Alo? Je l’ to ona noćna centrala? Dobro je. Sedite, ovo će da potraje.','Hello? Is that the night desk? Good. Sit down, this will take a while.']},
 {id:'c_dete',n:['Tanak glas','A Small Voice'],v:{f:352,o:'triangle',q:1.36,len:.075,gap:.08,j:5,g:2.5,n:.06,fx:'tel',v:1.1},hat:'<path class="h" d="M30 38c2-22 38-22 40 0-14-8-26-8-40 0z"/><circle class="h" cx="24" cy="42" r="8"/><circle class="h" cx="76" cy="42" r="8"/>',
  x:['Halo? Mama spava. Ali ovo stvarno mora neko da vidi.','Hello? Mum’s asleep. But somebody really has to see this.']},
 {id:'c_ilija',n:['Noćni čuvar Ilija','Ilija the Night Guard'],v:{f:88,o:'triangle',q:.8,len:.13,gap:.14,j:.8,g:-1,n:.14,fx:'tel',v:1.6},hat:'<path class="h" d="M26 33q-2-17 24-18 26 1 24 18l6 5H20z"/><rect class="g" x="43" y="20" width="14" height="8" rx="2"/>',
  x:['Centrala, ovde čuvar. Obilazim krug i imam nešto za vas. Nije u opisu mog posla.','Dispatch, night guard here. I’m on my rounds and I’ve got something for you. It isn’t in my job description.']},
 {id:'c_gospa',n:['Gospođa sa maramom','The Lady in the Scarf'],v:{f:188,o:'sawtooth',q:.98,len:.14,gap:.12,j:3,g:-3.5,n:.12,vib:[7,.6],fx:'tel',v:.9},hat:'<path class="h" d="M27 56c-6-48 52-48 46 0l-7 12c4-34-36-34-32 0z"/>',
  x:['Dete moje, ja nikad ne zovem. Ali ovo prelazi svaku meru, a meru sam ja izmislila.','My dear, I never call. But this is beyond all measure, and I’m the one who invented measure.']}];
const callerOf=c=>CALLER[c.tel.p];
/* pitanja: natpis, pa odgovori po istini [iskreno, preteruje, šala]. # zamenjuje opis pomoći koja treba. */
const HELPS=[['ima snage','has strength'],['je brz na nogama','is quick on their feet'],['ume sa rečima','has a way with words'],['zna stare priče','knows the old tales'],['se ne plaši lako','doesn’t scare easily']];
const ASK={
 see:[['Šta tačno vidite?','What exactly do you see?'],['Otkriva tačne brojeve','Reveals the exact numbers'],
  [[['Stojim na prozoru i brojim. Evo, zapišite tačno.','I’m at the window, counting. Here, write this down exactly.'],['Sve mogu da opišem, po redu. Ništa ne izmišljam.','I can describe it all, in order. I’m not making anything up.'],['Vidi se dobro, imam i dvogled. Slušajte.','I can see it well, I even have binoculars. Listen.']],
   [['Užas! Pola ulice! Ma, ceo grad! Ne, ne mogu tačno da kažem.','Horror! Half the street! The whole town! No, I can’t say exactly.'],['Gore ne može! Dobro, možda može, ali jedva.','It couldn’t be worse! All right, it could, but barely.'],['To je veliko kao kuća! Kao dve kuće! Zavisi odakle gledate.','It’s as big as a house! Two houses! Depends where you stand.']],
   [['Vidim, ovaj, dinosaurusa. Malog. Pitaj ga kako se zove. Psst!','I see, um, a dinosaur. A small one. Ask him his name. Shh!'],['Ovde je, čekajte, šta ono beše? Aha. Strašno je.','There’s a, hang on, what was it again? Oh yes. It’s terrible.'],['Radi li vam frižider? Onda trčite za njim!','Is your fridge running? Then you’d better go and catch it!']]]],
 sure:[['Recite još jednom, polako.','Say that again, slowly.'],['Ko ne govori istinu, tu se zbuni','Anyone not telling the truth slips up here'],
  [[['Sve je tako kako je rečeno. Da nije, spavalo bi se ovde odavno.','It’s all just as I said. If it weren’t, we’d be asleep by now.'],['Sto posto. I komšije klimaju glavom.','A hundred percent. The neighbours are nodding too.'],['Naravno! Ko bi zvao u ovo doba bez razloga?','Of course! Who’d call at this hour without a reason?']],
   [['Dobro, dobro. Nije baš ceo grad. Ali jeste neprijatno.','All right, all right. Not the whole town. But it is unpleasant.'],['Možda se malo preteruje. Noć je, sve izgleda veće.','Maybe that was a bit much. It’s night, everything looks bigger.'],['Kad se polako kaže, zvuči mnogo manje.','When you say it slowly, it sounds much smaller.']],
   [['Hi hi hi! Provaljeni smo!','Hee hee hee! We’ve been rumbled!'],['Joj, neko dolazi! Prekidaj, prekidaj!','Uh-oh, someone’s coming! Hang up, hang up!'],['Dobro, nema ničega. Ali baš lepo pričate.','Fine, there’s nothing here. But you do have a lovely voice.']]]],
 near:[['Kakva pomoć vam treba?','What kind of help do you need?'],['Otkriva šta je najvažnije','Reveals what matters most'],
  [[['Ljudi ima, ali ne umeju. Treba neko ko #.','There are people here, but they’re no use. We need someone who #.'],['Tu je ceo ulaz, u papučama. Treba neko ko #.','The whole building is here, in slippers. We need someone who #.']],
   [['Vojska! Vatrogasci! Ili bar neko ko #.','The army! The fire brigade! Or at least someone who #.'],['Svi koje imate! Dobro, dovoljan je i neko ko #.','Everyone you’ve got! All right, someone who # will do.']],
   [['Pošaljite sve! Sa sirenom! I jednu picu!','Send everyone! With the siren! And a pizza!'],['Treba nam neko ko ume da, ovaj, drži merdevine za oblake.','We need someone to, um, hold the ladder for the clouds.']]]],
 calm:[['Ostanite na vezi, stižemo.','Stay on the line, we’re coming.'],['Poziv čeka 14 sekundi duže','The call waits 14 seconds longer'],
  [[['Hvala vam. Kad se neko javi, odmah je lakše. Čekamo.','Thank you. It’s easier once somebody answers. We’ll wait.'],['Dobro. Stavljam vodu za kafu dok stignu.','Good. I’ll put the coffee on until they get here.']],
   [['Čekamo! Ali brzo! Dobro, ne mora baš brzo.','We’ll wait! But hurry! Well, no need to hurry that much.'],['Izdržaćemo! Nekako! Verovatno sasvim lako!','We’ll hold on! Somehow! Probably quite easily!']],
   [['Važi, važi! A dolaze li sa rotacijom?','Okay, okay! Will they have the flashing light on?'],['Čekamo! Mi smo, ovaj, iza ćoška. Uvek iza ćoška.','We’re waiting! We’re, um, round the corner. Always round the corner.']]]]};
/* ko se javlja: tek od treće smene, samo za obične pozive, nikad u dnevnoj. Najviše jedna šala u smeni ili talasu. */
function telFor(k,q){if(daily()||!plain(k)||q.vs||q.echo||q.jam||!G.mode&&G.lvl<3||Math.random()>.42)return null;const r=Math.random(),can2=(G.mode||G.lvl>3)&&G.prank!=G.wave;let lie=r<.48?0:r<.78||!can2?1:2;if(lie==2)G.prank=G.wave;return{p:Math.random()*CALLER.length|0,lie,q:[],out:0}}
const topStats=c=>CALL[c.k].req.map((v,i)=>[v,i]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1]);
function telOpen(){const c=callOf();if(!c?.tel||c.s!='wait')return;prev=[];show({t:'tel',id:c.id,w:0,sh:0,x:callerOf(c).x});if(AC)beep(520,.08)}
function telAsk(k){const c=callOf(),t=c?.tel;if(!t||t.q.includes(k)||t.q.length>=ASKS||t.out)return;typeEnd();t.q.push(k);const l=t.lie,o=topStats(c),h=o.map(i=>HELPS[i]),x=pickR(ASK[k][2][l]).map((s,n)=>s.replace('#',h.map(p=>p[n]).join(n?' and ':' i ')));
 let up='';
 if(k=='see'&&!l){c.seen=1;up=_('Tačni brojevi su sada na listu.','The exact numbers are now on the sheet.')}
 if(k=='near'&&l<2){t.top=o;up=o.map(icon).join(' ')+' '+_('Najvažnije za ovaj poziv.','What matters most for this call.')}
 if(k=='calm'){c.t+=14;c.T=Math.max(c.T,c.t);up=_('Poziv čeka 14 sekundi duže.','The call waits 14 seconds longer.')}
 if(k=='sure'){t.sure=1;if(l){t.out=1;S.tels=(S.tels||0)+1;achieve();buzz('perfect');up=l==1?_('Uhvaćeno preterivanje: ovaj poziv traži manje, -2 na svaku osobinu.','Caught exaggerating: this call needs less, -2 on every stat.'):_('Ovo je šala. Možeš mirno da spustiš slušalicu.','It’s a prank. You can hang up with a clear conscience.')}else up=_('Glas je miran. Ovo je istina.','The voice is steady. This is the truth.')}
 save();show({...V,x,sh:l&&k!='calm'?1:0,up,k})}
/* spuštena slušalica: šala donosi sitniš, a pravi poziv je propušten */
function telHang(){const c=callOf(),t=c?.tel;if(!t)return;const bad=t.lie<2;if(G.prac){G.pm=bad?_('Taj poziv je bio pravi. Gledaj liniju glasa.','That call was real. Watch the voice line.'):_('Tačno, bila je šala!','Right, it was a prank!');return pracDone()}
 drop(c);if(!bad){G.score+=60;G.coins+=8;if(!t.out)S.tels=(S.tels||0)+1;achieve();beep(660,.1);beep(880,.16,.09);toast(_('Šala je prozrena: +8 novčića, a tim je ostao u centrali','Prank spotted: +8 coins, and the team stayed at the desk'))}
 else{jot(0,c.k,[],-1);G.bad++;hitTrust();buzz('miss');beep(150,.4);toast(_('Poziv je bio pravi. Grad to pamti.','That call was real. The town will remember.'))}
 save();close()}
/* tim stigne na mesto gde nema nikoga */
function prankHit(c){for(const i of c.team){hero(i,'back',c.go);mood(i,-8)}drop(c);buzz('miss');beep(330,.15);beep(262,.3,.14);toast(_('Nema nikoga: to je bila šala. Tim se vraća.','Nobody there: it was a prank. The team is coming back.'));if(V.id==c.id&&V.t)close()}
const person=(p,off)=>`<svg class="cll" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" class="b"/><circle cx="50" cy="44" r="40" class="m"/><path class="s" d="M12 100q4-28 38-28t38 28z"/><circle class="s" cx="50" cy="46" r="20"/>${p.hat}${off?'':'<path class="g" d="M72 40q8 0 8 9v12q0 8-9 8l-2-5q5 0 5-5V50q0-4-4-4z"/>'}</svg>`;
function telHTML(){const c=callOf(),t=c.tel,p=callerOf(c),left=t.out?0:ASKS-t.q.length;
 return`<div class="vn tel"><div class="vnp">${person(p)}</div><div class="vnb"><b>${tr(p.n)}</b><small class="where">${tr(CALL[c.k].x[0])}, ${tr(LOC[CALL[c.k].loc][2])}</small><svg class="wv ${V.sh?'bad':''}" viewBox="0 0 300 50" preserveAspectRatio="none" role="img" aria-label="${V.sh?_('Glas drhti','The voice is shaking'):_('Glas je miran','The voice is steady')}"><path d="${wave2(V.w,V.sh,1)}"/></svg><p data-ty="${p.id}">${tr(V.x)}</p>${V.up?`<p class="up">${V.up}</p>`:''}
 <div class="vna opts">${left?`<small class="lft">${left==2?_('Imaš dva pitanja','You have two questions'):_('Još jedno pitanje','One more question')}</small>${Object.keys(ASK).filter(k=>!t.q.includes(k)&&!(k=='see'&&(c.seen||S.known.includes(c.k)))).map(k=>`<button class="btn" data-ask="${k}">${tr(ASK[k][0])}<br><small>${tr(ASK[k][1])}</small></button>`).join('')}`:''}
 <div class="row">${t.q.length&&!(t.sure&&t.lie<2)?B('hang','Spusti slušalicu','Hang up',t.out&&t.lie==2?'go':''):''}<button class="btn ${left||t.out&&t.lie==2?'':'go'}" data-a="telback">${_('Nazad na list','Back to the sheet')}</button></div></div></div></div>`}
/* mirna ili nazubljena linija glasa */
const jag=n=>{const s=Math.sin(n*127.1)*43758.5;return(s-Math.floor(s))*2-1};
function wave2(w,bad,a){let d='';for(let i=0;i<=60;i++){const e=Math.sin(i/60*Math.PI),y=25+e*a*(bad?jag(i+Math.floor(w*9)*61)*17:Math.sin(i*.42+w*7)*11+Math.sin(i*.19-w*4)*5);d+=(i?'L':'M')+i*5+' '+y.toFixed(1)}return d}
function telTick(dt){V.w+=dt;if(calm)return;V.a=(V.a??1)+((typing?1:.22)-(V.a??1))*Math.min(1,dt*7);const e=ov.querySelector('.wv path');if(e)e.setAttribute('d',wave2(V.w,V.sh,V.a))}
/* red na listu poziva */
const telRow=c=>{const t=c.tel;if(!t)return'';const n=ASKS-t.q.length;return`<div class="tlr">${t.out||t.top||t.sure?`<small class="soft ${t.lie==2&&t.out?'':'ok'}">${t.out?t.lie==1?_('Preterivanje je priznato: -2 na svaku osobinu.','They admitted exaggerating: -2 on every stat.'):_('Šala. Nema potrebe da iko ide.','A prank. Nobody needs to go.'):(t.sure?_('Glas je bio miran. ','The voice was steady. '):'')+(t.top?_('Najvažnije: ','Most important: ')+t.top.map(i=>icon(i)+' '+tr(STAT[i])).join(', '):'')}</small>`:''}${t.out&&t.lie==2?B('hang','Spusti slušalicu','Hang up','go'):t.out||!n?'':`<button class="btn askb" data-a="tel"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M3 4h18v12H10l-5 5v-5H3z"/></svg><span>${_('Pitaj pozivaoca','Question the caller')}<small>${n==2?_('Imaš dva pitanja','You have two questions'):_('Još jedno pitanje','One more question')}</small></span></button>`}</div>`};
for(const p of CALLER)VOICE[p.id]=p.v;
