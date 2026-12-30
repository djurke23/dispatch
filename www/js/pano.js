// Grad iza stola: sto se prstom spusti, pa ceo ekran postane grad tvog sveta. Strelice menjaju svet.
// The town behind the desk: pull the desk down and the whole screen becomes your town. Arrows change the world.
/* svet koji stoji iza stola: onaj u kom je poslednja odigrana smena priče (S.at) */
const worldsOn=()=>[0,S.stars[9]>0?1:-1,S.stars[SEAMID]>0?2:-1].filter(w=>w>=0);
const homeT=()=>{const r=S.run&&!S.run.mode&&!S.run.cu?worldOf(S.run.lvl):null,a=r??S.at??(S.stars[LAST]&&seaNext()?worldOf(seaNext()):0);return worldsOn().includes(a)?a:0};
/* prizori koji se vide iz menija, po svetu */
const TOWNJOB=[[['krevet','stanica'],['golub','crkva'],['kvasac','pijaca'],['kazan','kafana'],['semafori','most']],[['galeb','riva'],['barke','luka'],['kipovi','solana'],['klapa','riva'],['bova','sidra'],['neon','hotel']],[['skakac','skakaonica'],['gondola','zicara'],['ovce','katun'],['izvor','banja'],['klizaci','jezero'],['turisti','vidikovac']]].map(l=>l.map(([k,loc],i)=>({id:'demo'+k,k,loc,st:'wait',team:[]})));
const demoJobs=()=>seenT()==W4?JOB4:TOWNJOB[homeT()].filter(j=>CALL[j.k]&&LOC[j.loc]&&!TRAG.some(t=>t[2]==j.loc&&tragOn(t)));
/* svet 4 se samo gleda: ne pamti se kao svet za stolom */
let pano4=0;const seenT=()=>pano4&&V.t=='menu'&&!G?W4:homeT();
const JOB4=[['d4a','gljivar',[['svet',['f0','f2','f4'],{w:2.6,do:'talk'}]]],['d4b','skela',[['svetla',[1,.7,.3],{n:6}]]],['d4c','ponor',[['svetla',[.3,.95,.9],{n:12}],['svet',['f3'],{do:'raise',p:[[-1.6,1]]}]]],['d4d','krtice',[['jato','list',{n:7}],['svet',['miner'],{do:'walk',p:[[.4,.6]]}]]],['d4e','opera',[['kruzi','palazvezda',{n:4,y:2,k:.35}],['svet',['f1','spook'],{do:'dance',p:[[-.7,.4],[.7,.4]]}]]]].map(([id,loc,d])=>({id,k:'',loc,d,st:'trag',team:[],z:1.3}));
/* panoIn: prvi ulazak u igru, sto se diže sporije */let panoIn=0,panoK=0,panoTo=0,panoD=null,panoOff=0,panoSil='';
const panoCan=()=>V.t=='menu'&&!G&&desky()&&!newIn(),panoOpen=()=>panoTo==1&&V.t=='menu'&&!G;
/* koliko sto može da siđe; ivica ostaje da viri, i za nju se vuče nazad */
let panoS=[0,0];const panoStep=()=>{if(panoS[0]!=innerHeight+innerWidth*1e4)panoS=[innerHeight+innerWidth*1e4,Math.max(80,innerHeight-deskTop()-(innerHeight<560?48:66)-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sb'))||0))];return panoS[1]};
const panoEase=k=>k*k*(3-2*k),panoSlide=()=>panoD?.on?panoK*panoStep():panoEase(panoK)*panoStep();
function panoSet(n){panoIn=0;if(n==panoTo&&!panoD?.on)return;if(!n&&pano4){/* sto se vraća u pravi svet */pano4=0;show()}panoTo=n;if(n)panoOff=0;else W3?.view?.home();buzz('tap');beep(n?300:420,.05);if(calm)panoK=n}
function panoGo(d){const l=[...worldsOn(),W4],n=l[(l.indexOf(seenT())+d+l.length)%l.length];if(n==seenT())return;const go=()=>{tragOut();pano4=n==W4?1:0;if(!pano4){S.at=n;save()}W3?.view?.home();show()};buzz('tap');beep(520,.05);if(calm)return go();const e=document.createElement('i');e.className='pnf';document.body.append(e);setTimeout(go,230);setTimeout(()=>e.remove(),700)}
function panoTick(dt){const on=V.t=='menu'&&!G;if(!on){pano4=0;if(panoK||panoTo){panoK=panoTo=0;panoD=null;W3?.view?.home()}}else if(!panoD?.on)panoK=calm||Math.abs(panoTo-panoK)<(panoIn?.015:.002)?panoTo:panoK+(panoTo-panoK)*(1-Math.exp(-dt*(panoIn?2.1:7)));if(panoK==panoTo)panoIn=0;
 const c=document.body.classList;c.toggle('pano',on&&(panoTo==1||panoK>.3));c.toggle('panoin',on&&!!panoIn);if(on){const s=(deskTop()+panoSlide()).toFixed(1);if(s!=panoSil){panoSil=s;ov.style.setProperty('--sill',s+'px')}}}
const panoHTML=()=>{if(!desky())return'';const w=seenT(),c=[...CHAP(),[0,tr(W4N)]],ar=(d,s)=>`<button class="wld ${s}" data-a="${d<0?'panol':'panor'}" aria-label="${d<0?_('Prethodni svet','Previous world'):_('Sledeći svet','Next world')}"><i>${s=='l'?'‹':'›'}</i></button>`;
 return`<div class="pnw">${ar(-1,'l')}<div><small>${_('Svet','World')} ${w+1}</small><b>${c[w]?.[1]||''}</b><em>${w==W4?tr(W4T).split('. ')[0].replace(/\.$/,'')+'.':tragCount(w)}</em></div>${ar(1,'r')}</div>${w==W4?`<b class="soon4 pn">${SOON()}</b>`:`<div class="trs">${tragPins(w)}</div><div class="trc" role="status" hidden></div>`}${newIn()?'':`<button class="pgr" data-a="pano"><i></i><span class="pg0">${_('Pogledaj grad','See the town')}</span><span class="pg1">${_('Nazad na sto','Back to the desk')}</span></button>`}`};
const PACT={pano(){panoSet(panoTo?0:1)},panol(){panoGo(-1)},panor(){panoGo(1)}};
/* prevlačenje: nadole spušta sto, a za ivicu stola se vraća nagore */
{const on=(n,f)=>document.addEventListener(n,f);
 on('pointerdown',e=>{if(e.button||!panoCan()||panoD||e.target.closest?.('.pnw,.mtop'))return;const low=e.clientY>deskTop()+panoSlide()-34;if(panoTo&&!low)return;panoD={id:e.pointerId,x:e.clientX,y:e.clientY,k:panoK,on:0,v:0,ly:e.clientY,at:performance.now(),was:panoTo}});
 on('pointermove',e=>{const d=panoD;if(!d||d.id!=e.pointerId)return;const y=e.clientY-d.y,x=e.clientX-d.x;if(!d.on){if(Math.abs(y)<11||Math.abs(y)<Math.abs(x)*1.2||(d.was?y>0:y<0))return;d.on=1;d.y=e.clientY;return}
  const n=performance.now(),q=Math.max(8,n-d.at);d.v=d.v*.6+(e.clientY-d.ly)/q*.4;d.ly=e.clientY;d.at=n;panoK=clamp(d.k+(e.clientY-d.y)/panoStep(),0,1)});
 for(const n of['pointerup','pointercancel'])on(n,e=>{const d=panoD;if(!d||d.id!=e.pointerId)return;panoD=null;if(!d.on)return;/* klik posle prevlačenja ne otvara predmet */const f=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',f,true);setTimeout(()=>removeEventListener('click',f,true),70);
  const to=Math.abs(d.v)>.35?+(d.v>0):+(panoK>(d.was?.8:.2));/* nastavi od mesta na kom je prst stao */let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;panoEase(m)<panoK?a=m:b=m}panoK=(a+b)/2;panoTo=d.was;if(to!=d.was)panoSet(to)});
 on('keydown',e=>{if(e.key=='Escape'&&panoOpen())panoSet(0)})}
