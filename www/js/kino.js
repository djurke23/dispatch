// Bioskop sa plakatima za filmske scene i zid u bazi na kome vise tvoje slike.
// The cinema with a poster for every film scene, and the wall at the base where your own pictures hang.

/* ---------- bioskop ---------- */
const KINO=['Bioskop Mesec','The Moon Cinema'];
const kinoSeen=()=>Object.keys(FILM).filter(k=>S.film[k]),filmSec=k=>Math.round(FILM[k].s.reduce((a,s)=>a+Math.max(s.d||3,s.x?tr(s.x).length/17+1.1:0),0));
/* viđeni filmovi idu prvi, a iza njih stoje prekriveni plakati */
const kinoKs=()=>{const a=Object.keys(FILM);return[...a.filter(k=>S.film[k]),...a.filter(k=>!S.film[k])]};
const kinoInfo=(k,on)=>on?`<h2>${tr(FILM[k].n)}</h2><small>${_('Svet','World')} ${(FILM[k].town||0)+1}, ${filmSec(k)} ${_('sekundi','seconds')}</small>`:`<h2>${_('Uskoro','Coming soon')}</h2><small>${_('Ovaj film se otvara dok igraš priču.','This film opens as you play the story.')}</small>`;
function kinoHTML(){const ks=kinoKs(),n=V.n=clamp(V.n??0,0,ks.length-1),on=!!S.film[ks[n]];
 Promise.resolve().then(()=>{const r=ov.querySelector('.kir'),e=r?.children[V.n];if(!e)return;r.scrollLeft=e.offsetLeft-(r.clientWidth-e.offsetWidth)/2;kinoTilt()});
 return`<div class="kin"><i class="ksn l"></i><i class="ksn r"></i><header><h2>${tr(KINO)}</h2><small>${_('Viđeno','Seen')} ${kinoSeen().length} / ${ks.length}</small></header>
 <div class="kir" role="list">${ks.map((k,j)=>{const s=S.film[k];return`<button class="kip ${s?'':'off'}" data-kn="${j}" role="listitem" aria-label="${s?tr(FILM[k].n):_('Uskoro','Coming soon')}"><span>${s?`<img src="img/f-${k}.webp" alt="" loading="lazy"><b>${tr(FILM[k].n)}</b>`:`<em>${bico('lock')}</em><b>${_('Uskoro','Coming soon')}</b>`}</span></button>`}).join('')}</div>
 <footer><div class="kib">${kinoInfo(ks[n],on)}</div><div class="row">${B('back','Nazad','Back')}<button class="btn go" data-a="kinogo" ${on?'':'disabled'}>${bico('play')}<span>${_('Pusti film','Play the film')}</span></button></div></footer></div>`}
/* plakat u sredini je najveći, a susedi se okreću ka njemu */
function kinoTilt(){const r=ov.querySelector('.kir');if(!r||V.t!='kino')return;const m=r.scrollLeft+r.clientWidth/2;let b=0,bd=1e9;[...r.children].forEach((e,j)=>{const d=(e.offsetLeft+e.offsetWidth/2-m)/e.offsetWidth,a=Math.min(1,Math.abs(d));if(Math.abs(d)<bd){bd=Math.abs(d);b=j}if(Math.abs(d)<4)e.firstElementChild.style.transform=calm?`scale(${1-a*.14})`:`perspective(700px) rotateY(${clamp(-d*26,-34,34)}deg) scale(${1-a*.16})`;e.classList.toggle('on',Math.abs(d)<.5)});
 if(b!=V.n){V.n=b;const k=kinoKs()[b],on=!!S.film[k],i=ov.querySelector('.kib'),g=ov.querySelector('[data-a=kinogo]');if(i)i.innerHTML=kinoInfo(k,on);if(g)g.disabled=!on;buzz('tap');beep(300+b%7*30,.02)}stir()}
if(typeof document!='undefined')document.addEventListener?.('scroll',e=>{if(e.target.classList?.contains('kir'))kinoTilt()},{capture:true,passive:true});
function kinoGo(){const k=kinoKs()[V.n];if(!S.film[k]||!W3?.ok)return;const v=V;[660,520].forEach((f,n)=>beep(f,.05,n*.08));playFilm(k,()=>show(v),{again:1})}
/* ulaz iz albuma: tri poslednja plakata i vrata bioskopa */
const kinoDoor=()=>{const a=kinoSeen();return`<button class="kdo" data-a="kino" ${a.length?'':'disabled'}><span class="kfn">${a.slice(-3).map(k=>`<img src="img/f-${k}.webp" alt="" loading="lazy">`).join('')||bico('lock')}</span><span><b>${tr(KINO)}</b><small>${a.length?`${_('Filmske scene','Film scenes')}: ${a.length} / ${Object.keys(FILM).length}`:_('Filmovi se skupljaju dok igraš.','Films collect here as you play.')}</small></span></button>`};

/* ---------- zid sa slikama ----------
   Slike stoje u IndexedDB, ne u snimku igre: WALL[mesto]={bl slika, px mali mozaik za 3D ram, u adresa}. */
const WN=5,WMX=36,WMY=28;let WALL=Array(WN).fill(null),wallDb=null,wallV=0;
const wallOn=()=>!!wallDb;
function wallOpen(){if(typeof indexedDB=='undefined')return;try{const q=indexedDB.open('tmurovac',1);q.onupgradeneeded=()=>q.result.createObjectStore('wall');q.onsuccess=()=>{wallDb=q.result;const g=wallDb.transaction('wall').objectStore('wall').openCursor();g.onsuccess=()=>{const c=g.result;if(!c){wallV++;return}const v=c.value;if(c.key<WN&&v?.b&&v.px)WALL[c.key]={px:v.px,bl:new Blob([v.b],{type:'image/jpeg'})};c.continue()}};q.onerror=()=>{}}catch(e){}}
const wallUrl=j=>{const w=WALL[j];return w&&(w.u??=URL.createObjectURL(w.bl))};
async function wallPut(j,x){const old=WALL[j];if(old?.u)URL.revokeObjectURL(old.u);WALL[j]=x;wallV++;if(!wallDb)return;const b=x&&await x.bl.arrayBuffer(),t=wallDb.transaction('wall','readwrite').objectStore('wall');x?t.put({b,px:x.px},j):t.delete(j)}
/* mozaik: ista slika od 36 x 28 kvadratića, isečena na format rama */
function wallPx(s){const c=document.createElement('canvas');c.width=WMX;c.height=WMY;const x=c.getContext('2d'),k=Math.max(WMX/s.width,WMY/s.height),w=WMX/k,h=WMY/k;x.imageSmoothingQuality='high';x.drawImage(s,(s.width-w)/2,(s.height-h)*.62,w,h,0,0,WMX,WMY);const d=x.getImageData(0,0,WMX,WMY).data,o=new Uint8Array(WMX*WMY*3);for(let i=0;i<WMX*WMY;i++)for(let a=0;a<3;a++)o[i*3+a]=d[i*4+a];return o}
function wallHang(){if(!V.bl||!V.raw)return;const x={bl:V.bl,px:wallPx(V.raw)},j=WALL.findIndex(w=>!w);if(V.pic)URL.revokeObjectURL(V.pic);prev=prev.filter(p=>p.t!='wall');if(j<0)return show({t:'wall',hang:x});wallPut(j,x);wallHit();show({t:'wall',nu:j})}
const wallHit=()=>{buzz('hit');beep(210,.05);beep(180,.06,.16);beep(210,.05,.32)};
function wallHTML(){const o=V.o!=null&&WALL[V.o];if(!o&&shOn())return wall3();if(o)return`<div class="snr wlb"><img src="${wallUrl(V.o)}" alt="${_('Tvoja slika','Your picture')}"><p>${V.tip?_('Zadrži prst na slici da je sačuvaš.','Press and hold the picture to save it.'):V.sure?_('Slika će biti obrisana sa zida.','The picture will be deleted from the wall.'):''}</p><div class="row">${B('wallshut','Nazad','Back')}${V.sure?B('walldrop','Da, skini je','Yes, take it down','','','x'):B('wallask','Skini','Take down','','','x')}${B('wallsend','Pošalji','Send','go','','share')}</div></div>`;
 return`<div class="wll"><header><h2>${_('Zid sa slikama','The picture wall')}</h2><small>${V.hang?_('Zid je pun. Dodirni sliku koju menjaš.','The wall is full. Tap the picture to replace.'):_('Ovo visi u bazi. Dodirni sliku da je pogledaš.','These hang at the base. Tap a picture to look at it.')}</small></header><div class="wfs">${WALL.map((w,j)=>`<button data-wf="${j}" class="wf ${w?'':'no'} ${V.nu==j?'nu':''}" aria-label="${w?`${_('Slika','Picture')} ${j+1}`:_('Prazan ram, slikaj nešto','Empty frame, take a picture')}">${w?`<span><img src="${wallUrl(j)}" alt=""></span>`:`<i>${bico('snap')}</i>`}</button>`).join('')}</div><div class="row">${B('back','Zatvori','Close')}${V.hang||!snapOn()?'':B('snap','Slikaj','Take a picture','go')}</div></div>`}
function wallTap(d){if(d.kn!=null&&V.t=='kino'){const n=+d.kn;if(n==V.n)kinoGo();else{const r=ov.querySelector('.kir'),e=r.children[n];r.scrollTo({left:e.offsetLeft-(r.clientWidth-e.offsetWidth)/2,behavior:calm?'auto':'smooth'})}return 1}
 if(d.wf==null||V.t!='wall')return 0;const j=+d.wf;if(V.hang){wallPut(j,V.hang);wallHit();show({t:'wall',nu:j})}else if(WALL[j]){buzz('tap');show({t:'wall',o:j})}else if(snapOn())SACT.snap();return 1}
async function wallSend(){const o=V.o;if(!await sendPic(WALL[o].bl,wallUrl(o))&&V.t=='wall')show({...V,tip:1})}
const KVIEW={kino:kinoHTML,wall:wallHTML},KACT={kino:()=>sub('kino'),kinogo:kinoGo,wall:()=>sub('wall'),snaphang:wallHang,wallshut:()=>show({t:'wall'}),wallask:()=>show({...V,sure:1}),walldrop(){const j=V.o;wallPut(j,null);buzz('hit');beep(160,.12);show({t:'wall'})},wallsend:wallSend};
wallOpen();
