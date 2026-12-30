// Vođenje kroz nove delove igre: posle smene meni osenči novu stvar, a prvi ulazak u nju dobije kratak obilazak.
// Guided first visits: the menu points at whatever has just unlocked, and the first time inside there is a short tour.
/* na kom predmetu na stolu stoji nova stvar, i kuda vodi „Pokaži mi“ (prazno: samo objašnjenje) */
const NEWAT={team:'team',shop:'kiosk',base:'house',shifts:'map',album:'album',inv:'cork',daily:'cal',endless:'glass',out:'house',base2:'house',cri:'glass',week:'glass',own:'glass'},NEWGO={team:'team',shop:'shop',base:'base',shifts:'shifts',album:'album',inv:'inv',out:'base',base2:'base',cri:'endless',week:'endless',own:'endless'};
/* [šta se ističe, tekst]. Korak čiji deo nije na ekranu se preskače. */
const TOUR={
 team:[['.tm .strip',['Ovo je tvoj tim. Dodirni sliku da vidiš nekog drugog, a lika na sredini možeš da okrećeš prstom.','This is your team. Tap a picture to see someone else, and turn the figure in the middle with a finger.']],
  ['.tm .sbs',['Pet osobina: što je broj veći, to je bolji za takve pozive. Kad neko napreduje, ovde biraš šta mu raste.','Five stats: the higher the number, the better they are at calls like that. When someone levels up, this is where you choose what grows.']],
  ['.tm .hcs',['Ove kartice govore šta ko ume: moć, mana, oprema i ko ti koliko veruje. Prevuci ih u stranu.','These cards say what each of them can do: power, flaw, gear and how much they trust you. Swipe them sideways.']]],
 shop:[['.k3 .goods',['Dodirni stvar na polici ili ovde da vidiš šta radi i koliko košta.','Tap a thing on the counter or down here to see what it does and what it costs.']],
  ['.gh.g2',['Sve pod ovim natpisom važi samo jednu noć. Ostalo ostaje timu zauvek.','Everything under this heading lasts one night only. The rest stays with the team for good.']],
  ['[data-shop="talk"]',['Svraka voli da priča. Nekad u razgovoru spusti cenu ili oda nešto o gradu.','The Magpie likes to talk. Sometimes a chat lowers a price or gives away something about the town.']]],
 base:[['.bs .nk[data-nook="dnevna"],.bs .nk',['Svaka pločica je jedna prostorija. Dodirni je da vidiš šta daje timu i da je središ za novčiće.','Every sign is a room. Tap it to see what it gives the team, and to do it up for coins.']],
  ['.bs .ph',['Ovo su ljudi. Dodirni nekoga da popričate: ko ti više veruje, bolje radi.','These are your people. Tap someone for a chat: the more they trust you, the better they work.']],
  ['.bs footer',['Prevuci sobu prstom da vidiš ostatak. Dugmad za izlazak i nazad su ovde.','Drag the room with a finger to see the rest. The buttons for going out and going back are here.']]],
 shifts:[['.rd .nd.on',['Svaki broj je jedna noć. Dodirni ga da vidiš kako je prošla.','Each number is one night. Tap it to see how it went.']],
  ['.rd .rc',['Ovde piše koliko je zvezdica osvojeno. Istu noć možeš da ponoviš kad god hoćeš, a računa se bolji rezultat.','This shows how many stars you have. You can replay the same night whenever you like, and the better result counts.']],
  ['.rd header .tabs',['Kad se otvori novi svet, ovde prelaziš iz jednog u drugi.','Once a new world opens, this is where you switch between them.']]],
 album:[['.alb>.tabs',['Album ima više strana: dostignuća, rešene slučajeve, mesta u gradu i protivnike.','The album has several pages: achievements, solved cases, places in town and foes.']],
  ['.alb .mdl',['Svaka medalja je jedno dostignuće. Dodirni je da vidiš šta traži, a kad zasija, čekaju te novčići.','Every medal is one achievement. Tap it to see what it asks for, and when it shines there are coins waiting.']]],
 inv:[['.ivb .evs',['Ovde stižu tragovi, po jedan iz svakog rešenog poziva sa lupom.','Clues arrive here, one from every solved call with a magnifier.']],
  ['.ivb .sus',['Šest osumnjičenih. Dodirni nekoga da uporediš tragove. Pazi, jedna izjava može da bude lažna.','Six suspects. Tap one to compare the clues. Careful, one statement may be false.']]],
 nights:[['.nv .dst',['U peščaniku stoje posebne noći. Prevuci ga u stranu, ili dodirni strelicu, da vidiš sledeću.','Special nights live in the hourglass. Swipe it sideways, or tap the arrow, to see the next one.']],
  ['.nv .nvs',['Ovde pišu pravila i tvoj najbolji rezultat. Ove noći ne menjaju priču, pa slobodno probaj.','The rules and your best result are here. These nights don’t change the story, so try them freely.']]],
 card:[['.tcd .tck',['Kartica dolazaka: jednom dnevno je otkucaš i uzmeš poklon. Propušten dan ne kvari ništa.','The time card: punch it once a day and take a gift. A missed day spoils nothing.']],
  ['.tcd .tcr',['Za dovoljno dolazaka u nedelji i mesecu stižu i komadi garderobe.','Enough days in a week and in a month also bring pieces for the wardrobe.']]]};
let tourV='',tourN=0,tourAt=0;
const shown=q=>{for(const e of ov.querySelectorAll(q)){const r=e.getBoundingClientRect();if(r.width>4&&r.left>-r.width*.4&&r.right<innerWidth+r.width*.4&&r.top<innerHeight-20&&r.bottom>0)return e}return null};
function tour(){if(V.t!=tourV){tourV=V.t;tourN=0;tourAt=performance.now()}if(real||typeof ov=='undefined')return null;
 if(V.t=='menu'){const k=newIn();if(!k||!desky()||performance.now()-tourAt<900)return null;const q=`[data-it="${NEWAT[k]}"]`;return{k:'new'+k,tour:'new',id:k,go:NEWGO[k]||'',q,stop:1,ok:NEWGO[k]?_('Pokaži mi','Show me'):_('Jasno','Got it'),lnk:NEWGO[k]?_('Kasnije','Later'):'',x:`<b class="nwt">${_('Novo','New')}: ${tr(OPENN[k])}</b>${tr(INTRO[k])}`}}
 const l=TOUR[V.t];if(!l||S.tips['t_'+V.t]||V.nook||V.sel||V.ask||V.got&&V.t!='card'||!desky()||performance.now()-tourAt<1000)return null;
 while(tourN<l.length&&!shown(l[tourN][0]))tourN++;if(tourN>=l.length){tourEnd();return null}
 const e=shown(l[tourN][0]);for(const o of ov.querySelectorAll('[data-tour]'))if(o!=e)o.removeAttribute('data-tour');e.dataset.tour='1';const last=!l.slice(tourN+1).some(s=>shown(s[0]));
 return{k:'t_'+V.t+tourN,tour:V.t,q:'#ov [data-tour]',stop:1,ok:last?_('Jasno','Got it'):_('Dalje','Next'),lnk:last?'':_('Preskoči','Skip'),n:l.length>1?`${tourN+1} / ${l.length}`:'',x:tr(l[tourN][1])}}
function tourEnd(){S.tips['t_'+V.t]=1;ov.querySelector('[data-tour]')?.removeAttribute('data-tour');save()}
function tourNext(g){beep(660,.08);if(g.tour=='new'){introDone(g.id);tourAt=performance.now();if(g.go)ACT[g.go]();else show();return}if(++tourN>=TOUR[V.t].length)tourEnd()}
function tourSkip(){const g=tour();if(!g)return;beep(420,.05);if(g.tour=='new'){introDone(g.id);tourAt=performance.now();show()}else tourEnd()}
/* ponovo sve obilaske, iz uputstva */
function tourAll(){for(const k in TOUR)delete S.tips['t_'+k];save();toast(_('Obilasci će se opet pojaviti kad otvoriš svaki deo menija.','The tours will appear again as you open each part of the menu.'))}
/* ima li posle ove smene nešto novo da se pogleda */
const newOn=()=>desky()&&!!openedHTML();
