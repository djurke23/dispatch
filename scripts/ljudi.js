// Ostali vajani likovi. Zajednički alati su gore (glava, trup, ruka, noga), a lik je samo ono po čemu se razlikuje.
// The rest of the sculpted figures. Shared tools first (head, torso, arm, leg); a figure is only what makes it different.
// Delovi own_h i own_n (svoja kapa i svoj šal) nestaju kad lik obuče nešto iz garderobe; hat i neck kažu gde to dolazi.
window.LJUDI=({hex,INK,clay,part,flip,tufts,strand,ns,h3,ss,mix,cl,mx,ball,glint,eyeOut})=>{
const{sin,cos,min,max,abs,PI,hypot,sqrt,floor}=Math,TAU=PI*2;
const wool=(a,b,f=7,k=.7)=>(x,y,z)=>mx(a,b,ss(.4,.75,ns(x*f+3,y*f*.8,z*f))*k),fold=(k=.012,f=13)=>(x,y,z)=>(ns(x*f,y*f*.6,z*f)-.5)*k,BR=hex('#d9a441');
/* koža: fleke, rumenilo na obrazima i vrhu nosa */
const flesh=(SK,SD,SR,k=.6)=>(x,y,z)=>{const a=abs(x);return mx(mx(SK,SD,ss(.45,.8,ns(x*11,y*11+4,z*11))*.35),SR,k*max(ss(.075,.0,hypot(a-.105,(y-.25)*1.1,(z-.13)*.6)),ss(.05,.0,hypot(x,y-.23,(z-.24)*.8)),ss(.035,.0,hypot(a-.185,(y-.31)*.5,(z)*.6))))};
const tw=(B,f)=>B.two(f);
/* glava čoveka */
/* bore: na čelu i od nosa do usta */
const crease=(w,x,y,z)=>{if(!w||z<.08)return 0;const a=abs(x),l=(d,s)=>Math.exp(-((d/s)**2)),nx=.05+(.222-y)*.42;return w*max(ss(.1,.05,a)*.8*max(l(y-.455-a*a*2,.006),l(y-.49-a*a*2,.006),l(y-.522-a*a*2,.006)*.7),y<.225&&y>.12?l(a-nx,.0065)*ss(.12,.15,y):0,ss(.09,.11,a)*ss(.17,.15,a)*l(y-.345+(a-.12)*.25,.005)*.6)};
/* spušta teme: čelo je inače previsoko */
const sq=(d,f=.78,y0=.36)=>{for(let i=1;i<d.length;i+=10){const v=d[i]-y0;if(v>0)d[i]-=(1-f)*v*v/(v+.05)}return d};
/* blaže lice: veće i otvorenije oči, kraći nos, širi i topliji osmeh, manje bora. Crte lika ostaju, samo su življe */
const soft=o=>{const e={r:.041,dr:.6,x:.078,...o.eye},n={z:.248,r:.026,b:0,...o.nose},m={w:.05,sm:.004,t:.0115,col:hex('#8f5248'),...o.mouth},b=o.brow===null||o.brow===false?o.brow:{y:.412,t:.0095,...o.brow},big=e.r>.05;return{...o,wr:(o.wr||0)*.4,bag:o.bag&&mx(o.bag,o.SK,.45),eye:{...e,r:e.r*(big?1.05:1.24),x:e.x+(big?.002:.008),dr:e.dr*.66,is:(e.is??.52)+.07,pu:(e.pu??.2)+.045},nose:{...n,z:.19+(n.z-.19)*(e.lash?.62:.78),r:n.r*(e.lash?.84:.94),b:n.b*.6,y:(n.y??.222)+.008},mouth:{...m,w:m.w*1.2,sm:m.sm+.006,t:m.t*(e.lash?1.12:1.05),col:mx(m.col,o.SK,e.lash?.06:.28)},brow:b&&{...b,y:b.y+.01,t:b.t*1.2}}};
function HD(o){window.HDN=(window.HDN||0)+1;o=soft(o);const wr=o.wr||0,sk0=o.sk,sk=(x,y,z)=>mx(sk0(x,y,z),o.SD.map(v=>v*.55),crease(wr,x,y,z)*.55),SK=o.SK,SD=o.SD,SR=o.SR,e={x:.078,y:.34,z:.142,r:.041,dr:.6,tilt:.1,yaw:.06,ir:[hex('#3a2a1a'),hex('#7a5a35')],wh:hex('#ece4d2'),...o.eye},q=e.r/.041,n={z:.248,r:.026,y:.222,b:.0,...o.nose},m={y:.138,w:.05,sm:.004,t:.0115,col:hex('#8f5248'),z:0,...o.mouth},b={y:.412,t:.0095,in:0,arch:.018,a:hex('#5f4a38'),b:hex('#8a6d52'),...o.brow},w=o.w??.178,cz=o.cz||0;
 const skin=clay(.0112,B=>{B.ell(0,.455,-.025,w,o.top??.185,.205,sk).ell(0,.25,.035,o.fw??.13,.2,.15,sk,{k:.07}).cap(0,-.12,-.035,0,.12,-.02,o.nk??.07,(o.nk??.07)+.006,sk,{k:.05});
  tw(B,s=>B.ell(s*(o.cx??.105),o.cy??.255,.108+cz,o.cr??.046,(o.cr??.046)*.85,.052,sk,{k:.05}).cap(s*(o.jx??.108),.195,.01,s*(o.jc??.046),o.chy??.075,.112,o.jr??.038,o.jr??.038,sk,{k:.05}));B.ell(0,o.chy??.07,.138,o.chw??.046,.042,.046,sk,{k:.045});
  tw(B,s=>B.ell(s*e.x,e.y+.012,e.z+.064,.05*q,.038*q,.048,SK,{sub:1,k:.035}).cap(s*.022,.4,.18,s*.122,.408,.138,o.br??.02,(o.br??.02)*.85,sk,{k:.03}));
  B.chain([[0,.395,.172,.02],[0,.33,mix(.19,n.z,.35)+n.b,.0205],[0,mix(.33,n.y,.6),mix(.19,n.z,.8)+n.b*.6,n.r*.9],[0,n.y,n.z,n.r]],sk,{k:.022});tw(B,s=>B.ell(s*n.r*.95,n.y-.002,n.z-.036,n.r*.72,n.r*.62,n.r*.85,sk,{k:.014}).ell(s*n.r*.5,n.y-n.r*.88,n.z-.012,.0085,.011,.012,INK,{sub:1,k:.008}));
  /* usne: ugao diže osmeh */const mz=.173+m.z;for(const s of[-1,1])B.cap(s*m.w,m.y+m.sm*(s>0?1+(m.as||0):1-(m.as||0)),mz-.012,0,m.y+.008,mz+.015,m.t*.72,m.t*1.05,m.col,{k:.012});B.cap(-m.w*.7,m.y-.011+m.sm*.4,mz+.003,m.w*.7,m.y-.011+m.sm*.4,mz+.003,m.t*.98,m.t*.98,m.col,{k:.012});B.cap(-m.w*1.05,m.y-.002+m.sm*(1-(m.as||0)),mz+.009,0,m.y-.003,mz+.017,.0046,.0042,INK,{sub:1,k:.006}).cap(0,m.y-.003,mz+.018,m.w*1.05,m.y-.002+m.sm*(1+(m.as||0)),mz+.009,.0042,.0042,INK,{sub:1,k:.006});
  /* kapci: dr 1 pola oka, 0 širom otvoreno */tw(B,s=>B.ell(s*e.x,e.y+(.043-e.dr*.018)*q,e.z+.013,.046*q,.0255*(q>1.36?.95:q),.037*(q>1.36?1.22:q),mx(SK,SR,o.lidc??.22),{k:.01,r:[.12,0,s*-e.tilt]}).ell(s*e.x,e.y-(.037-(e.lo||0))*q,e.z+.006,.033*q,.0095*q,.034*q,mx(SK,SR,.12),{k:.022}));
  if(o.bag)tw(B,s=>B.ell(s*(e.x+.002),e.y-.052*q,e.z+.026,.036*q,.013*q,.026,mx(SK,o.bag,.55),{k:.012}));
  if(o.ear==='p')tw(B,s=>B.chain([[s*.172,.28,-.01,.02],[s*.205,.34,-.025,.03],[s*.25,.43,-.06,.012],[s*.27,.47,-.075,.003]],sk,{k:.018}).ell(s*.215,.345,-.002,.011,.04,.014,SR,{sub:1,k:.01,r:[0,0,s*-.45]}));
  else if(o.ear!==0)tw(B,s=>B.ell(s*(w+.006),.315,-.015,.02,.054,.036,sk,{r:[.15,s*.5,s*-.12],k:.018}).ell(s*(w-.001),.264,-.005,.013,.019,.016,sk,{k:.014}).ell(s*(w+.024),.32,-.002,.011,.033,.019,SR,{sub:1,r:[.15,s*.5,s*-.12],k:.01}));o.extra?.(B)},{disp:(x,y,z)=>crease(wr,x,y,z)*.0055+(o.disp?.(x,y,z)||0)});
 const out=[skin];if(b)out.push(clay(.0085,B=>tw(B,s=>{for(let i=0;i<7;i++){const u=i/6,f=v=>b.y+sin(v*2.7)*b.arch+(1-v)*b.in+(s>0?b.as||0:0);B.cap(s*(.028+u*.095),f(u),.2-u*u*.052,s*(.045+u*.1),f(u+.12)+.004,.202-u*u*.06,b.t,b.t*(u>.8?.4:.8),mx(b.a,b.b,h3(i,s,4)*.8),{k:.007})}})));
 if(e.lash)out.push(clay(.0055,B=>tw(B,s=>{const L=[];for(let i=0;i<7;i++){const u=i/6*2-1;L.push([s*(e.x+u*.041*q),e.y+(.0245-e.dr*.0185)*q-u*u*.009*q+u*e.tilt*.03,e.z+.0475*q-u*u*.02*q-max(0,u)*.006,.0036])}B.chain(L,e.lash,{k:.004}).cap(L[6][0],L[6][1],L[6][2],L[6][0]+s*.016,L[6][1]+.011,L[6][2]-.012,.0035,.0015,e.lash,{k:.004})})));
 return{b:out,
 eyes:eyeOut(O=>{for(const s of[-1,1]){ball(O,s*e.x,e.y,e.z,e.r,[[e.pu??.2,INK,1],[(e.pu??.2)+.03,e.ir[0],1],[(e.is??.52)-.04,e.ir[1]],[(e.is??.52)+.02,e.ir[0],1],[(e.is??.52)+.08,e.wh,1],[1,mx(e.wh,SR,.12)],[1.7,mx(SK,SR,.7)]],s*e.yaw,-.02);glint(O,s*e.x+.012*q,e.y+.013*q,e.z+e.r+.001,.006*q);if(q>1.36)glint(O,s*e.x-.014*q,e.y-.012*q,e.z+e.r*.97,.0035*q)}}),
 lid:part([clay(.0095,B=>tw(B,s=>B.ell(s*e.x,e.y-.004,e.z+.006*q,.0435*q,.036*q,.0425*q,(x,y)=>y<e.y-.025*q?SD:mx(SK,SR,o.lidc??.22))))]),
 mouth:part([clay(.008,B=>B.ell(0,m.y-.002,.183+m.z,.036,.018,.017,hex('#3a1512')))]),my:m.y}}
/* trup: W pola širine ramena, D dubina grudi, h kukovi, be stomak */
const TR=(B,c,{W=.285,D=.165,h=.19,hd=.135,be=0,sh=.075,ny=.635}={})=>{B.ell(0,.44,-.005,W*.86,.3,D,c).ell(0,.7,-.03,W*.5,.075,.095,c,{k:.06}).cap(-W*.82,ny,-.012,W*.82,ny,-.012,sh+.01,sh+.01,c,{k:.09}).ell(0,.12,0,h,.25,hd,c,{k:.08});tw(B,s=>B.ell(s*W,ny-.005,-.005,sh,sh,sh+.01,c,{k:.05}));if(be)B.ell(0,.2,be*.55,h*.92,.21,hd+be*.5,c,{k:.09});return B};
/* rukav i šaka; šaka je L duga i R debela */
const HANDB=(SK,R=1.2,L=.72,NL)=>B=>{B.ell(0,-.36,.002,.031*R,.06,.046*R,SK,{r:[0,0,.08]}).cap(0,-.27,0,0,-.33,0,.033*R,.034*R,SK);[[.036,.105],[.013,.122],[-.012,.115],[-.034,.092]].forEach(([z,l])=>{z*=R;l*=L;B.chain([[0,-.4,z,.0172*R],[-.004,-.4-l*.5,z*1.12,.0152*R],[-.022,-.4-l*.98,z*1.15,.0138*R],[-.04,-.4-l*1.34,z*1.13,.0095*R]],NL?(x,y)=>y<-.4-l*1.12?NL:SK:SK,{k:.012})});B.chain([[-.004,-.335,.035*R,.02*R],[-.014,-.372,.068*R,.0172*R],[-.024,-.42,.082*R,.0142*R],[-.03,-.45,.082*R,.009*R]],SK,{k:.02})};
const ARMU=(c,a=.092,b=.074,d)=>part([clay(.0145,B=>B.ell(0,-.04,0,a*.9,a*1.05,a*.93,c).cap(0,-.02,0,0,-.33,0,a*.84,b*.93,c),{disp:d||fold(),dye:1})]);
const ARMF=(c,hd,{a=.078,b=.066,cf=c,q=0,ex}={})=>part([clay(.0135,B=>{B.cap(0,0,0,0,-.24,0,a,b,c).cap(0,-.215,0,0,-.262,0,b+.012,b+.014,cf,{k:.012}).ell(0,-.287,0,b,.03,b,c,{sub:1,k:.01})},{disp:fold(),dye:1}),...(q?[clay(.011,B=>B.cap(0,-.255,0,0,-.28,0,b-.006,b-.004,q))]:[]),clay(.0098,hd),...(ex||[])]);
const LEGU=(c,a=.106,b=.084,o={})=>part([clay(.0155,B=>B.cap(0,.02,0,0,-.39,0,a,b,c).ell(0,-.04,0,a*1.05,.14,a*1.04,c,{k:.05}),{disp:fold(o.f||.014)})]);
const SHOES=(c,s=1)=>B=>B.ell(0,-.338,.02,.07*s,.054,.095*s,c).cap(0,-.35,.06,0,-.352,.17*s,.062*s,.05*s,c).box(0,-.378,.08,.064*s,.012,.15*s,.01,mx(c,INK,.6),{k:.006}).box(0,-.375,-.045,.055*s,.018,.045,.01,mx(c,INK,.6),{k:.006}).ell(0,-.45,.05,.3,.058,.4,c,{sub:1,k:.004});
const LEGF=(c,sh,a=.083,b=.074,z=1)=>part([clay(.0145,B=>B.cap(0,0,0,0,-.3,0,a,b,c).ell(0,-.295,.01,b+.012,.03,b+.012,c,{k:.015}),{disp:fold(.014)}),clay(.0118,SHOES(sh,z))]);
/* kragna košulje: dva kraka oko vrata */
const COLL=(c,y=.7,w=.1,z=.1,l=.1)=>clay(.0105,B=>{B.ell(0,y-.01,-.03,w+.022,.05,w+.03,c).ell(0,y+.045,-.025,w+.004,.09,w+.012,c,{sub:1,k:.01}).box(0,y,.16,.05,.16,.12,.02,c,{sub:1,r:[0,0,.0],k:.02});tw(B,s=>B.box(s*.062,y-.045,z+.012,.034,l*.55,.009,.007,c,{r:[-.25,s*.35,s*.5],k:.012}))});
/* pramen: putanja sa zadebljanjem u sredini */
const curl=(B,p,r,c,k=.008)=>B.chain(p.map((q,i)=>{const u=i/(p.length-1);return[...q,r*(i==0?.8:u<.5?1:1.7*(1-u)+.04)]}),c,{k});
const rnd=(i,s)=>k=>h3(i,k,s);
/* pletenica: dva upletena niza jaja */
const braid=(B,p,r,c,n=11)=>{for(let i=0;i<=n;i++){const u=i/n*(p.length-1),a=min(p.length-2,floor(u)),f=u-a,q=[0,1,2].map(j=>mix(p[a][j],p[a+1][j],f)),s=i%2?1:-1,t=r*(1-.45*i/n);B.ell(q[0]+s*t*.36,q[1],q[2]+t*.1,t*.82,t*1.2,t*.86,c,{k:.007,r:[0,0,s*.5]})}return B};
/* isto spuštanje temena, ali pre dodavanja kose i rogova */

return{...window.NEMANI?.({hex,INK,clay,part,flip,tufts,strand,ns,ss,mix,mx,ball,glint,eyeOut,wool,fold,flesh,HD,curl,rnd,BR}),...window.GRADJANI?.({hex,INK,clay,part,flip,strand,ns,ss,mix,mx,ball,glint,eyeOut,wool,fold,flesh,tw,HD,TR,HANDB,ARMU,ARMF,LEGU,LEGF,COLL,curl,rnd,braid,sq,BR}),
}};
