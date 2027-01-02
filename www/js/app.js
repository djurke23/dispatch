/* Igra sa linka: dodavanje na početni ekran, rad bez interneta, nova verzija i slanje utiska.
   The web build: adding it to the home screen, playing offline, updates and sending feedback.
   VER i spisak u sw.js upisuje scripts/pack.mjs. */
const VER='0.110.0';
let instEv=null,newSW=null,swT=0,lastErr='';
try{lastErr=localStorage.getItem('tm-err')||''}catch(e){}
const errNote=(m,f,l)=>{lastErr=`${VER}: ${m||'?'} (${String(f||'').split('/').pop()}:${l||0})`.slice(0,160);try{localStorage.setItem('tm-err',lastErr)}catch(e){}};
addEventListener('error',e=>{if(e.message&&e.filename)errNote(e.message,e.filename,e.lineno)});
addEventListener('unhandledrejection',e=>errNote(e.reason?.message||e.reason));
const agent=()=>typeof navigator=='undefined'?'':navigator.userAgent||'',
 isIOS=()=>/iPhone|iPad|iPod/.test(agent())||/Macintosh/.test(agent())&&navigator.maxTouchPoints>1,
 /* pregledač unutar druge aplikacije (Instagram, Messenger, Viber): odatle ne može na početni ekran */
 inApp=()=>/FBAN|FBAV|Instagram|Viber|; wv\)/.test(agent())||isIOS()&&!/Safari\//.test(agent()),
 webApp=()=>matchMedia('(display-mode:standalone)').matches||typeof navigator!='undefined'&&!!navigator.standalone,
 canInst=()=>!!agent()&&!native()&&!webApp()&&(!!instEv||isIOS()||inApp());
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;if(V.t=='menu')show()});
addEventListener('appinstalled',()=>{instEv=null;if(V.t=='menu')show()});
async function instGo(){if(!instEv)return sub('inst');const e=instEv;instEv=null;try{e.prompt();await e.userChoice}catch(x){}show()}
function instHTML(){const st=l=>`<ol class="ins">${l.map(x=>`<li>${x}</li>`).join('')}</ol>`;
 return`<div class="sheet"><div><small>${_('Bez prodavnice i bez naloga','No store, no account')}</small><h2>${_('Igra na početnom ekranu','The game on your home screen')}</h2></div>${inApp()?`<p>${_('Ovaj link je otvoren unutar druge aplikacije, a odatle ne može. Otvori ga u pravom pregledaču:','This link is open inside another app, and it can’t be done from there. Open it in a real browser:')}</p>${st([_('Kopiraj link','Copy the link'),isIOS()?_('Otvori Safari i nalepi ga','Open Safari and paste it'):_('Otvori Chrome i nalepi ga','Open Chrome and paste it'),_('Na početnom ekranu igre dodirni „Instaliraj“','On the game’s title screen tap “Install”')])}${B('cplink','Kopiraj link','Copy link','go')}`
 :`${st([_('Dodirni dugme za deljenje, kvadrat sa strelicom nagore. Ako ga ne vidiš, prvo dodirni crtice ili tri tačke pored adrese, pa „Share“.','Tap the share button, a square with an arrow pointing up. If you can’t see it, first tap the lines or the three dots next to the address, then “Share”.'),_('Izaberi „Add to Home Screen“. Ako ga nema u prvom redu, dodirni „View More“.','Choose “Add to Home Screen”. If it isn’t there right away, tap “View More”.'),_('Potvrdi sa „Add“','Confirm with “Add”')])}<p>${_('Igra dobija svoju ikonicu, otvara se preko celog ekrana i radi bez interneta.','The game gets its own icon, opens full screen and works offline.')}</p>${S.stars[0]?`<p><b>${_('Na iPhone-u ikonica čuva svoj napredak, odvojen od pregledača, pa tamo krećeš od prve noći.','On iPhone the icon keeps its own progress, separate from the browser, so you start from the first night there.')}</b></p>`:''}`}${B('back','Zatvori','Close',inApp()?'ghost':'go')}</div>`}
/* ===== rad bez interneta ===== Na računaru sa kog se igra pravi ostaje isključeno, da se izmene vide odmah (uključuje se sa ?sw). */
function webBoot(){if(!agent()||!navigator.serviceWorker||native()||/^(localhost|127\.)/.test(location.hostname)&&!/[?&]sw\b/.test(location.search))return;
 if(webApp())navigator.storage?.persist?.().catch?.(()=>{});
 setTimeout(()=>navigator.serviceWorker.register('sw.js').then(r=>{const got=()=>{if(r.waiting&&navigator.serviceWorker.controller&&newSW!=r.waiting){newSW=r.waiting;if(V.t=='menu')show()}};
  got();r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state=='installed')got()})});swT=Date.now();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-swT>18e5){swT=Date.now();r.update().catch(()=>{})}})}).catch(()=>{}),3000)}
function updGo(){if(!newSW)return;navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});newSW.postMessage('go')}
/* ===== utisak ===== Ništa se ne šalje samo: otvara se deljenje, pa igrač bira kome šalje. */
const FBQ=[[['Kako ti je bilo?','How was it?'],[['Super','Great'],['Onako','So-so'],['Dosadno','Boring']]],
 [['Težina','Difficulty'],[['Prelako','Too easy'],['Taman','Just right'],['Preteško','Too hard']]],
 [['Da li je sve bilo jasno?','Was everything clear?'],[['Jeste','Yes'],['Uglavnom','Mostly'],['Ne baš','Not really']]]];
const fbNew=()=>({t:'fb',a:[-1,-1,-1],tx:''}),escT=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function phone(){const u=agent(),/* Safari u „OS 18_7“ ne govori istinu, prava verzija je iza „Version/“ */i=/Version\/(\d+\.\d+)/.exec(u),a=/Android (\d+)(?:; ([^;)]+))?/.exec(u);return a?`Android ${a[1]}${a[2]&&a[2]!='K'?' '+a[2]:''}`:isIOS()?`iPhone/iPad${i?' iOS '+i[1]:''}`:/Windows/.test(u)?'Windows':/Mac/.test(u)?'Mac':u?'Linux':'?'}
function fbText(v){const w=typeof screen=='object'?`${screen.width}x${screen.height}`:'',n=S.stars.filter(x=>x>0).length;
 return[`Odd Hours ${VER}, ${_('utisak','feedback')}`,...FBQ.map((q,i)=>v.a[i]<0?'':`${tr(q[0]).replace(/(\w)$/,'$1:')} ${tr(q[1][v.a[i]])}`),v.tx.trim(),`(${_('pređeno smena','shifts finished')}: ${n}, ${phone()}, ${w}${native()||webApp()?', '+_('instalirana','installed'):''}${S.low?', '+_('štedljiva grafika','battery saver'):''}${W3?.ok?'':', '+_('bez 3D grafike','no 3D')}${lastErr?`, ${_('greška','error')}: ${lastErr}`:''})`].filter(x=>x).join('\n')}
const fbHTML=()=>`<div class="sheet fbk"><div><small>${_('Probna verzija','Test version')} ${VER}</small><h2>${_('Pošalji utisak','Send feedback')}</h2></div>${FBQ.map((q,i)=>`<h3>${tr(q[0])}</h3><div class="chps">${q[1].map((o,j)=>`<button class="chp ${V.a[i]==j?'on':''}" data-fb="${i}${j}" aria-pressed="${V.a[i]==j}">${tr(o)}</button>`).join('')}</div>`).join('')}
 <textarea id="fbt" rows="4" maxlength="1200" aria-label="${_('Tvoja poruka','Your message')}" placeholder="${_('Šta je bilo nejasno, dosadno ili je puklo?','What was unclear, boring or broken?')}">${escT(V.tx)}</textarea>
 <p><small>${_('Biraš kome šalješ. U poruku ulaze i verzija, broj pređenih smena i vrsta telefona.','You choose who gets it. The message also includes the version, the number of finished shifts and the type of phone.')}</small></p>
 ${V.sh?`<div class="est" style="user-select:text;-webkit-user-select:text;white-space:pre-wrap">${escT(V.sh)}</div>`:''}<div class="row">${B('back','Nazad','Back')}${B('fbgo','Pošalji','Send','go')}</div></div>`;
function fbTap(d){const i=+d[0],j=+d[1];V.a[i]=V.a[i]==j?-1:j;beep(420,.04);show()}
/* deljenje, pa kopiranje: vraća 1 kad je podeljeno, 2 kad je kopirano, 0 kad je igrač odustao, -1 kad ne može nijedno */
async function sendText(t){try{if(navigator.share){await navigator.share({text:t});return 1}}catch(e){if(e?.name=='AbortError')return 0}try{await navigator.clipboard.writeText(t);return 2}catch(e){return-1}}
async function fbSend(){const v=V;if(v.a.every(x=>x<0)&&!v.tx.trim())return toast(_('Izaberi bar jedan odgovor ili napiši nešto','Pick at least one answer or write something'));
 const t=fbText(v),r=await sendText(t);if(!r)return;if(r<0){v.sh=t;if(V==v)show();return toast(_('Označi tekst i kopiraj ga','Select the text to copy it'))}
 S.fb=VER;lastErr='';try{localStorage.removeItem('tm-err')}catch(e){}save();if(V==v)ACT.back();toast(r==2?_('Utisak je kopiran, nalepi ga u poruku','Feedback copied, paste it into a message'):_('Hvala na pomoći!','Thank you for helping!'))}
async function linkCopy(){try{await navigator.clipboard.writeText(location.origin+location.pathname);toast(_('Link je kopiran','Link copied'))}catch(e){toast(location.origin+location.pathname)}}
/* na kraju smene pita jednom po verziji, i to tek posle druge smene ili posle poraza */
const fbAsk=()=>!G.mode&&S.fb!=VER&&(G.lvl>0||!V.win)?`<button class="btn" data-a="fb">${_('Kako ti se čini igra?','How do you like the game?')}<br><small>${_('Pošalji utisak, traje pola minuta','Send feedback, it takes half a minute')}</small></button>`:'';
const menuTop=()=>`<div class="mtop">${dev?`<button class="lang nu" data-a="dev">${_('Proba','Test')}</button>`:''}${newSW?`<button class="lang nu" data-a="upd">${_('Nova verzija','Update')}</button>`:canInst()?`<button class="lang" data-a="inst">${_('Instaliraj','Install')}</button>`:''}${desky()?'':`<button class="lang" data-a="lang">${_('English','Srpski')}</button><button class="lang" data-a="fb">${_('Utisak','Feedback')}</button>${snapOn()?`<button class="lang" data-a="snap">${_('Slikaj','Photo')}</button>`:''}`}</div>`;
const appSet=()=>`<div class="row">${newSW&&!G?B('upd','Pređi na novu verziju','Switch to the new version','go'):''}${canInst()?B('inst','Dodaj na početni ekran','Add to home screen'):''}<button class="btn" data-a="news0">${_('Šta je novo','What’s new')}${newsNew()?' <em class="bdg">1</em>':''}</button>${B('fb','Pošalji utisak','Send feedback')}</div>${dev?B('dev','Režim za probu','Test mode'):''}<button class="ver" data-a="ver">${_('Verzija','Version')} ${VER}</button>`;
const AVIEW={inst:instHTML,fb:fbHTML},AACT={set0:()=>show({t:'set'}),inst:instGo,upd:updGo,cplink:linkCopy,fb(){prev.push(V);show(fbNew())},fbgo:fbSend};
