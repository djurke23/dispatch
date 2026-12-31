// Trofeji u bazi i slavlje posle velikog protivnika / Trophies at the base and the party after a major foe
// Učitava se posle druzenje.js. TROF (šta stoji gde) je u trofeji.js, mesta igrača u setnja.js.
const trofs=()=>FOEK.filter(k=>TROF[k]&&foeSt(k)==2);
const trofBtns=ar=>trofs().filter(k=>TROF[k][0]==ar).map(k=>`<button class="trf ${S.trf.includes(k)?'':'nw'}" data-trf="${k}" data-at="t_${k}" aria-label="${_('Trofej','Trophy')}: ${tr(TROF[k][2])}">${S.trf.includes(k)?'':`<i>${_('novo','new')}</i>`}</button>`).join('');
const trofNew=()=>trofs().filter(k=>!S.trf.includes(k)&&(TROF[k][0]=='soba'||S.base[TROF[k][0]]>0)).length;
/* gde stoji trofej, za dosije */
const trofTx=k=>{const a=TROF[k][0];return`${tr(TROF[k][2])}, ${a=='soba'?_('u bazi','at the base'):S.base[a]>0?a=='dvor'?_('u dvorištu','in the yard'):_('na terasi','on the terrace'):a=='dvor'?_('čeka da se otvori dvorište','waiting for the yard to open'):_('čeka da se otvori terasa','waiting for the terrace to open')}`};
function trofTap(d){if(!d.trf||V.t!='base')return 0;const k=d.trf;if(!S.trf.includes(k)){S.trf.push(k);save();ov.querySelector(`[data-trf="${k}"]`)?.classList.remove('nw');ov.querySelector(`[data-trf="${k}"] i`)?.remove()}buzz('perfect');W3?.room?.shine?.('t_'+k);beep(523,.12);beep(784,.2,.09);toast2([`${TROF[k][2][0]}. ${TROF[k][3][0]}`,`${TROF[k][2][1]}. ${TROF[k][3][1]}`],1);return 1}
/* ---------- slavlje: od pobede nad velikim protivnikom do sledeće smene priče ---------- */
const FETX=[['Večeras niko ne pere sudove. Zmaj, oblak ili voz, svejedno: ko padne, tome se nazdravi.','Nobody is doing the dishes tonight. Dragon, cloud or train, it doesn’t matter: whoever goes down gets a toast.'],['Radoje je izgovorio zdravicu od jedanaest strana. Slušali su strane jedan i jedanaest.','Radoje gave an eleven-page speech. They listened to pages one and eleven.'],['Neko je pustio muziku. Niko ne priznaje ko, a svi znaju korake.','Somebody put music on. Nobody will say who, but everyone knows the steps.']];
const feteOn=()=>!!S.fete&&(!G||!!G.over)&&!!FOE[S.fete.f],feteAr=()=>S.base.dvor>0?'dvor':'soba',feteIn=()=>feteOn()&&V.t=='base'&&!V.nook;
const feteBtn=()=>feteOn()&&areaIs()==feteAr()?`<button class="btn go nti dub ftb" data-a="fete"><img src="img/${S.fete.f=='kvar'?'kvar':S.fete.f}.webp" alt=""><span>${S.fete.k?_('Još jednom!','Once more!'):_('Nazdravi','Raise a glass')}</span></button>`:'';
/* kratko kolo u sedam osmina, uživo: samo kad se uđe na slavlje i kad se nazdravi */
let feteT=0;const feteTune=()=>{if(performance.now()-feteT<9000)return;feteT=performance.now();const u=.155,M=[[587,3],[740,2],[659,2],[587,3],[494,2],[440,2],[494,3],[587,2],[659,2],[587,3],[587,4]];let t=.1;for(const[f,n]of M){beep(f,u*n*.92,t);beep(f/2,u*n*.5,t);t+=u*n}for(let b=0;b<4;b++)for(const k of[0,3,5])beep(k?196:147,.09,.1+(b*7+k)*u)};
/* pri ulasku na slavlje; vraća 1 kad je prvi put */
function feteIn1(){if(!feteOn()||S.fete.s)return 0;S.fete.s=1;save();arNow=feteAr();feteTune();return 1}
const FETACT={fete(){const f=S.fete;if(!f)return;W3?.room?.cheer?.();buzz('win');feteTune();const first=!f.k;f.k=(f.k||0)+1;if(first){for(const i of mine())bondUp(i,1);save();show()}toast2(first?[`Živeli! ${tr2(FOE[f.f].n,0)}: rešeno. Poverenje celog tima +1.`,`Cheers! ${tr2(FOE[f.f].n,1)}: dealt with. Trust of the whole team +1.`]:FETX[(f.k-2)%FETX.length],1)}};
const tr2=(p,j)=>p[j];
