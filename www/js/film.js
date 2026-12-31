/* Filmske scene: kratki kadrovi u 3D gradu sa titlovima i ponekim brzim pritiskom.
   Film scenes: short shots in the 3D town with captions and the odd quick press.

   Film: {n naziv, town, wx vreme, tod doba noći (0 sumrak, 1 zora), foe, s:[kadrovi]}
   Kadar: d najkraće trajanje; at mesto ('@' je prostor ispred zgrade); c [ugao, nagib, širina, visina] od i c1 do;
   w ko govori (prazno je pripovedač), x tekst; men [[lik, pokret, x, z, do x, do z, okret]]; b=1 protivnik je tu, a 'atk' ili 'hit' je potez;
   van [mesto, od, do]; fl munje; sh potres; snd zvuk; q brz pritisak; ok i no zamenjuju tekst prema ishodu pritiska; T veliki naslov. */
const FOLK=[['f0','walk',-3.4,1.2,-.95,.6],['f3','walk',3.2,2,.9,1.4]],PANIC=[['f0','scare',-1.6,1.4,-3.6,3],['f3','scare',1.6,1.8,3.8,3.2],['f2','scare',.2,2.4,.9,4.4]];
/* dolazak velikog protivnika: mesto, on sam, brz pritisak, ime preko ekrana */
const arrive=(k,at,o,a,b,q,ok,no)=>({n:FOE[k].n,foe:k,...o,s:[
 {d:3.2,at:'@'+at,c:[.45,.16,3.6,1.5],c1:[.2,.2,3.2,1.6],men:FOLK,x:a,snd:'wind'},
 {d:3.4,at,b:1,c:[-.4,.12,o.r||8,o.h||3.4],c1:[.05,.2,(o.r||8)*1.12,(o.h||3.4)+.6],men:PANIC.map(m=>[m[0],'scare',m[2],m[3]+3,m[4],m[5]+4]),x:b,sh:.8,snd:'boom'},
 {d:2.4,at:o.z?at:'@'+at,b:1,c:[.1,.28,o.z||4.6,1.6],c1:[-.1,.3,(o.z||4.6)*.92,1.6],men:PANIC.map(m=>[m[0],'scare',m[2],m[3]]),q,sh:.3,snd:'tick'},
 {d:3,at:o.z?at:'@'+at,b:1,a:'atk',c:[-.2,.3,o.z||5,1.7],c1:[.1,.26,(o.z||5)*1.08,1.9],men:PANIC,ok,no,snd:'boom'},
 {d:2.6,at,b:1,c:[.2,.14,(o.r||8)*1.15,(o.h||3.4)+.8],c1:[-.12,.18,(o.r||8)*.95,(o.h||3.4)+.4],T:FOE[k].n,sh:.6,snd:'hit'}]});
/* odlazak: poslednji kadar protivnika, pa tim */
const leave=(k,at,o,x,y)=>({n:o.n,foe:k,...o,end:1,s:[
 {d:2.8,at,b:1,a:'hit',c:[.3,.16,o.r||8,o.h||3.4],c1:[.05,.2,(o.r||8)*1.1,(o.h||3.4)+.3],x,snd:'hit'},
 {d:3.6,at:'@'+at,c:[-.35,.2,3.9,1.3],c1:[.1,.16,3.3,1.2],crew:'win',x:y,snd:'win'}]});
const FILM={
 uvod:{n:['Grad pod oblakom','A Town Under a Cloud'],tod:0,s:[
  {d:4.4,at:[480,360],c:[.75,.24,34,3],c1:[.35,.34,25,3],x:['Tmurovac. Svetla se pale prerano, a gase kad ih se neko seti.','Gloomford. The lights come on too early and go out when someone remembers them.'],snd:'wind'},
  {d:4,at:'sat',c:[-.3,.08,5,6],c1:[.12,.05,4,8.6],x:['Sat na kuli ima dvanaest brojeva. Za sada.','The clock on the tower has twelve numbers. For now.'],snd:'bell'},
  {d:4.2,at:'@suma',c:[.5,.16,4.2,1.4],c1:[.15,.13,3.4,1.3],men:[['spook','walk',-3,.4,1.4,.8],['doll','walk',-4,1.4,.2,1.6]],x:['Noću izađu oni kojih danju nema ni u jednom papiru.','At night, those who appear in no paperwork come out.'],snd:'owl'},
  {d:4.4,at:'@hq',c:[-.5,.18,4.4,1.3],c1:[-.05,.14,3.6,1.3],men:[['todorac','stand',-1.35,.5],['promaja','stand',-.5,.2],['roga','stand',.35,.4],['ajvar','bow',1.2,.7]],x:['Zato grad ima noćnu centralu. I zato od večeras ima i tebe.','That is why the town has a night desk. And from tonight, it has you.'],snd:'wind'},
  {d:3.4,at:[500,350],c:[0,.5,12,2],c1:[.1,.62,22,1],T:['Odd Hours','Odd Hours'],snd:'ring'}]},
 zmaj:arrive('zmaj','toplana',{},['Toplana. Radnici se žale da je noćas pretoplo.','The heating plant. The workers complain that it is too warm tonight.'],['Dimnjak je upravo zevnuo.','The chimney has just yawned.'],['Skloni radnike!','Clear the workers!'],['Svi su izašli. Jedan se vratio po sendvič, pa opet izašao.','Everyone is out. One went back for a sandwich, then came out again.'],['Razbežali su se sami, na sve strane.','They scattered on their own, in every direction.']),
 ala:arrive('ala','vetrenjaca',{fl:1,r:8.5},['Vetrenjača se okreće, a vetra nema.','The windmill is turning, and there is no wind.'],['Onda je oblak otvorio oči.','Then the cloud opened its eyes.'],['Svi sa brda!','Everyone off the hill!'],['Brdo je prazno. Ala je malo uvređena.','The hill is empty. The Ala is slightly offended.'],['Nekome je odletela kapa. Kapa još leti.','Somebody lost a hat. The hat is still flying.']),
 voz:arrive('voz','stanica',{wx:'sneg',h:2.6},['Stanica. Kroz Tmurovac ne prolazi pruga. Nikad nije.','The station. No railway runs through Gloomford. None ever has.'],['Voz je ipak stigao, i to na vreme.','The train came anyway, and on time.'],['Dalje od ivice!','Stand back!'],['Peron je prazan. Kondukter je razočaran.','The platform is empty. The conductor is disappointed.'],['Dvoje je već pitalo za mesto do prozora.','Two people have already asked for a window seat.']),
 sat:arrive('sat','sat',{wx:'magla',r:9.5,h:7},['Deset do jedan. Pa pet do tri. Pa opet deset do jedan.','Ten to one. Then five to three. Then ten to one again.'],['Iz sata se nagnula Ponoć, da vidi ko gleda.','Midnight leaned out of the clock to see who was looking.'],['Drži kazaljku!','Hold the hand!'],['Kazaljka je stala. Na trenutak.','The hand stopped. For a moment.'],['Grad je izgubio sedam minuta. Niko ne zna kojih.','The town lost seven minutes. Nobody knows which.']),
 obrad:arrive('obrad','stanica',{wx:'eho'},['Telefon na stanici zvoni. Neko se javlja pre nas.','The phone at the station is ringing. Someone answers before we do.'],['Zove centrala koje nema ni na jednom planu.','The call is from an exchange that is on no map.'],['Prekini vezu!','Cut the line!'],['Linija je ćutala tri sekunde. Dovoljno da uhvatimo signal.','The line went quiet for three seconds. Enough to catch the signal.'],['Glas je rekao: molim, sačekajte. I grad je čekao.','The voice said: please hold. And the town held.']),
 kara:arrive('kara','suma',{wx:'magla',r:7},['Čuvar šume trči već treći sat. Kaže da nije radi zdravlja.','The forest warden has been running for three hours. He says it is not for his health.'],['Na leđima mu se neko smeje.','Someone on his back is laughing.'],['Skreni je u žbun!','Into the bushes!'],['Čuvar je skrenuo u žbun. Ona je aplaudirala.','The warden swerved into a bush. She applauded.'],['Naterala ga je na još jedan krug.','She made him run one more lap.']),
 kvar:arrive('kvar','soliteri',{r:9,h:4},['Soliteri trepću. Svi prozori, u istom ritmu.','The tower blocks are blinking. Every window, in the same rhythm.'],['Mašina je ustala. Dr Kvar nije zaboravila.','The machine stood up. Dr Breakdown has not forgotten.'],['Isključi osigurače!','Pull the fuses!'],['Pola naselja je u mraku, ali bezbedno.','Half the block is in the dark, but safe.'],['Svi liftovi su otišli u prizemlje i odbijaju da se vrate.','Every lift has gone to the ground floor and refuses to come back.']),
 rak:arrive('rak','sidra',{town:1,wx:'jugo',r:9,h:4.4},['Polje sidara. Svetionik je jutros bio na drugom mestu.','The field of anchors. This morning the lighthouse was somewhere else.'],['Kula se nije pomerila. Pomerio se onaj ispod nje.','The tower did not move. The one underneath it did.'],['Svi sa dna!','Everyone off the seabed!'],['Svi su se popeli na rivu. More ih je pratilo, učtivo.','Everyone climbed up to the seafront. The sea followed, politely.'],['Jedan ribar je ostao da pita za kiriju.','One fisherman stayed to ask about the rent.']),
 sedma:arrive('sedma','jama',{town:1,lamp:1,r:10,h:4,z:7},['Modra jama. Na ivici stoje bicikli, složeni po veličini.','The Blue Hole. On its edge stand bicycles, sorted by size.'],['Onda je jama otvorila oko.','Then the hole opened an eye.'],['Skloni ljude od ivice!','Get people off the edge!'],['Svi su se odmakli. Oko je klimnulo, koliko oko može.','Everyone stepped back. The eye nodded, as far as an eye can.'],['Dvoje je već uzelo broj i selo da čeka.','Two people had already taken a number and sat down to wait.']),
 ovan:arrive('ovan','katun',{town:2,r:11,h:5,z:7},['Katun. Sneg na padini je ležao mirno celu zimu.','The shepherds’ huts. The snow on the slope had lain still all winter.'],['Onda je padina ustala.','Then the slope stood up.'],['Sklanjaj stado!','Move the flock!'],['Ovce su prešle potok u redu, po dve. Jedna se vratila da ga pozdravi.','The sheep crossed the stream in line, two by two. One went back to say hello to him.'],['Ovce su se razbežale. Čobani su bili brži.','The sheep scattered. The shepherds were faster.']),
 ovan2:leave('ovan','greben',{n:['Laka glava','A Weight Off'],town:2,r:12,h:5,lean:0},['Nosač je podigao glavu. Prvi put nije zadrhtao.','The Bearer lifted his head. For the first time, he didn’t tremble.'],['Iznad planine se nebo zakačilo pravo, kao da je oduvek tako.','Above the mountain the sky settled straight, as if it had always been that way.']),
 kuca:arrive('kuca','krtice',{town:3,r:10.5,h:4,z:7},['Krtičja pošta. Pisma su stajala mirno, svako u svojoj rupi.','The Mole Post. The letters were standing quietly, each in its own hole.'],['Onda je zid pokucao.','Then the wall knocked.'],['Izvedi krtice!','Get the moles out!'],['Izašle su u redu, po broju smene. Poslednja je zaključala, iz navike.','They came out in order, by shift number. The last one locked up, out of habit.'],['Razbežale su se u trideset tunela. Sve su izašle kod pekare.','They scattered into thirty tunnels. Every one of them came out at the bakery.']),
 kuca2:leave('kuca','okno',{n:['Odgovor','The Answer'],town:3,r:10.5,h:4},['Kucalo je spustio šapu. Slušao je, celim telom.','The Knocker lowered his paw. He was listening with his whole body.'],['Odozgo su stigla tri kucaja. Pa pauza. Pa smeh, prvo jedan, pa svi.','From above came three knocks. Then a pause. Then laughter, first one voice, then all of them.']),
 zmaj2:leave('zmaj','toplana',{n:['Topla zima','A Warm Winter']},['Zmaj je obećao da će grejati do aprila.','The dragon has promised to heat the town until April.'],['Račun stiže na njegovo ime.','The bill will be in his name.']),
 ala2:leave('ala','tvrdjava',{n:['Pravi čvor','The Right Knot'],r:9,tod:.95},['Čvor drži. Ala priznaje da je zagonetka bila dobra.','The knot holds. The Ala admits it was a good riddle.'],['Kapa je pala na zemlju tek ujutru.','The hat did not come down until morning.']),
 voz2:leave('voz','rudnik',{n:['Poslednja stanica','Last Stop'],wx:'sneg',h:2.6},['Voz je ušao u brdo, polako, bez ijednog tunela.','The train went into the hill, slowly, without any tunnel.'],['Mašinovođa je mahnuo. Svi su mahnuli nazad.','The driver waved. Everyone waved back.']),
 sat2:leave('sat','sat',{n:['Svanulo je','Daybreak'],r:9.5,h:7,tod:1.1},['Ponoć je čula svoje ime i pomerila se u stranu.','Midnight heard her name and stepped aside.'],['Jutro je ušlo kao da kasni na posao.','Morning walked in as if it were late for work.']),
 obrad2:leave('obrad','sat',{n:['Spuštena slušalica','The Receiver Goes Down'],wx:'eho',tod:1},['Sve linije su utihnule odjednom.','Every line went quiet at once.'],['Obrad je prvi put posle toliko godina pogledao na svoj sat.','For the first time in all those years, Obrad looked at his own watch.']),
 kara2:leave('kara','crkva',{n:['Petao kasni','The Rooster Is Late'],r:7.5,tod:1.1},['Petao je zapevao, sa malim zakašnjenjem.','The rooster crowed, a little late.'],['Ona stoji na zemlji i tvrdi da to nije ništa posebno.','She is standing on the ground and says it is nothing special.']),
 kvar2:leave('kvar','toplana',{n:['Izvinjenje','An Apology'],r:9,h:4},['Mašina je sela. Vrata su se otvorila iznutra.','The machine sat down. The door opened from the inside.'],['Izvinjenje je primljeno, uz tri primedbe.','The apology was accepted, with three remarks.']),
 svadja:{n:['Ko je pojeo pitu','Who Ate the Pie'],wx:'sneg',tod:.1,if:()=>!S.gone.roga&&!S.gone.todorac&&!S.gone.promaja,s:[
  {d:3.4,at:'@hq',c:[.4,.16,3.4,1.2],c1:[.15,.14,2.8,1.2],men:[['roga','argue',-.8,.6,-.8,.6,1.5],['todorac','argue',.8,.6,.8,.6,-1.5],['promaja','look',1.7,-.6,1.7,-.6,-1]],w:'roga',x:['Pita je bila za posle smene. Cela.','The pie was for after the shift. The whole pie.'],snd:'wind'},
  {d:3.4,at:'@hq',c:[-.5,.12,2.4,1.3],c1:[-.3,.12,2.1,1.3],men:[['roga','argue',-.8,.6,-.8,.6,1.5],['todorac','sad',.8,.6,.8,.6,-1.5]],w:'todorac',x:['Mislio sam da je uzorak.','I thought it was a sample.']},
  {d:2.4,at:'@hq',c:[.1,.2,3,1.2],c1:[0,.2,2.7,1.2],men:[['roga','argue',-.8,.6,-.8,.6,1.5],['todorac','scare',.8,.6,.8,.6,-1.5],['promaja','blow',1.8,0,1.8,0,-1.1]],q:['Stani između!','Step in!'],snd:'tick'},
  {d:3.6,at:'@hq',c:[-.2,.18,3.4,1.2],c1:[.1,.16,3,1.2],men:[['roga','talk',-.8,.6,-.8,.6,.5],['todorac','bow',.8,.6,.8,.6,-.5],['promaja','cheer',1.75,0]],w:'promaja',ok:['Našao sam drugu pitu! Bila je u kombiju. Ne pitajte otkad.','I found another pie! It was in the van. Don’t ask since when.'],no:['Oduvao sam ostatak. Sada nema ni pite ni svađe.','I blew the rest away. Now there is no pie and no quarrel.'],snd:'win'}]},
 vuk:{n:['Pun mesec','Full Moon'],tod:.4,s:[
  {d:3.4,at:'@hq',c:[.5,.14,2.6,1.3],c1:[.2,.12,2,1.4],men:[['vule','sad',0,.6]],w:'vule',x:['Izvinite. Samo malo. Kravata mi je odjednom tesna.','Excuse me. One moment. My tie is suddenly tight.'],snd:'wind'},
  {d:2.8,at:'@hq',c:[-.3,.1,1.9,1.4],c1:[-.1,.08,1.5,1.5],men:[['vule','scare',0,.6]],fl:2,sh:.5,x:['Mesec je izašao iza dimnjaka.','The moon came out from behind the chimney.'],snd:'boom'},
  {d:3.4,at:'@hq',c:[.2,.02,2.9,1.9],c1:[-.15,.02,2.5,2],men:[['zver','scream',0,.6]],fl:2,sh:1,T:['Zver','The Beast'],snd:'howl'},
  {d:3.4,at:'@hq',c:[-.4,.16,3.6,1.5],c1:[-.1,.15,3.2,1.5],men:[['zver','maul',0,.8],['promaja','scare',-2,.2],['roga','clap',1.9,.1]],w:'roga',x:['Dobar je. Samo mu ne diraj leđa.','He’s all right. Just don’t touch his back.'],snd:'win'}]},
 odlazi:{n:['Cedulja i osigurač','A Note and a Fuse'],wx:'magla',tod:.05,s:[
  {d:4,at:'@hq',c:[.5,.18,4,1.3],c1:[.2,.2,4.6,1.3],men:[['kvar','walk',-.6,.4,3.8,2.6]],x:['Kofer joj je škripao kroz ceo dvorište.','Her case creaked all the way across the yard.'],snd:'wind'},
  {d:4,at:'@stanica',c:[-.4,.14,3.6,1.3],c1:[-.1,.12,3,1.3],men:[['kvar','stand',0,.6]],x:['Poslednji autobus je čekao nju, a ne red vožnje.','The last bus waited for her, not for the timetable.'],snd:'bell'}]},
 besna:{n:['Rasveta zna','The Lights Know'],wx:'struja',tod:.1,s:[
  {d:3.6,at:'@hq',c:[.4,.16,3.2,1.3],c1:[.1,.14,2.6,1.4],men:[['kvar','argue',0,.6]],w:'kvar',x:['Rekla sam vam tri puta. Četvrti put ćete čuti preko rasvete.','I told you three times. The fourth time you will hear it through the street lights.'],snd:'wind'},
  {d:3.8,at:'soliteri',c:[-.3,.12,10,5],c1:[.1,.1,9,6],fl:2,x:['Naselje je trepnulo. Pa još jednom, u ritmu njenih koraka.','The tower blocks blinked. Then again, in time with her steps.'],snd:'boom'}]},
 eho:{n:['Noć posle zore','The Night After Dawn'],wx:'eho',tod:.3,s:[
  {d:4.2,at:[480,380],c:[.5,.4,24,3],c1:[.2,.3,17,3],x:['Svanulo je. A onda je, bez ikakvog reda, opet pala noć.','Dawn came. And then, quite out of order, it was night again.'],snd:'wind'},
  {d:4,at:'sat',c:[.3,.05,4.4,6.6],c1:[-.1,.04,3.6,8],sh:.4,x:['Sat je otkucao dvanaest. Pa još jednom.','The clock struck twelve. And then once more.'],snd:'bell'},
  {d:2.8,at:'sat',c:[-.1,.2,9,5],c1:[.1,.26,13,4],T:['Trinaesti sat','The Thirteenth Hour'],snd:'hit'}]},
 selo:{n:['Ispod reke','Under the River'],wx:'sneg',tod:.2,if:()=>!S.gone.moruna,s:[
  {d:4,at:'@reka',c:[.5,.16,4,1.2],c1:[.2,.12,3,1.2],men:[['moruna','sad',0,.4]],x:['Moruna je došla prva i nije rekla ni reč.','Moruna came first and did not say a word.'],snd:'wind'},
  {d:4.2,at:'@reka',c:[-.4,.12,2.6,1.3],c1:[-.15,.1,2.1,1.4],men:[['moruna','spell',0,.4]],w:'moruna',x:['Čuješ li? Crkveno zvono. A crkve nema već sedamdeset godina.','Do you hear it? A church bell. There has been no church for seventy years.'],snd:'bell'}]},
 more:{n:['Put na more','The Road to the Sea'],town:1,tod:.3,s:[
  {d:4.4,at:[560,380],c:[.7,.26,32,3],c1:[.35,.32,23,2],van:['riva',.05,.6],x:['Suvi Zaton. Nekad je imao more, i to na dohvat ruke.','Dry Cove. It used to have a sea, within arm’s reach.'],snd:'wind'},
  {d:4.2,at:'lanterna',c:[-.4,.1,7,4],c1:[0,.12,6,4.6],x:['More je otišlo na pet minuta. Pre tri dana.','The sea stepped out for five minutes. Three days ago.'],snd:'owl'},
  {d:4,at:'@riva',c:[.4,.16,4.4,1.3],c1:[.05,.14,3.7,1.3],crew:'wave',van:['riva',.9,1],x:['Dobro. Bar ima gde da se parkira.','Good. At least there is room to park.'],snd:'win'}]},
 planina:{n:['Put na planinu','The Road up the Mountain'],town:2,tod:.25,s:[
  {d:4.4,at:[520,360],c:[.6,.2,36,5],c1:[.3,.26,25,4],van:['banja',.05,.6],x:['Krivo Nebo. Poslednje mesto pre oblaka, i prvo posle njih.','Crooked Sky. The last place before the clouds, and the first one after them.'],snd:'wind'},
  {d:4.2,at:'zvezdarnica',c:[-.5,.02,8,4],c1:[-.1,.04,6.6,5],x:['Zvezde su bile tu, sve. Samo malo ulevo.','The stars were all there. Just slightly to the left.'],snd:'owl'},
  {d:4,at:'@dom',c:[.4,.16,4.4,1.3],c1:[.05,.14,3.7,1.3],crew:'wave',van:['dom',.9,1],x:['Ne naginji se. Ti stojiš pravo.','Don’t lean. You are the one standing straight.'],snd:'win'}]},
 k_pravonebo:{n:['Pravo nebo','A Straight Sky'],town:2,foe:'ovan',tod:1.15,lean:0,s:[
  {d:4.4,at:'greben',b:1,c:[-.3,.1,15,5],c1:[.1,.13,13,5.6],x:['Rog je uvezan. Sajla škripi, ali nebo ne.','The horn is splinted. The cable creaks, but the sky doesn’t.'],snd:'bell'},
  {d:4,at:'@dom',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'win',x:['Sunce je izašlo tačno tamo gde piše u kalendaru.','The sun came up exactly where the calendar says it should.'],snd:'win'}]},
 k_penzija:{n:['Prva smena neba','First Shift under the Sky'],town:2,ram:1,tod:1.15,lean:0,s:[
  {d:4.4,at:'katun',c:[-.4,.12,10,3],c1:[0,.15,8.5,3.2],x:['Nosač je legao. Sneg je bio mekši nego što je pamtio.','The Bearer lay down. The snow was softer than he remembered.'],snd:'bell'},
  {d:4,at:'@greben',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'raise',x:['Prva četvorka je podigla ruke. Nebo je bilo lakše nego što su mislili.','The first four raised their hands. The sky was lighter than they expected.'],snd:'win'}]},
 k_prolece:{n:['Proleće, na vreme','Spring, Right on Time'],town:2,tod:1.2,lean:0,s:[
  {d:4.4,at:'jezero',c:[-.5,.14,11,2],c1:[-.1,.17,8.5,2.2],x:['Led na jezeru je pukao uz jedan dug, zadovoljan uzdah.','The ice on the lake cracked with one long, contented sigh.'],snd:'wind'},
  {d:4,at:'@zicara',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'wave',x:['Mahali su joj svi. Neki obema rukama.','Everyone waved to her. Some with both hands.'],snd:'win'}]},
 koren:arrive('koren','zile',{town:3,r:12.5,h:4.6,z:8},['Najveći koren u Varoši. Svi prolaze pored njega, i niko ga ne gleda.','The biggest root in Underlow. Everyone walks past it, and nobody looks.'],['Onda je koren otvorio oči.','Then the root opened its eyes.'],['Skloni ljude sa trga!','Clear the square!'],['Razišli su se tiho, na prstima. Niko nije hteo da ga probudi još više.','They left quietly, on tiptoe. Nobody wanted to wake him any further.'],['Prašina je pala na sve podjednako. On je prošaptao: „Izvinite.“','The dust fell on everyone equally. He whispered: “Sorry.”']),
 koren2:leave('koren','zile',{n:['Jedan uzdah','One Sigh'],town:3,r:12.5,h:4.6},['Poslednji prst se otvorio. Četiri grada su zadržala dah.','The last finger opened. Four towns held their breath.'],['I ništa nije palo.','And nothing fell.']),
 k_teret:{n:['Svako po malo','A Little Each'],town:3,foe:'koren',tod:.5,s:[
  {d:4.4,at:'zile',b:1,c:[.1,.1,13,4.2],c1:[.26,.12,11.6,4.3],men:[['f0','raise',-1.6,5.6],['f3','raise',.2,6],['f1','raise',1.8,5.5]],x:['Došli su iz sva četiri grada. Svako je uzeo deo, koliko može da ponese do kuće.','They came from all four towns. Everyone took a share, as much as they could carry home.'],snd:'hit'},
  {d:4.2,at:'@zile',c:[.45,.16,3.6,1.3],c1:[.12,.14,2.8,1.3],men:[['radoje','cheer',0,.6],['ljiljak','bow',-1.3,.2],['rovko','wave',1.3,.3]],w:'ljiljak',x:['Laku noć, gospodine. Dalje znamo tekst.','Good night, sir. We know our lines from here.'],snd:'win'}]},
 k_smene4:{n:['Raspored na zidu','The Rota on the Wall'],town:3,foe:'koren',tod:.5,s:[
  {d:4.4,at:'zile',b:1,c:[.5,.12,14,4.6],c1:[.2,.14,12.6,4.7],x:['Raspored je visio na korenu, sa četiri pečata. Prvi put je pisalo i njegovo ime: slobodan.','The rota hung on the root, stamped four times. For the first time it had his name on it too: day off.'],snd:'bell'},
  {d:4,at:'@zile',c:[.5,.18,4.6,1.4],c1:[.1,.15,3.6,1.4],crew:'wave',x:['Zaspao je pre nego što su stigli do utorka.','He was asleep before they got to Tuesday.'],snd:'win'}]},
 k_vrata:{n:['Čovek sa kašikom','The Man with the Spoon'],town:3,foe:'kuca',tod:.5,s:[
  {d:4.4,at:'okno',b:1,c:[.08,.1,11,3.4],c1:[.24,.12,9.8,3.6],men:[['radoje','raise',2.2,5.2]],w:'radoje',x:['Dobro veče. Izvini što kasnim. Preselili smo se.','Good evening. Sorry I’m late. We moved house.'],snd:'knock'},
  {d:4.2,at:'@okno',c:[.45,.16,3.4,1.3],c1:[.12,.14,2.7,1.3],men:[['radoje','cheer',0,.6],['luca','look',-1.3,.2],['rovko','wave',1.3,.3]],x:['Kucali su do jutra. Niko nije tražio da prestanu.','They knocked until morning. Nobody asked them to stop.'],snd:'win'}]},
 k_linija:{n:['Lokal broj tri','Extension Three'],town:3,foe:'kuca',tod:.5,s:[
  {d:4.4,at:'okno',b:1,c:[.5,.12,12,3.9],c1:[.2,.14,11,4],x:['Slušalica velika kao kazan. Prvi put u životu ne mora da se saginje.','A receiver the size of a cauldron. For the first time in his life he doesn’t have to stoop.'],snd:'bell'},
  {d:4,at:'@krtice',c:[.5,.18,4.6,1.4],c1:[.1,.15,3.6,1.4],crew:'wave',x:['Na tabli u centrali trepnula je lampica, skroz dole. Tri puta.','On the switchboard a little lamp flickered, right at the bottom. Three times.'],snd:'win'}]},
 varos:{n:['Liftom nadole','The Lift Down'],town:3,tod:.3,s:[
  {d:4.4,at:'okno',c:[.5,.2,12,5],c1:[.2,.18,9,3.6],x:['Lift ide jedanaest minuta. Posle desetog prestaneš da gledaš na sat.','The lift takes eleven minutes. After the tenth you stop looking at your watch.'],snd:'wind'},
  {d:4.4,at:[505,335],c:[-.6,.34,40,3],c1:[-.2,.4,30,2],x:['Donja Varoš. Sve što je Tmurovac ikad izgubio, uredno složeno.','Underlow. Everything Gloomford ever lost, neatly put away.'],snd:'owl'},
  {d:4,at:'@krtice',c:[.4,.16,4.2,1.3],c1:[.05,.14,3.4,1.3],men:[['rovko','bow',0,.6]],w:'rovko',x:['Dobro došli. Pazite na glavu, mi već trista godina ne pazimo.','Welcome. Mind your heads. We haven’t, for three hundred years.'],snd:'win'}]},
 k_zajedno:{n:['Trinaest kolona','Thirteen Columns'],tod:1.15,s:[
  {d:4,at:'@hq',c:[.5,.12,3.4,1.3],c1:[.15,.12,2.8,1.4],men:[['radoje','talk',0,.4]],w:'radoje',x:['Prva noć je moja. Ne raspravljam se, već sam upisao.','The first night is mine. No arguing, I have already written it down.'],snd:'tick'},
  {d:4.2,at:'@hq',c:[.6,.2,6,1.4],c1:[.1,.16,4.6,1.4],crew:'win',x:['Raspored ima trinaest kolona. Nijedna nije prazna.','The rota has thirteen columns. None of them is empty.'],snd:'win'},
  {d:4,at:'sat',c:[-.3,.05,5,6],c1:[.05,.05,4.4,7.6],x:['Otkucalo je trinaest. Javili su se na prvo zvono.','It struck thirteen. They answered on the first ring.'],snd:'bell'},
  {d:4.2,at:[480,360],c:[.1,.34,20,3],c1:[.4,.22,34,4],T:['Trinaesta smena','The Thirteenth Shift'],snd:'win'}]},
 k_jutro:{n:['Prvo pravo jutro','The First Real Morning'],tod:1.2,s:[
  {d:3.8,at:'@sat',c:[.5,.1,4,1.6],c1:[.2,.12,3.2,1.5],men:[['mrak','look',-.6,.5],['kvar','fix',.7,.4]],x:['Vrata su se zatvorila bez škripe. Katanac je škljocnuo jednom.','The door closed without a creak. The padlock clicked once.'],snd:'knock'},
  {d:4,at:'sat',c:[-.3,.06,5,6],c1:[.05,.05,4.2,8],x:['Kazaljka je preskočila trinaest i nije se okrenula.','The hand skipped thirteen and did not look back.'],snd:'bell'},
  {d:4,at:'@pijaca',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'wave',x:['Pijaca se otvorila u šest. Ne u trinaest do šest.','The market opened at six. Not at thirteen to six.'],snd:'win'},
  {d:4.2,at:[480,360],c:[.1,.3,20,3],c1:[.4,.22,34,4],x:['Grad se probudio na vreme. Niko nije znao šta da radi sa tim.','The town woke up on time. Nobody knew what to do about it.'],snd:'win'}]},
 k_tisina:{n:['Ugašeno svetlo','Lights Out'],tod:1.05,wx:'magla',s:[
  {d:3.8,at:'sat',c:[.3,.05,4.4,7],c1:[.1,.05,5,6.4],x:['Sat je zaključan. Iznutra je neko kucnuo, pa odustao.','The hour is locked. Somebody inside knocked, then gave up.'],snd:'knock'},
  {d:4,at:'@hq',c:[.4,.18,4.6,1.3],c1:[.1,.2,6,1.4],men:[['radoje','sad',0,.6]],x:['Radoje je zaključao centralu. Pa se vratio da proveri telefon.','Radoje locked the office. Then he went back to check the phone.'],snd:'knock'},
  {d:3.8,at:'@pijaca',c:[-.4,.2,5.4,1.6],c1:[-.1,.22,6.6,1.8],x:['Svako je otišao svojom ulicom. Ulice su to jedva primetile.','Everybody went home by their own street. The streets hardly noticed.'],snd:'tick'},
  {d:3.8,at:[480,360],c:[.1,.3,18,3],c1:[.3,.24,32,4],x:['Niko nije zvao. Bilo je baš tiho.','Nobody called. It was very quiet.']}]},
 k_stolica:{n:['Svetlo na kuli','A Light in the Tower'],tod:.5,wx:'eho',s:[
  {d:3.8,at:'@sat',c:[.3,.12,4.6,1.5],c1:[.1,.1,3.6,1.6],crew:'sad',x:['Ispratili su te do vrata kojih nema na brojčaniku.','They walked you to the door that isn’t on any dial.'],snd:'bell'},
  {d:4,at:[480,360],c:[.3,.3,30,3],c1:[.1,.34,18,3],x:['Grad je zaspao prvi put bez straha.','For the first time, the town fell asleep without fear.']},
  {d:4.2,at:'sat',c:[-.2,.06,5,6],c1:[.05,.04,3.4,8],x:['Na vrhu kule svetlo više niko ne gasi. Tu se neko javlja.','At the top of the tower nobody turns the light off any more. Somebody answers there.'],snd:'ring'},
  {d:4,at:'@sat',c:[-.5,.12,4.4,1.5],c1:[-.15,.12,3.6,1.5],crew:'wave',T:['Molim, sačekajte','Please Hold'],snd:'win'}]},
 k_olupina:{n:['Kula na steni','The Tower on Its Rock'],town:1,tod:1.15,tower:1,s:[
  {d:4,at:'lanterna',c:[-.4,.12,9,4.6],c1:[0,.14,8,5],x:['Kula je opet na svojoj steni. Skoro pravo.','The tower is back on its rock. Almost straight.'],snd:'bell'},
  {d:4,at:'@riva',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'win',x:['More se vratilo, tiho, kao neko ko je zaboravio ključeve.','The sea came back, quietly, like someone who had forgotten their keys.'],snd:'win'}]},
 k_salter:{n:['Osmi šalter radi','Counter Eight Is Open'],town:1,lamp:1,foe:'sedma',tod:1.15,s:[
  {d:4.4,at:'posta',b:1,c:[-.35,.14,14,4],c1:[.05,.17,12.5,4.4],x:['Na vratima pošte piše: od osam do dva, i po potrebi noću.','The sign on the post office says: eight till two, and at night if needed.'],snd:'bell'},
  {d:4,at:'@posta',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'wave',x:['Osma je sela na prvi šalter, Sedma na osmi. Između njih je red.','Octavia sat down at the first counter, Septima at the eighth. Between them, a queue.'],snd:'win'}]},
 k_plima:{n:['Prva pošta','First Post'],town:1,lamp:1,tod:1.15,s:[
  {d:4,at:'posta',c:[-.4,.14,10,4],c1:[0,.16,8.5,4.2],x:['Voda je došla do praga, ostavila jedno pismo i povukla se.','The water came up to the doorstep, left one letter and withdrew.'],snd:'bell'},
  {d:4,at:'@posta',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'win',x:['Pismo je bilo suvo. Osma ga je otvorila istog jutra.','The letter was dry. Octavia opened it that same morning.'],snd:'win'}]},
 k_setac:{n:['Svetlo koje ide u susret','A Light That Comes to Meet You'],town:1,foe:'rak',tod:1.15,s:[
  {d:4.4,at:'lanterna',b:1,c:[-.3,.12,13,4.6],c1:[.1,.16,12,5],x:['Svetlo ide obalom. Brodovi idu za njim.','The light walks along the shore. The ships follow it.'],snd:'bell'},
  {d:4,at:'@riva',c:[.5,.18,5,1.4],c1:[.1,.15,4,1.4],crew:'wave',x:['Na karti sada piše: svetionik, uglavnom ovde.','The chart now says: lighthouse, mostly here.'],snd:'win'}]}};
/* kada koja scena ide pre smene, a kad odu svi koji u njoj glume, preskače se */
const FILMAT={0:'uvod',4:'svadja',10:'eho',13:'selo',15:'more',[HILL]:'planina',[DNO]:'varos'};
const beforeShift=l=>l==9&&S.kv?S.kv==1?'odlazi':'besna':FILMAT[l];

/* ---------- puštanje ---------- */
const filmOn=()=>!!(W3?.ok&&W3.film&&S.movie);
const newFilm=k=>filmOn()&&FILM[k]&&!S.film[k]&&(!FILM[k].if||FILM[k].if());
/* then(ok) se zove na kraju; ok je true ako je brz pritisak uspeo, null ako ga nije bilo */
function playFilm(k,then,x={}){if(!x.again&&!newFilm(k))return then(null);S.film[k]=1;save();show({t:'film',k,i:0,u:0,ok:null,then,wx:FILM[k].wx||'',...x});shotIn()}
const shotOf=()=>FILM[V.k].s[V.i],shotTx=()=>{const s=shotOf();return V.ok?s.ok||s.x:s.no||s.x};
const SND={knock:()=>kucni(.6),wind:()=>sfx('wind',.45,0,1.1),boom:()=>{sfx('thunder',.7);sfx('thud',.6);buzz('shock')},hit:()=>[147,196,294,392].forEach((f,n)=>beep(f,.7,n*.05)),bell:()=>{beep(330,1.8);beep(494,1.4,.02);beep(330,1.8,1.1)},owl:()=>{beep(392,.28);beep(349,.5,.4)},tick:()=>[0,.25,.5,.75,1].forEach((t,n)=>beep(700+n*40,.05,t)),howl:()=>howlNow(),ring:()=>{ring();buzz('ring')},win:()=>[392,494,587,784].forEach((f,n)=>beep(f,.3,n*.1))};
/* tiha podloga ispod kadra */
function pad(){if(!AC||S.nomusic)return;const r=[73.4,82.4,65.4,87.3][V.i%4]*(FILM[V.k].tod>.9?1.5:1),t=AC.currentTime+.02;try{[1,1.5,2,2.4].forEach((q,i)=>note(r*q,3.6,t+i*.09,.05-i*.008,'triangle'))}catch(e){}}
function shotIn(){const s=shotOf();V.cut=1;V.u=0;V.q=s.q?{t:0,r:null}:null;pad();{const f=FILM[V.k].foe,big=f&&s.b&&s.snd=='boom';f=='kuca'&&big&&!s.a?kucni(.8):SND[s.snd]?.();if(big||f&&s.a)cry(f,s.a=='hit'?.3:.45,f=='kuca'&&big&&!s.a?1.5:.35)}if(s.sh&&!calm)W3.shake(s.sh);if(s.a)W3.beast?.(s.a=='hit'?'hit':'atk',1);if(s.fl)buzz('tap')}
function shotNext(){if(V.t!='film')return;if(V.q&&V.q.r==null)return;if(V.i+1>=FILM[V.k].s.length)return filmEnd();V.i++;show();shotIn()}
function filmEnd(){if(V.t!='film')return;typeEnd();const f=V.then,ok=V.ok;V={t:''};f(ok)}
/* krug se skuplja; dobro je kad se poklopi sa dugmetom. Bez vremenskog ograničenja svaki pritisak uspeva. */
const QT=1.7,ringAt=t=>2.6-1.6*Math.min(1.25,t/QT);
function qte(){const q=V.q;if(!q||q.r!=null)return;q.r=S.slow||Math.abs(ringAt(q.t)-1)<.27?1:0;V.ok=!!q.r;V.qn=(V.qn||0)+1;buzz(q.r?'perfect':'miss');q.r?(beep(660,.12),beep(990,.25,.09)):beep(150,.35);V.u=0;const b=ov.querySelector('.qte');b?.classList.add(q.r?'hit':'miss');if(b)b.lastChild.textContent=q.r?_('Uspelo!','Got it!'):_('Zakasnelo','Missed')}
function filmTick(dt){const s=shotOf();V.u+=dt;const q=V.q;
 if(q&&q.r==null){if(V.u<.5)return;q.t+=dt;if(S.slow&&q.t>QT)q.t=0;const e=ov.querySelector('.qte i');if(e)e.style.transform=`scale(${ringAt(q.t).toFixed(3)})`;if(q.t>QT*1.22)qte();return}
 if(q){if(V.u>.75)shotNext();return}
 const x=shotTx(),d=Math.max(s.d||3,x?tr(x).length/17+1.1:0);if(V.u>d&&!typing&&!((S.slow||calm)&&x))shotNext()}
/* kadar za world.js */
const ez=t=>t*t*(3-2*t);
function filmScene(dt){const F=FILM[V.k],s=shotOf(),x=shotTx(),d=Math.max(s.d||3,x?tr(x).length/17+1.1:0),u=calm?1:Math.min(1,V.u/d),e=ez(u),c=s.c.map((v,i)=>v+((s.c1||s.c)[i]-v)*e),men=[...s.men||[]],tall=innerHeight>innerWidth;
 if(s.crew){const who=(V.crew||defCrew(F)).slice(0,tall?5:8);who.forEach((i,j)=>men.push([i,s.crew,(j-(who.length-1)/2)*(tall?.95:1.15),.5+j%2*.7]))}
 W3.go(F.town||0);const at=W3.film(s.at),foe=F.foe&&(s.b||F.end&&V.i==0)?{k:F.foe,loc:s.at.replace?.('@','')}:null,fl=s.fl&&!calm?Math.max(0,Math.sin(V.u*9)*Math.sin(V.u*3.7)-.55)*(s.fl>1?2.6:2):0;
 const figs=men.map(([id,md,x0,z0,x1=x0,z1=z0,r])=>{const go=x1!=x0||z1!=z0,X=x0+(x1-x0)*u,Z=z0+(z1-z0)*u,dir=r??(go&&u<1?Math.atan2(x1-x0,z1-z0):0);return[id,go&&u>=1&&md=='walk'?'stand':md,at[0]+X,at[2]+Z,dir]});
 W3.frame(dt,{ram:F.ram,mem:s.at[0]=='@'?null:memScene(),film:{cam:{x:at[0],y:at[1]+c[3],z:at[2],a:c[0],p:c[1],r:c[2]},figs,flash:fl,cut:V.cut,clear:Array.isArray(s.at)?0:s.at=='@hq'?-1:s.at[0]=='@'?1.2:4.6},rect:{x:0,y:0,w:innerWidth,h:innerHeight},calm,calls:[],jobs:[],beast:foe,tower:F.lamp?lampOn():F.tower,vans:s.van?[{loc:s.van[0],q:s.van[1]+(s.van[2]-s.van[1])*u,park:s.van[2]>=.98&&u>.9}]:[],wx:F.wx||'',lean:F.lean??.7,tod:F.tod??.35,min:F.tod>.9?330:1420});V.cut=0}
const defCrew=F=>F.town?[...riders(F.town==1),...F.town==1&&swims(1)?['moruna']:[],...F.tod>1?SEAIDS.slice(0,F.town==1?3:Math.max(4,S.sea)):[]]:crew();
const filmHTML=()=>{const s=shotOf(),x=shotTx();return`<div class="film" data-a="filmtap"><i class="fb"></i><button class="btn ghost fsk" data-a="filmskip">${_('Preskoči','Skip')}</button>${s.T?`<h2 class="fti">${tr(s.T)}</h2>`:''}${s.q?`<button class="qte" data-a="qte"><i></i><b>${tr(s.q)}</b><small>${_('Pritisni kad se krug poklopi','Press when the ring lines up')}</small></button>`:''}<div class="fb lo">${x&&!s.q?`${s.w?`<b>${snm(s.w)}</b>`:''}<p data-ty="${s.w||'film'}">${tr(x)}</p>`:''}</div></div>`};
/* album: filmovi koji su viđeni mogu da se puste ponovo */
const filmList=()=>kinoDoor();
const FVIEW={film:filmHTML,tel:()=>telHTML()};
