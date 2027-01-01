/* Znakovi: svaki poziv ima vrstu, pa se na mapi odmah vidi šta je. Nov poziv mora da dobije vrstu u KIND.
   Signs: every call has a kind, so the map shows at a glance what it is. A new call needs a kind in KIND. */
const sg=(p,f)=>`<svg class="sig" viewBox="0 0 24 24" width="26" height="26" ${f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${p}</svg>`;
const SIGN={
 /* kandže */napad:sg('<path d="M9 1.500C8.500 9 6 15.500 1 21.500 8 18.500 12 11 9 1.500zM16 2c-.5 7.500-3 14-8 20C15 19 19 11.500 16 2zM22.500 4c-.5 6.500-2.500 12-7 17.500C21.500 18.500 25 12 22.500 4z"/>',1),
 /* pojas za spasavanje */spas:sg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.800"/><path d="m5.700 5.700 3.600 3.600M14.700 14.700l3.600 3.600M18.300 5.700l-3.600 3.600M9.300 14.700l-3.600 3.600"/>'),
 /* ključ za popravke */kvar:sg('<path d="M21 6.500a5.500 5.500 0 0 1-7.400 5.200L7 18.300A2.600 2.600 0 0 1 3.300 14.600L9.900 8A5.500 5.500 0 0 1 16.500 2.300l-3 3.200 1 3.100 3.100 1z"/>',1),
 /* oblačići */svadja:sg('<path d="M3 3h12v8H8l-3 3v-3H3zM17.500 8.500H21v8h-2v3l-3-3h-6v-2.500"/>'),
 /* trkač */potera:sg('<circle cx="15.500" cy="4" r="2.200" fill="currentColor"/><path d="M6 9.500 9.500 7l4 1-2.500 6 3.500 2.500-1 5M11 14l-2 3.500H4.500M13.500 8.500l2 3H19M1.500 6h3M1 12.500h3"/>'),
 /* oko */cudo:sg('<path d="M2 12c5-7.500 15-7.500 20 0-5 7.500-15 7.500-20 0z"/><circle cx="12" cy="12" r="3"/><path d="M12 1.500v1.800M4.500 3.800l1.200 1.400M19.500 3.800l-1.200 1.400"/>'),
 licna:sg('<path d="m12 1.800 3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z"/>',1),
 /* dok tim radi */
 go:sg('<path d="M2 6h12v10H2zM14 9h4l4 4v3h-8"/><circle cx="7" cy="17.500" r="2"/><circle cx="17.500" cy="17.500" r="2"/>'),
 work:sg('<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l3.500 2.500"/>'),
 ask:sg('<path d="M8 8.500a4 4 0 1 1 5.800 3.600c-1.300.7-1.800 1.400-1.800 2.900M12 19.500v.1"/>'),
 dva:sg('<circle cx="6" cy="7" r="3.200"/><circle cx="18" cy="7" r="3.200"/><path d="M12 22v-5M12 17 6 13.500M12 17l6-3.500"/>'),
 mini:sg('<path d="M2 12c2-8 4-8 6 0s4 8 6 0 4-8 8 0"/>'),
 dive:sg('<path d="M12 2v4M5 17V13a7 7 0 0 1 14 0v4zM3.500 20h17M12 10.500a2.300 2.300 0 1 0 .01 0z"/>'),
 sled:sg('<path d="M3 18h14.500a3.500 3.500 0 0 0 3.500-3.500V13M6 18v-4M14 18v-4M3.500 14H17M7 14V9.500h6V14"/>'),
 hack:sg('<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>'),
 duel:sg('<path d="m4 3 12 13M20 3 8 16M13.500 18.500l5-5M5.500 13.500l5 5M17 17l3.500 3.500M7 17l-3.500 3.500"/>'),
 jam:sg('<path d="M12 2.500 1.800 21h20.400zM12 9v6M12 18v.1"/>'),
 fork:sg('<path d="M12 21.500v-8L5 6M12 13.500 19 6M4.500 11V5.500H10M14 5.500h5.500V11"/>'),
 done:sg('<path d="m4 12.500 5.500 5.500L20 6.500"/>'),echo:sg('<path d="M4 4v6h6M4.500 10a8 8 0 1 1-.4 5"/>')};
/* vrsta: [ime, boja oznake na listu, koji pozivi] */
const KINDS={
 napad:[['Napad','Attack'],'#a4301d','macka vukbes sajam top riba oluja gusari bazen skampi rudar pipak krovovi grudve strop ledolom svece'],
 spas:[['Spasavanje','Rescue'],'#1f6f6a','gostrak gljivasi plafon slepariba kupaci liftsprat disepaket kreda3a zvezdica1 zvezdica3a cepjezera skocio drzi1 drzi2 drzi3 drzi4 ormar lift kamen most2 led podrum splav brana dimnjacar krevet lavirint ringispil stepenice senjak spomenik barke potpalublje sidro ronilac autobus selo nevesta kisasoli snesko signal fratar mesecari stolovi nadjeno nagib skakac balvani pecaros mesec3 sanke lavina nanos klupko'],
 kvar:[['Kvar','Breakdown'],'#8a5a12','kristal jegulja novcici adresa ukoso stalavoda zvono kazan trafo semafori kamere automat kvasac cevi razglas mlin projektor dizalica temelj meduze struja koral crnilo crnaso hrkanje gondola izvor curi testera'],
 svadja:[['Razgovor','Talk'],'#2f4f8a','gostzmaj gostovan podstanar aplauz4 carape sopran misevi racun50 skelar naocare kreda2a kreda3b cipela2a cipela3a cipela3b zvezdica2b zvezdica3b koza svadba vodenjak hor vuk predstava porez racun straza tetka aplauz konj zdravica pogled galeb macke sednica klapa pitanja ispovest utakmica igranka novine vetrokaz bova prsten trube delegacija klavir kornjaca jodl turisti gostoblak medvedica klizaci sneskovi rano mecava trka3'],
 potera:[['Potera','Chase'],'#8c3f7a','nizbrdo soba13 koferi4 padaju spulna kreda1 kreda2b cipela2b paket trka lopov golub postar jaje brkovi neon fenjeri kostimi mlada frula sanduce bicikli ves ajkula regata flase sir karte duga'],
 cudo:[['Čudo','Mystery'],'#5a3f8c','sutra4 cvet4 spore zelja ponorzelja vodopadk cipela1 zvezdica2a duh trava mrak sufler fenjer sijalice dvojnik govornica odjek vasar87 kisa jutro kipovi zvonik publika tragovi razglednice san zvonjava pecat zvezde koferi zvezdabanja ovce teleskop reci kopito zvonce pahulja'],
 licna:[['Lična misija','Personal mission'],'#8a5a12','']};
const KIND={};for(const k in KINDS)for(const c of KINDS[k][2].split(' '))if(c)KIND[c]=k;
const kindOf=k=>k.startsWith('p_')?'licna':BOSS.test(k)?'napad':KIND[k]||'cudo';
/* znak u krugu na mapi */
const signOf=c=>c.s=='hack'&&SLED[c.k]?'sled':c.s=='hack'&&DIVE[c.k]?'dive':c.s=='wait'?c.echo?'echo':kindOf(c.k):c.s=='help'?c.h?'go':'work':c.s=='jam'&&c.jam.f?'fork':c.s;
/* oznaka na listu poziva */
const kindTag=c=>{const k=kindOf(c.k);return`<span class="knd" style="--k:${KINDS[k][1]}">${SIGN[k]}${tr(KINDS[k][0])}</span>`};

/* ---------- siluete: ko zove i ko je osumnjičen ----------
   Crne siluete su nacrtane ovde. Kad stigne naslikana, ide u img/<id>.webp, a njen id u SHOTS.
   Black silhouettes are drawn here. A painted one goes to img/<id>.webp and its id into SHOTS. */
const SHOTS=['c_dara','c_sreten','c_dete','c_ilija','c_gospa','s_perka','s_kazimir','s_zozo','s_bukvic','s_cveta','s_mileva','z_covek','z_kapa','z_slem','z_pundja','z_uniforma','z_kapetan','z_vuna','z_brada','z_baka'];
const bust=(w,y=80,n=9)=>`<path d="M${50-w} 101C${50-w} ${y+6} ${50-w*.62} ${y+1} ${50-n} ${y-4}V${y-18}H${50+n}V${y-4}C${50+w*.62} ${y+1} ${50+w} ${y+6} ${50+w} 101z"/>`;
/* glava iz profila, gleda udesno; n je koliko je nos dug */
const prof=(n=5,x='')=>`<path d="M40 66C33 59 30 50 31 40 32 26 42 18 53 18 64 18 70 26 70 35c0 3-.8 4 .2 6L${70+n} 49c1 2-1 3-3 3l-1 3 .8 2.500-1 2.500.4 3c-.5 4.500-4 5-9 4L56 76H40z"/>${x}`;
const SIL={
 c_dara:bust(33)+prof(4)+'<g><circle cx="37" cy="21" r="7"/><circle cx="50" cy="14" r="7.500"/><circle cx="63" cy="19" r="6.500"/><circle cx="29" cy="33" r="7"/><circle cx="28" cy="47" r="6.500"/><circle cx="34" cy="59" r="6"/></g><path class="l" d="M32 21q5-4 10 0M45 14q5-4 10 0M58 19q5-3 10 0M24 33q5-4 10 0M23 47q5-4 9 0"/>',
 c_sreten:bust(38,82,12)+prof(9)+'<path d="M29 34c0-15 13-21 27-19 10 1 15 7 16 13l11 3c2 1 1 4-1 4H30z"/><path d="M62 55c5-3 13-1 16 4-6 1-11 2-16 0z"/><path class="l" d="M32 33h48"/>',
 c_dete:'<path d="M24 101c1-13 9-17 20-19v-8h12v8c11 2 19 6 20 19z"/><circle cx="50" cy="56" r="21"/><path d="M31 48c-9-6-19-2-19 7 6-1 10 1 12 6 1-6 3-9 8-9zM69 48c9-6 19-2 19 7-6-1-10 1-12 6-1-6-3-9-8-9z"/><path d="M47 37c0-7 3-9 8-9-2 3-2 6-1 9z"/><path class="l" d="M31 47l3 6M69 47l-3 6"/>',
 c_ilija:bust(41,80,13)+prof(5)+'<path d="M27 33c-3-13 5-20 25-20 17 0 25 6 23 15l-2 4 10 3c2 1 1 4-1 4l-13-1H29z"/><path class="l" d="M30 32h43"/><circle class="e" cx="61" cy="23" r="3.200"/><path class="l" d="M22 92l12-5M78 92l-12-5"/>',
 c_gospa:bust(36,80,13)+prof(5)+'<path d="M61 17C42 8 24 20 24 42c0 14 5 24 10 30l25 7 6-8c-9-1-14-6-15-14-1-13 4-24 16-30z"/><path d="M56 74l13 12-9 1-3 9-7-19z"/><path class="l" d="M60 20c-11 8-15 20-13 36 1 8 6 13 14 15"/>',
 s_perka:bust(34)+prof(6)+'<path d="M58 17C40 9 25 21 25 41c0 12 4 21 9 27h13c-3-15 0-34 19-43z"/><circle cx="33" cy="24" r="9"/><path d="M66 36l20-3v13l-20-2z"/><circle cx="86" cy="39.500" r="7"/><path d="M70 98c-4-12 2-28 8-48l7 1c1 18-1 36-3 50z"/><path class="e" d="M88 35q4 4 0 9l3-4.500z"/>',
 s_kazimir:bust(29,80,7)+prof(7)+'<path d="M31 41C26 26 38 11 55 14c9 1 14 7 14 12-9-4-22-3-26 4-3 6-3 11-6 14z"/><path d="M66 36h12l3 3v8l-3 3H68z"/><path class="l" d="M31 40q18-12 38-1"/><circle class="e" cx="79" cy="43" r="2.600"/><path class="l" d="M41 88q6 9 14 2"/>',
 s_zozo:bust(35)+prof(5)+'<path d="M20 29c10 5 46 6 61-1 2-1 1-4-1-4l-11-2c-1-11-6-15-19-15S32 11 31 23l-9 2c-3 1-4 3-2 4z"/><path d="M74 56l14 0 8-9v23l-8-8H74z"/><path d="M75 57h3v14h-3zM81 57h3v14h-3z"/><path class="l" d="M31 23q18 5 38-1"/><path class="e" d="M95 50v17l1.500-8.500z"/>',
 s_bukvic:bust(32,80,8)+prof(8)+'<path d="M56 60l14 3c1 12-4 19-11 22-5-6-7-14-7-24z"/><path d="M34 50c-9 3-12-5-7-9-4-6 2-11 6-9z"/><path class="l" d="M62 38a6 6 0 1 0 12 2 6 6 0 0 0-12-2zM62 38l-20-2"/><path d="M14 101l3-18 26 4-2 14z"/><path class="l" d="M18 84l24 3.500"/>',
 s_cveta:bust(31,80,7)+prof(4)+'<path d="M28 33c0-14 11-19 25-18 13 0 19 6 19 13l9 4c2 1 1 4-1 4l-50 1z"/><path d="M33 40c-10 2-17 12-16 28 1 5 5 8 8 5-1-9 3-16 11-20z"/><path class="l" d="M30 32h42M29 86l44 15"/><path d="M58 88h24l3 13H56z"/><path class="e" d="M53 20h9v6h-9z"/>',
 s_mileva:bust(40,81,12)+prof(4)+'<path d="M33 36C17 33 18 13 33 14c4-12 25-13 31-3 14-3 20 13 7 22l-2 5H34z"/><path d="M72 101l6-44 6 0 5 44z"/><rect x="74" y="38" width="13" height="25" rx="6"/><path class="l" d="M35 36h33M39 22v9M50 18v12M61 21v10"/>'};
const person=(p,off)=>SHOTS.includes(p.id)?`<img class="cll" src="img/${p.id}.webp" alt="">`:`<svg class="cll" viewBox="0 0 100 100" aria-hidden="true"><path class="w" d="M50 0v100M0 42h100"/><g class="s">${SIL[p.id]}</g>${off?'':'<path class="ph" d="M41 43c-5-1-8 2-8 7l3 14c1 5 5 8 10 7l1-5c-3 0-5-2-6-5l-2-9c0-2 1-4 3-4z"/>'}</svg>`;
/* šta koji znak znači, za uputstvo */
const KINDX={
 napad:['Kandže na krugu: neko ili nešto napada. Najčešće trebaju Snaga i Živci.','Claws on the circle: someone or something is attacking. It mostly takes Strength and Nerve.'],
 spas:['Pojas za spasavanje: neko je zaglavljen ili u opasnosti i čeka da ga izvučete.','A lifebelt: someone is stuck or in danger and waiting to be pulled out.'],
 kvar:['Ključ: nešto se pokvarilo i radi šta hoće.','A spanner: something has broken down and does as it pleases.'],
 svadja:['Dva oblačića: svađa, molba ili pregovor. Ovde se više priča nego što se gura.','Two speech bubbles: a quarrel, a plea or a negotiation. More talking than pushing.'],
 potera:['Trkač: nešto ili neko beži. Ko je brz, neka se javi.','A runner: something or someone is getting away. Send whoever is fast.'],
 cudo:['Oko: niko ne zna šta je ovo. Pošalji nekog ko ume da gleda.','An eye: nobody knows what this is. Send someone who knows how to look.'],
 licna:['Zvezda: poziv je važan za nekog iz tvog tima. Mala slušalica pored bilo kog znaka znači da možeš da postaviš pitanja.','A star: the call matters to someone on your team. A small handset beside any sign means you can ask the caller questions.']};
