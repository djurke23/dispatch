/* Kratki kadrovi u smeni: polazak kombija i pogled izbliza kad se posao završi.
   Short shots during a shift: the van leaving, and a close look when a job ends.

   Polazak ide samo za prvi tim u smeni i za velike pozive, traje oko tri sekunde i preskače se dodirom; vreme smene za to vreme stoji.
   Ishod (V.t=='res', V.show) menja kameru mape u filmsku. Oba se gase uz `calm` i uz isključene filmove. */
const kadOn=()=>!calm&&filmOn()&&!document.hidden;
const goWant=c=>kadOn()&&!G.tut&&!G.prac&&(!G.sent||bigEnd(c));
const GOT=3.1;
function goShot(c,team){G.sent=1;show({t:'go',id:c.id,k:c.k,crew:team.map(face3),u:0,cut:1});beep(147,.5);beep(196,.5,.12);beep(294,.7,.24)}
function goEnd(){if(V.t=='go')show({t:''})}
const goHTML=()=>`<div class="film" data-a="goend"><i class="fb"></i><div class="fb lo"><b>${_('Tim kreće','The team sets off')}</b><p>${tr(CALL[V.k].x[0])}</p></div></div>`;
/* kombi stoji na platou ispred centrale, tim utrči, pa kombi krene pored kamere */
function goScene(dt){V.u+=dt;const u=V.u/GOT,go=Math.max(0,(u-.56)/.44),n=V.crew.length,tall=innerHeight>innerWidth,k=tall?.55:1;W3.go(townOf());const at=W3.film('@hq'),D=go*go*9,vx=.7*k+D*Math.cos(.3),vz=-.1+D*Math.sin(.3),figs=[];
 V.crew.forEach((id,i)=>{const t=Math.min(1,Math.max(0,(V.u-.25-i*.22)/1.1));if(t>=1)return;const f=[(-2.2-i*.85)*k,1.1-i%2*.8],e=[.7*k-1.15,.1];figs.push([id,'walk',at[0]+f[0]+(e[0]-f[0])*t,at[2]+f[1]+(e[1]-f[1])*t,Math.atan2(e[0]-f[0],e[1]-f[1])])});
 W3.frame(dt,{rain:raining(),...skyOf(),film:{cam:{x:at[0]+go*go*1.5,y:at[1]+1.15,z:at[2],a:.34-u*.2,p:.13,r:(tall?3.3:3)+go*.7},figs,flash:0,cut:V.cut,clear:-1,solo:1},rect:{x:0,y:0,w:innerWidth,h:innerHeight},calm,calls:[],jobs:[],vans:[{loc:CALL[V.k].loc,q:0,at:[at[0]+vx,at[2]+vz,.3],park:!go}],wx:G.wx||'',min:Math.min(480,480*G.t/G.dur)+1320,tod:G.mode==1?.4:Math.min(1,G.t/G.dur)});V.cut=0;if(V.u>GOT)goEnd()}
/* ishod izbliza: kamera kreće nisko i polako obilazi tim */
function resFilm(dt){if(V.t!='res'||!V.show||V.seen||!kadOn())return null;V.su=(V.su||0)+dt;const foe=!!foeOf(V.k),l=CALL[V.k].loc,at=W3.film(foe?l:'@'+l),u=Math.min(1,V.su/2.6),e=1-(1-u)**3,k=innerHeight>innerWidth?1:foe?.95:.7,cut=!V.sc;V.sc=1;
 return{cam:{x:at[0],y:at[1]+(foe?3:1.25),z:at[2]+(foe?0:.4),a:(V.win?-.55:.5)+(V.win?.5:-.3)*e,p:(foe?.16:.2)+(V.win?0:.1*e),r:(foe?8.6:V.win?4.3:3.7)*k*(V.win?1-.12*e:1+.22*e)},figs:[],flash:0,cut,clear:foe?5:3.4}}
const KDVIEW={go:goHTML},KDACT={goend:goEnd};
