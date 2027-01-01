// Kraj smene, zid sa slikama, pauza i lična karta lika kao 3D ekrani. Prizore crta zora.js, a bez WebGL-a ostaju stari prozori.
// The end of a shift, the picture wall, the pause and a hero's file as 3D screens. zora.js draws the scenes; without WebGL the old windows stay.
const krKind=()=>V.t=='end'&&!V.dt?'kraj':V.t=='wall'&&!(V.o!=null&&WALL[V.o])?'zid':V.t=='pause'&&G?'pauza':V.t=='dva'&&dvCall()?'dva':V.t=='grad'?'grad':'';

/* ---------- kraj smene ---------- */
/* šta još čeka u detaljima: poeni, talenti i veštine */
const endTodo=()=>daily()?0:G.team.filter(i=>S.h[i].pts||S.h[i].l>=TLVL&&S.tal[i]==null).length+(meFree()>0?1:0);
const endStars=()=>G.mode==3||!G.mode?V.win?V.st:0:G.cu?.k=='week'&&V.win?V.st:null;
const endSay=()=>{if(G.mode)return'';const q=LEVEL[G.lvl].out;return V.win?S.gone[q[0]]?[`radoje`,_('Prošlo je i ovo. Skuvao sam jednu kafu previše, iz navike.','That’s over too. I made one coffee too many, out of habit.')]:[q[0],_(q[1],q[2])]:['radoje',helpN(G.lvl)?_(`Sledeći put sam na vezi sa tobom: šansa je veća za ${3*helpN(G.lvl)}%.`,`Next time I’m on the line with you: the odds are ${3*helpN(G.lvl)}% better.`):_('Iskustvo i novac ostaju. Skuvaću novu kafu, pa idemo ispočetka.','You keep the experience and the money. I’ll make more coffee and we’ll go again.')]};
function end3(){const st=endStars(),q=endSay(),n=endTodo(),go=gradEnd()?B('grad','Izaberi šta se gradi','Choose what to build','go'):endGo(),gl=G.goals?.length,m=tallyOf(G.rep||[])[0],ach=G.ach||[],nw=[G.clw?`<button class="enc" data-a="inv">${bico('inv')||''}<span>${_('Nov trag je na tabli','A new clue is on the board')}</span></button>`:'',...ach.slice(0,2).map(k=>`<div class="enc">${medal(k,achOf(k)[5])}<span>${tr(achOf(k)[1])}</span></div>`),openedHTML(),!G.mode&&G.lvl==9&&V.win&&!S.stars[SEA]?`<div class="up"><b>${_('Novi grad: Suvi Zaton','A new town: Dry Cove')}</b><br>${_('Svet 2 te čeka na mapi svih smena.','World 2 is waiting on the map of all shifts.')}</div>`:'',!G.mode&&G.lvl==SEAMID&&V.win&&!S.stars[HILL]?hillNote():'',!G.mode&&G.lvl==HILLEND&&V.win&&!S.stars[DNO]?dnoNote():''].filter(Boolean).join('');
 return nvw('kraj',`<small>${endSub()}</small><h2>${endTitle()}</h2>${st!=null?`<span class="sro" role="img" aria-label="${_('Zvezdice','Stars')}: ${st}/3"></span>`:''}`,(G.rep?.length?tallyOf(G.rep).map(x=>x.i):G.team).slice(0,5).map(i=>shB(i,`data-kh="${i}"`,nm(i))).join(''),
 `${nkTiles([G.mode==1||G.mode==2||G.mode==3?[_('Poeni','Points'),G.score]:0,[_('Rešeno','Solved'),`${G.ok}<i class="enm">/ ${G.ok+G.bad}</i>`],gl?[_('Zadaci','Goals'),`${G.goals.filter(g=>g.d).length}<i class="enm">/ ${gl}</i>`]:0,G.cu?.k=='own'?0:[_('Zarada','Earned'),cash(G.coins,'+')]])}
 ${m?.w?`<button class="enc mv" data-a="review">${photo(m.i,'',won(m.i,1))}<span><small>${_('Zvezda noći','Star of the night')}</small><b>${nm(m.i)}</b></span><em>${_('rešeno','solved')} ${m.w}${m.up>0?`, ${_('nov nivo','new level')} ${S.h[m.i].l}`:''}</em><i>›</i></button>`:''}
 ${nw?`<div class="enx">${nw}</div>`:''}${q?`<div class="enq">${photo(q[0],'',V.win?'joy':'talk')}<p>${q[1]}</p></div>`:''}
 <div class="row acts"><button class="btn ${n?'nu':''}" data-a="enddt">${n?_('Raspodeli poene','Spend points'):_('Detalji','Details')}${n?`<i class="enb">${n}</i>`:''}</button>${newOn()?'':B('menu','Meni','Menu')}${B('again','Ponovo','Again',/class="btn[^"]*\bgo\b/.test(go)?'':'go')}${go}</div>`,V.win?'':'lost')}

/* ---------- zid sa slikama ---------- */
function wall3(){const n=WALL.filter(Boolean).length;return nvw('zid',`<h2>${_('Zid sa slikama','The picture wall')}</h2><small>${n} / ${WN}</small>`,WALL.map((w,j)=>shB(j,`data-wf="${j}"`,w?`${_('Slika','Picture')} ${j+1}`:_('Prazan ram, slikaj nešto','Empty frame, take a picture'))).join(''),
 `<div class="shi"><p>${V.hang?_('Zid je pun. Dodirni sliku koju menjaš.','The wall is full. Tap the picture to replace.'):n>1?_('Dodirni sliku da je pogledaš, ili je prevuci u drugi ram.','Tap a picture to look at it, or drag it to another frame.'):n?_('Dodirni sliku da je pogledaš. Prazni ramovi čekaju nove.','Tap a picture to look at it. The empty frames are waiting for more.'):_('Slikaj ekipu i okači sliku. Ovaj zid se vidi i u bazi.','Photograph the team and hang the picture. You can see this wall at the base too.')}</p></div><div class="row acts">${B('back','Zatvori','Close',V.hang||!snapOn()?'go':'')}${V.hang||!snapOn()?'':B('snap','Slikaj','Take a picture','go')}</div>`)}
const wallTex=j=>{const w=WALL[j];if(!w)return null;const u=wallUrl(j),m=imgAt(u,u);return m?{k:'zw'+u,c:()=>cnv(600,480,(x,W,H)=>{const k=Math.max(W/m.width,H/m.height);x.drawImage(m,(W-m.width*k)/2,(H-m.height*k)*.62,m.width*k,m.height*k)})}:null};
const wallNone=()=>cnv(480,384,(x,w,h)=>{papir(x,w,h,'#b79f78');x.strokeStyle='#6a4a2a';x.lineWidth=5;x.setLineDash([16,12]);x.strokeRect(26,26,w-52,h-52);x.setLineDash([]);x.lineWidth=9;x.lineJoin='round';x.strokeRect(170,140,140,92);x.strokeRect(212,118,56,22);x.beginPath();x.arc(240,186,29,0,7);x.stroke();txt(x,_('Mesto za tvoju sliku','A place for your picture'),w/2,296,w-90,34,1,'#4a3018')});
let wlD=null;
if(typeof document!='undefined'){let sup=0;const at=e=>{const b=e.target.closest?.('.s-zid [data-wf]');return b?+b.dataset.wf:-1};
 document.addEventListener?.('pointerdown',e=>{wlD=null;sup=0;const i=at(e);if(krKind()=='zid'&&!V.hang&&i>=0&&WALL[i])wlD={i,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,on:0}});
 document.addEventListener?.('pointermove',e=>{if(!wlD)return;wlD.x=e.clientX;wlD.y=e.clientY;if(!wlD.on&&Math.hypot(wlD.x-wlD.x0,wlD.y-wlD.y0)>11){wlD.on=sup=1;buzz('tap');beep(360,.05)}if(wlD.on){const b=document.elementsFromPoint(e.clientX,e.clientY).find(q=>q.dataset?.wf);wlD.hot=b?+b.dataset.wf:null}stir(400)});
 document.addEventListener?.('pointerup',()=>{const d=wlD;wlD=null;if(d?.on&&d.hot!=null&&d.hot!=d.i){const a=WALL[d.i],b=WALL[d.hot];/* adrese slika ostaju, samo menjaju mesto */const A=a&&{bl:a.bl,px:a.px},B0=b&&{bl:b.bl,px:b.px};wallPut(d.hot,A);wallPut(d.i,B0);wallHit();show({t:'wall',nu:d.hot})}});
 document.addEventListener?.('pointercancel',()=>{wlD=null});
 document.addEventListener?.('click',e=>{if(sup){sup=0;if(V.t=='wall'){e.stopPropagation();e.preventDefault()}}},true)}

/* ---------- pauza ---------- */
const hMin=()=>1320+(G?Math.min(480,480*G.t/G.dur):0);
const pauN=i=>{const h=G.h[i];return h.hurt?_('povreda','hurt'):h.s=='ready'?h.mood<30?_('umor','tired'):_('čeka poziv','waiting for a call'):/rest/.test(h.s)?_('odmor','resting'):_('na terenu','out')};
function pause3(){const m=Math.floor(hMin())%1440,hh=String(m/60|0).padStart(2,'0')+':'+String(m%60/10|0)+'0',T=[...G.team].sort((a,b)=>G.h[a].mood-G.h[b].mood),low=T.filter(i=>G.h[i].mood<40||G.h[i].hurt),max=ngCap();
 return nvw('pauza',`<small>${runTx(G)}</small><h2>${V.res?_('Tu si stao','You stopped here'):_('Pauza','Paused')}</h2>`,'',
 `${nkTiles([G.mode==1?[_('Talas','Wave'),G.wave]:[_('Vreme','Time'),hh],[_('Rešeno','Solved'),`${G.ok}<i class="enm">/ ${G.ok+G.bad}</i>`],G.mode==3?[_('Grad','Town'),Math.round(G.city)+'%']:[_('Poverenje','Trust'),`${G.trust}<i class="enm">/ ${max}</i>`]])}
 ${G.goals?.length?`<div class="pzg">${goalLi()}</div>`:''}
 <div class="pzt"><small>${low.length?_('Predah bi prijao: ','A breather would help: ')+low.slice(0,3).map(nm).join(', '):_('Tim je odmoran','The team is rested')}</small><div style="--n:${T.length}">${T.map(i=>`<span class="${G.h[i].hurt?'hu':G.h[i].mood<40?'lo':''}" role="img" aria-label="${nm(i)}: ${Math.round(G.h[i].mood)}%">${photo(i,'',worn(i))}<u><i style="height:${Math.round(G.h[i].mood)}%"></i></u></span>`).join('')}</div></div>
 <div class="pzb">${B('help','Uputstvo','Manual')}${B('set','Podešavanja','Settings')}${snapOn()?B('snap','Slikaj','Photo'):''}${V.sure?`<button class="btn send" data-a="again">${_('Sigurno? Briše se','Sure? Erases it')}</button>`:B('again0','Ispočetka','Restart')}</div>
 <div class="row acts">${B('menu','U meni','To menu')}${B('close','Nastavi','Resume','go','','play')}</div><small class="pzs">${_('Smena se čuva i kad izađeš.','The shift is saved even if you quit.')}</small>`)}
const pauTex=()=>{const g=G.goals||[],k='pz'+S.lang+g.map(x=>x.k+x.d).join()+G.lvl;return{k,c:()=>cnv(480,600,(x,w,h)=>{papir(x,w,h,'#e9dcbc');x.fillStyle='#b5341f';x.fillRect(0,92,w,4);txt(x,_('Noćas','Tonight'),w/2,74,w-60,58,1,'#2a1a0e');x.strokeStyle='#7a9ac055';x.lineWidth=2;for(let y=150;y<h-20;y+=52){x.beginPath();x.moveTo(20,y);x.lineTo(w-20,y);x.stroke()}g.slice(0,3).forEach((q,i)=>{const y=150+i*150;x.strokeStyle='#2a1a0e';x.lineWidth=5;x.strokeRect(30,y-8,42,42);if(q.d){x.strokeStyle='#2f7a3a';x.lineWidth=9;x.beginPath();x.moveTo(36,y+12);x.lineTo(50,y+28);x.lineTo(78,y-14);x.stroke()}const s=goalTx(q).replace(/<[^>]*>/g,'');txt(x,s,w/2+44,y+28,w-130,36,3,'#33405e')})})}};

/* ---------- lična karta lika u smeni ---------- */
function hero3(){const i=V.id,h=S.h[i],g=G?.h?.[i],L=[];V.i=i;
 L.push([_('Osobine','Stats'),`<div class="hpn">${radar(null,eff(i))}<div>${STAT.map((s,k)=>`<span>${icon(k)}${tr(s)}<b>${eff(i)[k]}</b></span>`).join('')}</div></div>`]);
 L.push(...heroCards(i).filter(c=>!/data-eq=|data-show=/.test(c[1])).map(c=>c[1].includes('data-swap')?[c[0],c[1].replace(/<button class="eq" data-swap[^]*$/,'')]:c));
 if(!daily()){L.push([_('Lična misija','Personal mission'),`<p>${S.pm[i]?tr(PLUS[i]):h.l>1?_('Čeka te u nekoj od sledećih smena.','Waiting in one of your next shifts.'):_('Otključava se na nivou 2, ili kad ti veruje.','Unlocks at level 2, or once they trust you.')}</p>`]);
  if(h.l<MLVL)L.push([_('Majstorska moć','Master power')+': '+tr(MASTER[i][0]),`<p>${_(`Na nivou ${MLVL}. `,`At level ${MLVL}. `)}${tr(MASTER[i][1])}</p>`])}
 if(item(i))L.push([tr(ITEM[item(i)][0]),`<p>${tr(ITEM[item(i)][1])}</p>`]);
 const n=V.hc=Math.min(V.hc||0,L.length-1),T=(G?.team||mine());Promise.resolve().then(()=>{const e=ov.querySelector('.hcs'),s=ov.querySelector('.strip');stripTo(s,i);if(e?.clientWidth)e.scrollLeft=e.clientWidth*n});
 return`<div class="tm hr3"><div class="stage" data-spin="1"></div><div class="strip">${T.map(k=>`<button data-hero="${k}" class="${k==i?'on':''}" aria-label="${nm(k)}" aria-pressed="${k==i}">${photo(k)}</button>`).join('')}</div>
 <div class="sheet tmc"><div class="row nmr">${photo(i,'class="nmi"',isWolf(i)?'wolf':'')}<h2>${nm(i)}</h2><small>${daily()?_('osnovne osobine','base stats'):_('Nivo','Level')+' '+h.l}</small></div>
 ${daily()?'':`<div class="hxp"><u><i style="width:${Math.min(100,100*h.xp/(h.l*5))}%"></i></u><small>${h.xp} / ${h.l*5}</small></div>`}${g?`<div class="hmd"><span>${_('Raspoloženje','Mood')}</span><u class="${g.mood<30?'lo':''}"><i style="width:${Math.round(g.mood)}%"></i></u><b>${pauN(i)}</b></div>`:''}
 <div class="hcs">${L.map(([t,x,w])=>`<section class="${w?'nu':''}"><h3>${t}</h3>${x}</section>`).join('')}</div><div class="hcd">${L.map((x,k)=>`<button data-hc="${k}" class="${k==n?'on':''} ${x[2]?'nu':''}" aria-label="${x[0]}"><i></i></button>`).join('')}</div>
 <div class="row acts">${armed()?`<button class="btn" data-pow="${i}">${BOLT}<span>${tr(POWER[i].n)}</span></button>${daily()?'':`<button class="btn" data-train="${i}" ${trainable(i)?'':'disabled'}>${_('Vežbaj','Train')} ${trPips(i)}</button>`}`:''}${B('close','Zatvori','Close','go')}</div></div></div>`}

/* šta prizor treba da zna u svakom kadru */
function krScene(k,sh){if(k=='dva')return dvScene(sh);if(k=='grad')return gradScene(sh);if(k=='kraj')return Object.assign(sh,{k,ch:G.cu?0:worldOf(G.mode?0:G.lvl),win:!!V.win,st:endStars(),team:(G.rep?.length?tallyOf(G.rep).map(x=>x.i):G.team).slice(0,innerWidth<360?3:5).map(face3),key:G.kk??=++krN,done:G.sn,tap:V.kt,hit:j=>{beep([784,988,1319][j],.3);sfx('thud',.25);buzz('hit')}});
 if(k=='zid')return Object.assign(sh,{k,pics:WALL.map((_w,j)=>wallTex(j)),prazan:wallNone,pk:'pr'+S.lang,nu:V.nu,key:V.nu,hot:wlD?.on?wlD.hot:null,drg:wlD?.on?wlD:null,at:wlD?.on&&W3.show.inv?W3.show.inv([wlD.x,wlD.y]):null});
 const t=pauTex();return Object.assign(sh,{k,min:hMin()%720,rain:raining(),k1:t.k,c:t.c})}
let krN=0;
const KRACT={enddt(){G.sn=1;show({...V,dt:1})},endbk(){const{dt,...v}=V;show(v)}};
const krTap=d=>{if(gradTap(d))return 1;if(dvTap(d))return 1;if(d.kh&&V.t=='end'){V.kt=V.kt==d.kh?'':d.kh;hey(d.kh,3);buzz('tap');return 1}return 0};
