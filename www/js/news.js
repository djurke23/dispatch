// Jutarnje novine: tekstovi, slaganje broja iz onoga što se te noći desilo i slika za deljenje
// The morning paper: texts, building an issue out of the night that just happened, and the picture to share
const NEWS={
 mast:[['Tmurovački glasnik','The Gloomford Herald'],['Zatonski svetionik','The Dry Cove Beacon'],['Planinski odjek','The Mountain Echo'],['Podzemni glas','The Underground Voice']],
 sub:[['Izlazi kad se kafa skuva','Printed as soon as the coffee is ready'],['Izlazi sa plimom','Out with the tide'],['Izlazi dvaput, drugi put tiše','Printed twice, the second time quietly'],['Izlazi u mraku, čita se prstima','Printed in the dark, read by touch']],
 price:[['Cena: jedno jaje','Price: one egg'],['Cena: po dogovoru','Price: negotiable'],['Besplatno za duhove','Free for ghosts'],['Cena: dva novčića','Price: two coins'],['Cena: lepa reč','Price: a kind word']],
 /* uvodnik zavisi od poverenja grada, od 0 do 5 sijalica */
 mood:[['Građani traže novog dežurnog, novi telefon i novu noć, tim redom.','Citizens demand a new dispatcher, a new phone and a new night, in that order.'],
  ['Još jedna ovakva noć i redakcija se seli u podrum.','One more night like this and the editors are moving to the basement.'],
  ['Grad je zabrinut, ali kulturno.','The town is worried, but politely so.'],
  ['Raspoloženje u gradu je promenljivo, uz povremeno gunđanje.','The mood in town is changeable, with scattered grumbling.'],
  ['Građani su zadovoljni, što ih i same iznenađuje.','Citizens are satisfied, which surprises even them.'],
  ['Grad je spavao kao top. Topa se niko nije setio da pita.','The town slept like a log. Nobody thought to ask the log.']],
 win:[['Komšije tvrde da su sve videle, a zatim da nisu ništa.','Neighbours claim they saw everything, and then that they saw nothing.'],['Naš fotograf je zakasnio, pa objavljujemo sliku iz arhive.','Our photographer was late, so we are running a picture from the archive.'],['Zahvalnice se ostavljaju u kafani, kod šanka.','Thank-you notes may be left at the tavern, by the bar.'],['Grad je odahnuo i odmah nastavio da ogovara.','The town breathed out and went straight back to gossiping.'],['Stručnjaci kažu da ovako nešto nisu videli, ali da su to rekli i prošli put.','Experts say they have never seen anything like it, though they said that last time too.'],['Radoje iz centrale javlja da je sve prošlo kako treba. Kafa je takođe prošla.','Radoje from the switchboard reports that all went well. The coffee went too.'],['Policija nije zvana, jer niko nije hteo da objašnjava.','The police were not called, as nobody wanted to do the explaining.']],
 bad:[['Nadležni su sve porekli, uključujući i nadležnost.','The authorities denied everything, including their authority.'],['Šteta se procenjuje. Procenitelj se takođe procenjuje.','The damage is being assessed. So is the assessor.'],['Redakcija ne krivi nikoga, ali vodi spisak.','The editors blame nobody, but they are keeping a list.'],['Očevici su razočarani, ali su doneli semenke.','Witnesses are disappointed, but they did bring snacks.'],['Dežurna služba moli za strpljenje i, po mogućstvu, za kafu.','The night desk asks for patience and, if possible, coffee.'],['Očekuje se nastavak.','A sequel is expected.']],
 miss:[['Telefon je zvonio dok nije promukao.','The phone rang itself hoarse.'],['Poziv je ostao bez odgovora, a pozivalac bez strpljenja.','The call went without an answer, and the caller without patience.'],['Čitalac koji je zvao kaže da je na kraju razgovarao sa čekaonicom.','The reader who called says that in the end he chatted with the hold music.'],['Dežurni telefon je, po svoj prilici, bio pod jastukom.','The night phone was, in all likelihood, under a pillow.']],
 quiet:[['Noćas se niko nije posvađao. Redakcija je sumnjičava.','Nobody quarrelled last night. The editors are suspicious.'],['Iz noćne službe nema tračeva. Molimo zaposlene da se potrude.','No gossip from the night desk. We ask the staff to make an effort.'],['Radoje je juče skuvao dobru kafu. Komisija ispituje kako.','Radoje made a good coffee yesterday. A committee is looking into it.']],
 wx:[['Prognoza: noć, zatim dan.','Forecast: night, followed by day.'],['Prognoza: magla do kolena, optimizam do pasa.','Forecast: fog up to the knees, optimism up to the waist.'],['Prognoza: vedro, osim kod komšije.','Forecast: clear, except next door.'],['Prognoza: vetar umeren, osim kad Kapetan Promaja kine.','Forecast: moderate wind, unless Captain Draft sneezes.'],['Prognoza: moguće žabe. Ponesite kišobran i strpljenje.','Forecast: possible frogs. Bring an umbrella and patience.'],['Prognoza: oblak nad vetrenjačom je običan. Provereno je.','Forecast: the cloud over the windmill is an ordinary one. We checked.'],['Prognoza: rosa, zatim Rosa. Dolazi tetka.','Forecast: dew, then Aunt Dew. She is visiting.']],
 seawx:[['Prognoza: more dolazi u uobičajeno vreme. Obujte se.','Forecast: the sea arrives at the usual time. Wear boots.'],['Prognoza: jugo, i svi su zbog toga malo uvređeni.','Forecast: south wind, and everyone is slightly offended by it.'],['Prognoza: talasi do gležnja, priče do kolena.','Forecast: ankle-high waves, knee-deep stories.']],
 hillwx:[['Prognoza: sneg, ukoso.','Forecast: snow, at an angle.'],['Prognoza: vedro, ali nisko. Pazite na glavu.','Forecast: clear, but low. Mind your head.'],['Prognoza: zvezdani padavinski sistem. Ponesite kofu.','Forecast: scattered stars, some heavy. Bring a bucket.']],
 deepwx:[['Prognoza: mrak, sa jednim zrakom popodne.','Forecast: dark, with one ray in the afternoon.'],['Prognoza: kaplje. Uvek kaplje.','Forecast: dripping. It’s always dripping.'],['Prognoza: spore u vazduhu, smeh po kućama.','Forecast: spores in the air, laughter indoors.']],
 deepads:[
  [0,'Čarapa, prugasta, traži drugu. Šara nije važna.','Sock, striped, seeks another. Pattern unimportant.'],
  [0,'Izdajem sobu sa pogledom. Pogled je na zid, ali zid je lep.','Room with a view to let. The view is of a wall, but it’s a nice wall.'],
  [0,'Krtičja pošta traži poštara. Vid nije uslov.','The Mole Post is hiring. Eyesight not required.'],
  [0,'Menjam želju iz 1987. za nešto praktično.','Will swap a wish from 1987 for something practical.'],
  [0,'Časovi pevanja u kristalnoj dvorani. Naočare ostavite kod kuće.','Singing lessons in the crystal hall. Leave your glasses at home.']],
 hillads:[
  [0,'Prodajem libelu. Radi, samo se planina ne slaže.','Spirit level for sale. Works fine, the mountain just disagrees.'],
  [0,'Nađena zvezda, mala, u levoj cipeli. Vlasnik neka se javi pre mraka.','Found: one small star, in a left shoe. Owner please call before dark.'],
  [0,'Odjek daje časove govora. Časove govora.','Echo gives elocution lessons. Lessons.'],
  [0,'Menjam sobu sa pogledom na dolinu za sobu sa ravnim podom.','Will swap a room with a valley view for a room with a level floor.'],
  [0,'Skakač traži cimera. Ozbiljan, odsutan.','Ski jumper seeks flatmate. Serious, mostly away.']],
 /* mali oglasi; prvi član, ako postoji, je uslov */
 ads:[
  [0,'Prodajem ormar. Nalazi se između četvrtog i petog sprata. Kupac sam nosi.','Wardrobe for sale. Located between floors four and five. Buyer collects.'],
  [0,'Nađena senka, uredna, sluša. Vlasnik neka se javi po mraku.','Shadow found, tidy, obedient. Owner please call after dark.'],
  [0,'Tražim cimera. Može i duh, samo da ne pomera nameštaj.','Flatmate wanted. Ghosts welcome, as long as they leave the furniture alone.'],
  [0,'Držim časove ćutanja. Prvi čas besplatan, ostali se podrazumevaju.','Lessons in silence. First one free, the rest are understood.'],
  [0,'Menjam godišnja doba. Dajem dve jeseni za jedno pristojno leto.','Swapping seasons. Two autumns for one decent summer.'],
  [0,'Izgubljen glas, poslednji put viđen na svadbi. Nalazaču čaj sa medom.','Voice lost, last seen at a wedding. Finder gets tea with honey.'],
  [0,'Popravljam satove. Preporuka: donesite ih juče.','Clocks repaired. Tip: bring them in yesterday.'],
  [0,'Prodajem maglu na metar. Za veće količine zovite pre jutra.','Fog for sale by the metre. For larger amounts, call before morning.'],
  [0,'Kupujem stare tajne. Nove ne primam, sve već znam.','Buying old secrets. No new ones, I already know them all.'],
  [0,'Povoljno: jedna čizma od sedam milja. Traži se drugi neko sa istim problemom.','Bargain: one seven-league boot. Looking for someone with the same problem.'],
  [0,'Mlinar traži pomoćnika. Uslov: da ne sanja na poslu.','Miller seeks assistant. Must not dream on the job.'],
  [0,'Obaveštavam komšiluk da je urlanje bilo opravdano. Našao sam pasoš.','To the neighbours: the howling was justified. I found my passport.'],
  [0,'Učim papagaja da ćuti. Papagaj uči mene.','Teaching my parrot to be quiet. The parrot is teaching me.'],
  [0,'Izdajem sobu sa pogledom na trinaesti sprat. Zgrada ima deset.','Room to let with a view of the thirteenth floor. The building has ten.'],
  [0,'Prodajem kišobran, malo korišćen, jednom poleteo.','Umbrella for sale, lightly used, flew once.'],
  [0,'Hor traži basa. Bas neka se javi iz istog zida.','Choir seeks bass. Applicants should call from the same wall.'],
  [0,'Čuvam decu, mačke i manje zmajeve. Preporuke samo od dece.','I look after children, cats and smaller dragons. References from the children only.'],
  [0,'Onome ko mi je vratio merdevine: nisu moje. Ali hvala.','To whoever returned my ladder: it isn’t mine. But thank you.'],
  [()=>S.solved.koza,'Koza obaveštava mušterije da paprika opet ima normalnu cenu. Privremeno.','The goat informs customers that peppers are back to a normal price. For now.'],
  [()=>S.solved.vodenjak,'Vodenjak prima burek svakog prvog u mesecu. Sa sirom.','The river spirit accepts burek on the first of the month. Cheese, please.'],
  [()=>S.solved.kazan,'Poklanjam pasulj. Doneti kantu, burence ili kamion.','Free beans. Bring a bucket, a barrel or a truck.'],
  [()=>S.solved.vuk||S.flags.vuk>0,'Frizerski salon „Pun mesec“ prima samo uz najavu i umereno zavijanje.','Full Moon hair salon, by appointment only. Moderate howling accepted.'],
  [()=>S.solved.zmaj3,'Prodajem kotao, jednom iznajmljen zmaju. Greje i dalje.','Boiler for sale, one previous dragon. Still warm.'],
  [()=>S.solved.voz1,'Izgubljen kofer u vozu kojeg nema. Unutra je sendvič kojeg takođe više nema.','Suitcase lost on a train that isn’t there. Contained a sandwich that isn’t there any more either.'],
  [()=>shopOn(),'Trafika na pijaci: sve što vam ne treba, a želećete. Svraka.','The market kiosk: everything you don’t need and are about to want. The Magpie.'],
  [()=>S.cat>1,'Mačka iz centrale traži sekretaricu. Mora da ume da otvara konzerve.','The switchboard cat seeks a secretary. Must be able to open tins.'],
  [()=>S.gone.kvar==null,'Dr Kvar ispravlja sve što nije pokvarila. Popust za ostalo.','Dr Breakdown repairs anything she didn’t break. Discount on the rest.'],
  [()=>S.gone.roga==null,'Baba Roga plete po meri. Za rogove se dogovoriti.','Baba Roga knits to measure. Horns by arrangement.'],
  [()=>S.gone.ajvar==null,'Grof Ajvar poziva na veče poezije. Beli luk ostaviti u garderobi.','Count Ajvar invites you to an evening of poetry. Garlic to be left in the cloakroom.']],
 seaads:[
  [0,'Iznajmljujem čamac, trenutno na travi. Pogled prelep, vožnja mirna.','Boat for hire, currently on grass. Lovely view, very smooth ride.'],
  [0,'Našao sam poruku u boci. Pisalo je „vrati bocu“. Čija je?','I found a message in a bottle. It said “return the bottle”. Whose is it?'],
  [0,'Galeb traži posao. Iskustvo: ribarnica, dve sezone, bez znanja vlasnika.','Seagull seeks work. Experience: fishmonger’s, two seasons, without the owner’s knowledge.'],
  [0,'Prodajem mrežu. Rupe su besplatne.','Net for sale. The holes come free.'],
  [0,'Nona kuva za desetoro. Ima vas troje. Dođite gladni.','Nona cooks for ten. There are three of you. Come hungry.'],
  [0,'Menjam kuću sa pogledom na more za kuću sa morem.','Will swap house with a sea view for a house with a sea.']]};

/* prva rečenica ide u naslov, ostatak u tekst; „1804.“ nije kraj rečenice */
const twoOf=s=>{const m=/^(.*?[^\d\s][.!?])\s+(.+)$/s.exec(s);return m?[m[1],m[2]]:[s,'']},duo=(p,f)=>p.map(f),joinP=(...a)=>[0,1].map(l=>a.filter(p=>p&&p[l]).map(p=>p[l]).join(' '));
const headOf=p=>duo(p,s=>twoOf(s)[0].replace(/\.$/,'')),restOf=p=>duo(p,s=>twoOf(s)[1]),caseOf=k=>duo(CALL[k].x[0],s=>s.replace(/, (prvi|drugi|treći|poslednji) deo$|, (part (one|two|three)|final part)$/,''));
const nameP=i=>[0,1].map(l=>(HERO[i].s||HERO[i].n)[l]),namesP=t=>[t.map(i=>nameP(i)[0]).join(', ').replace(/, ([^,]*)$/,' i $1'),t.map(i=>nameP(i)[1]).join(', ').replace(/, ([^,]*)$/,' and $1')];
/* ceo broj, sve na oba jezika, pa može da se promeni jezik dok je otvoren */
function makePaper(win){const sea=world(),r=rng(S.issue+'/'+G.mode+G.lvl+G.score),one=a=>a[r()*a.length|0],seenK={},rep=[];
 /* isti poziv dvaput, ili isti protivnik iz delova: ostaje samo poslednja vest */
 for(const x of[...(G.rep||[])].reverse()){const id=foeOf(x.k)||x.k;if(!seenK[id]){seenK[id]=1;rep.push(x)}}
 const val=x=>(BOSS.test(x.k)?100:own(x.k)?70:0)+CALL[x.k].n*10+(x.w>0?win?12:0:win?6:60)+r()*8;
 rep.forEach(x=>x.v=val(x));rep.sort((a,b)=>b.v-a.v);
 const quip={1:shuffle(NEWS.win,r),0:shuffle(NEWS.bad,r),'-1':shuffle(NEWS.miss,r)},say=w=>quip[w].length>1?quip[w].pop():quip[w][0];
 const item=(x,lead)=>{const C=CALL[x.k],t=caseOf(x.k),o=C.x[x.w>0?2:3],team=x.t.length?joinP(['Na terenu:','On the scene:'],duo(namesP(x.t),s=>s+'.')):null;
  return{kick:own(x.k)?['Lična priča','A personal story']:LOC[C.loc][2],bad:x.w<1,head:x.w<0?[`Niko nije stigao: ${t[0]}`,`Nobody came: ${t[1]}`]:headOf(o),
   body:x.w<0?joinP(say(-1),o):joinP(lead?duo(t,s=>/[.!?]$/.test(s)?s:s+'.'):null,lead?headDot(C.x[1]):null,restOf(o),team,lead||!restOf(o)[0]?say(x.w):null)}},headDot=p=>duo(p,s=>twoOf(s)[0]);
 const L=rep[0],P={sea,no:S.issue,win,day:G.mode==1?['Beskrajna noć','Endless Night']:G.cu?G.cu.n:G.mode==2?['Dnevna smena','Daily Shift']:G.mode==3?['Krizna noć','Crisis Night']:LEVEL[G.lvl].n,price:one(NEWS.price),ok:G.ok,bad:G.bad};
 P.lead=L?item(L,1):{kick:LOC.pijaca[2],head:['Noćas se nije desilo ništa','Nothing happened last night'],body:['Redakcija je zbunjena i objavljuje ovu vest velikim slovima.','The editors are baffled and are printing this news in capitals.']};
 const f=L&&PIC(L.k),who=L&&L.t.length?L.t[0]:null;P.img=f||(who?who+'-full':'radoje-full');P.cap=f?caseOf(L.k):who?nameP(who):['Radoje, dežurna centrala','Radoje, night desk'];
 P.items=rep.slice(1,5).map(x=>item(x));
 /* tračevi */
 const g=[];for(const x of rep){for(const d of duosOf(x.t))g.push([d[2]>0?5:9,joinP(duo(namesP([d[0],d[1]]),(s,l)=>(l?d[2]>0?'Pair of the night: ':'Trouble in the van: ':d[2]>0?'Par noći: ':'Svađa u kombiju: ')+s+'.'),d[3])]);
  if(x.hurt)g.push([7,duo(nameP(x.hurt),(s,l)=>l?`Bandage of the night: ${s}. Cakes may be left at the switchboard.`:`Zavoj noći: ${s}. Kolači se ostavljaju u centrali.`)]);if(x.cold)g.push([6,duo(nameP(x.cold),(s,l)=>l?`Sneezing after a ride with Captain Draft: ${s}. The culprit keeps blowing.`:`Posle vožnje sa Promajom kija: ${s}. Krivac duva dalje.`)]);
  if(x.ace)g.push([8,['Tri savršena udarca u jednom obračunu. Publika je tražila bis, protivnik nije.','Three perfect strikes in one showdown. The crowd wanted an encore. The foe did not.']])}
 if(G.memo?.length){const k=G.memo.at(-1);g.push([6,[`Novi spomenik: ${LOC[CALL[k].loc][2][0]}, „${caseOf(k)[0]}“. Otkrivanje je prošlo bez govora, na opšte zadovoljstvo.`,`New monument: ${LOC[CALL[k].loc][2][1]}, “${caseOf(k)[1]}”. It was unveiled without a speech, to general satisfaction.`]])}
 for(const i of G.team){if(G.h[i].mood<30)g.push([6,duo(nameP(i),(s,l)=>l?`${s} is giving no statements. Rest is recommended.`:`${s} ne daje izjave. Preporučuje se odmor.`)]);if(G.pw?.[i])g.push([4,duo(nameP(i),(s,l)=>l?`Witnesses can talk of nothing else: ${s}, “${MASTER[i][0][1]}”.`:`Očevici pričaju samo o jednom: ${s}, „${MASTER[i][0][0]}“.`)])}
 P.talk=shuffle(g,r).sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1]);if(!P.talk.length)P.talk=[one(NEWS.quiet)];
 P.desk=G.did?{head:EVT[G.did.k].n,body:headDot(G.did.r)}:null;
 P.trust=clamp(G.trust,0,5);P.mood=NEWS.mood[clamp(G.trust,0,5)];P.wx=one([NEWS.wx,NEWS.seawx,NEWS.hillwx,NEWS.deepwx][sea]);
 P.ads=shuffle((sea?[...sea==W4?NEWS.deepads:sea>1?NEWS.hillads:NEWS.seaads,...NEWS.ads.slice(0,8)]:NEWS.ads).filter(a=>!a[0]||a[0]()),r).slice(0,3).map(a=>[a[1],a[2]]);return P}

/* ---------- prikaz ---------- */
const newsHTML=P=>`<div class="np ${V.old?'old':''}"><header><small><span>${_('Broj','No.')} ${P.no}</span><span>${tr(P.day)}</span><span>${tr(P.price)}</span></small><h1>${tr(NEWS.mast[P.sea])}</h1><small class="c">${tr(NEWS.sub[P.sea])}</small></header>
 <article class="ld"><figure><img src="img/${P.img}.webp" alt=""><figcaption>${tr(P.cap)}</figcaption></figure><div><small class="k">${tr(P.lead.kick)}</small><h2>${tr(P.lead.head)}</h2><p>${tr(P.lead.body)}</p><blockquote>${tr(P.mood)}<span class="pips" role="img" aria-label="${P.trust}/5">${[1,2,3,4,5].map(k=>`<i class="${k<=P.trust?'on':''}"></i>`).join('')}</span></blockquote></div></article>
 ${P.items.length?`<div class="cols">${P.items.map((x,i)=>`<article ${i?'data-nc="4"':''}><small class="k">${tr(x.kick)}</small><h3>${tr(x.head)}</h3><p>${tr(x.body)}</p></article>`).join('')}</div>`:''}
 <div class="cols low"><section><h4>${_('Među nama','Between Us')}</h4>${P.talk.map((t,i)=>`<p ${i?'data-nc="3"':''}>${tr(t)}</p>`).join('')}${P.desk?`<p data-nc="5"><b>${tr(P.desk.head)}.</b> ${tr(P.desk.body)}</p>`:''}</section><section data-nc="2"><h4>${_('Vreme','Weather')}</h4><p>${tr(P.wx)}</p></section><section class="ads"><h4>${_('Mali oglasi','Classifieds')}</h4>${P.ads.map((t,i)=>`<p ${i?'data-nc="1"':'data-nc="6"'}>${tr(t)}</p>`).join('')}</section></div></div>`;
/* cele novine staju na ekran: prvo sitnija slova, pa ispadaju najmanje važne vesti (cele ostaju na slici za deljenje) */
function fitNews(){const w=ov.querySelector('.npw'),n=w?.querySelector?.('.np');if(!n?.style?.setProperty||!window.getComputedStyle)return;const z=parseFloat(getComputedStyle(n).getPropertyValue('--z'))||1,s=getComputedStyle(w),H=w.parentElement.clientHeight-parseFloat(s.paddingTop)-parseFloat(s.paddingBottom),ok=()=>n.offsetHeight+w.lastElementChild.offsetHeight<=H+1;for(const k of[1.08,1,.94,.88,.84]){n.style.setProperty('--z',z*k);n.style.setProperty('--np',k);if(ok())return}
 for(const e of[...n.querySelectorAll('[data-nc]')].sort((a,b)=>a.dataset.nc-b.dataset.nc)){const s=e.closest('section');e.remove();if(s&&s.isConnected&&!s.querySelector('p'))s.remove();if(ok())return}}

/* ---------- slika za deljenje ----------
   Crta se unapred, da deljenje odmah krene: telefon traži da ga pokrene dodir. */
let shot=null;
async function drawNews(P){const W=1080,H=1500,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),ink='#1e1711',red='#9c2d1a',M=54;
 await Promise.all(['700 90px "Zilla Slab"','700 30px "Courier Prime"'].map(f=>document.fonts?.load(f,'Aačćšžđ')));
 const g=x.createRadialGradient(W*.3,0,50,W*.4,H*.4,H);g.addColorStop(0,'#f6ebcf');g.addColorStop(1,'#dcc898');x.fillStyle=g;x.fillRect(0,0,W,H);
 /* tekst u stubac: vraća gde je stao; previše dug tekst se završava sa tri tačke */
 const text=(s,X,Y,w,font,lh,o={})=>{x.font=font;x.fillStyle=o.c||ink;x.textAlign=o.a||'left';const L=[];let l='';for(const q of s.split(' ')){const t=l?l+' '+q:q;if(l&&x.measureText(t).width>w){L.push(l);l=q}else l=t}L.push(l);const n=Math.min(L.length,o.max||99);if(n<L.length)L[n-1]=L[n-1].replace(/[\s.,]*$/,'')+'…';for(let i=0;i<n;i++)x.fillText(L[i],o.a=='center'?X+w/2:X,Y+(i+.8)*lh);return Y+n*lh},line=(y,h=3)=>{x.fillStyle=ink;x.fillRect(M,y,W-2*M,h)};
 const type='700 24px "Courier Prime",monospace',body='29px Georgia,serif',cw=W-2*M;
 x.font=type;x.fillStyle=ink;x.textAlign='left';x.fillText(_('Broj ','No. ')+P.no,M,66);x.textAlign='center';x.fillText(tr(P.day),W/2,66);x.textAlign='right';x.fillText(tr(P.price),W-M,66);line(82);
 let fs=128;x.font=`700 ${fs}px "Zilla Slab",serif`;while(x.measureText(tr(NEWS.mast[P.sea])).width>cw)x.font=`700 ${fs-=4}px "Zilla Slab",serif`;x.textAlign='center';x.fillText(tr(NEWS.mast[P.sea]),W/2,196);line(228,6);line(238,2);
 /* fotografija kao tačke štampe */
 const iw=420,ih=500,iy=268,im=new Image();im.src=`img/${P.img}.webp`;await im.decode();const c=4,sw=iw/c|0,sh=ih/c|0,s=document.createElement('canvas');s.width=sw;s.height=sh;const q=s.getContext('2d'),k=Math.max(sw/im.width,sh/im.height);q.drawImage(im,(sw-im.width*k)/2,(sh-im.height*k)*.12,im.width*k,im.height*k);const d=q.getImageData(0,0,sw,sh).data;
 const v=[];for(let i=0;i<sw*sh;i++){const b=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;v.push(b)}/* tamne slike se posvetle, da se u štampi nešto vidi */const so=[...v].sort((a,b)=>a-b),lo=so[so.length*.04|0],hi=so[so.length*.96|0],mid=clamp((so[so.length>>1]-lo)/(hi-lo||1),.05,.95),gm=Math.log(.56)/Math.log(mid);
 x.fillStyle='#efe2bf';x.fillRect(M,iy,iw,ih);x.fillStyle=ink;for(let j=0;j<sh;j++)for(let i=0;i<sw;i++){const b=1-clamp((v[j*sw+i]-lo)/(hi-lo||1),0,1)**gm,R=Math.sqrt(b)*c*.66;if(R>.5){x.beginPath();x.arc(M+(i+.5)*c,iy+(j+.5)*c,R,0,7);x.fill()}}
 x.strokeStyle=ink;x.lineWidth=3;x.strokeRect(M,iy,iw,ih);text(tr(P.cap),M,iy+ih+8,iw,type,30,{max:1});
 const tx=M+iw+34,tw=W-M-tx;let y=text(tr(P.lead.kick),tx,iy-2,tw,type,32,{c:red,max:1});y=text(tr(P.lead.head),tx,y+6,tw,'700 54px "Zilla Slab",serif',54,{max:5});const end=iy+ih+34;y=text(tr(P.lead.body),tx,y+14,tw,body,37,{max:Math.max(2,(end-y-14)/37|0)});
 if(end-y>150){x.fillStyle=red;x.fillRect(tx,y+24,6,Math.min(130,end-y-30));const z=text(tr(P.mood),tx+24,y+22,tw-24,'italic 28px Georgia,serif',35,{max:Math.min(3,(end-y-70)/35|0),c:red});for(let i=0;i<5;i++){x.beginPath();x.arc(tx+34+i*32,z+22,10,0,7);x.lineWidth=2.5;x.strokeStyle=ink;x.fillStyle=i<P.trust?'#d9921f':'#0000';x.fill();x.stroke()}}
 /* dva stupca vesti, pa oglasi */
 let Y=iy+ih+58;line(Y);Y+=20;const w2=(cw-40)/2;let bot=Y;P.items.slice(0,2).forEach((a,i)=>{const X=M+i*(w2+40);let z=text(tr(a.kick),X,Y,w2,type,30,{c:red,max:1});z=text(tr(a.head),X,z+4,w2,'700 36px "Zilla Slab",serif',37,{max:3});bot=Math.max(bot,text(tr(a.body),X,z+8,w2,'26px Georgia,serif',34,{max:4}))});
 Y=bot+20;line(Y);Y+=18;[[_('Među nama','Between Us'),[...P.talk,P.wx].map(tr)],[_('Mali oglasi','Classifieds'),P.ads.map(tr)]].forEach(([h,l],i)=>{const X=M+i*(w2+40);let z=text(h,X,Y,w2,'700 34px "Zilla Slab",serif',38,{c:red});for(const t of l){const n=(H-104-z)/32|0;if(n<2)break;z=text(t,X,z+6,w2,'25px Georgia,serif',32,{max:Math.min(4,n)})+6}});
 line(H-88);text(_(`Rešeno ${P.ok}, propalo ${P.bad}. Odd Hours, noćna smena`,`${P.ok} solved, ${P.bad} failed. Odd Hours, night shift`),M,H-74,cw,type,32,{a:'center'});
 return new Promise(r=>cv.toBlob(b=>r(b),'image/jpeg',.9))}
/* sprema sliku čim se novine otvore */
function prepNews(P){const id=P.no+S.lang;if(shot?.id==id)return;shot={id};drawNews(P).then(b=>{if(shot?.id==id)shot.b=b}).catch(()=>{})}
async function shareNews(){const P=G?.paper;if(!P)return;prepNews(P);for(let i=0;i<20&&!shot.b;i++)await new Promise(r=>setTimeout(r,50));if(!shot.b)return toast(_('Slika nije uspela, probaj opet','The picture failed, try again'));
 const f=new File([shot.b],`odd-hours-${P.no}.jpg`,{type:'image/jpeg'});
 if(navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
 /* bez deljenja: na računaru se preuzima, a u telefonu ostaje otvorena da se sačuva dodirom */
 const u=URL.createObjectURL(shot.b);if(!native('Preferences')&&!matchMedia('(pointer:coarse)').matches){const a=document.createElement('a');a.href=u;a.download=f.name;a.click();return}show({...V,pic:u})}
