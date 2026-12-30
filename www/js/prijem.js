// Prvi dan na poslu (jezik, zvuk, slova, težina), kopija napretka u fajlu, podsetnik na dnevnu smenu, i aparat i pismo na stolu.
// The first day at work (language, sound, text size, difficulty), a backup of the progress in a file, a daily reminder, and the camera and the letter on the desk.

/* ===== prijava za posao ===== Vidi je samo onaj ko igru otvara prvi put. S.fst: 1 kad je potpisana. */
const firstNeed=()=>!S.fst&&!S.stars[0]&&!S.run&&!(G&&!G.over);
/* jezik telefona je prvi predlog; igrač ga menja jednim dodirom */
function firstNew(){if(!S.fst&&S.fst!==0)S.fst=0;try{if(/^(sr|hr|bs|sh|cnr|me)\b/i.test(navigator.language||''))S.lang='sr'}catch(e){}return{t:'first'}}
const homeV=()=>firstNeed()?firstNew():{t:'menu'};
const SNDF=[[['Muzika i zvuci','Music and sounds'],10,10],[['Samo zvuci','Sounds only'],0,10],[['Tišina','Silence'],0,0]],sndN=()=>SNDF.findIndex(([,m,s])=>!!S.vm==!!m&&!!S.vs==!!s);
function firstHTML(){const n=V.n||0,row=(q,k,l,on,note='')=>`<fieldset><legend><i>${q}</i></legend><div class="prjo">${l.map((x,i)=>`<button data-pf="${k}${i}" class="${i==on?'on':''}" aria-pressed="${i==on}"><i></i>${x}</button>`).join('')}</div>${note?`<small>${note}</small>`:''}</fieldset>`;
 return`<div class="sheet paper prj ${V.sg?'sg':''}"><header><img src="img/radoje-${V.sg?'joy':'talk'}.webp" alt="${_('Radoje','Radoje')}" width="640" height="800"><div><small>${_('Opština Tmurovac, noćna služba','Gloomford Council, night service')}</small><h2>${_('Prijava za posao','Job Application')}</h2><p>${_('Ja sam Radoje, tvoj zamenik. Popuni ovo i sto je tvoj. Sve možeš da promeniš i kasnije, na radiju.','I’m Radoje, your deputy. Fill this in and the desk is yours. You can change it all later, on the radio.')}</p></div></header>
 ${row(_('Jezik','Language'),'l',['Srpski','English'],S.lang=='en'?1:0)}${row(_('Zvuk','Sound'),'s',SNDF.map(x=>tr(x[0])),sndN())}${row(_('Slova','Text size'),'z',[_('Obična','Normal'),_('Veća','Large'),_('Najveća','Largest')],S.ts)}${row(_('Težina','Difficulty'),'d',[_('Lako','Easy'),_('Normalno','Normal'),_('Teško','Hard')],S.diff,[_('Pozivi čekaju duže i imaš više sreće.','Calls wait longer and you have better luck.'),_('Onako kako je zamišljeno. Dobar izbor za početak.','The way it is meant to be. A good place to start.'),_('Pozivi čekaju kraće i imaš manje sreće.','Calls wait less and luck is not on your side.')][S.diff])}
 <button class="prjs" data-a="firstgo" ${V.sg?'disabled':''}><span>${_('Potpiši ovde','Sign here')}</span><svg viewBox="0 0 220 60" aria-hidden="true"><path pathLength="1" d="M14 40C26 8 44 6 40 28S18 54 34 44 58 18 62 30s-6 18 4 12 12-20 18-14-4 20 6 14 10-28 20-24-12 34 2 28 18-32 30-26-14 26 0 22 22-18 44-16"/></svg></button><b class="prjx" aria-hidden="true">${_('Primljeno','Hired')}</b></div>`}
function firstTap(d){const k=d[0],i=+d[1];if(V.sg)return;beep(420+i*60,.05);buzz('tap');if(k=='l')S.lang=i?'en':'sr';else if(k=='s'){S.vm=SNDF[i][1];S.vs=S.vv=SNDF[i][2];setVol('vm',S.vm)}else if(k=='z')S.ts=i;else S.diff=i;applyPref();save();show()}
function firstGo(){if(V.sg)return;V.sg=1;S.fst=1;save();show();setTimeout(()=>{buzz('win');sfx('thud',.7);beep(523,.12)},calm?0:900);
 setTimeout(()=>{if(V.t!='first')return;show({t:'menu'});if(!calm&&panoCan()){panoK=1;panoTo=0;panoIn=1}},calm?700:1900)}

/* ===== aparat i pismo na ivici stola ===== */
const deskEx=()=>[...(snapOn()?['cam']:[]),'letter'];
const exBtn=()=>desky()?`${snapOn()?`<button class="mob c" data-a="snap"><b>${_('Slikaj','Photo')}</b></button>`:''}<button class="mob l" data-a="fb"><b>${_('Utisak','Feedback')}</b></button>`:'';

/* ===== kopija napretka =====
   Ceo S u običnom tekstualnom fajlu. Igrač sam bira gde ga čuva; ništa se ne šalje samo. */
const backText=()=>JSON.stringify({g:'odd-hours',v:VER,d:today(),s:{...S,run:null}});
/* fajl je mogao da menja bilo ko: prolazi samo ono što liči na napredak, a oznake se izbacuju da ne postanu deo strane */
function backRead(t){const o=parse(String(t).slice(0,3e6).replace(/</g,'‹'));if(o?.g!='odd-hours')return null;const s=o.s;
 if(!s||typeof s!='object'||!Array.isArray(s.stars)||s.stars.some(x=>typeof x!='number')||!s.h||typeof s.h!='object'||typeof s.coins!='number'||!s.solved||typeof s.solved!='object')return null;
 for(const i in s.h)if(!HERO[i]||!Array.isArray(s.h[i]?.st))return null;try{const n=load(s);n.run=null;return{s:n,d:String(o.d||'').slice(0,12),v:String(o.v||'').slice(0,12)}}catch(e){return null}}
async function backOut(){save();const n=`odd-hours-${new Date().toISOString().slice(0,10)}.txt`,f=new File([backText()],n,{type:'text/plain'});
 if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return toast(_('Kopija je napravljena','Backup made'))}catch(e){if(e.name=='AbortError')return}
 const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),5e3);toast(_('Kopija je sačuvana među preuzetim fajlovima','The backup is in your downloads'))}
async function backIn(e){const f=e.files?.[0];if(!f)return;const r=f.size<3e6?backRead(await f.text()):null;e.value='';if(!r){buzz('fail');return toast(_('Ovo nije kopija igre Odd Hours','This is not an Odd Hours backup'))}V.bk=r;delete V.sure;show()}
function backDo(){const b=V.bk;if(!b||G&&!G.over)return;/* podešavanja ostaju kakva su na ovom telefonu */for(const k of KEEP)b.s[k]=S[k];b.s.fst=1;const a=lowG();S=b.s;nameTag();popQ=[];prev=[];G=null;clearMap();sig=csig='';applyPref();if(a!=lowG())W3?.init($('#gl'),lowG());giftSeen='';save();buzz('win');show({t:'menu'});toast(_('Napredak je vraćen','Progress restored'))}
const nStar=s=>s.stars.filter(x=>x>0).length;
function backHTML(){if(dev||G&&!G.over)return'';const b=V.bk;return`<div class="bkp"><b>${_('Kopija napretka','Progress backup')}</b>${b?`<small>${_(`U fajlu: ${nStar(b.s)} pređenih smena i ${b.s.coins} novčića${b.d?`, od ${b.d}`:''}. Sada imaš ${nStar(S)} i ${S.coins}. Trenutni napredak će biti zamenjen.`,`In the file: ${nStar(b.s)} finished shifts and ${b.s.coins} coins${b.d?`, from ${b.d}`:''}. You now have ${nStar(S)} and ${S.coins}. Your current progress will be replaced.`)}</small><div class="row">${B('bkno','Ne, ostavi','No, leave it','go')}<button class="btn send" data-a="bkyes">${_('Da, zameni','Yes, replace it')}</button></div>`
 :`<small>${_('Sačuvaj napredak u fajl, pa ga vrati na novom telefonu ili posle brisanja igre.','Save your progress to a file and bring it back on a new phone or after deleting the game.')}</small><div class="row">${B('bkout','Sačuvaj kopiju','Save a backup')}<label class="btn">${_('Vrati iz fajla','Restore from file')}<input type="file" accept=".txt,.json,text/plain,application/json" data-bk="1"></label></div>`}</div>`}
if(typeof document!='undefined')document.addEventListener('change',e=>{if(e.target.dataset?.bk)backIn(e.target)});

/* ===== podsetnik ===== S.rem: 0 isključen, 1 do 3 sat iz REMH. Zakazuje se samo sedam dana unapred: ko prestane da igra, prestaje i da dobija poruke. */
const REMH=[0,18,20,22],LN=()=>native('LocalNotifications'),REMT=[
 ['Telefon na tvom stolu zvoni. Dnevna smena te čeka.','The phone on your desk is ringing. The daily shift is waiting.'],
 ['Radoje je skuvao kafu za dvoje. Jedna je tvoja.','Radoje made coffee for two. One of them is yours.'],
 ['Vule kaže da je noćas mirno. Obično tad počne.','Vule says it’s quiet tonight. That’s usually when it starts.'],
 ['Todorac se zaglavio u vratima. Niko drugi ne sme da ga gurne.','Todorac is stuck in the door. Nobody else dares to push.'],
 ['Moruna je zauzela kadu i pita gde si.','Moruna has taken the tub and is asking where you are.'],
 ['Mačka sedi na tvojoj stolici. Misli da je unapređena.','The cat is sitting in your chair. She thinks she’s been promoted.'],
 ['Baba Roga ti je isplela šal. Ima tri rukava.','Baba Roga knitted you a scarf. It has three sleeves.']];
async function remPlan(){const C=LN();if(!C||dev)return;const run=(m,o)=>C.nativePromise('LocalNotifications',m,o);try{await run('cancel',{notifications:REMT.map((_t,i)=>({id:901+i}))});if(!S.rem)return;
 const l=[],now=Date.now();for(let i=0;l.length<7&&i<9;i++){const d=new Date();d.setDate(d.getDate()+i);d.setHours(REMH[S.rem],0,0,0);if(+d<now+6e4||!i&&S.daily.d==today())continue;const k=l.length;l.push({id:901+k,title:'Odd Hours',body:tr(REMT[(d.getDate()+d.getMonth()*3)%REMT.length]),schedule:{at:d}})}
 await run('schedule',{notifications:l})}catch(e){}}
async function remSet(n){const C=LN();if(n&&C)try{const p=await C.nativePromise('LocalNotifications','requestPermissions',{});if(p?.display!='granted'){toast(_('Dozvoli obaveštenja za Odd Hours u podešavanjima telefona','Allow notifications for Odd Hours in your phone settings'));n=0}}catch(e){n=0}S.rem=n;beep(420,.04);save();if(V.t=='set')show();remPlan()}
const remHTML=()=>LN()&&!dev?`<div class="seg" role="group" aria-label="${_('Podsetnik','Reminder')}"><span>${_('Podsetnik za dnevnu smenu','Daily shift reminder')}<small>${S.rem?_('Jedna poruka dnevno, a kad odigraš, tog dana je nema.','One message a day, and none on a day you’ve already played.'):_('Isključen. Izaberi sat ako želiš poruku.','Off. Pick an hour if you’d like a message.')}</small></span><div>${REMH.map((h,i)=>`<button data-rem="${i}" class="${S.rem==i?'on':''}" aria-pressed="${S.rem==i}">${h?h+':00':_('Ne','Off')}</button>`).join('')}</div></div>`:'';
if(typeof document!='undefined')document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.rem)remPlan()});

const PRVW={first:firstHTML},PRACT={firstgo:firstGo,bkout:backOut,bkyes:backDo,bkno(){delete V.bk;show()}};
const prijemTap=d=>d.pf?(firstTap(d.pf),1):d.rem!=null?(remSet(+d.rem),1):0;
