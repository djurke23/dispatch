/* Ritam smene: zamah (rešeni pozivi zaredom), špic (kratka navala koja plaća duplo), dug grada posle čiste nesreće,
   poeni koji lete do brojača, procenat koji se vrti i snimak cele noći na kraju smene.
   The rhythm of a shift: momentum, rush hour, the town's debt, flying points, rolling odds and the night replay. */

/* ---------- zamah ----------
   G.mo je broj uspeha zaredom, stepen od 0 do 3. Neuspeh spušta za jedan stepen. Nema ga u dnevnoj smeni, da svi igraju isto. */
const MOST=[0,3,5,8],MOX=[1,1.25,1.5,2],moOn=()=>!!G&&G.mode!=2&&!G.prac&&!G.tut&&(G.mode>0||G.lvl>0);
const moL=(n=G?.mo||0)=>n>=MOST[3]?3:n>=MOST[2]?2:n>=MOST[1]?1:0,moTx=l=>'×'+(S.lang=='en'?String(MOX[l]):String(MOX[l]).replace('.',','));
function moUp(){if(!moOn())return 0;const a=moL();G.mo=(G.mo||0)+1;G.moB=Math.max(G.moB||0,G.mo);const l=moL();if(l>a)G.moN=l;return l}
function moDown(){if(!moOn()||!G.mo)return;const l=moL();G.mo=l?MOST[l-1]:0;if(l)toast(_('Zamah popušta','Losing momentum'))}
let moSig='';
function moDraw(){const e=$('#mo');if(!e)return;const on=moOn()&&G.mo>0,n=on?G.mo:0,l=moL(n),q=n+S.lang+on;if(q==moSig)return;const up=on&&l>+(e.dataset.l||0);moSig=q;e.classList.toggle('on',on);e.dataset.l=l;if(!on)return;
 const a=MOST[l],b=MOST[l+1];e.innerHTML=`<b>${l?moTx(l):_('Zamah','Momentum')}</b><u>${b?Array.from({length:b-a},(_x,i)=>`<i class="${i<n-a?'on':''}"></i>`).join(''):'<i class="on"></i>'}</u>`;e.setAttribute('aria-label',`${_('Zamah','Momentum')} ${moTx(l)}, ${n}`);
 if(up){e.classList.remove('up');e.offsetWidth;e.classList.add('up')}}

/* ---------- špic ----------
   Jednom u smeni sledeća tri obična poziva stignu odjednom. Čekaju duže i vrede duplo, a posle njih je mirno. */
function rushInit(){G.rush=!G.mode&&G.lvl>3?{at:G.dur*(.3+Math.random()*.25),s:0,n:0,ok:0,no:0}:null}
const rushQ=()=>G.queue.filter(q=>!q.vs&&!SAGK[q.k]&&!q.echo&&!q.jam&&!BOSS.test(q.k)&&!own(q.k)&&q.k!='kvar1');
function rushStep(){const R=G.rush;if(!R||R.s>1)return;
 if(!R.s){if(G.t<R.at||!/^(bot)?$/.test(V.t)||G.calls.length>2||G.calls.some(c=>BOSS.test(c.k)))return;const s=new Set(G.calls.map(c=>CALL[c.k].loc)),l=[];for(const q of rushQ()){const p=CALL[q.k].loc;if(!s.has(p)&&l.length<3){s.add(p);l.push(q)}}
  if(l.length<3||G.t>G.dur*.8){R.s=3;return}R.s=1;R.n=3;l.forEach((q,i)=>{q.at=G.t+1.2+i*2.2;q.rush=1});G.queue.sort((a,b)=>a.at-b.at);R.show=1;return}}
function rushEnd(win){const R=G.rush;if(!R||R.s!=1)return;win?R.ok++:R.no++;if(R.ok+R.no<R.n)return;R.s=2;if(R.ok==R.n){G.coins+=15;G.score+=200;all(6);toast(_('Špic bez greške: +15 novčića i 200 poena','A flawless rush: +15 coins and 200 points'))}else toast(_('Špic je prošao. Telefon opet diše.','The rush is over. The phone can breathe again.'))}
let ruSig='';
function rushDraw(){const e=$('#rush');if(!e)return;const R=G&&!G.over&&G.rush,on=!!R&&R.s==1&&(!V.t||V.t=='call'),q=on?S.lang+R.ok+R.no+(R.show||0):'';if(q==ruSig)return;ruSig=q;e.classList.toggle('on',on);if(!on){e.classList.remove('big');return}
 e.innerHTML=`<i class="ed"></i><div class="ru"><b>${_('Špic','Rush hour')}</b><span>${_('duplo vredi','double pay')}</span><u>${Array.from({length:R.n},(_x,i)=>`<i class="${i<R.ok?'ok':i<R.ok+R.no?'no':''}"></i>`).join('')}</u></div>`;
 if(R.show&&!V.t){R.show=0;ruSig=S.lang+R.ok+R.no+0;e.classList.remove('big');e.offsetWidth;e.classList.add('big');buzz('alarm');beep(520,.1);beep(690,.14,.13);if(!calm)W3?.shake(.25)}}

/* ---------- dug grada ---------- posle dobro spremljenog posla kome je falila samo sreća */
const OWE=10,oweOf=c=>c.owe||(c.s=='wait'&&!BOSS.test(c.k)?G.owe||0:0);
function oweSet(rep,ch){if(daily()||G.prac||rep.why?.[0]!='luck'||ch<60||G.owe)return false;G.owe=OWE;return true}

/* ---------- poeni lete ---------- */
let flo=[];
const scoreNow=()=>G.score-flo.reduce((a,f)=>a+f.n,0)-cards.reduce((a,R)=>a+(R.pts||0),0)-(cardOn&&cardW>0?cardOn.pts||0:0);
function floatUp(R){if(!R.pts||calm)return;const L=LOC[CALL[R.k].loc],p=spot(L[0],L[1],6),n=document.createElement('div');n.className='flo';n.textContent='+'+R.pts;document.body.append(n);flo.push({e:n,n:R.pts,x:clamp(p[0],40,innerWidth-40),y:clamp(p[1],90,innerHeight-120),t:0})}
function floTick(dt){if(!flo.length)return;const b=$('#score').getBoundingClientRect(),X=b.x+b.width/2,Y=b.y+b.height/2;for(let i=flo.length;i--;){const f=flo[i];f.t+=dt;const h=Math.min(1,f.t/.55),u=Math.min(1,Math.max(0,(f.t-.7)/.5)),e=u*u*u;
  if(u>=1||!G){f.e.remove();flo.splice(i,1);if(G){const s=$('#score');s.classList.remove('hit');s.offsetWidth;s.classList.add('hit')}continue}
  f.e.style.transform=`translate(${f.x+(X-f.x)*e}px,${f.y-34*(1-(1-h)**3)+(Y-f.y+34)*e}px) translate(-50%,-50%) scale(${(.4+.6*Math.min(1,h*1.6)+.25*Math.sin(Math.min(1,h*1.4)*Math.PI))*(1-.45*e)})`}}

/* ---------- procenat se vrti ---------- */
let rol=null,rolWas=null;
function rollSet(){const e=V.t=='call'&&ov.querySelector('.odds b.pc'),n=e?parseInt(e.textContent):NaN;if(isNaN(n)){rol=rolWas=null;return}const a=rolWas?.id==V.id?rolWas.n:Math.max(0,n-24);rolWas={id:V.id,n};if(calm||a==n){rol=null;return}rol={e,a,n,t:0};e.textContent=a+'%'}
function rollTick(dt){if(!rol)return;rol.t+=dt;const u=Math.min(1,rol.t/.38),k=1-(1-u)**3;if(rol.e.isConnected)rol.e.textContent=Math.round(rol.a+(rol.n-rol.a)*k)+'%';if(u>=1){if(rol.e.isConnected)rol.e.textContent=rol.n+'%';rol=null}}

function zamTick(dt){moDraw();rushDraw();floTick(dt);rollTick(dt);if(G?.moN&&!V.t&&!G.over){const l=G.moN;G.moN=0;buzz('perfect');toast(_('Zamah! Poeni sada vrede ','Momentum! Points now count ')+moTx(l))}}

/* ---------- snimak noći ----------
   Cela smena se odvrti za nekoliko sekundi: sat juri, kombiji jure, a svaki poziv ostavi trag na svom mestu. Dodir preskače. */
const REELN=16,reelOk=()=>!!W3?.ok&&!calm&&S.movie&&!document.hidden&&(G.rep||[]).length>2;
function reelGo(win,st,then){if(!reelOk())return then();const l=G.rep.slice(-REELN),n=l.length,z=G.rep.slice(0,-REELN),step=Math.min(.42,5.2/n),T0=Math.min(...l.map(r=>r.at??0)),T1=G.t||1;
 show({t:'reel',win,st,then,u:0,i:0,ok:z.filter(r=>r.w>0).length,no:z.filter(r=>!(r.w>0)&&!r.vs).length,T:.7+n*step+1.5,l:l.map((r,i)=>({k:r.k,loc:CALL[r.k].loc,w:r.w,vs:r.vs,who:r.t.slice(0,3),s:.7+i*step,at:r.at??T0+(T1-T0)*(i+1)/n}))})}
function reelEnd(){if(V.t!='reel')return;const f=V.then;V.then=null;f?.()}
const reelMin=()=>{const v=V,l=v.l,u=v.u;let a=0,sa=0;for(const e of l){if(u<e.s)return a+(e.at-a)*Math.min(1,Math.max(0,(u-sa)/(e.s-sa||1)));a=e.at;sa=e.s}return a+(G.t-a)*Math.min(1,(u-sa)/.9)};
function reelTick(dt){const v=V;if(v.t!='reel')return;v.u+=dt;while(v.i<v.l.length&&v.u>=v.l[v.i].s){const e=v.l[v.i],b=ov.querySelector('.rlm');e.w>0?v.ok++:e.vs?0:v.no++;if(b){const d=document.createElement('div');d.className='rl '+(e.w>0?'ok':e.vs?'vs':'no');d.innerHTML=`${e.who.map(i=>photo(i)).join('')}<i>${e.w>0?'✓':e.vs?'–':'✗'}</i>`;b.append(d);e.e=d;ov.querySelector('.rlo').textContent=v.ok;ov.querySelector('.rln').textContent=v.no}buzz('tap');v.i++}
 const c=ov.querySelector('.rlc');if(c){const m=G.mode==1?0:Math.min(480,480*reelMin()/G.dur|0),x=G.mode==1?_('Talas ','Wave ')+G.wave:`${String((22+(m/60|0))%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;if(c.textContent!=x)c.textContent=x;ov.querySelector('.rlp i').style.width=Math.min(100,100*v.u/(v.T-1.1))+'%'}
 const cnt={};for(const e of v.l){if(!e.e)continue;const L=LOC[e.loc],n=cnt[e.loc]=(cnt[e.loc]??-1)+1,p=spot(L[0],L[1],(W3?.ok?W3.top(e.loc):0)+1.2);e.e.style.transform=`translate(${clamp(p[0],30,innerWidth-30).toFixed(1)}px,${(p[1]-n*15).toFixed(1)}px)`}
 if(v.u>v.T-1.1&&!v.end){v.end=1;ov.querySelector('.rlf')?.classList.add('on');buzz(v.win?'win':'miss')}
 if(v.u>=v.T)reelEnd()}
/* ono što grad crta dok ide snimak: kombi koji juri ka svakom pozivu */
const reelScene=()=>({vans:V.l.filter(e=>e.who.length&&V.u>e.s-.75&&V.u<e.s+.5).map(e=>({loc:e.loc,q:Math.min(.985,(V.u-e.s+.75)/.75),park:V.u>=e.s})),tod:Math.min(1,reelMin()/G.dur)+(V.win&&V.end?.25:0),calls:V.l.filter(e=>e.e).map(e=>({loc:e.loc,hot:false,c:e.w>0?[.35,1,.5]:[1,.2,.08]}))});
const reelHTML=()=>`<div class="reel" data-a="reelx"><header><small>${_('Snimak noći','The night, replayed')}</small><b class="rlc">22:00</b><u class="rlp"><i></i></u></header><div class="rlm"></div><footer><span class="ok"><b class="rlo">0</b> ${_('rešeno','solved')}</span><span class="no"><b class="rln">0</b> ${_('propalo','lost')}</span></footer><div class="rlf"><div class="stamp ${V.win?'ok':'no'}">${V.win?_('Zora!','Dawn!'):_('Dosta za noćas','Enough for tonight')}</div></div><small class="rls">${_('Dodirni da preskočiš','Tap to skip')}</small></div>`;
const ZVIEW={reel:reelHTML},ZACT={reelx:reelEnd};
const moLine=()=>(G?.moB||0)>2?` ${_('Najduži zamah','Longest momentum')}: ${G.moB}.`:'';
