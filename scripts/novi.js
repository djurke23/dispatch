// Nov izgled likova (proba na troje): veća glava, čisti veliki oblici, pravi kapci, krupni pramenovi, odelo sa reverima.
// The new look (tried on three so far): bigger head, clean large shapes, real eyelids, chunky locks, clothes with proper lapels.
// Sve što leži na nečemu (obrve, usta, reveri, dugmad) pita podlogu gde je: on(telo,x,y) vraća z površine.
window.NOVI=({hex,INK,clay,part,flip,ns,h3,ss,mix,mx,ball,glint,eyeOut,dist})=>{
const{sin,cos,min,max,abs,PI,hypot,sqrt,tan}=Math,TAU=PI*2;
/* promašaj (tačka preko ivice) klizi ka sredini dok ne nađe površinu */const on=(c,x,y)=>{for(let n=0;n<14;n++){let z=.7;for(let i=0;i<140;i++){const d=dist(c.P,x,y,z,c.disp);if(d<.0005)return z;if(z<-.06)break;z-=d*.8}x*=.95;y-=.008}return 0};
const grad=(a,b,y0,y1)=>(x,y,z)=>mx(a,b,ss(y0,y1,y));
/* nabori: oštre linije u tkanini, najviše oko laktova i kolena */
const crz=(k,fx=5,fy=9,sd=0)=>(x,y,z)=>{const n=ns(x*fx+sd,y*fy+x*3+z*2,z*fx+sd),r=1-abs(2*n-1);return k*r**5};
const bend=(k,y0,w=.1,f=70)=>(x,y,z)=>{const e=Math.exp(-(((y-y0)/w)**2));return k*e*(.5+.5*sin(y*f+sin(Math.atan2(x,z)*2)*1.6))};
const plus=(...l)=>(x,y,z)=>l.reduce((s,f)=>s+f(x,y,z),0),SOFT={br:.22,ao:.85};
/* ---------- glava ---------- */
/* kapci: ljuska preko očne jabučice sa bademastim otvorom, preko nje gornji kapak odsečen pravom linijom, i tamna ivica */
const kapci=(e,R,c1,c2)=>{const at=(s,X,up,r)=>{const y=up*e.r+X*(e.tilt+(s>0?e.tl||0:-(e.tl||0)));return[s*(e.x+X),e.y+y,e.z+.004+sqrt(max(0,r*r-X*X-y*y))]},w=.97,h=(.66-e.lo)/2;
 return{at,b:[clay(.0066,B=>{B.two(s=>B.ell(s*e.x,e.y,e.z+.001,R*.985,R*.985,R*.985,(x,y)=>y>e.y?c1:c2,{k:.004}));B.two(s=>B.ell(s*e.x,e.y+(.66+e.lo)/2*e.r,e.z+e.r,e.r*w,e.r*h,e.r*.95,null,{sub:1,r:[0,0,s*e.tilt*.6],k:.003}))},SOFT),
  clay(.0066,B=>{B.two(s=>B.ell(s*e.x,e.y,e.z+.004,R,R,R,c1,{k:.004}));B.two(s=>{const a=s*(e.tilt+(s>0?e.tl||0:-(e.tl||0)));B.box(s*e.x+sin(a)*.09,e.y+e.up*e.r-cos(a)*.09,e.z,.073,.09,.12,.002,null,{sub:1,r:[0,0,a],k:.003})})},SOFT),
  clay(.0046,B=>B.two(s=>{const P=[];for(let i=0;i<=8;i++){const X=(i/4-1)*e.r*.97;P.push([...at(s,X,e.up,R+.001),(e.lt||.0045)*(i==0?.5:1)])}B.chain(P,e.lash,{k:.003});if(e.fl){const l=P[8];B.cap(l[0],l[1],l[2],l[0]+s*e.fl,l[1]+e.fl*.7,l[2]-.008,e.lt,.0012,e.lash,{k:.003})}}),{br:0,ao:0})]}};
function glava(o){const{SK,SD,SR}=o,e={x:.084,y:.335,z:.112,r:.062,up:.42,lo:-.6,tilt:.08,tl:0,is:.6,pu:.3,yaw:.03,pit:0,ir:[hex('#3a2a1a'),hex('#8a6236')],wh:hex('#efe8da'),lash:hex('#2a1a18'),lt:.0045,fl:0,...o.eye},n={y:.225,z:.245,r:.028,w:1,b:0,...o.nose},m={y:.135,w:.052,sm:.008,as:0,t:.012,col:mx(SK,SR,.7),...o.mouth},b={y:.415,x0:.03,x1:.132,in:0,out:0,arch:.012,t:.0125,as:0,col:hex('#4a3626'),...o.brow},S=[.195,.185,.2,.42,-.025];(o.skull||[]).forEach((v,i)=>S[i]=v);const[sw,sh,sd,sy,sz]=S,j={x:.1,y:.165,cx:.035,cy:.07,r:.045,z:.095,...o.jaw},ck={x:.105,y:.235,r:.05,...o.cheek},eR=e.r*1.09;
 const col=(x,y,z)=>{const a=abs(x),g=(d,r)=>Math.exp(-((d/r)**2)),f=ss(.02,.1,z);let c=mx(SK,SD,.55*ss(.09,-.03,y));c=mx(c,SR,(o.bl??.42)*f*max(g(hypot(a-ck.x-.01,y-ck.y),.05),.9*g(hypot(x,(y-n.y)*1.1,(z-n.z)*.8),.04)));return o.paint?o.paint(x,y,z,c):c};
 const base=B=>{B.ell(0,sy,sz,sw,sh,sd,col).ell(0,.25,.03,o.fw??.145,.19,.148,col,{k:.08}).cap(0,-.12,-.02,0,.13,-.02,(o.nk??.075)*.84,(o.nk??.075)+.004,col,{k:.04});
  B.two(s=>B.cap(s*j.x,j.y,.015,s*j.cx,j.cy,j.z,j.r,j.r*.95,col,{k:.06}).ell(s*ck.x,ck.y,.098,ck.r,ck.r*.86,.05,col,{k:.05}));B.ell(0,j.cy,j.z+.03,j.cw??.04,.036,.04,col,{k:.04}).ell(0,m.y+.005,.125,.066,.048,.054,col,{k:.05});
  /* koren nosa i luk iznad očiju */B.two(s=>B.cap(s*.02,b.y-.018,.155,s*.12,b.y-.014,.115,o.ridge??.024,(o.ridge??.024)*.8,col,{k:.04}));
  B.two(s=>B.ell(s*e.x,e.y,e.z,e.r*1.1,e.r*1.02,e.r*1.1,col,{sub:1,k:.018}));
  B.chain([[0,b.y-.01,.165,.021],[0,mix(b.y,n.y,.5),mix(.172,n.z,.42)+n.b,.0185],[0,n.y+.012,n.z-.012,n.r*.86],[0,n.y,n.z,n.r]],col,{k:.02}).two(s=>B.ell(s*n.r*.92*n.w,n.y-.004,n.z-.03,n.r*.6,n.r*.56,n.r*.78,col,{k:.012}));
  if(o.ear!==0){const E=o.ear||[1,0],q=E[0],x=sw*.97+(E[1]||0);B.two(s=>B.ell(s*x,.325,-.02,.022*q,.056*q,.038*q,col,{r:[.12,s*.45,s*-.14],k:.016}).ell(s*(x-.004),.275,-.008,.015*q,.02*q,.017*q,col,{k:.012}).ell(s*(x+.02*q),.33,-.006,.0125*q,.036*q,.02*q,col,{sub:1,r:[.12,s*.45,s*-.14],k:.008}))}
  o.extra?.(B)};
 const s0=clay(.0095,base),z=(x,y)=>on(s0,x,y),mo=u=>[u*m.w,m.y+m.sm*u*u+m.as*u];
 /* usne se dodaju, pa crta usta traži površinu sa usnama */
 const usta=B=>{const L=(u,d)=>{const[x,y]=mo(u);return[x,y+d,z(x,y+d)-m.t*.35]};B.chain([-.96,-.5,-.12,.12,.5,.96].map(u=>[...L(u,m.t*(abs(u)<.3?.62:.5)),m.t*(abs(u)>.9?.35:.72)]),m.col,{k:.005}).chain([-.7,-.3,.3,.7].map(u=>[...L(u,-m.t*.85),m.t*(abs(u)>.6?.5:.95)]),m.col,{k:.005})},usne=B=>{base(B);usta(B)},s1=clay(.0095,usne),z1=(x,y)=>on(s1,x,y);
 /* usne su svoj, finiji komad: tako im je ivica čista */const skin=clay(.0095,B=>{base(B);o.fine?.(B,z)},SOFT);
 const K=kapci(e,eR,mx(SK,SR,o.lc??.3),mx(SK,SR,.18)),at=K.at,LC=mx(SK,SR,o.lc??.3);
 const out=[skin,clay(.0062,usta,{br:.2,ao:.3}),...K.b,
  clay(.0048,B=>{const P=[];for(let i=0;i<=12;i++){const[x,y]=mo((i/6-1)*1.05);P.push([x,y,z1(x,y)+.0014,i%12?.0048:.003])}B.chain(P,hex('#4a1d18'),{k:.003});B.two(s=>B.ell(s*n.r*.48,n.y-n.r*.82,n.z-.002,.0075,.0045,.008,hex('#4a1d18'),{k:.002}))},{br:0,ao:0})];
 if(o.brow!==0)out.push(clay(.0068,B=>B.two(s=>{const P=[],N=7;for(let i=0;i<=N;i++){const u=i/N,x=mix(b.x0,b.x1,u),y=b.y+(s>0?b.as:0)+sin(u*PI*.85)*b.arch+(1-u)*b.in+u*b.out;P.push([s*x,y,z(s*x,y)+b.t*.25,b.t*(u<.15?.8:u<.55?1:mix(1,.28,(u-.55)/.45))])}B.chain(P,b.col,{k:.006})}),{br:.35,ao:.4}));
 o.more?.(out,z,skin);
 return{b:out,z,skin,e,my:m.y,
 eyes:eyeOut(O=>{for(const s of[-1,1]){ball(O,s*e.x,e.y,e.z,e.r,[[e.pu,INK,1],[e.pu+.05,e.ir[0],1],[e.is-.06,e.ir[1]],[e.is+.03,e.ir[0],1],[e.is+.07,e.wh,1],[1.05,mx(e.wh,SR,.1)],[1.8,mx(SK,SR,.6)]],s*e.yaw,e.pit);glint(O,s*e.x+e.r*.24,e.y+e.r*.2,e.z+e.r*.985,e.r*.15);glint(O,s*e.x-e.r*.24,e.y-e.r*.22,e.z+e.r*.965,e.r*.07)}}),
 lid:part([clay(.0085,B=>B.two(s=>B.ell(s*e.x,e.y,e.z+.003,eR,eR,eR,LC)),SOFT),clay(.005,B=>B.two(s=>{const P=[];for(let i=0;i<=6;i++){const X=(i/3-1)*e.r*.95;P.push([...at(s,X,e.lo*.75,eR),e.lt])}B.chain(P,e.lash,{k:.003})}),{br:0,ao:0})]),
 mouth:part([clay(.007,B=>B.ell(0,m.y-.004,z(0,m.y)-.006,m.w*.62,.02,.014,hex('#3a1012')).ell(0,m.y-.014,z(0,m.y)-.001,m.w*.4,.009,.011,hex('#a8483f'),{k:.004}),{br:0,ao:.3})])}}
/* ---------- ruke i noge ---------- */
const HAND=(SK,R=1.25,NL)=>clay(.0085,B=>{B.cap(0,-.25,0,0,-.33,0,.03*R,.032*R,SK).ell(0,-.365,.002,.03*R,.052*R,.045*R,SK,{k:.02});[[.034,.072,.0168],[.0115,.086,.0178],[-.0125,.08,.0172],[-.0345,.062,.0152]].forEach(([z,l,r])=>{z*=R;l*=R;r*=R;B.chain([[.004,-.392,z,r*1.02],[-.002,-.392-l*.5,z*1.08,r],[-.022,-.392-l*.92,z*1.1,r*.92],[-.042,-.392-l*1.18,z*1.08,r*.76]],SK,{k:.0055})});B.chain([[-.002,-.34,.03*R,.021*R],[-.012,-.372,.062*R,.0195*R],[-.024,-.412,.074*R,.017*R],[-.034,-.436,.072*R,.0125*R]],SK,{k:.012})},{br:.2,ao:.7});
const NADL=(c,a,b,o={})=>part([clay(.0135,B=>B.ell(0,-.045,0,a*.96,a*1.02,a*.95,c).cap(0,-.05,0,0,-.33,0,a*.9,b,c,{k:.04}),{disp:crz(.006,6,10,o.sd||1),dye:1,...SOFT})]);
/* rukav se završava ravno, ispod njega viri manžetna q */
const PODL=(c,hd,a,b,o={})=>part([clay(.0125,B=>{B.cap(0,0,0,0,-.25,0,a,b,c);if(o.cuff)B.cap(0,-.215,0,0,-.25,0,b+.013,b+.015,o.cuff,{k:.004});B.box(0,-.372,0,.2,.1,.2,.004,null,{sub:1,k:.006}).cap(0,-.24,0,0,-.4,0,b-.016,b-.016,null,{sub:1,k:.006})},{disp:crz(.005,7,12,4),dye:1,...SOFT}),...(o.q?[clay(.0105,B=>B.cap(0,-.24,0,0,-.262,0,b-.004,b-.004,o.q).box(0,-.388,0,.2,.1,.2,.004,null,{sub:1,k:.005}),SOFT)]:[]),hd,...(o.ex||[])]);
const BUTI=(c,a,b)=>part([clay(.0145,B=>B.cap(0,.02,0,0,-.39,0,a,b,c).ell(0,-.05,0,a*1.03,.15,a*1.05,c,{k:.05}),{disp:crz(.006,5,8,7),...SOFT})]);
const CIP=(c,s,z)=>clay(.0095,B=>{const so=mx(c,INK,.55);B.ell(0,-.332,-.005,.058*s,.05,.072*z,c).chain([[0,-.335,.03,.05*s],[0,-.345,.09*z,.05*s],[0,-.352,.14*z,.044*s]],c,{k:.03}).box(0,-.46,.05,.3,.0785,.4,.002,null,{sub:1,k:.003}).box(0,-.379,.056*z,.052*s,.0105,.126*z,.0095,so,{k:.002}).ell(0,-.3,.03,.036*s,.03,.04,mx(c,INK,.3),{sub:1,k:.01});for(let i=0;i<3;i++)B.cap(-.02*s,-.296-i*.009,.058+i*.02,.02*s,-.296-i*.009,.058+i*.02,.0055,.0055,mx(c,hex('#d8c8a8'),.45),{k:.003})},SOFT);
const POTK=(c,sh,a,b,s=1,z=1)=>part([clay(.0135,B=>B.cap(0,0,0,0,-.29,0,a,b,c).cap(0,-.24,.004,0,-.33,.004,b,b+.012,c,{k:.03}).box(0,-.42,0,.2,.1,.2,.004,null,{sub:1,k:.006}),{disp:plus(crz(.005,6,9,3),bend(.006,-.27,.06,85)),...SOFT}),CIP(sh,s,z)]);
/* rever: list pun na sredini, leži na telu T; pts [x,y,poluprečnik] */
const list=(B,T,s,pts,c,o={})=>B.chain(pts.map(([x,y,r])=>[s*x,y,on(T,s*x,y)+(o.up??.004),r]),c,{s:[1,o.th??.42],k:o.k??.016});
/* okovratnik oko vrata, otvoren napred */
const OKOV=(B,rx,rz,c,y=.69)=>B.ell(0,y,-.03,rx,.07,rz,c,{k:.02}).cap(0,y-.02,-.03,0,y+.2,-.03,rx-.03,rx-.026,null,{sub:1,k:.006,s:[1,rz/rx]}).box(0,y,.3,.3,.3,.27,.01,null,{sub:1,k:.01});
const dugme=(B,T,x,y,r,c)=>B.ell(x,y,on(T,x,y)+.002,r,r,r*.55,c,{k:.002});
/* pojas: karlica pantalona i kaiš, ravno odsečeni */
const POJAS=(T0,c,k,q=.024)=>{const b=clay(.0095,B=>{T0(k)(B);B.box(0,.569,0,.6,.5,.6,.002,null,{sub:1,k:.003}).box(0,-.479,0,.6,.5,.6,.002,null,{sub:1,k:.003})},{disp:()=>q-.007,...SOFT}),z=on(b,0,.045);return[clay(.0135,B=>{T0(c)(B);B.box(0,.56,0,.6,.5,.6,.002,null,{sub:1,k:.004}).box(0,-.72,0,.6,.5,.6,.03,null,{sub:1,k:.04})},{disp:()=>q+.001,...SOFT}),b,clay(.007,B=>B.box(0,.045,z,.03,.022,.009,.004,hex('#d9ab52'),{k:.002}).box(0,.045,z+.004,.017,.011,.009,.002,k,{k:.002}),{br:0,ao:.4})]};
/* ono što je ispod: isti oblik, samo tanji za q, pa nikad ne probija */
const ISPOD=(T0,c,q=.024,f=crz(.005,7,5,9))=>clay(.0125,B=>{T0(c)(B);B.box(0,-.49,0,.6,.5,.6,.004,null,{sub:1,k:.004})},{disp:(x,y,z)=>q+f(x,y,z),...SOFT});

/* ostatak ekipe je u ekipa.js (ljudi) i bica.js (stvorenja), sa istim alatom */
const ALAT={hex,INK,clay,part,flip,ns,h3,ss,mix,mx,ball,glint,eyeOut,dist,on,grad,crz,bend,plus,SOFT,kapci,glava,HAND,NADL,PODL,BUTI,CIP,POTK,list,OKOV,dugme,POJAS,ISPOD};Object.assign(ALAT,window.OBLICI(ALAT));
return{...window.EKIPA?.(ALAT),...window.BICA?.(ALAT),
/* ---------- Mrak: velika ćelava glava, tužne oči, kaput od somota ---------- */
mrak(){const SK=hex('#dda582'),SD=hex('#b0705a'),SR=hex('#c9604a'),CO=hex('#a4482a'),CD=hex('#6d2918'),SH=hex('#efe5cd'),TI=hex('#3c2c34'),TR=hex('#4c4248'),TD=hex('#352d36'),ST=hex('#8f7f7c'),K0=hex('#2c1c18');
 const cord=(x,y,z)=>mx(mx(CD,CO,ss(-.3,.5,y)*.45+.55),CD,ss(.55,.95,.5+.5*sin(Math.atan2(x,z+.001)*52))*.55),co=grad(mx(CD,CO,.55),CO,-.25,.45),rk=(x,y,z)=>mx(CO,CD,ss(.55,.95,.5+.5*sin(Math.atan2(x,z+.001)*17))*.5);
 const g=glava({SK,SD,SR,skull:[.198,.168,.205,.418,-.03],fw:.168,nk:.112,bl:.4,ridge:.03,ear:[1.2,.006],lc:.42,jaw:{x:.128,y:.17,cx:.062,cy:.072,r:.056,z:.092,cw:.055},cheek:{x:.118,y:.222,r:.056},
  eye:{r:.06,x:.088,up:.2,lo:-.62,tilt:-.24,is:.6,pu:.32,pit:.04,lt:.0052,ir:[hex('#2e1c12'),hex('#7c5230')]},nose:{r:.037,y:.236,z:.244,w:1.05},mouth:{y:.128,w:.058,sm:-.012,t:.0118,col:hex('#c07a66')},brow:{y:.415,t:.0165,in:.014,out:-.022,arch:.01,col:hex('#4a342a'),x0:.032,x1:.142},
  paint:(x,y,z,c)=>{const a=abs(x),d=ss(.196,.176,y-a*.42)*ss(-.05,.04,z)*ss(-.03,.02,y)*(1-ss(.03,.016,hypot(x*.42,y-.128)));return mx(c,ST,d*.58)},
  extra:B=>{B.ell(0,.02,.066,.09,.045,.062,(x,y,z)=>mx(SK,ST,.4),{k:.03});},
  /* podočnjaci i dve bore na čelu */fine:(B,z)=>{B.two(s=>B.chain([[s*.05,.282,z(s*.05,.282)-.004,.008],[s*.088,.27,z(s*.088,.27)-.005,.0115],[s*.126,.284,z(s*.126,.284)-.004,.007]],mx(SK,hex('#a0586a'),.5),{k:.008}))}});
 const J0=co=>B=>{B.ell(0,.42,0,.3,.3,.2,co).ell(0,.14,.04,.27,.25,.22,co,{k:.08}).cap(-.27,.615,-.012,.27,.615,-.012,.09,.09,co,{k:.08}).cap(0,.02,.012,0,-.4,.012,.255,.29,co,{k:.05,s:[1,.8]});B.two(s=>B.ell(s*.335,.625,-.005,.1,.1,.1,co,{k:.05}))},
  J=clay(.0165,J0(cord)),JK=clay(.0145,B=>{J0(cord)(B);B.chain([[0,.74,.17,.115],[0,.5,.27,.105],[0,.22,.33,.095],[0,-.05,.3,.105],[0,-.3,.26,.13]],null,{sub:1,k:.01}).box(0,-.71,0,.6,.5,.6,.004,null,{sub:1,k:.008})},{disp:plus(crz(.009,4.5,6,2),(x,y,z)=>-.0022*sin(Math.atan2(x,z+.001)*52)),dye:1,...SOFT}),
  SHI=ISPOD(J0,SH),RV=mx(CO,CD,.85);
 return{w:.36,hx:.118,hs:1.36,at:[0,.69,.035],hat:[.5,-.03,.76],neck:[.69,0,1.22],dye:'#a4482a',st:{r:[-.35,-.1,1.25],l:[.02,.16,.35]},
 torso:part([JK,SHI,...POJAS(J0,TR,K0),
  /* reveri i okovratnik */clay(.0095,B=>{B.two(s=>{list(B,J,s,[[.1,.665,.03],[.15,.56,.052],[.158,.42,.05],[.12,.24,.026],[.1,.14,.006]],RV,{up:.01});list(B,J,s,[[.06,.72,.03],[.125,.665,.042],[.19,.6,.03],[.2,.575,.012]],RV,{up:.018})})},{dye:1,...SOFT}),clay(.0092,B=>OKOV(B,.205,.185,RV),{dye:1,...SOFT}),
  clay(.0085,B=>{B.two(s=>list(B,J,s,[[.145,.05,.02],[.2,.055,.021],[.245,.066,.017]],mx(CO,CD,.4),{up:.005,th:.45}));list(B,J,-1,[[.2,.4,.014],[.255,.41,.013]],mx(CO,CD,.4),{th:.45})},{dye:1,...SOFT}),
  clay(.008,B=>{for(const y of[.34,.2])dugme(B,J,-.13-(y<.3?.0:.012),y,.018,K0);for(const y of[.47,.36,.25,.14])dugme(B,SHI,-.052,y,.0095,hex('#c2b490'))},{br:0,ao:.5}),
  /* kragna i olabavljena kravata */clay(.0095,B=>{B.ell(0,.685,-.012,.148,.06,.13,SH).cap(0,.7,-.01,0,.9,-.01,.115,.12,null,{sub:1,k:.008}).ell(0,.69,.15,.05,.09,.08,null,{sub:1,k:.01});B.two(s=>B.chain([[s*.06,.705,.11,.03],[s*.092,.645,on(J,s*.092,.645)+.008,.042],[s*.13,.57,on(J,s*.13,.57)+.02,.007]],SH,{s:[1,.36],k:.02}))},SOFT),
  clay(.0088,B=>{B.chain([[-.004,.615,.17,.03],[.004,.57,.205,.025]],TI,{s:[1,.7],k:.006});list(B,SHI,1,[[.006,.555,.02],[.02,.42,.036],[.016,.27,.044],[.024,.19,.036],[.03,.14,.004]],(x,y,z)=>mx(TI,hex('#a5553a'),sin((y+x*.6)*62)>.72?.85:0),{th:.42,up:.006,k:.01})},{disp:crz(.004,10,7,5),...SOFT})]),
 armU:NADL(rk,.106,.092),...(a=>({armF:a,armFL:flip(a)}))(PODL(rk,HAND(SK,1.42),.092,.082,{cuff:RV,q:SH})),legU:BUTI(grad(TD,TR,-.36,0),.115,.099),legF:POTK(TD,hex('#4a2a22'),.097,.09,1.3,1.22),
 head:part(g.b),eyes:g.eyes,lid:g.lid,mouth:g.mouth,my:g.my}},

/* ---------- Dr Kvar: gladak srebrni bob, velike okrugle naočare, žuti mantil sa kaišem i opaljenim rubom ---------- */
kvar(){const SK=hex('#ecc0a4'),SD=hex('#c08872'),SR=hex('#d4685e'),CO=hex('#e3ad35'),CD=hex('#a96f1c'),BK=hex('#1d1418'),PU=hex('#3a2d55'),PD=hex('#241b3a'),H1=hex('#e9edf2'),H0=hex('#9aa3b8'),RIM=hex('#8e2f22'),LE=hex('#2c2838'),LD=hex('#1d1a28');
 const burn=(x,y,z)=>ss(-.26,-.4,y+(ns(x*9,3,z*9)-.5)*.2),co=(x,y,z)=>{const b=burn(x,y,z);return mx(mx(mx(CD,CO,ss(-.45,.3,y)*.4+.6),hex('#d8541e'),ss(.12,.4,b)*ss(.95,.5,b)),BK,ss(.35,.6,b))},sl=(x,y,z)=>CO,hair=(x,y,z)=>{const a=Math.atan2(x,z+.07);return mx(mx(H0,H1,ss(.0,.42,y)*.55+.35),H0,ss(.5,.85,ns(a*15,y*1.1,2))*.75)},hd=(x,y,z)=>{const a=Math.atan2(x,z+.07);return .0055*(.35+.65*ss(.58,.42,y))*(1-abs(2*ns(a*17,y*.7,5)-1))**3};
 const RX=.0775,g=glava({SK,SD,SR,skull:[.18,.185,.19,.43,-.03],fw:.13,nk:.058,bl:.4,ridge:.013,ear:0,lc:.45,jaw:{x:.09,y:.17,cx:.022,cy:.068,r:.036,z:.1,cw:.03},cheek:{x:.1,y:.25,r:.045},
  eye:{r:.063,x:.083,z:.108,up:.5,lo:-.66,tilt:.14,is:.62,pu:.28,lt:.0068,fl:.02,ir:[hex('#1f5a78'),hex('#7fd0e6')],lash:hex('#2a1c26')},nose:{r:.021,y:.238,z:.217,b:-.004,w:.95},mouth:{y:.136,w:.043,sm:.011,as:.008,t:.0108,col:hex('#b8504a')},brow:{y:.432,t:.0088,in:-.006,out:-.004,arch:.024,as:.014,col:hex('#3a2a30'),x0:.032,x1:.138},
  more:(out,z)=>out.push(
   clay(.0065,B=>B.two(s=>B.ell(s*.172,.205,.03,.014,.014,.014,hex('#d8a03a')).ell(s*.172,.178,.03,.0105,.018,.0105,hex('#2f8a86'),{k:.002})),{br:0}))});
 /* bob: gladak zvonast oblik, koso odsečen (napred duži), sa otvorom za lice; preko njega šiška od razdeljka */
 const HR=clay(.0105,B=>{B.ell(0,.45,-.04,.208,.195,.208,hair).cap(0,.42,-.04,0,.17,-.045,.2,.226,hair,{k:.05,s:[1,.94]});B.box(0,-.176,-.117,.6,.3,.6,.004,null,{sub:1,r:[.4,0,0],k:.03});
   B.ell(0,.33,.2,.143,.222,.2,null,{sub:1,k:.02}).cap(0,.3,.12,0,-.1,.1,.128,.135,null,{sub:1,k:.02}).cap(0,.1,-.02,0,-.1,-.02,.09,.12,null,{sub:1,k:.02});
   /* šiška i slojevi: šiljati pramenovi jedan preko drugog */
   const c2=(x,y,z)=>mx(hair(x,y,z),H0,.22);for(const[q,P]of[[1,[[-.05,.632,.05],[.03,.612,.118],[.115,.54,.142],[.168,.42,.118],[.196,.28,.085],[.2,.16,.088],[.178,.055,.112]]],[-1,[[.055,.632,.05],[.09,.605,.095],[.142,.52,.125],[.18,.4,.105],[.2,.27,.082],[.202,.16,.088],[.18,.06,.11]]]])for(let t=0;t<4;t++)B.chain(P.map(([x,y,z],i)=>{const u=i/6;return[q*(x+t*.011*u*(1.6-u)),y+t*.004*u,z-t*(.026+.018*u),[.02,.031,.034,.034,.032,.026,.003][i]]}),t%2?c2:hair,{k:.007});
   B.chain([[-.052,.66,.06,.004],[-.05,.655,-.02,.005],[-.045,.64,-.1,.004]],null,{sub:1,k:.012})},{disp:hd,br:.25,ao:.9});
 const T0=co=>B=>{B.ell(0,.42,0,.212,.27,.142,co).ell(0,.6,-.02,.2,.085,.1,co,{k:.05}).ell(0,.14,0,.158,.2,.118,co,{k:.05}).cap(-.2,.62,-.012,.2,.62,-.012,.062,.062,co,{k:.05}).chain([[0,.06,-.003,.164],[0,-.12,0,.205],[0,-.42,.0,.262]],co,{k:.05,s:[1,.92]});B.two(s=>B.ell(s*.238,.622,-.006,.074,.074,.074,co,{k:.04}))},
  T=clay(.015,T0(co)),COAT=clay(.0138,B=>{T0(co)(B);B.chain([[0,.74,.11,.07],[0,.56,.17,.062],[0,.38,.2,.04],[0,.27,.21,.012]],null,{sub:1,k:.008}).chain([[0,.05,.27,.03],[0,-.12,.26,.115],[0,-.5,.3,.2]],null,{sub:1,k:.012}).box(0,-.54,0,.5,.1,.5,.004,null,{sub:1,k:.01}).cap(0,-.1,0,0,-.6,0,.115,.25,null,{sub:1,k:.01,s:[1,.9]})},{disp:plus(crz(.0035,5,5,3),(x,y,z)=>-.012*ss(-.05,-.4,y)*sin(Math.atan2(x,z)*9)),dye:1,...SOFT}),
  IN=clay(.0125,B=>{T0(PU)(B);B.box(0,-.52,0,.5,.6,.5,.004,null,{sub:1,k:.006})},{disp:()=>.022,...SOFT}),RV=mx(CO,CD,.42);
 return{w:.272,hx:.08,hs:1.34,at:[0,.7,.02],hat:[.505,-.04,.82],neck:[.7,0,1],dye:'#e3ad35',st:{r:[-.15,.12,2.05],l:[.05,.12,.25]},
 torso:part([COAT,IN,clay(.0135,B=>B.ell(0,-.05,0,.142,.14,.118,LE),SOFT),
  clay(.0092,B=>{B.two(s=>{list(B,T,s,[[.07,.68,.024],[.104,.585,.034],[.1,.47,.03],[.068,.35,.017],[.045,.27,.005]],RV,{up:.008});list(B,T,s,[[.055,.715,.024],[.105,.67,.033],[.16,.615,.022],[.168,.6,.008]],RV,{up:.014})})},{dye:1,...SOFT}),clay(.0092,B=>OKOV(B,.13,.115,RV),{dye:1,...SOFT}),
  /* kaiš mantila */clay(.0092,B=>{B.ell(0,.14,0,.174,.2,.142,CD).box(0,.29,0,.4,.11,.4,.003,null,{sub:1,k:.003}).box(0,.03,0,.4,.11,.4,.003,null,{sub:1,k:.003}).box(.0,.16,.146,.034,.03,.012,.006,hex('#e9d9a8'),{k:.002}).box(.0,.16,.154,.02,.017,.02,.003,CD,{k:.002})},SOFT),
  /* rolka i marama u čvor */clay(.0092,B=>{B.cap(0,.64,-.01,0,.8,-.012,.076,.068,PU).cap(0,.8,-.012,0,.95,-.012,.056,.056,null,{sub:1,k:.006}).ell(0,.655,.085,.036,.034,.03,PD,{k:.006}).chain([[-.006,.65,.1,.024],[-.03,.55,.142,.034],[-.03,.45,.158,.036],[-.034,.36,.152,.006]],PU,{k:.008,s:[1,.55]}).chain([[.01,.65,.1,.022],[.036,.57,.138,.03],[.04,.48,.15,.03],[.05,.41,.15,.006]],PD,{k:.008,s:[1,.55]})},{disp:crz(.005,9,6,3),...SOFT}),
  /* džep sa alatom */clay(.0078,B=>{const z=on(T,.145,.34);B.box(.145,.34,z-.004,.046,.042,.014,.008,mx(CO,CD,.35),{r:[0,.45,0],k:.004}).box(.145,.38,z-.001,.049,.009,.017,.005,CD,{r:[0,.45,0],k:.003});[['#d23c2c',.122,.445],['#d8dce4',.146,.47],['#2f8a86',.17,.44]].forEach(([c,x,y])=>B.cap(x,.36,on(T,x,.36)+.004,x+.004,y,on(T,x,y)+.012,.0095,.0095,hex(c),{k:.002}).ell(x+.004,y+.01,on(T,x,y)+.012,.0105,.008,.0105,BK,{k:.002}))},{br:.1,ao:.7}),
  clay(.0078,B=>{for(const[x,y]of[[-.052,.23],[-.058,.06]])dugme(B,T,x,y,.0135,RIM)},{br:0,ao:.4})]),
 armU:NADL(sl,.082,.068),...(a=>({armF:a,armFL:flip(a)}))(PODL(sl,HAND(hex('#3a2d3c'),1.08),.066,.064,{cuff:(x,y,z)=>mx(CO,BK,ss(.3,.55,ns(x*14,y*14,z*14))),q:PU})),legU:BUTI(LE,.076,.068),legF:POTK(LE,hex('#8a2f26'),.068,.062,1.1,1.1),
 head:part([...g.b,HR,clay(.0085,B=>B.chain([[-.19,.3,.085,.03],[-.2,.16,.09,.03],[-.206,.08,.1,.023],[-.22,.02,.108,.017],[-.248,-.01,.112,.012],[-.274,.008,.11,.009],[-.272,.04,.106,.005]],(x,y,z)=>mx(mx(BK,hex('#e0662a'),ss(.07,.12,y)),H1,ss(.12,.18,y)),{k:.008}),{br:.3})]),
 /* naočare su krute: ne savijaju se sa izrazom lica (fix, vidi face() u room.js) */fix:part([clay(.0062,B=>B.two(s=>{const N=22,p=i=>{const a=i/N*TAU,x=cos(a)*RX,y=sin(a)*RX*.97;return[s*(.086+x),.335+y,.194-max(0,x)*.42-abs(y)*.08]};for(let i=0;i<N;i++)B.cap(...p(i),...p(i+1),.0072,.0072,RIM,{k:.002});B.cap(s*.012,.345,.202,0,.35,.206,.0065,.0065,RIM,{k:.004}).cap(s*.162,.345,.16,s*.186,.35,.03,.0068,.0068,RIM,{k:.004})}),{br:0,ao:.4})]),
 eyes:g.eyes,lid:g.lid,mouth:g.mouth,my:g.my}},

/* ---------- Vule u odelu: krupni pramenovi krzna, velike uši, začešljana kosa i osmeh na jednu stranu ---------- */
vule(){const F0=hex('#4a3226'),F1=hex('#7d5a40'),F2=hex('#b98f64'),LI=hex('#d9b88e'),NO=hex('#1a1518'),NV=hex('#2f4170'),ND=hex('#1b2647'),SH=hex('#f3eddf'),TI=hex('#6a4bb8'),TD=hex('#43307e'),HR=hex('#5a321c'),HRL=hex('#a8683a'),TO=hex('#f8f0dc'),IN=hex('#c98a78');
 const nv=grad(mx(ND,NV,.6),NV,-.2,.45),TRO=mx(ND,NV,.35),e={x:.08,y:.345,z:.112,r:.059,up:.56,lo:-.62,tilt:.1,lt:.0055,lash:NO},eR=e.r*1.09;
 const face=(x,y,z)=>{const a=abs(x),l=ss(.27,.2,y+a*.15)*ss(.04,.14,z),b=ss(.06,.0,hypot(a-.075,(y-.42)*1.4))*ss(.05,.1,z);return mx(mx(mx(F0,F1,ss(.05,.4,y+z*.6)),F2,ss(.16,.26,z)*.55),LI,max(l*.95,b*.0))};
 const base=B=>{B.ell(0,.4,-.02,.19,.175,.185,face).ell(0,.27,.02,.17,.15,.15,face,{k:.07}).cap(0,-.05,-.03,0,.16,-.02,.098,.125,face,{k:.05});
  /* njuška: gornja greda, brada ispod */B.cap(0,.265,.13,0,.232,.31,.078,.05,face,{k:.045}).two(s=>B.ell(s*.034,.2,.275,.046,.038,.062,face,{k:.022}));B.cap(0,.155,.12,0,.15,.262,.058,.038,LI,{k:.02});B.two(s=>B.ell(s*.115,.24,.085,.07,.07,.065,face,{k:.05}).cap(s*.025,.415,.15,s*.125,.42,.11,.03,.026,face,{k:.035}));B.two(s=>B.ell(s*e.x,e.y,e.z,e.r*1.1,e.r*1.02,e.r*1.1,face,{sub:1,k:.018}))},
  s0=clay(.0098,base),z=(x,y)=>on(s0,x,y),
  /* krupan pramen: koren, pravac, dužina */pr=(B,x,y,zz,dx,dy,dz,l,r,c)=>B.chain([[x,y,zz,r],[x+dx*l*.4,y+dy*l*.45-.003,zz+dz*l*.4,r*.8],[x+dx*l*.75,y+dy*l*.8-.004,zz+dz*l*.75,r*.42],[x+dx*l,y+dy*l+.004,zz+dz*l,.004]],c,{k:.014});
 const head=part([clay(.0098,B=>{base(B);
   /* uši */B.two(s=>B.chain([[s*.12,.47,-.03,.066],[s*.16,.58,-.035,.05],[s*.196,.69,-.045,.026],[s*.212,.75,-.05,.004]],(x,y,z)=>mx(F1,F0,ss(.6,.72,y)),{k:.03,s:[1,.62]}));B.two(s=>B.chain([[s*.13,.5,.018,.034],[s*.168,.585,.008,.03],[s*.196,.67,-.012,.012]],null,{sub:1,k:.01}))},{br:.35,ao:.9}),
  clay(.0088,B=>B.two(s=>B.chain([[s*.13,.5,-.002,.034],[s*.166,.585,-.012,.028],[s*.194,.665,-.03,.01]],IN,{k:.01,s:[1,.6]}))),
  /* griva: tri reda pramenova niz obraze i vrat */clay(.0105,B=>{B.two(s=>{for(const[y,x,zz,l,r,dy,c]of[[.4,.155,.035,.13,.046,.05,F1],[.31,.158,.05,.155,.052,-.3,F1],[.225,.142,.06,.15,.05,-.72,F2],[.42,.15,-.05,.15,.05,.12,F0],[.32,.155,-.05,.18,.056,-.22,F0],[.215,.145,-.04,.18,.055,-.62,F0],[.13,.12,-.03,.15,.048,-1.1,F0],[.34,.12,-.13,.15,.055,-.25,F0],[.2,.11,-.12,.16,.055,-.7,F0]]){const n=hypot(1,dy,.35);pr(B,s*x,y,zz,s*1/n,dy/n,-.35/n,l,r,c)}});for(let i=0;i<4;i++)pr(B,(i-1.5)*.05,.44-i%2*.05,-.17,(i-1.5)*.3,-.5,-.75,.12,.045,F0)},{br:.35,ao:1}),
  ...kapci(e,eR,mx(F0,F1,.35),F1).b,
  /* crte: ivica kapka, osmeh, brkovi-tačke */clay(.0048,B=>{
   const q=[[-.098,.2],[-.075,.182],[-.045,.17],[-.018,.172],[0,.18],[.018,.172],[.045,.168],[.08,.184],[.112,.216],[.12,.234]];B.chain(q.map(([x,y],i)=>[x,y,z(x,y)+.001,i<1||i>8?.003:.0048]),NO,{k:.003}).cap(0,.18,z(0,.18),0,.205,z(0,.205)+.001,.004,.004,NO,{k:.003});B.two(s=>{for(const[x,y]of[[.052,.215],[.064,.2],[.058,.228]])B.ell(s*x,y,z(s*x,y),.0036,.0036,.0036,F0,{k:.001})})},{br:0,ao:0}),
  clay(.0058,B=>{for(const[x,l]of[[.05,.026],[.072,.016]])B.cap(x,.17+(x-.05)*.35,z(x,.172)+.002,x-.002,.17+(x-.05)*.35-l,z(x,.16)+.004,.008,.0018,TO,{k:.002});B.cap(-.05,.17,z(-.05,.172)+.001,-.049,.15,z(-.05,.16)+.004,.0075,.0018,TO,{k:.002})},{br:0,ao:.3}),
  /* nos */clay(.0072,B=>B.ell(0,.262,.345,.046,.03,.032,NO).ell(0,.24,.35,.02,.022,.02,NO,{k:.012}).two(s=>B.ell(s*.022,.252,.375,.0095,.0075,.011,NO,{sub:1,k:.006})).ell(-.012,.281,.352,.014,.0055,.01,hex('#8f8890'),{k:.004}),{br:0,ao:.6}),
  clay(.0072,B=>B.two(s=>B.chain([0,.2,.4,.6,.8,1].map(u=>{const x=.028+u*.112,y=.425+sin(u*2.6)*.018+(s>0?.012:0)-u*.018;return[s*x,y,z(s*x,y)+.005,[.012,.0165,.0165,.0145,.01,.004][Math.round(u*5)]]}),NO,{k:.006})),{br:.3,ao:.4}),
  /* začešljana kosa: šest krupnih pramenova unazad */clay(.0098,B=>{for(let i=0;i<7;i++){const u=i/6,x=-.085+u*.165,c=i%2?HR:mx(HR,HRL,.5);B.chain([[-.07+u*.12,.475-abs(u-.35)*.02,.128-abs(u-.4)*.04,.02],[x*.9-.01,.565-abs(u-.45)*.06,.108,.032],[x*1.0,.618-abs(u-.5)*.09,.025,.038],[x*1.1+.005,.605-abs(u-.5)*.08,-.07,.036],[x*1.15+.01,.52,-.15,.024],[x*1.2+.012,.455,-.2,.004]],c,{k:.007})}B.chain([[.01,.53,.115,.022],[.035,.505,.162,.017],[.058,.468,.186,.011],[.062,.442,.188,.003]],HR,{k:.012,s:[1,.7]})},{disp:(x,y,z)=>.004*(1-abs(2*ns(x*45,y*4,z*4)-1))**4,br:.3,ao:1})]);
 const T0=nv=>B=>{B.ell(0,.46,0,.29,.25,.188,nv).ell(0,.17,.005,.215,.24,.158,nv,{k:.08}).cap(-.24,.62,-.012,.24,.62,-.012,.085,.085,nv,{k:.07}).cap(0,.0,0,0,-.4,0,.205,.25,nv,{k:.05,s:[1,.8]});B.two(s=>B.ell(s*.315,.628,-.005,.092,.092,.095,nv,{k:.045}))},
  T=clay(.0165,T0(nv)),RV=mx(NV,hex('#5b74b8'),.4),SK=clay(.0145,B=>{T0(nv)(B);B.chain([[0,.74,.15,.115],[0,.58,.22,.108],[0,.4,.25,.082],[0,.25,.25,.035]],null,{sub:1,k:.008}).cap(0,.13,.32,0,-.3,.3,.012,.09,null,{sub:1,k:.012}).box(0,-.69,0,.6,.5,.6,.004,null,{sub:1,k:.008})},{disp:crz(.008,4.5,6,6),dye:1,...SOFT}),
  SI=ISPOD(T0,SH);
 return{w:.345,hx:.112,hs:1.3,at:[0,.675,.04],hat:[.525,-.03,.8],neck:[.69,0,1.18],dye:'#2f4170',st:{r:[-.75,-.18,1.75],l:[.02,.14,.3]},
 torso:part([SK,SI,...POJAS(T0,TRO,hex('#2a1a18')),
  clay(.0095,B=>{B.two(s=>{list(B,T,s,[[.1,.675,.028],[.158,.575,.05],[.155,.45,.046],[.09,.31,.022],[.045,.23,.005]],RV,{up:.009});list(B,T,s,[[.07,.715,.026],[.13,.67,.038],[.198,.615,.026],[.206,.595,.01]],RV,{up:.016})})},{dye:1,...SOFT}),clay(.0092,B=>OKOV(B,.19,.17,RV),{dye:1,...SOFT}),
  clay(.0085,B=>{B.two(s=>list(B,T,s,[[.115,.045,.018],[.165,.05,.0185],[.2,.058,.015]],ND,{th:.45}));/* maramica */B.chain([[.185,.47,on(T,.185,.47)+.004,.02],[.2,.515,on(T,.2,.515)+.006,.016],[.21,.54,on(T,.21,.54)+.006,.003]],TI,{s:[1,.4],k:.006}).chain([[.165,.47,on(T,.165,.47)+.004,.018],[.168,.51,on(T,.168,.51)+.008,.012],[.168,.532,on(T,.168,.532)+.008,.003]],mx(TI,SH,.25),{s:[1,.4],k:.006})},SOFT),
  clay(.0078,B=>{dugme(B,T,-.03,.17,.0165,hex('#c99a45'));for(const y of[.5,.4])dugme(B,SI,-.05,y,.009,hex('#cbbd9c'))},{br:0,ao:.5}),
  /* raskopčana kragna i kravata nakrivo */clay(.0095,B=>{B.ell(0,.69,-.01,.15,.062,.135,SH).cap(0,.7,-.01,0,.9,-.01,.118,.123,null,{sub:1,k:.008}).ell(0,.7,.16,.055,.1,.08,null,{sub:1,k:.01});B.two(s=>B.chain([[s*.065,.71,.11,.03],[s*.1,.645,on(T,s*.1,.645)+.01,.044],[s*.15,.565,on(T,s*.15,.565)+.022,.007]],SH,{s:[1,.36],k:.02}))},SOFT),
  clay(.0086,B=>{B.chain([[-.008,.625,.172,.032],[.008,.578,.206,.027]],TI,{s:[1,.7],k:.006});list(B,SI,1,[[.01,.565,.02],[.024,.45,.036],[.02,.33,.04],[.02,.22,.03]],(x,y,z)=>mx(TI,TD,sin((y+x*.7)*75)>.35?.9:0),{th:.34,up:.001,k:.01})},{disp:crz(.004,10,7,5),...SOFT})]),
 armU:NADL(nv,.102,.084),...(a=>({armF:a,armFL:flip(a)}))(PODL(nv,HAND((x,y,z)=>mx(F1,F0,ss(-.4,-.47,y)),1.5),.08,.076,{q:SH,ex:[clay(.0095,B=>{for(let i=0;i<7;i++){const a=i/7*TAU;pr(B,cos(a)*.036,-.285,sin(a)*.04,cos(a)*.75,-.7,sin(a)*.75,.055,.02,i%2?F1:F2)}},SOFT)]})),legU:BUTI(TRO,.114,.09),legF:POTK(TRO,hex('#5a3222'),.087,.08,1.26,1.24),
 head,
 eyes:eyeOut(O=>{for(const s of[-1,1]){ball(O,s*e.x,e.y,e.z,e.r,[[.27,INK,1],[.32,hex('#7a3e08'),1],[.58,hex('#f2ae2c')],[.66,hex('#5a3208'),1],[.72,hex('#f3ead8'),1],[1.05,hex('#e0d2bc')],[1.8,F0]],s*.05,0);glint(O,s*e.x+e.r*.24,e.y+e.r*.2,e.z+e.r*.985,e.r*.15);glint(O,s*e.x-e.r*.24,e.y-e.r*.22,e.z+e.r*.965,e.r*.07)}}),
 lid:part([clay(.0085,B=>B.two(s=>B.ell(s*e.x,e.y,e.z+.003,eR,eR,eR,F0)),SOFT)]),mouth:part([clay(.0075,B=>B.ell(0,.158,.268,.038,.022,.04,hex('#3a1012')).ell(0,.146,.285,.022,.01,.028,hex('#b0504c'),{k:.004}),{br:0})]),my:.17}}
}};
