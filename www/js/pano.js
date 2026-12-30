// Grad iza stola: sto se prstom spusti, pa ceo ekran postane grad tvog sveta. Strelice menjaju svet.
// The town behind the desk: pull the desk down and the whole screen becomes your town. Arrows change the world.
/* svet koji stoji iza stola: onaj u kom je poslednja odigrana smena priče (S.at) */
const worldsOn=()=>[0,S.stars[9]>0?1:-1,S.stars[SEAMID]>0?2:-1,S.stars[HILLEND]>0?W4:-1].filter(w=>w>=0);
const homeT=()=>{const r=S.run&&!S.run.mode&&!S.run.cu?worldOf(S.run.lvl):null,a=r??S.at??(S.stars[LAST]&&seaNext()?worldOf(seaNext()):0);return worldsOn().includes(a)?a:0};
/* prizori koji se vide iz menija, po svetu */
const TOWNJOB=[[['krevet','stanica'],['golub','crkva'],['kvasac','pijaca'],['kazan','kafana'],['semafori','most']],[['galeb','riva'],['barke','luka'],['kipovi','solana'],['klapa','riva'],['bova','sidra'],['neon','hotel']],[['skakac','skakaonica'],['gondola','zicara'],['ovce','katun'],['izvor','banja'],['klizaci','jezero'],['turisti','vidikovac']],[['carape','gljivar'],['jegulja','skela'],['novcici','ponor'],['adresa','krtice'],['sopran','opera']]].map(l=>l.map(([k,loc],i)=>({id:'demo'+k,k,loc,st:'wait',team:[]})));
const demoJobs=()=>TOWNJOB[homeT()].filter(j=>CALL[j.k]&&LOC[j.loc]&&!TRAG.some(t=>t[2]==j.loc&&tragOn(t)));
const seenT=()=>homeT();
/* panoIn: prvi ulazak u igru, sto se diže sporije */let panoIn=0,panoK=0,panoTo=0,panoD=null,panoOff=0,panoSil='';
const panoCan=()=>V.t=='menu'&&!G&&desky()&&!newIn(),panoOpen=()=>panoTo==1&&V.t=='menu'&&!G;
/* koliko sto može da siđe; ivica ostaje da viri, i za nju se vuče nazad */
let panoS=[0,0];const panoStep=()=>{if(panoS[0]!=innerHeight+innerWidth*1e4)panoS=[innerHeight+innerWidth*1e4,Math.max(80,innerHeight-deskTop()-(innerHeight<560?48:66)-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sb'))||0))];return panoS[1]};
const panoEase=k=>k*k*(3-2*k),panoSlide=()=>panoD?.on?panoK*panoStep():panoEase(panoK)*panoStep();
function panoSet(n){panoIn=0;if(n==panoTo&&!panoD?.on)return;panoTo=n;if(n)panoOff=0;else W3?.view?.home();buzz('tap');beep(n?300:420,.05);if(calm)panoK=n}
function panoGo(d){const l=worldsOn(),n=l[(l.indexOf(seenT())+d+l.length)%l.length];if(n==seenT())return;const go=()=>{tragOut();S.at=n;save();W3?.view?.home();show()};buzz('tap');beep(520,.05);if(calm)return go();const e=document.createElement('i');e.className='pnf';document.body.append(e);setTimeout(go,230);setTimeout(()=>e.remove(),700)}
function panoTick(dt){const on=V.t=='menu'&&!G;if(!on){if(panoK||panoTo){panoK=panoTo=0;panoD=null;W3?.view?.home()}}else if(!panoD?.on)panoK=calm||Math.abs(panoTo-panoK)<(panoIn?.015:.002)?panoTo:panoK+(panoTo-panoK)*(1-Math.exp(-dt*(panoIn?2.1:7)));if(panoK==panoTo)panoIn=0;
 const c=document.body.classList;c.toggle('pano',on&&(panoTo==1||panoK>.3));c.toggle('panoin',on&&!!panoIn);if(on){const s=(deskTop()+panoSlide()).toFixed(1);if(s!=panoSil){panoSil=s;ov.style.setProperty('--sill',s+'px')}}}
const panoHTML=()=>{if(!desky())return'';const w=seenT(),c=CHAP(),ar=(d,s)=>`<button class="wld ${s}" data-a="${d<0?'panol':'panor'}" aria-label="${d<0?_('Prethodni svet','Previous world'):_('Sledeći svet','Next world')}"><i>${s=='l'?'‹':'›'}</i></button>`;
 return`<div class="pnw">${ar(-1,'l')}<div><small>${_('Svet','World')} ${w+1}</small><b>${c[w]?.[1]||''}</b><em>${tragCount(w)}</em></div>${ar(1,'r')}</div><div class="trs">${tragPins(w)}</div><div class="trc" role="status" hidden></div>${newIn()?'':`<button class="pgr" data-a="pano"><i></i><span class="pg0">${_('Pogledaj grad','See the town')}</span><span class="pg1">${_('Nazad na sto','Back to the desk')}</span></button>`}`};
const PACT={pano(){panoSet(panoTo?0:1)},panol(){panoGo(-1)},panor(){panoGo(1)}};
/* prevlačenje: nadole spušta sto, a za ivicu stola se vraća nagore */
{const on=(n,f)=>document.addEventListener(n,f);
 on('pointerdown',e=>{if(e.button||!panoCan()||panoD||e.target.closest?.('.pnw,.mtop'))return;const low=e.clientY>deskTop()+panoSlide()-34;if(panoTo&&!low)return;panoD={id:e.pointerId,x:e.clientX,y:e.clientY,k:panoK,on:0,v:0,ly:e.clientY,at:performance.now(),was:panoTo}});
 on('pointermove',e=>{const d=panoD;if(!d||d.id!=e.pointerId)return;const y=e.clientY-d.y,x=e.clientX-d.x;if(!d.on){if(Math.abs(y)<11||Math.abs(y)<Math.abs(x)*1.2||(d.was?y>0:y<0))return;d.on=1;d.y=e.clientY;return}
  const n=performance.now(),q=Math.max(8,n-d.at);d.v=d.v*.6+(e.clientY-d.ly)/q*.4;d.ly=e.clientY;d.at=n;panoK=clamp(d.k+(e.clientY-d.y)/panoStep(),0,1)});
 for(const n of['pointerup','pointercancel'])on(n,e=>{const d=panoD;if(!d||d.id!=e.pointerId)return;panoD=null;if(!d.on)return;/* klik posle prevlačenja ne otvara predmet */const f=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',f,true);setTimeout(()=>removeEventListener('click',f,true),70);
  const to=Math.abs(d.v)>.35?+(d.v>0):+(panoK>(d.was?.8:.2));/* nastavi od mesta na kom je prst stao */let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;panoEase(m)<panoK?a=m:b=m}panoK=(a+b)/2;panoTo=d.was;if(to!=d.was)panoSet(to)});
 on('keydown',e=>{if(e.key=='Escape'&&panoOpen())panoSet(0)})}
