// Garderoba: kape, šta se nosi oko vrata i boja odela. Kupljeno jednom, mogu da nose svi.
// The wardrobe: hats, neckwear and the colour of clothes. Bought once, anyone can wear it.
// [vrsta h kapa / n vrat / c boja, cena, [ime], [šala]] ili boja kao poslednje polje
const WEAR={
vunena:['h',0,['Vunena kapa','Woolly hat'],['Štrikala Baba Roga. Pletivo ponekad gunđa.','Knitted by Baba Roga. The wool grumbles sometimes.']],
kacket:['h',40,['Kačket centrale','Dispatch cap'],['Piše „POMOĆ STIŽE“, samo je natpis opran.','It says HELP IS COMING, but the letters washed off.']],
papir:['h',30,['Kapa od novina','Newspaper hat'],['Jučerašnje vesti, današnja moda.','Yesterday’s news, today’s fashion.']],
slama:['h',60,['Slamnati šešir','Straw hat'],['Za rad po suncu. Smena je noćna.','For working in the sun. The shift is at night.']],
beretka:['h',70,['Beretka','Beret'],['Odjednom svi pričaju o umetnosti.','Suddenly everyone talks about art.']],
lonac:['h',80,['Lonac','Cooking pot'],['Čuva glavu i pasulj.','Protects the head and the beans.']],
slem:['h',90,['Šlem sa lampom','Helmet with a lamp'],['Lampa radi. Nema dugme za gašenje.','The lamp works. It has no off switch.']],
venac:['h',90,['Venac od cveća','Flower wreath'],['Cveće sa krova zgrade 12. Ne pitaj.','Flowers from the roof of building 12. Don’t ask.']],
cilindar:['h',140,['Cilindar','Top hat'],['U njemu je nekad živeo zec. I dalje plaća kiriju.','A rabbit used to live in it. It still pays rent.']],
kruna:['h',200,['Kruna od lima','Tin crown'],['Vlada od praga do frižidera.','Rules from the doorstep to the fridge.']],
sal:['n',40,['Crveni šal','Red scarf'],['Dovoljno dug za dvoje.','Long enough for two.']],
prugast:['n',50,['Prugasti šal','Striped scarf'],['Navija za obe ekipe.','Supports both teams.']],
marama:['n',45,['Marama','Neckerchief'],['Za prašinu, dim i tajanstven izgled.','For dust, smoke and an air of mystery.']],
masna:['n',60,['Leptir mašna','Bow tie'],['Vezana jednom, 1974. Nemoj da je diraš.','Tied once, in 1974. Do not touch it.']],
zvono:['n',70,['Zvono na traci','Bell on a ribbon'],['Svi znaju da stižeš.','Everybody knows you are coming.']],
plast:['n',150,['Plašt','Cape'],['Ne leti. Provereno sa garaže.','It does not fly. Tested off the garage roof.']],
crvena:['c',50,['Crvena','Red'],'#b5382c'],plava:['c',50,['Plava','Blue'],'#3566a8'],zelena:['c',50,['Zelena','Green'],'#3f7d4a'],zuta:['c',50,['Žuta','Yellow'],'#dba72e'],roze:['c',60,['Roze','Pink'],'#d9779c'],ljubic:['c',60,['Ljubičasta','Purple'],'#7750a3'],crna:['c',60,['Crna','Black'],'#33343f'],bela:['c',60,['Bela','White'],'#e6e0d2']};
const WTAB=[['h',['Kape','Hats']],['n',['Oko vrata','Neck']],['c',['Boja odela','Clothes']]];
/* slike za kartice */
const WART={vunena:'<path d="M12 40c0-34 40-34 40 0z" fill="#c23b2c"/><path d="M10 38h44v11H10z" fill="#f0e2c0"/><circle cx="32" cy="12" r="7" fill="#f0e2c0"/>',kacket:'<path d="M12 40c0-32 38-32 38 0z" fill="#2f4a86"/><path d="M30 38h30c2 7-6 9-30 7z" fill="#1d2f5c"/><circle cx="30" cy="30" r="5" fill="#f0b33c"/>',papir:'<path d="M6 46 32 12l26 34z" fill="#ece4d0"/><path d="M4 42h56v9H4z" fill="#d3c8ae"/><path d="M26 28h12M23 34h18" stroke="#8d8570" stroke-width="2"/>',slama:'<path d="M18 38c0-26 28-26 28 0z" fill="#e0b85a"/><ellipse cx="32" cy="41" rx="28" ry="7" fill="#cfa346"/><path d="M18 33h28v6H18z" fill="#a5402f"/>',beretka:'<path d="M8 34c2-18 46-24 50-4 1 10-48 18-50 4z" fill="#7a2f3a"/><path d="M34 15l3-7" stroke="#5a1f2a" stroke-width="4"/><path d="M14 38h36v6H14z" fill="#5a1f2a"/>',lonac:'<path d="M14 18h36v28H14z" fill="#8e97a5"/><path d="M10 14h44v7H10z" fill="#b9c0cc"/><path d="M4 26h10v6H4zM50 26h10v6H50z" fill="#5c6472"/>',slem:'<path d="M12 42c0-34 40-34 40 0z" fill="#f0b33c"/><path d="M8 40h48v7H8z" fill="#c98a22"/><circle cx="32" cy="28" r="8" fill="#fff2b8" stroke="#6b4a1a" stroke-width="3"/>',venac:'<ellipse cx="32" cy="34" rx="24" ry="13" fill="none" stroke="#4f8a4a" stroke-width="7"/><g fill="#f0a3b8"><circle cx="12" cy="38" r="7"/><circle cx="32" cy="47" r="7"/><circle cx="52" cy="38" r="7"/></g><g fill="#f5d267"><circle cx="21" cy="24" r="5"/><circle cx="43" cy="24" r="5"/><circle cx="32" cy="47" r="3"/></g>',cilindar:'<path d="M18 8h28v34H18z" fill="#2b2a38"/><path d="M18 32h28v8H18z" fill="#a5402f"/><ellipse cx="32" cy="44" rx="26" ry="6" fill="#1d1c28"/>',kruna:'<path d="M8 46 6 16l14 13L32 9l12 20 14-13-2 30z" fill="#e0a83a"/><path d="M8 40h48v9H8z" fill="#b57c22"/><circle cx="32" cy="35" r="4" fill="#c23b2c"/>',sal:'<path d="M10 20h44v14H10z" fill="#c23b2c"/><path d="M36 30h13v26H36z" fill="#a02c22"/>',prugast:'<path d="M10 20h44v14H10z" fill="#2f5fa5"/><path d="M36 30h13v26H36z" fill="#2f5fa5"/><path d="M17 20h7v14h-7zM32 20h7v14h-7zM36 40h13v6H36zM36 51h13v5H36z" fill="#f0e2c0"/>',marama:'<path d="M8 18h48L32 52z" fill="#d9732f"/><g fill="#ffe0b0"><circle cx="24" cy="26" r="3"/><circle cx="40" cy="26" r="3"/><circle cx="32" cy="37" r="3"/></g>',masna:'<path d="M6 18l22 14L6 46zM58 18 36 32l22 14z" fill="#7750a3"/><path d="M26 25h12v14H26z" fill="#553680"/>',zvono:'<path d="M8 14c12 12 36 12 48 0" fill="none" stroke="#a5402f" stroke-width="6"/><path d="M20 46c4-24 20-24 24 0z" fill="#e0a83a"/><path d="M16 44h32v6H16z" fill="#b57c22"/><circle cx="32" cy="54" r="4" fill="#6b4a1a"/>',plast:'<path d="M20 10h24l12 46H8z" fill="#8f2636"/><path d="M20 10h24v7H20z" fill="#e0a83a"/><path d="M24 20 20 54M40 20l4 34" stroke="#6b1a28" stroke-width="3"/>'};
const wpic=k=>`<svg class="gd" viewBox="0 0 64 64" aria-hidden="true">${WEAR[k][0]=='c'?`<path d="M20 10 6 20l6 13 7-4v27h26V29l7 4 6-13-14-10c-3 8-21 8-24 0z" fill="${WEAR[k][3]}" stroke="#0006" stroke-width="2"/>`:WART[k]}</svg>`;
/* šta neko nosi; u garderobi se vidi i ono što samo probaš */
const wearOf=id=>{const w=S.wear?.[id]||{};return V?.t=='ward'&&V.i==id&&V.tr?{...w,[WEAR[V.tr][0]]:V.tr}:w};
const wown=k=>!WEAR[k][1]||S.wown.includes(k),wprice=k=>Math.round(WEAR[k][1]*(S.shop.rel>=PALS?.9:1)),wardOn=()=>shopOn();

/* ---------- geometrija: crta je room.js svojim alatima ---------- */
const HATAT={todorac:[.5,.02,.7,-.06],promaja:[.5,-.04,1,-.06],roga:[.5,-.05,.98,-.08],ajvar:[.5,-.06,.95,-.05],drekavka:[.52,-.06,1.22,-.08],moruna:[.5,-.05,.98,-.06],mrak:[.47,-.01,.95,-.06],kvar:[.5,-.04,1.02,-.08],bezimeni:[.68,0,.86,-.04],vule:[.47,-.01,.92,-.06],osma:[.58,-.08,1.12,-.1],dubina:[.49,-.01,1,-.05],soljana:[.49,-.04,.98,-.06],hush:[.58,-.05,1.24,-.06]};
const NECKAT={todorac:[.72,.02,1.2],roga:[.68,0,1.1],bezimeni:[.7,.02,1.35],mrak:[.7,0,1.14],osma:[.68,0,1.02],dubina:[.7,0,1.22],vule:[.7,.01,1.12],drekavka:[.68,0,.9],hush:[.74,.03,1.4]},WDYE={hush:['#b5382b'],moruna:['#cf6b35'],bezimeni:['#6b574c'],soljana:['#a5402f'],drekavka:['#54304a','#472840'],roga:['#c9922e','#5a4a52'],kvar:['#d9ad35'],ajvar:['#5f7440','#51653a'],mrak:['#96452c','#82381f']};
const wearMesh=({tap,box,cyl,cone,blob,hex})=>{const {sin,cos,PI}=Math,TAU=PI*2,ring=(n,r,y,f)=>{for(let i=0;i<n;i++){const a=(i+.5)/n*TAU;f(cos(a)*r,y,sin(a)*r,i,a)}},R=hex('#c23b2c'),CR=hex('#f0e2c0'),GO=hex('#e0a83a');
const collar=(a,b)=>ring(12,.235,-.07,(x,y,z,i)=>blob(x,y+.07,z*.86,.088,.17,6,i%2?a:b));
const tail=(a,b)=>{for(let i=0;i<5;i++)box(.13+i*.006,-.17-i*.115,.225+Math.sin(i)*.008,.15,.12,.05,i%2?a:b)};
return{
vunena(){cyl(0,-.04,0,.36,.13,12,CR);cone(0,.07,0,.345,.2,12,R,.27);cone(0,.27,0,.27,.13,12,R,.1);blob(0,.45,0,.1,.18,8,CR)},
kacket(){const b=hex('#2f4a86');cone(0,-.03,0,.355,.16,12,b,.33);cone(0,.13,0,.33,.12,12,b,.12);box(0,-.02,.42,.46,.035,.32,hex('#1d2f5c'));box(0,.06,.335,.13,.11,.03,GO);blob(0,.26,0,.035,.05,6,GO)},
papir(){const p=hex('#ece4d0'),d=hex('#cfc4aa');tap(0,-.03,0,.84,.13,.6,.88,.64,d);tap(0,.05,0,.74,.4,.5,.05,.06,p);for(let i=0;i<3;i++)box(0,.12+i*.07,.262-i*.052,.34-i*.07,.018,.02,hex('#6f6858'))},
slama(){const s=hex('#e0b85a');cyl(0,-.02,0,.6,.045,16,hex('#cfa346'));cone(0,.02,0,.35,.11,12,R,.335);cone(0,.13,0,.335,.15,12,s,.27);tap(.33,.03,.1,.05,.14,.14,.03,.2,R)},
beretka(){const b=hex('#7a2f3a');cyl(0,-.03,0,.335,.08,12,hex('#5a1f2a'));cone(.05,.05,-.02,.34,.09,12,b,.45);cone(.05,.14,-.02,.45,.09,12,b,.2);cyl(.05,.22,-.02,.025,.08,6,hex('#5a1f2a'))},
lonac(){const g=hex('#8e97a5');cyl(0,-.04,0,.37,.38,14,g);cyl(0,-.06,0,.4,.05,14,hex('#b9c0cc'));for(const x of[-.43,.43])box(x,.08,0,.13,.05,.17,hex('#5c6472'));cyl(0,.34,0,.3,.02,14,hex('#737c8a'))},
slem(){const y=hex('#f0b33c');cyl(0,-.03,0,.42,.05,14,hex('#c98a22'));cone(0,.02,0,.375,.17,14,y,.32);cone(0,.19,0,.32,.12,14,y,.12);box(0,.1,0,.07,.24,.6,hex('#c98a22'));box(0,.05,.36,.17,.17,.08,hex('#4a4a55'));box(0,.075,.41,.11,.11,.03,[1,.92,.62],2.4)},
venac(){ring(14,.335,0,(x,y,z,i)=>{blob(x,y,z,.075,.13,6,hex(i%2?'#4f8a4a':'#3c6f3e'));if(i%2==0)blob(x*1.1,y+.04,z*1.1,.075,.11,7,hex(['#f0a3b8','#f3eee2','#f5d267','#c98ae0'][i/2%4]));})},
cilindar(){const k=hex('#2b2a38');cyl(0,-.03,0,.52,.045,16,hex('#1d1c28'));cyl(0,.01,0,.318,.1,14,R);cone(0,.1,0,.31,.4,14,k,.35)},
kruna(){cyl(0,-.03,0,.35,.12,10,hex('#c98f2c'));ring(10,.32,.08,(x,y,z,i)=>{cone(x,y,z,.085,i%2?.14:.24,4,GO);if(i%2==0)blob(x*1.02,y+.25,z*1.02,.035,.06,6,R)});for(const x of[-.16,0,.16])blob(x,.03,.34-Math.abs(x)*.2,.035,.06,6,x?hex('#4f9fc9'):R)},
sal(){collar(R,hex('#a83226'));tail(R,hex('#a83226'))},prugast(){const b=hex('#2f5fa5');collar(b,CR);tail(b,CR)},
marama(){const o=hex('#d9732f');collar(o,hex('#c46527'));cone(0,-.02,.235,.17,-.26,3,o);for(const[x,y]of[[-.06,-.07],[.06,-.07],[0,-.14]])box(x,y,.335-(y+.07)*-.6,.03,.03,.02,CR)},
masna(){const p=hex('#7750a3');for(const x of[-1,1])for(let i=0;i<3;i++)box(x*(.055+i*.05),-.05-i*.022,.262,.055,.1+i*.044,.06,p);box(0,-.045,.275,.07,.09,.08,hex('#553680'))},
zvono(){ring(12,.25,0,(x,y,z)=>blob(x,y+.03,z*.86,.045,.09,6,R));cone(0,-.22,.27,.1,.13,9,GO,.055);blob(0,-.08,.27,.05,.05,8,GO);cyl(0,-.235,.27,.11,.025,9,hex('#b57c22'));blob(0,-.255,.27,.03,.05,6,hex('#6b4a1a'))},
plast(){const c=hex('#8f2636'),d=hex('#6f1c2a');for(let i=0;i<5;i++){const x=(i-2)*.13;tap(x*1.9,-1.12,-.36+Math.abs(i-2)*.04,.26,1.16,.05,.15,.05,i%2?d:c,-x*.9,.16)}ring(12,.25,0,(x,y,z)=>blob(x,y+.02,z*.86,.06,.12,6,GO));}}};

/* ---------- prozor ---------- */
function wardHTML(){const m=mine(),i=m.includes(V.i)?V.i:m[0];V.i=i;V.tb??='h';const w=S.wear[i]||{},l=Object.keys(WEAR).filter(k=>WEAR[k][0]==V.tb),k=V.tr,p=k&&wprice(k);
 Promise.resolve().then(()=>{const s=ov.querySelector('.strip'),g=ov.querySelector('.wgr');stripTo(s,V.i);if(g&&V.gs)g.scrollLeft=V.gs});
 return`<div class="tm wd">${desky()?`<div class="stage" data-spin="1"><button data-wn="-1" aria-label="${_('Prethodni lik','Previous')}">‹</button><button data-wn="1" aria-label="${_('Sledeći lik','Next')}">›</button></div>`:''}
 <div class="strip">${m.map(q=>`<button data-wi="${q}" class="${q==i?'on':''}" aria-label="${nm(q)}" aria-pressed="${q==i}">${photo(q)}</button>`).join('')}</div>
 <div class="sheet tmc"><div class="row nmr"><h2>${nm(i)}</h2>${coin()}</div>
 <div class="seg wtb" role="tablist">${WTAB.map(([t,n])=>`<button data-wt="${t}" class="${V.tb==t?'on':''}" role="tab" aria-selected="${V.tb==t}">${tr(n)}</button>`).join('')}</div>
 <div class="wgr"><button data-wk="0" class="${!w[V.tb]&&!(k&&WEAR[k][0]==V.tb)?'on':''}"><i class="gd nn">${bico('x')}</i><small>${V.tb=='c'?_('Svoja','Own'):_('Ništa','None')}</small></button>${l.map(x=>`<button data-wk="${x}" class="${(k&&WEAR[k][0]==V.tb?k:w[V.tb])==x?'on':''} ${wown(x)?'':'no'}" aria-label="${tr(WEAR[x][2])}">${wpic(x)}<small>${wown(x)?tr(WEAR[x][2]):cash(wprice(x))}</small></button>`).join('')}</div>
 <p class="wtx">${k?`<b>${tr(WEAR[k][2])}.</b> ${WEAR[k][0]=='c'?_('Svraka farba dok čekaš.','The Magpie dyes it while you wait.'):tr(WEAR[k][3])}`:w[V.tb]?`<b>${tr(WEAR[w[V.tb]][2])}.</b> ${V.tb=='c'?'':tr(WEAR[w[V.tb]][3])}`:_('Kupi jednom, pa mogu da nose svi. Vidi se i na mapi i u bazi.','Buy it once and anyone can wear it. It shows on the map and at the base.')}</p>
 <div class="row acts">${B('back','Zatvori','Close',k?'':'go')}${k?`<button class="btn go" data-wbuy="${k}" ${S.coins<p?'disabled':''}>${S.coins<p?`${_('Fali ti','You need')} ${cash(p-S.coins)}`:`${_('Kupi','Buy')} ${cash(p)}`}</button>`:''}</div></div></div>`}
function wardPut(i,k){const w=S.wear[i]={...S.wear[i]},t=k?WEAR[k][0]:V.tb;if(k)w[t]=k;else delete w[t];if(!Object.keys(w).length)delete S.wear[i];V.tr='';save()}
function wardTap(d){if(V.t!='ward')return 0;const m=mine();if(d.wi||d.wn){const o=m.indexOf(V.i);V.i=d.wi||m[(o+ +d.wn+m.length)%m.length];V.dir=+d.wn||(m.indexOf(V.i)<o?-1:1);V.tr='';/* Zatvori vraća na istog lika u Timu */const p=prev[prev.length-1];if(p?.t=='team')p.i=V.i;buzz('tap');hey(V.i)}else if(d.wt){V.tb=d.wt;V.tr='';V.gs=0;buzz('tap');beep(520,.04)}
 else if(d.wk){if(d.wk=='0')wardPut(V.i,'');else if(wown(d.wk))wardPut(V.i,d.wk);else V.tr=d.wk;buzz('tap');beep(d.wk=='0'?300:660,.05)}
 else if(d.wbuy){const k=d.wbuy,p=wprice(k);if(wown(k)||S.coins<p)return 1;S.coins-=p;S.wown.push(k);wardPut(V.i,k);buzz('hit');beep(880,.09);hey(V.i);toast(_('Kupljeno. Sad mogu da nose svi.','Bought. Now anyone can wear it.'))}
 else return 0;show();return 1}
if(typeof document!='undefined')document.addEventListener?.('scroll',e=>{const t=e.target;if(V.t!='ward'||!t.classList)return;if(t.classList.contains('strip'))V.hs=t.scrollLeft;else if(t.classList.contains('wgr'))V.gs=t.scrollLeft},true);
