// Dosije protivnika: strana za svakog velikog protivnika, zaključana dok ga igrač ne sretne, puna tek kad ga pobedi.
// Foe files: a page for every major foe, locked until the player meets it and complete only once it is beaten.

/* a je opis, s je tajna koja se otključa posle pobede; l:-1 znači da ga ne sretne svako */
const FOEX={
 zmaj:{a:['Trista godina star, i toliko dugo mu je hladno. U toplanu nije došao da pali, nego da se ugreje.','Three hundred years old, and cold for just as long. He came to the heating plant to get warm, not to burn it.'],s:['Niko ga nije pitao kako je. Sada greje grad do aprila, a račun stiže na njegovo ime.','Nobody had ever asked how he was. Now he heats the town until April, and the bill is in his name.']},
 ala:{a:['Oblak koji je jednom osetio miris ručka i od tada ne odustaje. Jede krovove, zastave i loše planove.','A cloud that once smelled lunch and never gave up on it. Eats roofs, flags and bad plans.'],s:['Ne može da odoli zagonetki. Dok razmišlja, zaboravi da je gladna.','It can’t resist a riddle. While it is thinking, it forgets to be hungry.']},
 voz:{a:['Kroz grad ne prolazi pruga, ali on ipak dolazi, i to na vreme. Karte važe za 1911. godinu.','No railway runs through town, yet it arrives anyway, and on time. Tickets are valid for 1911.'],s:['Mašinovođa je samo tražio poslednju stanicu. Trebalo je da mu neko kaže istinu, polako.','The driver was only looking for the last stop. Somebody had to tell him the truth, slowly.']},
 sat:{a:['Živi u satu na kuli i krade minute. Danju je niko ne pamti, pa ne želi da svane.','She lives in the tower clock and steals minutes. Nobody remembers her by day, so she would rather it never came.'],s:['Dovoljno je bilo da neko izgovori njeno ime. Pomerila se u stranu i pustila jutro.','It was enough for somebody to say her name. She stepped aside and let the morning in.']},
 kvar:{l:-1,a:['Napravljena od svega što je grad bacio i od jedne velike uvrede. Prozori joj služe kao pismo.','Built from everything the town threw away and one large insult. She uses windows as writing paper.'],s:['Mašina nije htela grad. Htela je izvinjenje, i dobila ga je uz tri primedbe.','The machine never wanted the town. It wanted an apology, and accepted one with three remarks.']},
 kara:{a:['Rogata, čupava i veoma zadovoljna. Skoči nekome na leđa i jaše ga do zore.','Horned, shaggy and very pleased with herself. She jumps on somebody’s back and rides them until dawn.'],s:['Nikad nije hodala sama, jer se plašila zemlje. Trava je hladna, kaže, i sviđa joj se.','She never walked on her own because she was afraid of the ground. The grass is cold, she says, and she likes it.']},
 obrad:{a:['Centrala koja postoji samo u satu kog nema na brojčaniku. Javlja se na pozive pre nas.','An exchange that exists only in an hour no clock shows. It answers our calls before we do.'],s:['Držao ju je jedan čovek koji nije umeo da spusti slušalicu. Sada ume.','It was held together by one man who did not know how to hang up. Now he does.']},
 rak:{a:['Star koliko i luka. Prerastao je svaku kućicu, pa je na leđa stavio svetionik.','As old as the harbour. He outgrew every shell, so he put a lighthouse on his back.'],s:['Nije bežao od mora, nego je more išlo za svetlom. Dovoljno je bilo da neko ostane pored njega.','He was not running from the sea. The sea was following the light. All it took was somebody to stay beside him.']},
 sedma:{a:['Vodi donju poštu i vraća gradu sve što je ikad bacio u more, uredno složeno i opečaćeno.','She runs the post office below and returns everything the town ever threw into the sea, neatly stacked and stamped.'],s:['Osmu ruku je dala mlađoj sestri. Trideset godina je čekala da joj neko odgovori na pismo.','She gave her eighth arm to her little sister, then waited thirty years for an answer to a letter.']},
 ovan:{a:['Veliki kao crkva. Na rogovima nosi celo nebo, sa zvezdama, i o tome se nikad nije žalio.','As big as a church. He carries the whole sky on his horns, stars included, and never once complained.'],s:['Rog je pucao, a on je ćutao. Niko mu ranije nije rekao da ne mora sam.','The horn was breaking and he kept quiet. Nobody had ever told him he did not have to do it alone.']},
 kuca:{a:['Slep je, star i ogroman, i iskopao je celu Donju Varoš pre nego što je iko sišao. Uvek pokuca. Uvek sačeka.','Blind, old and enormous. He dug all of Underlow before anybody ever came down. He always knocks. He always waits.'],s:['Nije tražio izlaz, nego dečaka koji mu je nekad odgovarao kašikom. Sada opet ima kome da kuca.','He wasn’t looking for a way out. He was looking for a boy who once answered him with a spoon. Now he has someone to knock to again.']},
 koren:{a:['Stoji ispod svega. Na kolenima mu je Varoš, na ramenima Tmurovac, a more i planina u rukama. Hiljadu dvesta godina nije zadremao na poslu.','He stands under everything: Underlow on his knees, Gloomford on his shoulders, the sea and the mountain in his hands. In twelve hundred years he has never dozed off at work.'],s:['Neko ga je na početku zamolio da pridrži samo na minut. Hteo je jedno veče slobodno, i sada ga ima.','At the very beginning somebody asked him to hold it for just a minute. All he wanted was one evening off, and now he has it.']}};
const FOEK=['zmaj','ala','voz','sat','kvar','kara','obrad','rak','sedma','ovan','kuca','koren'];
const foeParts0=k=>[1,2,3].map(n=>k+n).filter(x=>CALL[x]),foeLast=k=>foeParts0(k).at(-1);
/* u kojoj je smeni: traži se u spisku smena, da broj ostane tačan i kad se smene pomere */
const foeLvl=k=>FOEX[k].l?-1:LEVEL.findIndex(l=>String(l.list).includes(k+'1')||Array.isArray(l.list)&&l.list.includes(k+'1'));
/* 0 nije ga sreo, 1 sreo ga je, 2 pobedio ga je */
const foeSt=k=>S.solved[foeLast(k)]?2:S.foe?.[k]||S.film[k]||foeParts0(k).some(x=>S.known.includes(x)||S.solved[x])?1:0;
const foeRec=k=>(S.foe??={})[k]??={n:0,p:0,b:0,v:0};
const foeNew=k=>foeSt(k)>(S.foe?.[k]?.v||0),foeNews=()=>FOEK.filter(foeNew).length,foeWon=()=>FOEK.filter(k=>foeSt(k)==2).length;
/* posle svakog obračuna: res su tri udarca, 0 promašaj, 1 pogodak, 2 savršen */
function foeLog(k,res){const r=foeRec(k),q=res.reduce((a,x)=>a+x,0);r.n++;if(res.every(x=>x==2))r.p++;r.b=Math.max(r.b,q)}
/* dve osobine koje svi delovi zajedno najviše traže */
const foeAsk=k=>{const t=STAT.map((_s,j)=>foeParts0(k).reduce((a,x)=>a+(CALL[x].req[j]||0),0));return t.map((v,j)=>[v,j]).sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1])};
const foeImg=k=>`img/${k=='kvar'?'kvar-mad':k}.webp`,foesOn=()=>!!(desky()&&W3.foes);
const foeWhen=k=>{const l=foeLvl(k);return l<0?_('Ovog protivnika ne sretne svako. Zavisi od toga kako se ophodiš prema svom timu.','Not everyone meets this one. It depends on how you treat your team.'):_(`Još se niste sreli. Prvi trag je u ${l+1}. smeni.`,`You have not met yet. The first trace is in shift ${l+1}.`)};
let foeDrag=null;
function foesHTML(){const k=V.k=FOEX[V.k]?V.k:FOEK.find(foeNew)||FOEK.find(foeSt)||FOEK[0],n=FOEK.indexOf(k),st=foeSt(k),l=foeLvl(k),r=S.foe?.[k],ps=foeParts0(k),w=l<0?0:worldOf(l),fr=st&&(r?.v||0)<st;
 if(st&&foeNew(k)){foeRec(k).v=st;save()}
 if(V.pic&&st)return`<button class="pfx" data-pfx="1" aria-label="${_('Zatvori sliku','Close the picture')}"><img src="${foeImg(k)}" alt="${tr(FOE[k].n)}"></button>`;
 return`<div class="pf ${foesOn()?'':'flat'}"><header><h2>${_('Dosije protivnika','Foe Files')}</h2><small>${_('Pobeđeni','Beaten')} ${foeWon()} / ${FOEK.length}</small></header>
 <div class="pfs">${foesOn()?'':`<img class="${st?'':'off'}" src="${foeImg(k)}" alt="">`}<button data-pn="-1" aria-label="${_('Prethodni','Previous')}">‹</button><button data-pn="1" aria-label="${_('Sledeći','Next')}">›</button>${st==2?`<b class="pfb">${_('Rešeno','Beaten')}</b>`:''}</div>
 <nav class="pfn" aria-label="${_('Svi protivnici','All foes')}">${FOEK.map(x=>{const s=foeSt(x);return`<button data-pk="${x}" class="${x==k?'on':''} ${s?'':'off'} ${s==2?'won':''}" aria-pressed="${x==k}" aria-label="${s?tr(FOE[x].n):_('Nepoznat protivnik','Unknown foe')}">${s?`<img src="${foeImg(x)}" alt="">`:bico('lock')}${foeNew(x)?'<i></i>':''}</button>`}).join('')}</nav>
 <section class="pfc" key="${k}"><small>${l<0?_('Svet 1','World 1'):`${_('Svet','World')} ${w+1}, ${_(`${l+1}. smena`,`shift ${l+1}`)}`}${fr?` <i class="nw">${_('novo','new')}</i>`:''}</small><h2>${st?tr(FOE[k].n):_('Nepoznato','Unknown')}</h2>
 ${st?`<p>${tr(FOEX[k].a)}</p><p class="pfl"><b>${_('Trik','Trick')}</b><span>${tr(FOE[k].tr)}</span></p><p class="pfl"><b>${_('Traži','Needs')}</b><span class="pfq">${foeAsk(k).map(j=>`<span>${icon(j)}${tr(STAT[j])}</span>`).join('')}</span></p>
 <p class="pfl ${st==2?'gold':'dim'}"><b>${_('Tajna','Secret')}</b><span>${st==2?tr(FOEX[k].s):_('Saznaćeš kad ga pobediš.','You will learn it once this foe is beaten.')}</span></p>${st==2&&TROF[k]?`<p class="pfl"><b>${_('Trofej','Trophy')}</b><span>${trofTx(k)}</span></p>`:''}
 <div class="pfr"><div><span class="pips" role="img" aria-label="${ps.filter(x=>S.solved[x]).length}/${ps.length}">${ps.map(x=>`<i class="${S.solved[x]?'on':''}"></i>`).join('')}</span><small>${_('Delovi','Parts')}</small></div><div><b>${Math.max(r?.n||0,ps.reduce((a,x)=>a+(S.solved[x]||0),0))}</b><small>${_('Obračuni','Showdowns')}</small></div><div><b>${r?.p||0}</b><small>${_('Savršeni','Perfect')}</small></div></div>`
 :`<p>${foeWhen(k)}</p>${[['Trik','Trick'],['Traži','Needs'],['Tajna','Secret']].map((x,j)=>`<p class="pfl dim"><b>${tr(x)}</b><span>${bico('lock')}${j<2?_('Otkriva se kad se sretnete.','Revealed once you meet.'):_('Otkriva se kad ga pobediš.','Revealed once it is beaten.')}</span></p>`).join('')}`}
 <div class="row acts">${B('back','Nazad','Back',st?'':'go')}${st?`<button class="btn" data-pfx="1">${bico('snap')}${_('Slika','Picture')}</button>`:''}${st&&S.film[k]&&W3?.ok?`<button class="btn go" data-film="${k}">${bico('play')}${_('Film','Film')}</button>`:''}</div></section></div>`}
function foeTo(k,dir){if(!FOEX[k]||k==V.k)return;buzz('tap');beep(260+FOEK.indexOf(k)*28,.06);show({...V,k,pic:0,dir})}
/* dodiri u dosijeu; vraća 1 ako je dodir njegov */
function foeTap(d){if(V.t!='foes')return 0;if(d.pk){const a=FOEK.indexOf(V.k),b=FOEK.indexOf(d.pk);foeTo(d.pk,b<a?-1:1);return 1}if(d.pn){const n=FOEK.length;foeTo(FOEK[(FOEK.indexOf(V.k)+ +d.pn+n)%n],+d.pn);return 1}if(d.pfx){buzz('tap');show({...V,pic:V.pic?0:1});return 1}return 0}
/* prst okreće protivnika, a kratak dodir ga naljuti */
if(typeof document!='undefined'){document.addEventListener?.('pointerdown',e=>{if(V.t=='foes'&&foesOn()&&e.target.closest?.('.pfs')&&!e.target.closest('button')){foeDrag={x:e.clientX,m:0};W3.foes.hold(1)}});
 document.addEventListener?.('pointermove',e=>{if(!foeDrag)return;const d=e.clientX-foeDrag.x;foeDrag.x=e.clientX;foeDrag.m+=Math.abs(d);W3.foes.spin(d*.012)});
 for(const n of['pointerup','pointercancel'])document.addEventListener?.(n,()=>{if(!foeDrag)return;W3.foes.hold(0);if(foeDrag.m<6&&V.t=='foes'&&foeSt(V.k)){W3.foes.act();buzz('shock')}foeDrag=null})}
const foeScene=()=>{const b=ov.querySelector('.pfs')?.getBoundingClientRect();return b&&foesOn()?{foes:{k:V.k,on:foeSt(V.k)?1:0,dir:V.dir||1,rect:{x:b.x,y:b.y,w:b.width,h:b.height}},menu:true}:null};
/* ulaz iz albuma */
const foeDoor=()=>{const n=foeNews();return`<button data-a="foes" class="pfd">${_('Protivnici','Foes')}<small>${foeWon()} / ${FOEK.length}</small>${n?`<em class="bdg" aria-label="${_('Novo','New')}: ${n}">${n}</em>`:''}</button>`};
const DOSV={foes:foesHTML},DOSA={foes:()=>sub('foes')};

/* ---------- 3D: mračna dvorana sa postoljem ---------- */
if(typeof window!='undefined')window.FoesOf=(K,Q)=>{const{box,cone,blob,quad,disc,Pt,hex,M,mul,look,px,flush,WOOD,INK,foe,size,tint}=K,{tap,cyl,paint,cast,make}=Q,{sin,cos,min,max,abs,PI,hypot}=Math,TAU=PI*2,mix=(a,b,t)=>a+(b-a)*t;
const BR=hex('#b8842f'),ST=hex('#565d70'),SD=hex('#3a4052'),DK=hex('#23262f'),RED=hex('#a8362a'),W=hex('#dfe3ea'),LIT=[1,.76,.36],TH=.27;
/* sitnice oko postolja, po dve gomile za svakog; stoje na podu, oko .9 visoke */
const PROP={
 zmaj(){for(let i=0;i<11;i++){const a=i*2.4,r=.12+i*.055;blob(cos(a)*r,.05+(i<4?.24:0),sin(a)*r,.2,.3,6,i%3?DK:hex('#17181d'))}for(const[x,z]of[[.1,.42],[-.35,.2],[.3,.1]])blob(x,.2,z,.09,.13,6,[1,.36,.08],2);cyl(.75,0,-.2,.04,1.25,6,WOOD);tap(.75,-.02,-.2,.34,.4,.07,.28,.06,ST)},
 ala(){for(const[x,y,z,r]of[[0,.1,0,.42],[.45,.05,.1,.32],[-.42,.02,.12,.3],[.1,.36,-.1,.3]])blob(x,y,z,r,r*1.3,9,hex('#8c84b4'));for(let i=0;i<4;i++)tap(-.5+i*.36,-.02,.62+(i%2)*.12,.3,.06,.24,.3,.24,RED,0,i)},
 voz(){for(let i=0;i<4;i++)box(-.75+i*.5,0,0,.18,.08,.95,WOOD);for(const z of[-.3,.3])box(0,.08,z,2.1,.08,.07,ST);box(.35,.16,.02,.7,.48,.26,hex('#7a4a2c'));for(const x of[.15,.55])box(x,.15,.02,.05,.5,.28,BR);box(.35,.64,.02,.2,.07,.06,DK)},
 sat(){for(const[x,y,z,r,a]of[[-.25,.03,.1,.5,0],[.45,.03,.35,.32,.3]]){cyl(x,y,z,r,.12,18,BR);cyl(x,y+.12,z,r*.35,.04,12,DK);for(let i=0;i<10;i++){const q=i/10*TAU+a;box(x+cos(q)*r*1.03,y,z+sin(q)*r*1.03,.12,.12,.12,BR)}}cyl(.3,0,-.4,.05,.9,6,DK);disc(.3,1.05,-.33,.32,0,W,.5);box(.3,1.05,-.31,.03,.24,.02,INK);box(.37,1.03,-.31,.16,.03,.02,INK)},
 kvar(){for(const[x,y,z,s]of[[0,0,0,.8],[.05,.62,-.02,.62],[.75,0,.2,.5]]){box(x,y,z,s,s*.76,s*.6,hex('#4a4f5c'));quad(Pt(x-s*.38,y+s*.12,z+s*.31),Pt(x+s*.38,y+s*.12,z+s*.31),Pt(x+s*.38,y+s*.64,z+s*.31),Pt(x-s*.38,y+s*.64,z+s*.31),[.2,.95,.5],1.3,Pt(0,0,1))}},
 kara(){for(let i=0;i<7;i++){const a=i*.9;blob(cos(a)*(.25+i*.06),.02,sin(a)*(.25+i*.05),.15,.27,8,BR);box(cos(a)*(.25+i*.06),.08,sin(a)*(.25+i*.05)+.14,.16,.03,.03,INK)}cyl(.75,0,-.1,.32,.42,10,WOOD);for(const y of[.06,.3])cyl(.75,y,-.1,.335,.05,10,DK);for(let i=0;i<4;i++)tap(.75+sin(i*2)*.12,.4,-.1+cos(i*2)*.12,.05,.5,.02,.12,.02,RED,sin(i)*.1)},
 obrad(){for(const[x,y,z,c]of[[-.3,0,.1,RED],[.45,0,.2,DK],[.02,.36,.05,hex('#3f6f6a')]]){tap(x,y,z,.62,.28,.46,.4,.3,c);cyl(x,y+.24,z+.05,.13,.05,12,W);box(x,y+.33,z-.06,.66,.09,.13,c);for(const s of[-.29,.29])box(x+s,y+.25,z-.06,.13,.12,.15,c)}},
 rak(){box(0,.1,0,.12,1.05,.12,ST);box(0,.95,0,.62,.1,.1,ST);for(const s of[-1,1]){tap(s*.26,.02,0,.5,.14,.12,.4,.1,ST);cone(s*.52,.12,0,.12,.3,5,ST)}cyl(.95,0,.2,.05,.06,8,DK);cyl(.95,.02,.2,.17,.07,8,DK);cyl(.95,.09,.2,.13,.3,8,LIT,1.9);cone(.95,.39,.2,.19,.16,8,DK)},
 sedma(){for(const[x,y,z,w,h]of[[0,0,0,.8,.46],[.1,.46,.03,.56,.34],[.72,0,.25,.42,.3]]){box(x,y,z,w,h,w*.75,hex('#b28a58'));box(x,y-.004,z,.07,h+.012,w*.76,RED);box(x+w*.28,y+h*.55,z+w*.38,.1,.12,.01,W)}},
 kuca(){const R=hex('#5a5668');for(const[x,z,r]of[[-.35,.05,.4],[.3,.2,.3],[0,-.35,.34]])tap(x,-.02,z,r*1.5,r*1.1,r*1.3,r*.7,r*.6,R,.05);/* kašika zabodena u kamen */cyl(.05,.3,-.1,.035,.62,8,WOOD);blob(.05,1,-.1,.11,.24,10,WOOD);for(const[x,z,h,c]of[[.75,.2,.28,[.35,1,.92]],[-.78,.25,.22,[.72,.5,1]],[.9,-.05,.18,[.72,.5,1]]]){cyl(x,-.02,z,.035,h,8,W);blob(x,h,z,.14,.17,10,c.map(v=>v*.55),.0001);blob(x+.03,h+.09,z+.05,.03,.05,6,c,2)}},
 koren(){const B=hex('#6b5040'),D=hex('#4e392d');for(let j=0;j<4;j++)for(let i=0;i<9;i++){const u=i/8,a=j*1.6+u*1.5,r=.25+u*.75;blob(cos(a)*r,-.12+sin(u*PI)*(.32+j*.05),sin(a)*r*.8,.17-u*.07,.3-u*.1,8,(i+j)%3?B:D)}/* čaša čaja i sat koji ne radi */cyl(.78,.0,.42,.13,.2,14,W);cyl(.78,.19,.42,.105,.012,14,hex('#8a4a24'));disc(-.72,.24,.5,.2,0,W,.4);box(-.72,.24,.53,.02,.13,.015,INK);box(-.67,.24,.53,.1,.02,.015,INK);for(const[x,z]of[[.1,.62],[-.3,.7]]){cone(x,0,z,.03,.16,6,W,.02);blob(x,.14,z,.075,.1,8,[.3,.75,.7],1.4)}},
 ovan(){for(const[x,z,r]of[[-.3,0,.42],[.35,.15,.34],[.05,-.35,.36]]){tap(x,-.02,z,r*1.5,r,r*1.3,r*.8,r*.7,ST,.04);blob(x+.03,r-.06,z,r*.52,r*.4,8,W)}for(const[x,y,z,s]of[[.8,.08,.4,.13],[-.75,.06,.45,.1],[.45,.55,.15,.08]]){blob(x,y,z,s,s*1.8,4,[1,.93,.62],2)}}};
const PARTS={
 pod(){quad(Pt(-60,0,30),Pt(60,0,30),Pt(60,0,-70),Pt(-60,0,-70),hex('#4a4f60'),0,Pt(0,1,0));for(let i=0;i<3;i++)cyl(0,.004+i*.003,0,5.1-i*.62,.012,44,i%2?hex('#525869'):hex('#3e4354'))},
 zid(){for(let i=0;i<16;i++){const a=PI*(1+i/16),b=PI*(1+(i+1)/16),p=(q,y)=>Pt(cos(q)*30,y,sin(q)*15);quad(p(a,-1),p(b,-1),p(b,60),p(a,60),SD,0,Pt(0,10,30))}},
 postolje(){cyl(0,0,0,2.5,.12,44,SD);cyl(0,.12,0,2.36,.05,44,BR);cyl(0,.17,0,2.3,.1,44,ST);cyl(0,.262,0,2.06,.008,44,SD);cyl(0,.264,0,1.98,.008,44,ST)},
 stub(){box(0,0,0,1.15,.3,1.15,SD);cyl(0,.3,0,.4,6.6,16,ST);for(let i=0;i<8;i++){const a=i/8*TAU;box(cos(a)*.4,.36,sin(a)*.4,.07,6.4,.07,SD)}box(0,6.8,0,1.2,.35,1.2,SD)},
 lampa(){cyl(0,0,0,.2,.08,10,DK);cyl(0,.06,0,.045,1.75,8,DK);cyl(0,1.78,0,.16,.05,10,BR);blob(0,2.02,0,.17,.34,10,LIT,1.8)}};
const PS={},part=k=>PS[k]??=make(PARTS[k]||PROP[k]);let T=0,cur='',inT=9,dir=1,a=0,v=0,held=0,act0=-9,on=0,dNow=0,bg=null;
/* koliko je veliki i gde mu je pod: [visina, poluširina, dno]; sat i ala stoje delom ispod poda */
const FIT={},LOW={sat:-1.2},fit=k=>FIT[k]??=(()=>{const[x,y0,y1]=size(k),d=LOW[k]??y0,s=min(3.6/(y1-d),2.4/x);return{s,d,h:(y1-d)*s}})();
function frame(dt,s,w,h,cv){T+=dt;const r=s.rect,t=s.calm?1.2:T;if(s.k!=cur){inT=cur&&!s.calm?0:9;dir=s.dir;cur=s.k;a=.5*-dir;v=0;on=s.on;act0=s.on&&!s.calm?T+.45:-9}inT+=dt;on=mix(on,s.on,1-Math.exp(-dt*5));
 if(!held){a+=v*dt;v*=Math.exp(-dt*2.4);if(abs(v)<.5){const o=a-TAU*Math.round(a/TAU)-(s.calm?-.25:sin(T*.35)*.35);a-=o*(1-Math.exp(-dt*1.6))}}
 const F=fit(cur),e=1-(1-min(1,inT/.5))**3,q=T-act0,hit=s.calm||q<0||q>1.1?0:sin(q/1.1*PI),c=tint(cur),m0=max(...c),C=c.map(x=>x/m0),B0=C.map((x,i)=>[.03,.035,.06][i]+x*.085);bg=bg?bg.map((x,i)=>mix(x,B0[i],1-Math.exp(-dt*5))):B0;
 const TN=.27,want=max((4.3)*.5*h/(TN*r.h),2.75*h/(TN*r.w)),list=[[part('pod'),M([0,0,0])],[part('postolje'),M([0,0,0])],[part('zid'),M([0,0,-3])]];dNow=dNow?mix(dNow,want,1-Math.exp(-dt*9)):want;
 for(let i=0;i<8;i++){const x=(i-3.5)*3.5,z=-6.2-3.4*cos(x*.12)+abs(x)*.12;list.push([part('stub'),M([x,0,z])])}for(const x of[-5.4,-1.85,1.85,5.4])list.push([part('lampa'),M([x,0,-4.6+abs(x)*.12])]);
 if(on>.02)for(const p of[-1,1])list.push([part(cur),M([p*2.02,-(1-e)*1.3,2.15],p>0?-.55:PI*.18,0,0,.62*max(.01,on))]);
 const sc=F.s*(.86+.14*e),B=mul(M([dir*(1-e)*3.2,TH-F.d*sc,0],a+dir*(1-e)*1.1),new Float32Array([sc,0,0,0,0,sc,0,0,0,0,sc,0,0,0,0,1])),fg=foe(cur,t,hit).map(([m,n,x])=>[{m,n},mul(B,x)]);list.push(...fg);
 const eye=[0,2.5+dNow*.075,dNow],L=look(eye,[0,1.95,0]),as=w/h,n0=.5,f0=120,ox=(r.x+r.w/2)/w*2-1,oy=1-(r.y+r.h/2)/h*2,VP=(K.post.eye=[n0,f0,TN*as,TN,ox,oy],mul)(new Float32Array([1/(TN*as),0,0,0,0,1/TN,0,0,-ox,-oy,-(f0+n0)/(f0-n0),-1,0,0,-2*f0*n0/(f0-n0),0]),L.m);
 /* zaključan: gori samo svetlo iza njega, pa se vidi senka i oči */
 const li=[[[0,2.8,on<.5?-7.6:-3.4],C.map(x=>.25+x*.9),on<.5?2.4:2.9,on<.5?.3:.05],[[-3.4,4.6,4.4],[1,.82,.6],2.3*on,.05],[[3.6,2.4,3.4],C,(1.5+hit*2.2)*on,.07],[[0,.7,3.2],[1,.7,.4],.6*on,.12],[[-5.4,2,-4],LIT,.3+.6*on,.45-.35*on],[[5.4,2,-4],LIT,.3+.6*on,.45-.35*on]];
 paint(list,0,cv,VP,eye,cast(list.slice(1),6.4,[-5,12,7]),li,t,[.5,.48,.5].map(x=>x*on),[.004+.186*on,.005+.197*on,.012+.278*on],[bg,dNow+3,.075]);
 for(const x of[-5.4,-1.85,1.85,5.4])px([x,2.18,-4.5+abs(x)*.12],[.5,.34,.13],0,1.7);
 if(!s.calm)for(let i=0;i<26;i++){const u=(T*.05+i*.137)%1,k=sin(u*PI)*.5;px([sin(i*7.3)*3.4+sin(T*.4+i)*.2,.2+u*4.4,cos(i*4.7)*2.4],C.map(x=>x*k*.8),0,.07+i%3*.03)}
 flush(VP,cv.height/2/TN)}
return{frame,PARTS,PROP,spin(d){a+=d;v=max(-5,min(5,d*28))},hold(x){held=x},act(){act0=T}}};
