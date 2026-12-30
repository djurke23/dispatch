// Foto-režim: izabereš mesto, ekipu, poze i svetlo, namestiš kameru prstom i pošalješ sliku drugarima.
// Photo mode: pick a place, people, poses and light, set the camera with a finger, and send the picture to friends.
const SMOVE=[['stand',['Stoji','Standing']],['wave',['Maše','Waving']],['cheer',['Slavi','Cheering']],['dance',['Pleše','Dancing']],['clap',['Tapše','Clapping']],['guard',['Ponosno','Proud']],['raise',['Drži govor','Making a speech']],['argue',['Svađa se','Arguing']],['scare',['Prepada se','Startled']],['sad',['Tuguje','Moping']],['spell',['Baca čini','Casting']],['push',['Gura','Pushing']],['walk',['Hoda','Walking']],['sniff',['Njuška','Sniffing']],['win',['Slavi po svom','Own victory']]];
const SLIGHT=[['noc',['Noć','Night'],.35],['vece',['Sumrak','Dusk'],.02],['zora',['Zora','Dawn'],1.2]],SWX=[['',['Vedro','Clear']],['kisa',['Kiša','Rain']],['magla',['Magla','Fog']],['sneg',['Sneg','Snow']],['eho',['Čudno','Strange']]];
const SCAP=[['Dokaz da smo bili na poslu','Proof that we were at work'],['Slikano minut pre nevolje','Taken one minute before trouble'],['Niko nije trepnuo, osim fotografa','Nobody blinked except the photographer'],['Za album, ne za policiju','For the album, not for the police'],['Smena bez povređenih. Skoro.','A shift with no injuries. Almost.'],['Pozdrav iz grada koji ne spava','Greetings from the town that never sleeps'],['Tim za probleme kojih nema na mapi','The team for problems not on the map'],['Ovo je drugi pokušaj. Prvi je pobegao.','This is the second try. The first one ran away.'],['Pauza za kafu, 03:14','Coffee break, 03:14'],['Mama, dobro sam. Imam posao.','Mum, I’m fine. I have a job.']];
const STAB=[['p',['Mesto','Place']],['w',['Ekipa','Team']],['m',['Poza','Pose']],['l',['Svetlo','Light']],['s',['Nalepnica','Sticker']]];
const snapOn=()=>!!W3?.ok&&!!W3.film&&past(0),snapTowns=()=>[0,...S.stars[9]?[1]:[],...S.stars[SEAMID]?[2]:[]];
const snapPlaces=()=>{const t=snapTowns();return Object.keys(LOC).filter(k=>t.includes(LOC[k][3]||0)&&(LOC[k][3]||S.lv>=3||!NEWLOC.includes(k)))},snapFolk=()=>[...mine(),...shopOn()?['svraka']:[]];
const snapNew=()=>{const m=mine();return{t:'snap',p:'pijaca',w:m.slice(0,3),md:Object.fromEntries(m.slice(0,3).map((i,j)=>[i,['wave','stand','cheer'][j]])),l:'noc',x:'',st:'',tb:'p',c:{a:0,p:.15,r:3.4,y:1.38},cp:Math.floor(Math.random()*SCAP.length),cut:1}};
/* nalepnice: naslikani izrazi onih koji su na slici */
const snapSt=()=>V.w.filter(i=>HERO[i]).flatMap(i=>['full','joy','talk','low','sad','mad',...mst(i)?['pow']:[]].filter(p=>p=='full'||POSE[p].includes(i)).map(p=>i+'-'+p));
const snm=i=>NPC[i]?tr(NPC[i]):nm(i);let snapG=null;const snapF=new Map;
function snapHTML(){if(V.pic)return`<div class="snr"><img src="${V.pic}" alt="${_('Tvoja slika','Your picture')}"><p>${V.tip?_('Zadrži prst na slici da je sačuvaš.','Press and hold the picture to save it.'):''}</p><div class="row">${B('snapcap','Drugi natpis','Another caption','','','again0')}${B('snapback','Slikaj ponovo','Take another','','','snap')}${wallOn()?B('snaphang','Na zid','Hang it up','','','album'):''}${B('snapsend','Pošalji','Send','go','','share')}</div></div>`;
 const pick=V.sel&&V.w.includes(V.sel)?V.sel:V.w[0],chip=(d,on,x,l='')=>`<button ${d} class="${on?'on':''}" aria-pressed="${!!on}" ${l?`aria-label="${l}"`:''}>${x}</button>`;V.sel=pick;
 const body={p:()=>snapPlaces().map(k=>chip(`data-sn="p${k}"`,V.p==k,`<span>${tr(LOC[k][2])}</span>`)).join(''),
  w:()=>snapFolk().map(i=>chip(`data-sn="w${i}"`,V.w.includes(i),photo(i),snm(i))).join(''),
  m:()=>(V.w.length>1?V.w.map(i=>chip(`data-sn="i${i}"`,pick==i,photo(i),snm(i))).join('')+'<hr>':'')+SMOVE.map(([k,n])=>chip(`data-sn="m${k}"`,(V.md[pick]||'stand')==k,`<span>${tr(n)}</span>`)).join(''),
  l:()=>SLIGHT.map(([k,n])=>chip(`data-sn="l${k}"`,V.l==k,`<span>${tr(n)}</span>`)).join('')+'<hr>'+SWX.map(([k,n])=>chip(`data-sn="x${k}"`,V.x==k,`<span>${tr(n)}</span>`)).join(''),
  s:()=>chip('data-sn="s"',!V.st,`<span>${_('Bez','None')}</span>`)+snapSt().map(k=>chip(`data-sn="s${k}"`,V.st==k,`<img src="img/${k}.webp" alt="">`,snm(k.split('-')[0]))).join('')}[V.tb]();
 Promise.resolve().then(()=>{const e=ov.querySelector('.snc');if(!e)return;const q=V['sc'+V.tb],o=e.querySelector('.on');e.scrollLeft=q??(o?o.offsetLeft-e.clientWidth/2+o.offsetWidth/2:0)});
 return`<div class="sna"><div class="snv"><i class="k1"></i><i class="k2"></i><i class="k3"></i><i class="k4"></i>${V.st?`<img class="snst" src="img/${V.st}.webp" alt="">`:''}<small>${_('Prevuci da okreneš, raširi prste da približiš','Drag to turn, pinch to zoom')}</small></div>
 <div class="snp"><div class="snt" role="tablist">${STAB.map(([k,n])=>`<button data-sn="t${k}" class="${V.tb==k?'on':''}" role="tab" aria-selected="${V.tb==k}">${tr(n)}</button>`).join('')}</div><div class="snc">${body}</div>
 <div class="snb"><button class="btn" data-a="back">${bico('x')}<span>${_('Zatvori','Close')}</span></button><button class="shut" data-a="snapgo" aria-label="${_('Slikaj','Take the picture')}"><i></i></button><button class="btn" data-a="snapmix">${bico('again0')}<span>${_('Promešaj','Shuffle')}</span></button></div></div></div>`}
/* dodiri: prvo slovo kaže šta se menja */
function snapTap(d){if(V.t!='snap'||d.sn==null)return 0;const k=d.sn[0],v=d.sn.slice(1);if(k=='t')V.tb=v;else if(k=='p'){if(V.p!=v){V.p=v;V.c.a=0;V.cut=1}}else if(k=='i')V.sel=v;else if(k=='m')V.md[V.sel]=v;else if(k=='l'){V.l=v}else if(k=='x')V.x=v;else if(k=='s')V.st=v;
 else if(k=='w'){if(V.w.includes(v)){if(V.w.length<2)return toast(_('Neko mora da ostane na slici','Somebody has to stay in the picture')),1;V.w=V.w.filter(i=>i!=v);if(V.st.startsWith(v+'-'))V.st=''}else if(V.w.length<5){V.w=snapFolk().filter(i=>i==v||V.w.includes(i));V.sel=v;hey(v)}else return toast(_('Najviše petoro staje u kadar','Five at most fit in the frame')),1}
 buzz('tap');beep(620,.04);show();return 1}
/* prsti: jedan okreće, dva približavaju */
if(typeof document!='undefined'){const P=snapF,span=()=>{const[a,b]=[...P.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
 document.addEventListener?.('pointerdown',e=>{if(V.t!='snap'||!e.target.closest?.('.snv'))return;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==2)snapG={s:span(),r:V.c.r}});
 document.addEventListener?.('pointermove',e=>{const o=P.get(e.pointerId);if(!o||V.t!='snap'||!V.c)return;const c=V.c,dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);stir();if(P.size==1){c.a-=dx*.008;c.p=clamp(c.p+dy*.005,.01,.95)}else if(P.size==2&&snapG)c.r=clamp(snapG.r*snapG.s/Math.max(20,span()),1.5,11)});
 for(const n of['pointerup','pointercancel'])document.addEventListener?.(n,e=>{P.delete(e.pointerId);if(P.size<2)snapG=null});
 document.addEventListener?.('wheel',e=>{if(V.t=='snap'&&V.c&&e.target.closest?.('.snv')){V.c.r=clamp(V.c.r*(1+e.deltaY*.0012),1.5,11);stir()}},{passive:true});
 document.addEventListener?.('scroll',e=>{if(V.t=='snap'&&e.target.classList?.contains('snc'))V['sc'+V.tb]=e.target.scrollLeft},true)}
/* kadar: figure stoje u blagom luku, a sredina slike je sredina okvira */
function snapScene(dt){const b=ov.querySelector('.snv')?.getBoundingClientRect(),c=V.c,W=innerWidth,H=innerHeight;if(!b)return;W3.go(LOC[V.p][3]||0);const at=W3.film('@'+V.p),n=V.w.length,L=SLIGHT.find(l=>l[0]==V.l),gap=n>3?.98:1.12;
 const figs=V.w.map((i,j)=>{const o=j-(n-1)/2;return[i,V.md[i]||'stand',at[0]+o*gap,at[2]-Math.abs(o)*.16+(j%2&&n>3?-.35:0),-o*.13]});
 /* poluprečnik važi za kraću stranu okvira */
 const k=Math.min(1,W/H*1.25)*Math.max(H/b.height,H/b.width*.9)*(n<3?.84:n>3&&b.width<b.height*1.1?1+(n-3)*.2:1);
 W3.frame(dt,{rain:V.x=='kisa'?1:0,mem:null,film:{cam:{x:at[0],y:at[1]+c.y,z:at[2],a:c.a,p:c.p,r:c.r*k*.62,ox:(b.x+b.width/2)/W*2-1,oy:1-(b.y+b.height*.5)/H*2},figs,flash:0,cut:V.cut,clear:1.6},rect:{x:0,y:0,w:W,h:H},calm,calls:[],jobs:[],vans:[],beast:null,wx:V.x=='kisa'?'':V.x,tod:L[2],min:V.l=='zora'?330:1420});V.cut=0;
 if(V.go){V.go=0;snapTake(b)}}
/* slika se uzima odmah posle crtanja, dok je platno još puno */
function snapTake(b){const g=$('#gl'),r=g.getBoundingClientRect(),kx=g.width/r.width,ky=g.height/r.height,s=document.createElement('canvas');s.width=Math.round(b.width*kx);s.height=Math.round(b.height*ky);s.getContext('2d').drawImage(g,Math.round((b.x-r.x)*kx),Math.round((b.y-r.y)*ky),s.width,s.height,0,0,s.width,s.height);V.raw=s;snapCard()}
async function snapCard(){const v=V,s=v.raw,W=1080,M=44,iw=W-M*2,ih=Math.round(clamp(iw*s.height/s.width,620,1360)),H=ih+M+196,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 try{await document.fonts?.load?.('700 46px "Zilla Slab"')}catch(e){}
 x.fillStyle='#f4ecd8';x.fillRect(0,0,W,H);x.fillStyle='#0000000a';for(let i=0;i<900;i++)x.fillRect(Math.random()*W,Math.random()*H,2,2);
 const k=Math.max(iw/s.width,ih/s.height),w=iw/k,h=ih/k;x.imageSmoothingQuality='high';x.drawImage(s,(s.width-w)/2,(s.height-h)/2,w,h,M,M,iw,ih);x.strokeStyle='#2a1d0c66';x.lineWidth=3;x.strokeRect(M,M,iw,ih);
 if(v.st)try{const im=new Image;im.src=`img/${v.st}.webp`;await im.decode();const q=iw*.3,z=q*1.25;x.save();x.translate(W-M-q*.56,M+ih-z*.56);x.rotate(.07);x.shadowColor='#0009';x.shadowBlur=26;x.shadowOffsetY=10;x.fillStyle='#fff8e6';x.fillRect(-q/2-12,-z/2-12,q+24,z+24);x.shadowColor='#0000';x.drawImage(im,-q/2,-z/2,q,z);x.restore()}catch(e){}
 x.fillStyle='#2a1d0c';x.textAlign='left';x.textBaseline='alphabetic';let f=50;const cap=tr(SCAP[v.cp%SCAP.length]);do x.font=`700 ${f}px "Zilla Slab",serif`;while(x.measureText(cap).width>iw&&--f>26);x.fillText(cap,M,M+ih+76);
 x.font='30px "Courier Prime",monospace';x.fillStyle='#7a5f3c';x.fillText(tr(LOC[v.p][2]),M,M+ih+130);x.textAlign='right';x.fillStyle='#a5402f';x.font='700 32px "Zilla Slab",serif';x.fillText(_('Odd Hours, noćna smena','Odd Hours, night shift'),W-M,M+ih+130);
 const bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92));if(V!=v&&V.raw!=s||V.t!='snap')return;if(!bl)return toast(_('Slika nije uspela, probaj opet','The picture failed, try again'));if(v.pic)URL.revokeObjectURL(v.pic);show({...v,pic:URL.createObjectURL(bl),bl,go:0})}
/* deljenje; netačno kad telefon to ne ume, pa slika mora da se zadrži prstom */
async function sendPic(bl,url){const f=new File([bl],'odd-hours.jpg',{type:'image/jpeg'});if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return 1}catch(e){if(e.name=='AbortError')return 1}
 if(!native('Preferences')&&!matchMedia('(pointer:coarse)').matches){const a=document.createElement('a');a.href=url;a.download=f.name;a.click();return 1}return 0}
async function snapSend(){if(!await sendPic(V.bl,V.pic)&&V.pic)show({...V,tip:1})}
const snapEnd=o=>{if(V.pic)URL.revokeObjectURL(V.pic);const{pic,bl,raw,tip,...v}=V;show({...v,cut:1,...o})};
const SVIEW={snap:snapHTML},SACT={snap(){prev.push(V);show(snapNew())},snapback:()=>snapEnd({}),snapsend:snapSend,snapcap(){V.cp=(V.cp+1)%SCAP.length;snapCard()},
 snapgo(){if(V.go||V.pic)return;V.go=1;stir();buzz('hit');beep(1400,.03);setTimeout(()=>beep(700,.05),70);const e=ov.querySelector('.snv');if(e&&!calm)e.classList.add('fl')},
 snapmix(){const m=shuffle([...snapFolk()]).slice(0,2+Math.floor(Math.random()*3));V.w=snapFolk().filter(i=>m.includes(i));for(const i of V.w)V.md[i]=pickR(SMOVE)[0];const p=pickR(snapPlaces().filter(k=>k!=V.p));V.p=p;V.l=pickR(SLIGHT)[0];V.x=Math.random()<.6?'':pickR(SWX)[0];V.st='';V.cut=1;V.c={a:(Math.random()-.5)*.7,p:.1+Math.random()*.22,r:3.4,y:1.38};buzz('tap');beep(540,.05);show()}};
