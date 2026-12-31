// Kartica dolazaka: pokloni za svaki dan, za tri dana u nedelji i za deset dana u mesecu.
// The time card: a gift for every day, for three days in a week and for ten days in a month.
// Propušten dan ništa ne briše: kartica samo čeka. / A missed day costs nothing, the card just waits.
const GDAY=[10,12,15,15,20,25,40],GWEEK=3,GMON=10,newGift=()=>({d:'',n:0,w:'',wn:0,m:'',mn:0});
/* odeća koja se ne prodaje: 1 nedeljni poklon, 2 mesečni */
const GWEAR={tirkiz:1,boa:1,narandza:1,medalja:1,propeler:2,torta:2,svetionik:2,oblak:2,nocna:2,gnezdo:2};
const giftOn=()=>past(0),giftDay=()=>today(),giftMon=()=>today().slice(0,7);
/* sat na telefonu ume da skoči: dan iz daleke budućnosti ne sme da zaključa karticu */
const giftFar=()=>{const a=Date.parse(S.gift.d),b=Date.parse(giftDay());return a-b>3*864e5};
const giftReady=()=>giftOn()&&(S.gift.d<giftDay()||giftFar());
const giftW=()=>S.gift.w==weekId()?S.gift.wn:0,giftM=()=>S.gift.m==giftMon()?S.gift.mn:0;
/* sledeći poklon te vrste koji još nije u garderobi */
const giftItem=t=>{const l=Object.keys(GWEAR).filter(k=>GWEAR[k]==t),o=t==2?+giftMon().slice(5)%l.length:0;return[...l.slice(o),...l.slice(0,o)].find(k=>!S.wown.includes(k))||''};
const giftShop=()=>Object.keys(WEAR).filter(k=>!GWEAR[k]&&!wown(k)).sort((a,b)=>WEAR[a][1]-WEAR[b][1])[0]||'';
function giftPunch(){if(!giftReady())return null;const g=S.gift,out=[],give=(k,why,coins)=>{if(k){S.wown.push(k);out.push({k,why})}else{S.coins+=coins;out.push({c:coins,why})}},w=weekId(),m=giftMon();
 if(g.w!=w){g.w=w;g.wn=0}if(g.m!=m){g.m=m;g.mn=0}g.d=giftDay();g.n++;g.wn++;g.mn++;
 const c=GDAY[(g.n-1)%7];S.coins+=c;out.push({c,why:0});if(g.n%7==0)give(giftShop(),1,60);if(g.wn==GWEEK)give(giftItem(1),2,80);if(g.mn==GMON)give(giftItem(2),3,200);save();return out}

/* ---------- prozor ---------- */
const GWHY=[['Današnji dolazak','Today’s punch'],['Cela kartica','A full card'],['Nedeljni poklon','Weekly gift'],['Mesečni poklon','Monthly gift']];
const giftBox='<svg class="gd" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 28h44v28H10z" fill="#a8362c"/><path d="M7 20h50v11H7z" fill="#c8472f"/><path d="M28 20h8v36h-8z" fill="#e0aa48"/><path d="M32 20C18 20 14 6 23 6c6 0 9 8 9 14zm0 0c14 0 18-14 9-14-6 0-9 8-9 14z" fill="none" stroke="#e0aa48" stroke-width="4"/></svg>';
/* pečat dolaska: kvačica u dvostrukom prstenu, svaki dan malo drugačije nagnut */
const tcStamp=i=>`<svg class="tcs" viewBox="0 0 64 64" aria-hidden="true" style="--r:${[-13,8,-6,14,-10,6,-8][i]}deg"><circle cx="32" cy="32" r="28.500" fill="none" stroke-width="3.200"/><circle cx="32" cy="32" r="23.500" fill="none" stroke-width="1.300" stroke-dasharray="2.600 2.300"/><path d="m19.500 33.500 9 9.500 17-21" fill="none" stroke-width="6.400" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function giftHTML(){const g=S.gift,rd=giftReady(),b=Math.floor((g.n-(rd?0:1))/7)*7,got=V.got,row=(t,n,goal,a,wn)=>{const last=got?.find(x=>x.why==t+1),k=last?.k||(n>=goal?'':giftItem(t)),dn=n>=goal;
  return`<div class="tcr ${dn?'dn':''}">${last?.k?wpic(k):k?wpic(k):giftBox}<div><small>${tr(GWHY[t+1])}</small><b>${dn?_('Preuzeto','Collected'):k?tr(WEAR[k][2]):cash(t==1?80:200)}</b><span class="tcp" role="img" aria-label="${Math.min(n,goal)}/${goal}">${Array.from({length:goal},(_x,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span></div><em>${dn?_(`novi ${wn[0]}`,`a new one ${wn[1]}`):_(`${goal} ${a[0]}`,`${goal} ${a[1]}`)}</em></div>`};
 return`<div class="sheet tcd"><div class="row nmr"><h2>${_('Kartica dolazaka','Time card')}</h2>${coin()}</div>
 <div class="tck"><header><b>Odd Hours</b><span>${_('kartica br.','card no.')} ${b/7+1}</span></header><div class="tcg">${GDAY.map((c,i)=>{const on=b+i<g.n,now=rd&&b+i==g.n;return`<div class="tc ${on?'on':''} ${now?'now':''} ${got&&b+i==g.n-1?'hit':''} ${i==6?'big':''}"><small>${_('Dan','Day')} ${i+1}</small><b>${i==6?giftBox:COINI}${c}</b>${on?tcStamp(i):''}</div>`}).join('')}</div></div>
 ${got?`<div class="tcn" role="status">${got.map((x,i)=>`<div style="--i:${i}">${x.k?wpic(x.k):`<span class="gd">${COINI}</span>`}<p><small>${tr(GWHY[x.why])}</small><b>${x.k?tr(WEAR[x.k][2]):'+'+x.c}</b></p></div>`).join('')}</div>`:`<p class="tct">${rd?_('Otkucaj karticu i uzmi današnji poklon. Propušten dan ništa ne kvari, kartica te čeka.','Punch the card and take today’s gift. A missed day spoils nothing, the card waits for you.'):_('Danas je već otkucano. Sledeći poklon te čeka sutra.','Already punched today. The next gift is waiting tomorrow.')}</p>`}
 ${row(1,giftW(),GWEEK,['dana u nedelji','days this week'],['od ponedeljka','on Monday'])}${row(2,giftM(),GMON,['dana u mesecu','days this month'],['od prvog u mesecu','on the first'])}
 <div class="row acts">${rd?B('back','Kasnije','Later')+B('punch','Otkucaj karticu','Punch the card','go'):`${got?.some(x=>x.k)?B('ward','Garderoba','Wardrobe'):''}${B('back','Zatvori','Close','go')}`}</div></div>`}
const giftBtn=()=>giftOn()?`<button class="tcb ${giftReady()?'rd':''}" data-a="card"><b>${_('Kartica dolazaka','Time card')}</b><small>${giftReady()?_('poklon te čeka','a gift is waiting'):_('sledeći poklon sutra','next gift tomorrow')}</small>${giftReady()?'<em class="bdg">1</em>':''}</button>`:'';
/* prvi put tog dana kartica se sama otvori na početnom ekranu */
let giftSeen='';function giftAuto(){if(V.t=='menu'&&(logo||panoIn))return void setTimeout(giftAuto,300);/* sačekaj da prođe prvi ekran i da se sto digne */if(V.t!='menu'||G||giftSeen==today()||!giftReady()||newIn())return;setTimeout(()=>{if(V.t=='menu'&&!G&&giftSeen!=today()&&giftReady()&&!newIn()){giftSeen=today();sub('card')}},1300)}
const DVIEW={card:()=>shOn()?card3():giftHTML()},DACT={card(){giftSeen=today();sub('card')},punch(){if(shOn())return punch3();const got=giftPunch();if(!got)return show();buzz('hit');beep(180,.07);[660,880,1175].forEach((f,i)=>beep(f,.16,.12+i*.09));if(got.length>1)setTimeout(()=>buzz('win'),420);show({...V,got})}};
