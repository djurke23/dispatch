/* Grad koji pamti: svako mesto čuva trag tvojih noći. Rešen poziv donosi bronzani spomenik, neuspeh ostavlja štetu, a sledeći rešen poziv tamo je popravlja.
   The town that remembers: a solved call puts up a bronze monument, a failure leaves damage, and the next solved call there repairs it.

   S.mem[mesto] = {g: [pozivi sa spomenikom, najnoviji prvi, najviše 3], n: koliko je poziva tamo rešeno, s: poziv koji je ostavio štetu ili ''} */
const MEMK=3,MEMT=8,newMem=()=>({g:[],n:0,s:''}),memOf=l=>S.mem[l]||newMem();
/* 0 ne znaju te, 1 poznaju te, 2 veruju ti */
const memL=l=>{const n=memOf(l).n;return n>=MEMT?2:n>=MEMK?1:0};
const MEMN=[['Još te ne poznaju','They don’t know you yet'],['Ovde te poznaju','They know you here'],['Ovde ti veruju','They trust you here']];
const memWait=l=>daily()?1:(memL(l)?1.1:1)*(memOf(l).s?.9:1);
/* kakva šteta ostaje na kom mestu, i kako se zove */
const SCAR={
 suma:['daske',['Oborena stabla niko nije pomerio.','Nobody has moved the fallen trees.']],tvrdjava:['rupa',['U zidu je nova rupa. Vodič je zove „prozor“.','There is a new hole in the wall. The guide calls it a “window”.']],groblje:['rupa',['Staza je propala. Stanari se žale prvi put.','The path has caved in. The residents are complaining for the first time.']],
 crkva:['daske',['Ograda je polomljena, a zvonar ćuti.','The fence is broken, and the bell ringer says nothing.']],pijaca:['gar',['Jedna tezga je izgorela. Paprika je pečena.','One stall has burnt down. The peppers are roasted.']],kafana:['gar',['Letnja bašta je izgorela. Pesma je ostala.','The beer garden has burnt down. The song remains.']],
 most:['rupa',['Kraj mosta je rupa. Kočije je obilaze uz komentare.','There is a hole by the bridge. Carriages drive round it, with comments.']],skola:['daske',['Školska ograda je pala. Deca su oduševljena.','The school fence is down. The children are thrilled.']],soliteri:['bara',['Pukla je cev. Prvi sprat ima bazen.','A pipe has burst. The first floor has a pool.']],
 toplana:['gar',['Skladište je izgorelo. Bar je bilo toplo.','The storeroom has burnt down. At least it was warm.']],stanica:['daske',['Čekaonica je zakucana daskama. Autobus i dalje kasni.','The waiting room is boarded up. The bus is still late.']],reka:['bara',['Nasip pušta vodu. Žabe odobravaju.','The bank is leaking. The frogs approve.']],
 rudnik:['rupa',['Ulaz se odronio. Eho sad zvuči uvređeno.','The entrance has crumbled. The echo sounds offended now.']],vetrenjaca:['daske',['Jedno krilo je zakrpljeno daskama.','One sail is patched up with planks.']],pozoriste:['gar',['Kulise su izgorele. Kritika je bila blaža.','The scenery has burnt. The critics were kinder.']],sat:['daske',['Trg je ograđen. Sat za to vreme kasni.','The square is fenced off. Meanwhile the clock runs late.']],
 riva:['daske',['Klupe su polomljene. Galebovi sede na podu.','The benches are broken. The gulls sit on the ground.']],luka:['bara',['Dok pušta vodu, a barke su zadovoljne.','The dock is leaking, and the boats are pleased.']],hotel:['bara',['U holu je voda. Gosti traže popust.','There is water in the lobby. Guests want a discount.']],ribarnica:['gar',['Tezga je izgorela. Mačke su bile prve na licu mesta.','A stall has burnt down. The cats were first on the scene.']],
 solana:['rupa',['Bazen soli je pukao.','A salt pan has cracked.']],kapela:['daske',['Vrata su zakucana daskama. Zvono viri.','The door is boarded up. The bell peeks out.']],bedem:['rupa',['Bedem ima novu rupu. Gusari je hvale.','The rampart has a new hole. The pirates speak well of it.']],kino:['gar',['Traka se zapalila. Kraj filma niko ne zna.','The film caught fire. Nobody knows how it ends.']]};
const scarOf=l=>SCAR[l]||['rupa',['Tlo je puklo i niko ne ume da objasni.','The ground has cracked and nobody can explain it.']];
/* posle svakog poziva; vraća belešku za list ishoda */
function memo(k,win){if(daily()||real)return null;const l=CALL[k].loc,m=S.mem[l]??=newMem();
 if(!win){if(m.s)return null;m.s=k;return['Šteta ostaje na mapi dok tamo ne rešiš sledeći poziv.','The damage stays on the map until you solve the next call there.']}
 const was=memL(l),had=m.s;m.s='';m.n++;const nw=!m.g.includes(k);m.g=[k,...m.g.filter(x=>x!=k)].slice(0,3);if(nw)(G.memo??=[]).push(k);
 return had?['Šteta je popravljena, a grad je to primetio.','The damage is repaired, and the town has noticed.']:memL(l)>was?[MEMN[memL(l)][0]+': '+(memL(l)>1?'+3% za svaki poziv na ovom mestu.':'pozivi na ovom mestu čekaju 10% duže.'),MEMN[memL(l)][1]+': '+(memL(l)>1?'+3% for every call at this place.':'calls at this place wait 10% longer.')]:nw?['Grad podiže mali spomenik u čast ovog poziva.','The town is putting up a small monument to this call.']:null}
/* stari napredak: spomenici za ono što je već rešeno */
function memFrom(solved){const r={};for(const k in solved||{})if(CALL[k]&&solved[k]>0){const m=r[CALL[k].loc]??=newMem();m.n+=solved[k];m.g=[k,...m.g].slice(0,3)}return r}
const memRepair=()=>Object.values(S.mem).filter(m=>m.s).length,memCount=()=>Object.values(S.mem).reduce((a,m)=>a+m.g.length,0);
/* red na listu poziva */
const memRow=c=>{if(daily())return'';const l=CALL[c.k].loc,m=memOf(l);return(c.s=='wait'&&inTurf(c)?`<small class="soft">${_(`Ukleta zemlja: šansa je manja za ${TURFP}% dok je veliki protivnik tu.`,`Cursed ground: the odds are ${TURFP}% lower while the major foe is here.`)}</small>`:'')+(m.s?`<small class="soft">${tr(scarOf(l)[1])} ${_('Poziv čeka 10% kraće. Uspeh popravlja štetu.','This call waits 10% less. Success repairs the damage.')}</small>`:'')+(memL(l)?`<small class="soft ok">${tr(MEMN[memL(l)])}: ${_('pozivi čekaju 10% duže','calls wait 10% longer')}${memL(l)>1?', +3%':''}.</small>`:'')};
/* knjiga grada, u albumu */
const memTown=()=>Object.keys(LOC).filter(l=>LOC[l][3]==W4?S.mem[l]||past(HILLEND):S.mem[l]||!LOC[l][3]||past(9));
function memHTML(){const ls=memTown().sort((a,b)=>!!memOf(b).s-!!memOf(a).s||memOf(b).n-memOf(a).n);
 return`<p>${_('Svaki rešen poziv dobija spomenik na mapi, a neuspeh ostavlja štetu koju popravlja sledeći rešen poziv na istom mestu.','Every solved call gets a monument on the map, and a failure leaves damage that the next solved call at the same place repairs.')}</p><div class="town">${ls.map(l=>{const m=memOf(l),L=memL(l),to=[MEMK,MEMT,MEMT][L];return`<div class="tw ${m.s?'bad':''} ${m.n?'':'no'}"><b>${tr(LOC[l][2])}</b><small class="${L?'ok':''}">${tr(MEMN[L])}</small><div class="pg"><u><i style="width:${Math.min(100,100*m.n/to)}%"></i></u><small>${L>1?m.n:m.n+' / '+to}</small></div>${m.g.length?`<ul>${m.g.map(k=>`<li>${tr(caseOf(k))}</li>`).join('')}</ul>`:''}${m.s?`<small class="soft">${tr(scarOf(l)[1])}</small>`:''}</div>`}).join('')}</div>`}
/* šta 3D grad crta */
const memScene=()=>S.mem;
